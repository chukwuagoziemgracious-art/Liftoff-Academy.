import { D as ApiError, E as require_jsx_runtime, G as MessageSquare, O as apiRequest, Q as Clock, Z as CloudOff, ct as createLucideIcon, dt as __toESM, et as CircleCheck, ut as require_react } from "./index-Df1FCJhi.js";
import { t as CircleAlert } from "./circle-alert-K1-ENSh6.js";
import { t as Send } from "./send-BWBwLg_X.js";
import { t as Trophy } from "./trophy-CJeVoXfQ.js";
import { t as AiMessageContent } from "./AiMessageContent-Bp3HZm56.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarDays = createLucideIcon("calendar-days", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]);
// src/components/TutorialsSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function TutorialsSection({ user }) {
	const [data, setData] = (0, import_react.useState)(null);
	const hasDataRef = (0, import_react.useRef)(false);
	const [selectedSessionId, setSelectedSessionId] = (0, import_react.useState)("");
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const [sendingReply, setSendingReply] = (0, import_react.useState)(false);
	const [assignmentAnswers, setAssignmentAnswers] = (0, import_react.useState)({});
	const [submittingAssignmentId, setSubmittingAssignmentId] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [connectionNotice, setConnectionNotice] = (0, import_react.useState)(null);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	async function loadTutorials(silent = false) {
		if (!silent) setLoading(true);
		if (!silent) setError(null);
		try {
			const res = await apiRequest("/api/tutorials");
			setData(res);
			hasDataRef.current = true;
			setConnectionNotice(null);
			setError(null);
			if (!selectedSessionId && res.sessions[0]) setSelectedSessionId(res.sessions[0].id);
		} catch (err) {
			if (silent && hasDataRef.current) setConnectionNotice("Connection paused — retrying live class updates automatically.");
			else setError(err instanceof ApiError ? err.message : "Unable to load tutorials.");
		} finally {
			if (!silent) setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadTutorials();
		const timer = window.setInterval(() => loadTutorials(true), 12e3);
		return () => window.clearInterval(timer);
	}, []);
	async function handleSendReply(e) {
		e.preventDefault();
		if (!selectedSessionId || !replyText.trim() || sendingReply) return;
		setSendingReply(true);
		setError(null);
		try {
			const res = await apiRequest(`/api/tutorials/${selectedSessionId}/reply`, {
				method: "POST",
				body: { content: replyText.trim() }
			});
			setReplyText("");
			setData((prev) => prev ? {
				...prev,
				sessions: prev.sessions.map((s) => s.id === res.session.id ? res.session : s)
			} : prev);
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to post tutorial reply.");
		} finally {
			setSendingReply(false);
		}
	}
	async function handleSubmitAssignment(assignment) {
		const picked = assignmentAnswers[assignment.id] ?? {};
		const answersArray = assignment.questions.map((_, idx) => typeof picked[idx] === "number" ? picked[idx] : -1);
		setSubmittingAssignmentId(assignment.id);
		setError(null);
		setFeedback(null);
		try {
			await apiRequest(`/api/assignments/${assignment.id}/submit`, {
				method: "POST",
				body: { answers: answersArray }
			});
			setFeedback("Assignment submitted! Detailed explanations and rankings appear once the administrator approves and publishes results.");
			await loadTutorials(true);
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to submit assignment.");
		} finally {
			setSubmittingAssignmentId(null);
		}
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border border-slate-200 rounded-2xl p-6 h-72 animate-pulse" });
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-red-200 rounded-2xl p-6 text-sm text-red-700",
		children: error ?? "Cooperative tutorials unavailable."
	});
	const activeSession = data.sessions.find((s) => s.id === selectedSessionId) ?? data.sessions[0] ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-emerald-700",
							children: "Cooperative Learning Community · WAT (Africa/Lagos)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl sm:text-2xl font-bold text-slate-900",
							children: "8:00 PM General Tutorials & Daily Assignments"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-slate-600",
							children: [
								"Today (",
								data.todaySlot.dayName,
								"):",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900",
									children: data.todaySlot.subjectName
								}),
								" ·",
								" ",
								data.todaySlot.timeLabel
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-slate-600 tabular-nums bg-slate-50 border border-slate-200 rounded-xl px-4 py-3",
					children: [
						"Current Lagos Time:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "font-mono text-slate-900",
							children: [
								String(data.currentClock.hour).padStart(2, "0"),
								":",
								String(data.currentClock.minute).padStart(2, "0"),
								" WAT"
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold text-slate-900",
						children: "Fixed Weekly General Timetable"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
					children: data.timetable.map((slot, idx) => {
						const slotDay = slot.dayOfWeekIndex ?? slot.dayIndex ?? idx;
						const isToday = slotDay === (data.todaySlot.dayOfWeekIndex ?? data.todaySlot.dayIndex);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-xl p-4 border ${isToday ? "border-emerald-500 bg-emerald-50/40" : slot.isRestDay ? "border-amber-200 bg-amber-50/40" : "border-slate-200 bg-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-800",
										children: slot.dayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slot.timeLabel })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-sm font-bold text-slate-900 mt-1",
									children: slot.subjectName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 mt-1 leading-relaxed",
									children: slot.description
								})
							]
						}, `${slot.dayName}-${slotDay}`);
					})
				})]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedback })]
			}),
			connectionNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: connectionNotice })]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800",
				children: error
			}),
			!data.aiStatus.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-900",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold",
						children: "AI Tutorial Moderator Unavailable:"
					}),
					" ",
					data.aiStatus.message,
					" Peer discussion in tutorial threads remains visible."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold text-slate-900",
								children: "Interactive Group Tutorial Thread"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Runs daily Monday–Saturday at 8:00 PM WAT"
							})] })]
						}), data.sessions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: activeSession?.id ?? "",
							onChange: (e) => setSelectedSessionId(e.target.value),
							className: "min-h-[40px] px-3 rounded-xl border border-slate-300 text-xs font-medium bg-white",
							children: data.sessions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: s.id,
								children: [
									s.dateKey,
									" · ",
									s.subjectName
								]
							}, s.id))
						})]
					}), !activeSession ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 text-sm text-slate-600 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-slate-900",
							children: "No 8:00 PM session has started yet today."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Join back at 8:00 PM WAT for today’s ",
							data.todaySlot.subjectName,
							" cooperative tutorial and discussion, or ask your administrator to trigger an early preview."
						] })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900",
									children: activeSession.subjectName
								}),
								" ·",
								" ",
								activeSession.topicTitle
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-slate-700",
								children: activeSession.statusNote
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 sm:p-5 space-y-3 max-h-[420px] overflow-y-auto",
							children: activeSession.messages.map((msg, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl p-3.5 text-sm leading-relaxed ${msg.authorRole === "ai" ? "bg-emerald-50/70 border border-emerald-200 text-slate-900" : msg.authorRole === "admin" ? "bg-amber-50 border border-amber-200 text-amber-950" : "bg-slate-50 border border-slate-200 text-slate-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs text-slate-500 mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-900",
										children: [msg.authorName, msg.stageTag ? ` · ${msg.stageTag}` : ""]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(msg.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									}) })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiMessageContent, {
									text: msg.content,
									isUser: msg.authorRole === "student"
								})]
							}, msg.id || `${activeSession.id}-msg-${mIdx}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSendReply,
							className: "p-3.5 border-t border-slate-200 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: replyText,
								onChange: (e) => setReplyText(e.target.value),
								disabled: sendingReply,
								placeholder: `Reply in ${activeSession.subjectName} tutorial as ${user.fullName.split(" ")[0]}...`,
								className: "flex-1 min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: sendingReply || !replyText.trim(),
								className: "min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post" })]
							})]
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold text-slate-900",
							children: "Daily Follow-Up Assignments"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Due by 12:00 PM the next study day · Results published after admin verification"
						})] })]
					}), data.assignments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-600",
						children: "No daily assignments published yet. Check back after the 8:00 PM cooperative tutorial."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-5",
						children: data.assignments.map((assignment) => {
							const isDeadlinePassed = Date.now() > Date.parse(assignment.dueAt);
							const picks = assignmentAnswers[assignment.id] ?? {};
							const submitted = assignment.mySubmission;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-200 rounded-xl p-4 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-500",
											children: [
												assignment.subjectName,
												" · Due",
												" ",
												new Date(assignment.dueAt).toLocaleString([], {
													month: "short",
													day: "numeric",
													hour: "2-digit",
													minute: "2-digit"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold text-slate-900",
											children: assignment.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-medium text-emerald-700",
											children: assignment.reviewStatus === "approved_published" ? "Admin Verified & Published" : "Awaiting Admin Key Verification"
										})
									]
								}), submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-semibold text-slate-900",
												children: [
													"Submitted on",
													" ",
													new Date(submitted.submittedAt).toLocaleString([], {
														month: "short",
														day: "numeric",
														hour: "2-digit",
														minute: "2-digit"
													})
												]
											}), assignment.reviewStatus === "approved_published" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-bold text-emerald-700 tabular-nums",
												children: [
													"Verified Score: ",
													submitted.score,
													"/",
													submitted.totalQuestions
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Your answers are recorded. Verified score and explanations will appear once the administrator publishes the review." })]
										}),
										assignment.reviewStatus === "approved_published" && assignment.questions.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-xl border border-slate-200 text-xs space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-semibold text-slate-900",
													children: [
														"Q",
														idx + 1,
														". ",
														q.questionText
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-slate-600",
													children: [
														"Your pick:",
														" ",
														submitted.answers[idx] >= 0 ? q.options[submitted.answers[idx]] : "Unanswered",
														" ",
														"· Correct:",
														" ",
														typeof q.correctIndex === "number" ? q.options[q.correctIndex] : "—"
													]
												}),
												q.explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-slate-600 pt-1",
													children: q.explanation
												})
											]
										}, q.id || `${assignment.id}-rev-${idx}`)),
										assignment.reviewStatus === "approved_published" && assignment.rankings && assignment.rankings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-2 border-t border-slate-100 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-xs font-semibold text-slate-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Supportive Assignment Rankings" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1",
												children: assignment.rankings.slice(0, 5).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-xs text-slate-700 tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"#",
														i + 1,
														" ",
														r.studentName
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-semibold",
														children: [
															r.score,
															"/",
															r.totalQuestions
														]
													})]
												}, `${r.studentName}-${i}`))
											})]
										})
									]
								}) : isDeadlinePassed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Submission deadline (12:00 PM) has closed for this assignment."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [assignment.questions.map((q, qIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold text-slate-900",
											children: [
												qIdx + 1,
												". ",
												q.questionText
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5",
											children: q.options.map((opt, optIdx) => {
												const checked = picks[qIdx] === optIdx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setAssignmentAnswers((prev) => ({
														...prev,
														[assignment.id]: {
															...prev[assignment.id] ?? {},
															[qIdx]: optIdx
														}
													})),
													className: `w-full min-h-[40px] px-3 py-2 rounded-lg border text-left text-xs transition-colors ${checked ? "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold" : "border-slate-200 hover:bg-slate-50 text-slate-700"}`,
													children: [
														String.fromCharCode(65 + optIdx),
														". ",
														opt
													]
												}, optIdx);
											})
										})]
									}, q.id || `${assignment.id}-q-${qIdx}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: submittingAssignmentId === assignment.id,
										onClick: () => handleSubmitAssignment(assignment),
										className: "w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold",
										children: submittingAssignmentId === assignment.id ? "Submitting..." : "Submit Daily Assignment"
									})]
								})]
							}, assignment.id);
						})
					})]
				})]
			})
		]
	});
}
export { TutorialsSection };
