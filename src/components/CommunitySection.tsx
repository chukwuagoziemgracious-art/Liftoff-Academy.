import React, { useEffect, useState } from 'react';
import { BookHeart, Pin, Send, Trash2, Users } from 'lucide-react';
import { apiRequest, cachedApiRequest, getCachedApiData, setCachedApiData } from '../lib/api';
import { getBrowserSupabase } from '../lib/supabase';
import type { CommunityChannel, CommunityMessage, UserProfile } from '../types/app';

interface CommunitySectionProps {
  user: UserProfile;
}

export function CommunitySection({ user }: CommunitySectionProps) {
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

  const activeChannel = channels.find((c) => c.id === activeChannelId) ?? null;

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">
        Loading study groups...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-slate-900">Learning Community</h1>
        <p className="text-sm text-slate-600">
          Collaborate in the General Class or join subject-specific JAMB discussion groups.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Channel Selector */}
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

        {/* Active Chat Feed */}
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
                // WhatsApp-style centered system announcement (e.g., "[Name] joined the General Class.")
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

                // Sunday Bible Passage card in General Class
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
    </div>
  );
}
