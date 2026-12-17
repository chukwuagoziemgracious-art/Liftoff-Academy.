import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Clock, CloudOff, Lock, PlayCircle, RefreshCw, Trophy } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import { clearMockDraft, getMockDraft, saveMockDraft } from '../lib/offlineDb';
import { LeaderboardCardGenerator } from './LeaderboardCardGenerator';
import { StepByStepExplanation } from './StepByStepExplanation';
import type { MockExamStatus, WeeklyLeaderboard } from '../types/app';

export function MockExamSection() {
  const [status, setStatus] = useState<MockExamStatus | null>(null);
  const [leaderboard, setLeaderboard] = useState<WeeklyLeaderboard | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answersRef = useRef<Record<string, number>>({});
  const attemptEndLocalMsRef = useRef<number>(0);
  const submittingRef = useRef(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [onlyUnanswered, setOnlyUnanswered] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [saveWarning, setSaveWarning] = useState<string | null>(null);
  const [pendingSubmitOffline, setPendingSubmitOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadMockData() {
    setLoading(true);
    setError(null);
    try {
      const [st, lb] = await Promise.all([
        apiRequest<MockExamStatus>('/api/mock-exam/status'),
        apiRequest<WeeklyLeaderboard>('/api/mock-exam/leaderboard'),
      ]);
      setStatus(st);
      setLeaderboard(lb);
      if (st.activeAttempt) {
        const localDraft = await getMockDraft(st.activeAttempt.id);
        const mergedAnswers = {
          ...st.activeAttempt.savedAnswers,
          ...(localDraft?.answers ?? {}),
        };
        answersRef.current = mergedAnswers;
        setAnswers(mergedAnswers);
        attemptEndLocalMsRef.current = Date.now() + st.activeAttempt.remainingSeconds * 1000;
        setRemainingSeconds(st.activeAttempt.remainingSeconds);

        const hasExtraLocal = Object.keys(mergedAnswers).some(
          (k) => mergedAnswers[k] !== st.activeAttempt?.savedAnswers[k],
        );
        if (hasExtraLocal) {
          apiRequest('/api/mock-exam/save', {
            method: 'POST',
            body: { answers: mergedAnswers },
          })
            .then(() => setSaveWarning(null))
            .catch(() =>
              setSaveWarning(
                'Some answers were saved on this device while offline and are waiting to sync.',
              ),
            );
        }
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to load Weekly Mock Exam.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMockData();
  }, []);

  // Drift-resistant live countdown synced to server remainingSeconds
  useEffect(() => {
    if (!status?.activeAttempt) return;
    if (attemptEndLocalMsRef.current <= 0) {
      attemptEndLocalMsRef.current = Date.now() + status.activeAttempt.remainingSeconds * 1000;
    }
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((attemptEndLocalMsRef.current - Date.now()) / 1000));
      setRemainingSeconds(left);
      if (left <= 0) {
        window.clearInterval(timer);
        void handleSubmitMock(true);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status?.activeAttempt?.id]);

  // Periodic background auto-save every 20s & automatic online flush
  useEffect(() => {
    const attemptId = status?.activeAttempt?.id;
    if (!attemptId) return;
    const flushNow = () => {
      apiRequest('/api/mock-exam/save', {
        method: 'POST',
        body: { answers: answersRef.current },
      })
        .then(() => setSaveWarning(null))
        .catch(() => {
          setSaveWarning(
            'Connection interrupted — your mock answers are safely saved on this device.',
          );
        });
    };
    const saver = window.setInterval(flushNow, 20000);
    window.addEventListener('online', flushNow);
    return () => {
      window.clearInterval(saver);
      window.removeEventListener('online', flushNow);
    };
  }, [status?.activeAttempt?.id]);

  async function handleStartMock() {
    setStarting(true);
    setError(null);
    setPendingSubmitOffline(false);
    setSaveWarning(null);
    try {
      await apiRequest('/api/mock-exam/start', { method: 'POST' });
      setCurrentIdx(0);
      await loadMockData();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to start Weekly Mock Exam.');
    } finally {
      setStarting(false);
    }
  }

  async function handlePickAnswer(questionId: string, optionIdx: number) {
    const next = { ...answersRef.current, [questionId]: optionIdx };
    answersRef.current = next;
    setAnswers(next);
    if (status?.activeAttempt?.id) {
      void saveMockDraft(status.activeAttempt.id, next);
    }
    apiRequest('/api/mock-exam/save', {
      method: 'POST',
      body: { answers: { [questionId]: optionIdx } },
    })
      .then(() => setSaveWarning(null))
      .catch(() => {
        setSaveWarning(
          'Connection interrupted — your mock answers are safely saved on this device.',
        );
      });
  }

  function requestManualSubmit() {
    if (!status?.activeAttempt) return;
    const total = status.activeAttempt.questions.length;
    const answered = Object.keys(answersRef.current).length;
    if (answered < total) {
      setConfirmSubmitOpen(true);
      return;
    }
    void handleSubmitMock(false);
  }

  async function handleSubmitMock(auto = false) {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setConfirmSubmitOpen(false);
    setSubmitting(true);
    setError(null);
    try {
      await apiRequest('/api/mock-exam/submit', {
        method: 'POST',
        body: { answers: answersRef.current },
      });
      if (status?.activeAttempt?.id) {
        await clearMockDraft(status.activeAttempt.id);
      }
      setPendingSubmitOffline(false);
      setSaveWarning(null);
      await loadMockData();
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : 'Unable to submit mock exam. Your answers remain saved on this device.';
      if (err instanceof ApiError && err.isOffline) {
        setPendingSubmitOffline(true);
      }
      setError(
        auto
          ? `Time elapsed, but submission could not reach the server: ${msg}`
          : msg,
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-80 animate-pulse" />;
  }

  if (!status) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-2xl p-6 text-sm text-red-700 dark:text-red-300">
        {error ?? 'Weekly Mock Exam unavailable.'}
      </div>
    );
  }

  // ACTIVE EXAM WORKSPACE
  if (status.activeAttempt) {
    const questions = status.activeAttempt.questions;
    const visibleIndexes = onlyUnanswered
      ? questions.map((q, i) => (answers[q.id] === undefined ? i : -1)).filter((i) => i >= 0)
      : questions.map((_, i) => i);

    const safeIdx = visibleIndexes.includes(currentIdx)
      ? currentIdx
      : (visibleIndexes[0] ?? 0);
    const activeQ = questions[safeIdx];

    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-5">
        <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-emerald-300">
              Weekly UTME Mock Exam · {status.subjectNames.join(' · ')}
            </div>
            <div className="font-display text-lg font-bold tabular-nums">
              {answeredCount} of {questions.length} answered
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 font-mono text-lg font-bold tabular-nums flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              disabled={submitting}
              onClick={requestManualSubmit}
              className="min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              {submitting ? 'Submitting...' : 'Submit Exam'}
            </button>
          </div>
        </div>

        {(saveWarning || pendingSubmitOffline) && (
          <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-200 rounded-xl px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <CloudOff className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              <span>
                {saveWarning ??
                  'Submission pending connection — your saved answers are intact on this device.'}
              </span>
            </span>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSubmitMock(false)}
              className="min-h-[34px] px-3 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Submit</span>
            </button>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-800 dark:text-red-200 flex flex-wrap items-center justify-between gap-2">
            <span>{error}</span>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSubmitMock(false)}
              className="min-h-[34px] px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-semibold"
            >
              Retry Submission
            </button>
          </div>
        )}

        {confirmSubmitOpen && (
          <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-amber-950 dark:text-amber-200">
                Unanswered Questions Remaining ({questions.length - answeredCount} unanswered)
              </div>
              <p className="text-xs text-amber-900 dark:text-amber-300">
                You have answered {answeredCount} of {questions.length} questions. Unanswered items
                receive 0 marks (no negative marking). Submitting locks this week’s single attempt.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="min-h-[40px] px-3.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap"
              >
                Return to Exam
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSubmitMock(false)}
                className="min-h-[40px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        )}

        {activeQ ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{activeQ.subjectName}</span>
                <span className="tabular-nums">
                  Question {safeIdx + 1} of {questions.length}
                </span>
              </div>

              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                {activeQ.questionText}
              </h2>

              <div className="space-y-2.5">
                {activeQ.options.map((opt, idx) => {
                  const chosen = answers[activeQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePickAnswer(activeQ.id, idx)}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm flex items-start gap-3 transition-colors ${
                        chosen
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100 font-semibold'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="font-mono font-bold text-xs mt-0.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx(Math.max(0, safeIdx - 1))}
                  className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safeIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx(Math.min(questions.length - 1, safeIdx + 1))}
                  className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold disabled:opacity-40"
                >
                  Next Question
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">Question Palette</h3>
                <button
                  type="button"
                  onClick={() => setOnlyUnanswered((v) => !v)}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                >
                  {onlyUnanswered ? 'Show All' : 'Filter Unanswered'}
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === safeIdx;
                  if (onlyUnanswered && isAnswered) return null;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`min-h-[40px] rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors ${
                        isCurrent
                          ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                          : isAnswered
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-sm text-slate-700 dark:text-slate-200">
            All questions have been answered! Click <strong>Submit Exam</strong> above to record
            your score.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status & Exam Launch Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Weekly JAMB Simulation · Saturdays 8:00 AM – 6:00 PM WAT
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Weekly Mock Examination ({status.examDateLabel})
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Shared question set for your 4-subject group:{' '}
              <strong className="text-slate-900 dark:text-slate-100">{status.subjectNames.join(' · ')}</strong>
            </p>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3">
            {status.questionCount}
            {status.expectedTotalQuestions ? ` / ${status.expectedTotalQuestions}` : ''} Questions ·{' '}
            {status.durationMinutes} Minutes · Scored Over 400
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 space-y-2">
          <div>{status.windowMessage}</div>
          {status.subjectCounts && status.subjectCounts.length > 0 && (
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Paper Blueprint (60 English + 40 × 3):{' '}
              {status.subjectCounts
                .map((sc) => `${sc.subjectName} (${sc.count}/${sc.target})`)
                .join(' · ')}
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-800 dark:text-red-200">
            {error}
          </div>
        )}

        {status.completedAttempt ? (
          <div className="border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/40 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Award className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                <div>
                  <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                    Mock Exam Submitted · {new Date(status.completedAttempt.submittedAt).toLocaleString()}
                  </div>
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    Score: {status.completedAttempt.scoreOver400} / 400
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                Raw Accuracy: {status.completedAttempt.rawCorrect}/
                {status.completedAttempt.totalQuestions}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {status.completedAttempt.subjectBreakdown.map((sb) => (
                <div
                  key={sb.subjectId}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1"
                >
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate">
                    {sb.subjectName}
                  </div>
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    {sb.scoreOver100} / 100
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {sb.correct} of {sb.total} correct
                  </div>
                </div>
              ))}
            </div>

            {status.scoringNotice && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{status.scoringNotice}</p>
            )}

            {status.resultsReleased && status.reviewQuestions && status.reviewQuestions.length > 0 ? (
              <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800/80 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="min-h-[40px] px-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  {showReview
                    ? 'Hide Answer Keys & Explanations'
                    : `Review Answers & Explanations (${status.reviewQuestions.length})`}
                </button>

                {showReview && (
                  <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                    {status.reviewQuestions.map((rq, idx) => {
                      const isCorrect = rq.selectedIndex === rq.correctIndex;
                      return (
                        <div
                          key={rq.id}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                              Q{idx + 1} · {rq.subjectName}
                            </span>
                            <span
                              className={`font-semibold ${
                                isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                              }`}
                            >
                              {rq.selectedIndex === null
                                ? 'Unanswered'
                                : isCorrect
                                  ? 'Correct'
                                  : 'Incorrect'}
                            </span>
                          </div>
                          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{rq.questionText}</div>
                          <div className="text-slate-700 dark:text-slate-300">
                            Your Choice:{' '}
                            <strong>
                              {rq.selectedIndex !== null
                                ? `${String.fromCharCode(65 + rq.selectedIndex)}. ${rq.options[rq.selectedIndex]}`
                                : 'None'}
                            </strong>{' '}
                            · Verified Key:{' '}
                            <strong className="text-emerald-700 dark:text-emerald-400">
                              {String.fromCharCode(65 + rq.correctIndex)}. {rq.options[rq.correctIndex]}
                            </strong>
                          </div>
                          <StepByStepExplanation
                            subjectName={rq.subjectName}
                            questionText={rq.questionText}
                            options={rq.options}
                            correctIndex={rq.correctIndex}
                            selectedIndex={rq.selectedIndex}
                            explanation={rq.explanation}
                            initialSteps={rq.stepByStepSteps}
                            initialConceptTip={rq.conceptTip}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800/80 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                <span>
                  Detailed answer keys and explanations unlock after results are released (Saturday
                  6:00 PM WAT or administrator publication).
                </span>
              </div>
            )}
          </div>
        ) : status.isSaturdayWindowOpen ? (
          status.paperApproved ? (
            <button
              type="button"
              disabled={starting}
              onClick={handleStartMock}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2"
            >
              <PlayCircle className="w-5 h-5" />
              <span>
                {starting
                  ? 'Preparing Exam Paper...'
                  : `Begin Weekly Mock Exam (${status.durationMinutes} min)`}
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
              <Lock className="w-4 h-4 shrink-0" />
              <span>
                Your combination’s mock paper is waiting for administrator approval before opening.
              </span>
            </div>
          )
        ) : null}
      </section>

      {/* Saturday 6:00 PM Published Leaderboard */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Saturday Mock Exam Leaderboard
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Published Saturdays at 6:00 PM WAT · Ranked by UTME score out of 400
              </p>
            </div>
          </div>
          {leaderboard?.myPosition && (
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              Your Position: #{leaderboard.myPosition.rank} · {leaderboard.myPosition.scoreOver400}
              /400
            </div>
          )}
        </div>

        {!leaderboard?.isPublished ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            This week’s official leaderboard is not yet published. Results are released every
            Saturday at 6:00 PM WAT once the examination window closes.
          </p>
        ) : leaderboard.entries.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Leaderboard is published, with zero completed submissions recorded for this week.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 divide-y divide-slate-100 dark:divide-slate-800">
              {leaderboard.entries.map((entry) => (
                <div
                  key={entry.studentId}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums w-8">
                      #{entry.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5">
                        <span>{entry.studentName}</span>
                        {entry.rank === 1 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{entry.combinationLabel}</div>
                      {entry.subjectScores && (
                        <div className="text-[11px] text-slate-600 dark:text-slate-400 font-mono tabular-nums truncate">
                          {entry.subjectScores
                            .map((s) => `${s.subjectName.split(' ')[0]} ${s.scoreOver100}`)
                            .join(' · ')}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                    {entry.scoreOver400} / 400
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <LeaderboardCardGenerator
                examDateLabel={leaderboard.examDateLabel}
                entries={leaderboard.entries}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
