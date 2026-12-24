import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, Trash2, AlertCircle } from 'lucide-react';
import { apiRequest, ApiError, cachedApiRequest } from '../lib/api';
import type {
  AiServiceStatus,
  AiTutorMessage,
  LearningAnalyticsSummary,
  Subject,
  UserProfile,
} from '../types/app';
import { AiMessageContent } from './AiMessageContent';

interface AiTutorSectionProps {
  user: UserProfile;
}

function localTutorHistoryKey(userId: string): string {
  return `liftoff_ai_tutor_history_v1:${userId}`;
}

function readLocalTutorHistory(userId: string): AiTutorMessage[] {
  try {
    const raw = localStorage.getItem(localTutorHistoryKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is AiTutorMessage =>
          item && typeof item.id === 'string' &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.content === 'string',
        ).slice(-120)
      : [];
  } catch {
    return [];
  }
}

function saveLocalTutorHistory(userId: string, messages: AiTutorMessage[]): void {
  try {
    localStorage.setItem(localTutorHistoryKey(userId), JSON.stringify(messages.slice(-120)));
  } catch {
    // Server history remains authoritative if local storage is unavailable.
  }
}

export function AiTutorSection({ user }: AiTutorSectionProps) {
  const [status, setStatus] = useState<AiServiceStatus>({
    available: true,
    message: 'AI Tutor is online and ready.',
  });
  const [history, setHistory] = useState<AiTutorMessage[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [analytics, setAnalytics] = useState<LearningAnalyticsSummary | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  async function loadTutor() {
    const savedHistory = readLocalTutorHistory(user.id);
    if (savedHistory.length > 0) setHistory(savedHistory);
    // Show the device's saved conversation immediately; network refresh is secondary.
    setLoading(savedHistory.length === 0);
    setError(null);
    try {
      const [tutorRes, subjRes, analyticsRes] = await Promise.all([
        apiRequest<{ status: AiServiceStatus; history: AiTutorMessage[] }>('/api/ai-tutor/status'),
        cachedApiRequest<{ subjects: Subject[] }>('/api/subjects/catalog', { ttlMs: 120_000 }),
        cachedApiRequest<{ analytics: LearningAnalyticsSummary }>('/api/learning/analytics', {
          ttlMs: 60_000,
        }).catch(() => null),
      ]);
      setStatus(tutorRes.status);
      // Merge device and server history instead of letting a temporarily stale server
      // response erase messages already saved on this student's phone.
      const mergedHistory = [...new Map(
        [...savedHistory, ...tutorRes.history].map((message) => [message.id, message]),
      ).values()]
        .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
        .slice(-120);
      setHistory(mergedHistory);
      saveLocalTutorHistory(user.id, mergedHistory);
      setSubjects(subjRes.subjects);
      if (analyticsRes?.analytics) {
        setAnalytics(analyticsRes.analytics);
      }
      if (!selectedSubjectId && subjRes.subjects[0]) {
        setSelectedSubjectId(subjRes.subjects[0].id);
      }
    } catch (err) {
      if (err instanceof ApiError && err.isOffline) {
        setError(
          'LiftOff could not reach the tutor server just now. Your phone may still have internet. Your saved chat remains on this device; try sending again shortly.',
        );
      } else {
        setError(err instanceof ApiError ? err.message : 'Unable to load AI Tutor status.');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTutor();
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, sending]);

  async function sendPrompt(messageText: string) {
    const trimmed = messageText.trim();
    if (!trimmed || sending) return;

    setSending(true);
    setError(null);
    try {
      const res = await apiRequest<{ messages: AiTutorMessage[] }>('/api/ai-tutor/chat', {
        method: 'POST',
        body: {
          message: trimmed,
          subjectId: selectedSubjectId || undefined,
        },
      });
      const nextHistory = [...history, ...res.messages].slice(-120);
      setHistory(nextHistory);
      saveLocalTutorHistory(user.id, nextHistory);
      setPrompt('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to reach AI Tutor right now.');
    } finally {
      setSending(false);
    }
  }

  async function handleClearHistory() {
    try {
      await apiRequest('/api/ai-tutor/history', { method: 'DELETE' });
      setHistory([]);
      saveLocalTutorHistory(user.id, []);
    } catch {
      setError('Unable to clear conversation history.');
    }
  }

  const topWeakTopic = analytics?.weakTopics[0] ?? null;
  const activeSubjectName =
    subjects.find((s) => s.id === selectedSubjectId)?.name ?? 'your registered subjects';

  const quickPrompts = [
    topWeakTopic
      ? `Drill my weakest topic: ${topWeakTopic.topicTitle} (${topWeakTopic.accuracy}% accuracy)`
      : `Explain today's scheduled topic step by step (${activeSubjectName})`,
    `Give me 3 hard SS3 UTME worked problems on ${activeSubjectName}`,
    'Test me on Wounds to Wings (2027 Use of English novel) themes & characters',
  ];

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 animate-pulse h-80" />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Personal AI Tutor · Scoped to Your 4 JAMB Subjects
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Guided JAMB Study Assistant
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Ask questions about{' '}
            {subjects.length > 0
              ? subjects.map((s) => s.name).join(', ')
              : 'your registered JAMB subjects'}
            , syllabus topics, and CBT revision.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={handleClearHistory}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2 self-start sm:self-auto shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Chat</span>
          </button>
        )}
      </div>

      {status && !status.available && status.reason !== 'admin_disabled' && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-sm font-bold text-amber-950 dark:text-amber-200">
              AI Tutor Connection Notice
            </h2>
            <p className="text-sm text-amber-900 dark:text-amber-100 leading-relaxed">{status.message}</p>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Subject Focus Bar & Quick Prompts */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label htmlFor="ai-subj-select" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Focus Subject ({user.selectedSubjectIds.length || subjects.length} registered)
          </label>
          <select
            id="ai-subj-select"
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 sm:min-w-[240px]"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {analytics && (topWeakTopic || analytics.unmasteredMistakesCount > 0) && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Diagnostic Context Active:</strong>{' '}
              {topWeakTopic
                ? `Weakest topic ${topWeakTopic.subjectName} (${topWeakTopic.topicTitle} · ${topWeakTopic.accuracy}%)`
                : 'Tracking your 4 subjects'}{' '}
              · {analytics.unmasteredMistakesCount} active mistake
              {analytics.unmasteredMistakesCount === 1 ? '' : 's'}
            </span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Auto-injected into tutor replies</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              disabled={sending}
              onClick={() => sendPrompt(qp)}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 text-left text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{qp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation Window */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col h-[460px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-2.5 text-slate-500 dark:text-slate-400">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
                <Bot className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              </div>
              <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                Ready for {activeSubjectName}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                Ask for clear JAMB concept explanations, worked calculations, or UTME-style drill
                questions tailored to your 4-subject study plan.
              </p>
            </div>
          ) : (
            history.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1 px-1">
                    {isUser ? user.fullName.split(' ')[0] : 'LiftOff AI Tutor'}
                    {msg.subjectName ? ` · ${msg.subjectName}` : ''}
                    {' · '}
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-slate-900 dark:bg-emerald-700 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <AiMessageContent text={msg.content} isUser={isUser} />
                  </div>
                </div>
              );
            })
          )}
          {sending && (
            <div className="flex items-start">
              <div className="rounded-2xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
                Thinking through your question...
              </div>
            </div>
          )}
          <div ref={listEndRef} />
        </div>

        {error && (
          <div className="mx-3 sm:mx-4 mb-2 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-3 py-2 text-xs text-red-800 dark:text-red-200">
            {error}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(prompt);
          }}
          className="border-t border-slate-200 dark:border-slate-800 p-3 sm:p-4 flex items-center gap-2.5"
        >
          <input
            type="text"
            enterKeyHint="send"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={sending}
            placeholder={`Ask about ${activeSubjectName}...`}
            className="flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm disabled:bg-slate-100 dark:disabled:bg-slate-800/50"
          />
          <button
            type="submit"
            disabled={sending || !prompt.trim()}
            className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-2 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
