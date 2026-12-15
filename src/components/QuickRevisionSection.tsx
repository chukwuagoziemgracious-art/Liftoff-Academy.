import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  FlipHorizontal2,
  FunctionSquare,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import { getCachedRevisionData, saveCachedRevisionData } from '../lib/offlineDb';
import type {
  FlashcardMasteryStatus,
  FlashcardProgressRecord,
  RevisionItem,
  RevisionItemType,
  SubjectSummary,
} from '../types/app';

interface RevisionApiResponse {
  items: RevisionItem[];
  subjects: SubjectSummary[];
  flashcardProgress: Record<string, FlashcardProgressRecord>;
}

interface Props {
  isSunday?: boolean;
  onNavigate?: (tab: 'lessons' | 'quizzes' | 'tutor') => void;
}

export function QuickRevisionSection({ onNavigate }: Props) {
  const [items, setItems] = useState<RevisionItem[]>([]);
  const [subjects, setSubjects] = useState<SubjectSummary[]>([]);
  const [progress, setProgress] = useState<Record<string, FlashcardProgressRecord>>({});
  const [loading, setLoading] = useState(true);
  const [offlineFallback, setOfflineFallback] = useState(false);

  const [activeTab, setActiveTab] = useState<RevisionItemType>('formula');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const cached = await getCachedRevisionData();
      if (cached && active) {
        setItems(cached.items);
        setSubjects(cached.subjects);
        setProgress(cached.flashcardProgress ?? {});
        setLoading(false);
      }

      try {
        const res = await apiRequest<RevisionApiResponse>('/api/revision');
        if (!active) return;
        setItems(res.items);
        setSubjects(res.subjects);
        setProgress(res.flashcardProgress ?? {});
        setOfflineFallback(false);
        await saveCachedRevisionData({
          items: res.items,
          subjects: res.subjects,
          flashcardProgress: res.flashcardProgress ?? {},
        });
      } catch {
        if (active && cached) {
          setOfflineFallback(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (item.type !== activeTab) return false;
      if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.formulaExpression ?? '').toLowerCase().includes(q) ||
        (item.flashcardFront ?? '').toLowerCase().includes(q) ||
        (item.flashcardBack ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, activeTab, subjectFilter, searchQuery]);

  const countsByType = useMemo(() => {
    const subjectScoped = items.filter(
      (item) => subjectFilter === 'all' || item.subjectId === subjectFilter,
    );
    return {
      formula: subjectScoped.filter((i) => i.type === 'formula').length,
      note: subjectScoped.filter((i) => i.type === 'note').length,
      flashcard: subjectScoped.filter((i) => i.type === 'flashcard').length,
    };
  }, [items, subjectFilter]);

  const flashcardStats = useMemo(() => {
    const cards = items.filter((i) => i.type === 'flashcard');
    const mastered = cards.filter((c) => progress[c.id]?.status === 'mastered').length;
    const learning = cards.filter((c) => progress[c.id]?.status === 'learning').length;
    return { total: cards.length, mastered, learning };
  }, [items, progress]);

  const handleMarkFlashcard = async (itemId: string, status: FlashcardMasteryStatus) => {
    setSavingId(itemId);
    const optimistic: FlashcardProgressRecord = {
      itemId,
      status,
      reviewCount: (progress[itemId]?.reviewCount ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    };
    const nextProgress = { ...progress, [itemId]: optimistic };
    setProgress(nextProgress);
    await saveCachedRevisionData({ items, subjects, flashcardProgress: nextProgress });

    try {
      const res = await apiRequest<{ progress: FlashcardProgressRecord }>(
        `/api/revision/flashcards/${itemId}/status`,
        {
          method: 'POST',
          body: { status },
        },
      );
      setProgress((prev) => ({ ...prev, [itemId]: res.progress }));
    } catch {
      // Keep local IndexedDB progress smoothly if offline
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-24 rounded-2xl bg-slate-200/70 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-48 rounded-2xl bg-slate-200/70 animate-pulse" />
          <div className="h-48 rounded-2xl bg-slate-200/70 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Quick Revision Centre
          </h1>
          <p className="text-sm text-slate-600">
            Organized formula sheets, high-yield UTME notes, exam traps, and flip flashcards for your selected subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 tabular-nums">
            <span className="text-slate-500">Flashcards Mastered:</span>{' '}
            <strong className="text-emerald-700">
              {flashcardStats.mastered}/{flashcardStats.total}
            </strong>
          </div>
          {offlineFallback && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 font-semibold text-amber-900">
              Offline Cache Active
            </div>
          )}
        </div>
      </div>

      {/* Mode Selector + Subject Filter + Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'formula' as const,
                  label: `Formula Sheets (${countsByType.formula})`,
                  icon: FunctionSquare,
                },
                {
                  id: 'note' as const,
                  label: `Quick Notes (${countsByType.note})`,
                  icon: BookMarked,
                },
                {
                  id: 'flashcard' as const,
                  label: `Flashcards (${countsByType.flashcard})`,
                  icon: Layers,
                },
              ]
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formula, law, or topic..."
              className="w-full min-h-[40px] pl-8 pr-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition ${
              subjectFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            All My Subjects
          </button>
          {subjects.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setSubjectFilter(subj.id)}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition ${
                subjectFilter === subj.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {subj.name}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            {activeTab === 'formula'
              ? 'No formula sheets match your current filter. Switch to Quick Notes or Flashcards above for non-calculation subjects.'
              : 'No revision cards match your current subject or search filter.'}
          </p>
          {activeTab === 'formula' && (
            <button
              type="button"
              onClick={() => setActiveTab('note')}
              className="min-h-[40px] px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold"
            >
              View Quick Notes Instead
            </button>
          )}
        </div>
      ) : activeTab === 'flashcard' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const cardStatus = progress[card.id]?.status ?? 'new';
            return (
              <div
                key={card.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-emerald-800 uppercase tracking-wide">
                      {card.subjectName} · {card.topic}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        cardStatus === 'mastered'
                          ? 'bg-emerald-50 text-emerald-700'
                          : cardStatus === 'learning'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {cardStatus === 'mastered'
                        ? 'Mastered'
                        : cardStatus === 'learning'
                          ? 'Reviewing'
                          : 'New'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setFlippedIds((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                    }
                    className={`w-full text-left rounded-xl border p-4 min-h-[132px] flex flex-col justify-between gap-3 transition ${
                      isFlipped
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {isFlipped ? 'Answer & Key Recall' : 'Prompt — Tap Card to Flip'}
                      </div>
                      <p className="text-sm font-semibold text-slate-900 whitespace-pre-line leading-relaxed">
                        {isFlipped
                          ? card.flashcardBack || card.summary
                          : card.flashcardFront || card.title}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <FlipHorizontal2 className="w-3.5 h-3.5" />
                      <span>{isFlipped ? 'Show Question Front' : 'Reveal Answer'}</span>
                    </div>
                  </button>

                  {isFlipped && card.memoryHook && (
                    <div className="rounded-lg bg-amber-50/70 border border-amber-200 px-3 py-2 text-xs text-amber-950">
                      <strong>Memory Hook:</strong> {card.memoryHook}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={savingId === card.id}
                    onClick={() => handleMarkFlashcard(card.id, 'learning')}
                    className="min-h-[38px] flex-1 px-3 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Needs Review</span>
                  </button>
                  <button
                    type="button"
                    disabled={savingId === card.id}
                    onClick={() => handleMarkFlashcard(card.id, 'mastered')}
                    className="min-h-[38px] flex-1 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Know It</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <section
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  {item.subjectName} · {item.topic}
                </span>
                {item.difficulty === 'high_yield' && (
                  <span className="rounded px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-800">
                    High-Yield UTME
                  </span>
                )}
                {item.difficulty === 'tricky' && (
                  <span className="rounded px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-800">
                    Common Exam Trap
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-base font-bold text-slate-900">{item.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>

              {item.formulaExpression && (
                <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-50 p-3.5 font-mono text-xs whitespace-pre-line leading-relaxed overflow-x-auto">
                  {item.formulaExpression}
                </div>
              )}

              {item.variablesNote && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Key Conditions:</strong> {item.variablesNote}
                </div>
              )}

              {item.examTrap && (
                <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 text-xs text-amber-950 flex items-start gap-2 leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>UTME Watch-Out:</strong> {item.examTrap}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {onNavigate && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-700">
            <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Need a deeper explanation of a formula or worked example?</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('quizzes')}
              className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              Test in Adaptive Drills
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tutor')}
              className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
            >
              Ask AI Tutor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
