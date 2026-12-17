import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Megaphone, Newspaper, Pin, RefreshCw } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { getCachedAnnouncements, saveCachedAnnouncements } from '../lib/offlineDb';
import type { Announcement, AnnouncementCategory } from '../types/app';

interface Props {
  jambExamDate?: string | null;
  jambExamLabel?: string;
}

const CATEGORY_LABELS: Record<AnnouncementCategory, string> = {
  jamb_news: 'JAMB / UTME News',
  exam_update: 'Exam Updates',
  deadline: 'Deadlines & Texts',
  academy: 'Academy Notice',
};

const CATEGORY_STYLES: Record<AnnouncementCategory, string> = {
  jamb_news:
    'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  exam_update:
    'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  deadline:
    'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  academy:
    'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
};

export function UtmeAnnouncementsSection({ jambExamDate, jambExamLabel }: Props) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [offlineFallback, setOfflineFallback] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | AnnouncementCategory>('all');

  const loadAnnouncements = async (manual = false) => {
    if (manual) setRefreshing(true);
    const cached = await getCachedAnnouncements();
    if (cached && cached.length > 0 && !manual) {
      setAnnouncements(cached);
      setLoading(false);
    }

    try {
      const res = await apiRequest<{ announcements: Announcement[] }>('/api/announcements');
      setAnnouncements(res.announcements);
      setOfflineFallback(false);
      await saveCachedAnnouncements(res.announcements);
    } catch {
      if (cached) setOfflineFallback(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadAnnouncements(false);
  }, []);

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') return announcements;
    return announcements.filter((a) => (a.category ?? 'academy') === categoryFilter);
  }, [announcements, categoryFilter]);

  const daysToExam = useMemo(() => {
    if (!jambExamDate) return null;
    const ms = Date.parse(jambExamDate);
    if (!Number.isFinite(ms)) return null;
    return Math.max(0, Math.ceil((ms - Date.now()) / 86_400_000));
  }, [jambExamDate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            UTME News &amp; Exam Announcements
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Official JAMB/UTME guidance, examination schedule updates, registration deadlines, and academy bulletins.
          </p>
        </div>

        <button
          type="button"
          disabled={refreshing}
          onClick={() => loadAnnouncements(true)}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Bulletins'}</span>
        </button>
      </div>

      {/* Exam Window Strip */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/35 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              {jambExamLabel || '2027 JAMB UTME Examination Window'}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {jambExamDate
                ? `Target Window Start: ${new Date(jambExamDate).toLocaleDateString('en-NG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}`
                : 'Target schedule configured by LiftOff Administration'}
            </div>
          </div>
        </div>
        {daysToExam !== null && (
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 px-4 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-300 tabular-nums">
            {daysToExam} days remaining
          </div>
        )}
      </div>

      {offlineFallback && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 px-4 py-2.5 text-xs font-semibold text-amber-900 dark:text-amber-200">
          Showing saved offline bulletins — connect to the internet to check for newer UTME announcements.
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: `All Updates (${announcements.length})` },
            { id: 'jamb_news', label: 'JAMB / UTME News' },
            { id: 'exam_update', label: 'Exam Updates' },
            { id: 'deadline', label: 'Deadlines & Texts' },
            { id: 'academy', label: 'Academy Notice' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategoryFilter(tab.id)}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition ${
              categoryFilter === tab.id
                ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-28 rounded-2xl bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
          <div className="h-28 rounded-2xl bg-slate-200/70 dark:bg-slate-800 animate-pulse" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          No updates published under this category yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const cat = (item.category ?? 'academy') as AnnouncementCategory;
            return (
              <article
                key={item.id}
                className={`rounded-2xl border p-5 space-y-2.5 ${
                  item.isPinned
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/25'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-0.5 text-[11px] font-bold ${
                        CATEGORY_STYLES[cat] ?? CATEGORY_STYLES.academy
                      }`}
                    >
                      {cat === 'jamb_news' ? (
                        <Newspaper className="w-3 h-3" />
                      ) : (
                        <Megaphone className="w-3 h-3" />
                      )}
                      <span>{CATEGORY_LABELS[cat] ?? 'Academy Notice'}</span>
                    </span>
                    {item.isPinned && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 dark:bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        <Pin className="w-3 h-3" />
                        <span>Pinned</span>
                      </span>
                    )}
                    {item.sourceLabel && (
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Source: {item.sourceLabel}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {new Date(item.createdAt).toLocaleDateString('en-NG', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>

                <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {item.body}
                </p>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Posted by {item.authorName}</span>
                  {item.effectiveDate && (
                    <span className="font-semibold text-emerald-800 dark:text-emerald-400">
                      Key Date: {item.effectiveDate}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
