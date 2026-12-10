import crypto from 'node:crypto';
import type {
  DatabaseState,
  StoredMockPaper,
  StoredNotification,
  StoredReadingSession,
  StoredSubject,
  StoredUser,
} from './seed.ts';
import type {
  AdaptivePracticeMode,
  AdaptivePracticeQuestion,
  LearningAnalyticsSummary,
  MistakeNotebookItem,
  MockCoverageReport,
  MockSubjectCountStatus,
  MockSubjectCoverageSummary,
  PlannerDayItem,
  ReadingStats,
  StudyPlanSummary,
  TopicMasterySummary,
} from '../src/types/app.ts';

export const MOCK_SCORING_NOTICE =
  "Scored using LiftOff Academy's JAMB-format practice weighting ((correct / total) × 100 per subject = 400 max; no negative marking). Official UTME equating is proprietary to JAMB.";

export interface LagosClock {
  dateKey: string; // YYYY-MM-DD
  dayOfWeekIndex: number; // 0=Sun, 1=Mon ... 6=Sat
  dayName: string;
  hour: number;
  minute: number;
  second: number;
  isoNow: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function getLagosClock(date = new Date()): LagosClock {
  const tz = process.env.TZ || 'Africa/Lagos';
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = fmt.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const year = get('year');
  const month = get('month');
  const day = get('day');
  const weekday = get('weekday');
  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));
  const second = Number(get('second'));
  const dayOfWeekIndex = DAY_NAMES.indexOf(weekday);

  return {
    dateKey: `${year}-${month}-${day}`,
    dayOfWeekIndex: dayOfWeekIndex >= 0 ? dayOfWeekIndex : date.getUTCDay(),
    dayName: weekday || DAY_NAMES[date.getUTCDay()],
    hour,
    minute,
    second,
    isoNow: date.toISOString(),
  };
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function getDayOfWeekFromDateKey(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function getSaturdayWeekKey(clock: LagosClock): string {
  // Returns the upcoming or current week's Saturday dateKey (YYYY-MM-DD)
  const diffToSaturday = (6 - clock.dayOfWeekIndex + 7) % 7;
  // On Sunday (0), next Saturday is +6; on Saturday (6), it is today (0)
  return addDaysToDateKey(clock.dateKey, diffToSaturday);
}

export interface TimetableSlot {
  dayIndex: number;
  dayOfWeekIndex: number;
  dayName: string;
  subjectId: string | null;
  subjectName: string;
  timeLabel: string;
  activity: string;
  description: string;
  isSunday: boolean;
  isRestDay: boolean;
}

export const WEEKLY_GENERAL_TIMETABLE: TimetableSlot[] = [
  {
    dayIndex: 1,
    dayOfWeekIndex: 1,
    dayName: 'Monday',
    subjectId: 'subj-physics',
    subjectName: 'Physics',
    timeLabel: '8:00 PM WAT',
    activity: 'Cooperative AI tutorial, 8:00 PM',
    description: '8:00 PM Physics interactive group tutorial & follow-up daily assignment.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 2,
    dayOfWeekIndex: 2,
    dayName: 'Tuesday',
    subjectId: 'subj-chemistry',
    subjectName: 'Chemistry',
    timeLabel: '8:00 PM WAT',
    activity: 'Cooperative AI tutorial, 8:00 PM',
    description: '8:00 PM Chemistry interactive group tutorial & follow-up daily assignment.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 3,
    dayOfWeekIndex: 3,
    dayName: 'Wednesday',
    subjectId: 'subj-biology',
    subjectName: 'Biology',
    timeLabel: '8:00 PM WAT',
    activity: 'Cooperative AI tutorial, 8:00 PM',
    description: '8:00 PM Biology interactive group tutorial & follow-up daily assignment.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 4,
    dayOfWeekIndex: 4,
    dayName: 'Thursday',
    subjectId: 'subj-math',
    subjectName: 'Mathematics',
    timeLabel: '8:00 PM WAT',
    activity: 'Cooperative AI tutorial, 8:00 PM',
    description: '8:00 PM Mathematics interactive group tutorial & follow-up daily assignment.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 5,
    dayOfWeekIndex: 5,
    dayName: 'Friday',
    subjectId: 'subj-government',
    subjectName: 'Government',
    timeLabel: '8:00 PM WAT',
    activity: 'Cooperative AI tutorial, 8:00 PM',
    description: '8:00 PM Government interactive group tutorial & follow-up daily assignment.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 6,
    dayOfWeekIndex: 6,
    dayName: 'Saturday',
    subjectId: 'subj-english',
    subjectName: 'Use of English',
    timeLabel: '8:00 AM – 6:00 PM & 8:00 PM',
    activity: 'Weekly Mock Exam (8 AM – 6 PM) & Cooperative tutorial (8:00 PM)',
    description: 'Weekly Mock Exam (8 AM – 6 PM WAT) followed by 8:00 PM Use of English tutorial.',
    isSunday: false,
    isRestDay: false,
  },
  {
    dayIndex: 0,
    dayOfWeekIndex: 0,
    dayName: 'Sunday',
    subjectId: null,
    subjectName: 'Rest & Reflection',
    timeLabel: 'All Day',
    activity: 'No academic activities — Bible passage only',
    description: 'No academic lessons, reading targets, assignments, or exams — Bible passage only.',
    isSunday: true,
    isRestDay: true,
  },
];

export function getTimetableForDay(dayIndex: number): TimetableSlot {
  return (
    WEEKLY_GENERAL_TIMETABLE.find((s) => s.dayIndex === dayIndex) ??
    WEEKLY_GENERAL_TIMETABLE[6]
  );
}

export function orderSubjectIdsEnglishFirst(subjectIds: string[]): string[] {
  const unique = Array.from(new Set(subjectIds));
  return unique.sort((a, b) => {
    if (a === 'subj-english') return -1;
    if (b === 'subj-english') return 1;
    return a.localeCompare(b);
  });
}

export function buildCombinationKey(subjectIds: string[]): string {
  return orderSubjectIdsEnglishFirst(subjectIds).join('+');
}

export function validateUtmeCombination(
  subjects: StoredSubject[],
  subjectIds: unknown,
): { ok: true; subjectIds: string[] } | { ok: false; error: string } {
  if (!Array.isArray(subjectIds)) {
    return { ok: false, error: 'Please select your four JAMB UTME subjects.' };
  }
  const unique = Array.from(
    new Set(subjectIds.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)),
  );
  if (unique.length !== 4) {
    return {
      ok: false,
      error: 'You must select exactly four distinct JAMB subjects (Use of English plus 3 others).',
    };
  }
  if (!unique.includes('subj-english')) {
    return {
      ok: false,
      error: 'Use of English is compulsory for all UTME candidates and must be included.',
    };
  }
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  for (const id of unique) {
    const subj = subjectMap.get(id);
    if (!subj) {
      return { ok: false, error: `Unknown subject ID selected (${id}).` };
    }
    if (subj.isEligibleUtme === false) {
      return {
        ok: false,
        error: `${subj.name} is not an official IBASS UTME subject. Please select from the 13 official UTME subjects.`,
      };
    }
  }
  return { ok: true, subjectIds: orderSubjectIdsEnglishFirst(unique) };
}

