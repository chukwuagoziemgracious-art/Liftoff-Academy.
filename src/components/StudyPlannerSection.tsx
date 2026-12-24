import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  CloudOff,
  Flame,
  Lightbulb,
  Pause,
  Play,
  Square,
  Target,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import {
  getCachedReadingStats,
  getCachedStudyPlan,
  getOfflineBundle,
  queueOfflineAction,
  saveCachedReadingStats,
  saveCachedStudyPlan,
} from '../lib/offlineDb';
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

type LampMode = 'warm' | 'daylight' | 'amber' | 'off';

const LAMP_MODES: Array<{
  id: LampMode;
  label: string;
  bulbFill: string;
  coneGradient: string;
  surfaceTint: string;
  notebookBorder: string;
}> = [
  {
    id: 'warm',
    label: 'Warm Focus Glow',
    bulbFill: '#fde047',
    coneGradient:
      'radial-gradient(ellipse 85% 75% at 78% 14%, rgba(251, 191, 36, 0.28) 0%, rgba(253, 224, 71, 0.12) 45%, transparent 78%)',
    surfaceTint:
      'bg-gradient-to-br from-amber-50/90 via-stone-100 to-amber-100/60 dark:from-slate-900 dark:via-stone-900 dark:to-amber-950/35',
    notebookBorder: 'border-amber-200/90 dark:border-amber-800/60',
  },
  {
    id: 'daylight',
    label: 'Bright Daylight',
    bulbFill: '#e0f2fe',
    coneGradient:
      'radial-gradient(ellipse 85% 75% at 78% 14%, rgba(125, 211, 252, 0.28) 0%, rgba(224, 242, 254, 0.14) 48%, transparent 78%)',
    surfaceTint:
      'bg-gradient-to-br from-sky-50/90 via-slate-50 to-indigo-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/40',
    notebookBorder: 'border-sky-200/90 dark:border-sky-800/60',
  },
  {
    id: 'amber',
    label: 'Cozy Night Amber',
    bulbFill: '#fb923c',
    coneGradient:
      'radial-gradient(ellipse 85% 75% at 78% 14%, rgba(249, 115, 22, 0.30) 0%, rgba(234, 88, 12, 0.13) 45%, transparent 78%)',
    surfaceTint:
      'bg-gradient-to-br from-orange-50/90 via-amber-50/80 to-stone-100 dark:from-stone-950 dark:via-slate-950 dark:to-orange-950/45',
    notebookBorder: 'border-orange-200/90 dark:border-orange-800/60',
  },
  {
    id: 'off',
    label: 'Lamp Off',
    bulbFill: '#94a3b8',
    coneGradient: 'none',
    surfaceTint:
      'bg-stone-100 dark:bg-slate-900',
    notebookBorder: 'border-slate-200 dark:border-slate-800',
  },
];

const BOOK_SPINE_COLORS = [
  'bg-emerald-700 text-white border-emerald-800',
  'bg-indigo-700 text-white border-indigo-800',
  'bg-amber-700 text-white border-amber-800',
  'bg-teal-700 text-white border-teal-800',
];

