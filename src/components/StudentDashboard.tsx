import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  Lock,
  Megaphone,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import { SundayReflectionView } from './SundayReflectionView';
import type {
  AdaptivePracticeMode,
  Announcement,
  BiblePassage,
  LearningAnalyticsSummary,
  Lesson,
  ReadingStats,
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
  onStartAdaptiveDrill?: (mode: AdaptivePracticeMode) => void;
  onNavigateTab: (
    tab:
      | 'home'
      | 'planner'
      | 'lessons'
      | 'novel'
      | 'tutor'
      | 'tutorials'
      | 'quizzes'
      | 'mock'
      | 'community'
      | 'notifications',
  ) => void;
}

export function StudentDashboard({
  user,
  onUserUpdated,
  onOpenSubject,
  onOpenLesson,
  onStartAdaptiveDrill,
  onNavigateTab,
}: StudentDashboardProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [analytics, setAnalytics] = useState<LearningAnalyticsSummary | null>(null);
  const [allSubjects, setAllSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showChangeModal, setShowChangeModal] = useState(false);
  const [requestedIds, setRequestedIds] = useState<string[]>(user.selectedSubjectIds);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [requestFeedback, setRequestFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      apiRequest<DashboardData>('/api/student/dashboard'),
      apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog'),
      apiRequest<{ analytics: LearningAnalyticsSummary }>('/api/learning/analytics').catch(() => null),
    ])
      .then(([res, catalog, analyticsRes]) => {
        if (!active) return;
        setData(res);
        setAllSubjects(catalog.subjects);
        if (analyticsRes?.analytics) {
          setAnalytics(analyticsRes.analytics);
        }
      })
      .catch(() => {
        if (active) setError('Unable to load your dashboard right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user.selectedSubjectIds.join(',')]);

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
        <div className="h-32 bg-white border border-slate-200 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-28 bg-white border border-slate-200 rounded-2xl" />
          <div className="h-28 bg-white border border-slate-200 rounded-2xl" />
          <div className="h-28 bg-white border border-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="bg-white border border-red-200 rounded-2xl p-6 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!data) return null;

  // Sunday Rule: No academic lessons, timers, quizzes, assignments, or mock exams on Sundays
  if (data.isSunday && user.role === 'student') {
    return (
      <div className="space-y-6">
        <SundayReflectionView initialPassage={data.sundayPassage} />
      </div>
    );
  }

  const progressPct =
    data.totalLessons > 0 ? Math.round((data.completedLessons / data.totalLessons) * 100) : 0;
  const readingMinutesToday = data.readingStats
    ? Math.floor(data.readingStats.todaySeconds / 60)
    : 0;
  const readingGoalPct = Math.min(100, Math.round((readingMinutesToday / 180) * 100));
  const todayTopics = data.studyPlan?.schedule[0]?.topics ?? [];

  return (
    <div className="space-y-7">
      {requestFeedback && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3 text-sm">
          {requestFeedback}
        </div>
      )}

      {/* Welcome & Prominent JAMB Countdown Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-xs font-medium text-emerald-700">
            Personal JAMB Workspace · LiftOff Academy
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Stay steady with your 4-subject UTME plan, complete your 3-hour daily reading goal,
            and join the 8:00 PM cooperative tutorial.
          </p>
        </div>

        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 space-y-3">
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
              <span className="font-mono text-white">{data.jambExamWindowEnd}</span> (Africa/Lagos) ·
              General JAMB period; your personal exam slip date falls within this window.
            </div>
          )}
        </div>
      </section>

      {/* Daily Reading Accountability + Today's Timetable Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {data.readingStats && (
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 text-emerald-600" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Daily 3-Hour Reading Accountability
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('planner')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Open Reading Timer →
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-sm tabular-nums">
              <div>
                <div className="text-xs text-slate-500">Read Today</div>
                <div className="font-display text-xl font-bold text-slate-900">
                  {readingMinutesToday} / 180 min
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Study Streak</div>
                <div className="font-display text-xl font-bold text-emerald-700">
                  {data.readingStats.streakDays} days
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Consistency</div>
                <div className="font-display text-xl font-bold text-slate-900">
                  {data.readingStats.consistencyPercentage}%
                </div>
              </div>
            </div>

            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${readingGoalPct}%` }}
              />
            </div>

            <p className="text-xs text-slate-600">{data.readingStats.encouragement}</p>
          </section>
        )}

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <Clock className="w-4 h-4" />
              <span>Today’s General Timetable ({data.todayTimetable.dayName})</span>
            </div>
            <div className="font-display text-lg font-bold text-slate-900">
              {data.todayTimetable.subjectName} · {data.todayTimetable.timeLabel}
            </div>
            <p className="text-xs sm:text-sm text-slate-600">{data.todayTimetable.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('tutorials')}
              className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              Open 8 PM Tutorial
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('mock')}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold"
            >
              Saturday Mock
            </button>
          </div>
        </section>
      </div>

      {/* Quick Progress Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">Lesson Progress</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
            {progressPct}%
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {data.completedLessons}/{data.totalLessons} lessons done
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">Official 2027 Verified Syllabus</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
            {data.studyPlan ? `${data.studyPlan.officialCompletionPercentage}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {data.studyPlan
              ? data.studyPlan.officialVerifiedTopicsCount > 0
                ? `${data.studyPlan.completedVerifiedTopicsCount}/${data.studyPlan.officialVerifiedTopicsCount} verified · ${data.studyPlan.completedReferenceTopicsCount}/${data.studyPlan.referenceTopicsCount} IBASS ref`
                : `0 verified 2027 · ${data.studyPlan.completedReferenceTopicsCount}/${data.studyPlan.referenceTopicsCount} IBASS ref`
              : 'Personalised syllabus topics'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="text-xs text-slate-500">CBT Practice Average</div>
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
            {data.averageQuizScore !== null ? `${data.averageQuizScore}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            {data.attemptsCount} {data.attemptsCount === 1 ? 'attempt' : 'attempts'} ·{' '}
            {data.quizzesCount} drills
          </div>
        </div>
      </div>

      {/* Student's Locked Four Registered JAMB Subjects */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Your Registered 4 JAMB Subjects
            </h2>
            <p className="text-sm text-slate-600 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>
                Locked to your preparation plan & weekly mock group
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
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline"
            >
              Request Subject Correction
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('lessons')}
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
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
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {subj.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {subj.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span>
                      {done} of {total} lessons
                    </span>
                    <span className="font-semibold text-slate-700">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Performance & Mastery Analytics + 2027 Prescribed Novel Spotlight */}
      {analytics && (
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Performance & Mastery Analytics
                </h2>
                <p className="text-xs text-slate-500">
                  Spaced repetition retention, weak syllabus topics, and weekly mock trend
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
                  className="min-h-[38px] px-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 hover:bg-amber-100"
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
                  className="min-h-[38px] px-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900 hover:bg-rose-100"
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
                className="min-h-[38px] px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5"
              >
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Practice Weak Areas</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Subject Accuracy Bars */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-semibold text-slate-700">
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
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-slate-900">{sm.subjectName}</span>
                        <span className="text-slate-600 tabular-nums">
                          Accuracy:{' '}
                          <strong className="text-slate-900">
                            {sm.accuracy !== null ? `${sm.accuracy}%` : 'No drills yet'}
                          </strong>{' '}
                          ({sm.questionsAttempted} Qs) · Syllabus {sm.syllabusCompleted}/
                          {sm.syllabusTotal} ({sylPct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            pct >= 75
                              ? 'bg-emerald-600'
                              : pct >= 50
                                ? 'bg-amber-500'
                                : pct > 0
                                  ? 'bg-rose-500'
                                  : 'bg-slate-300'
                          }`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weak / Strong Topics + Mock Trend + Bookmarks */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>Weak & Strong Topics</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                    {analytics.bookmarkedCount} saved
                  </span>
                </div>
                {analytics.weakTopics.length === 0 && analytics.strongTopics.length === 0 ? (
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Complete adaptive CBT drills to pinpoint your strongest and weakest IBASS syllabus topics automatically.
                  </p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {analytics.weakTopics.slice(0, 3).map((wt) => (
                      <div
                        key={wt.topicId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-rose-50 border border-rose-200 px-2.5 py-1.5"
                      >
                        <span className="truncate font-medium text-rose-950">
                          Needs Work: {wt.subjectName} — {wt.topicTitle}
                        </span>
                        <span className="font-mono font-bold text-rose-800 shrink-0 tabular-nums">
                          {wt.accuracy}%
                        </span>
                      </div>
                    ))}
                    {analytics.strongTopics.slice(0, 2).map((st) => (
                      <div
                        key={st.topicId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5"
                      >
                        <span className="truncate font-medium text-emerald-950">
                          Strong: {st.subjectName} — {st.topicTitle}
                        </span>
                        <span className="font-mono font-bold text-emerald-800 shrink-0 tabular-nums">
                          {st.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {analytics.mockHistory.length > 0 && (
                <div className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                  <div className="text-xs font-semibold text-slate-800">
                    Weekly UTME Mock Trajectory (/400)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analytics.mockHistory.slice(-5).map((mh) => (
                      <div
                        key={mh.weekKey}
                        className="rounded-lg bg-slate-900 text-white px-2.5 py-1.5 text-xs tabular-nums"
                      >
                        <div className="text-[10px] text-slate-300">{mh.weekKey}</div>
                        <div className="font-mono font-bold text-emerald-300">
                          {mh.scoreOver400} / 400
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analytics.urgentRecommendations[0] && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950 leading-relaxed">
                  <strong>Next Best Step:</strong> {analytics.urgentRecommendations[0]}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Today's Syllabus Focus + Recent Lessons + CBT & Novel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Study Planner Topics */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Today’s Syllabus Study Plan
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('planner')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Full Planner →
              </button>
            </div>
            {todayTopics.length === 0 ? (
              <p className="text-sm text-slate-600">
                All registered syllabus topics are completed! Use CBT drills and the AI Tutor for
                revision.
              </p>
            ) : (
              <div className="space-y-2.5">
                {todayTopics.map((topic) => (
                  <div
                    key={topic.topicId}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-emerald-700 font-semibold">
                        {topic.subjectName} · {topic.recommendedMinutes} min
                      </div>
                      <div className="text-sm font-bold text-slate-900 truncate">{topic.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('planner')}
                      className="min-h-[38px] px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 shrink-0"
                    >
                      Study
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent Lessons (Preserved) */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <h2 className="font-display text-lg font-bold text-slate-900">Recent Lessons</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('lessons')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                View Library
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {data.recentLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson.subjectId, lesson.id)}
                  className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 rounded-xl px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs text-slate-500">
                      {lesson.topic} · {lesson.durationMinutes} min read
                    </div>
                    <div className="font-medium text-sm sm:text-base text-slate-900 truncate">
                      {lesson.title}
                    </div>
                  </div>
                  {lesson.completed ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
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

        {/* CBT Practice Spotlight & Community Updates (Preserved) */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="h-36 w-full bg-slate-100 relative">
              <img
                src="/src/assets/images/liftoff_cbt_banner_1796839625534.jpg"
                alt="JAMB CBT practice notebook, calculator, and exam tablet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                <ClipboardCheck className="w-4 h-4" />
                <span>Timed Exam Simulation</span>
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Adaptive Drills & CBT Practice
              </h2>
              <p className="text-sm text-slate-600">
                Drill weak syllabus topics, retest your Mistake Notebook, or review spaced repetition cards.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigateTab('quizzes')}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Adaptive CBT
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('tutor')}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Ask AI Tutor
                </button>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-emerald-950 to-teal-900 text-white rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <Layers className="w-4 h-4" />
              <span>2027 Prescribed Use of English Novel</span>
            </div>
            <h2 className="font-display text-lg font-bold">
              Wounds to Wings · Adekoya S. Ebunoluwa
            </h2>
            <p className="text-xs text-emerald-100 leading-relaxed">
              10 of the 60 UTME Use of English questions test this text. Read chapters offline, take personal notes, listen with read-aloud, and drill novel questions.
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

          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-emerald-600" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Community Updates
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('community')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Open Chat</span>
              </button>
            </div>

            {data.announcements.length === 0 ? (
              <p className="text-sm text-slate-500">No new announcements right now.</p>
            ) : (
              <div className="space-y-3 divide-y divide-slate-100">
                {data.announcements.map((ann) => (
                  <div key={ann.id} className="pt-3 first:pt-0 space-y-1">
                    <div className="font-medium text-sm text-slate-900">{ann.title}</div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ann.body}</p>
                    <div className="text-xs text-slate-400">
                      {ann.authorName} · {new Date(ann.createdAt).toLocaleDateString()}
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
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitSubjectCorrection}
            className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Request JAMB Subject Correction
              </h3>
              <p className="text-xs text-slate-600">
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
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{s.name}</span>
                      {isCompulsory && <Lock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />}
                    </button>
                  );
                })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowChangeModal(false)}
                className="min-h-[42px] px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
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
