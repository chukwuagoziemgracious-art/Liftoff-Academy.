import crypto from 'node:crypto';
import {
  generateCooperativeTutorialOpening,
  getAiAvailability,
} from './ai.ts';
import {
  buildDailyBrainstormingMcqSession,
  DUOLINGO_REMINDER_DAYS,
  evaluateDuolingoTwoSlotNotification,
  finalizeStaleReadingSessions,
  getLagosClock,
  getSaturdayWeekKey,
  getTimetableForDay,
  gradeAndPublishBrainstormingSession,
  gradeMockAttempt,
  isStudentAccessExpired,
  publishSundayBiblePassageToGeneralClass,
  pushNotification,
  recordQuestionOutcomesForUser,
} from './logic.ts';
import type { LiftOffStore } from './store.ts';
import type { DatabaseState, StoredTutorialSession } from './seed.ts';

function postTutorialIntoSubjectChannel(
  draft: DatabaseState,
  session: StoredTutorialSession,
  subjectId: string,
  dateKey: string,
  replaceExisting = false,
): string | null {
  const subjectChannel = draft.channels.find((c) => !c.isGeneral && c.subjectId === subjectId);
  if (!subjectChannel) return null;

  // Ensure all students offering this subject and all admins are enrolled in the class
  const enrolledIds = new Set<string>(
    draft.users
      .filter(
        (u) =>
          u.role === 'admin' ||
          (Array.isArray(u.selectedSubjectIds) && u.selectedSubjectIds.includes(subjectId)),
      )
      .map((u) => u.id),
  );
  subjectChannel.memberIds = Array.from(enrolledIds);

  const dedupeKey = `tutorial-open:${dateKey}:${subjectId}`;
  const firstMsg = session.messages[0];
  const openingText = firstMsg?.content?.trim();
  if (!openingText) return subjectChannel.id;

  const isLive = session.status === 'live';
  const formattedBody = isLive
    ? `8:00 PM Live Class — ${session.subjectName}: ${session.topicTitle}\n\n${openingText}\n\nAsk questions right here in ${subjectChannel.name} anytime during the class!`
    : openingText;

  const existingIdx = draft.messages.findIndex((m) => m.dedupeKey === dedupeKey);
  if (existingIdx >= 0) {
    if (replaceExisting) {
      draft.messages[existingIdx] = {
        ...draft.messages[existingIdx],
        content: formattedBody,
        tutorialSessionId: session.id,
        createdAt: new Date().toISOString(),
      };
    }
    return subjectChannel.id;
  }

  draft.messages.push({
    id: crypto.randomUUID(),
    channelId: subjectChannel.id,
    userId: isLive ? 'liftoff-tutor-ai' : 'system',
    authorName: isLive ? 'LiftOff Tutor' : 'LiftOff System',
    authorRole: 'admin',
    messageType: isLive ? 'ai_tutor' : 'system',
    content: formattedBody,
    isPinned: false,
    tutorialSessionId: session.id,
    dedupeKey,
    createdAt: new Date().toISOString(),
  });

  return subjectChannel.id;
}

let schedulerTimer: ReturnType<typeof setInterval> | null = null;
let isTickRunning = false;

