import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  createDefaultPrescribedNovel,
  createInitialDatabaseState,
  DEFAULT_MOCK_SCORING_CONFIG,
  getDefaultSundayBiblePassages,
  getInitialChannels,
  getInitialMockQuestions,
  getInitialSyllabusTopics,
  getRecognisedJambSubjects,
  type DatabaseState,
  type StoredAccessCode,
  type StoredAiTutorMessage,
  type StoredAnnouncement,
  type StoredAssignment,
  type StoredBiblePassage,
  type StoredChannel,
  type StoredLesson,
  type StoredMessage,
  type StoredMockAttempt,
  type StoredMockPaper,
  type StoredMockQuestion,
  type StoredNotification,
  type StoredQuiz,
  type StoredQuizAttempt,
  type StoredQuizQuestion,
  type StoredReadingSession,
  type StoredSettings,
  type StoredSubject,
  type StoredSyllabusTopic,
  type StoredTutorialSession,
  type StoredUser,
  type StoredWeeklyLeaderboard,
} from './seed.ts';
import {
  buildCompleteSyllabusLessons,
  upgradeMockQuestionExplanation,
} from './syllabus-lessons.ts';
import {
  cleanOptionsList,
  cleanPlainQuestionText,
  stripUnrenderedMarkdownStars,
} from './lessons/index.ts';
import {
  createBrainstormingSessionForDate,
  getDefaultRevisionItems,
  getDefaultUtmeAnnouncements,
} from './revision-seed.ts';
import { attachLessonVideoEmbeds } from './lesson-videos.ts';
import type {
  AnnouncementCategory,
  AppReleaseRecord,
  MockQuestionVerificationStatus,
} from '../src/types/app.ts';

export class StoreError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export function addOneMonthIso(fromDate: Date): string {
  const d = new Date(fromDate.getTime());
  const targetMonth = d.getUTCMonth() + 1;
  const originalDay = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(targetMonth);
  const lastDayOfTargetMonth = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0),
  ).getUTCDate();
  d.setUTCDate(Math.min(originalDay, lastDayOfTargetMonth));
  return d.toISOString();
}

export class LiftOffStore {
  private supabase: SupabaseClient | null = null;
  private filePath: string;
  private backupFilePath: string;
  private releasesDir: string;
  private state: DatabaseState | null = null;
  private loadPromise: Promise<DatabaseState> | null = null;
  private writeQueue: Promise<void> = Promise.resolve();
  private isPersisting = false;
  private hasPendingPersist = false;
  private persistDebounceTimer: NodeJS.Timeout | null = null;
  private pendingFlushes: Array<() => void> = [];

