import { useEffect, useState } from 'react';
import { BookHeart, Sun } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { BiblePassage } from '../types/app';

interface SundayReflectionViewProps {
  initialPassage?: BiblePassage | null;
}

export function SundayReflectionView({ initialPassage = null }: SundayReflectionViewProps) {
  const [passage, setPassage] = useState<BiblePassage | null>(initialPassage);
  const [dateKey, setDateKey] = useState<string>('');
  const [loading, setLoading] = useState(!initialPassage);

  useEffect(() => {
    let active = true;
    apiRequest<{ dateKey: string; passage: BiblePassage | null }>('/api/sunday/passage')
      .then((res) => {
        if (!active) return;
        setDateKey(res.dateKey);
        if (res.passage) setPassage(res.passage);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div className="bg-white border border-slate-200 rounded-2xl p-8 animate-pulse h-64" />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <section className="bg-amber-50/60 border border-amber-200 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
          <Sun className="w-4 h-4" />
          <span>Sunday Day of Rest · LiftOff Academy{dateKey ? ` · ${dateKey}` : ''}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Rest, Reflect, and Renew Your Focus
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Sundays at LiftOff Academy have zero academic lessons, reading timers, assignments,
          quizzes, or mock exams. Take time to rest and meditate on today’s passage before resuming
          your JAMB preparation on Monday.
        </p>
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5 text-emerald-700">
          <BookHeart className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Sunday Bible Passage
          </span>
        </div>

        {passage ? (
          <>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {passage.reference}
            </h2>
            <blockquote className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium bg-slate-50 border border-slate-200 rounded-2xl p-5">
              “{passage.passageText}”
            </blockquote>
            {passage.reflectionNote && (
              <div className="space-y-1.5 pt-2">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Reflection Note
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {passage.reflectionNote}
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-slate-600">
            No Sunday Bible passage has been published yet. Check back soon or enjoy a peaceful
            Sunday rest.
          </p>
        )}
      </section>
    </div>
  );
}