export function buildStudyPlan(state: DatabaseState, user: StoredUser): StudyPlanSummary {
  const clock = getLagosClock();
  const examDate = state.settings.jambExamDate;
  const selectedIds = new Set(user.selectedSubjectIds);
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));
  const completedTopicIds = new Set(
    state.syllabusProgress.filter((p) => p.userId === user.id).map((p) => p.topicId),
  );

  // Structured deterministic topic ordering excluding admin-rejected topics
  const allRequiredTopics = state.syllabusTopics
    .filter((t) => selectedIds.has(t.subjectId) && t.verificationStatus !== 'rejected')
    .sort((a, b) => {
      const sa = subjectMap.get(a.subjectId)?.sortOrder ?? 99;
      const sb = subjectMap.get(b.subjectId)?.sortOrder ?? 99;
      if (sa !== sb) return sa - sb;
      return a.sortOrder - b.sortOrder;
    });

  const verifiedTopics = allRequiredTopics.filter((t) => t.verificationStatus === 'verified');
  const completedVerifiedTopics = verifiedTopics.filter((t) => completedTopicIds.has(t.id));
  const officialCompletionPercentage =
    verifiedTopics.length > 0
      ? Math.round((completedVerifiedTopics.length / verifiedTopics.length) * 100)
      : 0;

  const referenceTopics = allRequiredTopics.filter(
    (t) => t.verificationStatus === 'reference_unverified',
  );
  const completedReferenceTopics = referenceTopics.filter((t) => completedTopicIds.has(t.id));

  const remainingTopics = allRequiredTopics.filter((t) => !completedTopicIds.has(t.id));
  const completedTopicsCount = allRequiredTopics.length - remainingTopics.length;
  const syllabusComplete =
    selectedIds.size === 4 &&
    verifiedTopics.length > 0 &&
    completedVerifiedTopics.length === verifiedTopics.length;

  // Calculate days until exam and non-Sunday study days
  let daysUntilExam: number | null = null;
  let horizonStudyDates: string[] = [];

  if (examDate) {
    const startMs = Date.parse(`${clock.dateKey}T00:00:00Z`);
    const endMs = Date.parse(`${examDate}T00:00:00Z`);
    const diffDays = Math.max(0, Math.ceil((endMs - startMs) / 86_400_000));
    daysUntilExam = diffDays;

    for (let i = 0; i < Math.max(1, diffDays); i += 1) {
      const dk = addDaysToDateKey(clock.dateKey, i);
      if (getDayOfWeekFromDateKey(dk) !== 0) {
        horizonStudyDates.push(dk);
      }
    }
  } else {
    // Default 30-day rolling study horizon when exam date not yet set
    for (let i = 0; i < 35; i += 1) {
      const dk = addDaysToDateKey(clock.dateKey, i);
      if (getDayOfWeekFromDateKey(dk) !== 0) {
        horizonStudyDates.push(dk);
      }
    }
  }

  const remainingStudyDays = Math.max(1, horizonStudyDates.length);
  const dailyTopicTarget =
    remainingTopics.length === 0
      ? 0
      : Math.max(1, Math.ceil(remainingTopics.length / remainingStudyDays));
  const weeklyTopicTarget = dailyTopicTarget * 6;

  // Distribute topics deterministically across the next 14 calendar days (excluding Sundays!)
  const schedule: PlannerDayItem[] = [];
  let cursor = 0;
  let expectedCompletionDate: string | null = null;

  // First determine expected completion date across full study dates
  if (remainingTopics.length === 0 && allRequiredTopics.length > 0) {
    expectedCompletionDate = clock.dateKey;
  } else if (remainingTopics.length > 0) {
    const daysNeeded = Math.ceil(remainingTopics.length / dailyTopicTarget);
    const targetIdx = Math.min(horizonStudyDates.length - 1, Math.max(0, daysNeeded - 1));
    expectedCompletionDate = horizonStudyDates[targetIdx] ?? null;
  }

  // Round-robin interleave across the student's 4 subjects so every day is balanced
  const buckets = user.selectedSubjectIds.map((sid) =>
    remainingTopics.filter((t) => t.subjectId === sid),
  );
  const orderedBalanced: typeof remainingTopics = [];
  let added = true;
  let round = 0;
  while (added) {
    added = false;
    for (const b of buckets) {
      if (round < b.length) {
        orderedBalanced.push(b[round]);
        added = true;
      }
    }
    round += 1;
  }

  for (let i = 0; i < 14; i += 1) {
    const dk = addDaysToDateKey(clock.dateKey, i);
    const dow = getDayOfWeekFromDateKey(dk);
    const dayName = DAY_NAMES[dow];
    const isSunday = dow === 0;

    if (isSunday) {
      schedule.push({
        date: dk,
        dayLabel: i === 0 ? `Today (${dayName})` : `${dayName}, ${dk}`,
        isSunday: true,
        topics: [],
      });
      continue;
    }

    const dayTopics: PlannerDayItem['topics'] = [];
    for (let k = 0; k < dailyTopicTarget && cursor < orderedBalanced.length; k += 1) {
      const topic = orderedBalanced[cursor];
      cursor += 1;
      const quiz = state.quizzes.find((q) => q.subjectId === topic.subjectId) ?? null;
      dayTopics.push({
        topicId: topic.id,
        subjectId: topic.subjectId,
        subjectName: subjectMap.get(topic.subjectId)?.name ?? 'Subject',
        section: topic.section,
        title: topic.title,
        subtopics: topic.subtopics,
        objectives: topic.objectives,
        recommendedMinutes: topic.recommendedMinutes,
        completed: completedTopicIds.has(topic.id),
        practiceQuizId: quiz?.id ?? null,
        examYear: topic.examYear,
        source: topic.source,
        sourceUrl: topic.sourceUrl,
        verificationStatus: topic.verificationStatus,
      });
    }

    schedule.push({
      date: dk,
      dayLabel: i === 0 ? `Today (${dayName})` : i === 1 ? `Tomorrow (${dayName})` : `${dayName}, ${dk}`,
      isSunday: false,
      topics: dayTopics,
    });
  }

  return {
    jambExamDate: examDate,
    jambExamWindowStart: state.settings.jambExamWindowStart ?? null,
    jambExamWindowEnd: state.settings.jambExamWindowEnd ?? null,
    jambExamLabel: state.settings.jambExamLabel || '2027 JAMB UTME Examination Window',
    daysUntilExam,
    remainingStudyDays: examDate ? horizonStudyDates.length : 0,
    totalRequiredTopics: allRequiredTopics.length,
    completedTopicsCount,
    remainingTopicsCount: remainingTopics.length,
    officialVerifiedTopicsCount: verifiedTopics.length,
    completedVerifiedTopicsCount: completedVerifiedTopics.length,
    officialCompletionPercentage,
    referenceTopicsCount: referenceTopics.length,
    completedReferenceTopicsCount: completedReferenceTopics.length,
    dailyTopicTarget,
    weeklyTopicTarget,
    expectedCompletionDate,
    syllabusComplete,
    schedule,
  };
}