  constructor() {
    const dataDir = path.resolve(process.cwd(), process.env.DATA_DIR || 'data');
    this.filePath = path.join(dataDir, 'liftoff-db.json');
    this.backupFilePath = path.join(dataDir, 'liftoff-db.backup.json');
    this.releasesDir = path.join(dataDir, 'releases');

    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    if (supabaseUrl && supabaseServiceKey) {
      this.supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
  }

  isSupabaseMode(): boolean {
    return this.supabase !== null;
  }

  private normalizeState(raw: Partial<DatabaseState>): DatabaseState {
    const defaults = createInitialDatabaseState();

    // Preserve existing users while enriching new fields cleanly
    const users: StoredUser[] = (raw.users ?? []).map((u) => ({
      ...u,
      selectedSubjectIds: Array.isArray(u.selectedSubjectIds) ? u.selectedSubjectIds : [],
      subjectsLocked: Boolean(u.subjectsLocked),
      pendingSubjectChangeRequest: Array.isArray(u.pendingSubjectChangeRequest)
        ? u.pendingSubjectChangeRequest
        : null,
      availableReadingMinutes:
        typeof u.availableReadingMinutes === 'number' && u.availableReadingMinutes >= 180
          ? u.availableReadingMinutes
          : 180,
      preferredReadingTimes:
        Array.isArray(u.preferredReadingTimes) && u.preferredReadingTimes.length > 0
          ? u.preferredReadingTimes
          : ['16:00', '20:30'],
      notificationsEnabled: Boolean(u.notificationsEnabled),
      showOnLeaderboard: u.showOnLeaderboard ?? true,
      communityDisplayMode: u.communityDisplayMode === 'first_name_only' ? 'first_name_only' : 'full_name',
      lastLoginAt: typeof u.lastLoginAt === 'string' ? u.lastLoginAt : null,
      lastActiveAt: typeof u.lastActiveAt === 'string' ? u.lastActiveAt : null,
      accessActivatedAt: u.accessActivatedAt ?? null,
      accessExpiresAt: u.accessExpiresAt ?? null,
    }));

    // Ensure all recognised JAMB subjects exist alongside any custom admin-added subjects
    const existingSubjects = raw.subjects ?? [];
    const existingSubjectIds = new Set(existingSubjects.map((s) => s.id));
    const mergedSubjects: StoredSubject[] = [
      ...existingSubjects.map((s) => ({
        ...s,
        isCoreCompulsory: s.id === 'subj-english' || Boolean(s.isCoreCompulsory),
        isEligibleUtme: s.id === 'subj-further-math' ? false : s.isEligibleUtme ?? true,
      })),
      ...getRecognisedJambSubjects().filter((s) => !existingSubjectIds.has(s.id)),
    ];

    // Ensure all subject community channels exist alongside existing channels/messages
    const existingChannels = raw.channels ?? [];
    const existingChannelIds = new Set(existingChannels.map((c) => c.id));
    const allMemberIds = users.map((u) => u.id);
    const mergedChannels: StoredChannel[] = [
      ...existingChannels.map((c) => {
        if (c.isGeneral || c.id === 'chan-general') {
          const currentMembers = Array.isArray(c.memberIds) ? c.memberIds : [];
          const memberSet = new Set([...currentMembers, ...allMemberIds]);
          return {
            ...c,
            name: c.id === 'chan-general' ? 'General Class' : c.name,
            isGeneral: true,
            memberIds: Array.from(memberSet),
          };
        }
        return c;
      }),
      ...getInitialChannels()
        .filter((c) => !existingChannelIds.has(c.id))
        .map((c) => (c.isGeneral ? { ...c, memberIds: [...allMemberIds] } : c)),
    ];

    // Upgrade legacy starter syllabus topics to official IBASS reference topics while preserving custom UUID topics
    const ibassTopics = getInitialSyllabusTopics();
    const rawTopics = Array.isArray(raw.syllabusTopics) ? raw.syllabusTopics : [];
    const hasIbassOrSourcedTopics = rawTopics.some(
      (t) => t.id.startsWith('syl-ibass-') || Boolean(t.sourceUrl),
    );
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const normalizedSyllabusTopics: StoredSyllabusTopic[] =
      rawTopics.length === 0
        ? ibassTopics
        : hasIbassOrSourcedTopics
          ? rawTopics.map((t) => ({
              ...t,
              examYear: t.examYear || 'IBASS Reference (Edition Unstamped)',
              source: t.source || 'JAMB Official IBASS',
              sourceUrl: t.sourceUrl || 'https://ibass.jamb.gov.ng/',
              verificationStatus:
                t.verificationStatus ?? (t.isOfficialVerified ? 'verified' : 'reference_unverified'),
              isOfficialVerified:
                t.verificationStatus === 'verified' ? true : Boolean(t.isOfficialVerified),
            }))
          : [
              ...ibassTopics,
              ...rawTopics
                .filter((t) => uuidPattern.test(t.id))
                .map((t) => ({
                  ...t,
                  examYear: t.examYear || 'Admin Custom',
                  source: t.source || 'LiftOff Admin',
                  sourceUrl: t.sourceUrl || 'https://ibass.jamb.gov.ng/',
                  verificationStatus:
                    t.verificationStatus ??
                    (t.isOfficialVerified ? 'verified' : 'reference_unverified'),
                  isOfficialVerified:
                    t.verificationStatus === 'verified' ? true : Boolean(t.isOfficialVerified),
                })),
            ];

    // Merge full expanded syllabus-linked practice bank cleanly without duplicating existing questions
    const seedBank = getInitialMockQuestions(normalizedSyllabusTopics);
    const seedById = new Map(seedBank.map((q) => [q.id, q]));
    const seedByKey = new Map(
      seedBank.map((q) => [`${q.subjectId}::${q.questionText.trim().toLowerCase()}`, q]),
    );
    const validTopicIds = new Set(normalizedSyllabusTopics.map((t) => t.id));

    const resolveLegacyTopic = (q: StoredMockQuestion): { id: string | null; title?: string } => {
      if (q.syllabusTopicId && validTopicIds.has(q.syllabusTopicId)) {
        return { id: q.syllabusTopicId, title: q.syllabusTopicTitle };
      }
      const fromSeed =
        seedById.get(q.id) ??
        seedByKey.get(`${q.subjectId}::${q.questionText.trim().toLowerCase()}`);
      if (fromSeed?.syllabusTopicId && validTopicIds.has(fromSeed.syllabusTopicId)) {
        return { id: fromSeed.syllabusTopicId, title: fromSeed.syllabusTopicTitle };
      }
      const subjTopics = normalizedSyllabusTopics.filter((t) => t.subjectId === q.subjectId);
      const needle = (q.syllabusTopicTitle || q.topic || '').trim().toLowerCase();
      const matched =
        (needle
          ? subjTopics.find(
              (t) =>
                t.title.toLowerCase().includes(needle) || needle.includes(t.title.toLowerCase()),
            )
          : undefined) ?? subjTopics[0];
      return { id: matched?.id ?? null, title: matched?.title ?? q.syllabusTopicTitle ?? q.topic };
    };

    const normalizeQuestionStatus = (
      rawStatus: unknown,
      isApprovedFlag: unknown,
    ): MockQuestionVerificationStatus => {
      if (
        rawStatus === 'draft' ||
        rawStatus === 'generated' ||
        rawStatus === 'awaiting_review' ||
        rawStatus === 'reviewed' ||
        rawStatus === 'approved' ||
        rawStatus === 'rejected'
      ) {
        return rawStatus;
      }
      if (rawStatus === 'pending_review') return 'awaiting_review';
      return isApprovedFlag ? 'approved' : 'awaiting_review';
    };

    const existingQuestions = Array.isArray(raw.mockQuestions) ? raw.mockQuestions : [];
    const existingQuestionIds = new Set(existingQuestions.map((q) => q.id));
    const existingQuestionKeys = new Set(
      existingQuestions.map((q) => `${q.subjectId}::${q.questionText.trim().toLowerCase()}`),
    );
    const mergedMockQuestions: StoredMockQuestion[] = [
      ...existingQuestions.map((q) => {
        const verificationStatus = normalizeQuestionStatus(q.verificationStatus, q.isApproved);
        const sourceLabel = q.sourceLabel ?? 'liftoff_original_practice';
        const resolvedTopic = resolveLegacyTopic(q);
        return upgradeMockQuestionExplanation({
          ...q,
          syllabusTopicId: resolvedTopic.id,
          syllabusTopicTitle: resolvedTopic.title ?? q.syllabusTopicTitle,
          sourceLabel,
          sourceDetail:
            q.sourceDetail ??
            (sourceLabel === 'verified_past_question'
              ? 'Verified JAMB UTME Past Question'
              : sourceLabel === 'admin_authored'
                ? 'Administrator Authored UTME Question'
                : 'Original LiftOff UTME Practice Question (IBASS Syllabus Aligned — Not Official Past Question)'),
          verificationStatus,
          humanReviewed:
            typeof q.humanReviewed === 'boolean'
              ? q.humanReviewed
              : sourceLabel === 'admin_authored' || sourceLabel === 'verified_past_question',
          isApproved: verificationStatus === 'approved',
        });
      }),
      ...seedBank
        .filter(
          (q) =>
            !existingQuestionIds.has(q.id) &&
            !existingQuestionKeys.has(`${q.subjectId}::${q.questionText.trim().toLowerCase()}`),
        )
        .map(upgradeMockQuestionExplanation),
    ];

    const rawSettings = raw.settings ?? ({} as Partial<StoredSettings>);
    const isFirstScheduleUpgrade = rawSettings.jambExamWindowStart === undefined;
    const upgradedSettings: StoredSettings = {
      ...defaults.settings,
      ...rawSettings,
      jambExamDate:
        isFirstScheduleUpgrade && !rawSettings.jambExamDate
          ? defaults.settings.jambExamDate
          : rawSettings.jambExamDate !== undefined
            ? rawSettings.jambExamDate
            : defaults.settings.jambExamDate,
      jambExamWindowStart:
        rawSettings.jambExamWindowStart !== undefined
          ? rawSettings.jambExamWindowStart
          : defaults.settings.jambExamWindowStart,
      jambExamWindowEnd:
        rawSettings.jambExamWindowEnd !== undefined
          ? rawSettings.jambExamWindowEnd
          : defaults.settings.jambExamWindowEnd,
      jambExamLabel: rawSettings.jambExamLabel || defaults.settings.jambExamLabel,
      mockScoringConfig: {
        ...DEFAULT_MOCK_SCORING_CONFIG,
        ...(rawSettings.mockScoringConfig ?? {}),
      },
      aiTutorEnabled: true,
    };

    const existingLessons = Array.isArray(raw.lessons) ? raw.lessons : [];
    const existingLessonIds = new Set(existingLessons.map((l) => l.id));
    const seedLessonMap = new Map(defaults.lessons.map((l) => [l.id, l]));
    const baseMergedLessons: StoredLesson[] = [
      ...existingLessons.map((l) => {
        const seedMatch = seedLessonMap.get(l.id);
        const isCustomAdminLesson = uuidPattern.test(l.id);
        const isAutoTopicLesson = l.id.startsWith('les-topic-');
        const hasOldBoilerplate =
          !l.content ||
          l.content.length < 300 ||
          l.content.includes('1. IBASS Topic Scope') ||
          l.content.includes('# CHAPTER STUDY:') ||
          l.content.includes('MATHEMATICS MASTERCLASS') ||
          l.content.includes('Under this critical subtopic, candidates must understand') ||
          l.content.includes('Identify the governing quantities, exact SI units or financial classifications') ||
          l.content.includes('Focus on the precise definition, distinguishing features, and functional significance of') ||
          l.content.includes('Examine how **') ||
          l.content.includes('Synthesize how **') ||
          l.content.includes('with contrasting categories in the syllabus');
        const shouldUseSeedContent =
          !isCustomAdminLesson &&
          Boolean(seedMatch?.content) &&
          (hasOldBoilerplate ||
            l.content.includes('JAMB prohibits') ||
            l.content.includes('forbids scientific calculators') ||
            l.content.includes('without a calculator'));
        return {
          ...l,
          title: isAutoTopicLesson && seedMatch?.title ? seedMatch.title : l.title,
          summary: !isCustomAdminLesson && seedMatch?.summary ? seedMatch.summary : l.summary,
          content: shouldUseSeedContent && seedMatch?.content ? seedMatch.content : l.content,
          conceptChecks:
            Array.isArray(l.conceptChecks) && l.conceptChecks.length >= 20
              ? l.conceptChecks
              : seedMatch?.conceptChecks ?? l.conceptChecks,
          syllabusTopicId: l.syllabusTopicId ?? seedMatch?.syllabusTopicId ?? null,
          syllabusTopicTitle: l.syllabusTopicTitle ?? seedMatch?.syllabusTopicTitle,
        };
      }),
      ...defaults.lessons.filter((l) => !existingLessonIds.has(l.id)),
    ];
    const subjectNameById = new Map(mergedSubjects.map((s) => [s.id, s.name]));
    const mergedLessons = attachLessonVideoEmbeds(
      buildCompleteSyllabusLessons(
        normalizedSyllabusTopics,
        baseMergedLessons,
        mergedMockQuestions,
        new Date().toISOString(),
        subjectNameById,
      ),
    );

    const existingQuizzes = Array.isArray(raw.quizzes) ? raw.quizzes : [];
    const existingQuizIds = new Set(existingQuizzes.map((q) => q.id));
    const mergedQuizzes: StoredQuiz[] = [
      ...existingQuizzes,
      ...defaults.quizzes.filter((q) => !existingQuizIds.has(q.id)),
    ];

    const existingQuizQuestions = Array.isArray(raw.quizQuestions) ? raw.quizQuestions : [];
    const existingQqIds = new Set(existingQuizQuestions.map((qq) => qq.id));
    const mergedQuizQuestions: StoredQuizQuestion[] = [
      ...existingQuizQuestions,
      ...defaults.quizQuestions.filter((qq) => !existingQqIds.has(qq.id)),
    ].map((qq) => ({
      ...qq,
      questionText: cleanPlainQuestionText(qq.questionText),
      options: cleanOptionsList(qq.options),
      explanation: cleanPlainQuestionText(qq.explanation),
    }));

    const defaultNovel = createDefaultPrescribedNovel();
    const rawNovel = raw.prescribedNovel;
    const rawChapters = Array.isArray(rawNovel?.chapters) ? rawNovel.chapters : [];
    const hasPlaceholderChapters =
      rawChapters.length > 0 &&
      rawChapters.every(
        (ch) =>
          typeof ch?.content !== 'string' ||
          ch.content.trim().length < 500 ||
          /^Full authorized text for Chapter \d+ of Wounds to Wings/i.test(ch.content.trim()),
      );
    const hasExistingFullNovel =
      Boolean(rawNovel?.hasAuthorizedFullText) &&
      rawChapters.length > 0 &&
      !hasPlaceholderChapters;
    const audioByChapterId = new Map(
      rawChapters
        .filter((ch) => typeof ch?.id === 'string' && typeof ch?.audioUrl === 'string' && ch.audioUrl)
        .map((ch) => [ch.id, ch.audioUrl]),
    );
    const prescribedNovel = hasExistingFullNovel
      ? {
          ...defaultNovel,
          ...rawNovel,
          chapters: rawChapters.map((ch) => ({
            ...ch,
            title: cleanPlainQuestionText(ch.title),
            summary: cleanPlainQuestionText(ch.summary),
            content: stripUnrenderedMarkdownStars(ch.content),
          })),
          characters:
            Array.isArray(rawNovel!.characters) && rawNovel!.characters.length > 0
              ? rawNovel!.characters
              : defaultNovel.characters,
          coreThemes:
            Array.isArray(rawNovel!.coreThemes) && rawNovel!.coreThemes.length > 0
              ? rawNovel!.coreThemes
              : defaultNovel.coreThemes,
          settingsList:
            Array.isArray(rawNovel!.settingsList) && rawNovel!.settingsList.length > 0
              ? rawNovel!.settingsList
              : defaultNovel.settingsList,
          vocabulary:
            Array.isArray(rawNovel!.vocabulary) && rawNovel!.vocabulary.length > 0
              ? rawNovel!.vocabulary
              : defaultNovel.vocabulary,
          revisionNotes:
            Array.isArray(rawNovel!.revisionNotes) && rawNovel!.revisionNotes.length > 0
              ? rawNovel!.revisionNotes
              : defaultNovel.revisionNotes,
        }
      : {
          ...defaultNovel,
          chapters: defaultNovel.chapters.map((ch) => {
            const audioUrl = audioByChapterId.get(ch.id);
            return audioUrl ? { ...ch, audioUrl } : ch;
          }),
        };

    return {
      settings: upgradedSettings,
      accessCodes: raw.accessCodes ?? [],
      users,
      subjects: mergedSubjects,
      lessons: mergedLessons,
      lessonProgress: raw.lessonProgress ?? [],
      syllabusTopics: normalizedSyllabusTopics,
      syllabusProgress: raw.syllabusProgress ?? [],
      readingSessions: raw.readingSessions ?? [],
      aiTutorMessages: raw.aiTutorMessages ?? [],
      quizzes: mergedQuizzes,
      quizQuestions: mergedQuizQuestions,
      quizAttempts: raw.quizAttempts ?? [],
      channels: mergedChannels,
      messages: raw.messages ?? defaults.messages,
      tutorialSessions: raw.tutorialSessions ?? [],
      assignments: raw.assignments ?? [],
      mockQuestions: mergedMockQuestions,
      mockPapers: raw.mockPapers ?? [],
      mockAttempts: raw.mockAttempts ?? [],
      weeklyLeaderboards: raw.weeklyLeaderboards ?? [],
      biblePassages: (() => {
        const existing = Array.isArray(raw.biblePassages) ? raw.biblePassages : [];
        if (existing.length === 0) return defaults.biblePassages;
        if (existing.length <= 2) {
          const existingIds = new Set(existing.map((p) => p.id));
          return [
            ...existing,
            ...getDefaultSundayBiblePassages().filter((p) => !existingIds.has(p.id)),
          ];
        }
        return existing;
      })(),
      notifications: raw.notifications ?? [],
      announcements: (() => {
        const existing = Array.isArray(raw.announcements) ? raw.announcements : [];
        const utmeDefaults = getDefaultUtmeAnnouncements();
        if (existing.length === 0) return utmeDefaults;
        const normalizedExisting = existing.map((a) => ({
          ...a,
          category: a.category ?? 'academy',
          isPinned: Boolean(a.isPinned),
          isImportant: a.isImportant ?? true,
          sourceLabel: a.sourceLabel || 'LiftOff Academy',
          effectiveDate: a.effectiveDate ?? null,
        }));
        const existingIds = new Set(normalizedExisting.map((a) => a.id));
        const missingUtme = utmeDefaults.filter(
          (a) => a.id !== 'ann-1' && !existingIds.has(a.id),
        );
        return existing.length <= 1 ? [...normalizedExisting, ...missingUtme] : normalizedExisting;
      })(),
      revisionItems: (() => {
        const seedRev = getDefaultRevisionItems();
        const seedRevById = new Map(seedRev.map((r) => [r.id, r]));
        const existing = Array.isArray(raw.revisionItems) ? raw.revisionItems : [];
        if (existing.length === 0) return seedRev;
        const enrichedExisting = existing
          .filter((item) => {
            // Retire legacy formula/verbose seed entries replaced by clean 25+ visual sticky notes
            if (
              (item.id.startsWith('rev-') && item.type !== 'flashcard') ||
              (item.id.startsWith('sticky-') && !seedRevById.has(item.id))
            ) {
              return false;
            }
            return true;
          })
          .map((item) => {
            const seedMatch = seedRevById.get(item.id);
            if (!seedMatch) return item;
            return {
              ...seedMatch,
              createdAt: item.createdAt || seedMatch.createdAt,
            };
          });
        const existingIds = new Set(enrichedExisting.map((r) => r.id));
        return [...enrichedExisting, ...seedRev.filter((r) => !existingIds.has(r.id))];
      })(),
      flashcardProgressByUser:
        raw.flashcardProgressByUser && typeof raw.flashcardProgressByUser === 'object'
          ? raw.flashcardProgressByUser
          : {},
      brainstormingSessions: (() => {
        const existing = Array.isArray(raw.brainstormingSessions) ? raw.brainstormingSessions : [];
        if (existing.length > 0) return existing;
        const todayKey = new Date().toISOString().slice(0, 10);
        return [createBrainstormingSessionForDate(todayKey, new Date().getDay())];
      })(),
      classQuestions: Array.isArray(raw.classQuestions) ? raw.classQuestions : [],
      revokedTokens: Array.isArray(raw.revokedTokens) ? raw.revokedTokens : [],
      prescribedNovel,
      novelProgressByUser:
        raw.novelProgressByUser && typeof raw.novelProgressByUser === 'object'
          ? raw.novelProgressByUser
          : {},
      mistakeNotebookByUser:
        raw.mistakeNotebookByUser && typeof raw.mistakeNotebookByUser === 'object'
          ? raw.mistakeNotebookByUser
          : {},
      bookmarkedQuestionsByUser:
        raw.bookmarkedQuestionsByUser && typeof raw.bookmarkedQuestionsByUser === 'object'
          ? raw.bookmarkedQuestionsByUser
          : {},
      spacedRepetitionByUser:
        raw.spacedRepetitionByUser && typeof raw.spacedRepetitionByUser === 'object'
          ? raw.spacedRepetitionByUser
          : {},
      topicMasteryByUser:
        raw.topicMasteryByUser && typeof raw.topicMasteryByUser === 'object'
          ? raw.topicMasteryByUser
          : {},
      processedSyncIds: Array.isArray(raw.processedSyncIds) ? raw.processedSyncIds : [],
      recentPeerEvents: Array.isArray(raw.recentPeerEvents) ? raw.recentPeerEvents.slice(0, 80) : [],
      schedulerRuns: Array.isArray(raw.schedulerRuns) ? raw.schedulerRuns : [],
      systemErrors: Array.isArray(raw.systemErrors) ? raw.systemErrors : [],
      lastBackupAt: typeof raw.lastBackupAt === 'string' ? raw.lastBackupAt : null,
      appReleases: Array.isArray(raw.appReleases) ? raw.appReleases : [],
    };
  }

  private async loadAuthOverridesMap(): Promise<
    Record<
      string,
      {
        passwordHash?: string;
        recoveryCodeHash?: string | null;
        recoveryExpiresAt?: string | null;
        recoveryRequestedAt?: string | null;
        updatedAt: string;
      }
    >
  > {
    if (!this.supabase) return {};
    try {
      const { data, error } = await this.supabase
        .from('app_documents')
        .select('payload')
        .eq('key', 'liftoff_auth_overrides')
        .maybeSingle();
      if (error || !data?.payload || typeof data.payload !== 'object') {
        return {};
      }
      return data.payload as Record<
        string,
        {
          passwordHash?: string;
          recoveryCodeHash?: string | null;
          recoveryExpiresAt?: string | null;
          recoveryRequestedAt?: string | null;
          updatedAt: string;
        }
      >;
    } catch {
      return {};
    }
  }

  private applyAuthOverridesToUsers(
    users: StoredUser[],
    overrides: Record<
      string,
      {
        passwordHash?: string;
        recoveryCodeHash?: string | null;
        recoveryExpiresAt?: string | null;
        recoveryRequestedAt?: string | null;
        updatedAt: string;
      }
    >,
    docUpdatedAtMs: number,
  ): StoredUser[] {
    const entries = Object.entries(overrides);
    if (entries.length === 0) return users;
    return users.map((u) => {
      const ov = overrides[u.id];
      if (!ov) return u;
      const ovMs = Date.parse(ov.updatedAt);
      if (Number.isFinite(docUpdatedAtMs) && Number.isFinite(ovMs) && ovMs <= docUpdatedAtMs) {
        return u;
      }
      return {
        ...u,
        ...(ov.passwordHash !== undefined ? { passwordHash: ov.passwordHash } : {}),
        ...(ov.recoveryCodeHash !== undefined ? { recoveryCodeHash: ov.recoveryCodeHash } : {}),
        ...(ov.recoveryExpiresAt !== undefined ? { recoveryExpiresAt: ov.recoveryExpiresAt } : {}),
        ...(ov.recoveryRequestedAt !== undefined ? { recoveryRequestedAt: ov.recoveryRequestedAt } : {}),
      };
    });
  }

  private async saveAuthOverride(
    userId: string,
    patch: {
      passwordHash?: string;
      recoveryCodeHash?: string | null;
      recoveryExpiresAt?: string | null;
      recoveryRequestedAt?: string | null;
    },
  ): Promise<void> {
    if (!this.supabase) return;
    try {
      const existing = await this.loadAuthOverridesMap();
      const prev = existing[userId];
      existing[userId] = {
        ...(prev ?? {}),
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      // Prune entries older than 7 days to keep override row tiny
      const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
      for (const [uid, entry] of Object.entries(existing)) {
        const ts = Date.parse(entry.updatedAt);
        if (uid !== userId && Number.isFinite(ts) && ts < cutoff) {
          delete existing[uid];
        }
      }
      await this.supabase.from('app_documents').upsert({
        key: 'liftoff_auth_overrides',
        payload: existing,
        updated_at: new Date().toISOString(),
      });
    } catch (err) {
      console.error('[LiftOff Store] Fast auth override write failed:', err);
    }
  }

  async loadState(): Promise<DatabaseState> {
    if (this.state) return this.state;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = (async () => {
      if (this.supabase) {
        const { data, error } = await this.supabase
          .from('app_documents')
          .select('payload,updated_at')
          .eq('key', 'liftoff_state')
          .maybeSingle();
        if (error) {
          throw new StoreError(`Database read failed: ${error.message}`, 500);
        }
        if (data?.payload) {
          const normalized = this.normalizeState(data.payload as Partial<DatabaseState>);
          const overrides = await this.loadAuthOverridesMap();
          const docUpdatedMs =
            typeof (data as { updated_at?: unknown }).updated_at === 'string'
              ? Date.parse((data as { updated_at: string }).updated_at)
              : 0;
          normalized.users = this.applyAuthOverridesToUsers(
            normalized.users,
            overrides,
            docUpdatedMs,
          );
          this.state = normalized;
          return this.state;
        }
        const initial = createInitialDatabaseState();
        const { error: upsertError } = await this.supabase.from('app_documents').upsert({
          key: 'liftoff_state',
          payload: initial,
          updated_at: new Date().toISOString(),
        });
        if (upsertError) {
          throw new StoreError(`Database init failed: ${upsertError.message}`, 500);
        }
        this.state = initial;
        return this.state;
      }

      try {
        const raw = await fs.readFile(this.filePath, 'utf8');
        const parsed = JSON.parse(raw) as Partial<DatabaseState>;
        this.state = this.normalizeState(parsed);
        return this.state;
      } catch (err) {
        const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
        if (code && code !== 'ENOENT') {
          throw new StoreError(
            `Local storage read failed (${code}): ${err instanceof Error ? err.message : 'Unable to read data file.'}`,
            500,
          );
        }
        const initial = createInitialDatabaseState();
        try {
          await this.persistState(initial);
        } catch (persistErr) {
          throw new StoreError(
            `Local storage init failed: ${persistErr instanceof Error ? persistErr.message : 'Unable to write data file.'}`,
            500,
          );
        }
        this.state = initial;
        return this.state;
      }
    })();

    try {
      return await this.loadPromise;
    } finally {
      this.loadPromise = null;
    }
  }

  private async persistState(nextState: DatabaseState): Promise<void> {
    if (this.supabase) {
      const { error } = await this.supabase.from('app_documents').upsert({
        key: 'liftoff_state',
        payload: nextState,
        updated_at: new Date().toISOString(),
      });
      if (error) {
        console.error('[LiftOff Store] Supabase state persistence error:', error.message);
        throw new StoreError(error.message, 500);
      }
      return;
    }

    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
    const tmpPath = `${this.filePath}.${crypto.randomUUID()}.tmp`;
    // Compact JSON avoids multi-MB whitespace overhead on concurrent mock/study writes
    await fs.writeFile(tmpPath, JSON.stringify(nextState), 'utf8');
    await fs.rename(tmpPath, this.filePath);
  }

  private triggerPersist(): void {
    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
    }
    this.persistDebounceTimer = setTimeout(() => {
      void this.flushPersist();
    }, 120);
  }

  async flushPersist(): Promise<void> {
    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
      this.persistDebounceTimer = null;
    }
    if (this.isPersisting) {
      this.hasPendingPersist = true;
      return new Promise<void>((resolve) => {
        this.pendingFlushes.push(resolve);
      });
    }

    if (!this.state) return;
    this.isPersisting = true;
    try {
      do {
        this.hasPendingPersist = false;
        await this.persistState(this.state);
      } while (this.hasPendingPersist);
    } catch (err) {
      console.error('[LiftOff Store] Background persist failed:', err);
    } finally {
      this.isPersisting = false;
      const flushes = [...this.pendingFlushes];
      this.pendingFlushes = [];
      flushes.forEach((resolve) => resolve());
    }
  }

