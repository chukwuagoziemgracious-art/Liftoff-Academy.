import crypto from 'node:crypto';
import {
  getDefaultSundayBiblePassages,
  type DatabaseState,
  type StoredBiblePassage,
  type StoredMockPaper,
  type StoredNotification,
  type StoredPeerEvent,
  type StoredReadingSession,
  type StoredSubject,
  type StoredUser,
} from './seed.ts';
import { getPreviousStudySubjectSlot } from './revision-seed.ts';
import type {
  AdaptivePracticeMode,
  AdaptivePracticeQuestion,
  AdminAnalyticsCohortSummary,
  AdminInactivityStatus,
  AdminPerformanceSegment,
  AdminStudentActivityEvent,
  AdminStudentPerformanceReport,
  BrainstormingMcqQuestion,
  BrainstormingRankingEntry,
  BrainstormingSession,
  LearningAnalyticsSummary,
  MistakeNotebookItem,
  MockCoverageReport,
  MockQualityAuditSummary,
  MockSubjectCountStatus,
  MockSubjectCoverageSummary,
  PlannerDayItem,
  ReadinessEstimateSummary,
  ReadingStats,
  StudentLearningActivityItem,
  StudyPlanSummary,
  TopicMasterySummary,
  WeaknessBreakdownItem,
  WeaknessCategory,
} from '../src/types/app.ts';

export const MOCK_SCORING_NOTICE =
  "Scored using LiftOff Academy's JAMB-format practice weighting ((correct / total) × 100 per subject = 400 max; no negative marking). Official UTME equating is proprietary to JAMB.";

export function isStudentAccessExpired(
  user: StoredUser,
  state: DatabaseState,
  nowMs = Date.now(),
): boolean {
  if (user.role !== 'student') return false;
  if (user.accessExpiresAt) {
    const expMs = Date.parse(user.accessExpiresAt);
    if (Number.isFinite(expMs)) {
      return expMs <= nowMs;
    }
  }
  if (user.accessCodeId) {
    const code = state.accessCodes.find((c) => c.id === user.accessCodeId);
    if (code?.activatedAt && code.expiresAt) {
      const codeExpMs = Date.parse(code.expiresAt);
      if (Number.isFinite(codeExpMs)) {
        return codeExpMs <= nowMs;
      }
    }
  }
  return false;
}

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

