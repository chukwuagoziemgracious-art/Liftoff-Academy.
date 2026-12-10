import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, Trash2, AlertCircle } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type {
  AiServiceStatus,
  AiTutorMessage,
  LearningAnalyticsSummary,
  Subject,
  UserProfile,
} from '../types/app';

interface AiTutorSectionProps {
  user: UserProfile;
}

export function AiTutorSection({ user }: AiTutorSectionProps) {
  const [status, setStatus] = useState<AiServiceStatus | null>(null);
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
    setLoading(true);
    setError(null);
    try {
      const [tutorRes, subjRes, analyticsRes] = await Promise.all([
        apiRequest<{ status: AiServiceStatus; history: AiTutorMessage[] }>('/api/ai-tutor/status'),
        apiRequest<{ subjects: Subject[] }>('/api/subjects'),
        apiRequest<{ analytics: LearningAnalyticsSummary }>('/api/learning/analytics').catch(() => null),
      ]);
      setStatus(tutorRes.status);
      setHistory(tutorRes.history);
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
          'Personal AI Tutor requires an active internet connection. Use downloaded Lessons, Wounds to Wings Reader, or Offline Drills while disconnected.',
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
  }, [history]);

  async function sendPrompt(messageText: string) {
    const trimmed = messageText.trim();
    if (!trimmed || sending || !status?.available) return;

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
      setHistory((prev) => [...prev, ...res.messages]);
      setPrompt('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to reach AI Tutor right now.');
      await loadTutor();
    } finally {
      setSending(false);
    }
  }

  async function handleClearHistory() {
    try {
      await apiRequest('/api/ai-tutor/history', { method: 'DELETE' });
      setHistory([]);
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
    `Give me 3 hard SS3 UTME questions (no calculator) on ${activeSubjectName}`,
    'Test me on Wounds to Wings (2027 Use of English novel) themes & characters',
  ];

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 animate-pulse h-80" />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-emerald-700">
            Personal AI Tutor · Scoped to Your 4 JAMB Subjects
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Guided JAMB Study Assistant
          </h1>
          <p className="text-sm text-slate-600">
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
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 self-start sm:self-auto shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Chat</span>
          </button>
        )}
      </div>

      {status && !status.available && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-sm font-bold text-amber-950">
              Personal AI Tutor is Currently Offline
            </h2>
            <p className="text-sm text-amber-900 leading-relaxed">{status.message}</p>
            <p className="text-xs text-amber-800">
              {status.reason === 'admin_disabled'
                ? 'Your LiftOff Academy administrator must enable AI Tutor access in the Admin Console before responses can be generated.'
                : 'Your hosting administrator needs to configure the server GEMINI_API_KEY environment variable and enable AI Tutor access.'}
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {/* Subject Focus Bar & Quick Prompts */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label htmlFor="ai-subj-select" className="text-xs font-semibold text-slate-700">
            Focus Subject ({user.selectedSubjectIds.length || subjects.length} registered)
          </label>
          <select
            id="ai-subj-select"
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 sm:min-w-[240px]"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {analytics && (topWeakTopic || analytics.unmasteredMistakesCount > 0) && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Diagnostic Context Active:</strong>{' '}
              {topWeakTopic
                ? `Weakest topic ${topWeakTopic.subjectName} (${topWeakTopic.topicTitle} · ${topWeakTopic.accuracy}%)`
                : 'Tracking your 4 subjects'}{' '}
              · {analytics.unmasteredMistakesCount} active mistake
              {analytics.unmasteredMistakesCount === 1 ? '' : 's'}
            </span>
            <span className="text-emerald-700 font-semibold">Auto-injected into tutor replies</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              type="button"
              disabled={!status?.available || sending}
              onClick={() => sendPrompt(qp)}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-left text-xs font-medium text-slate-800 flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{qp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation Window */}
      <div className="bg-white border border-slate-200 rounded-2xl flex flex-col h-[460px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-2.5 text-slate-500">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <Bot className="w-5 h-5 text-emerald-700" />
              </div>
              <div className="font-display text-base font-bold text-slate-900">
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
                  <div className="text-[11px] text-slate-500 mb-1 px-1">
                    {isUser ? user.fullName.split(' ')[0] : 'LiftOff AI Tutor'}
                    {msg.subjectName ? ` · ${msg.subjectName}` : ''}
                    {' · '}
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-50 border border-slate-200 text-slate-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })
          )}
          {sending && (
            <div className="flex items-start">
              <div className="rounded-2xl px-4 py-3 bg-slate-50 border border-slate-200 text-sm text-slate-600">
                Thinking through your question...
              </div>
            </div>
          )}
          <div ref={listEndRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(prompt);
          }}
          className="border-t border-slate-200 p-3 sm:p-4 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={!status?.available || sending}
            placeholder={
              status?.available
                ? `Ask about ${activeSubjectName}...`
                : 'AI Tutor is offline until enabled by administrator'
            }
            className="flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 text-sm disabled:bg-slate-100"
          />
          <button
            type="submit"
            disabled={!status?.available || sending || !prompt.trim()}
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
