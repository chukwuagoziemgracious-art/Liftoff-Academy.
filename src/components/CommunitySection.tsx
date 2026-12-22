import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  AtSign,
  BookHeart,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  ImagePlus,
  MessageSquare,
  Mic,
  Pin,
  Plus,
  Radio,
  Reply,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
  Timer,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { apiRequest, cachedApiRequest, getCachedApiData, setCachedApiData } from '../lib/api';
import { getBrowserSupabase } from '../lib/supabase';
import { AiMessageContent } from './AiMessageContent';
import {
  VoiceNotePendingPreview,
  VoiceNotePlayer,
  VoiceNoteRecorderControl,
  type RecordedVoiceNote,
} from './VoiceNoteControls';
import type {
  BrainstormingSession,
  ClassQuestion,
  CommunityChannel,
  CommunityMemberTagOption,
  CommunityMessage,
  Subject,
  UserProfile,
} from '../types/app';

interface CommunitySectionProps {
  user: UserProfile;
  initialChannelId?: string | null;
  onConsumedInitialChannel?: () => void;
  onActiveChannelChange?: (channelId: string | null) => void;
}

interface EngagementResponse {
  dateKey: string;
  currentClock?: { dateKey: string; dayName: string; hour: number; minute: number };
  isSunday: boolean;
  nextMorningSubject?: { subjectId: string; subjectName: string } | null;
  brainstormingSessions: BrainstormingSession[];
  classQuestions: ClassQuestion[];
  subjects: Subject[];
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image compression unavailable on this device.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.78);
        if (compressed.length > 1_100_000) {
          resolve(canvas.toDataURL('image/jpeg', 0.6));
        } else {
          resolve(compressed);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function formatCountdownSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function getGroupAvatarTone(channel: CommunityChannel): string {
  if (channel.isGeneral) {
    return 'bg-emerald-600 text-white';
  }
  const tones = [
    'bg-slate-800 text-white dark:bg-slate-700',
    'bg-indigo-600 text-white',
    'bg-sky-700 text-white',
    'bg-teal-700 text-white',
    'bg-amber-700 text-white',
    'bg-emerald-700 text-white',
  ];
  let hash = 0;
  for (let i = 0; i < channel.id.length; i += 1) {
    hash = (hash * 31 + channel.id.charCodeAt(i)) | 0;
  }
  return tones[Math.abs(hash) % tones.length];
}

function formatChatDateLabel(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function renderMessageWithMentions(text: string, isOutgoing = false): React.ReactNode {
  const tokens = text.split(/(@liftoff\s+tutor|@[A-Za-z][A-Za-z0-9_.\- ]{0,26})/gi);
  return tokens.map((part, idx) => {
    if (part.startsWith('@') && part.length > 1) {
      const isTutor = /^@liftoff\s+tutor$/i.test(part);
      return (
        <span
          key={idx}
          className={`font-semibold rounded px-1 py-0.5 ${
            isOutgoing
              ? 'bg-white/20 text-white'
              : isTutor
                ? 'bg-emerald-100 dark:bg-emerald-900/70 text-emerald-800 dark:text-emerald-200'
                : 'bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200'
          }`}
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function CommunitySection({
  user,
  initialChannelId,
  onConsumedInitialChannel,
  onActiveChannelChange,
}: CommunitySectionProps) {
  const [communityTab, setCommunityTab] = useState<'chat' | 'brainstorm' | 'qa'>('chat');

  const [channels, setChannels] = useState<CommunityChannel[]>(
    () =>
      getCachedApiData<{ channels: CommunityChannel[] }>('/api/community/channels')?.channels ?? [],
  );
  // Full-screen WhatsApp-style open chat room ID (`null` shows Groups list)
  const [openChannelId, setOpenChannelId] = useState<string | null>(initialChannelId ?? null);
  const [messagesByChannel, setMessagesByChannel] = useState<Record<string, CommunityMessage[]>>({});
  const [membersByChannel, setMembersByChannel] = useState<
    Record<string, CommunityMemberTagOption[]>
  >({});

  const [draft, setDraft] = useState('');
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [pendingVoiceNote, setPendingVoiceNote] = useState<RecordedVoiceNote | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [replyTarget, setReplyTarget] = useState<CommunityMessage | null>(null);
  const [selectedMentions, setSelectedMentions] = useState<string[]>([]);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [membersDrawerOpen, setMembersDrawerOpen] = useState(false);
  const [membersSearchQuery, setMembersSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const [sending, setSending] = useState(false);
  const [awaitingAiReply, setAwaitingAiReply] = useState(false);
  const [loading, setLoading] = useState(() => channels.length === 0);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Brainstorming (8 AM – 6 PM 50-MCQ Timed Challenge) & Q&A Board State
  const [engagement, setEngagement] = useState<EngagementResponse | null>(
    () => getCachedApiData<EngagementResponse>('/api/community/engagement') ?? null,
  );
  const [engagementLoading, setEngagementLoading] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, Record<string, number>>>({});
  const [mcqQuestionPage, setMcqQuestionPage] = useState(0);
  const [startingSessionId, setStartingSessionId] = useState<string | null>(null);
  const [submittingSessionId, setSubmittingSessionId] = useState<string | null>(null);
  const [gradingAdminId, setGradingAdminId] = useState<string | null>(null);
  const [tickNow, setTickNow] = useState(() => Date.now());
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

  // Live countdown ticker when an MCQ brainstorming challenge is running
  useEffect(() => {
    const id = window.setInterval(() => setTickNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let active = true;
    cachedApiRequest<{ channels: CommunityChannel[] }>('/api/community/channels', {
      ttlMs: 60_000,
      forceRefresh: channels.length > 0,
    })
      .then((res) => {
        if (!active) return;
        setChannels(res.channels);
        for (const ch of res.channels) {
          const cached = getCachedApiData<{ messages: CommunityMessage[] }>(
            `/api/community/channels/${ch.id}/messages`,
            120_000,
          );
          if (cached) {
            setMessagesByChannel((prev) => ({ ...prev, [ch.id]: cached.messages }));
          }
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
      for (const s of res.brainstormingSessions) {
        if (s.myAttempt?.answers) {
          setMcqAnswers((prev) => ({
            ...prev,
            [s.id]: { ...s.myAttempt!.answers, ...(prev[s.id] ?? {}) },
          }));
        }
      }
    } catch (err) {
      if (!engagement) {
        setError(
          err instanceof Error ? err.message : 'Unable to load brainstorming & Q&A discussions.',
        );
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
      setMessagesByChannel((prev) => {
        const existing = prev[channelId] ?? [];
        if (
          existing.length === res.messages.length &&
          existing[existing.length - 1]?.id === res.messages[res.messages.length - 1]?.id &&
          existing.filter((m) => m.isPinned).length ===
            res.messages.filter((m) => m.isPinned).length
        ) {
          return prev;
        }
        return { ...prev, [channelId]: res.messages };
      });
    } catch {
      // Handled gracefully offline
    }
  }

  async function fetchChannelMembers(channelId: string) {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    try {
      const res = await cachedApiRequest<{ members: CommunityMemberTagOption[] }>(
        `/api/community/channels/${channelId}/members`,
        { ttlMs: 60_000 },
      );
      setMembersByChannel((prev) => ({ ...prev, [channelId]: res.members }));
    } catch {
      // Ignore member list error offline
    }
  }

  useEffect(() => {
    if (!initialChannelId) return;
    setCommunityTab('chat');
    setOpenChannelId(initialChannelId);
    onConsumedInitialChannel?.();
  }, [initialChannelId]);

  useEffect(() => {
    onActiveChannelChange?.(communityTab === 'chat' ? openChannelId : null);
    return () => {
      onActiveChannelChange?.(null);
    };
  }, [openChannelId, communityTab]);

  useEffect(() => {
    if (!openChannelId) return;
    void fetchMessages(openChannelId);
    void fetchChannelMembers(openChannelId);

    const supabase = getBrowserSupabase();
    if (supabase) {
      const sub = supabase
        .channel(`room:${openChannelId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'community_messages',
            filter: `channel_id=eq.${openChannelId}`,
          },
          () => {
            void fetchMessages(openChannelId);
          },
        )
        .subscribe();
      return () => {
        supabase.removeChannel(sub);
      };
    }

    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      void fetchMessages(openChannelId);
    }, 5000);
    return () => clearInterval(interval);
  }, [openChannelId]);

  // Also prefetch General Class preview message on mount if not loaded
  useEffect(() => {
    const general = channels.find((c) => c.isGeneral) ?? channels[0];
    if (general && !messagesByChannel[general.id]) {
      void fetchMessages(general.id);
    }
  }, [channels.length]);

  useEffect(() => {
    if (!openChannelId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (membersDrawerOpen) {
          setMembersDrawerOpen(false);
        } else if (mentionQuery !== null) {
          setMentionQuery(null);
        } else {
          setOpenChannelId(null);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [openChannelId, lightboxImage, membersDrawerOpen, mentionQuery]);

  const activeChannel = channels.find((c) => c.id === openChannelId) ?? null;
  const activeMessages = openChannelId ? (messagesByChannel[openChannelId] ?? []) : [];
  const visibleMessages = useMemo(() => {
    const q = chatSearchQuery.trim().toLowerCase();
    if (!q) return activeMessages;
    return activeMessages.filter(
      (m) =>
        m.content.toLowerCase().includes(q) ||
        m.authorName.toLowerCase().includes(q),
    );
  }, [activeMessages, chatSearchQuery]);

  const pinnedMessages = useMemo(
    () => activeMessages.filter((m) => m.isPinned),
    [activeMessages],
  );

  const mentionCandidates = useMemo(() => {
    if (mentionQuery === null || !openChannelId) return [];
    const pool = membersByChannel[openChannelId] ?? [];
    const q = mentionQuery.toLowerCase().trim();
    if (!q) return pool.slice(0, 8);
    return pool
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.handle.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [mentionQuery, openChannelId, membersByChannel]);

  useEffect(() => {
    if (openChannelId && activeMessages.length > 0 && !chatSearchQuery) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [openChannelId, activeMessages.length, awaitingAiReply]);

  function handleDraftChange(nextValue: string, cursorPos?: number) {
    setDraft(nextValue);
    const pos = typeof cursorPos === 'number' ? cursorPos : nextValue.length;
    const beforeCursor = nextValue.slice(0, pos);
    const atMatch = beforeCursor.match(/(?:^|\s)@([A-Za-z0-9_.\- ]{0,24})$/);
    if (atMatch) {
      setMentionQuery(atMatch[1]);
    } else {
      setMentionQuery(null);
    }
  }

  function insertMentionOption(opt: CommunityMemberTagOption) {
    const tagText = opt.role === 'ai' ? '@liftoff tutor' : `@${opt.handle}`;
    const el = inputRef.current;
    const cursor = el?.selectionStart ?? draft.length;
    const beforeCursor = draft.slice(0, cursor);
    const afterCursor = draft.slice(cursor);
    const replacedBefore = beforeCursor.replace(/@([A-Za-z0-9_.\- ]{0,24})$/, `${tagText} `);
    const nextDraft = `${replacedBefore}${afterCursor}`;
    setDraft(nextDraft);
    setSelectedMentions((prev) => (prev.includes(opt.handle) ? prev : [...prev, opt.handle]));
    setMentionQuery(null);
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.setSelectionRange(replacedBefore.length, replacedBefore.length);
      }
    }, 10);
  }

  function triggerMentionPickerFromButton() {
    const el = inputRef.current;
    const needsSpace = draft.length > 0 && !draft.endsWith(' ');
    const nextDraft = `${draft}${needsSpace ? ' ' : ''}@`;
    setDraft(nextDraft);
    setMentionQuery('');
    setTimeout(() => {
      el?.focus();
    }, 10);
  }

  async function handleSelectImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please pick a valid photo (JPG, PNG, or WebP).');
      return;
    }
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setPendingVoiceNote(null);
      setPendingImage(dataUrl);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to attach photo.');
    }
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!openChannelId || (!draft.trim() && !pendingImage && !pendingVoiceNote) || sending || isRecordingVoice) return;
    const text = draft.trim();
    const mentionsToSend = selectedMentions.filter((m) =>
      text.toLowerCase().includes(`@${m.toLowerCase()}`),
    );
    const taggedAi =
      /@liftoff\s*tutor\b/i.test(text) ||
      mentionsToSend.some((m) => m.toLowerCase().includes('liftoff tutor'));
    const hasOtherTag = /@[A-Za-z0-9_.\-]+/.test(text) && !taggedAi;
    const isLiveClass = activeChannel?.activeTutorial?.status === 'live';
    const willCallAi =
      Boolean(text) &&
      (taggedAi ||
        (!hasOtherTag && /\bai\b/i.test(text)) ||
        (Boolean(isLiveClass) && user.role === 'student' && !hasOtherTag));

    const attachmentType = pendingVoiceNote ? 'audio' : pendingImage ? 'image' : undefined;
    const attachmentDataUrl = pendingVoiceNote?.dataUrl ?? pendingImage ?? undefined;

    setSending(true);
    if (willCallAi) setAwaitingAiReply(true);
    setError(null);

    try {
      const res = await apiRequest<{
        message: CommunityMessage;
        aiReply?: CommunityMessage | null;
      }>(`/api/community/channels/${openChannelId}/messages`, {
        method: 'POST',
        body: {
          content: text,
          attachmentType,
          attachmentDataUrl,
          attachmentDurationSec: pendingVoiceNote?.durationSec,
          replyToId: replyTarget?.id ?? undefined,
          mentions: mentionsToSend,
        },
      });
      setMessagesByChannel((prev) => {
        const list = prev[openChannelId] ?? [];
        const appended = res.aiReply ? [...list, res.message, res.aiReply] : [...list, res.message];
        setCachedApiData(
          `/api/community/channels/${openChannelId}/messages`,
          { messages: appended },
          false,
        );
        return { ...prev, [openChannelId]: appended };
      });
      setDraft('');
      setPendingImage(null);
      setPendingVoiceNote(null);
      setReplyTarget(null);
      setSelectedMentions([]);
      setMentionQuery(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSending(false);
      setAwaitingAiReply(false);
    }
  }

  async function handleDeleteMessage(id: string) {
    if (!openChannelId) return;
    try {
      await apiRequest(`/api/admin/community/messages/${id}`, { method: 'DELETE' });
      setMessagesByChannel((prev) => ({
        ...prev,
        [openChannelId]: (prev[openChannelId] ?? []).filter((m) => m.id !== id),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete message.');
    }
  }

  async function handlePinMessage(id: string) {
    if (!openChannelId) return;
    try {
      const res = await apiRequest<{ message: CommunityMessage }>(
        `/api/admin/community/messages/${id}/pin`,
        { method: 'PATCH' },
      );
      setMessagesByChannel((prev) => ({
        ...prev,
        [openChannelId]: (prev[openChannelId] ?? []).map((m) => (m.id === id ? res.message : m)),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update pin state.');
    }
  }

  // 8 AM - 6 PM 50-MCQ Brainstorming Actions
  async function handleStartBrainstormSession(sessionId: string) {
    setStartingSessionId(sessionId);
    setError(null);
    try {
      const res = await apiRequest<{ session: BrainstormingSession }>(
        `/api/community/brainstorming/${sessionId}/start`,
        { method: 'POST' },
      );
      setEngagement((prev) =>
        prev
          ? {
              ...prev,
              brainstormingSessions: prev.brainstormingSessions.map((s) =>
                s.id === sessionId ? res.session : s,
              ),
            }
          : prev,
      );
      setMcqQuestionPage(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start brainstorming challenge.');
    } finally {
      setStartingSessionId(null);
    }
  }

  async function handlePickMcqOption(sessionId: string, questionId: string, optionIdx: number) {
    setMcqAnswers((prev) => ({
      ...prev,
      [sessionId]: { ...(prev[sessionId] ?? {}), [questionId]: optionIdx },
    }));
    try {
      await apiRequest(`/api/community/brainstorming/${sessionId}/answer`, {
        method: 'POST',
        body: { questionId, selectedIndex: optionIdx },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sync answer — tap Submit to retry.');
    }
  }

  async function handleSubmitMcqSession(sessionId: string) {
    setSubmittingSessionId(sessionId);
    setError(null);
    try {
      const res = await apiRequest<{ session: BrainstormingSession }>(
        `/api/community/brainstorming/${sessionId}/submit`,
        {
          method: 'POST',
          body: { answers: mcqAnswers[sessionId] ?? {} },
        },
      );
      setEngagement((prev) =>
        prev
          ? {
              ...prev,
              brainstormingSessions: prev.brainstormingSessions.map((s) =>
                s.id === sessionId ? res.session : s,
              ),
            }
          : prev,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit brainstorming answers.');
    } finally {
      setSubmittingSessionId(null);
    }
  }

  async function handleAdminGradeSession(sessionId: string) {
    setGradingAdminId(sessionId);
    setError(null);
    try {
      const res = await apiRequest<{ session: BrainstormingSession }>(
        `/api/admin/community/brainstorming/${sessionId}/grade`,
        { method: 'POST' },
      );
      setEngagement((prev) =>
        prev
          ? {
              ...prev,
              brainstormingSessions: prev.brainstormingSessions.map((s) =>
                s.id === sessionId ? res.session : s,
              ),
            }
          : prev,
      );
      if (messagesByChannel['chan-general']) {
        void fetchMessages('chan-general');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to grade brainstorming challenge.');
    } finally {
      setGradingAdminId(null);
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

  const sessions = engagement?.brainstormingSessions ?? [];
  const activeSession =
    sessions.find((s) => s.id === selectedSessionId) ?? sessions[0] ?? null;
  const questionsList = (engagement?.classQuestions ?? []).filter(
    (q) => qaSubjectFilter === 'all' || q.subjectId === qaSubjectFilter,
  );

  // =====================================
  // PORTAL-FIXED FULL-SCREEN CLASS ROOM
  // =====================================
  const channelMembersList = openChannelId ? (membersByChannel[openChannelId] ?? []) : [];
  const filteredDrawerMembers = channelMembersList.filter((m) => {
    const q = membersSearchQuery.trim().toLowerCase();
    if (!q) return true;
    return m.name.toLowerCase().includes(q) || (m.subtitle ?? '').toLowerCase().includes(q);
  });

  const chatOverlay =
    communityTab === 'chat' && openChannelId && activeChannel
      ? (() => {
          const channelMembersCount =
            activeChannel.memberIds?.length ??
            channelMembersList.filter((m) => m.role !== 'ai').length;
          const liveTutorial = activeChannel.activeTutorial;
          const avatarTone = getGroupAvatarTone(activeChannel);

          let lastRenderedDate = '';

          return (
            <div className="fixed inset-0 z-50 flex flex-col bg-[#f4f6f9] dark:bg-[#070c17]">
              {/* Top App Bar */}
              <header className="pt-safe bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenChannelId(null);
                      setChatSearchOpen(false);
                      setChatSearchQuery('');
                      setMembersDrawerOpen(false);
                      setPendingVoiceNote(null);
                    }}
                    aria-label="Back to groups list"
                    className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 press-feedback"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      void fetchChannelMembers(openChannelId);
                      setMembersDrawerOpen(true);
                    }}
                    className="flex items-center gap-2.5 min-w-0 text-left rounded-xl px-1 py-0.5 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-2xl font-display font-bold flex items-center justify-center text-sm shrink-0 ${avatarTone}`}
                    >
                      {activeChannel.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate leading-tight">
                        {activeChannel.name}
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5 mt-0.5">
                        <span className="tabular-nums font-medium">
                          {channelMembersCount} {channelMembersCount === 1 ? 'member' : 'members'}
                        </span>
                        <span>·</span>
                        <span>
                          {liveTutorial?.status === 'live'
                            ? '8 PM Class Live'
                            : 'Tap for class roster'}
                        </span>
                      </p>
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setChatSearchOpen((v) => !v);
                      if (chatSearchOpen) setChatSearchQuery('');
                    }}
                    aria-label="Search chat messages"
                    className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center press-feedback"
                  >
                    <Search className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      void fetchChannelMembers(openChannelId);
                      setMembersDrawerOpen(true);
                    }}
                    aria-label="View class members"
                    className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center press-feedback"
                  >
                    <Users className="w-4 h-4" />
                  </button>

                  {sessions[0] && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenChannelId(null);
                        setCommunityTab('brainstorm');
                      }}
                      className="min-h-[36px] px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hidden sm:inline-flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>8 AM Brainstorming</span>
                    </button>
                  )}
                </div>
              </header>

              {/* Live 8:00 PM Class Strip (when active in this subject group) */}
              {liveTutorial && liveTutorial.status === 'live' && (
                <div className="px-4 sm:px-6 py-2 bg-emerald-600 text-white text-xs flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <Radio className="w-3.5 h-3.5 animate-pulse shrink-0" />
                    <span className="truncate font-semibold">
                      8 PM Live Class: {liveTutorial.topicTitle}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-100 shrink-0 hidden sm:inline">
                    Post any question to ask LiftOff Tutor
                  </span>
                </div>
              )}

              {/* Search Strip */}
              {chatSearchOpen && (
                <div className="px-4 sm:px-6 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2.5 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="search"
                    autoFocus
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    placeholder="Search messages or classmates..."
                    className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                  {chatSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setChatSearchQuery('')}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}

              {/* Pinned Message Banner */}
              {pinnedMessages.length > 0 && (
                <div className="px-4 sm:px-6 py-2 bg-amber-50/95 dark:bg-amber-950/60 border-b border-amber-200/80 dark:border-amber-900/60 flex items-center gap-2 text-xs text-amber-950 dark:text-amber-200 shrink-0">
                  <Pin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="truncate font-medium">
                    <strong>Pinned · {pinnedMessages[pinnedMessages.length - 1].authorName}:</strong>{' '}
                    {pinnedMessages[pinnedMessages.length - 1].content}
                  </span>
                </div>
              )}

              {error && (
                <div className="px-4 sm:px-6 py-2 bg-rose-600 text-white text-xs font-semibold flex items-center justify-between shrink-0">
                  <span>{error}</span>
                  <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Scrollable Messages Area */}
              <div className="flex-1 overflow-y-auto touch-scroll px-3 sm:px-6 py-4 space-y-2.5">
                <div className="mx-auto w-full max-w-4xl space-y-2.5">
                  {visibleMessages.length === 0 ? (
                    <div className="my-14 mx-auto max-w-md surface-card rounded-3xl p-7 text-center space-y-3">
                      <div
                        className={`mx-auto w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-lg ${avatarTone}`}
                      >
                        {activeChannel.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')
                          .toUpperCase()}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {activeChannel.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {chatSearchQuery
                          ? 'No messages matched your search.'
                          : activeChannel.isGeneral
                            ? 'Share study updates, send question photos or voice notes, or tag @liftoff tutor anytime.'
                            : `Your ${activeChannel.name} class and nightly 8 PM cooperative tutorials happen right here. Send a message, photo, or voice note to begin.`}
                      </p>
                    </div>
                  ) : (
                    visibleMessages.map((msg) => {
                      const dayLabel = formatChatDateLabel(msg.createdAt);
                      const showDateChip = dayLabel && dayLabel !== lastRenderedDate;
                      if (dayLabel) lastRenderedDate = dayLabel;

                      const dateChip = showDateChip ? (
                        <div key={`date-${msg.id}`} className="flex justify-center py-2">
                          <span className="rounded-full bg-slate-200/75 dark:bg-slate-800/90 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                            {dayLabel}
                          </span>
                        </div>
                      ) : null;

                      if (msg.messageType === 'system' || msg.userId === 'system') {
                        return (
                          <React.Fragment key={msg.id}>
                            {dateChip}
                            <div className="flex justify-center py-1">
                              <div className="inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 px-3.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 text-center">
                                <span>{msg.content}</span>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }

                      if (msg.messageType === 'sunday_bible' || msg.userId === 'system-sunday-bible') {
                        return (
                          <React.Fragment key={msg.id}>
                            {dateChip}
                            <div className="mx-auto max-w-xl p-4 sm:p-5 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/45 space-y-2">
                              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
                                <div className="flex items-center gap-2">
                                  <BookHeart className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                                  <span>{msg.authorName || 'Sunday Bible Passage'}</span>
                                </div>
                                {user.role === 'admin' && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteMessage(msg.id)}
                                    aria-label="Delete message"
                                    className="p-1 rounded hover:bg-black/10 text-rose-600 dark:text-rose-400"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                              <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                                {msg.content}
                              </p>
                            </div>
                          </React.Fragment>
                        );
                      }

                      if (msg.messageType === 'brainstorm_results' || msg.userId === 'system-brainstorm') {
                        const isResults = msg.messageType === 'brainstorm_results';
                        return (
                          <React.Fragment key={msg.id}>
                            {dateChip}
                            <div
                              className={`mx-auto max-w-xl p-4 rounded-2xl border space-y-2 ${
                                isResults
                                  ? 'border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900'
                                  : 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/90 dark:bg-emerald-950/45'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                                  {isResults ? (
                                    <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                                  ) : (
                                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  )}
                                  <span>{msg.authorName || 'Daily Brainstorming'}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenChannelId(null);
                                    setCommunityTab('brainstorm');
                                  }}
                                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                                >
                                  {isResults ? 'View Rankings' : 'Open 50 MCQs'}
                                </button>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                                {msg.content}
                              </p>
                            </div>
                          </React.Fragment>
                        );
                      }

                      const isAiTutor = msg.messageType === 'ai_tutor' || msg.userId === 'liftoff-tutor-ai';
                      const isMe = msg.userId === user.id;
                      const isAudio =
                        msg.attachmentType === 'audio' ||
                        Boolean(msg.attachmentDataUrl?.startsWith('data:audio/'));
                      const isImage = Boolean(msg.attachmentDataUrl) && !isAudio;
                      const isDefaultAudioCaption = isAudio && /^Voice note(\s*\(\d+:\d+\))?$/i.test(msg.content);

                      return (
                        <React.Fragment key={msg.id}>
                          {dateChip}
                          <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div
                              className={`group relative max-w-[88%] sm:max-w-[74%] rounded-2xl px-3.5 py-2.5 border ${
                                isMe
                                  ? 'bg-emerald-600 border-emerald-600 text-white rounded-tr-xs shadow-xs'
                                  : isAiTutor
                                    ? 'bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/50 dark:to-slate-900 border-emerald-200/90 dark:border-emerald-800/80 text-slate-900 dark:text-slate-100 rounded-tl-xs shadow-xs'
                                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-xs shadow-xs'
                              }`}
                            >
                              {/* Author + Role + Actions */}
                              <div className="flex items-center justify-between gap-3 mb-1">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {isAiTutor && (
                                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  )}
                                  <span
                                    className={`text-xs font-bold truncate ${
                                      isMe
                                        ? 'text-emerald-50'
                                        : isAiTutor
                                          ? 'text-emerald-800 dark:text-emerald-300'
                                          : 'text-slate-900 dark:text-slate-100'
                                    }`}
                                  >
                                    {isMe ? 'You' : msg.authorName}
                                  </span>
                                  {msg.authorRole === 'admin' && !isAiTutor && (
                                    <span
                                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                                        isMe
                                          ? 'bg-white/20 text-white'
                                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                      }`}
                                    >
                                      Admin
                                    </span>
                                  )}
                                  {isAiTutor && (
                                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-600 text-white">
                                      AI Tutor
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-0.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setReplyTarget(msg);
                                      inputRef.current?.focus();
                                    }}
                                    aria-label="Reply to message"
                                    className={`p-1 rounded-lg transition-colors ${
                                      isMe
                                        ? 'text-emerald-100 hover:bg-white/15'
                                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'
                                    }`}
                                  >
                                    <Reply className="w-3.5 h-3.5" />
                                  </button>
                                  {user.role === 'admin' && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handlePinMessage(msg.id)}
                                        aria-label="Pin message"
                                        className={`p-1 rounded-lg transition-colors ${
                                          isMe
                                            ? 'text-emerald-100 hover:bg-white/15'
                                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                      >
                                        <Pin className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteMessage(msg.id)}
                                        aria-label="Delete message"
                                        className={`p-1 rounded-lg transition-colors ${
                                          isMe
                                            ? 'text-emerald-100 hover:bg-white/15'
                                            : 'text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60'
                                        }`}
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>

                              {/* Quoted Reply Block */}
                              {msg.replyToExcerpt && (
                                <div
                                  className={`mb-2 rounded-xl px-3 py-1.5 text-xs ${
                                    isMe
                                      ? 'bg-black/15 text-emerald-50'
                                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  <div className={`font-bold ${isMe ? 'text-white' : 'text-emerald-700 dark:text-emerald-400'}`}>
                                    {msg.replyToAuthor || 'Reply'}
                                  </div>
                                  <div className="truncate opacity-90">{msg.replyToExcerpt}</div>
                                </div>
                              )}

                              {/* Inline Voice Note Player */}
                              {isAudio && msg.attachmentDataUrl && (
                                <div className="my-1">
                                  <VoiceNotePlayer
                                    id={msg.id}
                                    src={msg.attachmentDataUrl}
                                    durationHintSec={msg.attachmentDurationSec}
                                    variant={isMe ? 'outgoing' : 'incoming'}
                                  />
                                </div>
                              )}

                              {/* Attached Image */}
                              {isImage && msg.attachmentDataUrl && (
                                <button
                                  type="button"
                                  onClick={() => setLightboxImage(msg.attachmentDataUrl!)}
                                  className="mb-2 block rounded-xl overflow-hidden border border-black/10 dark:border-white/10 max-w-xs"
                                >
                                  <img
                                    src={msg.attachmentDataUrl}
                                    alt="Shared study attachment"
                                    className="max-h-64 w-full object-cover"
                                  />
                                </button>
                              )}

                              {/* Content */}
                              {!isDefaultAudioCaption &&
                                (isAiTutor ? (
                                  <div className="text-sm leading-relaxed">
                                    <AiMessageContent text={msg.content} />
                                  </div>
                                ) : (
                                  <p className="text-sm whitespace-pre-wrap leading-relaxed break-words">
                                    {renderMessageWithMentions(msg.content, isMe)}
                                  </p>
                                ))}

                              <div
                                className={`mt-1 flex items-center justify-end gap-1.5 text-[10px] tabular-nums ${
                                  isMe ? 'text-emerald-100/85' : 'text-slate-400 dark:text-slate-500'
                                }`}
                              >
                                {msg.isPinned && <Pin className="w-2.5 h-2.5 text-amber-400" />}
                                <span>
                                  {new Date(msg.createdAt).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })
                  )}

                  {awaitingAiReply && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-tl-xs bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span>LiftOff Tutor is replying...</span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Bottom Composer */}
              <footer className="relative pb-safe bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 px-3 sm:px-6 pt-2.5 pb-2.5 shrink-0">
                <div className="mx-auto w-full max-w-4xl space-y-2">
                  {/* Instant Mention Picker */}
                  {mentionCandidates.length > 0 && (
                    <div className="absolute bottom-full left-3 right-3 sm:left-auto sm:right-auto sm:w-96 mb-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden z-20">
                      <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span>Tag classmate or @liftoff tutor</span>
                        <button
                          type="button"
                          onClick={() => setMentionQuery(null)}
                          className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                        >
                          Close
                        </button>
                      </div>
                      <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                        {mentionCandidates.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => insertMentionOption(opt)}
                            className="w-full px-3.5 py-2.5 text-left hover:bg-emerald-50/70 dark:hover:bg-slate-800 flex items-center gap-2.5"
                          >
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                                opt.role === 'ai'
                                  ? 'bg-emerald-600 text-white'
                                  : opt.role === 'admin'
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                              }`}
                            >
                              {opt.role === 'ai' ? <Sparkles className="w-4 h-4" /> : opt.name[0]?.toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {opt.role === 'ai' ? '@liftoff tutor' : opt.name}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {opt.subtitle || (opt.role === 'admin' ? 'Administrator' : 'Candidate')}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Reply Preview Strip */}
                  {replyTarget && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-emerald-700 dark:text-emerald-400">
                          Replying to {replyTarget.authorName}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300 truncate">
                          {replyTarget.content}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReplyTarget(null)}
                        aria-label="Cancel reply"
                        className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Image Preview */}
                  {pendingImage && (
                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                      <img
                        src={pendingImage}
                        alt="Attachment preview"
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Photo ready
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Tag @liftoff tutor to ask the AI to solve it.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPendingImage(null)}
                        aria-label="Remove attached photo"
                        className="p-2 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Recorded Voice Note Preview */}
                  {pendingVoiceNote && (
                    <VoiceNotePendingPreview
                      note={pendingVoiceNote}
                      onRemove={() => setPendingVoiceNote(null)}
                    />
                  )}

                  <form onSubmit={handleSend} className="flex items-end gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSelectImage}
                      className="hidden"
                    />

                    {!isRecordingVoice && (
                      <>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          aria-label="Attach photo"
                          className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center shrink-0 press-feedback"
                        >
                          <ImagePlus className="w-5 h-5" />
                        </button>

                        <button
                          type="button"
                          onClick={triggerMentionPickerFromButton}
                          aria-label="Tag @liftoff tutor or classmate"
                          className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-700 flex items-center justify-center shrink-0 press-feedback"
                        >
                          <AtSign className="w-5 h-5" />
                        </button>

                        <textarea
                          ref={inputRef}
                          rows={1}
                          maxLength={1500}
                          value={draft}
                          onChange={(e) => handleDraftChange(e.target.value, e.target.selectionStart)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              void handleSend(e);
                            }
                          }}
                          placeholder={
                            pendingVoiceNote
                              ? 'Add optional caption...'
                              : liveTutorial?.status === 'live'
                                ? 'Ask a question in the live 8 PM class...'
                                : `Message ${activeChannel.name}...`
                          }
                          className="flex-1 min-h-[44px] max-h-28 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white dark:focus:bg-slate-800"
                        />
                      </>
                    )}

                    {/* Show Mic recorder when composer is idle OR recording is active */}
                    {(isRecordingVoice || (!draft.trim() && !pendingImage && !pendingVoiceNote)) ? (
                      <VoiceNoteRecorderControl
                        disabled={sending}
                        onRecordingStateChange={setIsRecordingVoice}
                        onRecorded={(note) => {
                          setPendingImage(null);
                          setPendingVoiceNote(note);
                          setError(null);
                        }}
                        onError={(msg) => setError(msg)}
                      />
                    ) : (
                      <button
                        type="submit"
                        disabled={sending}
                        aria-label="Send message"
                        className="w-11 h-11 sm:w-auto sm:px-5 rounded-full sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm font-semibold flex items-center justify-center gap-1.5 shrink-0 press-feedback"
                      >
                        <Send className="w-4 h-4" />
                        <span className="hidden sm:inline">Send</span>
                      </button>
                    )}
                  </form>
                </div>
              </footer>

              {/* Class Roster / Members Slide-Over Sheet */}
              {membersDrawerOpen && (
                <div
                  className="fixed inset-0 z-[55] bg-slate-950/50 backdrop-blur-xs flex justify-end"
                  onClick={() => setMembersDrawerOpen(false)}
                >
                  <aside
                    className="w-full max-w-sm bg-white dark:bg-slate-900 h-full flex flex-col border-l border-slate-200 dark:border-slate-800 shadow-2xl pt-safe pb-safe"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {activeChannel.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {channelMembersCount} enrolled {channelMembersCount === 1 ? 'member' : 'members'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMembersDrawerOpen(false)}
                        aria-label="Close members list"
                        className="w-9 h-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                        <Search className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="search"
                          value={membersSearchQuery}
                          onChange={(e) => setMembersSearchQuery(e.target.value)}
                          placeholder="Find a classmate..."
                          className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                      {filteredDrawerMembers.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                          No matching members found.
                        </div>
                      ) : (
                        filteredDrawerMembers.map((member) => (
                          <div
                            key={member.id}
                            className="px-5 py-3 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                                  member.role === 'ai'
                                    ? 'bg-emerald-600 text-white'
                                    : member.role === 'admin'
                                      ? 'bg-amber-600 text-white'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {member.role === 'ai' ? (
                                  <Sparkles className="w-4 h-4" />
                                ) : (
                                  member.name[0]?.toUpperCase()
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                  {member.name}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {member.subtitle || (member.role === 'admin' ? 'Administrator' : 'Candidate')}
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                insertMentionOption(member);
                                setMembersDrawerOpen(false);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0"
                            >
                              @Tag
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </aside>
                </div>
              )}

              {/* Image Lightbox */}
              {lightboxImage && (
                <div
                  className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
                  onClick={() => setLightboxImage(null)}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxImage(null)}
                    aria-label="Close image preview"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <img
                    src={lightboxImage}
                    alt="Full-size study photo"
                    className="max-w-full max-h-[88vh] rounded-xl object-contain"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )}
            </div>
          );
        })()
      : null;

  if (loading && communityTab === 'chat' && !chatOverlay) {
    return (
      <div className="surface-card rounded-3xl p-8 space-y-3 animate-pulse">
        <div className="h-5 w-48 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-14 w-full rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
        <div className="h-14 w-full rounded-2xl bg-slate-100 dark:bg-slate-800/70" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {chatOverlay && typeof document !== 'undefined'
        ? createPortal(chatOverlay, document.body)
        : null}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Classes &amp; Community
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Your enrolled subject classes, nightly 8 PM live sessions, voice notes, and daily brainstorming.
          </p>
        </div>

        {/* Clean Segmented Mode Switcher */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70">
          {[
            { id: 'chat', label: `Classes (${channels.length})`, icon: MessageSquare },
            { id: 'brainstorm', label: `Brainstorming`, icon: Sparkles },
            { id: 'qa', label: `Q&A (${engagement?.classQuestions.length ?? 0})`, icon: HelpCircle },
          ].map((tabItem) => {
            const Icon = tabItem.icon;
            const active = communityTab === tabItem.id;
            return (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => setCommunityTab(tabItem.id as typeof communityTab)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tabItem.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && !chatOverlay && (
        <div className="bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-2xl px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* TAB 1: SUBJECT & GENERAL CLASS DIRECTORY */}
      {communityTab === 'chat' && (
        <div className="surface-card rounded-3xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Enrolled Study Classes
            </span>
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              8 PM tutorials run inside each subject class
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {channels.map((ch) => {
              const cachedList = messagesByChannel[ch.id] ?? [];
              const lastMsg = cachedList[cachedList.length - 1];
              const memberCount = ch.memberIds?.length ?? 0;
              const isLiveNow = ch.activeTutorial?.status === 'live';
              const lastMsgIsAudio = lastMsg?.attachmentType === 'audio';
              const avatarTone = getGroupAvatarTone(ch);

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setOpenChannelId(ch.id)}
                  className="w-full min-h-[76px] px-4 sm:px-5 py-3.5 text-left hover:bg-slate-50/90 dark:hover:bg-slate-800/50 transition-colors flex items-center gap-3.5 press-feedback"
                >
                  <div className="relative shrink-0">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-sm ${avatarTone}`}
                    >
                      {ch.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </div>
                    {isLiveNow && (
                      <span
                        title="8 PM class live now"
                        className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 animate-pulse"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-display text-[15px] font-bold text-slate-900 dark:text-white truncate">
                          {ch.name}
                        </span>
                        {isLiveNow && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                            <Radio className="w-2.5 h-2.5" />
                            LIVE
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                        {lastMsg
                          ? new Date(lastMsg.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : ''}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1">
                        {lastMsg ? (
                          lastMsgIsAudio ? (
                            <>
                              <Mic className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span className="truncate">
                                {lastMsg.authorName}: {lastMsg.content}
                              </span>
                            </>
                          ) : (
                            <span className="truncate">
                              {lastMsg.authorName}: {lastMsg.content}
                            </span>
                          )
                        ) : (
                          ch.description
                        )}
                      </p>

                      {memberCount > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                          <Users className="w-3 h-3" />
                          {memberCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: DAILY 8:00 AM - 6:00 PM 50-MCQ BRAINSTORMING CHALLENGE */}
      {communityTab === 'brainstorm' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
              Daily 8:00 AM Brainstorming (50 MCQs · 1 Hour · Marked 6:00 PM WAT)
            </div>
            {engagementLoading && sessions.length === 0 ? (
              <div className="py-6 text-xs text-slate-500 dark:text-slate-400">
                Loading challenges...
              </div>
            ) : sessions.length === 0 ? (
              <div className="py-6 text-xs text-slate-600 dark:text-slate-400">
                {engagement?.isSunday
                  ? 'Sunday is a rest day. Next 50-MCQ Brainstorming starts Monday at 8:00 AM WAT.'
                  : 'Today’s 50-question Brainstorming Challenge opens at 8:00 AM WAT on last night’s tutorial subject.'}
              </div>
            ) : (
              <div className="space-y-1.5">
                {sessions.map((s) => {
                  const selected = activeSession?.id === s.id;
                  const count = s.questions?.length ?? s.questionCount ?? 50;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedSessionId(s.id);
                        setMcqQuestionPage(0);
                      }}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        selected
                          ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={
                            selected
                              ? 'text-emerald-300 dark:text-emerald-100 font-semibold'
                              : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                          }
                        >
                          {s.subjectName}
                        </span>
                        <span
                          className={`tabular-nums ${
                            selected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {s.dateKey}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold mt-0.5 line-clamp-2">
                        {s.title}
                      </div>
                      <div
                        className={`text-[11px] mt-1 tabular-nums ${
                          selected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {s.mode === 'mcq_timed'
                          ? `${count} MCQs · ${s.status === 'closed' ? 'Marked 6 PM' : 'Open until 6 PM'}`
                          : `${s.responses.length} contributions`}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            {!activeSession ? (
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Select a brainstorming challenge on the left.
              </div>
            ) : activeSession.mode === 'mcq_timed' ? (
              (() => {
                const questions = activeSession.questions ?? [];
                const myAttempt = activeSession.myAttempt;
                const localPicked = {
                  ...(myAttempt?.answers ?? {}),
                  ...(mcqAnswers[activeSession.id] ?? {}),
                };
                const answeredCount = Object.keys(localPicked).length;
                const remainingSecs = myAttempt?.mustEndAt
                  ? Math.max(0, Math.floor((Date.parse(myAttempt.mustEndAt) - tickNow) / 1000))
                  : (activeSession.durationMinutes ?? 60) * 60;
                const PER_PAGE = 10;
                const totalPages = Math.max(1, Math.ceil(questions.length / PER_PAGE));
                const page = Math.min(mcqQuestionPage, totalPages - 1);
                const pageQuestions = questions.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

                return (
                  <div className="space-y-5">
                    {/* Header */}
                    <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                          {activeSession.subjectName} · {activeSession.dateKey} · Replaces Assignments
                        </span>
                        <span
                          className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                            activeSession.status === 'closed'
                              ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                              : 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          {activeSession.status === 'closed'
                            ? 'Marked at 6:00 PM'
                            : 'Live Window (8 AM–6 PM WAT)'}
                        </span>
                      </div>

                      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {activeSession.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {activeSession.prompt}
                      </p>

                      {user.role === 'admin' && activeSession.status !== 'closed' && (
                        <div className="pt-1">
                          <button
                            type="button"
                            disabled={gradingAdminId === activeSession.id}
                            onClick={() => handleAdminGradeSession(activeSession.id)}
                            className="min-h-[36px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                          >
                            {gradingAdminId === activeSession.id
                              ? 'Grading & Posting...'
                              : 'Admin: Mark & Post Scoreboard Now'}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* State A: Closed / Marked at 6 PM */}
                    {activeSession.status === 'closed' ? (
                      <div className="space-y-5">
                        {myAttempt && myAttempt.score !== null && (
                          <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                                Your Official 6:00 PM Score
                              </div>
                              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                                {myAttempt.score} / {myAttempt.totalQuestions}
                              </div>
                            </div>
                            <div className="text-xs text-slate-700 dark:text-slate-300">
                              Full scoreboard posted to General Class at 6:00 PM WAT.
                            </div>
                          </div>
                        )}

                        {activeSession.rankings && activeSession.rankings.length > 0 && (
                          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2.5">
                            <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                              <Trophy className="w-4 h-4 text-amber-500" />
                              <span>Official Group Scoreboard</span>
                            </div>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                              {activeSession.rankings.map((r, idx) => {
                                const displayRank = r.rank ?? idx + 1;
                                return (
                                <div
                                  key={`${displayRank}-${r.userId ?? r.studentName}`}
                                  className="py-2 flex items-center justify-between text-xs sm:text-sm tabular-nums"
                                >
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                                    #{displayRank} {r.studentName}
                                  </span>
                                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                    {r.score}/{r.totalQuestions} ({r.percentage}%)
                                  </span>
                                </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        <div className="space-y-3">
                          <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            Answer Key &amp; Step-by-Step Explanations ({questions.length} Questions)
                          </div>
                          {questions.map((q, idx) => {
                            const picked = myAttempt?.answers[q.id];
                            const hasKey = typeof q.correctIndex === 'number';
                            return (
                              <div
                                key={q.id}
                                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-4 space-y-2 text-xs sm:text-sm"
                              >
                                <div className="font-bold text-slate-900 dark:text-white">
                                  Q{idx + 1}. {q.questionText}
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs">
                                  {typeof picked === 'number' && (
                                    <span
                                      className={`rounded px-2 py-0.5 font-semibold ${
                                        hasKey && picked === q.correctIndex
                                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                          : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                                      }`}
                                    >
                                      Your pick: {String.fromCharCode(65 + picked)}
                                    </span>
                                  )}
                                  {hasKey && (
                                    <span className="rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 font-bold">
                                      Correct: {String.fromCharCode(65 + q.correctIndex!)}.{' '}
                                      {q.options[q.correctIndex!]}
                                    </span>
                                  )}
                                </div>
                                {q.explanation && (
                                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {q.explanation}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : !myAttempt ? (
                      /* State B: Ready to Start 1-Hour 50-MCQ Session */
                      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-6 space-y-4 text-center">
                        <Timer className="w-10 h-10 text-emerald-700 dark:text-emerald-400 mx-auto" />
                        <div className="space-y-1">
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {questions.length} MCQs Ready · 1 Hour Timed Challenge
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                            Tap options freely within your 60-minute window anytime before 6:00 PM WAT. At 6:00 PM, all submissions are marked and scored in General Class.
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={startingSessionId === activeSession.id}
                          onClick={() => handleStartBrainstormSession(activeSession.id)}
                          className="min-h-[46px] px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2"
                        >
                          <Clock className="w-4 h-4" />
                          <span>
                            {startingSessionId === activeSession.id
                              ? 'Starting Timer...'
                              : 'Start 1-Hour Challenge Now'}
                          </span>
                        </button>
                      </div>
                    ) : myAttempt.submittedAt || remainingSecs <= 0 ? (
                      /* State C: Submitted, Waiting for 6 PM Group Marking */
                      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 p-6 space-y-3 text-center">
                        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          Answers Submitted ({Object.keys(myAttempt.answers).length}/
                          {questions.length})
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                          Your responses are locked in. Marking, group leaderboard rankings, and answer keys will be published in General Class at 6:00 PM WAT.
                        </p>
                      </div>
                    ) : (
                      /* State D: Active 1-Hour 50-MCQ Session */
                      <div className="space-y-4">
                        <div className="sticky top-16 z-10 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-emerald-900 dark:text-emerald-300 tabular-nums">
                              <Timer className="w-4 h-4" />
                              {formatCountdownSeconds(remainingSecs)} left
                            </span>
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                              Answered {answeredCount}/{questions.length}
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={submittingSessionId === activeSession.id}
                            onClick={() => handleSubmitMcqSession(activeSession.id)}
                            className="min-h-[38px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          >
                            {submittingSessionId === activeSession.id
                              ? 'Submitting...'
                              : 'Submit Final Answers'}
                          </button>
                        </div>

                        {/* Question Page Switcher */}
                        <div className="flex flex-wrap gap-1.5">
                          {Array.from({ length: totalPages }).map((_, pIdx) => (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => setMcqQuestionPage(pIdx)}
                              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold border ${
                                page === pIdx
                                  ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              Q{pIdx * PER_PAGE + 1}–{Math.min(questions.length, (pIdx + 1) * PER_PAGE)}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-4">
                          {pageQuestions.map((q, localIdx) => {
                            const globalIdx = page * PER_PAGE + localIdx;
                            const chosen = localPicked[q.id];
                            return (
                              <div
                                key={q.id}
                                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 space-y-2.5"
                              >
                                <div className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                                  {globalIdx + 1}. {q.questionText}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {q.options.map((opt, optIdx) => {
                                    const active = chosen === optIdx;
                                    return (
                                      <button
                                        key={optIdx}
                                        type="button"
                                        onClick={() =>
                                          handlePickMcqOption(activeSession.id, q.id, optIdx)
                                        }
                                        className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs sm:text-sm transition ${
                                          active
                                            ? 'border-emerald-600 bg-emerald-600 text-white font-semibold'
                                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                      >
                                        <span className="font-bold mr-1.5">
                                          {String.fromCharCode(65 + optIdx)}.
                                        </span>
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()
            ) : (
              /* Fallback Discussion Session */
              <>
                <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                      {activeSession.subjectName} · {activeSession.dateKey}
                    </span>
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                      {activeSession.status}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {activeSession.title}
                  </h2>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeSession.prompt}
                  </p>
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
                      placeholder="Share your step-by-step reasoning or memory tip..."
                      className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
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
                  {activeSession.responses.map((resp) => {
                    const upvoted = resp.upvotes.includes(user.id);
                    return (
                      <div
                        key={resp.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="text-slate-600 dark:text-slate-400">
                            <strong className="text-slate-900 dark:text-white">
                              {resp.authorName}
                            </strong>{' '}
                            · {new Date(resp.createdAt).toLocaleString()}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleUpvoteBrainstorm(activeSession.id, resp.id)}
                            className={`min-h-[32px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 ${
                              upvoted
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            <span className="tabular-nums">{resp.upvotes.length}</span>
                          </button>
                        </div>
                        <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {resp.content}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: QUESTIONS & ANSWERS BOARD */}
      {communityTab === 'qa' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQaSubjectFilter('all')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border ${
                  qaSubjectFilter === 'all'
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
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
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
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
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Post Academic Question to General Class Q&amp;A
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={qaSubjectId}
                    onChange={(e) => setQaSubjectId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  >
                    {(engagement?.subjects ?? []).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Question Title
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={180}
                    value={qaTitle}
                    onChange={(e) => setQaTitle(e.target.value)}
                    placeholder="e.g. Why do we invert the inequality sign when dividing by -2?"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Question / What You Tried
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={qaBody}
                  onChange={(e) => setQaBody(e.target.value)}
                  placeholder="Write the exact question or step where you got stuck..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={postingQuestion}
                  className="min-h-[44px] px-5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 text-white text-sm font-semibold"
                >
                  {postingQuestion ? 'Posting...' : 'Publish Question'}
                </button>
              </div>
            </form>
          )}

          {questionsList.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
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
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            {q.subjectName}
                          </span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            Asked by {q.authorName}
                          </span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {new Date(q.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                          {q.title}
                        </h3>
                      </div>

                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                          q.isResolved
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                        }`}
                      >
                        {q.isResolved ? 'Solved' : 'Open'}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {q.body}
                    </p>

                    {q.answers.length > 0 && (
                      <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                          Answers ({q.answers.length})
                        </div>
                        {q.answers.map((ans) => {
                          const upvoted = ans.upvotes.includes(user.id);
                          return (
                            <div
                              key={ans.id}
                              className={`rounded-xl border p-3.5 space-y-2 ${
                                ans.isAccepted
                                  ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/40'
                                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                  <strong className="text-slate-900 dark:text-white">
                                    {ans.authorName}
                                  </strong>
                                  <span>
                                    · {ans.authorRole === 'admin' ? 'Administrator' : 'Candidate'}
                                  </span>
                                  {ans.isAccepted && (
                                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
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
                                      className="min-h-[30px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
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
                                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                    <span className="tabular-nums">{ans.upvotes.length}</span>
                                  </button>
                                </div>
                              </div>
                              <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                                {ans.body}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => handleSubmitAnswer(q.id, e)}
                      className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100 dark:border-slate-800"
                    >
                      <input
                        type="text"
                        value={draftAns}
                        onChange={(e) =>
                          setAnswerDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        maxLength={2000}
                        placeholder="Write a clear explanation or answer..."
                        className="flex-1 min-h-[42px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={postingAnswerId === q.id || !draftAns.trim()}
                        className="min-h-[42px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold shrink-0"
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
