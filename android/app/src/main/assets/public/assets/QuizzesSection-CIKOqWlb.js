import { D as ApiError, E as require_jsx_runtime, O as apiRequest, Q as Clock, U as RotateCcw, ct as createLucideIcon, d as queueOfflineAction, dt as __toESM, et as CircleCheck, g as saveQuizDraft, l as getOfflineBundle, n as clearQuizDraft, st as ArrowRight, u as getQuizDraft, ut as require_react } from "./index-Df1FCJhi.js";
import { t as ArrowLeft } from "./arrow-left-DutC3XZU.js";
import { t as Bookmark } from "./bookmark-AmqukzGv.js";
import { t as Flame } from "./flame-CbrJWY4I.js";
import { t as Play } from "./play-DXPSr0G-.js";
import { t as Sparkles } from "./sparkles-DySYbZBg.js";
import { t as Target } from "./target-CckAxuoq.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpenCheck = createLucideIcon("book-open-check", [
	["path", {
		d: "M12 21V7",
		key: "gj6g52"
	}],
	["path", {
		d: "m16 12 2 2 4-4",
		key: "mdajum"
	}],
	["path", {
		d: "M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",
		key: "8arnkb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Brain = createLucideIcon("brain", [
	["path", {
		d: "M12 18V5",
		key: "adv99a"
	}],
	["path", {
		d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",
		key: "1e3is1"
	}],
	["path", {
		d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",
		key: "1gqd8o"
	}],
	["path", {
		d: "M17.997 5.125a4 4 0 0 1 2.526 5.77",
		key: "iwvgf7"
	}],
	["path", {
		d: "M18 18a4 4 0 0 0 2-7.464",
		key: "efp6ie"
	}],
	["path", {
		d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",
		key: "1gq6am"
	}],
	["path", {
		d: "M6 18a4 4 0 0 1-2-7.464",
		key: "k1g0md"
	}],
	["path", {
		d: "M6.003 5.125a4 4 0 0 0-2.526 5.77",
		key: "q97ue3"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleX = createLucideIcon("circle-x", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]);
// src/components/QuizzesSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WEAKNESS_LABELS = {
	conceptual_gap: "Conceptual Gap",
	calculation_error: "Calculation Slip",
	formula_misuse: "Formula / Law Misuse",
	question_misinterpretation: "Wording / Question Trap",
	retention_decay: "Memory Decay (Repeat Miss)"
};
function QuizzesSection({ initialPracticeTarget, onConsumedInitialTarget, onQueuedOfflineAction }) {
	const [sectionTab, setSectionTab] = (0, import_react.useState)("adaptive");
	const [quizzes, setQuizzes] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [mistakes, setMistakes] = (0, import_react.useState)([]);
	const [weaknessFilter, setWeaknessFilter] = (0, import_react.useState)("all");
	const [bookmarkedQuestions, setBookmarkedQuestions] = (0, import_react.useState)([]);
	const [dueSrCount, setDueSrCount] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [notice, setNotice] = (0, import_react.useState)("");
	const [adaptiveQuestions, setAdaptiveQuestions] = (0, import_react.useState)([]);
	const [adaptiveOfflineAnswers, setAdaptiveOfflineAnswers] = (0, import_react.useState)({});
	const [adaptiveModeLabel, setAdaptiveModeLabel] = (0, import_react.useState)("");
	const [adaptiveIdx, setAdaptiveIdx] = (0, import_react.useState)(0);
	const [adaptiveAnswers, setAdaptiveAnswers] = (0, import_react.useState)({});
	const adaptiveAnswersRef = (0, import_react.useRef)({});
	const adaptiveEndLocalMsRef = (0, import_react.useRef)(0);
	const adaptiveSubmittingRef = (0, import_react.useRef)(false);
	const [adaptiveSecondsLeft, setAdaptiveSecondsLeft] = (0, import_react.useState)(0);
	const [adaptiveResult, setAdaptiveResult] = (0, import_react.useState)(null);
	const [adaptiveSubmitting, setAdaptiveSubmitting] = (0, import_react.useState)(false);
	const [drillCount, setDrillCount] = (0, import_react.useState)(15);
	const [activeQuiz, setActiveQuiz] = (0, import_react.useState)(null);
	const [questions, setQuestions] = (0, import_react.useState)([]);
	const [currentIdx, setCurrentIdx] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const answersRef = (0, import_react.useRef)({});
	const cbtEndLocalMsRef = (0, import_react.useRef)(0);
	const submittingRef = (0, import_react.useRef)(false);
	const offlineQuizAnswerLookup = (0, import_react.useRef)({});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	async function loadAllData() {
		setLoading(true);
		try {
			const [quizRes, mistakeRes] = await Promise.all([apiRequest("/api/quizzes"), apiRequest("/api/learning/mistakes")]);
			setQuizzes(quizRes.quizzes);
			setHistory(quizRes.history);
			setMistakes(mistakeRes.mistakes);
			setBookmarkedQuestions(mistakeRes.bookmarkedQuestions);
			setDueSrCount(mistakeRes.dueSpacedRepetitionCount);
		} catch {
			const cached = await getOfflineBundle();
			if (cached) {
				setQuizzes(cached.quizzes.map((q) => ({
					...q,
					subjectName: q.subjectName ?? cached.subjects.find((s) => s.id === q.subjectId)?.name ?? "Subject",
					questionCount: q.questions.length,
					bestScore: null
				})));
				setNotice("Offline mode: Adaptive Progressive Drills and downloaded CBT Quizzes are available from your saved study pack.");
			}
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadAllData();
	}, []);
	(0, import_react.useEffect)(() => {
		if (initialPracticeTarget) {
			setSectionTab("adaptive");
			startAdaptiveDrill(initialPracticeTarget.mode, drillCount, initialPracticeTarget);
			onConsumedInitialTarget?.();
		}
	}, [initialPracticeTarget]);
	(0, import_react.useEffect)(() => {
		if (!activeQuiz || result) return;
		const timer = window.setInterval(() => {
			const left = Math.max(0, Math.ceil((cbtEndLocalMsRef.current - Date.now()) / 1e3));
			setSecondsLeft(left);
			if (left <= 0) {
				window.clearInterval(timer);
				handleSubmitQuiz();
			}
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [activeQuiz?.id, Boolean(result)]);
	(0, import_react.useEffect)(() => {
		if (adaptiveQuestions.length === 0 || adaptiveResult) return;
		const timer = window.setInterval(() => {
			const left = Math.max(0, Math.ceil((adaptiveEndLocalMsRef.current - Date.now()) / 1e3));
			setAdaptiveSecondsLeft(left);
			if (left <= 0) {
				window.clearInterval(timer);
				handleSubmitAdaptive();
			}
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [adaptiveQuestions.length > 0, Boolean(adaptiveResult)]);
	async function startAdaptiveDrill(mode, count = drillCount, target) {
		setNotice("");
		setAdaptiveResult(null);
		adaptiveAnswersRef.current = {};
		setAdaptiveAnswers({});
		setAdaptiveIdx(0);
		setAdaptiveOfflineAnswers({});
		const labels = {
			progressive: "Progressive SS3 Challenge",
			weak_areas: "Weak Topics Targeted Drill",
			spaced_repetition: "Spaced Repetition Review",
			mistakes: "Mistake Notebook Retest",
			topic: target?.topicTitle ? `Topic Drill · ${target.topicTitle}` : "Syllabus Topic Drill",
			novel: "Wounds to Wings (2027 Novel Drill)"
		};
		setAdaptiveModeLabel(labels[mode]);
		try {
			const res = await apiRequest("/api/practice/generate", {
				method: "POST",
				body: {
					mode,
					count,
					subjectId: target?.subjectId,
					syllabusTopicId: target?.syllabusTopicId
				}
			});
			if (res.questions.length === 0) {
				setNotice(mode === "mistakes" ? "No active mistakes left in your Mistake Notebook! Try Progressive Challenge." : mode === "spaced_repetition" ? "No spaced repetition cards due right now! Great consistency." : mode === "novel" ? "No approved Wounds to Wings questions yet. Admin can review/import novel questions in Admin Console." : mode === "topic" ? "No questions matched that specific syllabus topic yet. Try Progressive SS3 Challenge." : "No matching questions found for this mode.");
				return;
			}
			const totalSecs = Math.max(5, res.questions.length) * 50;
			adaptiveEndLocalMsRef.current = Date.now() + totalSecs * 1e3;
			setAdaptiveSecondsLeft(totalSecs);
			setAdaptiveQuestions(res.questions);
		} catch {
			const offlinePool = (await getOfflineBundle())?.offlinePracticeQuestions ?? [];
			if (offlinePool.length === 0) {
				setNotice("Offline practice requires downloading a study pack while connected.");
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
			const picked = [...scopedPool].sort(() => Math.random() - .5).slice(0, count);
			const lookup = {};
			picked.forEach((p) => {
				lookup[p.id] = p;
			});
			const totalSecs = Math.max(5, picked.length) * 50;
			adaptiveEndLocalMsRef.current = Date.now() + totalSecs * 1e3;
			setAdaptiveSecondsLeft(totalSecs);
			setAdaptiveOfflineAnswers(lookup);
			setAdaptiveQuestions(picked.map((p) => ({
				id: p.id,
				subjectId: p.subjectId,
				subjectName: p.subjectName,
				syllabusTopicId: p.syllabusTopicId,
				topic: p.topic,
				difficulty: p.difficulty,
				questionText: p.questionText,
				options: p.options,
				isBookmarked: false
			})));
			setNotice("Running offline practice drill from your saved bundle.");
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
				const outcomes = [];
				const breakdown = adaptiveQuestions.map((q) => {
					const full = adaptiveOfflineAnswers[q.id];
					const chosen = currentAnswers[q.id] ?? null;
					const isCorrect = full ? chosen === full.correctIndex : false;
					if (isCorrect) score += 1;
					outcomes.push({
						questionId: q.id,
						selectedIndex: chosen,
						isCorrect
					});
					return {
						questionId: q.id,
						subjectId: q.subjectId,
						topic: q.topic,
						questionText: q.questionText,
						options: q.options,
						selectedIndex: chosen,
						correctIndex: full?.correctIndex ?? 0,
						isCorrect,
						explanation: full?.explanation ?? ""
					};
				});
				await queueOfflineAction({
					type: "practice_result",
					outcomes
				});
				await onQueuedOfflineAction?.();
				setAdaptiveResult({
					score,
					totalQuestions: breakdown.length,
					percentage: breakdown.length > 0 ? Math.round(score / breakdown.length * 100) : 0,
					breakdown
				});
				setNotice("Graded offline — results queued to update your mastery and spaced repetition when back online.");
			} else {
				const res = await apiRequest("/api/practice/submit", {
					method: "POST",
					body: {
						answers: currentAnswers,
						questionIds: qIds
					}
				});
				setAdaptiveResult(res.result);
				await loadAllData();
			}
		} catch (err) {
			setNotice(err instanceof ApiError && err.isOffline ? "Connection dropped before grading — please reconnect and click Submit Adaptive Drill again. Your answers are preserved." : err instanceof ApiError ? err.message : "Unable to submit drill right now. Your answers are still selected.");
		} finally {
			adaptiveSubmittingRef.current = false;
			setAdaptiveSubmitting(false);
		}
	}
	async function toggleBookmark(questionId) {
		try {
			const res = await apiRequest(`/api/learning/bookmarks/${questionId}`, { method: "POST" });
			setAdaptiveQuestions((prev) => prev.map((q) => q.id === questionId ? {
				...q,
				isBookmarked: res.bookmarked
			} : q));
			await loadAllData();
		} catch {
			setNotice("Bookmarking requires an active connection.");
		}
	}
	async function toggleMistakeMastered(questionId, mastered) {
		try {
			await apiRequest(`/api/learning/mistakes/${questionId}/mastered`, {
				method: "POST",
				body: { mastered }
			});
			await loadAllData();
		} catch (err) {
			setNotice(err instanceof ApiError ? err.message : "Unable to update mistake status while disconnected.");
		}
	}
	async function startQuiz(quiz) {
		setResult(null);
		setNotice("");
		setCurrentIdx(0);
		offlineQuizAnswerLookup.current = {};
		const initialAnswers = await getQuizDraft(`cbt:${quiz.id}`) ?? {};
		answersRef.current = initialAnswers;
		setAnswers(initialAnswers);
		try {
			const data = await apiRequest(`/api/quizzes/${quiz.id}`);
			const totalSecs = (quiz.durationMinutes || 10) * 60;
			cbtEndLocalMsRef.current = Date.now() + totalSecs * 1e3;
			setQuestions(data.questions);
			setSecondsLeft(totalSecs);
			setActiveQuiz(quiz);
		} catch {
			const bundled = (await getOfflineBundle())?.quizzes.find((q) => q.id === quiz.id);
			if (!bundled || bundled.questions.length === 0) {
				setNotice("This CBT quiz is not in your downloaded offline bundle yet. Connect to download your study pack.");
				return;
			}
			const lookup = {};
			for (const bq of bundled.questions) lookup[bq.id] = {
				correctIndex: bq.correctIndex,
				explanation: bq.explanation
			};
			offlineQuizAnswerLookup.current = lookup;
			const totalSecs = (bundled.durationMinutes || 10) * 60;
			cbtEndLocalMsRef.current = Date.now() + totalSecs * 1e3;
			setQuestions(bundled.questions.map((q, idx) => ({
				id: q.id,
				quizId: q.quizId ?? bundled.id,
				questionText: q.questionText,
				options: q.options,
				sortOrder: q.sortOrder ?? idx + 1
			})));
			setSecondsLeft(totalSecs);
			setActiveQuiz(quiz);
			setNotice("Running offline CBT quiz from your downloaded study pack.");
		}
	}
	async function handleSubmitQuiz() {
		if (!activeQuiz || submittingRef.current) return;
		submittingRef.current = true;
		setSubmitting(true);
		const submittedAnswers = answersRef.current;
		try {
			const res = await apiRequest(`/api/quizzes/${activeQuiz.id}/submit`, {
				method: "POST",
				body: { answers: submittedAnswers }
			});
			await clearQuizDraft(`cbt:${activeQuiz.id}`);
			setResult(res.result);
			await loadAllData();
		} catch (err) {
			const lookup = Object.keys(offlineQuizAnswerLookup.current).length > 0 ? offlineQuizAnswerLookup.current : await (async () => {
				const bundled = (await getOfflineBundle())?.quizzes.find((q) => q.id === activeQuiz.id);
				const map = {};
				bundled?.questions.forEach((bq) => {
					map[bq.id] = {
						correctIndex: bq.correctIndex,
						explanation: bq.explanation
					};
				});
				return map;
			})();
			if (Object.keys(lookup).length > 0) {
				let score = 0;
				const outcomes = [];
				const breakdown = questions.map((q) => {
					const refItem = lookup[q.id];
					const chosen = submittedAnswers[q.id] ?? null;
					const isCorrect = refItem ? chosen === refItem.correctIndex : false;
					if (isCorrect) score += 1;
					outcomes.push({
						questionId: q.id,
						selectedIndex: chosen,
						isCorrect
					});
					return {
						questionId: q.id,
						questionText: q.questionText,
						options: q.options,
						selectedIndex: chosen,
						correctIndex: refItem?.correctIndex ?? 0,
						isCorrect,
						explanation: refItem?.explanation ?? ""
					};
				});
				await queueOfflineAction({
					type: "practice_result",
					outcomes
				});
				await onQueuedOfflineAction?.();
				await clearQuizDraft(`cbt:${activeQuiz.id}`);
				setResult({
					id: `offline-${Date.now()}`,
					quizId: activeQuiz.id,
					quizTitle: activeQuiz.title,
					score,
					totalQuestions: questions.length,
					percentage: questions.length > 0 ? Math.round(score / questions.length * 100) : 0,
					completedAt: (/* @__PURE__ */ new Date()).toISOString(),
					breakdown
				});
				setNotice("CBT graded offline — answers queued to sync your progress when back online.");
			} else setNotice(err instanceof ApiError ? err.message : "Unable to submit CBT right now. Your selected answers remain preserved.");
		} finally {
			submittingRef.current = false;
			setSubmitting(false);
		}
	}
	function formatTimer(totalSec) {
		const mins = Math.floor(Math.max(0, totalSec) / 60);
		const secs = Math.max(0, totalSec) % 60;
		return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	}
	if (loading && !activeQuiz && adaptiveQuestions.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500",
		children: "Loading CBT practice engine, mistake notebook & spaced repetition..."
	});
	if (adaptiveResult) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setAdaptiveResult(null);
						setAdaptiveQuestions([]);
					},
					className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Practice Hub" })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-emerald-700",
							children: "Adaptive Practice Completed"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold text-slate-900",
							children: adaptiveModeLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600",
							children: "Any missed questions have been added to your Mistake Notebook and scheduled for Spaced Repetition (1d → 3d → 7d → 14d → 30d)."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-6 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-slate-500",
						children: "Score"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-3xl font-extrabold text-slate-900 tabular-nums",
						children: [
							adaptiveResult.score,
							"/",
							adaptiveResult.totalQuestions
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-slate-500",
						children: "Accuracy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `font-display text-3xl font-extrabold tabular-nums ${adaptiveResult.percentage >= 65 ? "text-emerald-600" : "text-amber-600"}`,
						children: [adaptiveResult.percentage, "%"]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "space-y-4",
				children: adaptiveResult.breakdown.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
									children: item.topic
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-medium text-sm sm:text-base text-slate-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-slate-500 mr-2 tabular-nums",
										children: [
											"Q",
											idx + 1,
											"."
										]
									}), item.questionText]
								})]
							}), item.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correct" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saved to Mistakes" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: item.options.map((opt, optIdx) => {
								const isCorrectOpt = optIdx === item.correctIndex;
								const isSelectedOpt = optIdx === item.selectedIndex;
								let style = "border-slate-200 bg-slate-50 text-slate-700";
								if (isCorrectOpt) style = "border-emerald-300 bg-emerald-50 text-emerald-900 font-medium";
								else if (isSelectedOpt && !isCorrectOpt) style = "border-red-300 bg-red-50 text-red-900";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `px-3.5 py-2.5 rounded-xl border text-sm flex items-center gap-2.5 ${style}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold",
										children: [String.fromCharCode(65 + optIdx), "."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
								}, optIdx);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-900",
								children: "Explanation: "
							}), item.explanation]
						})
					]
				}, item.questionId))
			})
		]
	});
	if (adaptiveQuestions.length > 0) {
		const q = adaptiveQuestions[adaptiveIdx];
		const answeredCount = Object.keys(adaptiveAnswers).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl mx-auto space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-emerald-700 font-semibold truncate",
						children: [
							adaptiveModeLabel,
							" · ",
							q.subjectName
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display font-bold text-sm sm:text-base text-slate-900 tabular-nums",
						children: [
							"Question ",
							adaptiveIdx + 1,
							" of ",
							adaptiveQuestions.length,
							" · ",
							answeredCount,
							" answered"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => toggleBookmark(q.id),
						className: "min-h-[40px] px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${q.isBookmarked ? "fill-amber-500 text-amber-500" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: q.isBookmarked ? "Saved" : "Save"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${adaptiveSecondsLeft < 60 ? "bg-red-50 border-red-200 text-red-700" : "bg-slate-50 border-slate-200 text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTimer(adaptiveSecondsLeft) })]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600",
							children: [
								q.topic,
								" · ",
								q.difficulty
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug",
							children: q.questionText
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: q.options.map((opt, optIdx) => {
							const selected = adaptiveAnswers[q.id] === optIdx;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const next = {
										...adaptiveAnswersRef.current,
										[q.id]: optIdx
									};
									adaptiveAnswersRef.current = next;
									setAdaptiveAnswers(next);
								},
								className: `w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${selected ? "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium" : "border-slate-200 bg-white hover:bg-slate-50 text-slate-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${selected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"}`,
									children: String.fromCharCode(65 + optIdx)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
							}, optIdx);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-4 border-t border-slate-100 flex flex-wrap gap-2",
						children: adaptiveQuestions.map((item, idx) => {
							const isAnswered = adaptiveAnswers[item.id] !== void 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAdaptiveIdx(idx),
								className: `w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors tabular-nums ${idx === adaptiveIdx ? "bg-slate-900 text-white border-slate-900" : isAnswered ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-white text-slate-600 border-slate-200"}`,
								children: idx + 1
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 border-t border-slate-200 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (adaptiveIdx === 0) setAdaptiveQuestions([]);
								else setAdaptiveIdx((i) => Math.max(0, i - 1));
							},
							className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adaptiveIdx === 0 ? "Exit" : "Previous" })]
						}), adaptiveIdx < adaptiveQuestions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAdaptiveIdx((i) => Math.min(adaptiveQuestions.length - 1, i + 1)),
							className: "min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: adaptiveSubmitting,
							onClick: handleSubmitAdaptive,
							className: "min-h-[44px] px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold",
							children: adaptiveSubmitting ? "Grading..." : "Submit Adaptive Drill"
						})]
					})
				]
			})]
		});
	}
	if (activeQuiz && result) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setActiveQuiz(null);
						setResult(null);
					},
					className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Quizzes" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => startQuiz(activeQuiz),
					className: "min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retake Drill" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-emerald-700",
							children: "CBT Score Summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold text-slate-900",
							children: result.quizTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-slate-600",
							children: ["Completed ", new Date(result.completedAt).toLocaleString()]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-6 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-slate-500",
						children: "Score"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-3xl font-extrabold text-slate-900 tabular-nums",
						children: [
							result.score,
							"/",
							result.totalQuestions
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-slate-500",
						children: "Percentage"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `font-display text-3xl font-extrabold tabular-nums ${result.percentage >= 60 ? "text-emerald-600" : "text-amber-600"}`,
						children: [result.percentage, "%"]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold text-slate-900",
					children: "Question Review & Explanations"
				}), result.breakdown.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-medium text-sm sm:text-base text-slate-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-slate-500 mr-2 tabular-nums",
									children: [
										"Q",
										idx + 1,
										"."
									]
								}), item.questionText]
							}), item.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correct" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Incorrect" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: item.options.map((opt, optIdx) => {
								const isCorrectOpt = optIdx === item.correctIndex;
								const isSelectedOpt = optIdx === item.selectedIndex;
								let style = "border-slate-200 bg-slate-50 text-slate-700";
								if (isCorrectOpt) style = "border-emerald-300 bg-emerald-50 text-emerald-900 font-medium";
								else if (isSelectedOpt && !isCorrectOpt) style = "border-red-300 bg-red-50 text-red-900";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `px-3.5 py-2.5 rounded-xl border text-sm flex items-center gap-2.5 ${style}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold",
										children: [String.fromCharCode(65 + optIdx), "."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
								}, optIdx);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-900",
								children: "Explanation: "
							}), item.explanation]
						})
					]
				}, item.questionId))]
			})
		]
	});
	if (activeQuiz && questions.length > 0) {
		const q = questions[currentIdx];
		const answeredCount = Object.keys(answers).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl mx-auto space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-slate-500 truncate",
						children: activeQuiz.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display font-bold text-sm sm:text-base text-slate-900 tabular-nums",
						children: [
							"Question ",
							currentIdx + 1,
							" of ",
							questions.length,
							" · ",
							answeredCount,
							" answered"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold flex items-center gap-2 tabular-nums shrink-0 ${secondsLeft < 60 ? "bg-red-50 border-red-200 text-red-700" : "bg-slate-50 border-slate-200 text-slate-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTimer(secondsLeft) })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug",
						children: q.questionText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: q.options.map((opt, optIdx) => {
							const selected = answers[q.id] === optIdx;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const next = {
										...answersRef.current,
										[q.id]: optIdx
									};
									answersRef.current = next;
									setAnswers(next);
									if (activeQuiz) saveQuizDraft(`cbt:${activeQuiz.id}`, next);
								},
								className: `w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base flex items-center gap-3.5 transition-colors ${selected ? "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium" : "border-slate-200 bg-white hover:bg-slate-50 text-slate-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${selected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"}`,
									children: String.fromCharCode(65 + optIdx)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
							}, optIdx);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-4 border-t border-slate-100 flex flex-wrap gap-2",
						children: questions.map((item, idx) => {
							const isAnswered = answers[item.id] !== void 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentIdx(idx),
								className: `w-10 h-10 rounded-lg font-mono text-xs font-bold border transition-colors tabular-nums ${idx === currentIdx ? "bg-slate-900 text-white border-slate-900" : isAnswered ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-white text-slate-600 border-slate-200"}`,
								children: idx + 1
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-4 border-t border-slate-200 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: currentIdx === 0,
							onClick: () => setCurrentIdx((i) => Math.max(0, i - 1)),
							className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 disabled:opacity-40 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous" })]
						}), currentIdx < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1)),
							className: "min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: submitting,
							onClick: handleSubmitQuiz,
							className: "min-h-[44px] px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold",
							children: submitting ? "Grading..." : "Submit CBT Exam"
						})]
					})
				]
			})]
		});
	}
	const activeMistakes = mistakes.filter((m) => !m.mastered);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold text-slate-900",
					children: "Adaptive Practice, CBT & Mistake Notebook"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600",
					children: "Smart drills from our 6,060+ UTME bank, spaced repetition reviews, bookmarked hard questions, and timed CBT sets."
				})]
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900",
				children: notice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					{
						id: "adaptive",
						label: "Adaptive UTME Drills",
						icon: Sparkles
					},
					{
						id: "cbt",
						label: `CBT Quizzes (${quizzes.length})`,
						icon: Play
					},
					{
						id: "mistakes",
						label: `Mistake Notebook (${activeMistakes.length})`,
						icon: Target
					},
					{
						id: "bookmarks",
						label: `Bookmarks & Due SR (${dueSrCount})`,
						icon: Bookmark
					}
				].map((tab) => {
					const Icon = tab.icon;
					const active = sectionTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSectionTab(tab.id),
						className: `inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${active ? "bg-emerald-700 text-white shadow-xs" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), tab.label]
					}, tab.id);
				})
			}),
			sectionTab === "adaptive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold text-slate-700",
						children: "Drill Length:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: [
							10,
							15,
							20,
							40
						].map((len) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDrillCount(len),
							className: `min-h-[38px] rounded-lg px-3 text-xs font-bold ${drillCount === len ? "bg-slate-900 text-white" : "border border-slate-200 bg-slate-50 text-slate-700"}`,
							children: [len, " Qs"]
						}, len))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: [
						{
							mode: "progressive",
							title: "Progressive SS3 Challenge",
							desc: "Balanced mix across your 4 subjects moving from foundational checks to tough SS3 & Further-Math UTME questions.",
							icon: Flame,
							badge: "Recommended"
						},
						{
							mode: "weak_areas",
							title: "Weak Areas Intensive",
							desc: "Prioritizes IBASS syllabus topics where your accuracy is below 70% or where errors were recorded.",
							icon: Target,
							badge: "Adaptive"
						},
						{
							mode: "spaced_repetition",
							title: `Spaced Repetition Due (${dueSrCount})`,
							desc: "Re-tests missed questions right as your memory curve hits 1d, 3d, 7d, 14d, or 30d intervals.",
							icon: Brain,
							badge: `${dueSrCount} due`
						},
						{
							mode: "mistakes",
							title: `Mistake Notebook Retest (${activeMistakes.length})`,
							desc: "Clear unmastered questions you previously got wrong across practice, quizzes, and mock exams.",
							icon: RotateCcw,
							badge: `${activeMistakes.length} active`
						},
						{
							mode: "novel",
							title: "Wounds to Wings Drill",
							desc: "Practice verified UTME comprehension questions on the 2027 compulsory Use of English novel.",
							icon: BookOpenCheck,
							badge: "2027 Text"
						}
					].map((card) => {
						const Icon = card.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800",
											children: card.badge
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-base font-bold text-slate-900",
										children: card.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs leading-relaxed text-slate-600",
										children: card.desc
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => startAdaptiveDrill(card.mode, drillCount),
								className: "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }),
									"Start ",
									drillCount,
									"-Question Drill"
								]
							})]
						}, card.mode);
					})
				})]
			}),
			sectionTab === "cbt" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
					children: quizzes.map((quiz) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-medium text-slate-500 tabular-nums",
									children: [
										quiz.subjectName,
										" · ",
										quiz.questionCount,
										" questions · ",
										quiz.durationMinutes,
										" min"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base font-bold text-slate-900",
									children: quiz.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-600",
									children: quiz.description
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-slate-100 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-600 tabular-nums",
								children: quiz.bestScore !== null && quiz.bestScore !== void 0 ? `Best: ${quiz.bestScore}%` : "Not attempted"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: quiz.questionCount === 0,
								onClick: () => startQuiz(quiz),
								className: "min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start CBT" })]
							})]
						})]
					}, quiz.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold text-slate-900",
						children: "Your Quiz History"
					}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-500",
						children: "No CBT attempts recorded yet. Complete a practice quiz above to track your scores."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-slate-200 text-xs text-slate-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pr-4 font-medium",
										children: "Assessment"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-4 font-medium",
										children: "Score"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-4 font-medium",
										children: "Percentage"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pl-4 font-medium",
										children: "Completed"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100",
								children: history.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4 font-medium text-slate-900",
										children: row.quizTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 px-4 font-mono tabular-nums text-slate-700",
										children: [
											row.score,
											"/",
											row.totalQuestions
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 px-4 font-mono tabular-nums font-semibold text-emerald-700",
										children: [row.percentage, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pl-4 text-xs text-slate-500 tabular-nums",
										children: new Date(row.completedAt).toLocaleString()
									})
								] }, row.id))
							})]
						})
					})]
				})]
			}),
			sectionTab === "mistakes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-sm font-bold text-slate-900",
							children: [
								"Mistake Notebook (",
								activeMistakes.length,
								" Active / ",
								mistakes.length,
								" Total)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600",
							children: "Every incorrect answer from drills, quizzes, or Weekly Mocks is diagnosed by error pattern with full solutions."
						})] }), activeMistakes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => startAdaptiveDrill("mistakes", Math.min(20, activeMistakes.length)),
							className: "min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700",
							children: "Retest Active Mistakes"
						})]
					}),
					mistakes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							"all",
							"conceptual_gap",
							"calculation_error",
							"formula_misuse",
							"question_misinterpretation",
							"retention_decay"
						].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setWeaknessFilter(cat),
							className: `rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border transition ${weaknessFilter === cat ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`,
							children: cat === "all" ? "All Categories" : WEAKNESS_LABELS[cat]
						}, cat))
					}),
					mistakes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
						children: "Your Mistake Notebook is empty right now. Take any practice drill or quiz to populate weak spots automatically."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: mistakes.filter((m) => weaknessFilter === "all" || m.weaknessCategory === weaknessFilter).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl border p-5 space-y-3 ${m.mastered ? "border-emerald-200 bg-emerald-50/30" : "border-slate-200 bg-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-bold uppercase tracking-wider text-emerald-700",
										children: [
											m.subjectName || m.subjectId,
											" · ",
											m.topic,
											" · Missed ",
											m.missCount,
											"×"
										]
									}), m.weaknessCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-800",
										children: WEAKNESS_LABELS[m.weaknessCategory] ?? m.weaknessCategory
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm font-bold text-slate-900",
									children: m.questionText
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleMistakeMastered(m.questionId, !m.mastered),
									className: `min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold ${m.mastered ? "bg-emerald-600 text-white" : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`,
									children: m.mastered ? "Mastered ✓" : "Mark Mastered"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-slate-50 p-3 text-xs text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-800",
										children: "Correct Answer:"
									}),
									" ",
									String.fromCharCode(65 + m.correctIndex),
									". ",
									m.options[m.correctIndex]
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: m.explanation
								})]
							})]
						}, m.questionId))
					})
				]
			}),
			sectionTab === "bookmarks" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-slate-900",
						children: [
							"Bookmarked Hard Questions (",
							bookmarkedQuestions.length,
							") · Spaced Repetition Due (",
							dueSrCount,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600",
						children: "Save tricky calculations and revisit spaced repetition cards right before memory decay."
					})] }), dueSrCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => startAdaptiveDrill("spaced_repetition", Math.min(20, dueSrCount)),
						className: "min-h-[42px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700",
						children: [
							"Start Due Review (",
							dueSrCount,
							")"
						]
					})]
				}), bookmarkedQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
					children: [
						"Tap ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Save" }),
						" during any adaptive drill to bookmark tough questions here for quick revision."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: bookmarkedQuestions.map((bq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold uppercase text-emerald-700",
								children: [
									bq.subjectName,
									" · ",
									bq.topic,
									" (",
									bq.difficulty,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-bold text-slate-900",
								children: bq.questionText
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleBookmark(bq.id),
								className: "rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50",
								children: "Remove"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-slate-50 p-3 text-xs text-slate-700",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-emerald-800",
									children: "Answer:"
								}),
								" ",
								String.fromCharCode(65 + bq.correctIndex),
								". ",
								bq.options[bq.correctIndex],
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: bq.explanation
								})
							]
						})]
					}, bq.id))
				})]
			})
		]
	});
}
export { QuizzesSection };
