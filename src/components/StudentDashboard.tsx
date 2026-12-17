import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  Bell,
  Bookmark,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CloudOff,
  Layers,
  Lock,
  Megaphone,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  apiRequest,
  ApiError,
  cachedApiRequest,
  getCachedApiData,
  invalidateApiCache,
} from '../lib/api';
import {
  getCachedAnalytics,
  getCachedDashboard,
  getOfflineBundle,
  saveCachedAnalytics,
  saveCachedDashboard,
} from '../lib/offlineDb';
import { SundayReflectionView } from './SundayReflectionView';
import type {
  AdaptivePracticeMode,
  Announcement,
  AppNotification,
  BiblePassage,
  LearningAnalyticsSummary,
  Lesson,
  PracticeLaunchTarget,
  ReadingStats,
  StudentLearningActivityItem,
  StudentMockAttemptSummary,
  StudentQuizAttemptSummary,
  StudyPlanSummary,
  Subject,
  UserProfile,
} from '../types/app';

interface DashboardData {
  isSunday: boolean;
  sundayPassage: BiblePassage | null;
  todayTimetable: {
    dayName: string;
    subjectName: string;
    timeLabel: string;
    description: string;
    isRestDay: boolean;
  };
  jambExamDate: string | null;
  jambExamWindowStart: string | null;
  jambExamWindowEnd: string | null;
  jambExamLabel: string;
  subjects: Subject[];
  recentLessons: Lesson[];
  quizzesCount: number;
  attemptsCount: number;
  averageQuizScore: number | null;
  recentQuizAttempts?: StudentQuizAttemptSummary[];
  recentMockAttempts?: StudentMockAttemptSummary[];
  recentNotifications?: AppNotification[];
  unreadNotificationsCount?: number;
  learningActivities?: StudentLearningActivityItem[];
  totalLessons: number;
  completedLessons: number;
  announcements: Announcement[];
  studyPlan: StudyPlanSummary | null;
  readingStats: ReadingStats | null;
}

interface StudentDashboardProps {
  user: UserProfile;
  onUserUpdated: (user: UserProfile) => void;
  onOpenSubject: (subjectId: string) => void;
  onOpenLesson: (subjectId: string, lessonId: string) => void;
  onStartAdaptiveDrill?: (mode: AdaptivePracticeMode | PracticeLaunchTarget) => void;
  onNavigateTab: (
    tab:
      | 'home'
      | 'planner'
      | 'lessons'
      | 'revision'
      | 'novel'
      | 'tutor'
      | 'tutorials'
      | 'quizzes'
      | 'mock'
      | 'community'
      | 'announcements'
      | 'notifications',
  ) => void;
  onUnreadCountChange?: (count: number) => void;
}

function formatRelativeTime(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return '';
  const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60_000));
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(ms).toLocaleDateString();
}