export function getActiveSessionElapsedSeconds(
  session: StoredReadingSession,
  nowMs = Date.now(),
): number {
  let seconds = session.accumulatedSeconds;
  if (!session.pausedAt && !session.isCompleted) {
    const endOfSessionDayMs = Date.parse(`${session.dateKey}T23:59:59+01:00`);
    const effectiveNowMs = Number.isFinite(endOfSessionDayMs)
      ? Math.min(nowMs, endOfSessionDayMs)
      : nowMs;
    const runningMs = Math.max(0, effectiveNowMs - Date.parse(session.startedAt));
    seconds += Math.floor(runningMs / 1000);
  }
  // Sanity cap single session at 4 hours to prevent unstopped tab anomalies
  return Math.min(Math.max(0, seconds), 4 * 3600);
}

export function finalizeStaleReadingSessions(
  state: DatabaseState,
  userId: string | undefined,
  currentDateKey: string,
): number {
  let closedCount = 0;
  for (let i = state.readingSessions.length - 1; i >= 0; i -= 1) {
    const s = state.readingSessions[i];
    if ((!userId || s.userId === userId) && !s.isCompleted && s.dateKey !== currentDateKey) {
      const secs = getActiveSessionElapsedSeconds(s);
      if (secs < 5) {
        state.readingSessions.splice(i, 1);
      } else {
        s.accumulatedSeconds = secs;
        s.pausedAt = null;
        s.isCompleted = true;
        s.endedAt = `${s.dateKey}T23:59:59+01:00`;
      }
      closedCount += 1;
    }
  }
  return closedCount;
}

export function computeReadingStats(
  state: DatabaseState,
  user: StoredUser,
  nowMs = Date.now(),
): ReadingStats {
  const clock = getLagosClock(new Date(nowMs));
  const dailyTargetMinutes = Math.max(180, user.availableReadingMinutes || 180);
  const dailyTargetSeconds = dailyTargetMinutes * 60;
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));

  const userSessions = state.readingSessions.filter((s) => s.userId === user.id);
  const activeSession = userSessions.find((s) => !s.isCompleted) ?? null;

  const secondsByDate = new Map<string, number>();
  let totalSeconds = 0;

  for (const s of userSessions) {
    const secs = s.isCompleted
      ? s.accumulatedSeconds
      : getActiveSessionElapsedSeconds(s, nowMs);
    totalSeconds += secs;
    secondsByDate.set(s.dateKey, (secondsByDate.get(s.dateKey) ?? 0) + secs);
  }

  const todaySeconds = secondsByDate.get(clock.dateKey) ?? 0;
  const remainingTodaySeconds = Math.max(0, dailyTargetSeconds - todaySeconds);

  // Weekly seconds (last 7 days including today)
  let weeklySeconds = 0;
  for (let i = 0; i < 7; i += 1) {
    const dk = addDaysToDateKey(clock.dateKey, -i);
    weeklySeconds += secondsByDate.get(dk) ?? 0;
  }

  // Streak & Missed Days since registration (excluding Sundays!)
  const regDateKey = getLagosClock(new Date(user.createdAt)).dateKey;
  let streakDays = 0;
  let streakBroken = false;
  let missedDays = 0;
  let evaluatedDays = 0;
  let metDays = 0;

  for (let i = 0; i < 90; i += 1) {
    const dk = addDaysToDateKey(clock.dateKey, -i);
    if (dk < regDateKey) break;
    const dow = getDayOfWeekFromDateKey(dk);
    if (dow === 0) continue; // Sunday is rest day

    const daySecs = secondsByDate.get(dk) ?? 0;
    const metTarget = daySecs >= dailyTargetSeconds;

    if (i === 0) {
      // Today only counts toward streak once met; doesn't count as missed until day ends
      if (metTarget) {
        streakDays += 1;
        metDays += 1;
        evaluatedDays += 1;
      }
      continue;
    }

    evaluatedDays += 1;
    if (metTarget) {
      metDays += 1;
      if (!streakBroken) streakDays += 1;
    } else {
      missedDays += 1;
      streakBroken = true;
    }
  }

  const consistencyPercentage =
    evaluatedDays > 0 ? Math.round((metDays / evaluatedDays) * 100) : todaySeconds > 0 ? 100 : 0;

  const recentLogs = userSessions
    .filter((s) => s.isCompleted && s.endedAt)
    .sort((a, b) => (b.endedAt ?? '').localeCompare(a.endedAt ?? ''))
    .slice(0, 8)
    .map((s) => ({
      id: s.id,
      subjectId: s.subjectId,
      subjectName: subjectMap.get(s.subjectId) ?? 'Subject',
      durationSeconds: s.accumulatedSeconds,
      endedAt: s.endedAt!,
    }));

  // Contextual, non-repetitive encouragement
  const yesterdayKey = addDaysToDateKey(clock.dateKey, -1);
  const yesterdaySecs = secondsByDate.get(yesterdayKey) ?? 0;
  const remainingTopics =
    state.syllabusTopics.filter(
      (t) =>
        user.selectedSubjectIds.includes(t.subjectId) && t.verificationStatus !== 'rejected',
    ).length - state.syllabusProgress.filter((p) => p.userId === user.id).length;

  let encouragement: string;
  if (clock.dayOfWeekIndex === 0) {
    encouragement =
      'Today is Sunday—step away from study timers, reflect on the Bible passage, and rest well for Monday.';
  } else if (todaySeconds >= dailyTargetSeconds) {
    encouragement = `Target reached! You have logged ${Math.round(todaySeconds / 60)} minutes today${
      streakDays > 1 ? ` and extended your streak to ${streakDays} study days` : ''
    }. ${remainingTopics > 0 ? `${remainingTopics} syllabus topics remain ahead of JAMB.` : ''}`;
  } else if (todaySeconds > 0) {
    const minsLeft = Math.ceil(remainingTodaySeconds / 60);
    const deltaText =
      yesterdaySecs > 0
        ? todaySeconds >= yesterdaySecs
          ? 'You are already pacing ahead of yesterday.'
          : `You logged ${Math.round(yesterdaySecs / 60)} min yesterday—keep building momentum.`
        : 'Steady focus compounds every day.';
    encouragement = `${minsLeft} minutes left to reach your 3-hour daily target. ${deltaText}`;
  } else if (missedDays > 0) {
    encouragement = `Start a fresh timer session today—${remainingTopics} syllabus topics remain, and one focused 90-minute block gets you halfway to today's target.`;
  } else {
    encouragement =
      'Your daily 3-hour target is open. Start a reading timer on one of your four JAMB subjects to stay on schedule.';
  }

  return {
    dailyTargetMinutes,
    todaySeconds,
    remainingTodaySeconds,
    weeklySeconds,
    totalHours: Number((totalSeconds / 3600).toFixed(2)),
    streakDays,
    missedDays,
    consistencyPercentage,
    activeSession: activeSession
      ? {
          id: activeSession.id,
          subjectId: activeSession.subjectId,
          startedAt: activeSession.startedAt,
          pausedAt: activeSession.pausedAt,
          accumulatedSeconds: activeSession.accumulatedSeconds,
        }
      : null,
    recentLogs,
    encouragement,
  };
}

