import { D as ApiError, E as require_jsx_runtime, K as Lock, O as apiRequest, Q as Clock, W as RefreshCw, Z as CloudOff, c as getMockDraft, ct as createLucideIcon, dt as __toESM, et as CircleCheck, h as saveMockDraft, ot as Award, t as clearMockDraft, ut as require_react } from "./index-Df1FCJhi.js";
import { t as Trophy } from "./trophy-CJeVoXfQ.js";
import { t as LeaderboardCardGenerator } from "./LeaderboardCardGenerator-Dl8barir.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CirclePlay = createLucideIcon("circle-play", [["path", {
	d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
	key: "kmsa83"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
// src/components/MockExamSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function MockExamSection() {
	const [status, setStatus] = (0, import_react.useState)(null);
	const [leaderboard, setLeaderboard] = (0, import_react.useState)(null);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const answersRef = (0, import_react.useRef)({});
	const attemptEndLocalMsRef = (0, import_react.useRef)(0);
	const submittingRef = (0, import_react.useRef)(false);
	const [currentIdx, setCurrentIdx] = (0, import_react.useState)(0);
	const [onlyUnanswered, setOnlyUnanswered] = (0, import_react.useState)(false);
	const [remainingSeconds, setRemainingSeconds] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [starting, setStarting] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [confirmSubmitOpen, setConfirmSubmitOpen] = (0, import_react.useState)(false);
	const [showReview, setShowReview] = (0, import_react.useState)(false);
	const [saveWarning, setSaveWarning] = (0, import_react.useState)(null);
	const [pendingSubmitOffline, setPendingSubmitOffline] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	async function loadMockData() {
		setLoading(true);
		setError(null);
		try {
			const [st, lb] = await Promise.all([apiRequest("/api/mock-exam/status"), apiRequest("/api/mock-exam/leaderboard")]);
			setStatus(st);
			setLeaderboard(lb);
			if (st.activeAttempt) {
				const localDraft = await getMockDraft(st.activeAttempt.id);
				const mergedAnswers = {
					...st.activeAttempt.savedAnswers,
					...localDraft?.answers ?? {}
				};
				answersRef.current = mergedAnswers;
				setAnswers(mergedAnswers);
				attemptEndLocalMsRef.current = Date.now() + st.activeAttempt.remainingSeconds * 1e3;
				setRemainingSeconds(st.activeAttempt.remainingSeconds);
				if (Object.keys(mergedAnswers).some((k) => mergedAnswers[k] !== st.activeAttempt?.savedAnswers[k])) apiRequest("/api/mock-exam/save", {
					method: "POST",
					body: { answers: mergedAnswers }
				}).then(() => setSaveWarning(null)).catch(() => setSaveWarning("Some answers were saved on this device while offline and are waiting to sync."));
			}
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to load Weekly Mock Exam.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadMockData();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!status?.activeAttempt) return;
		if (attemptEndLocalMsRef.current <= 0) attemptEndLocalMsRef.current = Date.now() + status.activeAttempt.remainingSeconds * 1e3;
		const timer = window.setInterval(() => {
			const left = Math.max(0, Math.ceil((attemptEndLocalMsRef.current - Date.now()) / 1e3));
			setRemainingSeconds(left);
			if (left <= 0) {
				window.clearInterval(timer);
				handleSubmitMock(true);
			}
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [status?.activeAttempt?.id]);
	(0, import_react.useEffect)(() => {
		if (!status?.activeAttempt?.id) return;
		const flushNow = () => {
			apiRequest("/api/mock-exam/save", {
				method: "POST",
				body: { answers: answersRef.current }
			}).then(() => setSaveWarning(null)).catch(() => {
				setSaveWarning("Connection interrupted — your mock answers are safely saved on this device.");
			});
		};
		const saver = window.setInterval(flushNow, 2e4);
		window.addEventListener("online", flushNow);
		return () => {
			window.clearInterval(saver);
			window.removeEventListener("online", flushNow);
		};
	}, [status?.activeAttempt?.id]);
	async function handleStartMock() {
		setStarting(true);
		setError(null);
		setPendingSubmitOffline(false);
		setSaveWarning(null);
		try {
			await apiRequest("/api/mock-exam/start", { method: "POST" });
			setCurrentIdx(0);
			await loadMockData();
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to start Weekly Mock Exam.");
		} finally {
			setStarting(false);
		}
	}
	async function handlePickAnswer(questionId, optionIdx) {
		const next = {
			...answersRef.current,
			[questionId]: optionIdx
		};
		answersRef.current = next;
		setAnswers(next);
		if (status?.activeAttempt?.id) saveMockDraft(status.activeAttempt.id, next);
		apiRequest("/api/mock-exam/save", {
			method: "POST",
			body: { answers: { [questionId]: optionIdx } }
		}).then(() => setSaveWarning(null)).catch(() => {
			setSaveWarning("Connection interrupted — your mock answers are safely saved on this device.");
		});
	}
	function requestManualSubmit() {
		if (!status?.activeAttempt) return;
		const total = status.activeAttempt.questions.length;
		if (Object.keys(answersRef.current).length < total) {
			setConfirmSubmitOpen(true);
			return;
		}
		handleSubmitMock(false);
	}
	async function handleSubmitMock(auto = false) {
		if (submittingRef.current) return;
		submittingRef.current = true;
		setConfirmSubmitOpen(false);
		setSubmitting(true);
		setError(null);
		try {
			await apiRequest("/api/mock-exam/submit", {
				method: "POST",
				body: { answers: answersRef.current }
			});
			if (status?.activeAttempt?.id) await clearMockDraft(status.activeAttempt.id);
			setPendingSubmitOffline(false);
			setSaveWarning(null);
			await loadMockData();
		} catch (err) {
			const msg = err instanceof ApiError ? err.message : "Unable to submit mock exam. Your answers remain saved on this device.";
			if (err instanceof ApiError && err.isOffline) setPendingSubmitOffline(true);
			setError(auto ? `Time elapsed, but submission could not reach the server: ${msg}` : msg);
		} finally {
			submittingRef.current = false;
			setSubmitting(false);
		}
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border border-slate-200 rounded-2xl p-6 h-80 animate-pulse" });
	if (!status) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-red-200 rounded-2xl p-6 text-sm text-red-700",
		children: error ?? "Weekly Mock Exam unavailable."
	});
	if (status.activeAttempt) {
		const questions = status.activeAttempt.questions;
		const visibleIndexes = onlyUnanswered ? questions.map((q, i) => answers[q.id] === void 0 ? i : -1).filter((i) => i >= 0) : questions.map((_, i) => i);
		const safeIdx = visibleIndexes.includes(currentIdx) ? currentIdx : visibleIndexes[0] ?? 0;
		const activeQ = questions[safeIdx];
		const mins = Math.floor(remainingSeconds / 60);
		const secs = remainingSeconds % 60;
		const answeredCount = Object.keys(answers).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-emerald-300",
						children: ["Weekly UTME Mock Exam · ", status.subjectNames.join(" · ")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-lg font-bold tabular-nums",
						children: [
							answeredCount,
							" of ",
							questions.length,
							" answered"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 font-mono text-lg font-bold tabular-nums flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								String(mins).padStart(2, "0"),
								":",
								String(secs).padStart(2, "0")
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: submitting,
							onClick: requestManualSubmit,
							className: "min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold whitespace-nowrap shrink-0",
							children: submitting ? "Submitting..." : "Submit Exam"
						})]
					})]
				}),
				(saveWarning || pendingSubmitOffline) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-amber-50 border border-amber-300 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saveWarning ?? "Submission pending connection — your saved answers are intact on this device." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: submitting,
						onClick: () => handleSubmitMock(false),
						className: "min-h-[34px] px-3 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retry Submit" })]
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: submitting,
						onClick: () => handleSubmitMock(false),
						className: "min-h-[34px] px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-semibold",
						children: "Retry Submission"
					})]
				}),
				confirmSubmitOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-amber-50 border border-amber-300 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-sm font-bold text-amber-950",
							children: [
								"Unanswered Questions Remaining (",
								questions.length - answeredCount,
								" unanswered)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-amber-900",
							children: [
								"You have answered ",
								answeredCount,
								" of ",
								questions.length,
								" questions. Unanswered items receive 0 marks (no negative marking). Submitting locks this week’s single attempt."
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmSubmitOpen(false),
							className: "min-h-[40px] px-3.5 rounded-xl border border-amber-300 bg-white text-xs font-semibold text-slate-800 whitespace-nowrap",
							children: "Return to Exam"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: submitting,
							onClick: () => handleSubmitMock(false),
							className: "min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap",
							children: "Confirm & Submit"
						})]
					})]
				}),
				activeQ ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-slate-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-emerald-700",
									children: activeQ.subjectName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums",
									children: [
										"Question ",
										safeIdx + 1,
										" of ",
										questions.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base sm:text-lg font-bold text-slate-900 leading-relaxed",
								children: activeQ.questionText
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: activeQ.options.map((opt, idx) => {
									const chosen = answers[activeQ.id] === idx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handlePickAnswer(activeQ.id, idx),
										className: `w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm flex items-start gap-3 transition-colors ${chosen ? "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold" : "border-slate-200 hover:bg-slate-50 text-slate-800"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-xs mt-0.5",
											children: [String.fromCharCode(65 + idx), "."]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
									}, idx);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-3 border-t border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: safeIdx === 0,
									onClick: () => setCurrentIdx(Math.max(0, safeIdx - 1)),
									className: "min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 disabled:opacity-40",
									children: "Previous"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: safeIdx >= questions.length - 1,
									onClick: () => setCurrentIdx(Math.min(questions.length - 1, safeIdx + 1)),
									className: "min-h-[44px] px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold disabled:opacity-40",
									children: "Next Question"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold text-slate-900",
								children: "Question Palette"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOnlyUnanswered((v) => !v),
								className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800",
								children: onlyUnanswered ? "Show All" : "Filter Unanswered"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-2",
							children: questions.map((q, idx) => {
								const isAnswered = answers[q.id] !== void 0;
								const isCurrent = idx === safeIdx;
								if (onlyUnanswered && isAnswered) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurrentIdx(idx),
									className: `min-h-[40px] rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors ${isCurrent ? "bg-slate-900 text-white border-slate-900" : isAnswered ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`,
									children: idx + 1
								}, q.id);
							})
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-700",
					children: [
						"All questions have been answered! Click ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Submit Exam" }),
						" above to record your score."
					]
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-emerald-700",
								children: "Weekly JAMB Simulation · Saturdays 8:00 AM – 6:00 PM WAT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-xl sm:text-2xl font-bold text-slate-900",
								children: [
									"Weekly Mock Examination (",
									status.examDateLabel,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-600",
								children: [
									"Shared question set for your 4-subject group:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900",
										children: status.subjectNames.join(" · ")
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-600 tabular-nums bg-slate-50 border border-slate-200 rounded-xl px-4 py-3",
						children: [
							status.questionCount,
							status.expectedTotalQuestions ? ` / ${status.expectedTotalQuestions}` : "",
							" Questions ·",
							" ",
							status.durationMinutes,
							" Minutes · Scored Over 400"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: status.windowMessage }), status.subjectCounts && status.subjectCounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-slate-600 tabular-nums",
						children: [
							"Paper Blueprint (60 English + 40 × 3):",
							" ",
							status.subjectCounts.map((sc) => `${sc.subjectName} (${sc.count}/${sc.target})`).join(" · ")
						]
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800",
					children: error
				}),
				status.completedAttempt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-emerald-200 bg-emerald-50/50 rounded-2xl p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-6 h-6 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-emerald-800 font-medium",
									children: ["Mock Exam Submitted · ", new Date(status.completedAttempt.submittedAt).toLocaleString()]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-2xl font-bold text-slate-900 tabular-nums",
									children: [
										"Score: ",
										status.completedAttempt.scoreOver400,
										" / 400"
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-600 tabular-nums",
								children: [
									"Raw Accuracy: ",
									status.completedAttempt.rawCorrect,
									"/",
									status.completedAttempt.totalQuestions
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
							children: status.completedAttempt.subjectBreakdown.map((sb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-200 rounded-xl p-3.5 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-medium text-slate-600 truncate",
										children: sb.subjectName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display text-xl font-bold text-slate-900 tabular-nums",
										children: [sb.scoreOver100, " / 100"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500 tabular-nums",
										children: [
											sb.correct,
											" of ",
											sb.total,
											" correct"
										]
									})
								]
							}, sb.subjectId))
						}),
						status.scoringNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 leading-relaxed",
							children: status.scoringNotice
						}),
						status.resultsReleased && status.reviewQuestions && status.reviewQuestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-emerald-200 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowReview((v) => !v),
								className: "min-h-[40px] px-4 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-900 hover:bg-slate-50",
								children: showReview ? "Hide Answer Keys & Explanations" : `Review Answers & Explanations (${status.reviewQuestions.length})`
							}), showReview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 max-h-[520px] overflow-y-auto pr-1",
								children: status.reviewQuestions.map((rq, idx) => {
									const isCorrect = rq.selectedIndex === rq.correctIndex;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-slate-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-slate-700",
													children: [
														"Q",
														idx + 1,
														" · ",
														rq.subjectName
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-semibold ${isCorrect ? "text-emerald-700" : "text-red-700"}`,
													children: rq.selectedIndex === null ? "Unanswered" : isCorrect ? "Correct" : "Incorrect"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-medium text-slate-900",
												children: rq.questionText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-slate-700",
												children: [
													"Your Choice:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rq.selectedIndex !== null ? `${String.fromCharCode(65 + rq.selectedIndex)}. ${rq.options[rq.selectedIndex]}` : "None" }),
													" ",
													"· Verified Key:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-emerald-700",
														children: [
															String.fromCharCode(65 + rq.correctIndex),
															". ",
															rq.options[rq.correctIndex]
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-slate-600",
												children: rq.explanation
											})
										]
									}, rq.id);
								})
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-emerald-200 text-xs text-slate-600 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-slate-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Detailed answer keys and explanations unlock after results are released (Saturday 6:00 PM WAT or administrator publication)." })]
						})
					]
				}) : status.isSaturdayWindowOpen ? status.paperApproved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: starting,
					onClick: handleStartMock,
					className: "min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: starting ? "Preparing Exam Paper..." : `Begin Weekly Mock Exam (${status.durationMinutes} min)` })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm text-amber-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your combination’s mock paper is waiting for administrator approval before opening." })]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold text-slate-900",
						children: "Saturday Mock Exam Leaderboard"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Published Saturdays at 6:00 PM WAT · Ranked by UTME score out of 400"
					})] })]
				}), leaderboard?.myPosition && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-semibold text-emerald-700 tabular-nums",
					children: [
						"Your Position: #",
						leaderboard.myPosition.rank,
						" · ",
						leaderboard.myPosition.scoreOver400,
						"/400"
					]
				})]
			}), !leaderboard?.isPublished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-600",
				children: "This week’s official leaderboard is not yet published. Results are released every Saturday at 6:00 PM WAT once the examination window closes."
			}) : leaderboard.entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-600",
				children: "Leaderboard is published, with zero completed submissions recorded for this week."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-7 divide-y divide-slate-100",
					children: leaderboard.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-sm font-bold text-slate-900 tabular-nums w-8",
								children: ["#", entry.rank]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm font-semibold text-slate-900 truncate flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.studentName }), entry.rank === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-slate-500 truncate",
										children: entry.combinationLabel
									}),
									entry.subjectScores && entry.subjectScores.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-600 font-mono tabular-nums truncate",
										children: entry.subjectScores.map((s) => `${s.subjectName.split(" ")[0]} ${s.scoreOver100}`).join(" · ")
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-mono text-sm font-bold text-emerald-700 tabular-nums shrink-0",
							children: [entry.scoreOver400, " / 400"]
						})]
					}, entry.studentId))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardCardGenerator, {
						examDateLabel: leaderboard.examDateLabel,
						entries: leaderboard.entries
					})
				})]
			})]
		})]
	});
}
export { MockExamSection };
