import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  CloudOff,
  MessageSquare,
  Send,
  Trophy,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type {
  AiServiceStatus,
  CooperativeTutorialSession,
  DailyAssignment,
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

interface TutorialsResponse {
  isSunday: boolean;
  currentClock: { dateKey: string; dayName: string; hour: number; minute: number };
  todaySlot: TimetableEntry;
  timetable: TimetableEntry[];
  aiStatus: AiServiceStatus;
  sessions: CooperativeTutorialSession[];
  assignments: DailyAssignment[];
}

interface TutorialsSectionProps {
  user: UserProfile;
}

export function TutorialsSection({ user }: TutorialsSectionProps) {
  const [data, setData] = useState<TutorialsResponse | null>(null);
  const hasDataRef = useRef(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  const [assignmentAnswers, setAssignmentAnswers] = useState<Record<string, Record<number, number>>>(
    {},
  );
  const [submittingAssignmentId, setSubmittingAssignmentId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionNotice, setConnectionNotice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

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
    loadTutorials();
    const timer = window.setInterval(() => loadTutorials(true), 12000);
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

  async function handleSubmitAssignment(assignment: DailyAssignment) {
    const picked = assignmentAnswers[assignment.id] ?? {};
    const answersArray = assignment.questions.map((_, idx) =>
      typeof picked[idx] === 'number' ? picked[idx] : -1,
    );
    setSubmittingAssignmentId(assignment.id);
    setError(null);
    setFeedback(null);
    try {
      await apiRequest(`/api/assignments/${assignment.id}/submit`, {
        method: 'POST',
        body: { answers: answersArray },
      });
      setFeedback(
        'Assignment submitted! Detailed explanations and rankings appear once the administrator approves and publishes results.',
      );
      await loadTutorials(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to submit assignment.');
    } finally {
      setSubmittingAssignmentId(null);
    }
  }

  if (loading) {
    return <div className="bg-white border border-slate-200 rounded-2xl p-6 h-72 animate-pulse" />;
  }

  if (!data) {
    return (
      <div className="bg-white border border-red-200 rounded-2xl p-6 text-sm text-red-700">
        {error ?? 'Cooperative tutorials unavailable.'}
      </div>
    );
  }

  const activeSession =
    data.sessions.find((s) => s.id === selectedSessionId) ?? data.sessions[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Header & Today's Schedule Slot */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-emerald-700">
            Cooperative Learning Community · WAT (Africa/Lagos)
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            8:00 PM General Tutorials & Daily Assignments
          </h1>
          <p className="text-sm text-slate-600">
            Today ({data.todaySlot.dayName}):{' '}
            <strong className="text-slate-900">{data.todaySlot.subjectName}</strong> ·{' '}
            {data.todaySlot.timeLabel}
          </p>
        </div>
        <div className="text-xs text-slate-600 tabular-nums bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          Current Lagos Time:{' '}
          <strong className="font-mono text-slate-900">
            {String(data.currentClock.hour).padStart(2, '0')}:
            {String(data.currentClock.minute).padStart(2, '0')} WAT
          </strong>
        </div>
      </section>

      {/* Fixed Weekly Timetable */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-emerald-600" />
          <h2 className="font-display text-lg font-bold text-slate-900">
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
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : slot.isRestDay
                      ? 'border-amber-200 bg-amber-50/40'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{slot.dayName}</span>
                  <span>{slot.timeLabel}</span>
                </div>
                <div className="font-display text-sm font-bold text-slate-900 mt-1">
                  {slot.subjectName}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{slot.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {connectionNotice && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2">
          <CloudOff className="w-4 h-4 text-amber-700 shrink-0" />
          <span>{connectionNotice}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {!data.aiStatus.available && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">AI Tutorial Moderator Unavailable:</span>{' '}
            {data.aiStatus.message} Peer discussion in tutorial threads remains visible.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live / Recent 8:00 PM Tutorial Session */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Interactive Group Tutorial Thread
                </h2>
                <p className="text-xs text-slate-500">
                  Runs daily Monday–Saturday at 8:00 PM WAT
                </p>
              </div>
            </div>

            {data.sessions.length > 0 && (
              <select
                value={activeSession?.id ?? ''}
                onChange={(e) => setSelectedSessionId(e.target.value)}
                className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs font-medium bg-white"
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
            <div className="p-6 text-sm text-slate-600 space-y-2">
              <p className="font-medium text-slate-900">No 8:00 PM session has started yet today.</p>
              <p>
                Join back at 8:00 PM WAT for today’s {data.todaySlot.subjectName} cooperative
                tutorial and discussion, or ask your administrator to trigger an early preview.
              </p>
            </div>
          ) : (
            <>
              <div className="px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-slate-900">{activeSession.subjectName}</strong> ·{' '}
                  {activeSession.topicTitle}
                </span>
                <span className="font-medium text-slate-700">{activeSession.statusNote}</span>
              </div>

              <div className="p-4 sm:p-5 space-y-3 max-h-[420px] overflow-y-auto">
                {activeSession.messages.map((msg, mIdx) => (
                  <div
                    key={msg.id || `${activeSession.id}-msg-${mIdx}`}
                    className={`rounded-xl p-3.5 text-sm leading-relaxed ${
                      msg.authorRole === 'ai'
                        ? 'bg-emerald-50/70 border border-emerald-200 text-slate-900'
                        : msg.authorRole === 'admin'
                          ? 'bg-amber-50 border border-amber-200 text-amber-950'
                          : 'bg-slate-50 border border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-slate-900">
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
                className="p-3.5 border-t border-slate-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  disabled={sendingReply}
                  placeholder={`Reply in ${activeSession.subjectName} tutorial as ${user.fullName.split(' ')[0]}...`}
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  disabled={sendingReply || !replyText.trim()}
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Post</span>
                </button>
              </form>
            </>
          )}
        </section>

        {/* Daily Assignments */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Daily Follow-Up Assignments
              </h2>
              <p className="text-xs text-slate-500">
                Due by 12:00 PM the next study day · Results published after admin verification
              </p>
            </div>
          </div>

          {data.assignments.length === 0 ? (
            <p className="text-sm text-slate-600">
              No daily assignments published yet. Check back after the 8:00 PM cooperative tutorial.
            </p>
          ) : (
            <div className="space-y-5">
              {data.assignments.map((assignment) => {
                const isDeadlinePassed = Date.now() > Date.parse(assignment.dueAt);
                const picks = assignmentAnswers[assignment.id] ?? {};
                const submitted = assignment.mySubmission;

                return (
                  <div
                    key={assignment.id}
                    className="border border-slate-200 rounded-xl p-4 space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500">
                        {assignment.subjectName} · Due{' '}
                        {new Date(assignment.dueAt).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {assignment.title}
                      </h3>
                      <div className="text-xs font-medium text-emerald-700">
                        {assignment.reviewStatus === 'approved_published'
                          ? 'Admin Verified & Published'
                          : 'Awaiting Admin Key Verification'}
                      </div>
                    </div>

                    {submitted ? (
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                          <div className="font-semibold text-slate-900">
                            Submitted on{' '}
                            {new Date(submitted.submittedAt).toLocaleString([], {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                          {assignment.reviewStatus === 'approved_published' ? (
                            <div className="text-sm font-bold text-emerald-700 tabular-nums">
                              Verified Score: {submitted.score}/{submitted.totalQuestions}
                            </div>
                          ) : (
                            <div>
                              Your answers are recorded. Verified score and explanations will
                              appear once the administrator publishes the review.
                            </div>
                          )}
                        </div>

                        {assignment.reviewStatus === 'approved_published' &&
                          assignment.questions.map((q, idx) => (
                            <div
                              key={q.id || `${assignment.id}-rev-${idx}`}
                              className="p-3 rounded-xl border border-slate-200 text-xs space-y-1"
                            >
                              <div className="font-semibold text-slate-900">
                                Q{idx + 1}. {q.questionText}
                              </div>
                              <div className="text-slate-600">
                                Your pick:{' '}
                                {submitted.answers[idx] >= 0
                                  ? q.options[submitted.answers[idx]]
                                  : 'Unanswered'}{' '}
                                · Correct:{' '}
                                {typeof q.correctIndex === 'number'
                                  ? q.options[q.correctIndex]
                                  : '—'}
                              </div>
                              {q.explanation && (
                                <p className="text-slate-600 pt-1">{q.explanation}</p>
                              )}
                            </div>
                          ))}

                        {assignment.reviewStatus === 'approved_published' &&
                          assignment.rankings &&
                          assignment.rankings.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 space-y-1.5">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                                <span>Supportive Assignment Rankings</span>
                              </div>
                              <div className="space-y-1">
                                {assignment.rankings.slice(0, 5).map((r, i) => (
                                  <div
                                    key={`${r.studentName}-${i}`}
                                    className="flex items-center justify-between text-xs text-slate-700 tabular-nums"
                                  >
                                    <span>
                                      #{i + 1} {r.studentName}
                                    </span>
                                    <span className="font-semibold">
                                      {r.score}/{r.totalQuestions}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>
                    ) : isDeadlinePassed ? (
                      <div className="text-xs text-slate-500">
                        Submission deadline (12:00 PM) has closed for this assignment.
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {assignment.questions.map((q, qIdx) => (
                          <div key={q.id || `${assignment.id}-q-${qIdx}`} className="space-y-2">
                            <div className="text-xs font-semibold text-slate-900">
                              {qIdx + 1}. {q.questionText}
                            </div>
                            <div className="space-y-1.5">
                              {q.options.map((opt, optIdx) => {
                                const checked = picks[qIdx] === optIdx;
                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    onClick={() =>
                                      setAssignmentAnswers((prev) => ({
                                        ...prev,
                                        [assignment.id]: {
                                          ...(prev[assignment.id] ?? {}),
                                          [qIdx]: optIdx,
                                        },
                                      }))
                                    }
                                    className={`w-full min-h-[40px] px-3 py-2 rounded-lg border text-left text-xs transition-colors ${
                                      checked
                                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold'
                                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}. {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}

                        <button
                          type="button"
                          disabled={submittingAssignmentId === assignment.id}
                          onClick={() => handleSubmitAssignment(assignment)}
                          className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
                        >
                          {submittingAssignmentId === assignment.id
                            ? 'Submitting...'
                            : 'Submit Daily Assignment'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