export function buildMockCoverageReport(state: DatabaseState): MockCoverageReport {
  const eligibleSubjects = state.subjects.filter((s) => s.isEligibleUtme !== false);
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));

  // Detect duplicate normalized prompts per subject
  const dupGroups = new Map<string, { subjectId: string; text: string; ids: string[] }>();
  let approvedQuestions = 0;
  let pendingReviewQuestions = 0;
  let rejectedQuestions = 0;
  let humanReviewedQuestions = 0;
  let unlinkedQuestionsCount = 0;

  for (const q of state.mockQuestions) {
    const status = q.verificationStatus ?? (q.isApproved ? 'approved' : 'pending_review');
    if (status === 'approved' && q.isApproved) approvedQuestions += 1;
    else if (status === 'rejected') rejectedQuestions += 1;
    else pendingReviewQuestions += 1;

    if (q.humanReviewed) humanReviewedQuestions += 1;
    if (!q.syllabusTopicId) unlinkedQuestionsCount += 1;

    const normKey = `${q.subjectId}::${q.questionText.trim().toLowerCase()}`;
    const existing = dupGroups.get(normKey);
    if (existing) {
      existing.ids.push(q.id);
    } else {
      dupGroups.set(normKey, {
        subjectId: q.subjectId,
        text: q.questionText.trim(),
        ids: [q.id],
      });
    }
  }

  const duplicates = Array.from(dupGroups.values())
    .filter((g) => g.ids.length > 1)
    .map((g) => ({
      subjectId: g.subjectId,
      subjectName: subjectMap.get(g.subjectId) ?? g.subjectId,
      questionText: g.text,
      questionIds: g.ids,
    }));

  const bySubject: MockSubjectCoverageSummary[] = eligibleSubjects.map((subj) => {
    const targetMinimum = subj.id === 'subj-english' ? 500 : 400;
    const subjQuestions = state.mockQuestions.filter((q) => q.subjectId === subj.id);
    const subjTopics = state.syllabusTopics.filter(
      (t) => t.subjectId === subj.id && t.verificationStatus !== 'rejected',
    );

    const topicBuckets = new Map<
      string,
      { total: number; approved: number; pending: number }
    >();
    for (const t of subjTopics) {
      topicBuckets.set(t.id, { total: 0, approved: 0, pending: 0 });
    }

    let subjApproved = 0;
    let subjPending = 0;
    let subjRejected = 0;
    let liftoffOriginalCount = 0;
    let verifiedPastCount = 0;
    let humanReviewedCount = 0;
    let easyCount = 0;
    let mediumCount = 0;
    let hardCount = 0;
    let calculationCount = 0;

    for (const q of subjQuestions) {
      const status = q.verificationStatus ?? (q.isApproved ? 'approved' : 'pending_review');
      if (status === 'approved' && q.isApproved) subjApproved += 1;
      else if (status === 'rejected') subjRejected += 1;
      else subjPending += 1;

      if (q.difficulty === 'easy') easyCount += 1;
      else if (q.difficulty === 'medium') mediumCount += 1;
      else hardCount += 1;

      if (
        /\d/.test(q.questionText) &&
        /calculate|find|compute|evaluate|solve|determine|simplify|integrate|differentiate|distance|speed|velocity|force|current|voltage|mass|ratio|angle|area|volume|probab|mean|median|matrix|gradient|log|sin|cos|tan|root|derivative|limit|vector|work|power|energy|pressure|ohm|resistor|capacitor|wave|frequency|half-life|mole|concentration|ph|rate/i.test(
          q.questionText,
        )
      ) {
        calculationCount += 1;
      }

      if (q.sourceLabel === 'liftoff_original_practice' || q.sourceLabel === 'practice_bank') {
        liftoffOriginalCount += 1;
      } else if (q.sourceLabel === 'verified_past_question') {
        verifiedPastCount += 1;
      }
      if (q.humanReviewed) humanReviewedCount += 1;

      if (q.syllabusTopicId && topicBuckets.has(q.syllabusTopicId)) {
        const b = topicBuckets.get(q.syllabusTopicId)!;
        b.total += 1;
        if (status === 'approved' && q.isApproved) b.approved += 1;
        else if (status === 'pending_review') b.pending += 1;
      }
    }

    const recommendedMinPerTopic = subjTopics.length > 0 ? Math.max(1, Math.floor(targetMinimum / subjTopics.length)) : 1;
    const topics = subjTopics.map((t) => {
      const b = topicBuckets.get(t.id) ?? { total: 0, approved: 0, pending: 0 };
      return {
        topicId: t.id,
        topicTitle: t.title,
        section: t.section,
        totalQuestions: b.total,
        approvedQuestions: b.approved,
        pendingQuestions: b.pending,
        needsMore: b.approved < recommendedMinPerTopic,
      };
    });

    const uncoveredTopics = topics
      .filter((t) => t.totalQuestions === 0)
      .map((t) => ({ topicId: t.topicId, topicTitle: t.topicTitle }));

    return {
      subjectId: subj.id,
      subjectName: subj.name,
      targetMinimum,
      totalQuestions: subjQuestions.length,
      approvedQuestions: subjApproved,
      pendingReviewQuestions: subjPending,
      rejectedQuestions: subjRejected,
      liftoffOriginalCount,
      verifiedPastCount,
      humanReviewedCount,
      totalTopics: subjTopics.length,
      coveredTopicsCount: subjTopics.length - uncoveredTopics.length,
      uncoveredTopicsCount: uncoveredTopics.length,
      easyCount,
      mediumCount,
      hardCount,
      calculationCount,
      uncoveredTopics,
      topics,
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    totalQuestions: state.mockQuestions.length,
    approvedQuestions,
    pendingReviewQuestions,
    rejectedQuestions,
    humanReviewedQuestions,
    unlinkedQuestionsCount,
    duplicateCount: duplicates.length,
    duplicates,
    bySubject,
  };
}

function pickBalancedQuestions(
  pool: DatabaseState['mockQuestions'],
  target: number,
  usedIds: Set<string>,
  seenTexts: Set<string>,
): string[] {
  if (target <= 0 || pool.length === 0) return [];
  const byTopic = new Map<string, DatabaseState['mockQuestions']>();
  for (const q of pool) {
    const key = q.syllabusTopicId || q.topic || 'general';
    if (!byTopic.has(key)) byTopic.set(key, []);
    byTopic.get(key)!.push(q);
  }
  const topicKeys = Array.from(byTopic.keys()).sort((a, b) => a.localeCompare(b));
  for (const k of topicKeys) {
    byTopic.get(k)!.sort((a, b) => a.id.localeCompare(b.id));
  }

  const picked: string[] = [];
  let madeProgress = true;
  let round = 0;

  while (picked.length < target && madeProgress) {
    madeProgress = false;
    for (const k of topicKeys) {
      if (picked.length >= target) break;
      const bucket = byTopic.get(k)!;
      if (round < bucket.length) {
        const q = bucket[round];
        const norm = q.questionText.trim().toLowerCase();
        if (!usedIds.has(q.id) && !seenTexts.has(norm)) {
          usedIds.add(q.id);
          seenTexts.add(norm);
          picked.push(q.id);
        }
        madeProgress = true;
      }
    }
    round += 1;
  }

  return picked;
}

export function selectMockQuestionsForCombination(
  state: DatabaseState,
  subjectIds: string[],
  weekKey?: string,
): {
  orderedSubjectIds: string[];
  questionIds: string[];
  subjectCounts: MockSubjectCountStatus[];
  expectedTotalQuestions: number;
} {
  const scoringCfg = state.settings.mockScoringConfig ?? {
    englishQuestionCount: 60,
    subjectQuestionCount: 40,
    subjectMaxScore: 100,
    durationMinutes: 120,
    negativeMarking: false,
  };
  const orderedSubjectIds = orderSubjectIdsEnglishFirst(subjectIds);
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const approvedBank = state.mockQuestions.filter(
    (q) =>
      q.isApproved &&
      (q.verificationStatus === undefined || q.verificationStatus === 'approved'),
  );

  // Track questions already served in prior weekly papers so we avoid repeating questions across weeks
  const previouslyUsedIds = new Set<string>();
  for (const paper of state.mockPapers) {
    if (!weekKey || paper.weekKey !== weekKey) {
      for (const qId of paper.questionIds) {
        previouslyUsedIds.add(qId);
      }
    }
  }

  const usedIds = new Set<string>();
  const questionIds: string[] = [];
  const subjectCounts: MockSubjectCountStatus[] = [];

  for (const sid of orderedSubjectIds) {
    const target =
      sid === 'subj-english' ? scoringCfg.englishQuestionCount : scoringCfg.subjectQuestionCount;
    const seenTexts = new Set<string>();
    const subjQuestions = approvedBank.filter((q) => q.subjectId === sid);

    if (sid === 'subj-english') {
      const novelTarget = Math.min(state.prescribedNovel?.mockTargetQuestions ?? 10, target);
      const isNovelQuestion = (q: (typeof subjQuestions)[number]) =>
        Boolean(q.isPrescribedNovel) || /wounds\s+to\s+wings/i.test(q.topic || '');
      const novelPool = subjQuestions.filter(isNovelQuestion);
      const nonNovelPool = subjQuestions.filter((q) => !isNovelQuestion(q));

      const freshNovel = novelPool.filter((q) => !previouslyUsedIds.has(q.id));
      const fallbackNovel = novelPool.filter((q) => previouslyUsedIds.has(q.id));
      const pickedNovelFresh = pickBalancedQuestions(freshNovel, novelTarget, usedIds, seenTexts);
      const pickedNovelFallback =
        pickedNovelFresh.length < novelTarget
          ? pickBalancedQuestions(
              fallbackNovel,
              novelTarget - pickedNovelFresh.length,
              usedIds,
              seenTexts,
            )
          : [];
      const pickedNovel = [...pickedNovelFresh, ...pickedNovelFallback];

      const generalTarget = target - pickedNovel.length;
      const freshGeneral = nonNovelPool.filter((q) => !previouslyUsedIds.has(q.id));
      const fallbackGeneral = nonNovelPool.filter((q) => previouslyUsedIds.has(q.id));
      const pickedGenFresh = pickBalancedQuestions(freshGeneral, generalTarget, usedIds, seenTexts);
      const pickedGenFallback =
        pickedGenFresh.length < generalTarget
          ? pickBalancedQuestions(
              fallbackGeneral,
              generalTarget - pickedGenFresh.length,
              usedIds,
              seenTexts,
            )
          : [];

      const allPicked = [...pickedGenFresh, ...pickedGenFallback, ...pickedNovel];
      questionIds.push(...allPicked);
      subjectCounts.push({
        subjectId: sid,
        subjectName: subjectMap.get(sid) ?? sid,
        count: allPicked.length,
        target,
      });
      continue;
    }

    const freshPool = subjQuestions.filter((q) => !previouslyUsedIds.has(q.id));
    const fallbackPool = subjQuestions.filter((q) => previouslyUsedIds.has(q.id));

    const pickedFresh = pickBalancedQuestions(freshPool, target, usedIds, seenTexts);
    const remaining = target - pickedFresh.length;
    const pickedFallback =
      remaining > 0 ? pickBalancedQuestions(fallbackPool, remaining, usedIds, seenTexts) : [];

    const allPicked = [...pickedFresh, ...pickedFallback];
    questionIds.push(...allPicked);

    subjectCounts.push({
      subjectId: sid,
      subjectName: subjectMap.get(sid) ?? sid,
      count: allPicked.length,
      target,
    });
  }

  const expectedTotalQuestions = orderedSubjectIds.reduce(
    (sum, sid) =>
      sum +
      (sid === 'subj-english' ? scoringCfg.englishQuestionCount : scoringCfg.subjectQuestionCount),
    0,
  );

  return { orderedSubjectIds, questionIds, subjectCounts, expectedTotalQuestions };
}

export function getPaperSubjectCounts(
  state: DatabaseState,
  paper: StoredMockPaper,
): { subjectCounts: MockSubjectCountStatus[]; expectedTotalQuestions: number } {
  const scoringCfg = state.settings.mockScoringConfig ?? {
    englishQuestionCount: 60,
    subjectQuestionCount: 40,
    subjectMaxScore: 100,
    durationMinutes: 120,
    negativeMarking: false,
  };
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const questionMap = new Map(state.mockQuestions.map((q) => [q.id, q]));
  const orderedSubjectIds = orderSubjectIdsEnglishFirst(paper.subjectIds);
  const countMap = new Map<string, number>();
  for (const sid of orderedSubjectIds) countMap.set(sid, 0);

  for (const qId of paper.questionIds) {
    const q = questionMap.get(qId);
    if (!q) continue;
    countMap.set(q.subjectId, (countMap.get(q.subjectId) ?? 0) + 1);
  }

  const subjectCounts: MockSubjectCountStatus[] = orderedSubjectIds.map((sid) => ({
    subjectId: sid,
    subjectName: subjectMap.get(sid) ?? sid,
    count: countMap.get(sid) ?? 0,
    target:
      sid === 'subj-english' ? scoringCfg.englishQuestionCount : scoringCfg.subjectQuestionCount,
  }));

  const expectedTotalQuestions = subjectCounts.reduce((sum, s) => sum + s.target, 0);
  return { subjectCounts, expectedTotalQuestions };
}

export function ensureMockPaperForCombination(
  state: DatabaseState,
  weekKey: string,
  subjectIds: string[],
): StoredMockPaper {
  const orderedSubjectIds = orderSubjectIdsEnglishFirst(subjectIds);
  const combinationKey = buildCombinationKey(orderedSubjectIds);
  const existing = state.mockPapers.find(
    (p) => p.weekKey === weekKey && p.combinationKey === combinationKey,
  );
  if (existing) return existing;

  const { questionIds } = selectMockQuestionsForCombination(state, orderedSubjectIds, weekKey);
  const durationMinutes = state.settings.mockScoringConfig?.durationMinutes ?? 120;

  // Auto-assembled strictly from already-approved bank questions so students are never blocked on Saturday.
  // Administrators can override, inspect, or regenerate anytime in Admin Portal.
  const paper: StoredMockPaper = {
    id: crypto.randomUUID(),
    weekKey,
    combinationKey,
    subjectIds: orderedSubjectIds,
    questionIds,
    durationMinutes,
    isApproved: questionIds.length > 0,
    createdAt: new Date().toISOString(),
  };
  state.mockPapers.push(paper);
  return paper;
}

export function rebuildMockPaperQuestions(
  state: DatabaseState,
  paper: StoredMockPaper,
): StoredMockPaper {
  const { orderedSubjectIds, questionIds } = selectMockQuestionsForCombination(
    state,
    paper.subjectIds,
    paper.weekKey,
  );
  paper.subjectIds = orderedSubjectIds;
  paper.questionIds = questionIds;
  paper.durationMinutes = state.settings.mockScoringConfig?.durationMinutes ?? 120;
  paper.isApproved = questionIds.length > 0;
  return paper;
}

export function gradeMockAttempt(
  state: DatabaseState,
  attempt: {
    questionIds: string[];
    answers: Record<string, number>;
  },
  subjectIds: string[],
) {
  const questionMap = new Map(state.mockQuestions.map((q) => [q.id, q]));
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const subjectMaxScore = state.settings.mockScoringConfig?.subjectMaxScore ?? 100;
  const orderedSubjectIds = orderSubjectIdsEnglishFirst(subjectIds);

  const perSubject = new Map<string, { correct: number; total: number }>();
  for (const sid of orderedSubjectIds) {
    perSubject.set(sid, { correct: 0, total: 0 });
  }

  let rawCorrect = 0;
  let totalQuestions = 0;

  for (const qId of attempt.questionIds) {
    const q = questionMap.get(qId);
    if (!q) continue;
    totalQuestions += 1;
    const bucket = perSubject.get(q.subjectId) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    // Configurable practice weighting with zero negative marking
    if (attempt.answers[qId] === q.correctIndex) {
      rawCorrect += 1;
      bucket.correct += 1;
    }
    perSubject.set(q.subjectId, bucket);
  }

  const subjectBreakdown = Array.from(perSubject.entries()).map(([subjectId, counts]) => ({
    subjectId,
    subjectName: subjectMap.get(subjectId) ?? subjectId,
    correct: counts.correct,
    total: counts.total,
    scoreOver100:
      counts.total > 0
        ? Number(((counts.correct / counts.total) * subjectMaxScore).toFixed(2))
        : 0,
  }));

  const scoreOver400 = Number(
    subjectBreakdown.reduce((sum, s) => sum + s.scoreOver100, 0).toFixed(2),
  );

  return {
    rawCorrect,
    totalQuestions,
    scoreOver400,
    subjectBreakdown,
  };
}

export function pushNotification(
  state: DatabaseState,
  notif: Omit<StoredNotification, 'id' | 'readByUserIds' | 'createdAt'>,
): boolean {
  if (notif.dedupeKey && state.notifications.some((n) => n.dedupeKey === notif.dedupeKey)) {
    return false;
  }
  state.notifications.unshift({
    ...notif,
    id: crypto.randomUUID(),
    readByUserIds: [],
    createdAt: new Date().toISOString(),
  });
  if (state.notifications.length > 300) {
    state.notifications = state.notifications.slice(0, 300);
  }
  return true;
}

// ==========================================
// ADAPTIVE LEARNING, MISTAKE NOTEBOOK & SPACED REPETITION
// ==========================================

export function recordQuestionOutcomesForUser(
  state: DatabaseState,
  userId: string,
  outcomes: Array<{
    questionId: string;
    selectedIndex: number | null;
    isCorrect: boolean;
  }>,
  nowIso = new Date().toISOString(),
) {
  if (outcomes.length === 0) return;

  const questionMap = new Map(state.mockQuestions.map((q) => [q.id, q]));
  const quizQuestionMap = new Map(state.quizQuestions.map((qq) => [qq.id, qq]));
  const quizMap = new Map(state.quizzes.map((qz) => [qz.id, qz]));

  if (!state.mistakeNotebookByUser[userId]) state.mistakeNotebookByUser[userId] = [];
  if (!state.spacedRepetitionByUser[userId]) state.spacedRepetitionByUser[userId] = [];
  if (!state.topicMasteryByUser[userId]) state.topicMasteryByUser[userId] = {};

  const mistakes = state.mistakeNotebookByUser[userId];
  const srQueue = state.spacedRepetitionByUser[userId];
  const mastery = state.topicMasteryByUser[userId];

  const addDaysIso = (days: number) =>
    new Date(Date.parse(nowIso) + days * 86_400_000).toISOString();

  for (const item of outcomes) {
    const mq = questionMap.get(item.questionId);
    const qq = !mq ? quizQuestionMap.get(item.questionId) : undefined;
    const parentQuiz = qq ? quizMap.get(qq.quizId) : undefined;

    const subjectId = mq?.subjectId ?? parentQuiz?.subjectId;
    if (!subjectId) continue;

    const syllabusTopicId = mq?.syllabusTopicId ?? null;
    const topicTitle = mq?.syllabusTopicTitle ?? mq?.topic ?? parentQuiz?.title ?? 'General Practice';
    const questionText = mq?.questionText ?? qq?.questionText ?? '';
    const options = mq?.options ?? qq?.options;
    const correctIndex = mq?.correctIndex ?? qq?.correctIndex ?? 0;
    const explanation = mq?.explanation ?? qq?.explanation ?? '';
    if (!questionText || !options) continue;

    // 1. Update Syllabus Topic Mastery
    if (syllabusTopicId) {
      const prev = mastery[syllabusTopicId] ?? { attempts: 0, correct: 0, lastPracticedAt: nowIso };
      mastery[syllabusTopicId] = {
        attempts: prev.attempts + 1,
        correct: prev.correct + (item.isCorrect ? 1 : 0),
        lastPracticedAt: nowIso,
      };
    }

    // 2. Update Spaced Repetition Queue (SM-2 inspired intervals: 1 -> 3 -> 7 -> 14 -> 30 days)
    const srIdx = srQueue.findIndex((s) => s.questionId === item.questionId);
    if (item.isCorrect) {
      if (srIdx >= 0) {
        const cur = srQueue[srIdx];
        const nextReps = cur.repetitions + 1;
        const nextInterval =
          nextReps === 1 ? 1 : nextReps === 2 ? 3 : nextReps === 3 ? 7 : nextReps === 4 ? 14 : 30;
        cur.repetitions = nextReps;
        cur.intervalDays = nextInterval;
        cur.dueAt = addDaysIso(nextInterval);
        cur.lastReviewedAt = nowIso;
      }
    } else {
      if (srIdx >= 0) {
        srQueue[srIdx].repetitions = 0;
        srQueue[srIdx].intervalDays = 1;
        srQueue[srIdx].dueAt = addDaysIso(1);
        srQueue[srIdx].lastReviewedAt = nowIso;
      } else {
        srQueue.push({
          questionId: item.questionId,
          subjectId,
          syllabusTopicId,
          intervalDays: 1,
          repetitions: 0,
          dueAt: addDaysIso(1),
          lastReviewedAt: nowIso,
        });
      }
    }

    // 3. Update Mistake Notebook
    const mIdx = mistakes.findIndex((m) => m.questionId === item.questionId);
    if (!item.isCorrect) {
      if (mIdx >= 0) {
        mistakes[mIdx].missCount += 1;
        mistakes[mIdx].lastSelectedIndex = item.selectedIndex;
        mistakes[mIdx].mastered = false;
        mistakes[mIdx].lastMissedAt = nowIso;
        mistakes[mIdx].nextReviewAt = addDaysIso(1);
      } else {
        mistakes.unshift({
          questionId: item.questionId,
          subjectId,
          syllabusTopicId,
          topic: topicTitle,
          questionText,
          options,
          lastSelectedIndex: item.selectedIndex,
          correctIndex,
          explanation,
          missCount: 1,
          mastered: false,
          lastMissedAt: nowIso,
          nextReviewAt: addDaysIso(1),
        });
      }
    } else if (mIdx >= 0) {
      // Answering a previously missed question correctly marks progress toward mastery
      mistakes[mIdx].lastSelectedIndex = item.selectedIndex;
      mistakes[mIdx].mastered = true;
      mistakes[mIdx].nextReviewAt = addDaysIso(7);
    }
  }

  if (mistakes.length > 250) {
    state.mistakeNotebookByUser[userId] = mistakes.slice(0, 250);
  }
  if (srQueue.length > 400) {
    state.spacedRepetitionByUser[userId] = srQueue.slice(-400);
  }
}

export function buildLearningAnalytics(
  state: DatabaseState,
  user: StoredUser,
): LearningAnalyticsSummary {
  const nowMs = Date.now();
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const registeredIds =
    user.selectedSubjectIds.length > 0
      ? orderSubjectIdsEnglishFirst(user.selectedSubjectIds)
      : state.subjects.slice(0, 4).map((s) => s.id);

  const mistakes = (state.mistakeNotebookByUser[user.id] ?? []).filter((m) => !m.mastered);
  const srQueue = state.spacedRepetitionByUser[user.id] ?? [];
  const dueSr = srQueue.filter((s) => Date.parse(s.dueAt) <= nowMs);
  const bookmarks = state.bookmarkedQuestionsByUser[user.id] ?? [];
  const masteryMap = state.topicMasteryByUser[user.id] ?? {};

  const completedTopicSet = new Set(
    state.syllabusProgress.filter((p) => p.userId === user.id).map((p) => p.topicId),
  );

  const topicStats: TopicMasterySummary[] = [];
  for (const t of state.syllabusTopics) {
    if (!registeredIds.includes(t.subjectId) || t.verificationStatus === 'rejected') continue;
    const m = masteryMap[t.id];
    if (m && m.attempts > 0) {
      topicStats.push({
        topicId: t.id,
        topicTitle: t.title,
        subjectId: t.subjectId,
        subjectName: subjectMap.get(t.subjectId) ?? t.subjectId,
        attempts: m.attempts,
        correct: m.correct,
        accuracy: Math.round((m.correct / m.attempts) * 100),
      });
    }
  }

  const weakTopics = [...topicStats]
    .filter((t) => t.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)
    .slice(0, 6);

  const strongTopics = [...topicStats]
    .filter((t) => t.accuracy >= 75)
    .sort((a, b) => b.accuracy - a.accuracy || b.attempts - a.attempts)
    .slice(0, 5);

  const subjectMastery = registeredIds.map((sid) => {
    const subjTopics = state.syllabusTopics.filter(
      (t) => t.subjectId === sid && t.verificationStatus !== 'rejected',
    );
    const completed = subjTopics.filter((t) => completedTopicSet.has(t.id)).length;
    const subjAttempts = topicStats.filter((t) => t.subjectId === sid);
    const totalAttempts = subjAttempts.reduce((acc, t) => acc + t.attempts, 0);
    const totalCorrect = subjAttempts.reduce((acc, t) => acc + t.correct, 0);

    return {
      subjectId: sid,
      subjectName: subjectMap.get(sid) ?? sid,
      questionsAttempted: totalAttempts,
      accuracy: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null,
      syllabusCompleted: completed,
      syllabusTotal: subjTopics.length,
    };
  });

  const mockHistory = state.mockAttempts
    .filter((a) => a.userId === user.id && a.status === 'submitted' && a.submittedAt)
    .sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''))
    .map((a) => ({
      weekKey: a.weekKey,
      scoreOver400: a.scoreOver400,
      rawCorrect: a.rawCorrect,
      totalQuestions: a.totalQuestions,
      submittedAt: a.submittedAt!,
    }));

  const urgentRecommendations: string[] = [];
  if (dueSr.length > 0) {
    urgentRecommendations.push(
      `Review ${dueSr.length} due spaced-repetition question${dueSr.length === 1 ? '' : 's'} to lock past concepts into long-term memory.`,
    );
  }
  if (mistakes.length > 0) {
    urgentRecommendations.push(
      `Clear ${mistakes.length} active error${mistakes.length === 1 ? '' : 's'} in your Mistake Notebook (top area: ${mistakes[0].topic}).`,
    );
  }
  if (weakTopics.length > 0) {
    urgentRecommendations.push(
      `Focus your next drill on ${weakTopics[0].subjectName}: "${weakTopics[0].topicTitle}" (${weakTopics[0].accuracy}% accuracy).`,
    );
  }
  if (urgentRecommendations.length === 0) {
    urgentRecommendations.push(
      'Run a 20-question Progressive Challenge drill across your 4 subjects to calibrate topic mastery.',
    );
  }

  return {
    dueSpacedRepetitionCount: dueSr.length,
    unmasteredMistakesCount: mistakes.length,
    bookmarkedCount: bookmarks.length,
    subjectMastery,
    weakTopics,
    strongTopics,
    mockHistory,
    urgentRecommendations,
  };
}

