import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import {
  downloadOfflineBundle,
  getBookmarkedLessonIds,
  getOfflineBundle,
  queueOfflineAction,
  toggleBookmarkedLessonId,
} from '../lib/offlineDb';
import type { Lesson, Subject } from '../types/app';

interface LessonsSectionProps {
  initialSubjectId?: string | null;
  initialLessonId?: string | null;
  onQueuedOfflineAction?: () => Promise<void>;
}

export function LessonsSection({
  initialSubjectId,
  initialLessonId,
  onQueuedOfflineAction,
}: LessonsSectionProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(
    initialSubjectId ?? null,
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    initialLessonId ?? null,
  );
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [offlineNotice, setOfflineNotice] = useState('');
  const [savingOffline, setSavingOffline] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [checkSelections, setCheckSelections] = useState<Record<string, number>>({});

  useEffect(() => {
    if (initialSubjectId) setSelectedSubjectId(initialSubjectId);
    if (initialLessonId) setSelectedLessonId(initialLessonId);
  }, [initialSubjectId, initialLessonId]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void getBookmarkedLessonIds().then((ids) => {
      if (active) setBookmarkedIds(ids);
    });

    apiRequest<{ subjects: Subject[]; lessons: Lesson[] }>('/api/subjects')
      .then((res) => {
        if (!active) return;
        setSubjects(res.subjects);
        setLessons(res.lessons);
        if (!selectedSubjectId && res.subjects.length > 0) {
          setSelectedSubjectId(res.subjects[0].id);
        }
      })
      .catch(async () => {
        const cached = await getOfflineBundle();
        if (active && cached && cached.lessons.length > 0) {
          setSubjects(
            cached.subjects.map((s) => ({
              ...s,
              sortOrder: 0,
            })) as Subject[],
          );
          setLessons(cached.lessons);
          if (!selectedSubjectId && cached.subjects.length > 0) {
            setSelectedSubjectId(cached.subjects[0].id);
          }
          setOfflineNotice('Viewing downloaded offline lessons.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentSubject = useMemo(
    () => subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0] ?? null,
    [subjects, selectedSubjectId],
  );

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === currentSubject?.id),
    [lessons, currentSubject],
  );

  const activeLesson = useMemo(
    () => subjectLessons.find((l) => l.id === selectedLessonId) ?? null,
    [subjectLessons, selectedLessonId],
  );

  async function handleToggleComplete(lessonId: string) {
    setTogglingId(lessonId);
    const existing = lessons.find((l) => l.id === lessonId);
    const nextCompleted = !existing?.completed;
    try {
      const res = await apiRequest<{ lessonId: string; completed: boolean }>(
        `/api/lessons/${lessonId}/complete`,
        { method: 'POST' },
      );
      setLessons((prev) =>
        prev.map((l) => (l.id === lessonId ? { ...l, completed: res.completed } : l)),
      );
      setSubjects((prev) =>
        prev.map((s) => {
          if (s.id !== currentSubject?.id) return s;
          const delta = res.completed ? 1 : -1;
          return {
            ...s,
            completedCount: Math.max(0, (s.completedCount ?? 0) + delta),
          };
        }),
      );
    } catch {
      // Queue offline lesson toggle if network unavailable
      await queueOfflineAction({
        type: 'lesson_complete',
        lessonId,
        completed: nextCompleted,
      });
      setLessons((prev) =>
        prev.map((l) => (l.id === lessonId ? { ...l, completed: nextCompleted } : l)),
      );
      setOfflineNotice('Saved completion offline — will sync automatically when online.');
      await onQueuedOfflineAction?.();
    } finally {
      setTogglingId(null);
    }
  }

  async function handleSaveSubjectOffline() {
    if (!currentSubject) return;
    setSavingOffline(true);
    try {
      await downloadOfflineBundle(subjects.map((s) => s.id));
      setOfflineNotice(`Downloaded ${lessons.length} lessons across your subjects for offline access.`);
    } catch {
      setOfflineNotice('Unable to save offline bundle while disconnected.');
    } finally {
      setSavingOffline(false);
    }
  }

  async function handleToggleBookmark(lessonId: string) {
    const next = await toggleBookmarkedLessonId(lessonId);
    setBookmarkedIds(next);
  }

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">
        Loading study library...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-slate-900">Lessons &amp; Study Notes</h1>
          <p className="text-sm text-slate-600">
            SS3 &amp; Further-Math standard notes, no-calculator worked examples, and inline concept checks.
          </p>
        </div>
        <button
          type="button"
          disabled={savingOffline}
          onClick={handleSaveSubjectOffline}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60"
        >
          <Download className="h-4 w-4" />
          {savingOffline ? 'Saving Offline...' : 'Save Lessons Offline'}
        </button>
      </div>

      {offlineNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
          {offlineNotice}
        </div>
      )}

      {/* Subject Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {subjects.map((subj) => {
          const isActive = currentSubject?.id === subj.id;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => {
                setSelectedSubjectId(subj.id);
                setSelectedLessonId(null);
              }}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {subj.name}
            </button>
          );
        })}
      </div>

      {activeLesson ? (
        /* Lesson Reader View */
        <article className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <button
              type="button"
              onClick={() => setSelectedLessonId(null)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {currentSubject?.name}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleToggleBookmark(activeLesson.id)}
                className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    bookmarkedIds.includes(activeLesson.id) ? 'fill-amber-500 text-amber-500' : ''
                  }`}
                />
                <span>{bookmarkedIds.includes(activeLesson.id) ? 'Saved' : 'Bookmark'}</span>
              </button>

              <button
                type="button"
                disabled={togglingId === activeLesson.id}
                onClick={() => handleToggleComplete(activeLesson.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors ${
                  activeLesson.completed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {activeLesson.completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    <span>Mark as Completed</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-emerald-700">
              {currentSubject?.name} · {activeLesson.topic} · {activeLesson.durationMinutes} min
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {activeLesson.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{activeLesson.summary}</p>
          </div>

          <div className="prose prose-slate max-w-none bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 whitespace-pre-line text-slate-800 text-sm sm:text-base leading-relaxed">
            {activeLesson.content}
          </div>

          {/* Inline Concept Checks */}
          {activeLesson.conceptChecks && activeLesson.conceptChecks.length > 0 && (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-emerald-700" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Concept Check Before You Move On
                  </h3>
                  <p className="text-xs text-slate-600">
                    Test your understanding of this lesson’s formulas and traps right away.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {activeLesson.conceptChecks.map((check, idx) => {
                  const chosen = checkSelections[check.id];
                  const answered = chosen !== undefined;
                  return (
                    <div
                      key={check.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                    >
                      <p className="text-xs font-bold text-slate-900">
                        {idx + 1}. {check.questionText}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {check.options.map((opt, optIdx) => {
                          const isChosen = chosen === optIdx;
                          const isCorrect = optIdx === check.correctIndex;
                          let style =
                            'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100';
                          if (answered) {
                            if (isCorrect) {
                              style = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                            } else if (isChosen) {
                              style = 'border-rose-400 bg-rose-50 text-rose-950 font-semibold';
                            } else {
                              style = 'border-slate-200 bg-white text-slate-400';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                setCheckSelections((prev) => ({ ...prev, [check.id]: optIdx }))
                              }
                              className={`min-h-[42px] rounded-xl border px-3 py-2 text-left text-xs transition ${style}`}
                            >
                              {String.fromCharCode(65 + optIdx)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                          <strong
                            className={
                              chosen === check.correctIndex ? 'text-emerald-700' : 'text-rose-700'
                            }
                          >
                            {chosen === check.correctIndex ? 'Correct: ' : 'Review: '}
                          </strong>
                          {check.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeLesson.materialUrl && (
            <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {activeLesson.materialTitle || 'Attached Study Material'}
                  </div>
                  <div className="text-xs text-slate-500">External learning resource</div>
                </div>
              </div>
              <a
                href={activeLesson.materialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>Open Material</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </article>
      ) : (
        /* Topic List View */
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          {currentSubject && (
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {currentSubject.name}
              </h2>
              <p className="text-sm text-slate-600">{currentSubject.description}</p>
            </div>
          )}

          {subjectLessons.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No lessons uploaded for this subject yet. Check back soon.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {subjectLessons.map((lesson, idx) => (
                <div
                  key={lesson.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className="text-left flex-1 space-y-1 group"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span>
                        Lesson {String(idx + 1).padStart(2, '0')} · {lesson.topic} ·{' '}
                        {lesson.durationMinutes} min
                      </span>
                      {lesson.conceptChecks && lesson.conceptChecks.length > 0 && (
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          {lesson.conceptChecks.length} checks
                        </span>
                      )}
                      {bookmarkedIds.includes(lesson.id) && (
                        <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      )}
                    </div>
                    <div className="font-display font-semibold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {lesson.title}
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{lesson.summary}</p>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={togglingId === lesson.id}
                      onClick={() => handleToggleComplete(lesson.id)}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                        lesson.completed
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {lesson.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                      <span>{lesson.completed ? 'Completed' : 'Mark Done'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedLessonId(lesson.id)}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