  async mutate<T>(fn: (state: DatabaseState) => Promise<T> | T): Promise<T> {
    let result!: T;
    const task = this.writeQueue.then(async () => {
      const state = await this.loadState();
      result = await fn(state);
      this.triggerPersist();
    });
    this.writeQueue = task.then(
      () => undefined,
      () => undefined,
    );
    await task;
    return result;
  }

  recordLoginIfLoaded(userId: string, nowIso?: string): void {
    if (!this.state) return;
    const user = this.state.users.find((u) => u.id === userId);
    if (!user || user.role !== 'student') return;

    const tsIso = nowIso ?? new Date().toISOString();
    const tsMs = Date.parse(tsIso) || Date.now();
    user.lastLoginAt = tsIso;
    user.lastActiveAt = tsIso;

    const events = Array.isArray(this.state.recentPeerEvents) ? this.state.recentPeerEvents : [];
    const twoHoursMs = 2 * 60 * 60 * 1000;
    const hasRecentLogin = events.some(
      (ev) =>
        ev.userId === userId &&
        ev.kind === 'login' &&
        Math.abs(tsMs - Date.parse(ev.createdAt)) < twoHoursMs,
    );
    if (!hasRecentLogin) {
      events.unshift({
        id: crypto.randomUUID(),
        userId,
        kind: 'login',
        createdAt: tsIso,
      });
      this.state.recentPeerEvents = events.slice(0, 80);
    }
    this.triggerPersist();
  }

