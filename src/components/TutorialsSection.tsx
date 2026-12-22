import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  CloudOff,
  MessageSquare,
  Radio,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type {
  AiServiceStatus,
  CooperativeTutorialSession,
  UserProfile,
} from '../types/app';
import { AiMessageContent } from './AiMessageContent';

interface TimetableEntry {
  dayIndex?: number;
  dayOfWeekIndex: number;
  dayName: string;
  subjectId: string | null;
  subjectName: string;
  channelId?: string | null;
  timeLabel: string;
  description: string;
  isRestDay: boolean;
}

interface BrainstormingSummary {
  id: string | null;
  title: string;
  subjectName: string;
  questionCount: number;
  status: string;
  durationMinutes: number;
}

interface TutorialsResponse {
  isSunday: boolean;
  currentClock: { dateKey: string; dayName: string; hour: number; minute: number };
  todaySlot: TimetableEntry;
  timetable: TimetableEntry[];
  aiStatus: AiServiceStatus;
  sessions: CooperativeTutorialSession[];
  brainstormingSummary?: BrainstormingSummary | null;
}

interface TutorialsSectionProps {
  user: UserProfile;
  onOpenBrainstorming?: () => void;
  onOpenSubjectClass?: (channelId: string) => void;
}

export function TutorialsSection({
  user: _user,
  onOpenBrainstorming,
  onOpenSubjectClass,
}: TutorialsSectionProps) {
  const [data, setData] = useState<TutorialsResponse | null>(null);
  const hasDataRef = useRef(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionNotice, setConnectionNotice] = useState<string | null>(null);

  async function loadTutorials(silent = false) {
    if (!silent) setLoading(true);
    if (!silent) setError(null);
    try {
      const res = await apiRequest<TutorialsResponse>('/api/tutorials');
      setData(res);
      hasDataRef.current = true;
      setConnectionNotice(null);
      setError(null);
      if (!selectedSessionId && res.sessions[0]) {
        setSelectedSessionId(res.sessions[0].id);
      }
    } catch (err) {
      if (silent && hasDataRef.current) {
        setConnectionNotice('Connection paused — retrying schedule updates automatically.');
      } else {
        setError(err instanceof ApiError ? err.message : 'Unable to load class schedule.');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }

  useEffect(() => {
    void loadTutorials();
    const timer = window.setInterval(() => void loadTutorials(true), 15000);
    return () => window.clearInterval(timer);
  }, []);

  function openClass(channelId?: string | null) {
    if (channelId && onOpenSubjectClass) {
      onOpenSubjectClass(channelId);
    } else if (onOpenBrainstorming) {
      onOpenBrainstorming();
    }
  }

  if (loading) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-36 rounded-3xl surface-card" />
        <div className="h-64 rounded-3xl surface-card" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="surface-card rounded-3xl p-6 text-sm text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900">
        {error ?? 'Class schedule is unavailable right now.'}
      </div>
    );
  }

  const activeSession =
    data.sessions.find((s) => s.id === selectedSessionId) ?? data.sessions[0] ?? null;
  const todayLiveSession = data.sessions.find(
    (s) => s.dateKey === data.currentClock.dateKey && s.status === 'live',
  );
  const summary = data.brainstormingSummary;
  const todayChannelId = data.todaySlot.channelId ?? todayLiveSession?.channelId ?? 'chan-general';

  return (
    <div className="space-y-6">
      {/* Hero Banner: Today's 8 PM Subject Class */}
      <section className="rounded-3xl bg-slate-900 dark:bg-emerald-950/85 border border-slate-800 dark:border-emerald-800/60 p-6 sm:p-7 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
            {todayLiveSession ? (
              <>
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Live now inside {data.todaySlot.subjectName}</span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5" />
                <span>
                  Lagos Time {String(data.currentClock.hour).padStart(2, '0')}:
                  {String(data.currentClock.minute).padStart(2, '0')} WAT
                </span>
              </>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {data.isSunday
              ? 'Sunday Rest & Reflection'
              : `Tonight: ${data.todaySlot.subjectName}`}
          </h1>

          <p className="text-sm text-slate-300 dark:text-emerald-100/80 leading-relaxed">
            {data.isSunday
              ? 'No scheduled classes run on Sundays. Join General Class for the Sunday Bible reflection.'
              : `Each 8:00 PM tutorial takes place directly inside its own subject class group with your classmates and LiftOff Tutor.`}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openClass(todayChannelId)}
            className="min-h-[48px] px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display text-sm font-bold inline-flex items-center justify-center gap-2 press-feedback"
          >
            <MessageSquare className="w-4 h-4" />
            <span>
              {data.isSunday
                ? 'Open General Class'
                : `Open ${data.todaySlot.subjectName} Class`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {connectionNotice && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{connectionNotice}</span>
        </div>
      )}

      {error && (
        <div className="bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-2xl px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          {error}
        </div>
      )}

      {!data.aiStatus.available && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">AI Tutor Unavailable:</span>{' '}
            {data.aiStatus.message} Subject class discussions stay open.
          </div>
        </div>
      )}

      {/* Weekly Subject Timetable (Click any card to open that subject class) */}
      <section className="surface-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Weekly Class Timetable
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tap any day to open its subject class
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {data.timetable.map((slot, idx) => {
            const slotDay = slot.dayOfWeekIndex ?? slot.dayIndex ?? idx;
            const todayDay = data.todaySlot.dayOfWeekIndex ?? data.todaySlot.dayIndex;
            const isToday = slotDay === todayDay;
            const targetChannel = slot.channelId ?? (slot.isRestDay ? 'chan-general' : null);

            return (
              <button
                key={`${slot.dayName}-${slotDay}`}
                type="button"
                onClick={() => openClass(targetChannel)}
                className={`text-left rounded-2xl p-4 border transition-all press-feedback flex flex-col justify-between gap-3 ${
                  isToday
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-xs'
                    : slot.isRestDay
                      ? 'border-amber-200 dark:border-amber-800/80 bg-amber-50/40 dark:bg-amber-950/25 hover:border-amber-300'
                      : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-300 dark:hover:border-emerald-700'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {slot.dayName}
                    </span>
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isToday
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isToday ? 'Today · ' : ''}
                      {slot.timeLabel}
                    </span>
                  </div>
                  <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {slot.subjectName}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {slot.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>{slot.isRestDay ? 'Open General Class' : 'Open class'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Tutorial Recap (Links straight into the Subject Class!) */}
        <section className="lg:col-span-7 surface-card rounded-3xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Recent Tutorial Recap
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live discussion continues inside each subject class
                </p>
              </div>
            </div>

            {data.sessions.length > 0 && (
              <select
                value={activeSession?.id ?? ''}
                onChange={(e) => setSelectedSessionId(e.target.value)}
                className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                {data.sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.dateKey} · {s.subjectName}
                  </option>
                ))}
              </select>
            )}
          </div>

          {!activeSession ? (
            <div className="p-7 text-center space-y-3">
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                No 8:00 PM class has started yet today
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                When the bell rings at 8:00 PM WAT, LiftOff Tutor opens tonight’s session directly inside {data.todaySlot.subjectName}.
              </p>
              <button
                type="button"
                onClick={() => openClass(todayChannelId)}
                className="min-h-[42px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 press-feedback"
              >
                <span>Visit {data.todaySlot.subjectName} Class</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800 text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {activeSession.subjectName} · {activeSession.topicTitle}
                </span>
                <button
                  type="button"
                  onClick={() => openClass(activeSession.channelId ?? todayChannelId)}
                  className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Join in class</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="p-5 space-y-3 max-h-[380px] overflow-y-auto touch-scroll">
                {activeSession.messages.slice(0, 12).map((msg, mIdx) => (
                  <div
                    key={msg.id || `${activeSession.id}-msg-${mIdx}`}
                    className={`rounded-2xl p-3.5 text-sm leading-relaxed border ${
                      msg.authorRole === 'ai'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200/80 dark:border-emerald-800/70 text-slate-900 dark:text-slate-100'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {msg.authorName}
                        {msg.stageTag ? ` · ${msg.stageTag}` : ''}
                      </span>
                      <span className="tabular-nums">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <AiMessageContent
                      text={msg.content}
                      isUser={msg.authorRole === 'student'}
                    />
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Reply, ask questions, or send voice notes inside the subject class.
                </span>
                <button
                  type="button"
                  onClick={() => openClass(activeSession.channelId ?? todayChannelId)}
                  className="min-h-[40px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 press-feedback"
                >
                  <span>Open Class</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </section>

        {/* 8:00 AM Daily Brainstorming Card */}
        <section className="lg:col-span-5 surface-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                8:00 AM Brainstorming
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                50 MCQs based on the previous night’s class
              </p>
            </div>
          </div>

          {data.isSunday ? (
            <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/35 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 space-y-1">
              <div className="font-bold">Sunday Rest Day</div>
              <p>Next 50-question brainstorming opens Monday at 8:00 AM WAT.</p>
            </div>
          ) : summary ? (
            <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/25 p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-800 dark:text-emerald-300">
                  {summary.subjectName}
                </span>
                <span className="rounded-lg px-2 py-0.5 bg-white dark:bg-slate-800 border border-emerald-200/70 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  {summary.status === 'closed'
                    ? 'Marked 6 PM'
                    : summary.status === 'scheduled_8am'
                      ? 'Opens 8:00 AM'
                      : 'Open Now'}
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                {summary.title}
              </h3>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 px-3 py-2.5">
                  <div className="text-slate-500 dark:text-slate-400">Questions</div>
                  <div className="font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {summary.questionCount} MCQs
                  </div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 px-3 py-2.5">
                  <div className="text-slate-500 dark:text-slate-400">Duration</div>
                  <div className="font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {summary.durationMinutes} min
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Marked automatically at 6:00 PM WAT with rankings.</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Explanations unlock after the 6:00 PM bell.</span>
                </div>
              </div>

              {onOpenBrainstorming && (
                <button
                  type="button"
                  onClick={onOpenBrainstorming}
                  className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 press-feedback"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Open Brainstorming</span>
                </button>
              )}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
