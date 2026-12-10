import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import {
  getOfflineBundle,
  queueOfflineAction,
  type OfflinePracticeItem,
} from '../lib/offlineDb';
import type {
  AdaptivePracticeMode,
  AdaptivePracticeQuestion,
  AdaptivePracticeResult,
  MistakeNotebookItem,
  QuizAttemptResult,
  QuizQuestionPublic,
  QuizSummary,
} from '../types/app';

interface QuizHistoryRow {
  id: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
}

interface BookmarkedQuestionCard {
  id: string;
  subjectId: string;
  subjectName: string;
  topic: string;
  difficulty: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export function QuizzesSection({
  initialPracticeMode,
  onConsumedInitialMode,
  onQueuedOfflineAction,
}: {
  initialPracticeMode?: AdaptivePracticeMode | null;
  onConsumedInitialMode?: () => void;
  onQueuedOfflineAction?: () => Promise<void>;
}) {
  const [sectionTab, setSectionTab] = useState<'adaptive' | 'cbt' | 'mistakes' | 'bookmarks'>(
    initialPracticeMode ? 'adaptive' : 'adaptive',
  );
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [history, setHistory] = useState<QuizHistoryRow[]>([]);
  const [mistakes, setMistakes] = useState<Array<MistakeNotebookItem & { subjectName?: string }>>([]);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<BookmarkedQuestionCard[]>([]);
  const [dueSrCount, setDueSrCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  // Adaptive Drill Runner State
  const [adaptiveQuestions, setAdaptiveQuestions] = useState<AdaptivePracticeQuestion[]>([]);
  const [adaptiveOfflineAnswers, setAdaptiveOfflineAnswers] = useState<
    Record<string, OfflinePracticeItem>
  >({});
  const [adaptiveModeLabel, setAdaptiveModeLabel] = useState('');
  const [adaptiveIdx, setAdaptiveIdx] = useState(0);
  const [adaptiveAnswers, setAdaptiveAnswers] = useState<Record<string, number>>({});
  const [adaptiveSecondsLeft, setAdaptiveSecondsLeft] = useState(0);
  const [adaptiveResult, setAdaptiveResult] = useState<AdaptivePracticeResult | null>(null);
  const [adaptiveSubmitting, setAdaptiveSubmitting] = useState(false);
  const [drillCount, setDrillCount] = useState(15);

  // Classic Quiz CBT Runner State (preserved)
  const [activeQuiz, setActiveQuiz] = useState<QuizSummary | null>(null);
  const [questions, setQuestions] = useState<QuizQuestionPublic[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<QuizAttemptResult | null>(null);

  async function loadAllData() {
    setLoading(true);
    try {
      const [quizRes, mistakeRes] = await Promise.all([
        apiRequest<{ quizzes: QuizSummary[]; history: QuizHistoryRow[] }>('/api/quizzes'),
        apiRequest<{
          mistakes: Array<MistakeNotebookItem & { subjectName?: string }>;
          bookmarkedQuestions: BookmarkedQuestionCard[];
          dueSpacedRepetitionCount: number;
        }>('/api/learning/mistakes'),
      ]);
      setQuizzes(quizRes.quizzes);
      setHistory(quizRes.history);
      setMistakes(mistakeRes.mistakes);
      setBookmarkedQuestions(mistakeRes.bookmarkedQuestions);
      setDueSrCount(mistakeRes.dueSpacedRepetitionCount);
    } catch {
      const cached = await getOfflineBundle();
      if (cached) {
        setQuizzes(
          cached.quizzes.map((q) => ({
            ...q,
            subjectName:
              cached.subjects.find((s) => s.id === q.subjectId)?.name ?? 'Subject',
            questionCount: q.questions.length,
            bestScore: null,
          })),
        );
        setNotice(
          'Offline mode: Adaptive Progressive Drills and downloaded CBT Quizzes are available from your saved study pack.',
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAllData();
  }, []);

  useEffect(() => {
    if (initialPracticeMode) {
      void startAdaptiveDrill(initialPracticeMode, 15);
      onConsumedInitialMode?.();
    }
  }, [initialPracticeMode]);

  // Classic CBT Countdown Timer
  useEffect(() => {
    if (!activeQuiz || result) return;
    if (secondsLeft <= 0) {
      void handleSubmitQuiz();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeQuiz, result, secondsLeft]);

  // Adaptive Drill Timer
  useEffect(() => {
    if (adaptiveQuestions.length === 0 || adaptiveResult) return;
    if (adaptiveSecondsLeft <= 0) {
      void handleSubmitAdaptive();
      return;
    }
    const timer = setInterval(() => {
      setAdaptiveSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [adaptiveQuestions.length, adaptiveResult, adaptiveSecondsLeft]);

  async function startAdaptiveDrill(mode: AdaptivePracticeMode, count = drillCount) {
    setNotice('');
    setAdaptiveResult(null);
    setAdaptiveAnswers({});
    setAdaptiveIdx(0);
    setAdaptiveOfflineAnswers({});

    const labels: Record<AdaptivePracticeMode, string> = {
      progressive: 'Progressive SS3 Challenge',
      weak_areas: 'Weak Topics Targeted Drill',
      spaced_repetition: 'Spaced Repetition Review',
      mistakes: 'Mistake Notebook Retest',
      topic: 'Syllabus Topic Drill',
      novel: 'Wounds to Wings (2027 Novel Drill)',
    };
    setAdaptiveModeLabel(labels[mode]);

    try {
      const res = await apiRequest<{ mode: AdaptivePracticeMode; questions: AdaptivePracticeQuestion[] }>(
        '/api/practice/generate',
        {
          method: 'POST',
          body: { mode, count },
        },
      );
      if (res.questions.length === 0) {
        setNotice(
          mode === 'mistakes'
            ? 'No active mistakes left in your Mistake Notebook! Try Progressive Challenge.'
            : mode === 'spaced_repetition'
              ? 'No spaced repetition cards due right now! Great consistency.'
              : mode === 'novel'
                ? 'No approved Wounds to Wings questions yet. Admin can review/import novel questions in Admin Console.'
                : 'No matching questions found for this mode.',
        );
        return;
      }
      setAdaptiveQuestions(res.questions);
      setAdaptiveSecondsLeft(Math.max(5, res.questions.length) * 50);
    } catch {
      const cached = await getOfflineBundle();
      const offlinePool = cached?.offlinePracticeQuestions ?? [];
      if (offlinePool.length === 0) {
        setNotice('Offline practice requires downloading a study pack while connected.');
        return;
      }
      const picked = [...offlinePool]
        .sort(() => Math.random() - 0.5)
        .slice(0, count);
      const lookup: Record<string, OfflinePracticeItem> = {};
      picked.forEach((p) => {
        lookup[p.id] = p;
      });
      setAdaptiveOfflineAnswers(lookup);
      setAdaptiveQuestions(
        picked.map((p) => ({
          id: p.id,
          subjectId: p.subjectId,
          subjectName: p.subjectName,
          syllabusTopicId: p.syllabusTopicId,
          topic: p.topic,
          difficulty: p.difficulty,
          questionText: p.questionText,
          options: p.options,
          isBookmarked: false,
        })),
      );
      setAdaptiveSecondsLeft(picked.length * 50);
      setNotice('Running offline practice drill from your saved bundle.');
    }
  }

  async function handleSubmitAdaptive() {
    if (adaptiveSubmitting || adaptiveQuestions.length === 0) return;
    setAdaptiveSubmitting(true);
    try {
      const qIds = adaptiveQuestions.map((q) => q.id);
      if (Object.keys(adaptiveOfflineAnswers).length > 0) {
        // Offline local grading + queue sync
        let score = 0;
        const outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }> = [];
        const breakdown = adaptiveQuestions.map((q) => {
          const full = adaptiveOfflineAnswers[q.id];
          const chosen = adaptiveAnswers[q.id] ?? null;
          const isCorrect = full ? chosen === full.correctIndex : false;
          if (isCorrect) score += 1;
          outcomes.push({ questionId: q.id, selectedIndex: chosen, isCorrect });
          return {
            questionId: q.id,
            subjectId: q.subjectId,
            topic: q.topic,
            questionText: q.questionText,
            options: q.options,
            selectedIndex: chosen,
            correctIndex: full?.correctIndex ?? 0,
            isCorrect,
            explanation: full?.explanation ?? '',
          };
        });
        await queueOfflineAction({ type: 'practice_result', outcomes });
        await onQueuedOfflineAction?.();
        setAdaptiveResult({
          score,
          totalQuestions: breakdown.length,
          percentage: breakdown.length > 0 ? Math.round((score / breakdown.length) * 100) : 0,
          breakdown,
        });
        setNotice('Graded offline — results queued to update your mastery and spaced repetition when back online.');
      } else {
        const res = await apiRequest<{ result: AdaptivePracticeResult }>('/api/practice/submit', {
          method: 'POST',
          body: { answers: adaptiveAnswers, questionIds: qIds },
        });
        setAdaptiveResult(res.result);
        await loadAllData();
      }
    } finally {
      setAdaptiveSubmitting(false);
    }
  }

  async function toggleBookmark(questionId: string) {
    try {
      const res = await apiRequest<{ questionId: string; bookmarked: boolean }>(
        `/api/learning/bookmarks/${questionId}`,
        { method: 'POST' },
      );
      setAdaptiveQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? { ...q, isBookmarked: res.bookmarked } : q)),
      );
      await loadAllData();
    } catch {
      setNotice('Bookmarking requires an active connection.');
    }
  }

  async function toggleMistakeMastered(questionId: string, mastered: boolean) {
    await apiRequest(`/api/learning/mistakes/${questionId}/mastered`, {
      method: 'POST',
      body: { mastered },
    });
    await loadAllData();
  }

  async function startQuiz(quiz: QuizSummary) {
    setResult(null);
    setAnswers({});
    setCurrentIdx(0);
    const data = await apiRequest<{ quiz: QuizSummary; questions: QuizQuestionPublic[] }>(
      `/api/quizzes/${quiz.id}`,
    );
    setQuestions(data.questions);
    setSecondsLeft((quiz.durationMinutes || 10) * 60);
    setActiveQuiz(quiz);
  }

  async function handleSubmitQuiz() {
    if (!activeQuiz || submitting) return;
    setSubmitting(true);
    try {
      const res = await apiRequest<{ result: QuizAttemptResult }>(
        `/api/quizzes/${activeQuiz.id}/submit`,
        {
          method: 'POST',
          body: { answers },
        },
      );
      setResult(res.result);
      await loadAllData();
    } finally {
      setSubmitting(false);
    }
  }

  function formatTimer(totalSec: number): string {
    const mins = Math.floor(Math.max(0, totalSec) / 60);
    const secs = Math.max(0, totalSec) % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  if (loading && !activeQuiz && adaptiveQuestions.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">
        Loading CBT practice engine, mistake notebook &amp; spaced repetition...
      </div>
    );
  }

  // ADAPTIVE PRACTICE RESULT VIEW
  if (adaptiveResult) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setAdaptiveResult(null);
              setAdaptiveQuestions([]);
            }}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Practice Hub</span>
          </button>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700">Adaptive Practice Completed</div>
            <h1 className="font-display text-2xl font-bold text-slate-900">{adaptiveModeLabel}</h1>
            <p className="text-xs text-slate-600">
              Any missed questions have been added to your Mistake Notebook and scheduled for Spaced Repetition (1d → 3d → 7d → 14d → 30d).
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div>
              <div className="text-xs text-slate-500">Score</div>
              <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                {adaptiveResult.score}/{adaptiveResult.totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Accuracy</div>
              <div
                className={`font-display text-3xl font-extrabold tabular-nums ${
                  adaptiveResult.percentage >= 65 ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {adaptiveResult.percentage}%
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          {adaptiveResult.breakdown.map((item, idx) => (
            <div
              key={item.questionId}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {item.topic}
                  </div>
                  <div className="font-medium text-sm sm:text-base text-slate-900">
                    <span className="font-mono text-slate-500 mr-2 tabular-nums">Q{idx + 1}.</span>
                    {item.questionText}
                  </div>
                </div>
                {item.isCorrect ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Correct</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                    <XCircle className="w-4 h-4" />
                    <span>Saved to Mistakes</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === item.correctIndex;
                  const isSelectedOpt = optIdx === item.selectedIndex;
                  let style = 'border-slate-200 bg-slate-50 text-slate-700';
                  if (isCorrectOpt) {
                    style = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                  } else if (isSelectedOpt && !isCorrectOpt) {
                    style = 'border-red-300 bg-red-50 text-red-900';
                  }
                  return (
                    <div
                      key={optIdx}
                      className={`px-3.5 py-2.5 rounded-xl border text-sm flex items-center gap-2.5 ${style}`}
                    >
                      <span className="font-mono text-xs font-bold">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Explanation: </span>
                {item.explanation}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // ADAPTIVE PRACTICE RUNNER
  if (adaptiveQuestions.length > 0) {
    const q = adaptiveQuestions[adaptiveIdx];
    const answeredCount = Object.keys(adaptiveAnswers).length;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-emerald-700 font-semibold truncate">
              {adaptiveModeLabel} · {q.subjectName}
            </div>
            <div className="font-display font-bold text-sm sm:text-base text-slate-900 tabular-nums">
              Question {adaptiveIdx + 1} of {adaptiveQuestions.length} · {answeredCount} answered
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(q.id)}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1"
            >
              <Bookmark className={`w-4 h-4 ${q.isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span className="hidden sm:inline">{q.isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <div
              className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${
                adaptiveSecondsLeft < 60
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(adaptiveSecondsLeft)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="space-y-1.5">
            <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
              {q.topic} · {q.difficulty}
            </span>
            <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
              {q.questionText}
            </p>
          </div>

          <div className="space-y-3">
            {q.options.map((opt, optIdx) => {
              const selected = adaptiveAnswers[q.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => setAdaptiveAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            {adaptiveQuestions.map((item, idx) => {
              const isAnswered = adaptiveAnswers[item.id] !== undefined;
              const isCurrent = idx === adaptiveIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAdaptiveIdx(idx)}
                  className={`w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors tabular-nums ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900'
                      : isAnswered
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (adaptiveIdx === 0) {
                  setAdaptiveQuestions([]);
                } else {
                  setAdaptiveIdx((i) => Math.max(0, i - 1));
                }
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{adaptiveIdx === 0 ? 'Exit' : 'Previous'}</span>
            </button>

            {adaptiveIdx < adaptiveQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setAdaptiveIdx((i) => Math.min(adaptiveQuestions.length - 1, i + 1))
                }
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={adaptiveSubmitting}
                onClick={handleSubmitAdaptive}
                className="min-h-[44px] px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                {adaptiveSubmitting ? 'Grading...' : 'Submit Adaptive Drill'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // CLASSIC QUIZ RESULT & EXPLANATION VIEW
  if (activeQuiz && result) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveQuiz(null);
              setResult(null);
            }}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Quizzes</span>
          </button>

          <button
            type="button"
            onClick={() => startQuiz(activeQuiz)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Drill</span>
          </button>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700">CBT Score Summary</div>
            <h1 className="font-display text-2xl font-bold text-slate-900">{result.quizTitle}</h1>
            <p className="text-sm text-slate-600">
              Completed {new Date(result.completedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div>
              <div className="text-xs text-slate-500">Score</div>
              <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                {result.score}/{result.totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Percentage</div>
              <div
                className={`font-display text-3xl font-extrabold tabular-nums ${
                  result.percentage >= 60 ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {result.percentage}%
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Question Review &amp; Explanations
          </h2>
          {result.breakdown.map((item, idx) => (
            <div
              key={item.questionId}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="font-medium text-sm sm:text-base text-slate-900">
                  <span className="font-mono text-slate-500 mr-2 tabular-nums">Q{idx + 1}.</span>
                  {item.questionText}
                </div>
                {item.isCorrect ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Correct</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                    <XCircle className="w-4 h-4" />
                    <span>Incorrect</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === item.correctIndex;
                  const isSelectedOpt = optIdx === item.selectedIndex;
                  let style = 'border-slate-200 bg-slate-50 text-slate-700';
                  if (isCorrectOpt) {
                    style = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                  } else if (isSelectedOpt && !isCorrectOpt) {
                    style = 'border-red-300 bg-red-50 text-red-900';
                  }
                  return (
                    <div
                      key={optIdx}
                      className={`px-3.5 py-2.5 rounded-xl border text-sm flex items-center gap-2.5 ${style}`}
                    >
                      <span className="font-mono text-xs font-bold">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Explanation: </span>
                {item.explanation}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // CLASSIC ACTIVE CBT EXAM RUNNER
  if (activeQuiz && questions.length > 0) {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-slate-500 truncate">{activeQuiz.title}</div>
            <div className="font-display font-bold text-sm sm:text-base text-slate-900 tabular-nums">
              Question {currentIdx + 1} of {questions.length} · {answeredCount} answered
            </div>
          </div>

          <div
            className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${
              secondsLeft < 60
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
          <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
            {q.questionText}
          </p>

          <div className="space-y-3">
            {q.options.map((opt, optIdx) => {
              const selected = answers[q.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            {questions.map((item, idx) => {
              const isAnswered = answers[item.id] !== undefined;
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors tabular-nums ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900'
                      : isAnswered
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 disabled:opacity-40 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitQuiz}
                className="min-h-[44px] px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                {submitting ? 'Grading...' : 'Submit CBT Exam'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const activeMistakes = mistakes.filter((m) => !m.mastered);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Adaptive Practice, CBT &amp; Mistake Notebook
        </h1>
        <p className="text-sm text-slate-600">
          Smart drills from our 6,060+ UTME bank, spaced repetition reviews, bookmarked hard questions, and timed CBT sets.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
          {notice}
        </div>
      )}

      {/* Workspace Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'adaptive', label: 'Adaptive UTME Drills', icon: Sparkles },
          { id: 'cbt', label: `CBT Quizzes (${quizzes.length})`, icon: Play },
          { id: 'mistakes', label: `Mistake Notebook (${activeMistakes.length})`, icon: Target },
          { id: 'bookmarks', label: `Bookmarks & Due SR (${dueSrCount})`, icon: Bookmark },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = sectionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionTab(tab.id as typeof sectionTab)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ADAPTIVE PRACTICE HUB */}
      {sectionTab === 'adaptive' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <span className="text-xs font-bold text-slate-700">Drill Length:</span>
            <div className="flex gap-2">
              {[10, 15, 20, 40].map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setDrillCount(len)}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-bold ${
                    drillCount === len
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {len} Qs
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                mode: 'progressive' as const,
                title: 'Progressive SS3 Challenge',
                desc: 'Balanced mix across your 4 subjects moving from foundational checks to tough SS3 & Further-Math UTME questions.',
                icon: Flame,
                badge: 'Recommended',
              },
              {
                mode: 'weak_areas' as const,
                title: 'Weak Areas Intensive',
                desc: 'Prioritizes IBASS syllabus topics where your accuracy is below 70% or where errors were recorded.',
                icon: Target,
                badge: 'Adaptive',
              },
              {
                mode: 'spaced_repetition' as const,
                title: `Spaced Repetition Due (${dueSrCount})`,
                desc: 'Re-tests missed questions right as your memory curve hits 1d, 3d, 7d, 14d, or 30d intervals.',
                icon: Brain,
                badge: `${dueSrCount} due`,
              },
              {
                mode: 'mistakes' as const,
                title: `Mistake Notebook Retest (${activeMistakes.length})`,
                desc: 'Clear unmastered questions you previously got wrong across practice, quizzes, and mock exams.',
                icon: RotateCcw,
                badge: `${activeMistakes.length} active`,
              },
              {
                mode: 'novel' as const,
                title: 'Wounds to Wings Drill',
                desc: 'Practice verified UTME comprehension questions on the 2027 compulsory Use of English novel.',
                icon: BookOpenCheck,
                badge: '2027 Text',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.mode}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-emerald-700" />
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                        {card.badge}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900">{card.title}</h2>
                    <p className="text-xs leading-relaxed text-slate-600">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startAdaptiveDrill(card.mode, drillCount)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Start {drillCount}-Question Drill
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CLASSIC CBT QUIZZES & HISTORY */}
      {sectionTab === 'cbt' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    {quiz.subjectName} · {quiz.questionCount} questions · {quiz.durationMinutes} min
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">{quiz.title}</h2>
                  <p className="text-sm text-slate-600">{quiz.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-600 tabular-nums">
                    {quiz.bestScore !== null && quiz.bestScore !== undefined
                      ? `Best: ${quiz.bestScore}%`
                      : 'Not attempted'}
                  </span>
                  <button
                    type="button"
                    disabled={quiz.questionCount === 0}
                    onClick={() => startQuiz(quiz)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start CBT</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Your Quiz History</h2>
            {history.length === 0 ? (
              <p className="text-sm text-slate-500">
                No CBT attempts recorded yet. Complete a practice quiz above to track your scores.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-medium">Assessment</th>
                      <th className="py-2.5 px-4 font-medium">Score</th>
                      <th className="py-2.5 px-4 font-medium">Percentage</th>
                      <th className="py-2.5 pl-4 font-medium">Completed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {history.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900">{row.quizTitle}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700">
                          {row.score}/{row.totalQuestions}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums font-semibold text-emerald-700">
                          {row.percentage}%
                        </td>
                        <td className="py-3 pl-4 text-xs text-slate-500 tabular-nums">
                          {new Date(row.completedAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* MISTAKE NOTEBOOK */}
      {sectionTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Mistake Notebook ({activeMistakes.length} Active / {mistakes.length} Total)
              </h2>
              <p className="text-xs text-slate-600">
                Every incorrect answer from drills, quizzes, or Weekly Mocks is logged here with full solutions.
              </p>
            </div>
            {activeMistakes.length > 0 && (
              <button
                type="button"
                onClick={() => startAdaptiveDrill('mistakes', Math.min(20, activeMistakes.length))}
                className="min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Retest Active Mistakes
              </button>
            )}
          </div>

          {mistakes.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Your Mistake Notebook is empty right now. Take any practice drill or quiz to populate weak spots automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {mistakes.map((m) => (
                <div
                  key={m.questionId}
                  className={`rounded-2xl border p-5 space-y-3 ${
                    m.mastered ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {m.subjectName || m.subjectId} · {m.topic} · Missed {m.missCount}×
                      </span>
                      <p className="mt-1 text-sm font-bold text-slate-900">{m.questionText}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleMistakeMastered(m.questionId, !m.mastered)}
                      className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold ${
                        m.mastered
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {m.mastered ? 'Mastered ✓' : 'Mark Mastered'}
                    </button>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p>
                      <strong className="text-emerald-800">Correct Answer:</strong>{' '}
                      {String.fromCharCode(65 + m.correctIndex)}. {m.options[m.correctIndex]}
                    </p>
                    <p className="mt-1">{m.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* BOOKMARKS & SPACED REPETITION */}
      {sectionTab === 'bookmarks' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Bookmarked Hard Questions ({bookmarkedQuestions.length}) · Spaced Repetition Due ({dueSrCount})
              </h2>
              <p className="text-xs text-slate-600">
                Save tricky calculations and revisit spaced repetition cards right before memory decay.
              </p>
            </div>
            {dueSrCount > 0 && (
              <button
                type="button"
                onClick={() => startAdaptiveDrill('spaced_repetition', Math.min(20, dueSrCount))}
                className="min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Start Due Review ({dueSrCount})
              </button>
            )}
          </div>

          {bookmarkedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Tap <strong>Save</strong> during any adaptive drill to bookmark tough questions here for quick revision.
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedQuestions.map((bq) => (
                <div key={bq.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-emerald-700">
                        {bq.subjectName} · {bq.topic} ({bq.difficulty})
                      </span>
                      <p className="mt-1 text-sm font-bold text-slate-900">{bq.questionText}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(bq.id)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <strong className="text-emerald-800">Answer:</strong>{' '}
                    {String.fromCharCode(65 + bq.correctIndex)}. {bq.options[bq.correctIndex]}
                    <p className="mt-1">{bq.explanation}</p>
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
