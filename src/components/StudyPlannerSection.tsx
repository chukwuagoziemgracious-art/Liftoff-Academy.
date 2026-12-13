import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  CloudOff,
  Flame,
  Pause,
  Play,
  Square,
  Target,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import { getOfflineBundle, queueOfflineAction } from '../lib/offlineDb';
import type {
  ReadingStats,
  StudyPlanSummary,
  Subject,
  UserProfile,
} from '../types/app';

interface StudyPlannerSectionProps {
  user: UserProfile;
  subjects: Subject[];
  onStartQuiz?: (quizId: string) => void;
  onOpenLesson?: (subjectId: string, lessonId: string) => void;
  onPracticeTopic?: (subjectId: string, syllabusTopicId: string, topicTitle: string) => void;
  onQueuedOfflineAction?: () => Promise<void>;
}

export function StudyPlannerSection({
  user,
  subjects,
  onOpenLesson,
  onPracticeTopic,
  onQueuedOfflineAction,
}: StudyPlannerSectionProps) {
  const [plan, setPlan] = useState<StudyPlanSummary | null>(null);
  const [stats, setStats] = useState<ReadingStats | null>(null);
  const [isSunday, setIsSunday] = useState(false);
  const [selectedTimerSubject, setSelectedTimerSubject] = useState<string>(
    user.selectedSubjectIds[0] ?? 'subj-english',
  );
  const [liveTickOffset, setLiveTickOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [timerBusy, setTimerBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offlineModeNotice, setOfflineModeNotice] = useState<string | null>(null);
  const [offlineMinutes, setOfflineMinutes] = useState(30);

  const registeredSubjects = subjects.filter((s) => user.selectedSubjectIds.includes(s.id));

  async function loadAll() {
    setLoading(true);
    setOfflineModeNotice(null);
    try {
      const [planRes, readRes] = await Promise.all([
        apiRequest<{ isSunday: boolean; plan: StudyPlanSummary }>('/api/student/planner'),
        apiRequest<{ isSunday: boolean; stats: ReadingStats }>('/api/student/reading'),
      ]);
      setPlan(planRes.plan);
      setIsSunday(planRes.isSunday || readRes.isSunday);
      setStats(readRes.stats);
      if (readRes.stats.activeSession) {
        setSelectedTimerSubject(readRes.stats.activeSession.subjectId);
      }
      setLiveTickOffset(0);
    } catch (err) {
      const cached = await getOfflineBundle();
      if (cached?.studyPlan) {
        setPlan(cached.studyPlan);
        setStats({
          dailyTargetMinutes: 180,
          todaySeconds: 0,
          remainingTodaySeconds: 180 * 60,
          weeklySeconds: 0,
          totalHours: 0,
          streakDays: 0,
          missedDays: 0,
          consistencyPercentage: 0,
          activeSession: null,
          recentLogs: [],
          encouragement:
            'Offline study pack loaded. You can check off completed syllabus topics and log study minutes offline.',
        });
        setOfflineModeNotice(
          'Offline mode: viewing your downloaded study planner. Completed topics and reading minutes queue automatically for sync.',
        );
      } else {
        setError(err instanceof ApiError ? err.message : 'Unable to load study planner.');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  // Ticking display every second while active reading session is running (unpaused)
  useEffect(() => {
    if (!stats?.activeSession || stats.activeSession.pausedAt) {
      setLiveTickOffset(0);
      return;
    }
    const interval = setInterval(() => {
      setLiveTickOffset((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [stats?.activeSession?.id, stats?.activeSession?.pausedAt]);

  async function handleTimerAction(action: 'start' | 'pause' | 'resume' | 'stop') {
    setTimerBusy(true);
    setError(null);
    try {
      const res = await apiRequest<{ stats: ReadingStats }>(`/api/student/reading/${action}`, {
        method: 'POST',
        body: action === 'start' ? { subjectId: selectedTimerSubject } : undefined,
      });
      setStats(res.stats);
      setLiveTickOffset(0);
    } catch (err) {
      setError(
        err instanceof ApiError && err.isOffline
          ? 'Live reading timer requires internet; use the Offline Reading Log below to record study minutes while disconnected.'
          : err instanceof ApiError
            ? err.message
            : 'Timer update failed.',
      );
    } finally {
      setTimerBusy(false);
    }
  }

  async function handleQueueOfflineReadingLog() {
    const secs = Math.max(5, Math.min(240, offlineMinutes)) * 60;
    const lagosDateKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos' }).format(
      new Date(),
    );
    await queueOfflineAction({
      type: 'reading_log',
      subjectId: selectedTimerSubject,
      durationSeconds: secs,
      dateKey: lagosDateKey,
    });
    await onQueuedOfflineAction?.();
    setStats((prev) =>
      prev
        ? {
            ...prev,
            todaySeconds: prev.todaySeconds + secs,
            remainingTodaySeconds: Math.max(0, prev.remainingTodaySeconds - secs),
          }
        : prev,
    );
    setOfflineModeNotice(
      `Queued ${offlineMinutes} min offline reading log. It will sync automatically when reconnected.`,
    );
  }

  async function handleToggleTopic(topicId: string) {
    const existing = plan?.schedule.flatMap((d) => d.topics).find((t) => t.topicId === topicId);
    const nextCompleted = !(existing?.completed ?? false);
    try {
      await apiRequest(`/api/student/syllabus/${topicId}/complete`, { method: 'POST' });
      const res = await apiRequest<{ isSunday: boolean; plan: StudyPlanSummary }>(
        '/api/student/planner',
      );
      setPlan(res.plan);
    } catch {
      // Offline fallback: toggle locally & queue for idempotent sync
      await queueOfflineAction({
        type: 'syllabus_complete',
        topicId,
        completed: nextCompleted,
      });
      await onQueuedOfflineAction?.();
      setPlan((prev) =>
        prev
          ? {
              ...prev,
              schedule: prev.schedule.map((day) => ({
                ...day,
                topics: day.topics.map((t) =>
                  t.topicId === topicId ? { ...t, completed: nextCompleted } : t,
                ),
              })),
            }
          : prev,
      );
      setOfflineModeNotice('Topic status saved offline and queued for sync.');
    }
  }

  function formatHMS(totalSeconds: number): string {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  if (loading || !plan || !stats) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">
        Loading your personalised syllabus plan and reading timer...
      </div>
    );
  }

  const activeSessionLiveSecs = stats.activeSession
    ? stats.activeSession.accumulatedSeconds +
      (stats.activeSession.pausedAt
        ? 0
        : Math.max(0, Math.floor((Date.now() - Date.parse(stats.activeSession.startedAt)) / 1000)))
    : 0;

  // stats.todaySeconds includes server-verified elapsed time at fetch; add liveTickOffset while unpaused
  const adjustedTodaySecs =
    stats.todaySeconds + (stats.activeSession && !stats.activeSession.pausedAt ? liveTickOffset : 0);
  const adjustedSessionSecs = activeSessionLiveSecs;
  const targetSecs = stats.dailyTargetMinutes * 60;
  const remainingSecs = Math.max(0, targetSecs - adjustedTodaySecs);
  const todayPct = Math.min(100, Math.round((adjustedTodaySecs / targetSecs) * 100));

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Study Planner & 3-Hour Daily Reading Timer
        </h1>
        <p className="text-sm text-slate-600">
          Server-verified reading accountability and a structured syllabus plan tailored to your four
          JAMB subjects.
        </p>
      </div>

      {offlineModeNotice && (
        <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 shrink-0" />
          <span>{offlineModeNotice}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* Daily Reading Timer & Accountability Metrics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-emerald-700">
                Daily Reading Accountability · Minimum 3 Hours
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
                {formatHMS(adjustedTodaySecs)}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
                {remainingSecs === 0
                  ? 'Daily 3-hour reading target completed!'
                  : `${formatHMS(remainingSecs)} remaining to reach today’s ${stats.dailyTargetMinutes}-minute target`}
              </div>
            </div>

            {stats.activeSession && (
              <div className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-right">
                <div className="text-[11px] text-slate-300">
                  {stats.activeSession.pausedAt ? 'Session Paused' : 'Session Running'}
                </div>
                <div className="font-mono text-lg font-bold tabular-nums">
                  {formatHMS(adjustedSessionSecs)}
                </div>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
              <span>Today’s Progress</span>
              <span className="font-semibold text-slate-800">{todayPct}%</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${todayPct}%` }}
              />
            </div>
          </div>

          {/* Timer Controls */}
          {isSunday ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
              Today is Sunday. Reading timers and academic schedules pause on Sundays for rest and
              reflection.
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {!stats.activeSession ? (
                <>
                  <select
                    value={selectedTimerSubject}
                    onChange={(e) => setSelectedTimerSubject(e.target.value)}
                    aria-label="Select subject for reading session"
                    className="flex-1 min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-medium"
                  >
                    {registeredSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={timerBusy}
                    onClick={() => handleTimerAction('start')}
                    className="min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>Start Reading Session</span>
                  </button>
                </>
              ) : (
                <>
                  {stats.activeSession.pausedAt ? (
                    <button
                      type="button"
                      disabled={timerBusy}
                      onClick={() => handleTimerAction('resume')}
                      className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Resume Timer</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={timerBusy}
                      onClick={() => handleTimerAction('pause')}
                      className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Pause className="w-4 h-4" />
                      <span>Pause Timer</span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={timerBusy}
                    onClick={() => handleTimerAction('stop')}
                    className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Square className="w-4 h-4" />
                    <span>Stop & Save Session</span>
                  </button>
                </>
              )}
            </div>
          )}

          {/* Offline Quick-Log Bar (when disconnected or logging offline reading) */}
          {!isSunday && (offlineModeNotice || (typeof navigator !== 'undefined' && !navigator.onLine)) && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="font-semibold text-amber-950">Log Completed Offline Reading:</div>
              <div className="flex items-center gap-2">
                <select
                  value={offlineMinutes}
                  onChange={(e) => setOfflineMinutes(Number(e.target.value))}
                  className="min-h-[36px] px-2 rounded-lg border border-amber-300 bg-white text-xs font-semibold"
                >
                  <option value={15}>15 min</option>
                  <option value={30}>30 min</option>
                  <option value={45}>45 min</option>
                  <option value={60}>60 min</option>
                  <option value={90}>90 min</option>
                </select>
                <button
                  type="button"
                  onClick={handleQueueOfflineReadingLog}
                  className="min-h-[36px] px-3 rounded-lg bg-amber-700 text-white font-semibold hover:bg-amber-800"
                >
                  Queue Reading Log
                </button>
              </div>
            </div>
          )}

          {/* Contextual Encouragement */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
            {stats.encouragement}
          </div>
        </div>

        {/* Reading Consistency & Streak Stats */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                <span>Reading Streak</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {stats.streakDays} {stats.streakDays === 1 ? 'day' : 'days'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                <span>Consistency</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {stats.consistencyPercentage}%
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">This Week</div>
              <div className="font-display text-xl font-bold text-slate-900 tabular-nums mt-1">
                {(stats.weeklySeconds / 3600).toFixed(1)} hrs
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Total / Missed</div>
              <div className="font-display text-xl font-bold text-slate-900 tabular-nums mt-1">
                {stats.totalHours}h · {stats.missedDays} missed
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <div className="text-xs font-semibold text-slate-500">Recent Saved Sessions</div>
            {stats.recentLogs.length === 0 ? (
              <p className="text-xs text-slate-500">
                No completed reading sessions logged yet. Start the timer to record your first
                session.
              </p>
            ) : (
              <div className="space-y-2 max-h-36 overflow-y-auto">
                {stats.recentLogs.slice(0, 4).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between text-xs text-slate-700"
                  >
                    <span className="font-medium truncate pr-2">{log.subjectName}</span>
                    <span className="font-mono tabular-nums text-slate-500 shrink-0">
                      {Math.round(log.durationSeconds / 60)} min ·{' '}
                      {new Date(log.endedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Syllabus Coverage Summary */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Personalised Syllabus Plan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {plan.jambExamDate
                ? `${plan.jambExamLabel}: ${plan.jambExamWindowStart ?? plan.jambExamDate} – ${plan.jambExamWindowEnd ?? plan.jambExamDate} (WAT) · Target ${plan.jambExamDate} (${plan.daysUntilExam} days / ${plan.remainingStudyDays} study days left)`
                : 'JAMB Exam Date pending administrator configuration — showing a balanced 30-day study pace.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm tabular-nums">
            <div>
              <span className="text-slate-500">Official 2027 Verified: </span>
              <span className="font-bold text-slate-900">
                {plan.officialCompletionPercentage}% ({plan.completedVerifiedTopicsCount}/
                {plan.officialVerifiedTopicsCount})
              </span>
            </div>
            <div>
              <span className="text-slate-500">IBASS Ref Progress: </span>
              <span className="font-bold text-emerald-700">
                {plan.completedReferenceTopicsCount}/{plan.referenceTopicsCount}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Daily Target: </span>
              <span className="font-bold text-slate-900">{plan.dailyTopicTarget} topics/day</span>
            </div>
            {plan.expectedCompletionDate && (
              <div>
                <span className="text-slate-500">Est. Finish: </span>
                <span className="font-bold text-slate-900">{plan.expectedCompletionDate}</span>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming 14-day Structured Schedule */}
        <div className="space-y-4">
          {plan.schedule.map((day) => (
            <div
              key={day.date}
              className={`p-4 sm:p-5 rounded-xl border ${
                day.isSunday
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-slate-900">
                  <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{day.dayLabel}</span>
                </div>
                {day.isSunday ? (
                  <span className="text-xs font-medium text-slate-500">
                    Rest & Bible Reflection Only
                  </span>
                ) : (
                  <span className="text-xs text-slate-500 tabular-nums">
                    {day.topics.length} {day.topics.length === 1 ? 'topic' : 'topics'} scheduled
                  </span>
                )}
              </div>

              {day.isSunday ? (
                <p className="text-xs sm:text-sm text-slate-600">
                  No academic syllabus topics, assignments, or reading timers are scheduled on
                  Sundays.
                </p>
              ) : day.topics.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-500">
                  {plan.syllabusComplete
                    ? 'All required syllabus topics for your 4 subjects are marked complete! Focus on revision and mock CBT drills.'
                    : 'No topics assigned to this slot.'}
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {day.topics.map((t) => (
                    <div
                      key={t.topicId}
                      className="py-3 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="text-xs text-slate-500">
                          {t.subjectName} · {t.section} ·{' '}
                          <span className="tabular-nums">{t.recommendedMinutes} min</span> ·{' '}
                          <span
                            className={
                              t.verificationStatus === 'verified'
                                ? 'text-emerald-700 font-semibold'
                                : 'text-amber-700 font-medium'
                            }
                          >
                            {t.verificationStatus === 'verified'
                              ? `Verified ${t.examYear}`
                              : `IBASS Reference (${t.examYear})`}
                          </span>
                        </div>
                        <div className="font-display font-semibold text-sm sm:text-base text-slate-900">
                          {t.title}
                        </div>
                        {t.subtopics.length > 0 && (
                          <div className="text-xs text-slate-600">
                            <span className="font-semibold text-slate-700">Subtopics: </span>
                            {t.subtopics.join(' · ')}
                          </div>
                        )}
                        {t.objectives.length > 0 && (
                          <div className="text-xs text-slate-600">
                            <span className="font-semibold text-slate-700">Objectives: </span>
                            {t.objectives.join('; ')}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {t.lessonId && onOpenLesson && (
                          <button
                            type="button"
                            onClick={() => onOpenLesson(t.subjectId, t.lessonId!)}
                            className="min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                          >
                            Open Lesson
                          </button>
                        )}
                        {onPracticeTopic && (
                          <button
                            type="button"
                            onClick={() => onPracticeTopic(t.subjectId, t.topicId, t.title)}
                            className="min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white whitespace-nowrap"
                          >
                            Practice
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={isSunday}
                          onClick={() => handleToggleTopic(t.topicId)}
                          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 shrink-0 ${
                            t.completed
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          {t.completed ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400" />
                          )}
                          <span>{t.completed ? 'Completed' : 'Mark Done'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
