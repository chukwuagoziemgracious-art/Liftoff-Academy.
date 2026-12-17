import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  CloudOff,
  MessageSquare,
  Send,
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
}

export function TutorialsSection({ user, onOpenBrainstorming }: TutorialsSectionProps) {
  const [data, setData] = useState<TutorialsResponse | null>(null);
  const hasDataRef = useRef(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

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
        setConnectionNotice('Connection paused — retrying live class updates automatically.');
      } else {
        setError(err instanceof ApiError ? err.message : 'Unable to load tutorials.');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }

  useEffect(() => {
    void loadTutorials();
    const timer = window.setInterval(() => void loadTutorials(true), 12000);
    return () => window.clearInterval(timer);
  }, []);

  async function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSessionId || !replyText.trim() || sendingReply) return;
    setSendingReply(true);
    setError(null);
    try {
      const res = await apiRequest<{ session: CooperativeTutorialSession }>(
        `/api/tutorials/${selectedSessionId}/reply`,
        {
          method: 'POST',
          body: { content: replyText.trim() },
        },
      );
      setReplyText('');
      setData((prev) =>
        prev
          ? {
              ...prev,
              sessions: prev.sessions.map((s) => (s.id === res.session.id ? res.session : s)),
            }
          : prev,
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to post tutorial reply.');
    } finally {
      setSendingReply(false);
    }
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-72 animate-pulse" />
    );
  }

  if (!data) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 rounded-2xl p-6 text-sm text-red-700 dark:text-red-300">
        {error ?? 'Cooperative tutorials unavailable.'}
      </div>
    );
  }

  const activeSession =
    data.sessions.find((s) => s.id === selectedSessionId) ?? data.sessions[0] ?? null;
  const summary = data.brainstormingSummary;

  return (
    <div className="space-y-6">
      {/* Header & Today's Schedule Slot */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Cooperative Learning Community · WAT (Africa/Lagos)
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            8:00 PM General Tutorials &amp; Morning Brainstorming
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Today ({data.todaySlot.dayName}):{' '}
            <strong className="text-slate-900 dark:text-white">{data.todaySlot.subjectName}</strong>{' '}
            · {data.todaySlot.timeLabel}
          </p>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3">
          Current Lagos Time:{' '}
          <strong className="font-mono text-slate-900 dark:text-white">
            {String(data.currentClock.hour).padStart(2, '0')}:
            {String(data.currentClock.minute).padStart(2, '0')} WAT
          </strong>
        </div>
      </section>

      {/* Fixed Weekly Timetable */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Fixed Weekly General Timetable
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {data.timetable.map((slot, idx) => {
            const slotDay = slot.dayOfWeekIndex ?? slot.dayIndex ?? idx;
            const todayDay = data.todaySlot.dayOfWeekIndex ?? data.todaySlot.dayIndex;
            const isToday = slotDay === todayDay;
            return (
              <div
                key={`${slot.dayName}-${slotDay}`}
                className={`rounded-xl p-4 border ${
                  isToday
                    ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/35'
                    : slot.isRestDay
                      ? 'border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {slot.dayName}
                  </span>
                  <span>{slot.timeLabel}</span>
                </div>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {slot.subjectName}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {slot.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {connectionNotice && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>{connectionNotice}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      {!data.aiStatus.available && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">AI Tutorial Moderator Unavailable:</span>{' '}
            {data.aiStatus.message} Peer discussion in tutorial threads remains visible.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live / Recent 8:00 PM Tutorial Session */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Interactive Group Tutorial Thread
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Runs daily Monday–Saturday at 8:00 PM WAT
                </p>
              </div>
            </div>

            {data.sessions.length > 0 && (
              <select
                value={activeSession?.id ?? ''}
                onChange={(e) => setSelectedSessionId(e.target.value)}
                className="min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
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
            <div className="p-6 text-sm text-slate-600 dark:text-slate-400 space-y-2">
              <p className="font-medium text-slate-900 dark:text-white">
                No 8:00 PM session has started yet today.
              </p>
              <p>
                Join back at 8:00 PM WAT for today’s {data.todaySlot.subjectName} cooperative
                tutorial and discussion, or ask your administrator to trigger an early preview.
              </p>
            </div>
          ) : (
            <>
              <div className="px-4 sm:px-5 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-slate-900 dark:text-white">
                    {activeSession.subjectName}
                  </strong>{' '}
                  · {activeSession.topicTitle}
                </span>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {activeSession.statusNote}
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-3 max-h-[420px] overflow-y-auto">
                {activeSession.messages.map((msg, mIdx) => (
                  <div
                    key={msg.id || `${activeSession.id}-msg-${mIdx}`}
                    className={`rounded-xl p-3.5 text-sm leading-relaxed ${
                      msg.authorRole === 'ai'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-slate-900 dark:text-slate-100'
                        : msg.authorRole === 'admin'
                          ? 'bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                          : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {msg.authorName}
                        {msg.stageTag ? ` · ${msg.stageTag}` : ''}
                      </span>
                      <span>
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

              <form
                onSubmit={handleSendReply}
                className="p-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  disabled={sendingReply}
                  placeholder={`Reply in ${activeSession.subjectName} tutorial as ${user.fullName.split(' ')[0]}...`}
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                />
                <button
                  type="submit"
                  disabled={sendingReply || !replyText.trim()}
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Post</span>
                </button>
              </form>
            </>
          )}
        </section>

        {/* Morning 8:00 AM Brainstorming Challenge (Replaces Assignments) */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                8:00 AM Daily Brainstorming (50 MCQs)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Replaces assignments · Based on last night’s 8:00 PM subject · Marked at 6:00 PM WAT
              </p>
            </div>
          </div>

          {data.isSunday ? (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/35 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 space-y-1.5">
              <div className="font-bold">Sunday Rest Day</div>
              <p>
                No brainstorming drill runs on Sunday. Join General Class for Sunday Bible Reflection, and return Monday 8:00 AM WAT for the next 50-question session!
              </p>
            </div>
          ) : summary ? (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                  {summary.subjectName}
                </span>
                <span className="rounded px-2 py-0.5 bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  {summary.status === 'closed'
                    ? 'Marked at 6 PM'
                    : summary.status === 'scheduled_8am'
                      ? 'Opens 8:00 AM WAT'
                      : 'Open Now (1 Hour)'}
                </span>
              </div>

              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {summary.title}
              </h3>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2">
                  <div className="text-slate-500 dark:text-slate-400">Questions</div>
                  <div className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {summary.questionCount} MCQs
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2">
                  <div className="text-slate-500 dark:text-slate-400">Duration</div>
                  <div className="font-bold text-slate-900 dark:text-white tabular-nums">
                    {summary.durationMinutes} Minutes
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Posted daily at 8:00 AM WAT — take your 1-hour attempt anytime before 6 PM.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Auto-marked at 6:00 PM WAT with official scores &amp; rankings in General Class.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Full worked explanations unlock right after the 6:00 PM marking bell.</span>
                </div>
              </div>

              {onOpenBrainstorming && (
                <button
                  type="button"
                  onClick={onOpenBrainstorming}
                  className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Open Brainstorming Challenge</span>
                </button>
              )}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
