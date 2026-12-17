import { useEffect, useRef, useState } from 'react';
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
import { apiRequest, ApiError } from '../lib/api';
import {
  clearQuizDraft,
  getOfflineBundle,
  getQuizDraft,
  queueOfflineAction,
  saveQuizDraft,
  type OfflinePracticeItem,
} from '../lib/offlineDb';
import { StepByStepExplanation } from './StepByStepExplanation';
import type {
  AdaptivePracticeMode,
  AdaptivePracticeQuestion,
  AdaptivePracticeResult,
  MistakeNotebookItem,
  PracticeLaunchTarget,
  QuizAttemptResult,
  QuizQuestionPublic,
  QuizSummary,
  WeaknessCategory,
} from '../types/app';

const WEAKNESS_LABELS: Record<WeaknessCategory, string> = {
  conceptual_gap: 'Conceptual Gap',
  calculation_error: 'Calculation Slip',
  formula_misuse: 'Formula / Law Misuse',
  question_misinterpretation: 'Wording / Question Trap',
  retention_decay: 'Memory Decay (Repeat Miss)',
};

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
  initialPracticeTarget,
  onConsumedInitialTarget,
  onQueuedOfflineAction,
}: {
  initialPracticeTarget?: PracticeLaunchTarget | null;
  onConsumedInitialTarget?: () => void;
  onQueuedOfflineAction?: () => Promise<void>;
}) {
  const [sectionTab, setSectionTab] = useState<'adaptive' | 'cbt' | 'mistakes' | 'bookmarks'>(
    'adaptive',
  );
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [history, setHistory] = useState<QuizHistoryRow[]>([]);
  const [mistakes, setMistakes] = useState<Array<MistakeNotebookItem & { subjectName?: string }>>([]);
  const [weaknessFilter, setWeaknessFilter] = useState<'all' | WeaknessCategory>('all');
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
  const adaptiveAnswersRef = useRef<Record<string, number>>({});
  const adaptiveEndLocalMsRef = useRef<number>(0);
  const adaptiveSubmittingRef = useRef(false);
  const [adaptiveSecondsLeft, setAdaptiveSecondsLeft] = useState(0);
  const [adaptiveResult, setAdaptiveResult] = useState<AdaptivePracticeResult | null>(null);
  const [adaptiveSubmitting, setAdaptiveSubmitting] = useState(false);
  const [drillCount, setDrillCount] = useState(15);

  // Classic Quiz CBT Runner State (preserved + offline capable)
  const [activeQuiz, setActiveQuiz] = useState<QuizSummary | null>(null);
  const [questions, setQuestions] = useState<QuizQuestionPublic[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answersRef = useRef<Record<string, number>>({});
  const cbtEndLocalMsRef = useRef<number>(0);
  const submittingRef = useRef(false);
  const offlineQuizAnswerLookup = useRef<
    Record<string, { correctIndex: number; explanation: string }>
  >({});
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
              q.subjectName ??
              cached.subjects.find((s) => s.id === q.subjectId)?.name ??
              'Subject',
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
    if (initialPracticeTarget) {
      setSectionTab('adaptive');
      void startAdaptiveDrill(initialPracticeTarget.mode, drillCount, initialPracticeTarget);
      onConsumedInitialTarget?.();
    }
  }, [initialPracticeTarget]);

  // Classic CBT Countdown Timer (drift-free, non-recreating interval)
  useEffect(() => {
    if (!activeQuiz || result) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((cbtEndLocalMsRef.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) {
        window.clearInterval(timer);
        void handleSubmitQuiz();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeQuiz?.id, Boolean(result)]);

  // Adaptive Drill Timer (drift-free, non-recreating interval)
  useEffect(() => {
    if (adaptiveQuestions.length === 0 || adaptiveResult) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((adaptiveEndLocalMsRef.current - Date.now()) / 1000));
      setAdaptiveSecondsLeft(left);
      if (left <= 0) {
        window.clearInterval(timer);
        void handleSubmitAdaptive();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [adaptiveQuestions.length > 0, Boolean(adaptiveResult)]);

  async function startAdaptiveDrill(
    mode: AdaptivePracticeMode,
    count = drillCount,
    target?: PracticeLaunchTarget,
  ) {
    setNotice('');
    setAdaptiveResult(null);
    adaptiveAnswersRef.current = {};
    setAdaptiveAnswers({});
    setAdaptiveIdx(0);
    setAdaptiveOfflineAnswers({});

    const labels: Record<AdaptivePracticeMode, string> = {
      progressive: 'Progressive SS3 Challenge',
      weak_areas: 'Weak Topics Targeted Drill',
      spaced_repetition: 'Spaced Repetition Review',
      mistakes: 'Mistake Notebook Retest',
      topic: target?.topicTitle ? `Topic Drill · ${target.topicTitle}` : 'Syllabus Topic Drill',
      novel: 'Wounds to Wings (2027 Novel Drill)',
    };
    setAdaptiveModeLabel(labels[mode]);

    try {
      const res = await apiRequest<{ mode: AdaptivePracticeMode; questions: AdaptivePracticeQuestion[] }>(
        '/api/practice/generate',
        {
          method: 'POST',
          body: {
            mode,
            count,
            subjectId: target?.subjectId,
            syllabusTopicId: target?.syllabusTopicId,
          },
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
                : mode === 'topic'
                  ? 'No questions matched that specific syllabus topic yet. Try Progressive SS3 Challenge.'
                  : 'No matching questions found for this mode.',
        );
        return;
      }
      const totalSecs = Math.max(5, res.questions.length) * 50;
      adaptiveEndLocalMsRef.current = Date.now() + totalSecs * 1000;
      setAdaptiveSecondsLeft(totalSecs);
      setAdaptiveQuestions(res.questions);
    } catch {
      const cached = await getOfflineBundle();
      const offlinePool = cached?.offlinePracticeQuestions ?? [];
      if (offlinePool.length === 0) {
        setNotice('Offline practice requires downloading a study pack while connected.');
        return;
      }
      let scopedPool = offlinePool;
      if (target?.syllabusTopicId) {
        const topicMatch = offlinePool.filter((p) => p.syllabusTopicId === target.syllabusTopicId);
        if (topicMatch.length > 0) scopedPool = topicMatch;
      }
      if (scopedPool === offlinePool && target?.subjectId) {
        const subjMatch = offlinePool.filter((p) => p.subjectId === target.subjectId);
        if (subjMatch.length > 0) scopedPool = subjMatch;
      }

      const picked = [...scopedPool].sort(() => Math.random() - 0.5).slice(0, count);
      const lookup: Record<string, OfflinePracticeItem> = {};
      picked.forEach((p) => {
        lookup[p.id] = p;
      });
      const totalSecs = Math.max(5, picked.length) * 50;
      adaptiveEndLocalMsRef.current = Date.now() + totalSecs * 1000;
      setAdaptiveSecondsLeft(totalSecs);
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
      setNotice('Running offline practice drill from your saved bundle.');
    }
  }

  async function handleSubmitAdaptive() {
    if (adaptiveSubmittingRef.current || adaptiveQuestions.length === 0) return;
    adaptiveSubmittingRef.current = true;
    setAdaptiveSubmitting(true);
    try {
      const currentAnswers = adaptiveAnswersRef.current;
      const qIds = adaptiveQuestions.map((q) => q.id);
      if (Object.keys(adaptiveOfflineAnswers).length > 0) {
        let score = 0;
        const outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }> = [];
        const breakdown = adaptiveQuestions.map((q) => {
          const full = adaptiveOfflineAnswers[q.id];
          const chosen = currentAnswers[q.id] ?? null;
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
        setNotice(
          'Graded offline — results queued to update your mastery and spaced repetition when back online.',
        );
      } else {
        const res = await apiRequest<{ result: AdaptivePracticeResult }>('/api/practice/submit', {
          method: 'POST',
          body: { answers: currentAnswers, questionIds: qIds },
        });
        setAdaptiveResult(res.result);
        await loadAllData();
      }
    } catch (err) {
      setNotice(
        err instanceof ApiError && err.isOffline
          ? 'Connection dropped before grading — please reconnect and click Submit Adaptive Drill again. Your answers are preserved.'
          : err instanceof ApiError
            ? err.message
            : 'Unable to submit drill right now. Your answers are still selected.',
      );
    } finally {
      adaptiveSubmittingRef.current = false;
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
    try {
      await apiRequest(`/api/learning/mistakes/${questionId}/mastered`, {
        method: 'POST',
        body: { mastered },
      });
      await loadAllData();
    } catch (err) {
      setNotice(
        err instanceof ApiError
          ? err.message
          : 'Unable to update mistake status while disconnected.',
      );
    }
  }

  async function startQuiz(quiz: QuizSummary) {
    setResult(null);
    setNotice('');
    setCurrentIdx(0);
    offlineQuizAnswerLookup.current = {};

    const draft = await getQuizDraft<Record<string, number>>(`cbt:${quiz.id}`);
    const initialAnswers = draft ?? {};
    answersRef.current = initialAnswers;
    setAnswers(initialAnswers);

    try {
      const data = await apiRequest<{ quiz: QuizSummary; questions: QuizQuestionPublic[] }>(
        `/api/quizzes/${quiz.id}`,
      );
      const totalSecs = (quiz.durationMinutes || 10) * 60;
      cbtEndLocalMsRef.current = Date.now() + totalSecs * 1000;
      setQuestions(data.questions);
      setSecondsLeft(totalSecs);
      setActiveQuiz(quiz);
    } catch {
      const cached = await getOfflineBundle();
      const bundled = cached?.quizzes.find((q) => q.id === quiz.id);
      if (!bundled || bundled.questions.length === 0) {
        setNotice(
          'This CBT quiz is not in your downloaded offline bundle yet. Connect to download your study pack.',
        );
        return;
      }
      const lookup: Record<string, { correctIndex: number; explanation: string }> = {};
      for (const bq of bundled.questions) {
        lookup[bq.id] = { correctIndex: bq.correctIndex, explanation: bq.explanation };
      }
      offlineQuizAnswerLookup.current = lookup;
      const totalSecs = (bundled.durationMinutes || 10) * 60;
      cbtEndLocalMsRef.current = Date.now() + totalSecs * 1000;
      setQuestions(
        bundled.questions.map((q, idx) => ({
          id: q.id,
          quizId: q.quizId ?? bundled.id,
          questionText: q.questionText,
          options: q.options,
          sortOrder: q.sortOrder ?? idx + 1,
        })),
      );
      setSecondsLeft(totalSecs);
      setActiveQuiz(quiz);
      setNotice('Running offline CBT quiz from your downloaded study pack.');
    }
  }

  async function handleSubmitQuiz() {
    if (!activeQuiz || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    const submittedAnswers = answersRef.current;
    try {
      const res = await apiRequest<{ result: QuizAttemptResult }>(
        `/api/quizzes/${activeQuiz.id}/submit`,
        {
          method: 'POST',
          body: { answers: submittedAnswers },
        },
      );
      await clearQuizDraft(`cbt:${activeQuiz.id}`);
      setResult(res.result);
      await loadAllData();
    } catch (err) {
      const lookup =
        Object.keys(offlineQuizAnswerLookup.current).length > 0
          ? offlineQuizAnswerLookup.current
          : await (async () => {
              const cached = await getOfflineBundle();
              const bundled = cached?.quizzes.find((q) => q.id === activeQuiz.id);
              const map: Record<string, { correctIndex: number; explanation: string }> = {};
              bundled?.questions.forEach((bq) => {
                map[bq.id] = { correctIndex: bq.correctIndex, explanation: bq.explanation };
              });
              return map;
            })();

      if (Object.keys(lookup).length > 0) {
        let score = 0;
        const outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }> = [];
        const breakdown = questions.map((q) => {
          const refItem = lookup[q.id];
          const chosen = submittedAnswers[q.id] ?? null;
          const isCorrect = refItem ? chosen === refItem.correctIndex : false;
          if (isCorrect) score += 1;
          outcomes.push({ questionId: q.id, selectedIndex: chosen, isCorrect });
          return {
            questionId: q.id,
            questionText: q.questionText,
            options: q.options,
            selectedIndex: chosen,
            correctIndex: refItem?.correctIndex ?? 0,
            isCorrect,
            explanation: refItem?.explanation ?? '',
          };
        });
        await queueOfflineAction({ type: 'practice_result', outcomes });
        await onQueuedOfflineAction?.();
        await clearQuizDraft(`cbt:${activeQuiz.id}`);
        setResult({
          id: `offline-${Date.now()}`,
          quizId: activeQuiz.id,
          quizTitle: activeQuiz.title,
          score,
          totalQuestions: questions.length,
          percentage: questions.length > 0 ? Math.round((score / questions.length) * 100) : 0,
          completedAt: new Date().toISOString(),
          breakdown,
        });
        setNotice('CBT graded offline — answers queued to sync your progress when back online.');
      } else {
        setNotice(
          err instanceof ApiError
            ? err.message
            : 'Unable to submit CBT right now. Your selected answers remain preserved.',
        );
      }
    } finally {
      submittingRef.current = false;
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
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-sm text-slate-500 dark:text-slate-400">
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
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Practice Hub</span>
          </button>
        </div>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Adaptive Practice Completed</div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">{adaptiveModeLabel}</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Any missed questions have been added to your Mistake Notebook and scheduled for Spaced Repetition (1d → 3d → 7d → 14d → 30d).
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Score</div>
              <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                {adaptiveResult.score}/{adaptiveResult.totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Accuracy</div>
              <div
                className={`font-display text-3xl font-extrabold tabular-nums ${
                  adaptiveResult.percentage >= 65 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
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
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.topic}
                  </div>
                  <div className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    <span className="font-mono text-slate-500 dark:text-slate-400 mr-2 tabular-nums">Q{idx + 1}.</span>
                    {item.questionText}
                  </div>
                </div>
                {item.isCorrect ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Correct</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 shrink-0">
                    <XCircle className="w-4 h-4" />
                    <span>Saved to Mistakes</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === item.correctIndex;
                  const isSelectedOpt = optIdx === item.selectedIndex;
                  let style = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300';
                  if (isCorrectOpt) {
                    style = 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium';
                  } else if (isSelectedOpt && !isCorrectOpt) {
                    style = 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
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

              <StepByStepExplanation
                topic={item.topic}
                questionText={item.questionText}
                options={item.options}
                correctIndex={item.correctIndex}
                selectedIndex={item.selectedIndex}
                explanation={item.explanation}
                initialSteps={item.stepByStepSteps}
                initialConceptTip={item.conceptTip}
              />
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
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold truncate">
              {adaptiveModeLabel} · {q.subjectName}
            </div>
            <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 tabular-nums">
              Question {adaptiveIdx + 1} of {adaptiveQuestions.length} · {answeredCount} answered
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(q.id)}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1"
            >
              <Bookmark className={`w-4 h-4 ${q.isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span className="hidden sm:inline">{q.isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <div
              className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${
                adaptiveSecondsLeft < 60
                  ? 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(adaptiveSecondsLeft)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="space-y-1.5">
            <span className="inline-block rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400">
              {q.topic} · {q.difficulty}
            </span>
            <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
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
                  onClick={() => {
                    const next = { ...adaptiveAnswersRef.current, [q.id]: optIdx };
                    adaptiveAnswersRef.current = next;
                    setAdaptiveAnswers(next);
                  }}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-medium'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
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
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                      : isAnswered
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (adaptiveIdx === 0) {
                  setAdaptiveQuestions([]);
                } else {
                  setAdaptiveIdx((i) => Math.max(0, i - 1));
                }
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5"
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
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-1.5"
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
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Quizzes</span>
          </button>

          <button
            type="button"
            onClick={() => startQuiz(activeQuiz)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Drill</span>
          </button>
        </div>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">CBT Score Summary</div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">{result.quizTitle}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Completed {new Date(result.completedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Score</div>
              <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                {result.score}/{result.totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Percentage</div>
              <div
                className={`font-display text-3xl font-extrabold tabular-nums ${
                  result.percentage >= 60 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {result.percentage}%
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Question Review &amp; Explanations
          </h2>
          {result.breakdown.map((item, idx) => (
            <div
              key={item.questionId}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100">
                  <span className="font-mono text-slate-500 dark:text-slate-400 mr-2 tabular-nums">Q{idx + 1}.</span>
                  {item.questionText}
                </div>
                {item.isCorrect ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Correct</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 shrink-0">
                    <XCircle className="w-4 h-4" />
                    <span>Incorrect</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === item.correctIndex;
                  const isSelectedOpt = optIdx === item.selectedIndex;
                  let style = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300';
                  if (isCorrectOpt) {
                    style = 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-medium';
                  } else if (isSelectedOpt && !isCorrectOpt) {
                    style = 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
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

              <StepByStepExplanation
                questionText={item.questionText}
                options={item.options}
                correctIndex={item.correctIndex}
                selectedIndex={item.selectedIndex}
                explanation={item.explanation}
                initialSteps={item.stepByStepSteps}
                initialConceptTip={item.conceptTip}
              />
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
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{activeQuiz.title}</div>
            <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 tabular-nums">
              Question {currentIdx + 1} of {questions.length} · {answeredCount} answered
            </div>
          </div>

          <div
            className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${
              secondsLeft < 60
                ? 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
            {q.questionText}
          </p>

          <div className="space-y-3">
            {q.options.map((opt, optIdx) => {
              const selected = answers[q.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => {
                    const next = { ...answersRef.current, [q.id]: optIdx };
                    answersRef.current = next;
                    setAnswers(next);
                    if (activeQuiz) {
                      void saveQuizDraft(`cbt:${activeQuiz.id}`, next);
                    }
                  }}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-medium'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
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
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                      : isAnswered
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold flex items-center gap-1.5"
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
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          Adaptive Practice, CBT &amp; Mistake Notebook
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Smart drills from our 6,060+ UTME bank, spaced repetition reviews, bookmarked hard questions, and timed CBT sets.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200">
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
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Drill Length:</span>
            <div className="flex gap-2">
              {[10, 15, 20, 40].map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setDrillCount(len)}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-bold ${
                    drillCount === len
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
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
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                      <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        {card.badge}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{card.title}</h2>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startAdaptiveDrill(card.mode, drillCount)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:hover:bg-emerald-500"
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
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {quiz.subjectName} · {quiz.questionCount} questions · {quiz.durationMinutes} min
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{quiz.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{quiz.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                    {quiz.bestScore !== null && quiz.bestScore !== undefined
                      ? `Best: ${quiz.bestScore}%`
                      : 'Not attempted'}
                  </span>
                  <button
                    type="button"
                    disabled={quiz.questionCount === 0}
                    onClick={() => startQuiz(quiz)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start CBT</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Your Quiz History</h2>
            {history.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No CBT attempts recorded yet. Complete a practice quiz above to track your scores.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 pr-4 font-medium">Assessment</th>
                      <th className="py-2.5 px-4 font-medium">Score</th>
                      <th className="py-2.5 px-4 font-medium">Percentage</th>
                      <th className="py-2.5 pl-4 font-medium">Completed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {history.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">{row.quizTitle}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {row.score}/{row.totalQuestions}
                        </td>
                        <td className="py-3 px-4 font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                          {row.percentage}%
                        </td>
                        <td className="py-3 pl-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Mistake Notebook ({activeMistakes.length} Active / {mistakes.length} Total)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Every incorrect answer from drills, quizzes, or Weekly Mocks is diagnosed by error pattern with full solutions.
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

          {mistakes.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  'all',
                  'conceptual_gap',
                  'calculation_error',
                  'formula_misuse',
                  'question_misinterpretation',
                  'retention_decay',
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWeaknessFilter(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border transition ${
                    weaknessFilter === cat
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat === 'all' ? 'All Categories' : WEAKNESS_LABELS[cat]}
                </button>
              ))}
            </div>
          )}

          {mistakes.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Your Mistake Notebook is empty right now. Take any practice drill or quiz to populate weak spots automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {mistakes
                .filter((m) => weaknessFilter === 'all' || m.weaknessCategory === weaknessFilter)
                .map((m) => (
                  <div
                    key={m.questionId}
                    className={`rounded-2xl border p-5 space-y-3 ${
                      m.mastered
                        ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            {m.subjectName || m.subjectId} · {m.topic} · Missed {m.missCount}×
                          </span>
                          {m.weaknessCategory && (
                            <span className="rounded bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-2 py-0.5 text-[10px] font-bold text-rose-800 dark:text-rose-300">
                              {WEAKNESS_LABELS[m.weaknessCategory] ?? m.weaknessCategory}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{m.questionText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMistakeMastered(m.questionId, !m.mastered)}
                        className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold ${
                          m.mastered
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {m.mastered ? 'Mastered ✓' : 'Mark Mastered'}
                      </button>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs text-slate-700 dark:text-slate-300 space-y-2">
                      <p>
                        <strong className="text-emerald-800 dark:text-emerald-400">Correct Answer:</strong>{' '}
                        {String.fromCharCode(65 + m.correctIndex)}. {m.options[m.correctIndex]}
                      </p>
                      <StepByStepExplanation
                        subjectName={m.subjectName}
                        topic={m.topic}
                        questionText={m.questionText}
                        options={m.options}
                        correctIndex={m.correctIndex}
                        explanation={m.explanation}
                      />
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Bookmarked Hard Questions ({bookmarkedQuestions.length}) · Spaced Repetition Due ({dueSrCount})
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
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
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Tap <strong>Save</strong> during any adaptive drill to bookmark tough questions here for quick revision.
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedQuestions.map((bq) => (
                <div key={bq.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        {bq.subjectName} · {bq.topic} ({bq.difficulty})
                      </span>
                      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{bq.questionText}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(bq.id)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs text-slate-700 dark:text-slate-300 space-y-2">
                    <div>
                      <strong className="text-emerald-800 dark:text-emerald-400">Answer:</strong>{' '}
                      {String.fromCharCode(65 + bq.correctIndex)}. {bq.options[bq.correctIndex]}
                    </div>
                    <StepByStepExplanation
                      subjectName={bq.subjectName}
                      topic={bq.topic}
                      questionText={bq.questionText}
                      options={bq.options}
                      correctIndex={bq.correctIndex}
                      explanation={bq.explanation}
                    />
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