function emitReadingUpdated(nextStats: ReadingStats | null) {
  if (!nextStats || typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('liftoff:reading-updated', {
      detail: {
        streakDays: nextStats.streakDays,
        todaySeconds: nextStats.todaySeconds,
        hasActiveSession: Boolean(nextStats.activeSession),
      },
    }),
  );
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
  const [refreshNeeded, setRefreshNeeded] = useState(false);
  const [offlineMinutes, setOfflineMinutes] = useState(30);
  const [lampMode, setLampMode] = useState<LampMode>(() => {
    if (typeof window === 'undefined') return 'warm';
    const saved = window.localStorage.getItem('liftoff_desk_lamp');
    return saved === 'warm' || saved === 'daylight' || saved === 'amber' || saved === 'off'
      ? saved
      : 'warm';
  });

  const registeredSubjects = subjects.filter((s) => user.selectedSubjectIds.includes(s.id));
  const activeLamp = LAMP_MODES.find((l) => l.id === lampMode) ?? LAMP_MODES[0];

  function cycleLampMode() {
    const idx = LAMP_MODES.findIndex((m) => m.id === lampMode);
    const next = LAMP_MODES[(idx + 1) % LAMP_MODES.length].id;
    setLampMode(next);
    try {
      window.localStorage.setItem('liftoff_desk_lamp', next);
    } catch {
      // Ignore storage quota errors
    }
  }

  async function loadAll() {
    setError(null);
    setOfflineModeNotice(null);

    // Paint the last saved desk first. Network refresh must never block a usable planner.
    const [savedPlan, savedStats, bundle] = await Promise.all([
      getCachedStudyPlan(),
      getCachedReadingStats(),
      getOfflineBundle(),
    ]);
    const localPlan = savedPlan ?? bundle?.studyPlan ?? null;
    const localStats = savedStats ?? (localPlan ? {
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
      encouragement: 'Saved study desk loaded. Your planner is ready while the connection refreshes.',
    } satisfies ReadingStats : null);

    if (localPlan) setPlan(localPlan);
    if (localStats) {
      setStats(localStats);
      emitReadingUpdated(localStats);
      if (localStats.activeSession) setSelectedTimerSubject(localStats.activeSession.subjectId);
    }
    setLoading(!localPlan || !localStats);

    let plannerFailed = false;
    let readingFailed = false;
    const [planResult, readingResult] = await Promise.allSettled([
      apiRequest<{ isSunday: boolean; plan: StudyPlanSummary }>('/api/student/planner', { timeoutMs: 5_500, maxAttempts: 1 }),
      apiRequest<{ isSunday: boolean; stats: ReadingStats }>('/api/student/reading', { timeoutMs: 5_500, maxAttempts: 1 }),
    ]);

    if (planResult.status === 'fulfilled') {
      setPlan(planResult.value.plan);
      void saveCachedStudyPlan(planResult.value.plan);
      setIsSunday(planResult.value.isSunday);
    } else {
      plannerFailed = true;
    }
    if (readingResult.status === 'fulfilled') {
      setStats(readingResult.value.stats);
      void saveCachedReadingStats(readingResult.value.stats);
      setIsSunday((current) => current || readingResult.value.isSunday);
      emitReadingUpdated(readingResult.value.stats);
      if (readingResult.value.stats.activeSession) {
        setSelectedTimerSubject(readingResult.value.stats.activeSession.subjectId);
      }
      setLiveTickOffset(0);
    } else {
      readingFailed = true;
    }

    if (plannerFailed || readingFailed) {
      setRefreshNeeded(true);
      if (!localPlan || !localStats) {
        setError('Could not reach the server. Connect briefly to load your study desk, then it will stay available offline.');
      } else {
        setOfflineModeNotice('Weak connection: showing your saved study desk. Your saved progress remains available; changes will sync when the network returns.');
      }
    } else {
      setOfflineModeNotice(null);
      setRefreshNeeded(false);
    }
    setLoading(false);
  }

  useEffect(() => {
    void loadAll();
  }, []);

  // Recover automatically after a transient server/network failure; students should
  // never need to keep leaving and reopening the planner to refresh it.
  useEffect(() => {
    if (!refreshNeeded) return;
    const retry = window.setInterval(() => {
      if (document.visibilityState === 'visible') void loadAll();
    }, 20_000);
    return () => window.clearInterval(retry);
  }, [refreshNeeded]);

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
      void saveCachedReadingStats(res.stats);
      emitReadingUpdated(res.stats);
      setLiveTickOffset(0);
    } catch (err) {
      setError(
        err instanceof ApiError && err.isOffline
          ? 'Could not reach the LiftOff server to update the live timer. Your phone may still have internet; use the offline reading log if needed.'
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
    setStats((prev) => {
      if (!prev) return prev;
      const next: ReadingStats = {
        ...prev,
        todaySeconds: prev.todaySeconds + secs,
        remainingTodaySeconds: Math.max(0, prev.remainingTodaySeconds - secs),
      };
      emitReadingUpdated(next);
      void saveCachedReadingStats(next);
      return next;
    });
    setOfflineModeNotice(
      `Queued ${offlineMinutes} min offline reading log. It will sync automatically when reconnected.`,
    );
  }

  async function handleToggleTopic(topicId: string) {
    const existing = plan?.schedule.flatMap((d) => d.topics).find((t) => t.topicId === topicId);
    const nextCompleted = !(existing?.completed ?? false);
    const applyLocalChange = (current: StudyPlanSummary | null) => current ? {
      ...current,
      completedTopicsCount: Math.max(0, current.completedTopicsCount + (nextCompleted ? 1 : -1)),
      remainingTopicsCount: Math.max(0, current.remainingTopicsCount + (nextCompleted ? -1 : 1)),
      schedule: current.schedule.map((day) => ({
        ...day,
        topics: day.topics.map((topic) =>
          topic.topicId === topicId ? { ...topic, completed: nextCompleted } : topic,
        ),
      })),
    } : current;

    // Update the screen immediately; slow connections must not make the checkbox feel frozen.
    const optimisticPlan = applyLocalChange(plan);
    setPlan(optimisticPlan);
    if (optimisticPlan) void saveCachedStudyPlan(optimisticPlan);

    try {
      await apiRequest(`/api/student/syllabus/${topicId}/complete`, {
        method: 'POST',
        timeoutMs: 7_000,
      });
      setOfflineModeNotice(null);
    } catch (err) {
      if (err instanceof ApiError && !err.isOffline && err.status < 500) {
        setError(err.message);
        setPlan(plan ?? null);
        if (plan) void saveCachedStudyPlan(plan);
        return;
      }
      try {
        await queueOfflineAction({
          type: 'syllabus_complete',
          topicId,
          completed: nextCompleted,
        });
        await onQueuedOfflineAction?.();
        setOfflineModeNotice('Saved on this phone. This topic will sync automatically when the connection returns.');
      } catch (queueError) {
        setError(queueError instanceof Error ? queueError.message : 'Could not save this change offline.');
        setPlan(plan ?? null);
        if (plan) void saveCachedStudyPlan(plan);
      }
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
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-sm text-slate-500 dark:text-slate-400">
        Setting up your reading desk and personalised syllabus plan...
      </div>
    );
  }

  const activeSessionLiveSecs = stats.activeSession
    ? stats.activeSession.accumulatedSeconds +
      (stats.activeSession.pausedAt
        ? 0
        : Math.max(0, Math.floor((Date.now() - Date.parse(stats.activeSession.startedAt)) / 1000)))
    : 0;

  const adjustedTodaySecs =
    stats.todaySeconds + (stats.activeSession && !stats.activeSession.pausedAt ? liveTickOffset : 0);
  const adjustedSessionSecs = activeSessionLiveSecs;
  const targetSecs = stats.dailyTargetMinutes * 60;
  const remainingSecs = Math.max(0, targetSecs - adjustedTodaySecs);
  const todayPct = Math.min(100, Math.round((adjustedTodaySecs / targetSecs) * 100));

  const activeSubjectName =
    registeredSubjects.find((s) => s.id === (stats.activeSession?.subjectId ?? selectedTimerSubject))
      ?.name ?? 'Your Subject';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Your Reading Desk & Syllabus Planner
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Click your desk lamp to set your lighting mood, pick a textbook from your stack, and lock in 3 focused hours daily.
          </p>
        </div>
      </div>

      {offlineModeNotice && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-200 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{offlineModeNotice}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* ARRANGED READING DESK SURFACE */}
      <section
        className={`relative overflow-hidden rounded-3xl border-2 border-stone-300 dark:border-stone-700/80 shadow-sm p-5 sm:p-7 transition-colors duration-300 ${activeLamp.surfaceTint}`}
      >
        {/* Radial Cone of Light Cast by the Desk Lamp */}
        {lampMode !== 'off' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{ background: activeLamp.coneGradient }}
          />
        )}

        {/* Top Wood Trim Strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-r from-amber-800/80 via-amber-700/85 to-amber-900/80 dark:from-stone-800 dark:via-amber-950 dark:to-stone-900"
        />

        {/* Desk Top Bar: Neat Arranged Label + Clickable Interactive Desk Lamp */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-stone-300/70 dark:border-slate-700/70">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-stone-900 dark:bg-slate-800 text-amber-300 flex items-center justify-center shadow-xs shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                Organized Study Station · Desk Lamp Interactive
              </div>
              <div className="font-display font-bold text-base text-slate-900 dark:text-slate-100 truncate">
                Currently Open: {activeSubjectName}
              </div>
            </div>
          </div>

          {/* Interactive Clickable Reading Lamp */}
          <button
            type="button"
            onClick={cycleLampMode}
            aria-label={`Reading lamp is ${activeLamp.label}. Click to change desk lighting.`}
            className="group min-h-[48px] pl-3 pr-4 py-1.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-stone-300 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 shadow-xs flex items-center gap-3 transition-all cursor-pointer shrink-0"
          >
            {/* Geometric Architect Desk Lamp SVG */}
            <svg
              width="38"
              height="38"
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 transition-transform group-hover:scale-105"
            >
              {/* Base */}
              <rect x="8" y="36" width="16" height="4" rx="2" fill="#334155" />
              {/* Lower & Upper Articulated Arm */}
              <path
                d="M15 36 L11 22 L24 10"
                stroke="#475569"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="11" cy="22" r="2.2" fill="#64748b" />
              {/* Shade */}
              <path
                d="M21 7 L34 11 L30 20 L18 14 Z"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              {/* Bulb & Light Glow */}
              <circle
                cx="26"
                cy="16.5"
                r="3.4"
                fill={activeLamp.bulbFill}
              />
              {lampMode !== 'off' && (
                <path
                  d="M22 18 L17 31 L34 31 L29 19 Z"
                  fill={activeLamp.bulbFill}
                  fillOpacity="0.32"
                />
              )}
            </svg>
            <div className="text-left">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                <Lightbulb
                  className={`w-3.5 h-3.5 ${
                    lampMode === 'off' ? 'text-slate-400' : 'text-amber-500 fill-amber-400'
                  }`}
                />
                <span>{activeLamp.label}</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Click lamp to change light
              </div>
            </div>
          </button>
        </div>

        {/* Desk Objects Grid: Open Study Notebook + Organized Book Stack + Accountability Tray */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Open Study Notebook & Digital Desk Clock */}
          <div
            className={`lg:col-span-7 bg-white/95 dark:bg-slate-950/90 border ${activeLamp.notebookBorder} rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Desk Reading Clock · 3-Hour Daily Goal
                </div>
                <div className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatHMS(adjustedTodaySecs)}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                  {remainingSecs === 0
                    ? 'Daily 3-hour reading target completed! Amazing focus.'
                    : `${formatHMS(remainingSecs)} remaining to hit today’s ${stats.dailyTargetMinutes}-min target`}
                </div>
              </div>

              {stats.activeSession && (
                <div className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-950 border border-slate-800 dark:border-emerald-800 text-white text-right">
                  <div className="text-[11px] text-slate-300 dark:text-emerald-300">
                    {stats.activeSession.pausedAt ? 'Timer Paused' : 'Focused Session'}
                  </div>
                  <div className="font-mono text-lg font-bold tabular-nums">
                    {formatHMS(adjustedSessionSecs)}
                  </div>
                </div>
              )}
            </div>

            {/* Ruled Notebook Goal Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>Daily Desk Progress</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{todayPct}%</span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${todayPct}%` }}
                />
              </div>
            </div>

            {/* Arranged Book Spines Shelf on the Desk */}
            {!isSunday && !stats.activeSession && registeredSubjects.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Pick a Textbook From Your Desk Stack
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {registeredSubjects.map((subj, idx) => {
                    const isPicked = selectedTimerSubject === subj.id;
                    const spineStyle = BOOK_SPINE_COLORS[idx % BOOK_SPINE_COLORS.length];
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setSelectedTimerSubject(subj.id)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between gap-2 ${
                          isPicked
                            ? `${spineStyle} shadow-sm ring-2 ring-offset-1 ring-amber-400 dark:ring-offset-slate-900`
                            : 'bg-stone-50 dark:bg-slate-900 border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">{subj.name}</span>
                        <span className="w-1.5 h-4 rounded-full bg-current opacity-40 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Timer Controls */}
            {isSunday ? (
              <div className="p-4 rounded-xl bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
                Today is Sunday. Keep your lamp low and rest — academic timers resume Monday morning.
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {!stats.activeSession ? (
                  <button
                    type="button"
                    disabled={timerBusy}
                    onClick={() => handleTimerAction('start')}
                    className="w-full min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap shadow-xs"
                  >
                    <Play className="w-4 h-4" />
                    <span>Open Book & Start {activeSubjectName} Session</span>
                  </button>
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
                        <span>Resume Reading</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={timerBusy}
                        onClick={() => handleTimerAction('pause')}
                        className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold flex items-center justify-center gap-2"
                      >
                        <Pause className="w-4 h-4" />
                        <span>Take Short Break</span>
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={timerBusy}
                      onClick={() => handleTimerAction('stop')}
                      className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Square className="w-4 h-4" />
                      <span>Close Book & Save</span>
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Offline Quick-Log Bar */}
            {!isSunday && (offlineModeNotice || (typeof navigator !== 'undefined' && !navigator.onLine)) && (
              <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="font-semibold text-amber-950 dark:text-amber-200">
                  Log Completed Offline Reading:
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={offlineMinutes}
                    onChange={(e) => setOfflineMinutes(Number(e.target.value))}
                    className="min-h-[36px] px-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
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

            {/* Desk Bookmark Note */}
            <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-900 border border-amber-200/70 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {stats.encouragement}
            </div>
          </div>

          {/* Right Desk Organizer Tray: Streak Flame, Consistency & Study Log Pad */}
          <div className="lg:col-span-5 bg-white/95 dark:bg-slate-950/90 border border-stone-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 gap-3.5">
              <div
                className={`p-4 rounded-xl border ${
                  stats.streakDays > 0 || adjustedTodaySecs > 0
                    ? 'bg-orange-50/90 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800/70'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <Flame
                    className={`w-4 h-4 ${
                      stats.streakDays > 0 || adjustedTodaySecs > 0
                        ? 'text-orange-500 fill-orange-500'
                        : 'text-slate-400'
                    }`}
                  />
                  <span>Active Streak</span>
                </div>
                <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {stats.streakDays} {stats.streakDays === 1 ? 'day' : 'days'}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Target className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Consistency</span>
                </div>
                <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {stats.consistencyPercentage}%
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">This Week</div>
                <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {(stats.weeklySeconds / 3600).toFixed(1)} hrs
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Total / Missed</div>
                <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                  {stats.totalHours}h · {stats.missedDays} missed
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Desk Study Log Notepad
              </div>
              {stats.recentLogs.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No completed reading sessions logged yet. Start your clock above to record your first session.
                </p>
              ) : (
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {stats.recentLogs.slice(0, 4).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300"
                    >
                      <span className="font-medium truncate pr-2">{log.subjectName}</span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                        {Math.round(log.durationSeconds / 60)} min ·{' '}
                        {new Date(log.endedAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus Coverage Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Personalised Syllabus Plan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {plan.jambExamDate
                ? `${plan.jambExamLabel}: ${plan.jambExamWindowStart ?? plan.jambExamDate} – ${plan.jambExamWindowEnd ?? plan.jambExamDate} (WAT) · Target ${plan.jambExamDate} (${plan.daysUntilExam} days / ${plan.remainingStudyDays} study days left)`
                : 'JAMB Exam Date pending administrator configuration — showing a balanced 30-day study pace.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm tabular-nums">
            <div>
              <span className="text-slate-500 dark:text-slate-400">Official 2027 Verified: </span>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {plan.officialCompletionPercentage}% ({plan.completedVerifiedTopicsCount}/
                {plan.officialVerifiedTopicsCount})
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">IBASS Ref Progress: </span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                {plan.completedReferenceTopicsCount}/{plan.referenceTopicsCount}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400">Daily Target: </span>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {plan.dailyTopicTarget} topics/day
              </span>
            </div>
            {plan.expectedCompletionDate && (
              <div>
                <span className="text-slate-500 dark:text-slate-400">Est. Finish: </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {plan.expectedCompletionDate}
                </span>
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
                  ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                  : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{day.dayLabel}</span>
                </div>
                {day.isSunday ? (
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Rest & Bible Reflection Only
                  </span>
                ) : (
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {day.topics.length} {day.topics.length === 1 ? 'topic' : 'topics'} scheduled
                  </span>
                )}
              </div>

              {day.isSunday ? (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  No academic syllabus topics, assignments, or reading timers are scheduled on Sundays.
                </p>
              ) : day.topics.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {plan.syllabusComplete
                    ? 'All required syllabus topics for your 4 subjects are marked complete! Focus on revision and mock CBT drills.'
                    : 'No topics assigned to this slot.'}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {day.topics.map((t) => (
                    <div
                      key={t.topicId}
                      className="py-3 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {t.subjectName} · {t.section} ·{' '}
                          <span className="tabular-nums">{t.recommendedMinutes} min</span> ·{' '}
                          <span
                            className={
                              t.verificationStatus === 'verified'
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : 'text-amber-700 dark:text-amber-400 font-medium'
                            }
                          >
                            {t.verificationStatus === 'verified'
                              ? `Verified ${t.examYear}`
                              : `IBASS Reference (${t.examYear})`}
                          </span>
                        </div>
                        <div className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                          {t.title}
                        </div>
                        {t.subtopics.length > 0 && (
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              Subtopics:{' '}
                            </span>
                            {t.subtopics.join(' · ')}
                          </div>
                        )}
                        {t.objectives.length > 0 && (
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              Objectives:{' '}
                            </span>
                            {t.objectives.join('; ')}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {t.lessonId && onOpenLesson && (
                          <button
                            type="button"
                            onClick={() => onOpenLesson(t.subjectId, t.lessonId!)}
                            className="min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
                          >
                            Open Lesson
                          </button>
                        )}
                        {onPracticeTopic && (
                          <button
                            type="button"
                            onClick={() => onPracticeTopic(t.subjectId, t.topicId, t.title)}
                            className="min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white whitespace-nowrap"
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
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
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