export function selectAdaptivePracticeQuestions(
  state: DatabaseState,
  user: StoredUser,
  options: {
    mode: AdaptivePracticeMode;
    subjectId?: string;
    syllabusTopicId?: string;
    count?: number;
  },
): AdaptivePracticeQuestion[] {
  const count = Math.min(40, Math.max(5, Number(options.count ?? 15)));
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const registeredSet = new Set(
    user.selectedSubjectIds.length > 0
      ? user.selectedSubjectIds
      : state.subjects.slice(0, 4).map((s) => s.id),
  );
  const bookmarks = new Set(state.bookmarkedQuestionsByUser[user.id] ?? []);
  const mastery = state.topicMasteryByUser[user.id] ?? {};
  const nowMs = Date.now();

  const approvedBank = state.mockQuestions.filter(
    (q) =>
      q.isApproved &&
      (q.verificationStatus === undefined || q.verificationStatus === 'approved') &&
      (options.subjectId ? q.subjectId === options.subjectId : registeredSet.has(q.subjectId)),
  );

  let pool: DatabaseState['mockQuestions'] = [];

  if (options.mode === 'novel') {
    pool = state.mockQuestions.filter(
      (q) =>
        q.isApproved &&
        (Boolean(q.isPrescribedNovel) || /wounds\s+to\s+wings/i.test(q.topic || '')),
    );
  } else if (options.mode === 'topic' && options.syllabusTopicId) {
    pool = approvedBank.filter((q) => q.syllabusTopicId === options.syllabusTopicId);
  } else if (options.mode === 'mistakes') {
    const mistakeIds = new Set(
      (state.mistakeNotebookByUser[user.id] ?? [])
        .filter((m) => !m.mastered && (!options.subjectId || m.subjectId === options.subjectId))
        .map((m) => m.questionId),
    );
    pool = approvedBank.filter((q) => mistakeIds.has(q.id));
  } else if (options.mode === 'spaced_repetition') {
    const dueIds = new Set(
      (state.spacedRepetitionByUser[user.id] ?? [])
        .filter((s) => Date.parse(s.dueAt) <= nowMs && (!options.subjectId || s.subjectId === options.subjectId))
        .map((s) => s.questionId),
    );
    pool = approvedBank.filter((q) => dueIds.has(q.id));
  } else if (options.mode === 'weak_areas') {
    const weakTopicIds = new Set(
      Object.entries(mastery)
        .filter(([, m]) => m.attempts > 0 && m.correct / m.attempts < 0.7)
        .map(([tid]) => tid),
    );
    const mistakeTopicIds = new Set(
      (state.mistakeNotebookByUser[user.id] ?? [])
        .filter((m) => !m.mastered && m.syllabusTopicId)
        .map((m) => m.syllabusTopicId!),
    );
    const prioritized = approvedBank.filter(
      (q) =>
        (q.syllabusTopicId && (weakTopicIds.has(q.syllabusTopicId) || mistakeTopicIds.has(q.syllabusTopicId))),
    );
    pool = prioritized.length >= count ? prioritized : [...prioritized, ...approvedBank];
  } else {
    // progressive: mix easy -> medium -> hard cleanly
    const easy = approvedBank.filter((q) => q.difficulty === 'easy');
    const med = approvedBank.filter((q) => q.difficulty === 'medium');
    const hard = approvedBank.filter((q) => q.difficulty === 'hard');
    const shuffle = <T>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
    const eTake = Math.max(1, Math.round(count * 0.2));
    const mTake = Math.max(1, Math.round(count * 0.3));
    const hTake = Math.max(1, count - eTake - mTake);
    pool = [
      ...shuffle(easy).slice(0, eTake),
      ...shuffle(med).slice(0, mTake),
      ...shuffle(hard).slice(0, hTake),
    ];
    if (pool.length < count) {
      const used = new Set(pool.map((q) => q.id));
      pool = [...pool, ...shuffle(approvedBank.filter((q) => !used.has(q.id))).slice(0, count - pool.length)];
    }
  }

  // Deduplicate and randomize order unless progressive
  const seen = new Set<string>();
  const deduped = pool.filter((q) => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });

  const finalSelection =
    options.mode === 'progressive'
      ? deduped.slice(0, count)
      : [...deduped].sort(() => Math.random() - 0.5).slice(0, count);

  return finalSelection.map((q) => ({
    id: q.id,
    subjectId: q.subjectId,
    subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
    syllabusTopicId: q.syllabusTopicId ?? null,
    topic: q.syllabusTopicTitle ?? q.topic,
    difficulty: q.difficulty,
    questionText: q.questionText,
    options: q.options,
    isBookmarked: bookmarks.has(q.id),
  }));
}