export function StudentDashboard({
  user,
  onUserUpdated,
  onOpenSubject,
  onOpenLesson,
  onStartAdaptiveDrill,
  onNavigateTab,
  onUnreadCountChange,
}: StudentDashboardProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [analytics, setAnalytics] = useState<LearningAnalyticsSummary | null>(null);
  const [allSubjects, setAllSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);

  const [showChangeModal, setShowChangeModal] = useState(false);
  const [requestedIds, setRequestedIds] = useState<string[]>(user.selectedSubjectIds);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [requestFeedback, setRequestFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const syncDash = getCachedApiData<DashboardData>('/api/student/dashboard', 10 * 60_000);
    const syncCatalog = getCachedApiData<{ subjects: Subject[] }>('/api/subjects/catalog', 15 * 60_000);
    const syncAnalytics = getCachedApiData<{ analytics: LearningAnalyticsSummary }>(
      '/api/learning/analytics',
      10 * 60_000,
    );

    if (syncDash) {
      setData(syncDash);
      if (syncCatalog?.subjects) setAllSubjects(syncCatalog.subjects);
      if (syncAnalytics?.analytics) setAnalytics(syncAnalytics.analytics);
      setLoading(false);
    } else {
      setLoading(true);
      void Promise.all([getCachedDashboard<DashboardData>(), getCachedAnalytics()]).then(
        ([idbDash, idbAnalytics]) => {
          if (!active || !idbDash) return;
          setData((prev) => prev ?? idbDash);
          if (idbAnalytics) setAnalytics((prev) => prev ?? idbAnalytics);
          setLoading(false);
        },
      );
    }

    setError(null);
    setOfflineNotice(null);

    Promise.all([
      cachedApiRequest<DashboardData>('/api/student/dashboard', { ttlMs: 30_000 }),
      cachedApiRequest<{ subjects: Subject[] }>('/api/subjects/catalog', { ttlMs: 120_000 }),
      cachedApiRequest<{ analytics: LearningAnalyticsSummary }>('/api/learning/analytics', {
        ttlMs: 60_000,
      }).catch(() => null),
    ])
      .then(([res, catalog, analyticsRes]) => {
        if (!active) return;
        setData(res);
        setAllSubjects(catalog.subjects);
        if (typeof res.unreadNotificationsCount === 'number' && onUnreadCountChange) {
          onUnreadCountChange(res.unreadNotificationsCount);
        }
        void saveCachedDashboard(res);
        if (analyticsRes?.analytics) {
          setAnalytics(analyticsRes.analytics);
          void saveCachedAnalytics(analyticsRes.analytics);
        }
      })
      .catch(async () => {
        if (!active) return;
        if (syncDash) {
          setOfflineNotice('Offline mode: displaying your last synced dashboard.');
          return;
        }
        const [cachedDash, cachedAnalytics, cachedBundle] = await Promise.all([
          getCachedDashboard<DashboardData>(),
          getCachedAnalytics(),
          getOfflineBundle(),
        ]);
        if (!active) return;
        if (cachedDash) {
          setData(cachedDash);
          if (cachedAnalytics) setAnalytics(cachedAnalytics);
          setOfflineNotice('Offline mode: displaying your last synced dashboard and analytics.');
          return;
        }
        if (cachedBundle) {
          const completedLessonsCount = cachedBundle.lessons.filter((l) => l.completed).length;
          setData({
            isSunday: false,
            sundayPassage: null,
            todayTimetable: {
              dayName: 'Study Day',
              subjectName: cachedBundle.subjects[0]?.name ?? 'JAMB Subjects',
              timeLabel: '8:00 PM WAT',
              description: 'Offline study pack active — open Lessons, Novel Guide, or CBT Drills.',
              isRestDay: false,
            },
            jambExamDate: cachedBundle.studyPlan?.jambExamDate ?? null,
            jambExamWindowStart: cachedBundle.studyPlan?.jambExamWindowStart ?? null,
            jambExamWindowEnd: cachedBundle.studyPlan?.jambExamWindowEnd ?? null,
            jambExamLabel: cachedBundle.studyPlan?.jambExamLabel ?? '2027 JAMB UTME',
            subjects: cachedBundle.subjects,
            recentLessons: cachedBundle.lessons.slice(0, 6),
            quizzesCount: cachedBundle.quizzes.length,
            attemptsCount: 0,
            averageQuizScore: null,
            recentQuizAttempts: [],
            recentMockAttempts: [],
            recentNotifications: [],
            unreadNotificationsCount: 0,
            learningActivities: [],
            totalLessons: cachedBundle.lessons.length,
            completedLessons: completedLessonsCount,
            announcements: [],
            studyPlan: cachedBundle.studyPlan,
            readingStats: null,
          });
          if (cachedAnalytics) setAnalytics(cachedAnalytics);
          setOfflineNotice('Offline mode: displaying data from your downloaded study pack.');
          return;
        }
        setError('Unable to load your dashboard right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user.selectedSubjectIds.join(',')]);

  async function handleMarkNotificationRead(id: string) {
    try {
      await apiRequest(`/api/notifications/${id}/read`, { method: 'POST' });
      invalidateApiCache('/api/student/dashboard');
      invalidateApiCache('/api/notifications');
      if (!data) return;
      const wasUnread = (data.recentNotifications ?? []).some((n) => n.id === id && !n.isRead);
      const nextList = (data.recentNotifications ?? []).map((n) =>
        n.id === id ? { ...n, isRead: true } : n,
      );
      const currentUnread =
        data.unreadNotificationsCount ?? nextList.filter((n) => !n.isRead).length;
      const nextUnread = wasUnread ? Math.max(0, currentUnread - 1) : currentUnread;
      setData({
        ...data,
        recentNotifications: nextList,
        unreadNotificationsCount: nextUnread,
      });
      if (onUnreadCountChange) {
        onUnreadCountChange(nextUnread);
      }
    } catch {
      // Ignore transient error
    }
  }

  async function handleSubmitSubjectCorrection(e: React.FormEvent) {
    e.preventDefault();
    if (requestedIds.length !== 4) {
      setError('Select exactly 4 subjects for your correction request.');
      return;
    }
    setSubmittingRequest(true);
    setError(null);
    try {
      const res = await apiRequest<{ user: UserProfile }>('/api/student/subject-change-request', {
        method: 'POST',
        body: { subjectIds: requestedIds },
      });
      onUserUpdated(res.user);
      setShowChangeModal(false);
      setRequestFeedback(
        'Subject correction request sent to the administrator. Your current 4 subjects remain active until approved.',
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to submit correction request.');
    } finally {
      setSubmittingRequest(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl" />
          <div className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl" />
          <div className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl" />
          <div className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-2xl p-6 text-sm text-red-700 dark:text-red-300">
        {error}
      </div>
    );
  }

  if (!data) return null;

  if (data.isSunday && user.role === 'student') {
    return (
      <div className="space-y-6">
        <SundayReflectionView
          initialPassage={data.sundayPassage}
          onOpenGeneralClass={() => onNavigateTab('community')}
        />
      </div>
    );
  }

  const progressPct =
    data.totalLessons > 0 ? Math.round((data.completedLessons / data.totalLessons) * 100) : 0;
  const readingMinutesToday = data.readingStats
    ? Math.floor(data.readingStats.todaySeconds / 60)
    : 0;
  const dailyTargetMinutes = data.readingStats?.dailyTargetMinutes ?? 180;
  const readingGoalPct = Math.min(
    100,
    Math.round((readingMinutesToday / Math.max(1, dailyTargetMinutes)) * 100),
  );
  const todayTopics = data.studyPlan?.schedule[0]?.topics ?? [];
  const recentQuizzes = data.recentQuizAttempts ?? [];
  const recentMocks = data.recentMockAttempts ?? [];
  const recentNotifications = data.recentNotifications ?? [];
  const unreadCount = data.unreadNotificationsCount ?? recentNotifications.filter((n) => !n.isRead).length;
  const learningActivities = data.learningActivities ?? [];

  const subjectMasteryMap = new Map(
    (analytics?.subjectMastery ?? []).map((sm) => [sm.subjectId, sm]),
  );

  return (
    <div className="space-y-6 sm:space-y-7">
      {offlineNotice && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{offlineNotice}</span>
        </div>
      )}

      {requestFeedback && (
        <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100 rounded-xl px-4 py-3 text-sm">
          {requestFeedback}
        </div>
      )}

      {/* Welcome & Prominent JAMB Countdown Banner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Personal JAMB Workspace · LiftOff Academy
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Welcome back, {user.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Track your 4-subject UTME progress, daily study hours, recent CBT and mock scores, and
            live study notifications in one workspace.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onNavigateTab('planner')}
              className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Start Reading Timer
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('quizzes')}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Take CBT Drill
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('revision')}
              className="min-h-[42px] px-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Sticky Notes
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('tutor')}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Ask AI Tutor
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 dark:bg-slate-950 dark:border dark:border-slate-800 text-white rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-emerald-300">
            <span className="flex items-center gap-1.5 font-semibold">
              <CalendarClock className="w-4 h-4 shrink-0" />
              <span>{data.jambExamLabel}</span>
            </span>
            {data.jambExamDate && (
              <span className="font-mono text-slate-300 tabular-nums">Target: {data.jambExamDate}</span>
            )}
          </div>

          {data.studyPlan && data.studyPlan.daysUntilExam !== null ? (
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">
                  {data.studyPlan.daysUntilExam}
                </div>
                <div className="text-[11px] text-slate-300">Days to Target</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-emerald-300">
                  {data.studyPlan.remainingStudyDays}
                </div>
                <div className="text-[11px] text-slate-300">Study Days Left</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">
                  {data.studyPlan.dailyTopicTarget}/day
                </div>
                <div className="text-[11px] text-slate-300">Syllabus Pace</div>
              </div>
            </div>
          ) : (
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Official JAMB examination date has not been set by your administrator yet. A 60-day
              preparation pace is active in your study planner.
            </div>
          )}

          {data.jambExamWindowStart && data.jambExamWindowEnd && (
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 leading-relaxed">
              UTME Window: <span className="font-mono text-white">{data.jambExamWindowStart}</span> to{' '}
              <span className="font-mono text-white">{data.jambExamWindowEnd}</span> (Africa/Lagos)
            </div>
          )}
        </div>
      </section>

      {/* Top 4 Personalised KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Overall Progress</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {progressPct}%
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {data.completedLessons}/{data.totalLessons} lessons ·{' '}
            {data.studyPlan
              ? `${data.studyPlan.completedReferenceTopicsCount}/${data.studyPlan.referenceTopicsCount} topics`
              : 'Syllabus active'}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Study Time Logged</div>
          <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {data.readingStats ? `${data.readingStats.totalHours}h` : '0h'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {readingMinutesToday}/{dailyTargetMinutes}m today ·{' '}
            {data.readingStats?.streakDays ?? 0}d streak
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Test Scores</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {data.averageQuizScore !== null ? `${data.averageQuizScore}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {data.attemptsCount} CBT ·{' '}
            {recentMocks[0] ? `Mock ${recentMocks[0].scoreOver400}/400` : 'No mock yet'}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('notifications')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-4 sm:p-5 space-y-1 transition-colors"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Notifications</span>
            <Bell className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
            {unreadCount} unread
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {recentNotifications.length} recent alert{recentNotifications.length === 1 ? '' : 's'}
          </div>
        </button>
      </div>

      {/* Selected 4 Registered JAMB Subjects */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Your Selected 4 JAMB Subjects
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                Locked to your preparation plan & weekly mock exam
                {user.pendingSubjectChangeRequest ? ' · Correction request pending admin approval' : ''}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setRequestedIds(user.selectedSubjectIds);
                setShowChangeModal(true);
              }}
              className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 underline"
            >
              Request Subject Correction
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('lessons')}
              className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
            >
              All Lessons
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.subjects.map((subj) => {
            const total = subj.lessonCount ?? 0;
            const done = subj.completedCount ?? 0;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const mastery = subjectMasteryMap.get(subj.id);
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {subj.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{subj.description}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>
                      {done}/{total} lessons
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    Drill accuracy:{' '}
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {mastery?.accuracy !== null && mastery?.accuracy !== undefined
                        ? `${mastery.accuracy}%`
                        : 'Not tested'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Study Time Accountability + Today's Timetable */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {data.readingStats && (
          <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Study Time & Daily Reading Target
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('planner')}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
              >
                Open Reading Timer →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm tabular-nums">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Today</div>
                <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {readingMinutesToday} / {dailyTargetMinutes}m
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Total Hours</div>
                <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {data.readingStats.totalHours}h
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Study Streak</div>
                <div className="font-display text-lg font-bold text-emerald-700 dark:text-emerald-400">
                  {data.readingStats.streakDays} days
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Consistency</div>
                <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {data.readingStats.consistencyPercentage}%
                </div>
              </div>
            </div>

            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${readingGoalPct}%` }}
              />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">{data.readingStats.encouragement}</p>
          </section>
        )}

        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Clock className="w-4 h-4" />
              <span>Today’s Schedule · {data.todayTimetable.dayName}</span>
            </div>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {data.todayTimetable.subjectName} · {data.todayTimetable.timeLabel}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{data.todayTimetable.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('tutorials')}
              className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Open 8 PM Class
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('mock')}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Saturday Mock
            </button>
          </div>
        </section>
      </div>

      {/* Test Scores + Notifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Test Scores (CBT + Mock Exams) */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Recent Test Scores
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  CBT practice drills and weekly Saturday UTME mock results
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('quizzes')}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
            >
              Open CBT Center →
            </button>
          </div>

          {recentQuizzes.length === 0 && recentMocks.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 p-4 space-y-2">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No CBT or Mock test scores yet.</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Complete your first timed CBT practice drill or Saturday mock exam to record your
                baseline score and unlock topic mastery tracking.
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('quizzes')}
                className="min-h-[38px] px-3.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold"
              >
                Start First CBT Drill
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {recentMocks.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Weekly Mock Exams (/400)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {recentMocks.slice(0, 4).map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/60 p-3 flex items-center justify-between gap-3 tabular-nums"
                      >
                        <div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Mock · {m.weekKey}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {m.rawCorrect}/{m.totalQuestions} correct ·{' '}
                            {new Date(m.submittedAt).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                          {m.scoreOver400}/400
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {recentQuizzes.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    CBT Practice Drills
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {recentQuizzes.map((qa) => (
                      <div
                        key={qa.id}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm tabular-nums"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 dark:text-slate-100 truncate">{qa.quizTitle}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {qa.subjectName} · {qa.score}/{qa.totalQuestions} correct ·{' '}
                            {formatRelativeTime(qa.completedAt)}
                          </div>
                        </div>
                        <div
                          className={`font-mono text-sm font-bold shrink-0 ${
                            qa.percentage >= 75
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : qa.percentage >= 50
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {qa.percentage}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Inline Personalised Notifications Panel */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Notifications
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('notifications')}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
            >
              Manage All →
            </button>
          </div>

          {recentNotifications.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No notifications yet. Reading reminders, tutorial alerts, and mock announcements will
              appear here.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentNotifications.map((n) => (
                <div key={n.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {n.title}
                        {!n.isRead && (
                          <span className="ml-2 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">· Unread</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">{n.body}</p>
                      <div className="text-[11px] text-slate-400 mt-1">
                        {formatRelativeTime(n.createdAt)}
                      </div>
                    </div>
                    {!n.isRead && (
                      <button
                        type="button"
                        onClick={() => handleMarkNotificationRead(n.id)}
                        aria-label="Mark notification read"
                        className="min-h-[34px] min-w-[34px] rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0"
                        title="Mark read"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Performance & Mastery Analytics */}
      {analytics && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Topic Mastery & Adaptive Readiness
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Subject accuracy, spaced repetition retention, and weak syllabus topics
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {analytics.dueSpacedRepetitionCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onStartAdaptiveDrill
                      ? onStartAdaptiveDrill('spaced_repetition')
                      : onNavigateTab('quizzes')
                  }
                  className="min-h-[38px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/60 whitespace-nowrap"
                >
                  Review {analytics.dueSpacedRepetitionCount} Due Card
                  {analytics.dueSpacedRepetitionCount === 1 ? '' : 's'}
                </button>
              )}
              {analytics.unmasteredMistakesCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onStartAdaptiveDrill
                      ? onStartAdaptiveDrill('mistakes')
                      : onNavigateTab('quizzes')
                  }
                  className="min-h-[38px] px-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-900 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-900/60 whitespace-nowrap"
                >
                  Fix {analytics.unmasteredMistakesCount} Mistake
                  {analytics.unmasteredMistakesCount === 1 ? '' : 's'}
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onStartAdaptiveDrill
                    ? onStartAdaptiveDrill('weak_areas')
                    : onNavigateTab('quizzes')
                }
                className="min-h-[38px] px-3 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500 flex items-center gap-1.5 whitespace-nowrap"
              >
                <Target className="w-3.5 h-3.5 text-emerald-400 dark:text-white" />
                <span>Practice Weak Areas</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Registered Subject Mastery
              </div>
              <div className="space-y-3">
                {analytics.subjectMastery.map((sm) => {
                  const pct = sm.accuracy ?? 0;
                  const sylPct =
                    sm.syllabusTotal > 0
                      ? Math.round((sm.syllabusCompleted / sm.syllabusTotal) * 100)
                      : 0;
                  return (
                    <div
                      key={sm.subjectId}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 p-3 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-slate-900 dark:text-slate-100">{sm.subjectName}</span>
                        <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                          Accuracy:{' '}
                          <strong className="text-slate-900 dark:text-slate-100">
                            {sm.accuracy !== null ? `${sm.accuracy}%` : 'No drills yet'}
                          </strong>{' '}
                          ({sm.questionsAttempted} Qs) · Syllabus {sm.syllabusCompleted}/
                          {sm.syllabusTotal} ({sylPct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            pct >= 75
                              ? 'bg-emerald-600'
                              : pct >= 50
                                ? 'bg-amber-500'
                                : pct > 0
                                  ? 'bg-rose-500'
                                  : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <span>Weak & Strong Topics</span>
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 tabular-nums">
                    <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                    {analytics.bookmarkedCount} saved
                  </span>
                </div>
                {analytics.weakTopics.length === 0 && analytics.strongTopics.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Complete adaptive CBT drills to pinpoint your strongest and weakest IBASS
                    syllabus topics automatically.
                  </p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {analytics.weakTopics.slice(0, 3).map((wt) => (
                      <div
                        key={wt.topicId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-2.5 py-1.5"
                      >
                        <span className="truncate font-medium text-rose-950 dark:text-rose-200">
                          Needs Work: {wt.subjectName} — {wt.topicTitle}
                        </span>
                        <span className="font-mono font-bold text-rose-800 dark:text-rose-300 shrink-0 tabular-nums">
                          {wt.accuracy}%
                        </span>
                      </div>
                    ))}
                    {analytics.strongTopics.slice(0, 2).map((st) => (
                      <div
                        key={st.topicId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1.5"
                      >
                        <span className="truncate font-medium text-emerald-950 dark:text-emerald-200">
                          Strong: {st.subjectName} — {st.topicTitle}
                        </span>
                        <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300 shrink-0 tabular-nums">
                          {st.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {analytics.readinessEstimate && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      UTME Readiness Estimate
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wide ${
                        analytics.readinessEstimate.confidence === 'high'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : analytics.readinessEstimate.confidence === 'medium'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {analytics.readinessEstimate.confidence} confidence
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                      {analytics.readinessEstimate.minScore} – {analytics.readinessEstimate.maxScore}
                      <span className="text-xs font-normal text-slate-500 dark:text-slate-400"> / 400</span>
                    </div>
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      Midpoint: {analytics.readinessEstimate.projectedMidpoint}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {analytics.readinessEstimate.confidenceReason}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-1.5">
                    {analytics.readinessEstimate.disclaimer}
                  </p>
                </div>
              )}

              {analytics.weaknessBreakdown && analytics.weaknessBreakdown.length > 0 && (
                <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/30 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-950 dark:text-rose-200">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      Mistake Pattern Diagnosis
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onStartAdaptiveDrill
                          ? onStartAdaptiveDrill('mistakes')
                          : onNavigateTab('quizzes')
                      }
                      className="text-[11px] font-bold text-rose-800 dark:text-rose-300 hover:underline"
                    >
                      Drill Mistakes →
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {analytics.weaknessBreakdown.slice(0, 3).map((wb) => (
                      <div
                        key={wb.category}
                        className="rounded-lg bg-white dark:bg-slate-900 border border-rose-100 dark:border-rose-900/50 px-2.5 py-2 text-xs space-y-0.5"
                      >
                        <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-slate-100">
                          <span>{wb.label}</span>
                          <span className="font-mono text-rose-700 dark:text-rose-400 tabular-nums">
                            {wb.count} active
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400">{wb.guidance}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analytics.urgentRecommendations[0] && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  <strong>Next Best Step:</strong> {analytics.urgentRecommendations[0]}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Learning Activities: Today's Plan + Recent Activities + Lessons & Community */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Study Planner Topics */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Today’s Learning Tasks
                </h2>
                {todayTopics.length > 0 && (
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {todayTopics.filter((t) => t.completed).length}/{todayTopics.length} completed
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('planner')}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
              >
                Full Planner →
              </button>
            </div>

            {todayTopics.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                All registered syllabus topics are completed! Use CBT drills and the AI Tutor for
                revision.
              </p>
            ) : (
              <div className="space-y-2.5">
                {todayTopics.map((topic) => (
                  <div
                    key={topic.topicId}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <span className="text-emerald-700 dark:text-emerald-400">{topic.subjectName}</span> ·{' '}
                        {topic.recommendedMinutes} min
                        {topic.completed && (
                          <span className="text-emerald-700 dark:text-emerald-400"> · Completed</span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{topic.title}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {topic.lessonId && (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(topic.subjectId, topic.lessonId!)}
                          className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap"
                        >
                          Open Lesson
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onStartAdaptiveDrill
                            ? onStartAdaptiveDrill({
                                mode: 'topic',
                                subjectId: topic.subjectId,
                                syllabusTopicId: topic.topicId,
                                topicTitle: topic.title,
                              })
                            : onNavigateTab('quizzes')
                        }
                        className="min-h-[38px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-xs font-semibold text-white whitespace-nowrap"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent Learning Activities Timeline */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Recent Learning Activities
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {learningActivities.length} recent
              </span>
            </div>

            {learningActivities.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Your reading timer logs, completed lessons, CBT drills, and AI tutor sessions will
                appear here as you study.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {learningActivities.map((act) => (
                  <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{act.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{act.subtitle}</div>
                    </div>
                    <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                      {formatRelativeTime(act.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent Lessons */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Recommended Lessons</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('lessons')}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                View Library
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.recentLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson.subjectId, lesson.id)}
                  className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/60 rounded-xl px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {lesson.topic} · {lesson.durationMinutes} min read
                    </div>
                    <div className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100 truncate">
                      {lesson.title}
                    </div>
                  </div>
                  {lesson.completed ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Done</span>
                    </span>
                  ) : (
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* CBT Spotlight, Novel Spotlight & Community Updates */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="h-36 w-full bg-slate-100 dark:bg-slate-800 relative">
              <img
                src="/src/assets/images/liftoff_cbt_banner_1796839625534.jpg"
                alt="JAMB CBT practice notebook, calculator, and exam tablet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <ClipboardCheck className="w-4 h-4" />
                <span>Timed Exam Simulation</span>
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Adaptive Drills & CBT Practice
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Drill weak syllabus topics, retest your Mistake Notebook, or review spaced
                repetition cards.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigateTab('quizzes')}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Adaptive CBT
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('tutor')}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Ask AI Tutor
                </button>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-emerald-950 to-teal-900 text-white rounded-2xl p-5 space-y-3 dark:border dark:border-emerald-900/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <Layers className="w-4 h-4" />
              <span>2027 Prescribed Use of English Novel</span>
            </div>
            <h2 className="font-display text-lg font-bold">
              Wounds to Wings · Adekoya S. Ebunoluwa
            </h2>
            <p className="text-xs text-emerald-100 leading-relaxed">
              10 of the 60 UTME Use of English questions test this text. Read chapters offline, take
              personal notes, listen with read-aloud, and drill novel questions.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('novel')}
              className="w-full min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Novel Reader & Study Guide</span>
            </button>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  UTME News &amp; Updates
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateTab('announcements')}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                >
                  All Updates →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('community')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 flex items-center gap-1"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Class</span>
                </button>
              </div>
            </div>

            {data.announcements.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">No new announcements right now.</p>
            ) : (
              <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
                {data.announcements.slice(0, 3).map((ann) => (
                  <div key={ann.id} className="pt-3 first:pt-0 space-y-1">
                    <div className="font-medium text-sm text-slate-900 dark:text-slate-100">
                      {ann.isPinned ? '📌 ' : ''}
                      {ann.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {ann.body}
                    </p>
                    <div className="text-xs text-slate-400">
                      {ann.sourceLabel || ann.authorName} · {new Date(ann.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Subject Correction Request Modal */}
      {showChangeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitSubjectCorrection}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Request JAMB Subject Correction
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Use of English is compulsory. Choose 3 additional official UTME subjects (
                {requestedIds.length}/4 selected).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allSubjects
                .filter((s) => s.isEligibleUtme !== false)
                .map((s) => {
                  const isCompulsory = s.id === 'subj-english' || s.isCoreCompulsory;
                  const selected = isCompulsory || requestedIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (isCompulsory) return;
                        setRequestedIds((prev) => {
                          const withEnglish = prev.includes('subj-english')
                            ? prev
                            : ['subj-english', ...prev.slice(0, 3)];
                          return withEnglish.includes(s.id)
                            ? withEnglish.filter((id) => id !== s.id)
                            : withEnglish.length < 4
                              ? [...withEnglish, s.id]
                              : withEnglish;
                        });
                      }}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 font-semibold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{s.name}</span>
                      {isCompulsory && <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowChangeModal(false)}
                className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingRequest || requestedIds.length !== 4}
                className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
              >
                {submittingRequest ? 'Sending...' : 'Send Request to Admin'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
