import React, { useEffect, useState } from 'react';
import { Pin, Send, Trash2 } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { getBrowserSupabase } from '../lib/supabase';
import type { CommunityChannel, CommunityMessage, UserProfile } from '../types/app';

interface CommunitySectionProps {
  user: UserProfile;
}

export function CommunitySection({ user }: CommunitySectionProps) {
  const [channels, setChannels] = useState<CommunityChannel[]>([]);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [messages, setMessages] = useState<CommunityMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<{ channels: CommunityChannel[] }>('/api/community/channels')
      .then((res) => {
        setChannels(res.channels);
        if (res.channels.length > 0) {
          setActiveChannelId(res.channels[0].id);
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unable to load community groups.');
      })
      .finally(() => setLoading(false));
  }, []);

  async function fetchMessages(channelId: string) {
    try {
      const res = await apiRequest<{ messages: CommunityMessage[] }>(
        `/api/community/channels/${channelId}/messages`,
      );
      setMessages(res.messages);
    } catch {
      // Handled gracefully or via global 401 handler
    }
  }

  useEffect(() => {
    if (!activeChannelId) return;
    fetchMessages(activeChannelId);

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
            fetchMessages(activeChannelId);
          },
        )
        .subscribe();
      return () => {
        supabase.removeChannel(sub);
      };
    }

    const interval = setInterval(() => {
      fetchMessages(activeChannelId);
    }, 5000);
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
          Collaborate in the General Study Hall or join subject-specific JAMB discussion groups.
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
                  <div className="font-display text-sm font-semibold">{ch.name}</div>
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
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="font-display text-base font-bold text-slate-900">
              {activeChannel?.name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{activeChannel?.description}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {messages.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No messages in this group yet. Start the discussion below!
              </div>
            ) : (
              messages.map((msg) => {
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