const LAGOS_TIMEZONE = process.env.LIFTOFF_TIMEZONE || 'Africa/Lagos';
const lagosFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: LAGOS_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  weekday: 'long',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function getLagosClock(date = new Date()): LagosClock {
  const parts = lagosFormatter.formatToParts(date);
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
      const matchingLesson =
        state.lessons.find((l) => l.syllabusTopicId === topic.id) ??
        state.lessons.find((l) => l.subjectId === topic.subjectId) ??
        null;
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
        lessonId: matchingLesson?.id ?? null,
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

interface PrecomputedAnalyticsIndexes {
  subjectMap: Map<string, string>;
  lessonMap: Map<string, DatabaseState['lessons'][number]>;
  topicMap: Map<string, DatabaseState['syllabusTopics'][number]>;
  quizMap: Map<string, DatabaseState['quizzes'][number]>;
  activeTopicsBySubject: Map<string, DatabaseState['syllabusTopics']>;
  totalActiveTopicsCount: number;
  lessonsCountBySubject: Map<string, number>;
  totalLessonsCount: number;
  readingByUser: Map<string, DatabaseState['readingSessions']>;
  lessonProgByUser: Map<string, DatabaseState['lessonProgress']>;
  sylProgByUser: Map<string, DatabaseState['syllabusProgress']>;
  quizAttemptsByUser: Map<string, DatabaseState['quizAttempts']>;
  mockAttemptsByUser: Map<string, DatabaseState['mockAttempts']>;
  aiUserMsgsByUser: Map<string, DatabaseState['aiTutorMessages']>;
  commMsgsByUser: Map<string, DatabaseState['messages']>;
  assignmentsByUser: Map<
    string,
    Array<{
      title: string;
      submission: DatabaseState['assignments'][number]['submissions'][number];
    }>
  >;
}

function buildPrecomputedAnalyticsIndexes(state: DatabaseState): PrecomputedAnalyticsIndexes {
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const lessonMap = new Map(state.lessons.map((l) => [l.id, l]));
  const topicMap = new Map(state.syllabusTopics.map((t) => [t.id, t]));
  const quizMap = new Map(state.quizzes.map((q) => [q.id, q]));

  const activeTopicsBySubject = new Map<string, DatabaseState['syllabusTopics']>();
  let totalActiveTopicsCount = 0;
  for (const t of state.syllabusTopics) {
    if (t.verificationStatus === 'rejected') continue;
    totalActiveTopicsCount += 1;
    let bucket = activeTopicsBySubject.get(t.subjectId);
    if (!bucket) {
      bucket = [];
      activeTopicsBySubject.set(t.subjectId, bucket);
    }
    bucket.push(t);
  }

  const lessonsCountBySubject = new Map<string, number>();
  for (const l of state.lessons) {
    lessonsCountBySubject.set(l.subjectId, (lessonsCountBySubject.get(l.subjectId) ?? 0) + 1);
  }

  const pushTo = <K, V>(map: Map<K, V[]>, key: K, val: V) => {
    let arr = map.get(key);
    if (!arr) {
      arr = [];
      map.set(key, arr);
    }
    arr.push(val);
  };

  const readingByUser = new Map<string, DatabaseState['readingSessions']>();
  for (const rs of state.readingSessions) pushTo(readingByUser, rs.userId, rs);

  const lessonProgByUser = new Map<string, DatabaseState['lessonProgress']>();
  for (const lp of state.lessonProgress) pushTo(lessonProgByUser, lp.userId, lp);

  const sylProgByUser = new Map<string, DatabaseState['syllabusProgress']>();
  for (const sp of state.syllabusProgress) pushTo(sylProgByUser, sp.userId, sp);

  const quizAttemptsByUser = new Map<string, DatabaseState['quizAttempts']>();
  for (const qa of state.quizAttempts) pushTo(quizAttemptsByUser, qa.userId, qa);

  const mockAttemptsByUser = new Map<string, DatabaseState['mockAttempts']>();
  for (const ma of state.mockAttempts) pushTo(mockAttemptsByUser, ma.userId, ma);

  const aiUserMsgsByUser = new Map<string, DatabaseState['aiTutorMessages']>();
  for (const am of state.aiTutorMessages) {
    if (am.role === 'user') pushTo(aiUserMsgsByUser, am.userId, am);
  }

  const commMsgsByUser = new Map<string, DatabaseState['messages']>();
  for (const cm of state.messages) pushTo(commMsgsByUser, cm.userId, cm);

  const assignmentsByUser = new Map<
    string,
    Array<{
      title: string;
      submission: DatabaseState['assignments'][number]['submissions'][number];
    }>
  >();
  for (const asg of state.assignments) {
    for (const sub of asg.submissions) {
      pushTo(assignmentsByUser, sub.userId, { title: asg.title, submission: sub });
    }
  }

  return {
    subjectMap,
    lessonMap,
    topicMap,
    quizMap,
    activeTopicsBySubject,
    totalActiveTopicsCount,
    lessonsCountBySubject,
    totalLessonsCount: state.lessons.length,
    readingByUser,
    lessonProgByUser,
    sylProgByUser,
    quizAttemptsByUser,
    mockAttemptsByUser,
    aiUserMsgsByUser,
    commMsgsByUser,
    assignmentsByUser,
  };
}

export function computeReadingStats(
  state: DatabaseState,
  user: StoredUser,
  nowMs = Date.now(),
  indexes?: PrecomputedAnalyticsIndexes,
): ReadingStats {
  const clock = getLagosClock(new Date(nowMs));
  const dailyTargetMinutes = Math.max(180, user.availableReadingMinutes || 180);
  const dailyTargetSeconds = dailyTargetMinutes * 60;
  const subjectMap = indexes?.subjectMap ?? new Map(state.subjects.map((s) => [s.id, s.name]));

  const userSessions = indexes
    ? (indexes.readingByUser.get(user.id) ?? [])
    : state.readingSessions.filter((s) => s.userId === user.id);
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
  const remainingTopics = indexes
    ? user.selectedSubjectIds.reduce(
        (sum, sid) => sum + (indexes.activeTopicsBySubject.get(sid)?.length ?? 0),
        0,
      ) - (indexes.sylProgByUser.get(user.id)?.length ?? 0)
    : state.syllabusTopics.filter(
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

const CALCULATION_QUESTION_RE =
  /calculate|find|compute|evaluate|solve|determine|simplify|integrate|differentiate|distance|speed|velocity|force|current|voltage|mass|ratio|angle|area|volume|probab|mean|median|matrix|gradient|log|sin|cos|tan|root|derivative|limit|vector|work|power|energy|pressure|ohm|resistor|capacitor|wave|frequency|half-life|mole|concentration|ph|rate/i;

export function buildMockCoverageReport(state: DatabaseState): MockCoverageReport {
  const eligibleSubjects = state.subjects.filter((s) => s.isEligibleUtme !== false);
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));

  // Pre-group questions and topics by subjectId in a single O(N) pass
  const questionsBySubject = new Map<string, typeof state.mockQuestions>();
  const topicsBySubject = new Map<string, typeof state.syllabusTopics>();
  for (const t of state.syllabusTopics) {
    if (t.verificationStatus === 'rejected') continue;
    let bucket = topicsBySubject.get(t.subjectId);
    if (!bucket) {
      bucket = [];
      topicsBySubject.set(t.subjectId, bucket);
    }
    bucket.push(t);
  }

  // Detect duplicate normalized prompts per subject & run automated quality audit
  const dupGroups = new Map<string, { subjectId: string; text: string; ids: string[] }>();
  let approvedQuestions = 0;
  let draftQuestions = 0;
  let generatedQuestions = 0;
  let awaitingReviewQuestions = 0;
  let reviewedQuestions = 0;
  let rejectedQuestions = 0;
  let humanReviewedQuestions = 0;
  let unlinkedQuestionsCount = 0;
  let shortExplanationsCount = 0;
  const sampleIssues: MockQualityAuditSummary['sampleIssues'] = [];

  for (const q of state.mockQuestions) {
    let sBucket = questionsBySubject.get(q.subjectId);
    if (!sBucket) {
      sBucket = [];
      questionsBySubject.set(q.subjectId, sBucket);
    }
    sBucket.push(q);

    const rawStatus = q.verificationStatus as string | undefined;
    const status =
      rawStatus === 'pending_review'
        ? 'awaiting_review'
        : rawStatus ?? (q.isApproved ? 'approved' : 'awaiting_review');

    if (status === 'approved' && q.isApproved) approvedQuestions += 1;
    else if (status === 'rejected') rejectedQuestions += 1;
    else if (status === 'draft') draftQuestions += 1;
    else if (status === 'generated') generatedQuestions += 1;
    else if (status === 'reviewed') reviewedQuestions += 1;
    else awaitingReviewQuestions += 1;

    if (q.humanReviewed) humanReviewedQuestions += 1;
    if (!q.syllabusTopicId) unlinkedQuestionsCount += 1;

    if (!q.explanation || q.explanation.trim().length < 25) {
      shortExplanationsCount += 1;
      if (sampleIssues.length < 8) {
        sampleIssues.push({
          questionId: q.id,
          subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
          issue: 'Explanation is shorter than 25 characters',
        });
      }
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      if (sampleIssues.length < 8) {
        sampleIssues.push({
          questionId: q.id,
          subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
          issue: 'Question contains duplicate or missing answer options',
        });
      }
    } else {
      const o0 = q.options[0].trim().toLowerCase();
      const o1 = q.options[1].trim().toLowerCase();
      const o2 = q.options[2].trim().toLowerCase();
      const o3 = q.options[3].trim().toLowerCase();
      if (o0 === o1 || o0 === o2 || o0 === o3 || o1 === o2 || o1 === o3 || o2 === o3) {
        if (sampleIssues.length < 8) {
          sampleIssues.push({
            questionId: q.id,
            subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
            issue: 'Question contains duplicate or missing answer options',
          });
        }
      }
    }

    const trimmedText = q.questionText.trim();
    const normKey = `${q.subjectId}::${trimmedText.toLowerCase()}`;
    const existing = dupGroups.get(normKey);
    if (existing) {
      existing.ids.push(q.id);
    } else {
      dupGroups.set(normKey, {
        subjectId: q.subjectId,
        text: trimmedText,
        ids: [q.id],
      });
    }
  }

  const pendingReviewQuestions =
    draftQuestions + generatedQuestions + awaitingReviewQuestions + reviewedQuestions;

  const duplicates = Array.from(dupGroups.values())
    .filter((g) => g.ids.length > 1)
    .map((g) => ({
      subjectId: g.subjectId,
      subjectName: subjectMap.get(g.subjectId) ?? g.subjectId,
      questionText: g.text,
      questionIds: g.ids,
    }));

  const skewedAnswerSubjects: MockQualityAuditSummary['skewedAnswerSubjects'] = [];

  const bySubject: MockSubjectCoverageSummary[] = eligibleSubjects.map((subj) => {
    const targetMinimum = subj.id === 'subj-english' ? 500 : 400;
    const subjQuestions = questionsBySubject.get(subj.id) ?? [];
    const subjTopics = topicsBySubject.get(subj.id) ?? [];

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
    const optionDist = [0, 0, 0, 0];

    for (const q of subjQuestions) {
      const rawStatus = q.verificationStatus as string | undefined;
      const status =
        rawStatus === 'pending_review'
          ? 'awaiting_review'
          : rawStatus ?? (q.isApproved ? 'approved' : 'awaiting_review');
      if (status === 'approved' && q.isApproved) subjApproved += 1;
      else if (status === 'rejected') subjRejected += 1;
      else subjPending += 1;

      if (q.correctIndex >= 0 && q.correctIndex <= 3) {
        optionDist[q.correctIndex] += 1;
      }

      if (q.difficulty === 'easy') easyCount += 1;
      else if (q.difficulty === 'medium') mediumCount += 1;
      else hardCount += 1;

      if (/\d/.test(q.questionText) && CALCULATION_QUESTION_RE.test(q.questionText)) {
        calculationCount += 1;
      }

      if (q.sourceLabel === 'liftoff_original_practice' || q.sourceLabel === 'practice_bank') {
        liftoffOriginalCount += 1;
      } else if (q.sourceLabel === 'verified_past_question') {
        verifiedPastCount += 1;
      }
      if (q.humanReviewed) humanReviewedCount += 1;

      if (q.syllabusTopicId) {
        const b = topicBuckets.get(q.syllabusTopicId);
        if (b) {
          b.total += 1;
          if (status === 'approved' && q.isApproved) b.approved += 1;
          else if (status !== 'rejected') b.pending += 1;
        }
      }
    }

    if (subjQuestions.length >= 20) {
      const maxOptionCount = Math.max(...optionDist);
      const maxShare = Math.round((maxOptionCount / subjQuestions.length) * 100);
      if (maxShare > 45) {
        skewedAnswerSubjects.push({
          subjectId: subj.id,
          subjectName: subj.name,
          maxOptionShare: maxShare,
        });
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
    draftQuestions,
    generatedQuestions,
    awaitingReviewQuestions,
    reviewedQuestions,
    rejectedQuestions,
    humanReviewedQuestions,
    unlinkedQuestionsCount,
    duplicateCount: duplicates.length,
    duplicates,
    qualityAudit: {
      shortExplanationsCount,
      skewedAnswerSubjects,
      sampleIssues,
    },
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
  notif: Omit<StoredNotification, 'id' | 'readByUserIds' | 'createdAt'> & { createdAt?: string },
): boolean {
  if (notif.dedupeKey && state.notifications.some((n) => n.dedupeKey === notif.dedupeKey)) {
    return false;
  }
  const { createdAt, ...rest } = notif;
  state.notifications.unshift({
    ...rest,
    id: crypto.randomUUID(),
    readByUserIds: [],
    createdAt: createdAt ?? new Date().toISOString(),
  });
  if (state.notifications.length > 300) {
    state.notifications = state.notifications.slice(0, 300);
  }
  return true;
}

export function selectSundayBiblePassage(
  state: Pick<DatabaseState, 'biblePassages'>,
  dateKey: string,
): StoredBiblePassage | null {
  const rawPool =
    state.biblePassages && state.biblePassages.length > 0
      ? state.biblePassages
      : getDefaultSundayBiblePassages();
  const activePool = rawPool.filter((p) => p.isActive !== false);
  const pool = activePool.length > 0 ? activePool : rawPool;
  if (pool.length === 0) return null;

  const scheduled = pool.find((p) => p.scheduledDate === dateKey);
  if (scheduled) return scheduled;

  // Deterministic weekly rotation in Africa/Lagos calendar so every Sunday gets a fresh scripture
  const epochDays = Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / 86_400_000);
  const weekIndex = Math.max(0, Math.floor(epochDays / 7));
  return pool[weekIndex % pool.length] ?? pool[0];
}

export function publishSundayBiblePassageToGeneralClass(
  state: DatabaseState,
  clock: LagosClock,
): { publishedMessage: boolean; notifiedMembers: number; passageReference: string | null } {
  if (clock.dayOfWeekIndex !== 0) {
    return { publishedMessage: false, notifiedMembers: 0, passageReference: null };
  }

  const passage = selectSundayBiblePassage(state, clock.dateKey);
  if (!passage) {
    return { publishedMessage: false, notifiedMembers: 0, passageReference: null };
  }

  const generalChannel =
    state.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? state.channels[0];
  const msgDedupeKey = `sunday-bible-msg:${clock.dateKey}`;
  let publishedMessage = false;

  if (generalChannel && !state.messages.some((m) => m.dedupeKey === msgDedupeKey)) {
    const lines = [
      `Sunday Bible Passage (${clock.dateKey} · Africa/Lagos)`,
      `${passage.reference}`,
      `“${passage.passageText}”`,
      ...(passage.reflectionNote ? [`Reflection: ${passage.reflectionNote}`] : []),
    ];
    state.messages.push({
      id: crypto.randomUUID(),
      channelId: generalChannel.id,
      userId: 'system-sunday-bible',
      authorName: 'LiftOff Sunday Reflection',
      authorRole: 'admin',
      content: lines.join('\n\n'),
      isPinned: true,
      messageType: 'sunday_bible',
      dedupeKey: msgDedupeKey,
      createdAt: clock.isoNow,
    });
    publishedMessage = true;
  }

  // Send push/in-app notification specifically to members who have enabled notifications
  let notifiedMembers = 0;
  const optedInMembers = state.users.filter((u) => u.notificationsEnabled === true);
  for (const member of optedInMembers) {
    const added = pushNotification(state, {
      userId: member.id,
      type: 'system',
      title: `Sunday Bible Passage: ${passage.reference}`,
      body: `“${passage.passageText}” — Shared in General Class.`,
      dedupeKey: `sunday-bible:${member.id}:${clock.dateKey}`,
    });
    if (added) {
      notifiedMembers += 1;
    }
  }

  return {
    publishedMessage,
    notifiedMembers,
    passageReference: passage.reference,
  };
}

// ==========================================
// ADAPTIVE LEARNING, MISTAKE NOTEBOOK & SPACED REPETITION
// ==========================================

export function classifyQuestionWeakness(params: {
  questionText: string;
  explanation: string;
  topic: string;
  subjectId: string;
  hadPreviousPracticeOrMistake: boolean;
}): WeaknessCategory {
  const { questionText, explanation, topic, subjectId, hadPreviousPracticeOrMistake } = params;
  const combined = `${topic} ${questionText} ${explanation}`.toLowerCase();

  if (hadPreviousPracticeOrMistake) {
    return 'retention_decay';
  }

  if (
    /\b(not|except|least|incorrect|false|opposite|antonym|capitalized|emphatic|tone|infer|attitude|implies)\b/i.test(
      questionText,
    ) ||
    (subjectId === 'subj-english' && /stress|rhyme|comprehension|register|idiom/i.test(combined))
  ) {
    return 'question_misinterpretation';
  }

  const isCalculationSubjectOrNumeric =
    /\d/.test(questionText) &&
    (subjectId === 'subj-math' ||
      subjectId === 'subj-physics' ||
      subjectId === 'subj-chemistry' ||
      subjectId === 'subj-accounting' ||
      subjectId === 'subj-economics' ||
      /calculate|find|evaluate|solve|determine|simplify|ratio|percentage|angle|integrate|differentiate/i.test(
        questionText,
      ));

  if (isCalculationSubjectOrNumeric) {
    if (
      /formula|law|theorem|equation|identity|rule|faraday|ohm|snell|boyle|charles|hess|determinant|elasticity|multiplier|depreciation|acid-test|quick ratio/i.test(
        combined,
      )
    ) {
      return 'formula_misuse';
    }
    return 'calculation_error';
  }

  return 'conceptual_gap';
}

const WEAKNESS_META: Record<WeaknessCategory, { label: string; guidance: string }> = {
  conceptual_gap: {
    label: 'Conceptual Gap',
    guidance: 'Re-read the syllabus lesson summary and check core definitions before attempting speed drills.',
  },
  calculation_error: {
    label: 'Calculation / Arithmetic Slip',
    guidance: 'Practice step-by-step mental math and unit conversions without rushing (+/- × ÷ checks).',
  },
  formula_misuse: {
    label: 'Formula / Law Misapplication',
    guidance: 'Write out the exact governing formula and boundary conditions (units, signs, Kelvin/radian) before plugging values.',
  },
  question_misinterpretation: {
    label: 'Stem / Wording Misinterpretation',
    guidance: 'Spot qualifiers like EXCEPT, NOT, opposite, or capitalized emphatic stress before checking choices.',
  },
  retention_decay: {
    label: 'Retention Decay (Repeat Miss)',
    guidance: 'Prioritize Spaced Repetition reviews so previously studied concepts stay locked in long-term memory.',
  },
};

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

    // 1. Update Syllabus Topic Mastery (strictly from assessed practice accuracy)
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
    const hadPriorSuccess = srIdx >= 0 && srQueue[srIdx].repetitions >= 1;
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

    // 3. Update Mistake Notebook with deterministic weakness classification
    const mIdx = mistakes.findIndex((m) => m.questionId === item.questionId);
    if (!item.isCorrect) {
      const weaknessCategory = classifyQuestionWeakness({
        questionText,
        explanation,
        topic: topicTitle,
        subjectId,
        hadPreviousPracticeOrMistake: mIdx >= 0 || hadPriorSuccess,
      });

      if (mIdx >= 0) {
        mistakes[mIdx].missCount += 1;
        mistakes[mIdx].lastSelectedIndex = item.selectedIndex;
        mistakes[mIdx].mastered = false;
        mistakes[mIdx].weaknessCategory = weaknessCategory;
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
          weaknessCategory,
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
  nowMs = Date.now(),
  indexes?: PrecomputedAnalyticsIndexes,
): LearningAnalyticsSummary {
  const subjectMap = indexes?.subjectMap ?? new Map(state.subjects.map((s) => [s.id, s.name]));
  const registeredIds =
    user.selectedSubjectIds.length > 0
      ? orderSubjectIdsEnglishFirst(user.selectedSubjectIds)
      : state.subjects.slice(0, 4).map((s) => s.id);

  const mistakes = (state.mistakeNotebookByUser[user.id] ?? []).filter((m) => !m.mastered);
  const srQueue = state.spacedRepetitionByUser[user.id] ?? [];
  const dueSr = srQueue.filter((s) => Date.parse(s.dueAt) <= nowMs);
  const bookmarks = state.bookmarkedQuestionsByUser[user.id] ?? [];
  const masteryMap = state.topicMasteryByUser[user.id] ?? {};

  const userSylProg = indexes
    ? (indexes.sylProgByUser.get(user.id) ?? [])
    : state.syllabusProgress.filter((p) => p.userId === user.id);
  const completedTopicSet = new Set(userSylProg.map((p) => p.topicId));

  const topicStats: TopicMasterySummary[] = [];
  if (indexes) {
    for (const sid of registeredIds) {
      const subjTopics = indexes.activeTopicsBySubject.get(sid) ?? [];
      const subjName = subjectMap.get(sid) ?? sid;
      for (const t of subjTopics) {
        const m = masteryMap[t.id];
        if (m && m.attempts > 0) {
          topicStats.push({
            topicId: t.id,
            topicTitle: t.title,
            subjectId: t.subjectId,
            subjectName: subjName,
            attempts: m.attempts,
            correct: m.correct,
            accuracy: Math.round((m.correct / m.attempts) * 100),
          });
        }
      }
    }
  } else {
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
    const subjTopics = indexes
      ? (indexes.activeTopicsBySubject.get(sid) ?? [])
      : state.syllabusTopics.filter(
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

  const userMocks = indexes
    ? (indexes.mockAttemptsByUser.get(user.id) ?? [])
    : state.mockAttempts.filter((a) => a.userId === user.id);
  const mockHistory = userMocks
    .filter((a) => a.status === 'submitted' && a.submittedAt)
    .sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''))
    .map((a) => ({
      weekKey: a.weekKey,
      scoreOver400: a.scoreOver400,
      rawCorrect: a.rawCorrect,
      totalQuestions: a.totalQuestions,
      submittedAt: a.submittedAt!,
    }));

  // Weakness Breakdown across active unmastered mistakes
  const weaknessCounts = new Map<WeaknessCategory, number>();
  for (const m of mistakes) {
    const cat: WeaknessCategory =
      m.weaknessCategory ??
      classifyQuestionWeakness({
        questionText: m.questionText,
        explanation: m.explanation,
        topic: m.topic,
        subjectId: m.subjectId,
        hadPreviousPracticeOrMistake: m.missCount > 1,
      });
    weaknessCounts.set(cat, (weaknessCounts.get(cat) ?? 0) + 1);
  }
  const weaknessBreakdown: WeaknessBreakdownItem[] = Array.from(weaknessCounts.entries())
    .map(([category, count]) => ({
      category,
      label: WEAKNESS_META[category].label,
      count,
      guidance: WEAKNESS_META[category].guidance,
    }))
    .sort((a, b) => b.count - a.count);

  // Conservative UTME Readiness Estimate (400-point scale with explicit confidence indicator)
  const totalEvidenceQuestions = subjectMastery.reduce((sum, s) => sum + s.questionsAttempted, 0);
  const coveredSubjectsCount = subjectMastery.filter((s) => s.questionsAttempted > 0).length;
  const mockCount = mockHistory.length;
  const latestMock = mockCount > 0 ? mockHistory[mockCount - 1] : null;

  // Estimate per-subject contribution (0–100); unpracticed subjects use conservative baseline 42
  const estimatedSubjectSum = subjectMastery.reduce((sum, s) => {
    if (s.accuracy === null) return sum + 42;
    const confidenceWeight = Math.min(1, s.questionsAttempted / 25);
    const blended = s.accuracy * confidenceWeight + 50 * (1 - confidenceWeight);
    return sum + blended;
  }, 0);

  const practiceProjection = Math.round(estimatedSubjectSum);
  const projectedMidpointRaw = latestMock
    ? Math.round(latestMock.scoreOver400 * 0.65 + practiceProjection * 0.35)
    : practiceProjection;
  const projectedMidpoint = Math.max(120, Math.min(375, projectedMidpointRaw));

  let confidence: ReadinessEstimateSummary['confidence'] = 'low';
  let halfBand = 42;
  let confidenceReason =
    'Limited practice evidence so far. Attempt drills across all 4 UTME subjects to narrow your readiness band.';

  if (totalEvidenceQuestions >= 120 && coveredSubjectsCount >= 4 && mockCount >= 1) {
    confidence = 'high';
    halfBand = 16;
    confidenceReason = `Calibrated from ${totalEvidenceQuestions} graded practice questions across all 4 subjects and ${mockCount} full Saturday mock(s).`;
  } else if (totalEvidenceQuestions >= 35 && coveredSubjectsCount >= 2) {
    confidence = 'medium';
    halfBand = 26;
    confidenceReason = `Based on ${totalEvidenceQuestions} practice questions across ${coveredSubjectsCount}/4 subjects${mockCount > 0 ? ` and ${mockCount} mock exam` : ''}. Sit a weekly Saturday mock to reach high confidence.`;
  } else if (totalEvidenceQuestions > 0) {
    confidence = 'low';
    halfBand = 38;
    confidenceReason = `Early signal from ${totalEvidenceQuestions} question(s) in ${coveredSubjectsCount}/4 subjects; unpracticed subjects are weighted conservatively.`;
  }

  const readinessEstimate: ReadinessEstimateSummary = {
    minScore: Math.max(100, projectedMidpoint - halfBand),
    maxScore: Math.min(390, projectedMidpoint + halfBand),
    projectedMidpoint,
    confidence,
    totalEvidenceQuestions,
    coveredSubjectsCount,
    mockCount,
    confidenceReason,
    disclaimer:
      'Practice readiness indicator only—not an official JAMB UTME score guarantee. Official CBT grading and equating belong solely to JAMB.',
  };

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
    weaknessBreakdown,
    readinessEstimate,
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

function daysBetweenDateKeys(olderKey: string, newerKey: string): number {
  const [y1, m1, d1] = olderKey.split('-').map(Number);
  const [y2, m2, d2] = newerKey.split('-').map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const ms1 = Date.UTC(y1, m1 - 1, d1);
  const ms2 = Date.UTC(y2, m2 - 1, d2);
  return Math.max(0, Math.round((ms2 - ms1) / 86_400_000));
}

function collectStudentActivityEvents(
  state: DatabaseState,
  user: StoredUser,
  nowMs = Date.now(),
  indexes?: PrecomputedAnalyticsIndexes,
): AdminStudentActivityEvent[] {
  const subjectMap = indexes?.subjectMap ?? new Map(state.subjects.map((s) => [s.id, s.name]));
  const lessonMap = indexes?.lessonMap ?? new Map(state.lessons.map((l) => [l.id, l]));
  const topicMap = indexes?.topicMap ?? new Map(state.syllabusTopics.map((t) => [t.id, t]));
  const quizMap = indexes?.quizMap ?? new Map(state.quizzes.map((q) => [q.id, q]));

  const events: AdminStudentActivityEvent[] = [];

  const readingList = indexes ? (indexes.readingByUser.get(user.id) ?? []) : state.readingSessions;
  for (const rs of readingList) {
    if (!indexes && rs.userId !== user.id) continue;
    const secs = rs.isCompleted ? rs.accumulatedSeconds : getActiveSessionElapsedSeconds(rs, nowMs);
    const mins = Math.max(1, Math.round(secs / 60));
    const ts = rs.endedAt ?? rs.startedAt;
    events.push({
      id: `read-${rs.id}`,
      type: 'reading',
      title: `${subjectMap.get(rs.subjectId) ?? 'Subject'} study session`,
      detail: rs.isCompleted ? `${mins} min logged` : `${mins} min active timer`,
      timestamp: ts,
    });
  }

  const lessonProgList = indexes ? (indexes.lessonProgByUser.get(user.id) ?? []) : state.lessonProgress;
  for (const lp of lessonProgList) {
    if (!indexes && lp.userId !== user.id) continue;
    const lesson = lessonMap.get(lp.lessonId);
    events.push({
      id: `lesson-${lp.lessonId}-${lp.completedAt}`,
      type: 'lesson',
      title: lesson ? `Completed lesson: ${lesson.title}` : 'Completed lesson',
      detail: lesson ? (subjectMap.get(lesson.subjectId) ?? lesson.topic) : 'Study note',
      timestamp: lp.completedAt,
    });
  }

  const sylProgList = indexes ? (indexes.sylProgByUser.get(user.id) ?? []) : state.syllabusProgress;
  for (const sp of sylProgList) {
    if (!indexes && sp.userId !== user.id) continue;
    const topic = topicMap.get(sp.topicId);
    events.push({
      id: `syl-${sp.topicId}-${sp.completedAt}`,
      type: 'syllabus',
      title: topic ? `Finished syllabus topic: ${topic.title}` : 'Completed syllabus topic',
      detail: topic ? (subjectMap.get(topic.subjectId) ?? topic.section) : 'Syllabus',
      timestamp: sp.completedAt,
    });
  }

  const quizList = indexes ? (indexes.quizAttemptsByUser.get(user.id) ?? []) : state.quizAttempts;
  for (const qa of quizList) {
    if (!indexes && qa.userId !== user.id) continue;
    const quiz = quizMap.get(qa.quizId);
    const pct = qa.totalQuestions > 0 ? Math.round((qa.score / qa.totalQuestions) * 100) : 0;
    events.push({
      id: `quiz-${qa.id}`,
      type: 'quiz',
      title: quiz ? `CBT Drill: ${quiz.title}` : 'CBT Practice Drill',
      detail: `Scored ${qa.score}/${qa.totalQuestions} (${pct}%)`,
      timestamp: qa.completedAt,
    });
  }

  const mockList = indexes ? (indexes.mockAttemptsByUser.get(user.id) ?? []) : state.mockAttempts;
  for (const ma of mockList) {
    if (!indexes && ma.userId !== user.id) continue;
    const ts = ma.submittedAt ?? ma.startedAt;
    events.push({
      id: `mock-${ma.id}`,
      type: 'mock',
      title: `Saturday Mock (${ma.weekKey})`,
      detail:
        ma.status === 'submitted'
          ? `Score ${ma.scoreOver400}/400 (${ma.rawCorrect}/${ma.totalQuestions})`
          : ma.status === 'in_progress'
            ? 'Mock in progress'
            : 'Mock timed out',
      timestamp: ts,
    });
  }

  const aiList = indexes ? (indexes.aiUserMsgsByUser.get(user.id) ?? []) : state.aiTutorMessages;
  for (const am of aiList) {
    if (!indexes && (am.userId !== user.id || am.role !== 'user')) continue;
    events.push({
      id: `ai-${am.id}`,
      type: 'ai_tutor',
      title: `AI Tutor question${am.subjectName ? ` (${am.subjectName})` : ''}`,
      detail: am.content.length > 72 ? `${am.content.slice(0, 72)}...` : am.content,
      timestamp: am.createdAt,
    });
  }

  const normalizedName = user.fullName.trim().toLowerCase();
  const firstName = normalizedName.split(/\s+/)[0] ?? normalizedName;
  for (const ts of state.tutorialSessions) {
    const studentMsgs = ts.messages.filter(
      (m) =>
        m.authorRole === 'student' &&
        (m.authorName.trim().toLowerCase() === normalizedName ||
          m.authorName.trim().toLowerCase() === firstName),
    );
    const latestMsg = studentMsgs[studentMsgs.length - 1];
    if (latestMsg) {
      events.push({
        id: `tut-${ts.id}-${latestMsg.id}`,
        type: 'tutorial',
        title: `8PM Class: ${ts.subjectName}`,
        detail: `Participated in ${ts.topicTitle} (${studentMsgs.length} contribution${studentMsgs.length === 1 ? '' : 's'})`,
        timestamp: latestMsg.createdAt,
      });
    }
  }

  if (indexes) {
    for (const item of indexes.assignmentsByUser.get(user.id) ?? []) {
      const sub = item.submission;
      const pct = sub.totalQuestions > 0 ? Math.round((sub.score / sub.totalQuestions) * 100) : 0;
      events.push({
        id: `asg-${sub.id}`,
        type: 'assignment',
        title: `Assignment: ${item.title}`,
        detail: `Scored ${sub.score}/${sub.totalQuestions} (${pct}%)`,
        timestamp: sub.submittedAt,
      });
    }
  } else {
    for (const asg of state.assignments) {
      const sub = asg.submissions.find((s) => s.userId === user.id);
      if (sub) {
        const pct = sub.totalQuestions > 0 ? Math.round((sub.score / sub.totalQuestions) * 100) : 0;
        events.push({
          id: `asg-${sub.id}`,
          type: 'assignment',
          title: `Assignment: ${asg.title}`,
          detail: `Scored ${sub.score}/${sub.totalQuestions} (${pct}%)`,
          timestamp: sub.submittedAt,
        });
      }
    }
  }

  const commList = indexes ? (indexes.commMsgsByUser.get(user.id) ?? []) : state.messages;
  for (const cm of commList) {
    if (!indexes && cm.userId !== user.id) continue;
    events.push({
      id: `comm-${cm.id}`,
      type: 'community',
      title: 'Community Study Post',
      detail: cm.content.length > 70 ? `${cm.content.slice(0, 70)}...` : cm.content,
      timestamp: cm.createdAt,
    });
  }

  const novelProg = state.novelProgressByUser[user.id];
  if (novelProg?.updatedAt) {
    events.push({
      id: `novel-${user.id}`,
      type: 'novel',
      title: `Novel Study: ${state.prescribedNovel.title}`,
      detail: `${novelProg.scrollPercent}% read · ${novelProg.bookmarkedChapterIds.length} bookmark(s)`,
      timestamp: novelProg.updatedAt,
    });
  }

  return events
    .filter((e) => Number.isFinite(Date.parse(e.timestamp)))
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

export function buildStudentLearningActivities(
  state: DatabaseState,
  user: StoredUser,
  limit = 10,
): StudentLearningActivityItem[] {
  return collectStudentActivityEvents(state, user)
    .filter((e) => e.type !== 'community' && e.type !== 'tutorial')
    .slice(0, limit)
    .map((e) => ({
      id: e.id,
      type: e.type as StudentLearningActivityItem['type'],
      title: e.title,
      subtitle: e.detail,
      timestamp: e.timestamp,
    }));
}

export function buildAdminStudentAnalyticsReport(
  state: DatabaseState,
  nowMs = Date.now(),
): AdminAnalyticsCohortSummary {
  const clock = getLagosClock(new Date(nowMs));
  const indexes = buildPrecomputedAnalyticsIndexes(state);
  const { subjectMap, quizMap } = indexes;
  const students = state.users
    .filter((u) => u.role === 'student')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const tutorialsHeldTotal = state.tutorialSessions.length;
  const assignmentsTotal = state.assignments.filter((a) => a.reviewStatus === 'approved_published').length;
  const mocksAvailable = state.mockPapers.filter((p) => p.isApproved).length;

  const studentReports: AdminStudentPerformanceReport[] = students.map((student) => {
    const selectedSubjectIds = student.selectedSubjectIds;
    const selectedSubjectNames = selectedSubjectIds.map((id) => subjectMap.get(id) ?? id);
    const hasSelectedSubjects = selectedSubjectIds.length > 0;
    const selectedSet = new Set(selectedSubjectIds);

    const readingStats = computeReadingStats(state, student, nowMs, indexes);
    const learningAnalytics = buildLearningAnalytics(state, student, nowMs, indexes);
    const allEvents = collectStudentActivityEvents(state, student, nowMs, indexes);
    const lastActiveAt = allEvents.length > 0 ? allEvents[0].timestamp : null;

    const regDateKey = getLagosClock(new Date(student.createdAt)).dateKey;
    const daysSinceRegistration = daysBetweenDateKeys(regDateKey, clock.dateKey);
    const lastActiveDateKey = lastActiveAt ? getLagosClock(new Date(lastActiveAt)).dateKey : null;
    const daysInactive = lastActiveDateKey
      ? daysBetweenDateKeys(lastActiveDateKey, clock.dateKey)
      : daysSinceRegistration;
    const isActiveToday = lastActiveDateKey === clock.dateKey;

    let inactivityStatus: AdminInactivityStatus;
    if (!lastActiveAt) {
      inactivityStatus = 'never_started';
    } else if (isActiveToday) {
      inactivityStatus = 'active_today';
    } else if (daysInactive <= 2) {
      inactivityStatus = 'recent';
    } else if (daysInactive <= 4) {
      inactivityStatus = 'at_risk';
    } else {
      inactivityStatus = 'inactive';
    }

    // Attendance across real records
    const activeDateKeys = new Set<string>();
    const readingDatesSeconds = new Map<string, number>();
    for (const rs of indexes.readingByUser.get(student.id) ?? []) {
      activeDateKeys.add(rs.dateKey);
      const secs = rs.isCompleted ? rs.accumulatedSeconds : getActiveSessionElapsedSeconds(rs, nowMs);
      readingDatesSeconds.set(rs.dateKey, (readingDatesSeconds.get(rs.dateKey) ?? 0) + secs);
    }
    for (const ev of allEvents) {
      activeDateKeys.add(getLagosClock(new Date(ev.timestamp)).dateKey);
    }
    const dailyGoalSeconds = Math.max(180, student.availableReadingMinutes || 180) * 60;
    const daysMeetingGoal = Array.from(readingDatesSeconds.values()).filter(
      (secs) => secs >= dailyGoalSeconds,
    ).length;

    let weeklyActiveDays = 0;
    for (let i = 0; i < 7; i += 1) {
      const dk = addDaysToDateKey(clock.dateKey, -i);
      if (activeDateKeys.has(dk)) weeklyActiveDays += 1;
    }

    const normalizedName = student.fullName.trim().toLowerCase();
    const firstName = normalizedName.split(/\s+/)[0] ?? normalizedName;
    const tutorialsParticipated = state.tutorialSessions.filter((ts) =>
      ts.messages.some(
        (m) =>
          m.authorRole === 'student' &&
          (m.authorName.trim().toLowerCase() === normalizedName ||
            m.authorName.trim().toLowerCase() === firstName),
      ),
    ).length;

    const studentAssignments = indexes.assignmentsByUser.get(student.id) ?? [];
    const assignmentsSubmitted = studentAssignments.length;
    const assignmentScores = studentAssignments.map(({ title, submission: sub }) => {
      const pct = sub.totalQuestions > 0 ? Math.round((sub.score / sub.totalQuestions) * 100) : 0;
      return {
        id: sub.id,
        kind: 'assignment' as const,
        title,
        scoreLabel: `${sub.score}/${sub.totalQuestions} (${pct}%)`,
        percentage: pct,
        completedAt: sub.submittedAt,
      };
    });

    // Lesson & Syllabus Progress scoped to student's registered subjects
    let totalRegisteredLessons = 0;
    if (hasSelectedSubjects) {
      for (const sid of selectedSet) {
        totalRegisteredLessons += indexes.lessonsCountBySubject.get(sid) ?? 0;
      }
    } else {
      totalRegisteredLessons = indexes.totalLessonsCount;
    }
    let completedLessons = 0;
    for (const p of indexes.lessonProgByUser.get(student.id) ?? []) {
      const lesson = indexes.lessonMap.get(p.lessonId);
      if (!hasSelectedSubjects || (lesson && selectedSet.has(lesson.subjectId))) {
        completedLessons += 1;
      }
    }
    const lessonCompletionPct =
      totalRegisteredLessons > 0 ? Math.round((completedLessons / totalRegisteredLessons) * 100) : 0;

    let totalRegisteredTopics = 0;
    if (hasSelectedSubjects) {
      for (const sid of selectedSet) {
        totalRegisteredTopics += indexes.activeTopicsBySubject.get(sid)?.length ?? 0;
      }
    } else {
      totalRegisteredTopics = indexes.totalActiveTopicsCount;
    }
    let completedTopics = 0;
    for (const p of indexes.sylProgByUser.get(student.id) ?? []) {
      const topic = indexes.topicMap.get(p.topicId);
      if (topic && topic.verificationStatus !== 'rejected' && (!hasSelectedSubjects || selectedSet.has(topic.subjectId))) {
        completedTopics += 1;
      }
    }
    const syllabusCompletionPct =
      totalRegisteredTopics > 0 ? Math.round((completedTopics / totalRegisteredTopics) * 100) : 0;

    const novelProg = state.novelProgressByUser[student.id];
    const novelChaptersBookmarked = novelProg?.bookmarkedChapterIds.length ?? 0;
    const novelScrollPercent = novelProg?.scrollPercent ?? 0;

    // Test Scores (CBT Quizzes + Mock Exams + Assignments)
    const studentQuizzes = [...(indexes.quizAttemptsByUser.get(student.id) ?? [])]
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
    const quizPercentages = studentQuizzes.map((a) =>
      a.totalQuestions > 0 ? Math.round((a.score / a.totalQuestions) * 100) : 0,
    );
    const averageQuizScore =
      quizPercentages.length > 0
        ? Math.round(quizPercentages.reduce((s, v) => s + v, 0) / quizPercentages.length)
        : null;
    const latestQuizScore = quizPercentages.length > 0 ? quizPercentages[0] : null;
    const bestQuizScore = quizPercentages.length > 0 ? Math.max(...quizPercentages) : null;

    const submittedMocks = (indexes.mockAttemptsByUser.get(student.id) ?? [])
      .filter((a) => a.status === 'submitted' && a.submittedAt)
      .sort((a, b) => (b.submittedAt ?? '').localeCompare(a.submittedAt ?? ''));
    const mockAttemptsCount = submittedMocks.length;
    const latestMockScoreOver400 = mockAttemptsCount > 0 ? submittedMocks[0].scoreOver400 : null;
    const bestMockScoreOver400 =
      mockAttemptsCount > 0 ? Math.max(...submittedMocks.map((m) => m.scoreOver400)) : null;

    const recentTestScores = [
      ...studentQuizzes.map((qa) => {
        const quiz = quizMap.get(qa.quizId);
        const pct = qa.totalQuestions > 0 ? Math.round((qa.score / qa.totalQuestions) * 100) : 0;
        return {
          id: qa.id,
          kind: 'quiz' as const,
          title: quiz?.title ?? 'CBT Practice Drill',
          scoreLabel: `${qa.score}/${qa.totalQuestions} (${pct}%)`,
          percentage: pct,
          completedAt: qa.completedAt,
        };
      }),
      ...submittedMocks.map((ma) => ({
        id: ma.id,
        kind: 'mock' as const,
        title: `Weekly Mock (${ma.weekKey})`,
        scoreLabel: `${ma.scoreOver400}/400`,
        percentage: Math.round((ma.scoreOver400 / 400) * 100),
        completedAt: ma.submittedAt!,
      })),
      ...assignmentScores,
    ]
      .sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))
      .slice(0, 10);

    // Overall Topic Mastery (weighted average across practiced questions in registered subjects)
    const practicedSubjects = learningAnalytics.subjectMastery.filter(
      (sm) => sm.questionsAttempted > 0 && sm.accuracy !== null,
    );
    const totalTopicQuestions = practicedSubjects.reduce((s, sm) => s + sm.questionsAttempted, 0);
    const overallTopicMasteryPct =
      totalTopicQuestions > 0
        ? Math.round(
            practicedSubjects.reduce(
              (s, sm) => s + (sm.accuracy ?? 0) * sm.questionsAttempted,
              0,
            ) / totalTopicQuestions,
          )
        : null;

    const todayReadingMinutes = Math.floor(readingStats.todaySeconds / 60);
    const weeklyReadingHours = Number((readingStats.weeklySeconds / 3600).toFixed(2));
    const aiTutorQuestionsCount = indexes.aiUserMsgsByUser.get(student.id)?.length ?? 0;
    const communityMessagesCount = indexes.commMsgsByUser.get(student.id)?.length ?? 0;

    // Strengths & Weaknesses derived strictly from real student data
    const strengthsSummary: string[] = [];
    const weaknessesSummary: string[] = [];

    if (averageQuizScore !== null && averageQuizScore >= 75) {
      strengthsSummary.push(`Strong CBT accuracy (${averageQuizScore}% avg across ${studentQuizzes.length} drills)`);
    }
    if (bestMockScoreOver400 !== null && bestMockScoreOver400 >= 250) {
      strengthsSummary.push(`Competitive Mock performance (${bestMockScoreOver400}/400 best)`);
    }
    if (readingStats.streakDays >= 3) {
      strengthsSummary.push(`${readingStats.streakDays}-day continuous reading streak`);
    }
    if (readingStats.consistencyPercentage >= 70 && readingStats.totalHours > 0) {
      strengthsSummary.push(`${readingStats.consistencyPercentage}% study target consistency (${readingStats.totalHours}h logged)`);
    }
    for (const st of learningAnalytics.strongTopics.slice(0, 2)) {
      strengthsSummary.push(`High mastery in ${st.subjectName}: ${st.topicTitle} (${st.accuracy}%)`);
    }
    for (const sm of learningAnalytics.subjectMastery) {
      if (sm.accuracy !== null && sm.accuracy >= 75 && strengthsSummary.length < 4) {
        strengthsSummary.push(`${sm.subjectName} practice accuracy at ${sm.accuracy}%`);
      }
    }

    if (averageQuizScore !== null && averageQuizScore < 55) {
      weaknessesSummary.push(`Low CBT drill average (${averageQuizScore}% across ${studentQuizzes.length} drills)`);
    }
    if (latestMockScoreOver400 !== null && latestMockScoreOver400 < 200) {
      weaknessesSummary.push(`Latest Saturday Mock score needs lift (${latestMockScoreOver400}/400)`);
    }
    for (const wt of learningAnalytics.weakTopics.slice(0, 3)) {
      weaknessesSummary.push(`Weak topic in ${wt.subjectName}: ${wt.topicTitle} (${wt.accuracy}%)`);
    }
    if (learningAnalytics.unmasteredMistakesCount > 0) {
      const topWeakness = learningAnalytics.weaknessBreakdown?.[0];
      weaknessesSummary.push(
        `${learningAnalytics.unmasteredMistakesCount} unmastered mistakes${
          topWeakness ? ` (${topWeakness.label})` : ''
        }`,
      );
    }
    if (readingStats.missedDays >= 2) {
      weaknessesSummary.push(`Missed 3h reading target on ${readingStats.missedDays} study day(s)`);
    }
    if (!lastActiveAt) {
      weaknessesSummary.push('No lessons, reading sessions, or CBT drills recorded yet');
    } else if (daysInactive >= 3) {
      weaknessesSummary.push(`No recorded learning activity in ${daysInactive} day(s)`);
    }

    // Performance Segment & Actionable Insights
    const segmentReasons: string[] = [];
    const actionableInsights: string[] = [];
    let performanceSegment: AdminPerformanceSegment;

    const effectiveTestPct =
      averageQuizScore !== null && latestMockScoreOver400 !== null
        ? Math.round(averageQuizScore * 0.5 + (latestMockScoreOver400 / 4) * 0.5)
        : averageQuizScore ??
          (latestMockScoreOver400 !== null ? Math.round(latestMockScoreOver400 / 4) : null) ??
          overallTopicMasteryPct;

    if (!lastActiveAt || daysInactive >= 5) {
      performanceSegment = 'inactive';
      if (!lastActiveAt) {
        segmentReasons.push('Registered account with zero recorded study, lesson, or test activity.');
        actionableInsights.push(
          'Send a welcome check-in to help the student start their first lesson and 3-hour reading timer.',
        );
      } else {
        segmentReasons.push(`No recorded platform activity for ${daysInactive} days.`);
        actionableInsights.push(
          `Reach out regarding ${daysInactive} days of inactivity and assign one short 15-minute CBT drill to restart momentum.`,
        );
      }
      if (!hasSelectedSubjects) {
        actionableInsights.push('Student has not completed 4-subject UTME setup yet.');
      }
    } else if (
      (effectiveTestPct !== null && effectiveTestPct < 50) ||
      (learningAnalytics.weakTopics.length >= 2 && (overallTopicMasteryPct ?? 100) < 55) ||
      learningAnalytics.unmasteredMistakesCount >= 8
    ) {
      performanceSegment = 'struggling';
      if (effectiveTestPct !== null && effectiveTestPct < 50) {
        segmentReasons.push(`Current assessment average is ${effectiveTestPct}% (below 50% benchmark).`);
      }
      if (learningAnalytics.weakTopics.length > 0) {
        segmentReasons.push(
          `${learningAnalytics.weakTopics.length} weak topic(s), lowest: ${learningAnalytics.weakTopics[0].topicTitle} (${learningAnalytics.weakTopics[0].accuracy}%).`,
        );
      }
      if (learningAnalytics.unmasteredMistakesCount >= 8) {
        segmentReasons.push(
          `${learningAnalytics.unmasteredMistakesCount} unresolved items in Mistake Notebook.`,
        );
      }
      if (learningAnalytics.weakTopics[0]) {
        actionableInsights.push(
          `Recommend targeted revision of "${learningAnalytics.weakTopics[0].topicTitle}" (${learningAnalytics.weakTopics[0].subjectName}) followed by AI Tutor guided examples.`,
        );
      }
      if (learningAnalytics.unmasteredMistakesCount > 0) {
        actionableInsights.push(
          `Direct student to clear ${learningAnalytics.unmasteredMistakesCount} active mistakes via the Mistake Notebook drill.`,
        );
      }
      if (readingStats.totalHours < 2) {
        actionableInsights.push(
          'Increase daily reading timer usage before attempting more timed drills.',
        );
      }
    } else if (
      daysInactive <= 2 &&
      effectiveTestPct !== null &&
      effectiveTestPct >= 75 &&
      (readingStats.consistencyPercentage >= 60 ||
        readingStats.streakDays >= 3 ||
        weeklyActiveDays >= 4 ||
        completedLessons + completedTopics >= 5)
    ) {
      performanceSegment = 'high_performing';
      segmentReasons.push(
        `Strong ${effectiveTestPct}% assessment mastery paired with ${
          readingStats.streakDays >= 3
            ? `${readingStats.streakDays}-day active streak`
            : `${readingStats.consistencyPercentage}% study consistency`
        }.`,
      );
      if (bestMockScoreOver400 !== null) {
        segmentReasons.push(`Mock exam score: ${bestMockScoreOver400}/400.`);
      }
      actionableInsights.push(
        mockAttemptsCount === 0
          ? 'Invite student to sit the upcoming Saturday Mock Exam to validate 400-scale readiness.'
          : 'Challenge student with Progressive Hard-mode CBT drills and peer coaching in 8PM tutorials.',
      );
      if (learningAnalytics.weakTopics[0]) {
        actionableInsights.push(
          `Polish minor gap in ${learningAnalytics.weakTopics[0].topicTitle} (${learningAnalytics.weakTopics[0].accuracy}%) to push scores above 320/400.`,
        );
      }
    } else if (
      daysInactive >= 2 ||
      (readingStats.consistencyPercentage < 40 && daysSinceRegistration >= 2 && readingStats.streakDays < 2) ||
      (readingStats.missedDays >= 3 && readingStats.streakDays < 2) ||
      (studentQuizzes.length === 0 && mockAttemptsCount === 0 && daysSinceRegistration >= 2)
    ) {
      performanceSegment = 'falling_behind';
      if (daysInactive >= 2) {
        segmentReasons.push(`Quiet for ${daysInactive} day(s) — consistency at risk.`);
      }
      if (readingStats.missedDays >= 3 || readingStats.consistencyPercentage < 40) {
        segmentReasons.push(
          `Reading consistency is ${readingStats.consistencyPercentage}% (${readingStats.missedDays} missed day(s)).`,
        );
      }
      if (studentQuizzes.length === 0 && mockAttemptsCount === 0) {
        segmentReasons.push('No CBT drills or mock exams completed yet for baseline evaluation.');
      }
      actionableInsights.push(
        studentQuizzes.length === 0
          ? 'Prompt student to complete their first CBT practice drill so topic mastery can be measured.'
          : 'Send a consistency reminder targeting their preferred evening study slot and today’s syllabus plan.',
      );
      if (syllabusCompletionPct < 15) {
        actionableInsights.push(
          `Syllabus progress is ${syllabusCompletionPct}% (${completedTopics}/${totalRegisteredTopics} topics) — review daily topic pace.`,
        );
      }
    } else {
      performanceSegment = 'on_track';
      segmentReasons.push(
        `Active study habit (${readingStats.totalHours}h logged, ${completedLessons} lessons, ${studentQuizzes.length} CBT drills).`,
      );
      if (studentQuizzes.length === 0) {
        actionableInsights.push(
          'Encourage completing a subject CBT drill this week to calibrate topic mastery.',
        );
      } else if (learningAnalytics.dueSpacedRepetitionCount > 0) {
        actionableInsights.push(
          `Prompt student to review ${learningAnalytics.dueSpacedRepetitionCount} due spaced-repetition card(s).`,
        );
      } else {
        actionableInsights.push(
          'Maintain current daily reading pace and attend the 8:00 PM cooperative tutorial.',
        );
      }
    }

    if (student.pendingSubjectChangeRequest) {
      actionableInsights.unshift('Pending 4-subject UTME correction request awaiting admin review.');
    }

    // Transparent composite score (0–100) purely for sorting/comparing real engagement & mastery
    const scorePart = effectiveTestPct ?? 0;
    const progressPart = Math.round((lessonCompletionPct + syllabusCompletionPct) / 2);
    const habitPart = readingStats.consistencyPercentage;
    const recencyPart = !lastActiveAt ? 0 : isActiveToday ? 100 : daysInactive <= 2 ? 75 : 30;
    const performanceScore = !lastActiveAt
      ? 0
      : Math.round(scorePart * 0.4 + habitPart * 0.25 + progressPart * 0.2 + recencyPart * 0.15);

    return {
      id: student.id,
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
      createdAt: student.createdAt,
      accessActivatedAt: student.accessActivatedAt ?? null,
      accessExpiresAt: student.accessExpiresAt ?? null,
      accessExpired: isStudentAccessExpired(student, state, nowMs),
      selectedSubjectIds,
      selectedSubjectNames,
      subjectsLocked: student.subjectsLocked,
      pendingSubjectChangeRequest: student.pendingSubjectChangeRequest,
      hasPendingRecovery: Boolean(student.recoveryRequestedAt),

      lastActiveAt,
      daysInactive,
      isActiveToday,
      inactivityStatus,
      recentActivities: allEvents.slice(0, 12),

      activeStudyDays: activeDateKeys.size,
      daysMeetingGoal,
      weeklyActiveDays,
      tutorialsParticipated,
      tutorialsHeldTotal,
      assignmentsSubmitted,
      assignmentsTotal,
      mocksAttended: mockAttemptsCount,
      mocksAvailable,
      aiTutorQuestionsCount,
      communityMessagesCount,

      todayReadingMinutes,
      weeklyReadingHours,
      totalReadingHours: readingStats.totalHours,
      streakDays: readingStats.streakDays,
      missedDays: readingStats.missedDays,
      consistencyPercentage: readingStats.consistencyPercentage,

      completedLessons,
      totalRegisteredLessons,
      lessonCompletionPct,
      completedTopics,
      totalRegisteredTopics,
      syllabusCompletionPct,
      novelChaptersBookmarked,
      novelScrollPercent,

      quizzesTaken: studentQuizzes.length,
      averageQuizScore,
      latestQuizScore,
      bestQuizScore,
      mockAttemptsCount,
      latestMockScoreOver400,
      bestMockScoreOver400,
      recentTestScores,
      readinessEstimate: learningAnalytics.readinessEstimate!,

      overallTopicMasteryPct,
      subjectMastery: learningAnalytics.subjectMastery,
      strongTopics: learningAnalytics.strongTopics,
      weakTopics: learningAnalytics.weakTopics,
      weaknessBreakdown: learningAnalytics.weaknessBreakdown ?? [],
      unmasteredMistakesCount: learningAnalytics.unmasteredMistakesCount,
      dueSpacedRepetitionCount: learningAnalytics.dueSpacedRepetitionCount,
      strengthsSummary: strengthsSummary.slice(0, 5),
      weaknessesSummary: weaknessesSummary.slice(0, 5),

      performanceSegment,
      performanceScore,
      segmentReasons,
      actionableInsights,
    };
  });

  const totalStudents = studentReports.length;
  const activeTodayCount = studentReports.filter((s) => s.isActiveToday).length;
  const highPerformingCount = studentReports.filter(
    (s) => s.performanceSegment === 'high_performing',
  ).length;
  const onTrackCount = studentReports.filter((s) => s.performanceSegment === 'on_track').length;
  const strugglingCount = studentReports.filter(
    (s) => s.performanceSegment === 'struggling',
  ).length;
  const fallingBehindCount = studentReports.filter(
    (s) => s.performanceSegment === 'falling_behind',
  ).length;
  const inactiveCount = studentReports.filter((s) => s.performanceSegment === 'inactive').length;
  const pendingSubjectRequestsCount = studentReports.filter(
    (s) => s.pendingSubjectChangeRequest !== null,
  ).length;

  const avgStudyHours =
    totalStudents > 0
      ? Number(
          (
            studentReports.reduce((s, st) => s + st.totalReadingHours, 0) / totalStudents
          ).toFixed(2),
        )
      : 0;
  const avgConsistencyPct =
    totalStudents > 0
      ? Math.round(
          studentReports.reduce((s, st) => s + st.consistencyPercentage, 0) / totalStudents,
        )
      : 0;
  const avgProgressPct =
    totalStudents > 0
      ? Math.round(
          studentReports.reduce(
            (s, st) => s + Math.round((st.lessonCompletionPct + st.syllabusCompletionPct) / 2),
            0,
          ) / totalStudents,
        )
      : 0;

  const scoredStudents = studentReports.filter((s) => s.averageQuizScore !== null);
  const avgTestScorePct =
    scoredStudents.length > 0
      ? Math.round(
          scoredStudents.reduce((s, st) => s + (st.averageQuizScore ?? 0), 0) /
            scoredStudents.length,
        )
      : null;

  const mockedStudents = studentReports.filter((s) => s.latestMockScoreOver400 !== null);
  const avgMockScoreOver400 =
    mockedStudents.length > 0
      ? Math.round(
          mockedStudents.reduce((s, st) => s + (st.latestMockScoreOver400 ?? 0), 0) /
            mockedStudents.length,
        )
      : null;

  // Aggregate cohort-wide weak topics across students
  const weakTopicAgg = new Map<
    string,
    { topicId: string; topicTitle: string; subjectName: string; accSum: number; count: number }
  >();
  for (const st of studentReports) {
    for (const wt of st.weakTopics) {
      const prev = weakTopicAgg.get(wt.topicId) ?? {
        topicId: wt.topicId,
        topicTitle: wt.topicTitle,
        subjectName: wt.subjectName,
        accSum: 0,
        count: 0,
      };
      prev.accSum += wt.accuracy;
      prev.count += 1;
      weakTopicAgg.set(wt.topicId, prev);
    }
  }
  const cohortWeakTopics = Array.from(weakTopicAgg.values())
    .map((item) => ({
      topicId: item.topicId,
      topicTitle: item.topicTitle,
      subjectName: item.subjectName,
      avgAccuracy: Math.round(item.accSum / item.count),
      studentCount: item.count,
    }))
    .sort((a, b) => b.studentCount - a.studentCount || a.avgAccuracy - b.avgAccuracy)
    .slice(0, 6);

  const cohortInsights: string[] = [];
  if (totalStudents === 0) {
    cohortInsights.push(
      'No student accounts registered yet. Generate access codes to onboard your first cohort.',
    );
  } else {
    if (strugglingCount + fallingBehindCount > 0) {
      cohortInsights.push(
        `${strugglingCount + fallingBehindCount} student(s) are currently struggling or falling behind and may need a targeted check-in.`,
      );
    }
    if (inactiveCount > 0) {
      cohortInsights.push(
        `${inactiveCount} student(s) have 5+ days of inactivity or haven't started studying yet.`,
      );
    }
    if (cohortWeakTopics[0]) {
      cohortInsights.push(
        `Most frequent weak topic across students: "${cohortWeakTopics[0].topicTitle}" (${cohortWeakTopics[0].subjectName}, ${cohortWeakTopics[0].avgAccuracy}% avg accuracy). Consider scheduling an 8PM tutorial on it.`,
      );
    }
    if (highPerformingCount > 0) {
      cohortInsights.push(
        `${highPerformingCount} student(s) meet the High Performing benchmark (>=75% assessment accuracy + consistent study habits).`,
      );
    }
    if (pendingSubjectRequestsCount > 0) {
      cohortInsights.push(
        `${pendingSubjectRequestsCount} JAMB subject correction request(s) awaiting administrator review.`,
      );
    }
    if (cohortInsights.length === 0) {
      cohortInsights.push(
        `${activeTodayCount} of ${totalStudents} registered student(s) have active study records today.`,
      );
    }
  }

  return {
    generatedAt: new Date(nowMs).toISOString(),
    totalStudents,
    activeTodayCount,
    highPerformingCount,
    onTrackCount,
    strugglingCount,
    fallingBehindCount,
    inactiveCount,
    pendingSubjectRequestsCount,
    avgStudyHours,
    avgConsistencyPct,
    avgTestScorePct,
    avgMockScoreOver400,
    avgProgressPct,
    totalQuizAttempts: state.quizAttempts.length,
    totalMockAttempts: state.mockAttempts.filter((m) => m.status === 'submitted').length,
    cohortWeakTopics,
    cohortInsights,
    students: studentReports,
  };
}

export function formatStepByStepExplanation(params: {
  explanation: string;
  questionText?: string;
  topic?: string;
  correctOptionLabel?: string;
}): { steps: string[]; conceptTip: string } {
  const clean = (params.explanation || '').trim();
  const topicLabel = params.topic?.trim();
  if (!clean) {
    return {
      steps: [
        ...(params.correctOptionLabel
          ? [`Verified Answer: ${params.correctOptionLabel}.`]
          : ['Review the core UTME principle tested in the question stem.']),
        'Compare each option carefully against the exact units, definitions, or qualifiers in the question.',
      ],
      conceptTip: topicLabel
        ? `Revise ${topicLabel} inside Lessons or Sticky Notes to lock in this rule.`
        : 'Re-check key definitions and units before choosing an option.',
    };
  }

  // Split multi-part explanations into clean numbered working steps (preserve equations like "2.0" or "e.g.")
  const rawSegments = clean
    .split(/(?:\r?\n+|(?<=[;!?])\s+|(?<=[^0-9]\.)\s+(?=[A-Z0-9])|(?:\s+=>\s+|\s+→\s+))/)
    .map((seg) => seg.trim())
    .filter((seg) => seg.length > 2);

  const steps: string[] = [];
  for (const seg of rawSegments) {
    if (steps.length >= 6) break;
    steps.push(seg.replace(/^Step\s*\d+[:.\-]\s*/i, ''));
  }

  if (steps.length === 1 && clean.includes('=')) {
    const eqParts = clean.split(/\s*=\s*/).map((s) => s.trim()).filter(Boolean);
    if (eqParts.length >= 3) {
      steps.splice(0, 1, `Formula / Relationship: ${eqParts[0]} = ${eqParts[1]}`, `Substitution & Result: ${eqParts.slice(1).join(' = ')}`);
    }
  }

  if (params.correctOptionLabel && !steps.some((s) => s.includes(params.correctOptionLabel!))) {
    steps.push(`Final Conclusion: Option ${params.correctOptionLabel} is correct.`);
  }

  const conceptTip = topicLabel
    ? `UTME Focus (${topicLabel}): Watch signs, units, and qualifiers (NOT / EXCEPT) before selecting your final option.`
    : 'UTME Focus: Double-check units, signs, and question qualifiers before confirming your answer.';

  return { steps, conceptTip };
}

// ==========================================
// DUOLINGO-STYLE TWO-SLOT DAILY NOTIFICATION ENGINE (MAX 2/DAY, MON–SAT · AFRICA/LAGOS)
// ==========================================

// Monday (1) through Saturday (6) in Africa/Lagos — never on Sunday (rest day + Bible reflection only)
export const DUOLINGO_REMINDER_DAYS: readonly number[] = [1, 2, 3, 4, 5, 6];
export const MAX_DAILY_STUDY_REMINDERS = 2;
const MIN_SLOT_SPACING_MS = 150 * 60 * 1000; // 2.5 hours minimum gap between Slot 1 and Slot 2
const FATIGUE_UNREAD_THRESHOLD = 5; // Drop to 1/day low-pressure comeback nudge after 5+ consecutive unread pushes
const MAX_PEER_EVENTS = 80;

export function recordPeerActivityEvent(
  state: DatabaseState,
  input: {
    userId: string;
    kind: StoredPeerEvent['kind'];
    subjectId?: string;
    subjectName?: string;
    percentage?: number;
    scoreOver400?: number;
    createdAt?: string;
  },
): boolean {
  const user = state.users.find((u) => u.id === input.userId);
  if (!user || user.role !== 'student') return false;

  const tsIso = input.createdAt ?? new Date().toISOString();
  const tsMs = Date.parse(tsIso) || Date.now();
  user.lastActiveAt = tsIso;
  if (input.kind === 'login') {
    user.lastLoginAt = tsIso;
  }

  if (!Array.isArray(state.recentPeerEvents)) {
    state.recentPeerEvents = [];
  }

  // Throttle repetitive login / reading_start events to once every 2 hours per student
  if (input.kind === 'login' || input.kind === 'reading_start') {
    const twoHoursMs = 2 * 60 * 60 * 1000;
    const duplicateRecent = state.recentPeerEvents.some(
      (ev) =>
        ev.userId === input.userId &&
        ev.kind === input.kind &&
        Math.abs(tsMs - (Date.parse(ev.createdAt) || 0)) < twoHoursMs,
    );
    if (duplicateRecent) return false;
  }

  state.recentPeerEvents.unshift({
    id: crypto.randomUUID(),
    userId: input.userId,
    kind: input.kind,
    subjectId: input.subjectId,
    subjectName: input.subjectName,
    percentage:
      typeof input.percentage === 'number' && Number.isFinite(input.percentage)
        ? Math.max(0, Math.min(100, Math.round(input.percentage)))
        : undefined,
    scoreOver400:
      typeof input.scoreOver400 === 'number' && Number.isFinite(input.scoreOver400)
        ? Math.max(0, Math.min(400, Math.round(input.scoreOver400)))
        : undefined,
    createdAt: tsIso,
  });
  if (state.recentPeerEvents.length > MAX_PEER_EVENTS) {
    state.recentPeerEvents = state.recentPeerEvents.slice(0, MAX_PEER_EVENTS);
  }
  return true;
}

export function getVisiblePeerFirstName(peer: StoredUser | undefined): string | null {
  if (!peer || peer.role !== 'student') return null;
  if (peer.showOnLeaderboard === false) return null;
  const first = (peer.fullName || '').trim().split(/\s+/)[0] || '';
  if (!first) return null;
  return first.slice(0, 24);
}

export function parseReminderMinutes(preferredReadingTimes: string[] | undefined): number {
  const first = Array.isArray(preferredReadingTimes) ? preferredReadingTimes[0] : undefined;
  if (typeof first === 'string') {
    const match = /^(\d{2}):(\d{2})$/.exec(first.trim());
    if (match) {
      const hh = Number(match[1]);
      const mm = Number(match[2]);
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
        return hh * 60 + mm;
      }
    }
  }
  return 16 * 60; // Default 16:00 WAT
}

export function isProactiveStudyReminder(n: StoredNotification): boolean {
  if (n.slot === 'admin' || n.slot === 'sunday') return false;
  if (n.slot === 'routine' || n.slot === 'save' || n.slot === 'social') return true;
  if (
    n.dedupeKey?.startsWith('duo-slot1:') ||
    n.dedupeKey?.startsWith('duo-slot2:') ||
    n.dedupeKey?.startsWith('duo-daily:') ||
    n.dedupeKey?.startsWith('duo-rem:')
  ) {
    return true;
  }
  return n.type === 'reading_reminder';
}

function getProactiveRemindersSentToday(
  state: DatabaseState,
  userId: string,
  dateKey: string,
): StoredNotification[] {
  return state.notifications
    .filter((n) => {
      if (n.userId !== userId || !isProactiveStudyReminder(n)) return false;
      if (
        n.dedupeKey === `duo-slot1:${userId}:${dateKey}` ||
        n.dedupeKey === `duo-slot2:${userId}:${dateKey}` ||
        n.dedupeKey === `duo-daily:${userId}:${dateKey}`
      ) {
        return true;
      }
      const createdMs = Date.parse(n.createdAt);
      if (!Number.isFinite(createdMs)) return false;
      return getLagosClock(new Date(createdMs)).dateKey === dateKey;
    })
    .sort((a, b) => (Date.parse(a.createdAt) || 0) - (Date.parse(b.createdAt) || 0));
}

export function countProactiveRemindersSentToday(
  state: DatabaseState,
  userId: string,
  dateKey: string,
): number {
  return getProactiveRemindersSentToday(state, userId, dateKey).length;
}

export function getConsecutiveUnreadProactiveCount(
  state: DatabaseState,
  userId: string,
): number {
  let unreadStreak = 0;
  for (const n of state.notifications) {
    if (n.userId !== userId || !isProactiveStudyReminder(n)) continue;
    if (n.readByUserIds.includes(userId)) break;
    unreadStreak += 1;
  }
  return unreadStreak;
}

export function getRecentTemplateIdsForUser(
  state: DatabaseState,
  userId: string,
  limit = 6,
): Set<string> {
  const recent = new Set<string>();
  for (const n of state.notifications) {
    if (n.userId !== userId || !isProactiveStudyReminder(n)) continue;
    if (n.templateId) {
      recent.add(n.templateId);
      if (recent.size >= limit) break;
    }
  }
  return recent;
}

export function hasStudentStudiedToday(
  state: DatabaseState,
  user: StoredUser,
  dateKey: string,
  nowMs: number,
): boolean {
  const stats = computeReadingStats(state, user, nowMs);
  if (stats.todaySeconds >= 60) return true;

  const isSameDay = (iso?: string | null) => {
    if (!iso) return false;
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) return false;
    return getLagosClock(new Date(ms)).dateKey === dateKey;
  };

  if (state.quizAttempts.some((a) => a.userId === user.id && isSameDay(a.completedAt))) {
    return true;
  }
  if (state.lessonProgress.some((lp) => lp.userId === user.id && isSameDay(lp.completedAt))) {
    return true;
  }
  if (
    state.mockAttempts.some(
      (ma) => ma.userId === user.id && ma.status === 'submitted' && isSameDay(ma.submittedAt),
    )
  ) {
    return true;
  }
  if (
    (state.brainstormingSessions ?? []).some((s) => {
      const attempt = s.attemptsByUser?.[user.id];
      if (!attempt) return false;
      return isSameDay(attempt.submittedAt) || isSameDay(attempt.startedAt);
    })
  ) {
    return true;
  }
  if (
    (state.recentPeerEvents ?? []).some(
      (ev) =>
        ev.userId === user.id &&
        ev.kind !== 'login' &&
        isSameDay(ev.createdAt),
    )
  ) {
    return true;
  }
  return false;
}

export function isDailyStudyReminderDue(params: {
  clock: LagosClock;
  preferredReadingTimes: string[] | undefined;
}): boolean {
  const { clock, preferredReadingTimes } = params;
  if (!DUOLINGO_REMINDER_DAYS.includes(clock.dayOfWeekIndex)) {
    return false;
  }
  const targetMinutes = parseReminderMinutes(preferredReadingTimes);
  const nowMinutes = clock.hour * 60 + clock.minute;
  const cutoffMinutes = Math.max(22 * 60 + 30, Math.min(22 * 60 + 45, targetMinutes + 180));
  return nowMinutes >= targetMinutes && nowMinutes <= cutoffMinutes;
}

export function hasSentDailyStudyReminderForUser(
  state: DatabaseState,
  userId: string,
  dateKey: string,
): boolean {
  return countProactiveRemindersSentToday(state, userId, dateKey) >= MAX_DAILY_STUDY_REMINDERS;
}

function deterministicHashInt(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

interface NotificationTemplateCandidate {
  templateId: string;
  slot: 'routine' | 'save' | 'social';
  title: string;
  body: string;
}

function pickNovelTemplate(
  candidates: NotificationTemplateCandidate[],
  recentIds: Set<string>,
  seed: number,
): NotificationTemplateCandidate {
  const fresh = candidates.filter((c) => !recentIds.has(c.templateId));
  const pool = fresh.length > 0 ? fresh : candidates;
  return pool[seed % pool.length];
}

interface RealPeerSignals {
  recentDrill: {
    peerName: string;
    kind: StoredPeerEvent['kind'];
    subjectName: string;
    percentage?: number;
    scoreOver400?: number;
  } | null;
  recentLogin: {
    peerName: string;
  } | null;
  standingAhead: {
    peerName: string;
    context: 'brainstorm' | 'mock';
    scoreLabel: string;
  } | null;
  studiedTodayPeerName: string | null;
}

function getRealPeerSignals(
  state: DatabaseState,
  user: StoredUser,
  clock: LagosClock,
  nowMs: number,
): RealPeerSignals {
  const userSubjects = new Set(user.selectedSubjectIds ?? []);
  const userMap = new Map(state.users.map((u) => [u.id, u]));
  const events = Array.isArray(state.recentPeerEvents) ? state.recentPeerEvents : [];
  const sixHoursMs = 6 * 60 * 60 * 1000;
  const fourHoursMs = 4 * 60 * 60 * 1000;

  let recentDrill: RealPeerSignals['recentDrill'] = null;
  let recentDrillSharedSubject = false;
  let recentLogin: RealPeerSignals['recentLogin'] = null;
  let studiedTodayPeerName: string | null = null;

  for (const ev of events) {
    if (ev.userId === user.id) continue;
    const peer = userMap.get(ev.userId);
    const peerName = getVisiblePeerFirstName(peer);
    if (!peerName) continue;

    const evMs = Date.parse(ev.createdAt);
    if (!Number.isFinite(evMs) || evMs > nowMs + 60_000) continue;
    const ageMs = nowMs - evMs;
    const isToday = getLagosClock(new Date(evMs)).dateKey === clock.dateKey;

    if (ev.kind === 'login') {
      if (!recentLogin && isToday && ageMs <= fourHoursMs) {
        recentLogin = { peerName };
      }
      continue;
    }

    if (isToday && !studiedTodayPeerName && ev.kind !== 'reading_start') {
      studiedTodayPeerName = peerName;
    }

    if (
      ageMs <= sixHoursMs &&
      isToday &&
      (ev.kind === 'quiz_drill' ||
        ev.kind === 'practice_drill' ||
        ev.kind === 'brainstorm_submit' ||
        ev.kind === 'mock_submit')
    ) {
      const sharesSubject = Boolean(ev.subjectId && userSubjects.has(ev.subjectId));
      if (!recentDrill || (!recentDrillSharedSubject && sharesSubject)) {
        recentDrill = {
          peerName,
          kind: ev.kind,
          subjectName: ev.subjectName || 'UTME Practice',
          percentage: ev.percentage,
          scoreOver400: ev.scoreOver400,
        };
        recentDrillSharedSubject = sharesSubject;
      }
    }
  }

  // Fallback to user.lastLoginAt if no login event recorded yet in recentPeerEvents
  if (!recentLogin) {
    let newestMs = 0;
    for (const peer of state.users) {
      if (peer.id === user.id) continue;
      const peerName = getVisiblePeerFirstName(peer);
      if (!peerName || !peer.lastLoginAt) continue;
      const loginMs = Date.parse(peer.lastLoginAt);
      if (!Number.isFinite(loginMs) || loginMs > nowMs + 60_000) continue;
      if (nowMs - loginMs > fourHoursMs) continue;
      if (getLagosClock(new Date(loginMs)).dateKey !== clock.dateKey) continue;
      if (loginMs > newestMs) {
        newestMs = loginMs;
        recentLogin = { peerName };
      }
    }
  }

  // Real standing signal: today's brainstorming leader or latest published weekly mock leader
  let standingAhead: RealPeerSignals['standingAhead'] = null;
  const latestBrainstorm = (state.brainstormingSessions ?? []).find(
    (b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed',
  );
  if (latestBrainstorm && latestBrainstorm.rankings && latestBrainstorm.rankings.length > 0) {
    const myRankIdx = latestBrainstorm.rankings.findIndex((r) => r.userId === user.id);
    const leader = latestBrainstorm.rankings[0];
    if (leader && leader.userId !== user.id && (myRankIdx === -1 || myRankIdx > 0)) {
      const peer = userMap.get(leader.userId);
      const peerName = getVisiblePeerFirstName(peer);
      if (peerName && leader.score > 0) {
        standingAhead = {
          peerName,
          context: 'brainstorm',
          scoreLabel: `${leader.score}/${leader.totalQuestions}`,
        };
      }
    }
  }

  if (!standingAhead) {
    const latestPublishedLb = state.weeklyLeaderboards.find((lb) => lb.isPublished);
    if (latestPublishedLb) {
      const weekAttempts = state.mockAttempts
        .filter((a) => a.weekKey === latestPublishedLb.weekKey && a.status === 'submitted')
        .sort((a, b) => (b.scoreOver400 ?? 0) - (a.scoreOver400 ?? 0));
      const myIdx = weekAttempts.findIndex((a) => a.userId === user.id);
      const topAhead =
        myIdx > 0 ? weekAttempts[myIdx - 1] : myIdx === -1 ? weekAttempts[0] : null;
      if (topAhead && topAhead.userId !== user.id && (topAhead.scoreOver400 ?? 0) > 0) {
        const peer = userMap.get(topAhead.userId);
        const peerName = getVisiblePeerFirstName(peer);
        if (peerName) {
          standingAhead = {
            peerName,
            context: 'mock',
            scoreLabel: `${topAhead.scoreOver400}/400`,
          };
        }
      }
    }
  }

  return { recentDrill, recentLogin, standingAhead, studiedTodayPeerName };
}

export interface EvaluatedDuolingoNotification {
  title: string;
  body: string;
  dedupeKey: string;
  templateId: string;
  slot: 'routine' | 'save' | 'social';
}

export function evaluateDuolingoTwoSlotNotification(
  state: DatabaseState,
  user: StoredUser,
  clock: LagosClock,
): EvaluatedDuolingoNotification | null {
  // Never send proactive study nudges on Sunday (rest day + Sunday Bible passage only)
  if (!DUOLINGO_REMINDER_DAYS.includes(clock.dayOfWeekIndex)) {
    return null;
  }

  const nowMs = Date.parse(clock.isoNow) || Date.now();
  const consecutiveUnread = getConsecutiveUnreadProactiveCount(state, user.id);
  const maxDaily =
    consecutiveUnread >= FATIGUE_UNREAD_THRESHOLD ? 1 : MAX_DAILY_STUDY_REMINDERS;

  const sentToday = getProactiveRemindersSentToday(state, user.id, clock.dateKey);
  if (sentToday.length >= maxDaily) {
    return null;
  }

  const stats = computeReadingStats(state, user, nowMs);
  const todayMinutes = Math.round(stats.todaySeconds / 60);
  const dailyTargetMinutes = Math.max(180, user.availableReadingMinutes || 180);
  const studiedToday = hasStudentStudiedToday(state, user, clock.dateKey, nowMs);
  const nowMinutes = clock.hour * 60 + clock.minute;

  const dueRevisionCount = (state.spacedRepetitionByUser[user.id] ?? []).filter(
    (item) => Date.parse(item.dueAt) <= nowMs,
  ).length;
  const unresolvedMistakeCount = (state.mistakeNotebookByUser[user.id] ?? []).filter(
    (m) => !m.mastered,
  ).length;

  const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
  const timetableSlot = getTimetableForDay(clock.dayOfWeekIndex);
  const nonEnglishSubjects = (user.selectedSubjectIds ?? []).filter((id) => id !== 'subj-english');
  const seed = deterministicHashInt(`${clock.dateKey}:${user.id}:${sentToday.length}`);

  let focusSubject = 'Use of English';
  if (
    timetableSlot.subjectId &&
    (user.selectedSubjectIds ?? []).includes(timetableSlot.subjectId)
  ) {
    focusSubject = timetableSlot.subjectName;
  } else if (nonEnglishSubjects.length > 0) {
    const pickedId = nonEnglishSubjects[seed % nonEnglishSubjects.length];
    focusSubject = subjectMap.get(pickedId) ?? 'your UTME subjects';
  } else if ((user.selectedSubjectIds ?? []).length > 0) {
    focusSubject = subjectMap.get(user.selectedSubjectIds[0]) ?? 'Use of English';
  }

  const firstName = user.fullName.trim().split(/\s+/)[0] || 'Scholar';
  const recentTemplateIds = getRecentTemplateIdsForUser(state, user.id, 6);
  const peerSignals = getRealPeerSignals(state, user, clock, nowMs);

  const liveBrainstorm = (state.brainstormingSessions ?? []).find(
    (b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed' && b.status === 'live',
  );
  const hasDoneBrainstormToday = Boolean(liveBrainstorm?.attemptsByUser?.[user.id]?.submittedAt);

  // =========================================================================
  // SLOT 1: DAYTIME / HABIT WINDOW (Social Pull or Routine/Habit Nudge)
  // =========================================================================
  if (sentToday.length === 0) {
    // Already completed full daily reading target — stay quiet
    if (todayMinutes >= dailyTargetMinutes) {
      return null;
    }

    const habitPreferred = parseReminderMinutes(user.preferredReadingTimes);
    const habitWindowStart = Math.max(10 * 60, Math.min(18 * 60, habitPreferred));
    const slot1Cutoff = 18 * 60 + 30;
    const hasSocialTriggerNow =
      !studiedToday &&
      nowMinutes >= 9 * 60 + 30 &&
      Boolean(peerSignals.recentDrill || peerSignals.recentLogin);

    const isHabitWindowDue = nowMinutes >= habitWindowStart && nowMinutes <= slot1Cutoff;
    if (!hasSocialTriggerNow && !isHabitWindowDue) {
      return null;
    }

    const dedupeKey = `duo-slot1:${user.id}:${clock.dateKey}`;

    // Fatigue / habituation backoff: gentle low-pressure comeback nudge (max 1/day)
    if (consecutiveUnread >= FATIGUE_UNREAD_THRESHOLD) {
      const comeback = pickNovelTemplate(
        [
          {
            templateId: 'comeback_gentle_1',
            slot: 'routine',
            title: `Quick 3-minute check-in, ${firstName}?`,
            body: `No pressure — even 5 ${focusSubject} flashcards keep your UTME prep moving today.`,
          },
          {
            templateId: 'comeback_gentle_2',
            slot: 'routine',
            title: `Ready when you are, ${firstName}`,
            body: `Pick up one short ${focusSubject} note whenever you have a spare moment today.`,
          },
          {
            templateId: 'comeback_gentle_3',
            slot: 'routine',
            title: `We saved your desk for you, ${firstName}`,
            body: `Come back for just 5 minutes on ${focusSubject} today — small wins compound fast.`,
          },
        ],
        recentTemplateIds,
        seed,
      );
      return { ...comeback, dedupeKey };
    }

    // Priority A: Real classmate just completed a quiz / practice / brainstorming / mock drill
    if (peerSignals.recentDrill) {
      const { peerName, kind, subjectName, percentage, scoreOver400 } = peerSignals.recentDrill;
      const drillLabel =
        kind === 'brainstorm_submit'
          ? `today's ${subjectName} Brainstorming`
          : kind === 'mock_submit'
            ? 'the Weekly Mock Exam'
            : `a ${subjectName} test drill`;
      const scoreSnippet =
        kind === 'mock_submit' && typeof scoreOver400 === 'number' && scoreOver400 > 0
          ? ` (${scoreOver400}/400)`
          : typeof percentage === 'number' && percentage >= 50
            ? ` (${percentage}%)`
            : '';

      const chosen = pickNovelTemplate(
        [
          {
            templateId: 'social_drill_left_behind',
            slot: 'social',
            title: `${peerName} just finished ${drillLabel}!`,
            body: `Don't get left behind, ${firstName} — ${peerName} already put in the work${scoreSnippet}. Jump in for 5 mins on ${subjectName}.`,
          },
          {
            templateId: 'social_drill_match',
            slot: 'social',
            title: `Can you match ${peerName} in ${subjectName}?`,
            body: `${peerName} just completed ${drillLabel}${scoreSnippet}. Open LiftOff Academy and take your turn today!`,
          },
          {
            templateId: 'social_drill_pace',
            slot: 'social',
            title: `Your classmate ${peerName} is ahead today 👀`,
            body: `${peerName} knocked out ${drillLabel}${scoreSnippet}. Keep pace with a quick ${subjectName} drill right now.`,
          },
        ],
        recentTemplateIds,
        seed,
      );
      return { ...chosen, dedupeKey };
    }

    // Priority B: Real classmate logged in within the last 4 hours
    if (peerSignals.recentLogin) {
      const { peerName } = peerSignals.recentLogin;
      const chosen = pickNovelTemplate(
        [
          {
            templateId: 'social_login_join',
            slot: 'social',
            title: `${peerName} just logged in to study`,
            body: `Come join ${peerName} at the desk, ${firstName}! A quick ${focusSubject} session keeps you both on track.`,
          },
          {
            templateId: 'social_login_check',
            slot: 'social',
            title: `Your friend ${peerName} is online studying 📚`,
            body: `Log in too, ${firstName} — knock out 5 ${focusSubject} flashcards or today's drill together.`,
          },
        ],
        recentTemplateIds,
        seed,
      );
      return { ...chosen, dedupeKey };
    }

    // Priority C: Real classmate ahead on Brainstorming or latest Weekly Mock leaderboard
    if (peerSignals.standingAhead) {
      const { peerName, context, scoreLabel } = peerSignals.standingAhead;
      const boardLabel = context === 'brainstorm' ? "Brainstorming board" : 'Weekly Mock leaderboard';
      const chosen = pickNovelTemplate(
        [
          {
            templateId: 'social_rank_chase',
            slot: 'social',
            title: `${peerName} is leading on the ${boardLabel}`,
            body: `Current mark: ${scoreLabel}. Practice ${focusSubject} today so you're ready to climb past ${peerName}!`,
          },
          {
            templateId: 'social_rank_spark',
            slot: 'social',
            title: `Race you to the top, ${firstName} 🎯`,
            body: `${peerName} sits ahead (${scoreLabel}) on the ${boardLabel}. Five focused minutes on ${focusSubject} sharpens your edge.`,
          },
        ],
        recentTemplateIds,
        seed,
      );
      return { ...chosen, dedupeKey };
    }

    // Priority D: Routine / habit window (folds in Saturday Mock, live Brainstorming, flashcards, mistakes, streak)
    const routinePool: NotificationTemplateCandidate[] = [];

    if (clock.dayOfWeekIndex === 6) {
      routinePool.push(
        {
          templateId: 'routine_sat_mock_1',
          slot: 'routine',
          title: `Saturday Mock is open, ${firstName}! 🎯`,
          body: `Warm up with ${focusSubject} sticky notes, then submit your 400-mark CBT Mock before 6:00 PM WAT.`,
        },
        {
          templateId: 'routine_sat_mock_2',
          slot: 'routine',
          title: `Ready for your 400-mark check, ${firstName}?`,
          body: `The Saturday Mock Exam closes at 6:00 PM WAT. Lock in your seat early and protect your weekly rank!`,
        },
      );
    } else if (liveBrainstorm && !hasDoneBrainstormToday && clock.hour >= 8 && clock.hour < 18) {
      routinePool.push(
        {
          templateId: 'routine_brainstorm_1',
          slot: 'routine',
          title: `${liveBrainstorm.subjectName} Brainstorming is live (${liveBrainstorm.questionCount ?? 50} MCQs)`,
          body: `Hi ${firstName}! Take your 1-hour challenge before 6:00 PM WAT when results get marked in General Class.`,
        },
        {
          templateId: 'routine_brainstorm_2',
          slot: 'routine',
          title: `50 ${liveBrainstorm.subjectName} MCQs waiting for you`,
          body: `Test last night's lesson before 6:00 PM WAT — just click your options whenever you come online.`,
        },
      );
    }

    if (stats.streakDays >= 2) {
      routinePool.push(
        {
          templateId: 'routine_streak_keep_1',
          slot: 'routine',
          title: `Keep your ${stats.streakDays}-day streak rolling, ${firstName} 🔥`,
          body: `Quick win today: swipe ${focusSubject} sticky notes${
            dueRevisionCount > 0
              ? ` and clear ${Math.min(5, dueRevisionCount)} due flashcard${dueRevisionCount === 1 ? '' : 's'}`
              : ''
          }.`,
        },
        {
          templateId: 'routine_streak_keep_2',
          slot: 'routine',
          title: `Your ${stats.streakDays}-day flame is waiting 🔥`,
          body: `Five minutes on ${focusSubject} keeps your streak glowing strong ahead of tonight's 8:00 PM tutorial.`,
        },
      );
    } else if (todayMinutes >= 15) {
      routinePool.push({
        templateId: 'routine_momentum_1',
        slot: 'routine',
        title: `Nice momentum today, ${firstName}!`,
        body: `You've logged ${todayMinutes} mins so far. Add one short ${focusSubject} drill to stay ahead.`,
      });
    } else {
      routinePool.push(
        {
          templateId: 'routine_spark_1',
          slot: 'routine',
          title: `5 minutes today > panic before JAMB, ${firstName}`,
          body: `Start your flame right now: review ${
            unresolvedMistakeCount > 0
              ? `${Math.min(4, unresolvedMistakeCount)} past mistake${unresolvedMistakeCount === 1 ? '' : 's'} in `
              : ''
          }${focusSubject} or swipe 5 sticky notes.`,
        },
        {
          templateId: 'routine_spark_2',
          slot: 'routine',
          title: `Hi, it's LiftOff! Time for your daily 5 minutes`,
          body: `Ready for a fast win, ${firstName}? ${
            dueRevisionCount > 0
              ? `${dueRevisionCount} flashcard${dueRevisionCount === 1 ? ' is' : 's are'} due for recall.`
              : `Open ${focusSubject} and claim today's streak flame.`
          }`,
        },
        {
          templateId: 'routine_spark_3',
          slot: 'routine',
          title: `Psst ${firstName}... ${focusSubject} misses you 😉`,
          body: `One quick session now makes tonight's 8:00 PM tutorial twice as easy to follow.`,
        },
      );
    }

    const chosen = pickNovelTemplate(routinePool, recentTemplateIds, seed);
    return { ...chosen, dedupeKey };
  }

  // =========================================================================
  // SLOT 2: URGENT EVENING STREAK SAVER (20:00–22:45 WAT · Silent if studied today!)
  // =========================================================================
  if (sentToday.length === 1 && maxDaily === 2) {
    // Only send Slot 2 between 8:00 PM and 10:45 PM WAT
    if (nowMinutes < 20 * 60 || nowMinutes > 22 * 60 + 45) {
      return null;
    }
    // Enforce >= 2.5 hours spacing from Slot 1
    const lastSentMs = Date.parse(sentToday[0].createdAt) || 0;
    if (lastSentMs > 0 && nowMs - lastSentMs < MIN_SLOT_SPACING_MS) {
      return null;
    }
    // Duolingo golden rule: stay completely silent if the student already studied today
    if (studiedToday) {
      return null;
    }

    const dedupeKey = `duo-slot2:${user.id}:${clock.dateKey}`;
    const peerBonus = peerSignals.studiedTodayPeerName
      ? ` ${peerSignals.studiedTodayPeerName} already locked in today.`
      : '';

    const saveCandidates: NotificationTemplateCandidate[] =
      stats.streakDays >= 2
        ? [
            {
              templateId: 'save_streak_midnight_1',
              slot: 'save',
              title: `⏳ Your ${stats.streakDays}-day streak expires at midnight, ${firstName}!`,
              body: `Don't lose ${stats.streakDays} days of hard work! 5 quick minutes on ${focusSubject} saves your flame.${peerBonus}`,
            },
            {
              templateId: 'save_streak_midnight_2',
              slot: 'save',
              title: `Final call to save your ${stats.streakDays}-day streak 🔥`,
              body: `Open ${focusSubject} sticky notes or 1 quick drill before midnight.${peerBonus}`,
            },
          ]
        : [
            {
              templateId: 'save_habit_waiting_1',
              slot: 'save',
              title: `Your streak is waiting, ${firstName} 👀`,
              body: `5 minutes before midnight lights today's flame on ${focusSubject}.${peerBonus}`,
            },
            {
              templateId: 'save_habit_waiting_2',
              slot: 'save',
              title: `Last chance today — join tonight's push!`,
              body: `Wrap up with a quick ${focusSubject} review or tonight's 8:00 PM lesson before midnight.${peerBonus}`,
            },
          ];

    const chosen = pickNovelTemplate(saveCandidates, recentTemplateIds, seed);
    return { ...chosen, dedupeKey };
  }

  return null;
}

export function buildDuolingoDailyReminder(
  state: DatabaseState,
  user: StoredUser,
  clock: LagosClock,
): { title: string; body: string; dedupeKey: string; templateId?: string; slot?: 'routine' | 'save' | 'social' } {
  const evaluated = evaluateDuolingoTwoSlotNotification(state, user, clock);
  if (evaluated) return evaluated;
  const firstName = user.fullName.trim().split(/\s+/)[0] || 'Scholar';
  return {
    dedupeKey: `duo-slot1:${user.id}:${clock.dateKey}`,
    templateId: 'routine_fallback',
    slot: 'routine',
    title: `Your study streak is waiting, ${firstName} 🔥`,
    body: `Take 5 quick minutes at your reading desk today to keep your UTME momentum alive.`,
  };
}

// ==========================================
// DAILY 8:00 AM BRAINSTORMING (50 MCQs · 1 HR · MARKED AT 6:00 PM)
// ==========================================

export function buildDailyBrainstormingMcqSession(
  state: DatabaseState,
  clock: LagosClock,
): BrainstormingSession {
  const prevSlot = getPreviousStudySubjectSlot(clock.dayOfWeekIndex);
  const subjectPool = state.mockQuestions.filter(
    (q) => q.subjectId === prevSlot.subjectId && q.verificationStatus !== 'rejected',
  );
  const approvedFirst = [
    ...subjectPool.filter((q) => q.isApproved || q.verificationStatus === 'approved'),
    ...subjectPool.filter((q) => !q.isApproved && q.verificationStatus !== 'approved'),
  ];

  // Deterministic date-seeded shuffle across approved-first pool so 50 MCQs are stable & fair per day
  const dateSeed = deterministicHashInt(`brainstorm:${clock.dateKey}:${prevSlot.subjectId}`);
  const sortedPool = [...approvedFirst].sort((a, b) => {
    const ha = deterministicHashInt(`${dateSeed}:${a.id}`);
    const hb = deterministicHashInt(`${dateSeed}:${b.id}`);
    return ha - hb;
  });

  const picked = sortedPool.slice(0, 50);
  const questions: BrainstormingMcqQuestion[] = picked.map((q) => ({
    id: q.id,
    questionText: q.questionText,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    topic: q.syllabusTopicTitle || q.topic,
  }));

  const opensAt = `${clock.dateKey}T08:00:00+01:00`;
  const closesAt = `${clock.dateKey}T18:00:00+01:00`;

  return {
    id: `brainstorm-mcq-${clock.dateKey}`,
    dateKey: clock.dateKey,
    subjectId: prevSlot.subjectId,
    subjectName: prevSlot.subjectName,
    title: `${prevSlot.subjectName} — 50-Question Morning Brainstorming`,
    prompt: `Tests last night's ${prevSlot.subjectName} tutorial (${prevSlot.nightTaughtLabel}). Start anytime between 8:00 AM and 6:00 PM WAT — you have 60 minutes to complete all ${questions.length} MCQs before answers are marked and posted in General Class at 6:00 PM.`,
    guidancePoints: [
      `Covers ${prevSlot.subjectName} from ${prevSlot.nightTaughtLabel}.`,
      'Click your options immediately when you come online — every tap saves automatically.',
      'Timed 1 hour (60 mins) per student, or until the 6:00 PM WAT cutoff.',
      'Auto-graded at 6:00 PM WAT with full rankings & explanations posted in General Class.',
    ],
    mode: 'mcq_timed',
    durationMinutes: 60,
    opensAt,
    closesAt,
    questions,
    questionCount: questions.length,
    attemptsByUser: {},
    rankings: [],
    gradedAt: null,
    resultsPostedToGroup: false,
    status: 'live',
    responses: [],
    createdAt: clock.isoNow,
  };
}

export function gradeAndPublishBrainstormingSession(
  draft: DatabaseState,
  sessionId: string,
  clock: LagosClock,
  isCatchup = false,
): { gradedCount: number; postedMessage: boolean } {
  const session = (draft.brainstormingSessions ?? []).find((s) => s.id === sessionId);
  if (!session || session.status === 'closed') {
    return { gradedCount: 0, postedMessage: false };
  }

  const questions = session.questions ?? [];
  const attemptsMap = session.attemptsByUser ?? {};
  const rankings: BrainstormingRankingEntry[] = [];
  let gradedCount = 0;

  for (const [uid, attempt] of Object.entries(attemptsMap)) {
    const owner = draft.users.find((u) => u.id === uid);
    let score = 0;
    for (const q of questions) {
      if (attempt.answers?.[q.id] === q.correctIndex) {
        score += 1;
      }
    }
    const startMs = Date.parse(attempt.startedAt);
    const endMs = attempt.submittedAt ? Date.parse(attempt.submittedAt) : Date.now();
    const durationSeconds =
      Number.isFinite(startMs) && Number.isFinite(endMs)
        ? Math.max(1, Math.min(3600, Math.round((endMs - startMs) / 1000)))
        : undefined;

    attempt.score = score;
    attempt.totalQuestions = questions.length;
    if (!attempt.submittedAt) {
      attempt.submittedAt = clock.isoNow;
    }
    if (attempt.durationSeconds === undefined && durationSeconds !== undefined) {
      attempt.durationSeconds = durationSeconds;
    }
    gradedCount += 1;

    const rawName = owner?.fullName || attempt.studentName || 'Candidate';
    const displayName =
      owner?.showOnLeaderboard === false
        ? 'Anonymous Candidate'
        : owner?.communityDisplayMode === 'first_name_only'
          ? `${rawName.split(/\s+/)[0]} (Candidate)`
          : rawName;

    rankings.push({
      userId: uid,
      studentName: displayName,
      score,
      totalQuestions: questions.length,
      percentage: questions.length > 0 ? Math.round((score / questions.length) * 100) : 0,
      durationSeconds: attempt.durationSeconds,
    });
  }

  rankings.sort(
    (a, b) =>
      b.score - a.score ||
      (a.durationSeconds ?? 999999) - (b.durationSeconds ?? 999999) ||
      a.studentName.localeCompare(b.studentName),
  );

  session.rankings = rankings;
  session.status = 'closed';
  session.gradedAt = clock.isoNow;
  session.summaryNote =
    rankings.length > 0
      ? `Marked at 6:00 PM WAT: ${rankings.length} candidate(s) scored. Top score: ${rankings[0].studentName} (${rankings[0].score}/${rankings[0].totalQuestions}).`
      : `Window closed at 6:00 PM WAT (${questions.length} MCQs on ${session.subjectName}). Review the full answer key inside Brainstorming.`;

  let postedMessage = false;
  const generalChannel =
    draft.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? draft.channels[0];
  const msgDedupeKey = `brainstorm-results:${session.dateKey}`;

  if (generalChannel && !draft.messages.some((m) => m.dedupeKey === msgDedupeKey)) {
    const medal = (idx: number) => (idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`);
    const lines =
      rankings.length > 0
        ? rankings.slice(0, 15).map(
            (r, idx) =>
              `${medal(idx)} ${r.studentName} — ${r.score}/${r.totalQuestions} (${r.percentage}%)`,
          )
        : ['No student submissions were recorded before the 6:00 PM close. The full answer key & explanations are now unlocked in the Brainstorming tab!'];

    draft.messages.push({
      id: crypto.randomUUID(),
      channelId: generalChannel.id,
      userId: 'system-brainstorm-results',
      authorName: 'Brainstorming Examiner (6:00 PM)',
      authorRole: 'admin',
      messageType: 'brainstorm_results',
      dedupeKey: msgDedupeKey,
      isPinned: false,
      content: [
        `📊 6:00 PM BRAINSTORMING RESULTS — ${session.subjectName.toUpperCase()} (${session.dateKey})`,
        `${questions.length} MCQs · Marked & Scored${isCatchup ? ' (Catch-up Close)' : ''}`,
        '',
        ...lines,
        ...(rankings.length > 15 ? [`...and ${rankings.length - 15} more candidate(s) ranked in Brainstorming.`] : []),
        '',
        'Open the Brainstorming tab to review all 50 worked solutions and see tonight’s 8:00 PM tutorial!',
      ].join('\n'),
      createdAt: clock.isoNow,
    });
    session.resultsPostedToGroup = true;
    postedMessage = true;
  }

  return { gradedCount, postedMessage };
}

export function sanitizeBrainstormingSessionForUser(
  session: BrainstormingSession,
  userId: string,
  isAdmin: boolean,
): BrainstormingSession {
  const revealAnswers = isAdmin || session.status === 'closed';
  const myAttempt = session.attemptsByUser?.[userId] ?? null;

  return {
    ...session,
    questionCount: session.questions?.length ?? session.questionCount ?? 0,
    questions: (session.questions ?? []).map((q) => ({
      id: q.id,
      questionText: q.questionText,
      options: q.options,
      topic: q.topic,
      ...(revealAnswers
        ? { correctIndex: q.correctIndex, explanation: q.explanation }
        : {}),
    })),
    myAttempt,
    attemptsByUser: isAdmin ? session.attemptsByUser : undefined,
    rankings: revealAnswers || isAdmin ? session.rankings : undefined,
  };
}