  async getDbFileSizeBytes(): Promise<number> {
    if (this.supabase) return 0;
    try {
      const stat = await fs.stat(this.filePath);
      return stat.size;
    } catch {
      return 0;
    }
  }

  async createBackupSnapshot(): Promise<{ backupAt: string; sizeBytes: number }> {
    await this.flushPersist();
    const state = await this.loadState();
    const backupAt = new Date().toISOString();
    state.lastBackupAt = backupAt;
    const serialized = JSON.stringify(state);
    if (!this.supabase) {
      const dir = path.dirname(this.backupFilePath);
      await fs.mkdir(dir, { recursive: true });
      const tmp = `${this.backupFilePath}.${crypto.randomUUID()}.tmp`;
      await fs.writeFile(tmp, serialized, 'utf8');
      await fs.rename(tmp, this.backupFilePath);
    }
    await this.persistState(state);
    return { backupAt, sizeBytes: Buffer.byteLength(serialized, 'utf8') };
  }

  async restoreFromSnapshot(rawSnapshot: Partial<DatabaseState>): Promise<DatabaseState> {
    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
      this.persistDebounceTimer = null;
    }
    const restored = this.normalizeState(rawSnapshot);
    this.state = restored;
    await this.persistState(restored);
    return restored;
  }

  async recordSystemError(context: string, message: string): Promise<void> {
    try {
      await this.mutate((state) => {
        state.systemErrors.unshift({
          id: crypto.randomUUID(),
          context,
          message: message.slice(0, 400),
          occurredAt: new Date().toISOString(),
        });
        if (state.systemErrors.length > 60) {
          state.systemErrors = state.systemErrors.slice(0, 60);
        }
      });
    } catch {
      // Avoid cascading error loops
    }
  }

  // --- Settings ---
  async getSettings(): Promise<StoredSettings> {
    const settings = (await this.loadState()).settings;
    return { ...settings, aiTutorEnabled: true };
  }

  async updateSettings(patch: Partial<StoredSettings>): Promise<StoredSettings> {
    return this.mutate((state) => {
      state.settings = { ...state.settings, ...patch, aiTutorEnabled: true };
      return state.settings;
    });
  }

  // --- Revoked Tokens ---
  async isTokenRevoked(jti: string): Promise<boolean> {
    return (await this.loadState()).revokedTokens.includes(jti);
  }

  async revokeToken(jti: string): Promise<void> {
    await this.mutate((state) => {
      if (!state.revokedTokens.includes(jti)) {
        state.revokedTokens.push(jti);
        if (state.revokedTokens.length > 500) {
          state.revokedTokens = state.revokedTokens.slice(-500);
        }
      }
    });
  }

  // --- Access Codes ---
  async findAccessCodeByHash(codeHash: string): Promise<StoredAccessCode | null> {
    return (await this.loadState()).accessCodes.find((c) => c.codeHash === codeHash) ?? null;
  }

  async listAccessCodes(): Promise<StoredAccessCode[]> {
    return [...(await this.loadState()).accessCodes].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  async createAccessCode(input: {
    codeHash: string;
    codePreview: string;
    label: string;
    maxUses: number;
    expiresAt: string | null;
  }): Promise<StoredAccessCode> {
    const item: StoredAccessCode = {
      id: crypto.randomUUID(),
      codeHash: input.codeHash,
      codePreview: input.codePreview,
      label: input.label,
      maxUses: input.maxUses,
      usesCount: 0,
      expiresAt: input.expiresAt,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.accessCodes.unshift(item);
      return item;
    });
  }

  async toggleAccessCodeActive(id: string, isActive: boolean): Promise<StoredAccessCode | null> {
    return this.mutate((state) => {
      const found = state.accessCodes.find((c) => c.id === id);
      if (!found) return null;
      found.isActive = isActive;
      return found;
    });
  }

  async deleteAccessCode(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.accessCodes.length;
      state.accessCodes = state.accessCodes.filter((c) => c.id !== id);
      return state.accessCodes.length < before;
    });
  }

  // --- Users ---
  private async loadAuthUsers(): Promise<StoredUser[]> {
    // Always prefer the already-loaded in-memory state so recent recovery codes/password resets take effect immediately
    if (this.state) return this.state.users;
    if (!this.supabase) return (await this.loadState()).users;

    // Fetch only the users JSON path on cold boot. Never download or rewrite the full academy document
    // just to authenticate or verify a reset code, and overlay any fast auth overrides.
    const { data, error } = await this.supabase
      .from('app_documents')
      .select('users:payload->users,updated_at')
      .eq('key', 'liftoff_state')
      .maybeSingle();

    if (error) {
      console.error('[LiftOff Auth] User lookup query failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      throw new StoreError(`Account database lookup failed: ${error.message}`, 503);
    }
    if (!data) {
      throw new StoreError('Academy database record was not found. Existing data was not changed.', 503);
    }

    // PostgREST versions may represent a JSON-path projection under its alias
    // or preserve the source-column wrapper. Accept both shapes.
    const row = data as Record<string, unknown>;
    const payload = row.payload && typeof row.payload === 'object'
      ? (row.payload as Record<string, unknown>)
      : null;
    const usersValue = row.users ?? payload?.users;
    if (!Array.isArray(usersValue)) {
      console.error('[LiftOff Auth] User lookup returned an unexpected data shape:', Object.keys(row));
      throw new StoreError('Account records could not be read from the academy database.', 503);
    }
    const overrides = await this.loadAuthOverridesMap();
    const docUpdatedMs = typeof row.updated_at === 'string' ? Date.parse(row.updated_at) : 0;
    return this.applyAuthOverridesToUsers(usersValue as StoredUser[], overrides, docUpdatedMs);
  }

  async findUserByEmail(email: string): Promise<StoredUser | null> {
    const normalized = email.trim().toLowerCase();
    const users = await this.loadAuthUsers();
    return users.find((u) => u.email?.trim().toLowerCase() === normalized) ?? null;
  }

  async findUserById(id: string): Promise<StoredUser | null> {
    return (await this.loadState()).users.find((u) => u.id === id) ?? null;
  }

  async findAdminAccount(): Promise<StoredUser | null> {
    const users = await this.loadAuthUsers();
    return users.find((u) => u.role === 'admin') ?? null;
  }

  async createAdminOnce(input: {
    fullName: string;
    email: string;
    phone: string;
    passwordHash: string;
  }): Promise<StoredUser> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const adminUser: StoredUser = {
      id: crypto.randomUUID(),
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      phone: input.phone.trim(),
      passwordHash: input.passwordHash,
      role: 'admin',
      accessCodeId: null,
      selectedSubjectIds: [],
      subjectsLocked: false,
      pendingSubjectChangeRequest: null,
      availableReadingMinutes: 180,
      preferredReadingTimes: ['16:00', '20:30'],
      notificationsEnabled: false,
      showOnLeaderboard: true,
      communityDisplayMode: 'full_name',
      recoveryCodeHash: null,
      recoveryExpiresAt: null,
      recoveryRequestedAt: null,
      createdAt: new Date().toISOString(),
    };
    const created = await this.mutate((state) => {
      if (state.users.some((u) => u.role === 'admin')) {
        throw new StoreError('Administrator account has already been claimed.', 409);
      }
      const existingUserIdx = state.users.findIndex((u) => u.email === normalizedEmail);
      if (existingUserIdx >= 0) {
        state.users[existingUserIdx] = {
          ...state.users[existingUserIdx],
          fullName: input.fullName.trim(),
          phone: input.phone.trim(),
          passwordHash: input.passwordHash,
          role: 'admin',
        };
        return state.users[existingUserIdx];
      }
      state.users.push(adminUser);
      return adminUser;
    });
    await this.flushPersist();
    return created;
  }

  async registerStudentWithCode(input: {
    codeId: string;
    fullName: string;
    email: string;
    phone: string;
    passwordHash: string;
  }): Promise<StoredUser> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const nowDate = new Date();
    const now = nowDate.toISOString();

    const created = await this.mutate((state) => {
      if (state.users.some((u) => u.email === normalizedEmail)) {
        throw new StoreError('An account with this email already exists.', 409);
      }
      const code = state.accessCodes.find((c) => c.id === input.codeId);
      if (!code) throw new StoreError('Access code is no longer valid.', 403);
      if (!code.isActive) throw new StoreError('Access code has been deactivated.', 403);
      if (code.expiresAt && new Date(code.expiresAt).getTime() <= nowDate.getTime()) {
        throw new StoreError('Access code has expired.', 403);
      }
      if (code.usesCount >= code.maxUses) {
        throw new StoreError('Access code has reached its maximum usage limit.', 403);
      }

      const oneMonthExpiry = addOneMonthIso(nowDate);
      if (!code.activatedAt) {
        code.activatedAt = now;
        code.expiresAt = oneMonthExpiry;
      }
      code.usesCount += 1;

      const user: StoredUser = {
        id: crypto.randomUUID(),
        fullName: input.fullName.trim(),
        email: normalizedEmail,
        phone: input.phone.trim(),
        passwordHash: input.passwordHash,
        role: 'student',
        accessCodeId: code.id,
        accessActivatedAt: now,
        accessExpiresAt: code.expiresAt ?? oneMonthExpiry,
        selectedSubjectIds: [],
        subjectsLocked: false,
        pendingSubjectChangeRequest: null,
        availableReadingMinutes: 180,
        preferredReadingTimes: ['16:00', '20:30'],
        notificationsEnabled: false,
        showOnLeaderboard: true,
        communityDisplayMode: 'full_name',
        recoveryCodeHash: null,
        recoveryExpiresAt: null,
        recoveryRequestedAt: null,
        createdAt: now,
      };
      state.users.push(user);

      // Automatically add registered student to General Class and publish WhatsApp-style arrival message
      const generalChannel =
        state.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? state.channels[0];
      if (generalChannel) {
        const members = Array.isArray(generalChannel.memberIds) ? generalChannel.memberIds : [];
        if (!members.includes(user.id)) {
          generalChannel.memberIds = [...members, user.id];
        }
        state.messages.push({
          id: crypto.randomUUID(),
          channelId: generalChannel.id,
          userId: 'system',
          authorName: 'LiftOff System',
          authorRole: 'admin',
          content: `${user.fullName} joined the General Class.`,
          isPinned: false,
          messageType: 'system',
          createdAt: now,
        });
      }

      return user;
    });
    await this.flushPersist();
    return created;
  }

  async renewStudentWithCode(input: {
    userId: string;
    codeId: string;
  }): Promise<StoredUser> {
    const nowDate = new Date();
    const now = nowDate.toISOString();

    return this.mutate((state) => {
      const user = state.users.find((u) => u.id === input.userId && u.role === 'student');
      if (!user) throw new StoreError('Student account not found.', 404);

      const code = state.accessCodes.find((c) => c.id === input.codeId);
      if (!code) throw new StoreError('Access code is no longer valid.', 403);
      if (!code.isActive) throw new StoreError('Access code has been deactivated.', 403);
      if (code.expiresAt && new Date(code.expiresAt).getTime() <= nowDate.getTime()) {
        throw new StoreError('Access code has expired.', 403);
      }
      if (code.usesCount >= code.maxUses) {
        throw new StoreError('Access code has reached its maximum usage limit.', 403);
      }

      const oneMonthExpiry = addOneMonthIso(nowDate);
      if (!code.activatedAt) {
        code.activatedAt = now;
        code.expiresAt = oneMonthExpiry;
      }
      code.usesCount += 1;

      user.accessCodeId = code.id;
      user.accessActivatedAt = now;
      user.accessExpiresAt = code.expiresAt ?? oneMonthExpiry;
      return user;
    });
  }

  async updateUserRecovery(
    userId: string,
    patch: {
      recoveryCodeHash?: string | null;
      recoveryExpiresAt?: string | null;
      recoveryRequestedAt?: string | null;
      passwordHash?: string;
    },
  ): Promise<void> {
    let found = false;
    await this.mutate((state) => {
      const user = state.users.find((u) => u.id === userId);
      if (!user) return;
      found = true;
      if (patch.recoveryCodeHash !== undefined) user.recoveryCodeHash = patch.recoveryCodeHash;
      if (patch.recoveryExpiresAt !== undefined) user.recoveryExpiresAt = patch.recoveryExpiresAt;
      if (patch.recoveryRequestedAt !== undefined) user.recoveryRequestedAt = patch.recoveryRequestedAt;
      if (patch.passwordHash !== undefined) user.passwordHash = patch.passwordHash;
    });
    if (found) {
      await this.saveAuthOverride(userId, patch);
      await this.flushPersist();
    }
  }

  async listStudents(): Promise<StoredUser[]> {
    return (await this.loadState()).users
      .filter((u) => u.role === 'student')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  // --- Subjects & Lessons ---
  async listSubjects(): Promise<StoredSubject[]> {
    return [...(await this.loadState()).subjects].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createSubject(input: {
    name: string;
    description: string;
    accentColor: string;
  }): Promise<StoredSubject> {
    const slug = input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const subject: StoredSubject = {
      id: `subj-${slug}-${crypto.randomBytes(2).toString('hex')}`,
      slug: `${slug}-${crypto.randomBytes(2).toString('hex')}`,
      name: input.name.trim(),
      description: input.description.trim(),
      accentColor: input.accentColor,
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 99,
    };
    return this.mutate((state) => {
      subject.sortOrder = state.subjects.length + 1;
      state.subjects.push(subject);
      state.channels.push({
        id: `chan-${subject.slug}`,
        slug: subject.slug,
        name: `${subject.name} Group`,
        description: `Focused JAMB discussion for ${subject.name}.`,
        subjectId: subject.id,
        isGeneral: false,
      });
      return subject;
    });
  }

  async listLessons(): Promise<StoredLesson[]> {
    return [...(await this.loadState()).lessons].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createLesson(input: {
    subjectId: string;
    topic: string;
    title: string;
    summary: string;
    content: string;
    materialTitle?: string;
    materialUrl?: string;
    durationMinutes: number;
  }): Promise<StoredLesson> {
    const lesson: StoredLesson = {
      id: crypto.randomUUID(),
      subjectId: input.subjectId,
      topic: input.topic.trim(),
      title: input.title.trim(),
      summary: input.summary.trim(),
      content: input.content.trim(),
      materialTitle: input.materialTitle?.trim() || undefined,
      materialUrl: input.materialUrl?.trim() || undefined,
      durationMinutes: input.durationMinutes,
      sortOrder: 99,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      lesson.sortOrder = state.lessons.filter((l) => l.subjectId === input.subjectId).length + 1;
      state.lessons.push(lesson);
      return lesson;
    });
  }

  async deleteLesson(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.lessons.length;
      state.lessons = state.lessons.filter((l) => l.id !== id);
      state.lessonProgress = state.lessonProgress.filter((p) => p.lessonId !== id);
      return state.lessons.length < before;
    });
  }

  async getCompletedLessonIds(userId: string): Promise<string[]> {
    return (await this.loadState()).lessonProgress
      .filter((p) => p.userId === userId)
      .map((p) => p.lessonId);
  }

  async getAllLessonProgress(): Promise<Array<{ userId: string; lessonId: string }>> {
    return (await this.loadState()).lessonProgress.map((p) => ({
      userId: p.userId,
      lessonId: p.lessonId,
    }));
  }

  async toggleLessonComplete(
    userId: string,
    lessonId: string,
    desiredCompleted?: boolean,
  ): Promise<boolean> {
    return this.mutate((state) => {
      const idx = state.lessonProgress.findIndex(
        (p) => p.userId === userId && p.lessonId === lessonId,
      );
      if (desiredCompleted === true) {
        if (idx === -1) {
          state.lessonProgress.push({
            userId,
            lessonId,
            completedAt: new Date().toISOString(),
          });
        }
        return true;
      }
      if (desiredCompleted === false) {
        if (idx >= 0) {
          state.lessonProgress.splice(idx, 1);
        }
        return false;
      }
      if (idx >= 0) {
        state.lessonProgress.splice(idx, 1);
        return false;
      }
      state.lessonProgress.push({
        userId,
        lessonId,
        completedAt: new Date().toISOString(),
      });
      return true;
    });
  }

  // --- Quizzes & CBT ---
  async listQuizzes(): Promise<StoredQuiz[]> {
    return (await this.loadState()).quizzes;
  }

  async listQuizQuestions(quizId?: string): Promise<StoredQuizQuestion[]> {
    const state = await this.loadState();
    const list = quizId
      ? state.quizQuestions.filter((q) => q.quizId === quizId)
      : state.quizQuestions;
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createQuiz(input: {
    subjectId: string;
    title: string;
    description: string;
    durationMinutes: number;
    isCbt: boolean;
  }): Promise<StoredQuiz> {
    const quiz: StoredQuiz = {
      id: crypto.randomUUID(),
      subjectId: input.subjectId,
      title: input.title.trim(),
      description: input.description.trim(),
      durationMinutes: input.durationMinutes,
      isCbt: input.isCbt,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.quizzes.unshift(quiz);
      return quiz;
    });
  }

  async addQuizQuestion(input: {
    quizId: string;
    questionText: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }): Promise<StoredQuizQuestion> {
    const question: StoredQuizQuestion = {
      id: crypto.randomUUID(),
      quizId: input.quizId,
      questionText: input.questionText.trim(),
      options: input.options,
      correctIndex: input.correctIndex,
      explanation: input.explanation.trim(),
      sortOrder: 99,
    };
    return this.mutate((state) => {
      question.sortOrder = state.quizQuestions.filter((q) => q.quizId === input.quizId).length + 1;
      state.quizQuestions.push(question);
      return question;
    });
  }

  async deleteQuiz(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.quizzes.length;
      state.quizzes = state.quizzes.filter((q) => q.id !== id);
      state.quizQuestions = state.quizQuestions.filter((qq) => qq.quizId !== id);
      return state.quizzes.length < before;
    });
  }

  async saveQuizAttempt(
    attempt: Omit<StoredQuizAttempt, 'id' | 'completedAt'>,
  ): Promise<StoredQuizAttempt> {
    const record: StoredQuizAttempt = {
      ...attempt,
      id: crypto.randomUUID(),
      completedAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.quizAttempts.unshift(record);
      return record;
    });
  }

  async listQuizAttempts(userId?: string): Promise<StoredQuizAttempt[]> {
    const state = await this.loadState();
    const rows = userId
      ? state.quizAttempts.filter((a) => a.userId === userId)
      : state.quizAttempts;
    return [...rows].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  }

  // --- Community & Announcements ---
  async listChannels(): Promise<StoredChannel[]> {
    return (await this.loadState()).channels;
  }

  async listMessages(channelId: string): Promise<StoredMessage[]> {
    return (await this.loadState()).messages
      .filter((m) => m.channelId === channelId)
      .sort((a, b) => a.createdAt.localeCompare(a.createdAt))
      .slice(-150);
  }

  async createMessage(input: {
    channelId: string;
    userId: string;
    authorName: string;
    authorRole: 'student' | 'admin';
    content: string;
    messageType?: 'chat' | 'system' | 'sunday_bible' | 'ai_tutor' | 'brainstorm_results';
    attachmentType?: 'image';
    attachmentDataUrl?: string;
    replyToId?: string;
    replyToAuthor?: string;
    replyToExcerpt?: string;
    mentions?: string[];
  }): Promise<StoredMessage> {
    const msg: StoredMessage = {
      id: crypto.randomUUID(),
      channelId: input.channelId,
      userId: input.userId,
      authorName: input.authorName,
      authorRole: input.authorRole,
      content: input.content.trim(),
      isPinned: false,
      messageType: input.messageType ?? 'chat',
      ...(input.attachmentType ? { attachmentType: input.attachmentType } : {}),
      ...(input.attachmentDataUrl ? { attachmentDataUrl: input.attachmentDataUrl } : {}),
      ...(input.replyToId ? { replyToId: input.replyToId } : {}),
      ...(input.replyToAuthor ? { replyToAuthor: input.replyToAuthor } : {}),
      ...(input.replyToExcerpt ? { replyToExcerpt: input.replyToExcerpt } : {}),
      ...(Array.isArray(input.mentions) && input.mentions.length > 0
        ? { mentions: input.mentions }
        : {}),
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.messages.push(msg);
      return msg;
    });
  }

  async deleteMessage(messageId: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.messages.length;
      state.messages = state.messages.filter((m) => m.id !== messageId);
      return state.messages.length < before;
    });
  }

  async togglePinMessage(messageId: string): Promise<StoredMessage | null> {
    return this.mutate((state) => {
      const msg = state.messages.find((m) => m.id === messageId);
      if (!msg) return null;
      msg.isPinned = !msg.isPinned;
      return msg;
    });
  }

  async listAnnouncements(): Promise<StoredAnnouncement[]> {
    return [...(await this.loadState()).announcements].sort((a, b) => {
      const pinDiff = (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }

  async createAnnouncement(input: {
    title: string;
    body: string;
    authorName: string;
    category?: AnnouncementCategory;
    isPinned?: boolean;
    isImportant?: boolean;
    sourceLabel?: string;
    effectiveDate?: string | null;
  }): Promise<StoredAnnouncement> {
    const ann: StoredAnnouncement = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      body: input.body.trim(),
      authorName: input.authorName,
      category: input.category ?? 'academy',
      isPinned: Boolean(input.isPinned),
      isImportant: input.isImportant ?? true,
      sourceLabel: input.sourceLabel?.trim() || 'LiftOff Academy',
      effectiveDate: input.effectiveDate || null,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.announcements.unshift(ann);
      if (ann.isImportant !== false) {
        state.notifications.unshift({
          id: crypto.randomUUID(),
          userId: 'all',
          type: 'announcement',
          title:
            ann.category === 'jamb_news' || ann.category === 'exam_update'
              ? `UTME Update: ${ann.title}`
              : ann.title,
          body: ann.body,
          readByUserIds: [],
          createdAt: ann.createdAt,
        });
      }
      return ann;
    });
  }

  async deleteAnnouncement(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.announcements.length;
      state.announcements = state.announcements.filter((a) => a.id !== id);
      return state.announcements.length < before;
    });
  }

  // --- Android In-App Releases ---
  getReleasesDir(): string {
    return this.releasesDir;
  }

  async storeApkArtifact(
    buffer: Buffer,
    artifactId: string,
  ): Promise<{ storageType: 'supabase_storage' | 'server_local'; storagePath: string }> {
    const safeFilename = `${path.basename(artifactId).replace(/[^a-zA-Z0-9_-]/g, '')}.apk`;
    if (this.supabase) {
      const bucket = 'app-releases';
      const { data: buckets } = await this.supabase.storage.listBuckets();
      if (!buckets?.some((b) => b.name === bucket)) {
        const { error: bucketErr } = await this.supabase.storage.createBucket(bucket, {
          public: false,
          fileSizeLimit: 160 * 1024 * 1024,
        });
        if (bucketErr && !/already exists/i.test(bucketErr.message)) {
          throw new StoreError(`Supabase Storage setup failed: ${bucketErr.message}`, 500);
        }
      }
      const objectPath = `android/${safeFilename}`;
      const { error: uploadErr } = await this.supabase.storage
        .from(bucket)
        .upload(objectPath, buffer, {
          contentType: 'application/vnd.android.package-archive',
          upsert: true,
        });
      if (uploadErr) {
        throw new StoreError(`APK upload to Supabase Storage failed: ${uploadErr.message}`, 500);
      }
      return { storageType: 'supabase_storage', storagePath: objectPath };
    }

    await fs.mkdir(this.releasesDir, { recursive: true });
    const targetPath = path.resolve(this.releasesDir, safeFilename);
    if (!targetPath.startsWith(this.releasesDir + path.sep)) {
      throw new StoreError('Invalid APK artifact path.', 400);
    }
    await fs.writeFile(targetPath, buffer);
    return { storageType: 'server_local', storagePath: safeFilename };
  }

  async getSupabaseApkSignedUrl(storagePath: string): Promise<string | null> {
    if (!this.supabase) return null;
    const { data, error } = await this.supabase.storage
      .from('app-releases')
      .createSignedUrl(storagePath, 10 * 60);
    if (error || !data?.signedUrl) {
      return null;
    }
    return data.signedUrl;
  }

  resolveLocalApkPath(storagePath: string): string {
    const safeName = path.basename(storagePath);
    const resolved = path.resolve(this.releasesDir, safeName);
    if (!resolved.startsWith(this.releasesDir + path.sep)) {
      throw new StoreError('Invalid APK storage path.', 400);
    }
    return resolved;
  }

  async deleteApkArtifact(
    storageType: AppReleaseRecord['storageType'],
    storagePath?: string | null,
  ): Promise<void> {
    if (!storagePath) return;
    if (storageType === 'supabase_storage' && this.supabase) {
      await this.supabase.storage.from('app-releases').remove([storagePath]).catch(() => undefined);
      return;
    }
    if (storageType === 'server_local') {
      try {
        const resolved = this.resolveLocalApkPath(storagePath);
        await fs.unlink(resolved);
      } catch {
        // Ignore missing local file
      }
    }
  }

  async listAppReleases(): Promise<AppReleaseRecord[]> {
    const releases = (await this.loadState()).appReleases ?? [];
    return [...releases].sort((a, b) => b.versionCode - a.versionCode);
  }

  async createAppRelease(release: AppReleaseRecord): Promise<AppReleaseRecord> {
    return this.mutate((state) => {
      const list = Array.isArray(state.appReleases) ? state.appReleases : [];
      if (list.some((r) => r.versionCode === release.versionCode)) {
        throw new StoreError(
          `Release with Android versionCode ${release.versionCode} already exists. Increment versionCode for a new release.`,
          409,
        );
      }
      list.unshift(release);
      state.appReleases = list;
      return release;
    });
  }

  async updateAppRelease(
    id: string,
    patch: Partial<Pick<AppReleaseRecord, 'isActive' | 'mandatory' | 'releaseNotes' | 'minSupportedVersionCode'>>,
  ): Promise<AppReleaseRecord | null> {
    return this.mutate((state) => {
      const list = Array.isArray(state.appReleases) ? state.appReleases : [];
      const found = list.find((r) => r.id === id);
      if (!found) return null;
      if (patch.isActive !== undefined) found.isActive = patch.isActive;
      if (patch.mandatory !== undefined) found.mandatory = patch.mandatory;
      if (patch.releaseNotes !== undefined) found.releaseNotes = patch.releaseNotes;
      if (patch.minSupportedVersionCode !== undefined) {
        found.minSupportedVersionCode = patch.minSupportedVersionCode;
      }
      return found;
    });
  }

  async deleteAppRelease(id: string): Promise<AppReleaseRecord | null> {
    const removed = await this.mutate((state) => {
      const list = Array.isArray(state.appReleases) ? state.appReleases : [];
      const idx = list.findIndex((r) => r.id === id);
      if (idx === -1) return null;
      const [item] = list.splice(idx, 1);
      state.appReleases = list;
      return item;
    });
    if (removed) {
      await this.deleteApkArtifact(removed.storageType, removed.storagePath);
    }
    return removed;
  }
}
