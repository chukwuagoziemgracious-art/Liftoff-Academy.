import { useCallback, useEffect, useState } from 'react';
import { BookHeart, MessageSquare, RefreshCw, Sun } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { getCachedSundayPassage, saveCachedSundayPassage } from '../lib/offlineDb';
import type { BiblePassage } from '../types/app';

interface SundayReflectionViewProps {
  initialPassage?: BiblePassage | null;
  onOpenGeneralClass?: () => void;
}

export function SundayReflectionView({
  initialPassage = null,
  onOpenGeneralClass,
}: SundayReflectionViewProps) {
  const [passage, setPassage] = useState<BiblePassage | null>(initialPassage);
  const [dateKey, setDateKey] = useState<string>('');
  const [loading, setLoading] = useState(!initialPassage);
  const [offlineFallback, setOfflineFallback] = useState(false);

  const loadPassage = useCallback(async () => {
    setLoading((prev) => prev && !passage);
    const cached = await getCachedSundayPassage();
    if (!passage && cached) {
      setPassage(cached);
      setLoading(false);
    }

    try {
      const res = await apiRequest<{ dateKey: string; passage: BiblePassage | null }>(
        '/api/sunday/passage',
      );
      setDateKey(res.dateKey);
      if (res.passage) {
        setPassage(res.passage);
        setOfflineFallback(false);
        await saveCachedSundayPassage(res.passage);
      }
    } catch {
      if (cached || passage) {
        setOfflineFallback(true);
      }
    } finally {
      setLoading(false);
    }
  }, [passage]);

  useEffect(() => {
    void loadPassage();
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 animate-pulse h-64" />
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <section className="bg-amber-50/60 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <Sun className="w-4 h-4" />
          <span>Sunday Day of Rest · LiftOff Academy{dateKey ? ` · ${dateKey}` : ''}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Rest, Reflect, and Renew Your Focus
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Sundays at LiftOff Academy have zero academic lessons, reading timers, assignments,
          quizzes, or mock exams. Take time to rest and meditate on today’s passage before resuming
          your JAMB preparation on Monday.
        </p>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
            <BookHeart className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Sunday Bible Passage (General Class)
            </span>
          </div>
          {offlineFallback && (
            <span className="rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 text-[11px] font-semibold text-amber-900 dark:text-amber-200">
              Saved Offline Copy
            </span>
          )}
        </div>

        {passage ? (
          <>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {passage.reference}
            </h2>
            <blockquote className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-5">
              “{passage.passageText}”
            </blockquote>
            {passage.reflectionNote && (
              <div className="space-y-1.5 pt-2">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Reflection Note
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {passage.reflectionNote}
                </p>
              </div>
            )}
            {onOpenGeneralClass && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onOpenGeneralClass}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss Reflection in General Class</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Unable to reach the server for today’s Sunday Bible passage right now.
            </p>
            <button
              type="button"
              onClick={() => void loadPassage()}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Loading Passage</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
