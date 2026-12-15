import React, { useEffect, useState } from 'react';
import {
  BookHeart,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Pin,
  Plus,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  Users,
} from 'lucide-react';
import { apiRequest, cachedApiRequest, getCachedApiData, setCachedApiData } from '../lib/api';
import { getBrowserSupabase } from '../lib/supabase';
import type {
  BrainstormingSession,
  ClassQuestion,
  CommunityChannel,
  CommunityMessage,
  Subject,
  UserProfile,
} from '../types/app';

interface CommunitySectionProps {
  user: UserProfile;
}

interface EngagementResponse {
  dateKey: string;
  isSunday: boolean;
  brainstormingSessions: BrainstormingSession[];
  classQuestions: ClassQuestion[];
  subjects: Subject[];
}

export function CommunitySection({ user }: CommunitySectionProps) {
  const [communityTab, setCommunityTab] = useState<'chat' | 'brainstorm' | 'qa'>('chat');

  const [channels, setChannels] = useState<CommunityChannel[]>(
    () => getCachedApiData<{ channels: CommunityChannel[] }>('/api/community/channels')?.channels ?? [],
  );
  const [activeChannelId, setActiveChannelId] = useState<string | null>(
    () =>
      getCachedApiData<{ channels: CommunityChannel[] }>('/api/community/channels')?.channels[0]?.id ??
      null,
  );
  const [messages, setMessages] = useState<CommunityMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(() => channels.length === 0);
  const [error, setError] = useState<string | null>(null);

  // Brainstorming & Q&A Board State
  const [engagement, setEngagement] = useState<EngagementResponse | null>(
    () => getCachedApiData<EngagementResponse>('/api/community/engagement') ?? null,
  );
  const [engagementLoading, setEngagementLoading] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [brainstormDraft, setBrainstormDraft] = useState('');
  const [postingBrainstorm, setPostingBrainstorm] = useState(false);

  const [qaSubjectFilter, setQaSubjectFilter] = useState<string>('all');
  const [showAskQuestion, setShowAskQuestion] = useState(false);
  const [qaSubjectId, setQaSubjectId] = useState<string>('subj-english');
  const [qaTitle, setQaTitle] = useState('');
  const [qaBody, setQaBody] = useState('');
  const [postingQuestion, setPostingQuestion] = useState(false);
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [postingAnswerId, setPostingAnswerId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    cachedApiRequest<{ channels: CommunityChannel[] }>('/api/community/channels', {
      ttlMs: 60_000,
      forceRefresh: channels.length > 0,
    })
      .then((res) => {
        if (!active) return;
        setChannels(res.channels);
        if (!activeChannelId && res.channels.length > 0) {
          setActiveChannelId(res.channels[0].id);
        }
      })
      .catch((err) => {
        if (active && channels.length === 0) {
          setError(err instanceof Error ? err.message : 'Unable to load community groups.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function loadEngagement(forceRefresh = false) {
    if (!engagement) setEngagementLoading(true);
    try {
      const res = await cachedApiRequest<EngagementResponse>('/api/community/engagement', {
        ttlMs: 25_000,
        forceRefresh,
      });
      setEngagement(res);
      if (res.brainstormingSessions.length > 0 && !selectedSessionId) {
        setSelectedSessionId(res.brainstormingSessions[0].id);
      }
      if (res.subjects.length > 0 && !res.subjects.some((s) => s.id === qaSubjectId)) {
        setQaSubjectId(res.subjects[0].id);
      }
    } catch (err) {
      if (!engagement) {
        setError(err instanceof Error ? err.message : 'Unable to load brainstorming & Q&A discussions.');
      }
    } finally {
      setEngagementLoading(false);
    }
  }

  useEffect(() => {
    void loadEngagement(false);
  }, []);

  async function fetchMessages(channelId: string) {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    try {
      const res = await apiRequest<{ messages: CommunityMessage[] }>(
        `/api/community/channels/${channelId}/messages`,
      );
      setCachedApiData(`/api/community/channels/${channelId}/messages`, res, false);
      setMessages((prev) => {
        if (
          prev.length === res.messages.length &&
          prev[prev.length - 1]?.id === res.messages[res.messages.length - 1]?.id &&
          prev.filter((m) => m.isPinned).length === res.messages.filter((m) => m.isPinned).length
        ) {
          return prev;
        }
        return res.messages;
      });
    } catch {
      // Handled gracefully or via global 401 handler
    }
  }

  useEffect(() => {
    if (!activeChannelId) return;
    const cachedMsgs = getCachedApiData<{ messages: CommunityMessage[] }>(
      `/api/community/channels/${activeChannelId}/messages`,
      120_000,
    );
    if (cachedMsgs) {
      setMessages(cachedMsgs.messages);
    }
    void fetchMessages(activeChannelId);

    const supabase = getBrowserSupabase();
    if (supabase) {
      const sub = supabase
        .channel(`room:${activeChannelId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'community_messages',
            filter: `channel_id=eq.${activeChannelId}`,
          },
          () => {
            void fetchMessages(activeChannelId);
          },
        )
        .subscribe();
      return () => {
        supabase.removeChannel(sub);
      };
    }

    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      void fetchMessages(activeChannelId);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeChannelId]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!activeChannelId || !draft.trim() || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await apiRequest<{ message: CommunityMessage }>(
        `/api/community/channels/${activeChannelId}/messages`,
        {
          method: 'POST',
          body: { content: draft.trim() },
        },
      );
      setMessages((prev) => [...prev, res.message]);
      setDraft('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSending(false);
    }
  }

  async function handleDeleteMessage(id: string) {
    try {
      await apiRequest(`/api/admin/community/messages/${id}`, { method: 'DELETE' });
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete message.');
    }
  }

  async function handlePinMessage(id: string) {
    try {
      const res = await apiRequest<{ message: CommunityMessage }>(
        `/api/admin/community/messages/${id}/pin`,
        { method: 'PATCH' },
      );
      setMessages((prev) => prev.map((m) => (m.id === id ? res.message : m)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update pin state.');
    }
  }

  async function handleSubmitBrainstormResponse(sessionId: string, e: React.FormEvent) {
    e.preventDefault();
    if (!brainstormDraft.trim() || postingBrainstorm) return;
    setPostingBrainstorm(true);
    setError(null);
    try {
      await apiRequest(`/api/community/brainstorming/${sessionId}/respond`, {
        method: 'POST',
        body: { content: brainstormDraft.trim() },
      });
      setBrainstormDraft('');
      await loadEngagement(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to post brainstorming idea.');
    } finally {
      setPostingBrainstorm(false);
    }
  }

  async function handleUpvoteBrainstorm(sessionId: string, responseId: string) {
    try {
      await apiRequest(`/api/community/brainstorming/${sessionId}/upvote/${responseId}`, {
        method: 'POST',
      });
      await loadEngagement(true);
    } catch {
      setError('Connect to update upvotes.');
    }
  }

  async function handleCreateQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!qaTitle.trim() || !qaBody.trim() || postingQuestion) return;
    setPostingQuestion(true);
    setError(null);
    try {
      await apiRequest('/api/community/questions', {
        method: 'POST',
        body: {
          subjectId: qaSubjectId,
          title: qaTitle.trim(),
          body: qaBody.trim(),
        },
      });
      setQaTitle('');
      setQaBody('');
      setShowAskQuestion(false);
      await loadEngagement(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to post question.');
    } finally {
      setPostingQuestion(false);
    }
  }

  async function handleSubmitAnswer(questionId: string, e: React.FormEvent) {
    e.preventDefault();
    const content = (answerDrafts[questionId] ?? '').trim();
    if (!content || postingAnswerId) return;
    setPostingAnswerId(questionId);
    setError(null);
    try {
      await apiRequest(`/api/community/questions/${questionId}/answers`, {
        method: 'POST',
        body: { body: content },
      });
      setAnswerDrafts((prev) => ({ ...prev, [questionId]: '' }));
      await loadEngagement(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit answer.');
    } finally {
      setPostingAnswerId(null);
    }
  }

  async function handleAcceptAnswer(questionId: string, answerId: string) {
    try {
      await apiRequest(`/api/community/questions/${questionId}/accept/${answerId}`, {
        method: 'POST',
      });
      await loadEngagement(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark accepted answer.');
    }
  }

  async function handleUpvoteAnswer(questionId: string, answerId: string) {
    try {
      await apiRequest(`/api/community/questions/${questionId}/answers/${answerId}/upvote`, {
        method: 'POST',
      });
      await loadEngagement(true);
    } catch {
      setError('Connect to update upvotes.');
    }
  }

  const activeChannel = channels.find((c) => c.id === activeChannelId) ?? null;
  const sessions = engagement?.brainstormingSessions ?? [];
  const activeSession =
    sessions.find((s) => s.id === selectedSessionId) ?? sessions[0] ?? null;
  const questionsList = (engagement?.classQuestions ?? []).filter(
    (q) => qaSubjectFilter === 'all' || q.subjectId === qaSubjectFilter,
  );

  if (loading && communityTab === 'chat') {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">
        Loading General Class &amp; study groups...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            General Class &amp; Learning Community
          </h1>
          <p className="text-sm text-slate-600">
            Live class discussions, daily UTME brainstorming prompts, peer Q&amp;A, and Sunday
            reflections.
          </p>
        </div>

        {/* Community Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'chat', label: 'Class Chat', icon: MessageSquare },
            {
              id: 'brainstorm',
              label: `Brainstorming (${sessions.length})`,
              icon: Sparkles,
            },
            {
              id: 'qa',
              label: `Q&A Board (${engagement?.classQuestions.length ?? 0})`,
              icon: HelpCircle,
            },
          ].map((tabItem) => {
            const Icon = tabItem.icon;
            const active = communityTab === tabItem.id;
            return (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setCommunityTab(tabItem.id as typeof communityTab)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tabItem.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {/* TAB 1: CLASS CHAT */}
      {communityTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-1.5">
            <div className="px-2 pb-2 text-xs font-semibold text-slate-500">Discussion Groups</div>
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {channels.map((ch) => {
                const selected = ch.id === activeChannelId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannelId(ch.id)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-left transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 ${
                      selected
                        ? 'bg-slate-900 text-white'
                        : 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 lg:border-transparent'
                    }`}
                  >
                    <div className="font-display text-sm font-semibold flex items-center justify-between gap-2">
                      <span>{ch.name}</span>
                      {ch.isGeneral && ch.memberIds && ch.memberIds.length > 0 && (
                        <span
                          className={`text-[11px] font-medium tabular-nums inline-flex items-center gap-1 ${
                            selected ? 'text-emerald-300' : 'text-slate-500'
                          }`}
                        >
                          <Users className="w-3 h-3" />
                          {ch.memberIds.length}
                        </span>
                      )}
                    </div>
                    <div
                      className={`hidden lg:block text-xs mt-0.5 line-clamp-1 ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {ch.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col min-h-[460px] max-h-[640px]">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  {activeChannel?.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{activeChannel?.description}</p>
              </div>
              {activeChannel?.isGeneral &&
                activeChannel.memberIds &&
                activeChannel.memberIds.length > 0 && (
                  <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                    {activeChannel.memberIds.length} member
                    {activeChannel.memberIds.length === 1 ? '' : 's'}
                  </span>
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
              {messages.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  No messages in this group yet. Start the discussion below!
                </div>
              ) : (
                messages.map((msg) => {
                  if (msg.userId === 'system-brainstorm') {
                    return (
                      <div
                        key={msg.id}
                        className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/70 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900">
                            <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                            <span>{msg.authorName || 'Brainstorming Prompt'}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCommunityTab('brainstorm')}
                            className="text-xs font-bold text-emerald-800 hover:underline"
                          >
                            Open Session →
                          </button>
                        </div>
                        <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                        </p>
                      </div>
                    );
                  }

                  if (msg.messageType === 'system' || msg.userId === 'system') {
                    return (
                      <div key={msg.id} className="flex justify-center py-0.5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/80 px-3.5 py-1 text-xs text-slate-600 text-center">
                          <span>{msg.content}</span>
                          <span className="text-[10px] text-slate-400 tabular-nums">
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  }

                  if (
                    msg.messageType === 'sunday_bible' ||
                    msg.userId === 'system-sunday-bible'
                  ) {
                    return (
                      <div
                        key={msg.id}
                        className="p-4 rounded-xl border border-amber-200 bg-amber-50/75 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                            <BookHeart className="w-4 h-4 text-amber-700 shrink-0" />
                            <span>{msg.authorName || 'Sunday Bible Passage'}</span>
                            <span className="text-amber-700/80 font-normal tabular-nums">
                              ·{' '}
                              {new Date(msg.createdAt).toLocaleDateString([], {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                          {user.role === 'admin' && (
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(msg.id)}
                              aria-label="Delete message"
                              className="p-1.5 rounded-lg text-red-600 hover:bg-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                        </p>
                      </div>
                    );
                  }

                  const isMe = msg.userId === user.id;
                  return (
                    <div
                      key={msg.id}
                      className={`p-3.5 rounded-xl border ${
                        msg.isPinned
                          ? 'bg-amber-50/70 border-amber-200'
                          : isMe
                            ? 'bg-emerald-50/50 border-emerald-200'
                            : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="text-xs text-slate-600 flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-slate-900">{msg.authorName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{msg.authorRole === 'admin' ? 'Administrator' : 'Student'}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums text-slate-500">
                            {new Date(msg.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                          {msg.isPinned && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-amber-700 font-medium">Pinned</span>
                            </>
                          )}
                        </div>

                        {user.role === 'admin' && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePinMessage(msg.id)}
                              aria-label="Pin or unpin message"
                              className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-slate-900"
                            >
                              <Pin className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(msg.id)}
                              aria-label="Delete message"
                              className="p-1.5 rounded-lg text-red-600 hover:bg-white"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                      </p>
                    </div>
                  );
                })
              )}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3 sm:p-4 border-t border-slate-200 flex items-center gap-2.5 bg-slate-50/70 rounded-b-2xl"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Message ${activeChannel?.name ?? 'group'}...`}
                maxLength={1000}
                className="flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="min-h-[44px] px-4 sm:px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-sm font-semibold flex items-center gap-1.5 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </section>
        </div>
      )}

      {/* TAB 2: SCHEDULED BRAINSTORMING SESSIONS */}
      {communityTab === 'brainstorm' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500 px-1">
              Scheduled Brainstorming Topics (Mon–Sat · 12:00 PM WAT)
            </div>
            {engagementLoading && sessions.length === 0 ? (
              <div className="py-6 text-xs text-slate-500">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="py-6 text-xs text-slate-500">
                No brainstorming sessions yet. Mon–Sat prompts launch automatically.
              </div>
            ) : (
              <div className="space-y-1.5">
                {sessions.map((s) => {
                  const selected = activeSession?.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSessionId(s.id)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        selected
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className={selected ? 'text-emerald-300 font-semibold' : 'text-emerald-700 font-semibold'}>
                          {s.subjectName}
                        </span>
                        <span className={`tabular-nums ${selected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {s.dateKey}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold mt-0.5 line-clamp-2">
                        {s.title}
                      </div>
                      <div className={`text-[11px] mt-1 tabular-nums ${selected ? 'text-slate-300' : 'text-slate-500'}`}>
                        {s.responses.length} contribution{s.responses.length === 1 ? '' : 's'}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            {!activeSession ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Select a brainstorming session on the left to contribute.
              </div>
            ) : (
              <>
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
                      {activeSession.subjectName} · {activeSession.dateKey}
                    </span>
                    <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-800 uppercase">
                      {activeSession.status}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {activeSession.title}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeSession.prompt}</p>

                  {activeSession.guidancePoints && activeSession.guidancePoints.length > 0 && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                      <div className="text-xs font-bold text-slate-900">Discussion Angles:</div>
                      <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                        {activeSession.guidancePoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {activeSession.status !== 'closed' && (
                  <form
                    onSubmit={(e) => handleSubmitBrainstormResponse(activeSession.id, e)}
                    className="space-y-2.5"
                  >
                    <textarea
                      rows={3}
                      maxLength={1500}
                      value={brainstormDraft}
                      onChange={(e) => setBrainstormDraft(e.target.value)}
                      placeholder="Share your step-by-step reasoning, worked example, or memory tip with classmates..."
                      className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={postingBrainstorm || !brainstormDraft.trim()}
                        className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{postingBrainstorm ? 'Posting...' : 'Post Contribution'}</span>
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Student &amp; Tutor Contributions ({activeSession.responses.length})
                  </div>
                  {activeSession.responses.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
                      No contributions yet. Be the first candidate to break down this topic!
                    </div>
                  ) : (
                    activeSession.responses.map((resp) => {
                      const upvoted = resp.upvotes.includes(user.id);
                      return (
                        <div
                          key={resp.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="text-slate-600">
                              <strong className="text-slate-900">{resp.authorName}</strong> ·{' '}
                              {resp.authorRole === 'admin' ? 'Administrator' : 'Candidate'} ·{' '}
                              <span className="tabular-nums">
                                {new Date(resp.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleUpvoteBrainstorm(activeSession.id, resp.id)}
                              className={`min-h-[32px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 ${
                                upvoted
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <ThumbsUp className="w-3 h-3" />
                              <span className="tabular-nums">{resp.upvotes.length}</span>
                            </button>
                          </div>
                          <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                            {resp.content}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: QUESTIONS & ANSWERS BOARD */}
      {communityTab === 'qa' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQaSubjectFilter('all')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border ${
                  qaSubjectFilter === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                All Subjects
              </button>
              {(engagement?.subjects ?? []).map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setQaSubjectFilter(subj.id)}
                  className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border ${
                    qaSubjectFilter === subj.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {subj.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAskQuestion((v) => !v)}
              className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{showAskQuestion ? 'Close Form' : 'Ask a Question'}</span>
            </button>
          </div>

          {showAskQuestion && (
            <form
              onSubmit={handleCreateQuestion}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                Post Academic Question to General Class Q&amp;A
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                  <select
                    value={qaSubjectId}
                    onChange={(e) => setQaSubjectId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm"
                  >
                    {(engagement?.subjects ?? []).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Question Title
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={180}
                    value={qaTitle}
                    onChange={(e) => setQaTitle(e.target.value)}
                    placeholder="e.g. Why do we invert the inequality sign when dividing by -2?"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Question / What You Tried
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={qaBody}
                  onChange={(e) => setQaBody(e.target.value)}
                  placeholder="Write the exact question or step where you got stuck..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={postingQuestion}
                  className="min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
                >
                  {postingQuestion ? 'Posting...' : 'Publish Question'}
                </button>
              </div>
            </form>
          )}

          {questionsList.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
              No questions posted under this filter yet. Click <strong>Ask a Question</strong> to start a study thread.
            </div>
          ) : (
            <div className="space-y-4">
              {questionsList.map((q) => {
                const canAccept = q.authorId === user.id || user.role === 'admin';
                const draftAns = answerDrafts[q.id] ?? '';
                return (
                  <article
                    key={q.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-emerald-700">{q.subjectName}</span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500">Asked by {q.authorName}</span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500 tabular-nums">
                            {new Date(q.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                          {q.title}
                        </h3>
                      </div>

                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                          q.isResolved
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {q.isResolved ? 'Solved' : 'Open'}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {q.body}
                    </p>

                    {q.answers.length > 0 && (
                      <div className="space-y-2.5 pt-2 border-t border-slate-100">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                          Answers ({q.answers.length})
                        </div>
                        {q.answers.map((ans) => {
                          const upvoted = ans.upvotes.includes(user.id);
                          return (
                            <div
                              key={ans.id}
                              className={`rounded-xl border p-3.5 space-y-2 ${
                                ans.isAccepted
                                  ? 'border-emerald-300 bg-emerald-50/60'
                                  : 'border-slate-200 bg-slate-50/60'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2 text-slate-600">
                                  <strong className="text-slate-900">{ans.authorName}</strong>
                                  <span>· {ans.authorRole === 'admin' ? 'Administrator' : 'Candidate'}</span>
                                  {ans.isAccepted && (
                                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Accepted Solution
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-1.5">
                                  {canAccept && (
                                    <button
                                      type="button"
                                      onClick={() => handleAcceptAnswer(q.id, ans.id)}
                                      className="min-h-[30px] px-2.5 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                      {ans.isAccepted ? 'Unmark Accepted' : 'Accept Answer'}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleUpvoteAnswer(q.id, ans.id)}
                                    className={`min-h-[30px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 ${
                                      upvoted
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                    }`}
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                    <span className="tabular-nums">{ans.upvotes.length}</span>
                                  </button>
                                </div>
                              </div>
                              <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                                {ans.body}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => handleSubmitAnswer(q.id, e)}
                      className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100"
                    >
                      <input
                        type="text"
                        value={draftAns}
                        onChange={(e) =>
                          setAnswerDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        maxLength={2000}
                        placeholder="Write a clear explanation or answer..."
                        className="flex-1 min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={postingAnswerId === q.id || !draftAns.trim()}
                        className="min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold shrink-0"
                      >
                        {postingAnswerId === q.id ? 'Posting...' : 'Post Answer'}
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