export async function runScheduledTick(store: LiftOffStore, dateOverride?: Date) {
  if (isTickRunning) return;
  isTickRunning = true;

  try {
    const nowDate = dateOverride ?? new Date();
    const nowMs = nowDate.getTime();
    const clock = getLagosClock(nowDate);
    const state = await store.loadState();
    const slot = getTimetableForDay(clock.dayOfWeekIndex);
    const tickActions: string[] = [];

    const hasDedupeKey = (dedupeKey: string) =>
      state.notifications.some((n) => n.dedupeKey === dedupeKey);

    // 0. Close stale unclosed reading sessions from prior days cleanly
    const hasStaleReading = state.readingSessions.some(
      (s) => !s.isCompleted && s.dateKey < clock.dateKey,
    );
    if (hasStaleReading) {
      const closedCount = await store.mutate((draft) =>
        finalizeStaleReadingSessions(draft, undefined, clock.dateKey),
      );
      if (closedCount > 0) {
        tickActions.push(`Finalized ${closedCount} prior-day reading session(s)`);
      }
    }

    // 1. Sunday Rule (Africa/Lagos): Rest day + publish Bible passage in General Class + notify opted-in members
    if (clock.dayOfWeekIndex === 0) {
      const restDedupeKey = `sunday:${clock.dateKey}`;
      const bibleMsgDedupeKey = `sunday-bible-msg:${clock.dateKey}`;
      const needsRestNotice = !hasDedupeKey(restDedupeKey);
      const needsBiblePost = !state.messages.some((m) => m.dedupeKey === bibleMsgDedupeKey);
      const needsMemberNotifs = state.users.some(
        (u) =>
          u.notificationsEnabled === true &&
          !hasDedupeKey(`sunday-bible:${u.id}:${clock.dateKey}`),
      );

      if (needsRestNotice || needsBiblePost || needsMemberNotifs) {
        await store.mutate((draft) => {
          const restAdded = pushNotification(draft, {
            userId: 'all',
            type: 'system',
            title: 'Sunday Reflection & Rest Day',
            body: 'There are no academic lessons, reading targets, or exams today. Open LiftOff Academy to read today’s Sunday Bible passage.',
            dedupeKey: restDedupeKey,
          });
          const bibleRes = publishSundayBiblePassageToGeneralClass(draft, clock);
          if (restAdded || bibleRes.publishedMessage || bibleRes.notifiedMembers > 0) {
            draft.schedulerRuns.unshift({
              id: crypto.randomUUID(),
              taskName: 'sunday_bible_passage',
              status: 'ok',
              message: `Sunday (${clock.dateKey} WAT): ${
                bibleRes.passageReference
                  ? `Published ${bibleRes.passageReference} to General Class; notified ${bibleRes.notifiedMembers} opted-in member(s)`
                  : 'Published Sunday reflection notice'
              }`,
              ranAt: new Date().toISOString(),
            });
            draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
          }
        });
        tickActions.push('Sunday Bible passage & notifications');
      }
    }

    // 1b. Mon–Sat Daily 8:00 AM Brainstorming Challenge (50 MCQs on night-before tutorial subject, 1-hr timed, graded at 6:00 PM)
    if (!slot.isSunday && clock.hour >= 8) {
      const hasMcqToday = (state.brainstormingSessions ?? []).some(
        (b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed',
      );
      if (!hasMcqToday) {
        await store.mutate((draft) => {
          if (!draft.brainstormingSessions) {
            draft.brainstormingSessions = [];
          }
          if (draft.brainstormingSessions.some((b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed')) {
            return;
          }

          // Replace any legacy same-day discussion placeholder if present
          draft.brainstormingSessions = draft.brainstormingSessions.filter(
            (b) => !(b.dateKey === clock.dateKey && b.mode !== 'mcq_timed'),
          );

          const session = buildDailyBrainstormingMcqSession(draft, clock);
          draft.brainstormingSessions.unshift(session);
          draft.brainstormingSessions = draft.brainstormingSessions.slice(0, 30);

          const generalChannel =
            draft.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? draft.channels[0];
          if (
            generalChannel &&
            !draft.messages.some((m) => m.dedupeKey === `brainstorm-msg:${clock.dateKey}`)
          ) {
            draft.messages.push({
              id: crypto.randomUUID(),
              channelId: generalChannel.id,
              userId: 'system-brainstorm',
              authorName: 'Morning Brainstorming (8:00 AM)',
              authorRole: 'admin',
              content: `🧠 8:00 AM BRAINSTORMING LIVE: ${session.subjectName.toUpperCase()} (${session.questionCount ?? 50} MCQs)\n\n${session.prompt}\n\nOpen Brainstorming now whenever you come online — your 1-hour timer starts when you click Start. Results will be marked and posted right here at 6:00 PM WAT!`,
              isPinned: false,
              messageType: 'system',
              dedupeKey: `brainstorm-msg:${clock.dateKey}`,
              createdAt: clock.isoNow,
            });
          }

          draft.schedulerRuns.unshift({
            id: crypto.randomUUID(),
            taskName: 'daily_brainstorming_launch',
            status: 'ok',
            message: `Published ${session.questionCount ?? 50}-MCQ 8:00 AM Brainstorming (${session.subjectName})`,
            ranAt: clock.isoNow,
          });
          draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
        });
        tickActions.push('8:00 AM 50-MCQ Brainstorming launched');
      }
    }

    // 1c. 6:00 PM WAT Brainstorming Grading & General Class Scoreboard Post (+ prior-day catch-up)
    const freshAfterLaunch = await store.loadState();
    const sessionsToClose = (freshAfterLaunch.brainstormingSessions ?? []).filter((b) => {
      if (b.mode !== 'mcq_timed' || b.status !== 'live') return false;
      if (b.dateKey < clock.dateKey) return true;
      if (b.dateKey === clock.dateKey && !slot.isSunday && clock.hour >= 18) return true;
      return false;
    });
    if (sessionsToClose.length > 0) {
      await store.mutate((draft) => {
        for (const pending of sessionsToClose) {
          const isCatchup = pending.dateKey < clock.dateKey;
          const res = gradeAndPublishBrainstormingSession(draft, pending.id, clock, isCatchup);
          draft.schedulerRuns.unshift({
            id: crypto.randomUUID(),
            taskName: isCatchup ? 'daily_brainstorming_catchup_grade' : 'daily_brainstorming_grade',
            status: 'ok',
            message: `Graded ${pending.subjectName} (${pending.dateKey}): ${res.gradedCount} candidate(s) ranked${res.postedMessage ? ', scoreboard posted to General Class' : ''}`,
            ranAt: clock.isoNow,
          });
          draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
        }
      });
      tickActions.push(`Graded ${sessionsToClose.length} brainstorming session(s)`);
    }

    // 2. Monday–Saturday 8:00 PM Cooperative AI Tutorial Launch
    if (!slot.isSunday && slot.subjectId && state.settings.cooperativeTutorialsEnabled && clock.hour >= 20) {
      const existing = state.tutorialSessions.find((t) => t.dateKey === clock.dateKey);
      if (!existing) {
        const subjectTopics = state.syllabusTopics.filter((t) => t.subjectId === slot.subjectId);
        const dayIndexPick = Number(clock.dateKey.replace(/-/g, '')) % Math.max(1, subjectTopics.length);
        const chosenTopic = subjectTopics[dayIndexPick];
        const topicTitle = chosenTopic?.title ?? `${slot.subjectName} UTME Core Review`;
        const subtopics = chosenTopic?.subtopics ?? ['Core UTME Principles', 'Worked Examples'];

        const aiResult = await generateCooperativeTutorialOpening({
          aiTutorEnabled: state.settings.aiTutorEnabled,
          subjectName: slot.subjectName,
          topicTitle,
          subtopics,
        });

        await store.mutate(async (draft) => {
          if (draft.tutorialSessions.some((t) => t.dateKey === clock.dateKey)) return;

          const tutorialId = crypto.randomUUID();
          const session: StoredTutorialSession = aiResult.ok
            ? {
                id: tutorialId,
                dateKey: clock.dateKey,
                dayOfWeek: slot.dayName,
                subjectId: slot.subjectId!,
                subjectName: slot.subjectName,
                topicTitle,
                status: 'live',
                statusNote: 'Live 8:00 PM Cooperative AI Tutorial Session',
                messages: [
                  {
                    id: crypto.randomUUID(),
                    authorName: 'LiftOff AI Tutor',
                    authorRole: 'ai',
                    stageTag: 'Introduction & Explanation',
                    content: aiResult.text,
                    createdAt: new Date().toISOString(),
                  },
                ],
                assignmentId: null,
                startedAt: new Date().toISOString(),
              }
            : {
                id: tutorialId,
                dateKey: clock.dateKey,
                dayOfWeek: slot.dayName,
                subjectId: slot.subjectId!,
                subjectName: slot.subjectName,
                topicTitle,
                status: 'ai_unavailable',
                statusNote: aiResult.status.message,
                messages: [
                  {
                    id: crypto.randomUUID(),
                    authorName: 'LiftOff System Notice',
                    authorRole: 'admin',
                    stageTag: 'Service Notice',
                    content: `Tonight's 8:00 PM ${slot.subjectName} AI-led tutorial could not start automatically: ${aiResult.status.message}`,
                    createdAt: new Date().toISOString(),
                  },
                ],
                assignmentId: null,
                startedAt: new Date().toISOString(),
              };

          session.channelId = postTutorialIntoSubjectChannel(
            draft,
            session,
            slot.subjectId!,
            clock.dateKey,
            false,
          );
          draft.tutorialSessions.unshift(session);

          draft.schedulerRuns.unshift({
            id: crypto.randomUUID(),
            taskName: 'cooperative_tutorial_launch',
            status: aiResult.ok ? 'ok' : 'caught_up',
            message: aiResult.ok
              ? `Launched 8 PM ${slot.subjectName} tutorial (${topicTitle})`
              : `Tutorial notice created: ${aiResult.status.reason}`,
            ranAt: new Date().toISOString(),
          });
          draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
        });
        tickActions.push(`Cooperative tutorial (${slot.subjectName})`);
      }
    }

    // 3. Saturday Weekly Mock Window Close (6:00 PM WAT) + catch-up close if server restarted past 6 PM Saturday
    // (Morning Brainstorming, 7:30 PM pre-tutorial, 8:00 PM live, and Mock-Open alerts are folded into the max-2/day Duolingo engine instead of separate broadcasts.)
    const currentWeekKey = getSaturdayWeekKey(clock);
    if (clock.dayOfWeekIndex === 6) {
      if (clock.hour >= 18) {
        const existingLb = state.weeklyLeaderboards.find((lb) => lb.weekKey === currentWeekKey);
        if (!existingLb || !existingLb.isPublished) {
          await closeWeekMockWindow(store, currentWeekKey, false);
          tickActions.push(`Closed Saturday mock (${currentWeekKey})`);
        }
      }
    } else {
      // Catch up any previous week that has unpublished in_progress mock attempts if server restarted past 6 PM Saturday
      const pastOpenWeekKeys = Array.from(
        new Set(
          state.mockAttempts
            .filter((a) => a.status === 'in_progress' && a.weekKey < clock.dateKey)
            .map((a) => a.weekKey),
        ),
      );
      for (const missedWeek of pastOpenWeekKeys) {
        await closeWeekMockWindow(store, missedWeek, true);
        tickActions.push(`Catchup closed mock (${missedWeek})`);
      }
    }

    // 5. Duolingo-Style Two-Slot Study Reminders (max 2/day, Mon–Sat · Africa/Lagos, never Sunday)
    // Slot 1: daytime/habit window (social peer pull or routine nudge).
    // Slot 2: urgent 8:00–10:45 PM streak saver (only if student hasn't studied today & not fatigued).
    if (DUOLINGO_REMINDER_DAYS.includes(clock.dayOfWeekIndex)) {
      const pendingUsers = state.users.filter((u) => {
        if (u.role !== 'student') return false;
        if (isStudentAccessExpired(u, state, nowMs)) return false;
        return evaluateDuolingoTwoSlotNotification(state, u, clock) !== null;
      });

      if (pendingUsers.length > 0) {
        await store.mutate((draft) => {
          let sentCount = 0;
          for (const candidate of pendingUsers) {
            const u = draft.users.find((item) => item.id === candidate.id);
            if (!u) continue;
            const reminder = evaluateDuolingoTwoSlotNotification(draft, u, clock);
            if (!reminder) continue;
            const added = pushNotification(draft, {
              userId: u.id,
              type: 'reading_reminder',
              title: reminder.title,
              body: reminder.body,
              dedupeKey: reminder.dedupeKey,
              templateId: reminder.templateId,
              slot: reminder.slot,
              createdAt: clock.isoNow,
            });
            if (added) {
              sentCount += 1;
            }
          }
          if (sentCount > 0) {
            draft.schedulerRuns.unshift({
              id: crypto.randomUUID(),
              taskName: 'duolingo_two_slot_reminders',
              status: 'ok',
              message: `Sent ${sentCount} Duolingo-style two-slot reminder(s) for ${clock.dayName} (${clock.dateKey} WAT)`,
              ranAt: clock.isoNow,
            });
            draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
          }
        });
        tickActions.push(`Sent ${pendingUsers.length} Duolingo-style two-slot reminder(s)`);
      }
    }

    // 6. Automatic backup snapshot every 6 hours (at most once per 6h)
    const sixHoursMs = 6 * 60 * 60 * 1000;
    const lastBackupMs = state.lastBackupAt ? Date.parse(state.lastBackupAt) : 0;
    if (!store.isSupabaseMode() && (!lastBackupMs || Date.now() - lastBackupMs > sixHoursMs)) {
      // Supabase currently stores the whole academy state in one JSON row.
      // Rewriting that multi-megabyte row solely to mark a backup causes
      // statement timeouts. Keep automatic file snapshots for local storage;
      // Supabase backups must use a dedicated snapshot mechanism.
      const snap = await store.createBackupSnapshot();
      console.info(
        `[LiftOff Scheduler] Automatic backup completed (${Math.round(snap.sizeBytes / 1024)} KB)`,
      );
    }
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error('Scheduler tick error:', err);
    await store.recordSystemError('scheduler', errMsg);
  } finally {
    isTickRunning = false;
  }
}

async function closeWeekMockWindow(store: LiftOffStore, weekKey: string, isCatchup: boolean) {
  await store.mutate((draft) => {
    const existingLb = draft.weeklyLeaderboards.find((lb) => lb.weekKey === weekKey);
    if (existingLb && existingLb.isPublished && !isCatchup) return;

    const policy = draft.settings.mockClosingPolicy;
    const nowIso = new Date().toISOString();

    for (const attempt of draft.mockAttempts) {
      if (attempt.weekKey !== weekKey || attempt.status !== 'in_progress') continue;
      if (policy === 'auto_submit_saved') {
        const user = draft.users.find((u) => u.id === attempt.userId);
        const graded = gradeMockAttempt(draft, attempt, user?.selectedSubjectIds ?? []);
        attempt.status = 'submitted';
        attempt.submittedAt = nowIso;
        attempt.rawCorrect = graded.rawCorrect;
        attempt.totalQuestions = graded.totalQuestions;
        attempt.scoreOver400 = graded.scoreOver400;
        attempt.subjectBreakdown = graded.subjectBreakdown;

        const outcomes = attempt.questionIds
          .map((qId) => {
            const q = draft.mockQuestions.find((item) => item.id === qId);
            if (!q) return null;
            const chosen = attempt.answers[qId];
            return {
              questionId: q.id,
              selectedIndex: typeof chosen === 'number' ? chosen : null,
              isCorrect: chosen === q.correctIndex,
            };
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x));
        recordQuestionOutcomesForUser(draft, attempt.userId, outcomes);
      } else {
        attempt.status = 'expired_excluded';
      }
    }

    if (existingLb) {
      existingLb.isPublished = true;
      existingLb.publishedAt = nowIso;
    } else {
      draft.weeklyLeaderboards.unshift({
        weekKey,
        examDateLabel: weekKey,
        isPublished: true,
        publishedAt: nowIso,
      });
    }

    pushNotification(draft, {
      userId: 'all',
      type: 'mock_exam',
      title: 'Weekly Mock Exam Leaderboard Published',
      body: 'The Saturday examination window has closed at 6:00 PM. View your score over 400 and leaderboard ranking.',
      dedupeKey: `mock-lb:${weekKey}`,
    });

    draft.schedulerRuns.unshift({
      id: crypto.randomUUID(),
      taskName: isCatchup ? 'mock_window_catchup' : 'mock_window_close',
      status: 'ok',
      message: `Published Weekly Mock leaderboard (${weekKey})`,
      ranAt: nowIso,
    });
    draft.schedulerRuns = draft.schedulerRuns.slice(0, 40);
  });
}

export function startBackendScheduler(store: LiftOffStore) {
  if (schedulerTimer) return;
  setTimeout(() => {
    void runScheduledTick(store);
  }, 3000);
  schedulerTimer = setInterval(() => {
    void runScheduledTick(store);
  }, 30_000);
}

export async function triggerTutorialNow(
  store: LiftOffStore,
  subjectIdOverride?: string,
  topicOverride?: string,
) {
  const clock = getLagosClock();
  const slot = getTimetableForDay(clock.dayOfWeekIndex);
  const state = await store.loadState();

  const targetSubjectId = subjectIdOverride || slot.subjectId || 'subj-physics';
  const targetSubject =
    state.subjects.find((s) => s.id === targetSubjectId) ?? state.subjects[0];
  const topicTitle =
    topicOverride?.trim() ||
    state.syllabusTopics.find((t) => t.subjectId === targetSubject.id)?.title ||
    `${targetSubject.name} UTME Core Review`;
  const subtopics =
    state.syllabusTopics.find((t) => t.subjectId === targetSubject.id)?.subtopics ?? [
      'Key Concepts',
      'JAMB Application',
    ];

  const aiCheck = getAiAvailability(state.settings.aiTutorEnabled);
  const aiOpening = aiCheck.available
    ? await generateCooperativeTutorialOpening({
        aiTutorEnabled: state.settings.aiTutorEnabled,
        subjectName: targetSubject.name,
        topicTitle,
        subtopics,
      })
    : { ok: false as const, status: aiCheck };

  return store.mutate((draft) => {
    const existingIdx = draft.tutorialSessions.findIndex((t) => t.dateKey === clock.dateKey);
    const id = crypto.randomUUID();
    const session: StoredTutorialSession = aiOpening.ok
      ? {
          id,
          dateKey: clock.dateKey,
          dayOfWeek: slot.dayName,
          subjectId: targetSubject.id,
          subjectName: targetSubject.name,
          topicTitle,
          status: 'live',
          statusNote: 'Live Cooperative AI Tutorial Session',
          messages: [
            {
              id: crypto.randomUUID(),
              authorName: 'LiftOff AI Tutor',
              authorRole: 'ai',
              stageTag: 'Introduction & Explanation',
              content: aiOpening.text,
              createdAt: new Date().toISOString(),
            },
          ],
          assignmentId: null,
          startedAt: new Date().toISOString(),
        }
      : {
          id,
          dateKey: clock.dateKey,
          dayOfWeek: slot.dayName,
          subjectId: targetSubject.id,
          subjectName: targetSubject.name,
          topicTitle,
          status: 'ai_unavailable',
          statusNote: aiOpening.status.message,
          messages: [
            {
              id: crypto.randomUUID(),
              authorName: 'LiftOff System Notice',
              authorRole: 'admin',
              stageTag: 'Service Notice',
              content: `Cooperative AI tutorial unavailable: ${aiOpening.status.message}`,
              createdAt: new Date().toISOString(),
            },
          ],
          assignmentId: null,
          startedAt: new Date().toISOString(),
        };

    session.channelId = postTutorialIntoSubjectChannel(
      draft,
      session,
      targetSubject.id,
      clock.dateKey,
      true,
    );

    if (existingIdx >= 0) {
      draft.tutorialSessions[existingIdx] = session;
    } else {
      draft.tutorialSessions.unshift(session);
    }
    return session;
  });
}
