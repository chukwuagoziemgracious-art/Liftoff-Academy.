import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Headphones,
  Layers,
  MapPin,
  Sparkles,
  StickyNote,
  Users,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { ApiError, apiRequest, cachedApiRequest, getCachedApiData } from '../lib/api';
import {
  downloadOfflineBundle,
  getLocalNovelProgress,
  getOfflineBundle,
  queueOfflineAction,
  saveLocalNovelProgress,
} from '../lib/offlineDb';
import type { NovelReaderProgress, PrescribedNovel } from '../types/app';

interface NativeSpeechPlugin {
  speak(options: { text: string; language?: string; rate?: number }): Promise<void>;
  stop(): Promise<void>;
  addListener(eventName: 'speechFinished', listener: (event: { failed: boolean }) => void): Promise<{ remove: () => Promise<void> }>;
}
const NativeSpeech = registerPlugin<NativeSpeechPlugin>('NativeSpeech');

export function NovelStudySection({
  selectedSubjectIds,
  onLaunchNovelDrill,
  onQueuedOfflineAction,
}: {
  selectedSubjectIds: string[];
  onLaunchNovelDrill: () => void;
  onQueuedOfflineAction: () => Promise<void>;
}) {
  const [novel, setNovel] = useState<PrescribedNovel | null>(null);
  const [progress, setProgress] = useState<NovelReaderProgress>({
    lastChapterId: null,
    scrollPercent: 0,
    bookmarkedChapterIds: [],
    notesByChapter: {},
    updatedAt: '',
  });
  const [novelQuestionCount, setNovelQuestionCount] = useState(0);
  const [activeTab, setActiveTab] = useState<'reader' | 'characters' | 'themes' | 'settings'>('reader');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [sepiaMode, setSepiaMode] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingNote, setSavingNote] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  const [offlineCached, setOfflineCached] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);
  const [scrollProgressPct, setScrollProgressPct] = useState(0);
  const readerRef = useRef<HTMLDivElement | null>(null);
  const scrollSaveTimerRef = useRef<number | null>(null);
  const restoredChapterRef = useRef<string | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let removeListener: (() => Promise<void>) | undefined;
    void NativeSpeech.addListener('speechFinished', ({ failed }) => {
      setSpeaking(false);
      if (failed) setStatusNotice('Android speech playback stopped unexpectedly. Check your text-to-speech engine.');
    }).then((handle) => {
      removeListener = () => handle.remove();
    }).catch(() => undefined);
    return () => { if (removeListener) void removeListener(); };
  }, []);

  useEffect(() => {
    let active = true;
    const applyNovelResponse = (
      res: {
        novel: PrescribedNovel;
        progress: NovelReaderProgress;
        novelQuestionCount: number;
      },
      localProg: NovelReaderProgress | null,
    ) => {
      const localTs = localProg?.updatedAt ? Date.parse(localProg.updatedAt) : 0;
      const serverTs = res.progress.updatedAt ? Date.parse(res.progress.updatedAt) : 0;
      const effectiveProgress =
        localProg && localTs > serverTs ? localProg : res.progress;

      setNovel(res.novel);
      setProgress(effectiveProgress);
      setNovelQuestionCount(res.novelQuestionCount);
      void saveLocalNovelProgress(effectiveProgress);

      if (localProg && localTs > serverTs) {
        void apiRequest('/api/novel/progress', { method: 'POST', body: localProg }).catch(
          () => {},
        );
      }

      const initialChId =
        effectiveProgress.lastChapterId ?? res.novel.chapters[0]?.id ?? null;
      setActiveChapterId((prev) => prev ?? initialChId);
      if (initialChId) {
        setNoteDraft((prev) => prev || (effectiveProgress.notesByChapter[initialChId] ?? ''));
      }
    };

    const load = async () => {
      const syncCached = getCachedApiData<{
        novel: PrescribedNovel;
        progress: NovelReaderProgress;
        novelQuestionCount: number;
      }>('/api/novel', 15 * 60_000);

      if (syncCached?.novel) {
        setNovel(syncCached.novel);
        setNovelQuestionCount(syncCached.novelQuestionCount);
        const firstId = syncCached.progress?.lastChapterId ?? syncCached.novel.chapters[0]?.id ?? null;
        if (firstId) setActiveChapterId(firstId);
        if (syncCached.progress) {
          setProgress(syncCached.progress);
          setScrollProgressPct(syncCached.progress.scrollPercent ?? 0);
        }
        setLoading(false);
      } else {
        setLoading(true);
        // Hydrate immediately from IndexedDB so downloaded novel chapters open offline in 0ms
        const [cached, localProg] = await Promise.all([
          getOfflineBundle(),
          getLocalNovelProgress(),
        ]);
        if (active && cached?.prescribedNovel) {
          setNovel(cached.prescribedNovel);
          const effectiveProgress = localProg ?? cached.novelProgress ?? null;
          if (effectiveProgress) {
            setProgress(effectiveProgress);
            setScrollProgressPct(effectiveProgress.scrollPercent ?? 0);
          }
          const firstId =
            effectiveProgress?.lastChapterId ?? cached.prescribedNovel.chapters[0]?.id ?? null;
          setActiveChapterId(firstId);
          if (firstId && effectiveProgress) {
            setNoteDraft(effectiveProgress.notesByChapter[firstId] ?? '');
          }
          setOfflineCached(true);
          setLoading(false);
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setStatusNotice('Offline mode · reading saved novel guide.');
            return;
          }
        }
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        if (active) setLoading(false);
        return;
      }

      try {
        const [res, localProg] = await Promise.all([
          cachedApiRequest<{
            novel: PrescribedNovel;
            progress: NovelReaderProgress;
            novelQuestionCount: number;
          }>('/api/novel', { ttlMs: 5 * 60_000 }),
          getLocalNovelProgress(),
        ]);
        if (!active) return;
        applyNovelResponse(res, localProg);
        const cached = await getOfflineBundle();
        if (active && cached?.prescribedNovel) {
          setOfflineCached(true);
        }
      } catch (err) {
        if (syncCached?.novel) {
          setOfflineCached(true);
          return;
        }
        const [cached, localProg] = await Promise.all([
          getOfflineBundle(),
          getLocalNovelProgress(),
        ]);
        if (active && cached?.prescribedNovel) {
          setNovel(cached.prescribedNovel);
          const effectiveProgress = localProg ?? cached.novelProgress ?? null;
          if (effectiveProgress) {
            setProgress(effectiveProgress);
            setScrollProgressPct(effectiveProgress.scrollPercent ?? 0);
          }
          const firstId =
            effectiveProgress?.lastChapterId ?? cached.prescribedNovel.chapters[0]?.id ?? null;
          setActiveChapterId(firstId);
          if (firstId && effectiveProgress) {
            setNoteDraft(effectiveProgress.notesByChapter[firstId] ?? '');
          }
          setOfflineCached(true);
          setStatusNotice('Offline mode · reading saved novel guide.');
        } else if (active && err instanceof ApiError) {
          setStatusNotice(err.message);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
      if (scrollSaveTimerRef.current !== null) {
        window.clearTimeout(scrollSaveTimerRef.current);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      if (Capacitor.isNativePlatform()) void NativeSpeech.stop().catch(() => undefined);
    };
  }, []);

  const currentChapter =
    novel?.chapters.find((c) => c.id === activeChapterId) ?? novel?.chapters[0] ?? null;

  // Restore scroll position when reopening the saved chapter
  useEffect(() => {
    if (!currentChapter?.id || !readerRef.current) return;
    if (restoredChapterRef.current === currentChapter.id) return;
    restoredChapterRef.current = currentChapter.id;

    const targetPct =
      progress.lastChapterId === currentChapter.id ? progress.scrollPercent : 0;
    if (targetPct > 2 && targetPct < 99) {
      requestAnimationFrame(() => {
        const el = readerRef.current;
        if (!el) return;
        const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
        if (maxScroll > 0) {
          el.scrollTop = Math.round((targetPct / 100) * maxScroll);
          setScrollProgressPct(targetPct);
        }
      });
    } else {
      setScrollProgressPct(0);
    }
  }, [currentChapter?.id, progress.lastChapterId, progress.scrollPercent]);

  const persistProgress = async (next: NovelReaderProgress) => {
    setProgress(next);
    await saveLocalNovelProgress(next);
    try {
      await apiRequest('/api/novel/progress', {
        method: 'POST',
        body: next,
      });
    } catch {
      await queueOfflineAction({
        type: 'novel_progress',
        lastChapterId: next.lastChapterId,
        scrollPercent: next.scrollPercent,
        bookmarkedChapterIds: next.bookmarkedChapterIds,
        notesByChapter: next.notesByChapter,
      });
      await onQueuedOfflineAction();
      setStatusNotice('Saved offline — progress and notes will sync when reconnected.');
    }
  };

  const currentChapterIndex =
    novel?.chapters.findIndex((c) => c.id === currentChapter?.id) ?? -1;
  const prevChapter =
    currentChapterIndex > 0 && novel ? novel.chapters[currentChapterIndex - 1] : null;
  const nextChapter =
    currentChapterIndex >= 0 && novel && currentChapterIndex + 1 < novel.chapters.length
      ? novel.chapters[currentChapterIndex + 1]
      : null;

  const handleSelectChapter = (chapterId: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    if (Capacitor.isNativePlatform()) void NativeSpeech.stop().catch(() => undefined);
    setSpeaking(false);
    setActiveChapterId(chapterId);
    setMobileChaptersOpen(false);
    setScrollProgressPct(0);
    restoredChapterRef.current = chapterId;
    setNoteDraft(progress.notesByChapter[chapterId] ?? '');
    if (readerRef.current) {
      readerRef.current.scrollTop = 0;
    }
    void persistProgress({
      ...progress,
      lastChapterId: chapterId,
      scrollPercent: 0,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleBookmark = () => {
    if (!currentChapter) return;
    const exists = progress.bookmarkedChapterIds.includes(currentChapter.id);
    const nextBookmarks = exists
      ? progress.bookmarkedChapterIds.filter((id) => id !== currentChapter.id)
      : [...progress.bookmarkedChapterIds, currentChapter.id];
    void persistProgress({
      ...progress,
      bookmarkedChapterIds: nextBookmarks,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveNote = async () => {
    if (!currentChapter) return;
    setSavingNote(true);
    const next: NovelReaderProgress = {
      ...progress,
      lastChapterId: currentChapter.id,
      notesByChapter: {
        ...progress.notesByChapter,
        [currentChapter.id]: noteDraft,
      },
      updatedAt: new Date().toISOString(),
    };
    await persistProgress(next);
    setSavingNote(false);
    setStatusNotice('Chapter study note saved.');
  };

  const handleDownloadOffline = async () => {
    try {
      await downloadOfflineBundle(selectedSubjectIds);
      setOfflineCached(true);
      setStatusNotice('Novel study guide and your subject pack saved for offline reading.');
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Unable to cache offline pack.');
    }
  };

  const toggleReadAloud = async () => {
    if (!currentChapter) return;
    const textToRead = `${currentChapter.title}. ${currentChapter.summary ? `${currentChapter.summary}. ` : ''}${currentChapter.content}`.slice(0, 12000);
    if (speaking) {
      try {
        if (Capacitor.isNativePlatform()) await NativeSpeech.stop();
        else if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } catch { /* Stop is best-effort during teardown. */ }
      setSpeaking(false);
      return;
    }
    try {
      if (Capacitor.getPlatform() === 'android' && Capacitor.isNativePlatform()) {
        try {
          await NativeSpeech.speak({ text: textToRead, language: 'en', rate: 0.95 });
          setSpeaking(true);
          setStatusNotice('Read-aloud started. Tap Stop Audio to end playback.');
          return;
        } catch (nativeError) {
          if (!('speechSynthesis' in window)) throw nativeError;
          setStatusNotice('Using the device browser voice because Android text-to-speech is unavailable.');
        }
      }
      if (!('speechSynthesis' in window)) throw new Error('Speech synthesis is unavailable on this device.');
      const synth = window.speechSynthesis;
      const utter = new SpeechSynthesisUtterance(textToRead.slice(0, 6000));
      utter.lang = 'en-GB';
      utter.rate = 0.95;
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => {
        setSpeaking(false);
        setStatusNotice('Read-aloud could not start. Check that a speech engine is installed and enabled.');
      };
      synth.cancel();
      synth.speak(utter);
      setSpeaking(true);
    } catch (err) {
      setSpeaking(false);
      setStatusNotice(err instanceof Error ? err.message : 'Read-aloud is unavailable on this device.');
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Loading 2027 Prescribed Use of English Novel (<em>Wounds to Wings</em>)...
      </div>
    );
  }

  if (!novel) {
    return (
      <div className="rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/50 p-6 text-sm text-rose-800 dark:text-rose-200">
        {statusNotice || 'Prescribed novel data is unavailable.'}
      </div>
    );
  }

  const fontSizeClass =
    fontSize === 'sm' ? 'text-sm leading-relaxed' : fontSize === 'lg' ? 'text-lg leading-loose' : 'text-base leading-relaxed';

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-3xl border border-emerald-900/70 bg-emerald-950 dark:bg-emerald-950/90 p-5 sm:p-6 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-300">
              {novel.examScope || `${novel.examYear} UTME`} · Use of English Text
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">{novel.title}</h1>
            <p className="text-sm text-emerald-100/90">by {novel.author}</p>
            {(novel.officialSummary || novel.importNotice) && (
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-emerald-100/80 line-clamp-2">
                {novel.officialSummary || novel.importNotice}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadOffline}
              className="press-feedback inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-700/80 bg-emerald-900/80 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              {offlineCached ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <Download className="h-4 w-4" />}
              {offlineCached ? 'Saved offline' : 'Save offline'}
            </button>
            <button
              type="button"
              onClick={onLaunchNovelDrill}
              className="press-feedback inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-emerald-950 hover:bg-emerald-50 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-emerald-700" />
              Novel CBT ({novelQuestionCount > 0 ? `${novelQuestionCount} Qs` : 'Practice'})
            </button>
          </div>
        </div>
      </div>

      {/* Honest Copyright & Text Import Notice */}
      {!novel.hasAuthorizedFullText && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 p-4 text-xs text-amber-950 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <div className="space-y-1">
            <p className="font-bold">Full Novel Text Awaiting Authorized Upload</p>
            <p className="leading-relaxed">
              {novel.sourceNotice || novel.importNotice} LiftOff Academy never fabricates copyrighted chapters. Use the Character Guide, Themes, Settings, and Use of English Mock Prep below, or ask your Administrator to import an authorized copy in the Admin Console &rarr; Prescribed Novel tab.
            </p>
          </div>
        </div>
      )}

      {statusNotice && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200">
          {statusNotice}
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'reader', label: `Chapter Reader (${novel.chapters.length})`, icon: BookOpen },
          { id: 'characters', label: 'Characters', icon: Users },
          { id: 'themes', label: 'Core Themes', icon: Layers },
          { id: 'settings', label: 'Settings & Exam Blueprint', icon: MapPin },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* READER TAB */}
      {activeTab === 'reader' && (
        <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
          {/* Chapter List (collapsible on mobile so text starts high) */}
          <div className="surface-card rounded-2xl p-4 h-fit">
            <button
              type="button"
              onClick={() => setMobileChaptersOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 text-left lg:pointer-events-none"
            >
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Chapters ({novel.chapters.length})
                {currentChapter ? ` · Ch. ${currentChapter.chapterNumber}` : ''}
              </span>
              <span className="lg:hidden text-slate-500 dark:text-slate-400">
                {mobileChaptersOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </span>
            </button>
            <div className={`${mobileChaptersOpen ? 'block' : 'hidden'} lg:block`}>
              {novel.chapters.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Chapters appear once an authorized copy of <em>{novel.title}</em> is uploaded.
                </p>
              ) : (
                <div className="mt-3 space-y-1 max-h-[60vh] overflow-y-auto touch-scroll pr-0.5">
                  {novel.chapters.map((ch) => {
                    const isActive = currentChapter?.id === ch.id;
                    const isBookmarked = progress.bookmarkedChapterIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleSelectChapter(ch.id)}
                        className={`press-feedback flex w-full min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                          isActive
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 font-bold text-emerald-900 dark:text-emerald-300'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="line-clamp-2">
                          Ch. {ch.chapterNumber}: {ch.title}
                        </span>
                        {isBookmarked && <Bookmark className="h-3.5 w-3.5 shrink-0 fill-amber-500 text-amber-500" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Reading Pane */}
          <div className="space-y-4">
            {currentChapter ? (
              <>
                <div
                  className={`rounded-3xl border overflow-hidden transition ${
                    sepiaMode
                      ? 'border-amber-200 dark:border-amber-900/60 bg-[#fbf5e6] dark:bg-[#231d14] text-stone-900 dark:text-amber-50'
                      : 'surface-card text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {/* Chapter reading progress hairline */}
                  <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 origin-left transition-transform duration-150 ease-out"
                      style={{ transform: `scaleX(${scrollProgressPct / 100})` }}
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 dark:border-slate-700/70 pb-3.5">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                        Chapter {currentChapter.chapterNumber}
                        {currentChapter.estimatedMinutes
                          ? ` · ~${currentChapter.estimatedMinutes} min read`
                          : ''}{' '}
                        ·{' '}
                        {currentChapter.verificationStatus === 'verified'
                          ? 'Admin Verified'
                          : 'Needs Review'}
                      </span>
                      <h2 className="text-lg font-extrabold">{currentChapter.title}</h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setFontSize((f) => (f === 'sm' ? 'md' : f === 'md' ? 'lg' : 'sm'))
                        }
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                        title="Cycle font size"
                      >
                        Aa ({fontSize.toUpperCase()})
                      </button>
                      <button
                        type="button"
                        onClick={() => setSepiaMode((s) => !s)}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        {sepiaMode ? 'Standard' : 'Sepia'}
                      </button>
                      <button
                        type="button"
                        onClick={handleToggleBookmark}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            progress.bookmarkedChapterIds.includes(currentChapter.id)
                              ? 'fill-amber-500 text-amber-500'
                              : ''
                          }`}
                        />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={toggleReadAloud}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
                      >
                        {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Headphones className="h-3.5 w-3.5" />}
                        {speaking ? 'Stop Audio' : 'Listen'}
                      </button>
                    </div>
                  </div>

                  {currentChapter.audioUrl && (
                    <div className="mt-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5">
                      <audio controls preload="none" src={currentChapter.audioUrl} className="w-full" />
                    </div>
                  )}

                  {currentChapter.summary && (
                    <div className="mt-4 rounded-xl border border-emerald-200/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/40 p-3.5 text-xs text-slate-800 dark:text-slate-200">
                      <p className="font-bold text-emerald-900 dark:text-emerald-300">Chapter Study Summary</p>
                      <p className="mt-1 leading-relaxed">{currentChapter.summary}</p>
                    </div>
                  )}

                  <div
                    ref={readerRef}
                    className={`mt-5 max-h-[520px] max-w-[66ch] space-y-4 overflow-y-auto touch-scroll pr-2 whitespace-pre-wrap ${fontSizeClass}`}
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      const maxScroll = el.scrollHeight - el.clientHeight;
                      if (maxScroll > 0) {
                        const pct = Math.min(100, Math.round((el.scrollTop / maxScroll) * 100));
                        setScrollProgressPct(pct);
                        if (Math.abs(pct - progress.scrollPercent) >= 5) {
                          const updated: NovelReaderProgress = {
                            ...progress,
                            lastChapterId: currentChapter.id,
                            scrollPercent: pct,
                            updatedAt: new Date().toISOString(),
                          };
                          setProgress(updated);
                          void saveLocalNovelProgress(updated);
                          if (scrollSaveTimerRef.current !== null) {
                            window.clearTimeout(scrollSaveTimerRef.current);
                          }
                          scrollSaveTimerRef.current = window.setTimeout(() => {
                            void persistProgress(updated);
                          }, 1200);
                        }
                      }
                    }}
                  >
                    {currentChapter.content}
                  </div>

                  {(currentChapter.keyEvents.length > 0 || currentChapter.examFocusNotes) && (
                    <div className="mt-5 grid gap-3 border-t border-slate-200 dark:border-slate-700 pt-4 sm:grid-cols-2">
                      {currentChapter.keyEvents.length > 0 && (
                        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs">
                          <p className="font-bold text-slate-900 dark:text-white">Key Plot Events</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                            {currentChapter.keyEvents.map((ev, idx) => (
                              <li key={idx}>{ev}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {currentChapter.examFocusNotes && (
                        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 p-3 text-xs">
                          <p className="font-bold text-amber-900 dark:text-amber-300">UTME Exam Focus</p>
                          <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-200">
                            {currentChapter.examFocusNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                  {(prevChapter || nextChapter) && (
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 dark:border-slate-700 pt-4">
                      <button
                        type="button"
                        disabled={!prevChapter}
                        onClick={() => prevChapter && handleSelectChapter(prevChapter.id)}
                        className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40"
                      >
                        ← {prevChapter ? `Ch. ${prevChapter.chapterNumber}` : 'Start'}
                      </button>
                      <button
                        type="button"
                        disabled={!nextChapter}
                        onClick={() => nextChapter && handleSelectChapter(nextChapter.id)}
                        className="min-h-[40px] rounded-xl bg-slate-900 dark:bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-40"
                      >
                        {nextChapter ? `Next: Ch. ${nextChapter.chapterNumber} →` : 'Final Chapter'}
                      </button>
                    </div>
                  )}
                  </div>
                </div>

                {/* Personal Study Notes */}
                <div className="surface-card rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <StickyNote className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                      My Personal Notes — {currentChapter.title}
                    </p>
                    <button
                      type="button"
                      disabled={savingNote}
                      onClick={handleSaveNote}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      {savingNote ? 'Saving...' : 'Save Note'}
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Write character motivations, key turning points, or memory cues for this chapter..."
                    className="mt-2.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-800"
                  />
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <FileText className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                  Official UTME Reading Text Overview
                </div>
                <p className="mt-2 text-xs leading-relaxed">
                  JAMB assigns <strong>10 of the 60 Use of English questions</strong> in UTME specifically to the prescribed prose text (<em>{novel.title}</em> by {novel.author}). Review the Characters, Core Themes, and Exam Blueprint tabs right now, and check back once authorized chapter copies are imported.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHARACTERS TAB */}
      {activeTab === 'characters' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {novel.characters.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-xs text-slate-500 dark:text-slate-400">
              Character profiles populate automatically as authorized chapters are imported or edited in Admin Console &rarr; Prescribed Novel.
            </div>
          ) : (
            novel.characters.map((c, idx) => (
              <div key={c.id || idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.name}</h3>
                  <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    {c.role}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{c.traits}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* THEMES TAB */}
      {activeTab === 'themes' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {novel.coreThemes.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-xs text-slate-500 dark:text-slate-400">
              Core themes populate when authorized chapter guides or metadata are imported by the administrator.
            </div>
          ) : (
            novel.coreThemes.map((t, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300">{t.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.explanation || t.description}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* SETTINGS & EXAM BLUEPRINT TAB */}
      {activeTab === 'settings' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">UTME Use of English Question Split</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              In LiftOff Academy Weekly Mock Exams, Use of English (60 questions) automatically reserves{' '}
              <strong>10 questions</strong> for <em>Wounds to Wings</em> once approved novel questions are present in the bank, alongside Comprehension/Cloze, Lexis &amp; Structure, and Oral Forms.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {novel.settingsList.map((s, idx) => {
              const title = typeof s === 'string' ? s : s.place;
              const detail = typeof s === 'string' ? '' : s.significance;
              return (
                <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                  {detail && <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{detail}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
