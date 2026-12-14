import { B as Trash2, D as ApiError, E as require_jsx_runtime, O as apiRequest, dt as __toESM, k as cachedApiRequest, nt as Bot, ut as require_react } from "./index-Df1FCJhi.js";
import { t as Send } from "./send-BWBwLg_X.js";
import { t as Sparkles } from "./sparkles-DySYbZBg.js";
import { t as CircleAlert } from "./circle-alert-K1-ENSh6.js";
import { t as AiMessageContent } from "./AiMessageContent-Bp3HZm56.js";
// src/components/AiTutorSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AiTutorSection({ user }) {
	const [status, setStatus] = (0, import_react.useState)({
		available: true,
		message: "AI Tutor is online and ready."
	});
	const [history, setHistory] = (0, import_react.useState)([]);
	const [subjects, setSubjects] = (0, import_react.useState)([]);
	const [analytics, setAnalytics] = (0, import_react.useState)(null);
	const [selectedSubjectId, setSelectedSubjectId] = (0, import_react.useState)("");
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const listEndRef = (0, import_react.useRef)(null);
	async function loadTutor() {
		setLoading(true);
		setError(null);
		try {
			const [tutorRes, subjRes, analyticsRes] = await Promise.all([
				apiRequest("/api/ai-tutor/status"),
				cachedApiRequest("/api/subjects/catalog", { ttlMs: 12e4 }),
				cachedApiRequest("/api/learning/analytics", { ttlMs: 6e4 }).catch(() => null)
			]);
			setStatus(tutorRes.status);
			setHistory(tutorRes.history);
			setSubjects(subjRes.subjects);
			if (analyticsRes?.analytics) setAnalytics(analyticsRes.analytics);
			if (!selectedSubjectId && subjRes.subjects[0]) setSelectedSubjectId(subjRes.subjects[0].id);
		} catch (err) {
			if (err instanceof ApiError && err.isOffline) setError("Personal AI Tutor requires an active internet connection. Use downloaded Lessons, Wounds to Wings Reader, or Offline Drills while disconnected.");
			else setError(err instanceof ApiError ? err.message : "Unable to load AI Tutor status.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadTutor();
	}, []);
	(0, import_react.useEffect)(() => {
		listEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [history, sending]);
	async function sendPrompt(messageText) {
		const trimmed = messageText.trim();
		if (!trimmed || sending) return;
		setSending(true);
		setError(null);
		try {
			const res = await apiRequest("/api/ai-tutor/chat", {
				method: "POST",
				body: {
					message: trimmed,
					subjectId: selectedSubjectId || void 0
				}
			});
			setHistory((prev) => [...prev, ...res.messages]);
			setPrompt("");
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to reach AI Tutor right now.");
		} finally {
			setSending(false);
		}
	}
	async function handleClearHistory() {
		try {
			await apiRequest("/api/ai-tutor/history", { method: "DELETE" });
			setHistory([]);
		} catch {
			setError("Unable to clear conversation history.");
		}
	}
	const topWeakTopic = analytics?.weakTopics[0] ?? null;
	const activeSubjectName = subjects.find((s) => s.id === selectedSubjectId)?.name ?? "your registered subjects";
	const quickPrompts = [
		topWeakTopic ? `Drill my weakest topic: ${topWeakTopic.topicTitle} (${topWeakTopic.accuracy}% accuracy)` : `Explain today's scheduled topic step by step (${activeSubjectName})`,
		`Give me 3 hard SS3 UTME worked problems on ${activeSubjectName}`,
		"Test me on Wounds to Wings (2027 Use of English novel) themes & characters"
	];
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border border-slate-200 rounded-2xl p-6 animate-pulse h-80" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-emerald-700",
							children: "Personal AI Tutor · Scoped to Your 4 JAMB Subjects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl sm:text-2xl font-bold text-slate-900",
							children: "Guided JAMB Study Assistant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-slate-600",
							children: [
								"Ask questions about",
								" ",
								subjects.length > 0 ? subjects.map((s) => s.name).join(", ") : "your registered JAMB subjects",
								", syllabus topics, and CBT revision."
							]
						})
					]
				}), history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleClearHistory,
					className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-2 self-start sm:self-auto shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear Chat" })]
				})]
			}),
			status && !status.available && status.reason !== "admin_disabled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm font-bold text-amber-950",
						children: "AI Tutor Connection Notice"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-amber-900 leading-relaxed",
						children: status.message
					})]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "ai-subj-select",
							className: "text-xs font-semibold text-slate-700",
							children: [
								"Focus Subject (",
								user.selectedSubjectIds.length || subjects.length,
								" registered)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "ai-subj-select",
							value: selectedSubjectId,
							onChange: (e) => setSelectedSubjectId(e.target.value),
							className: "min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 sm:min-w-[240px]",
							children: subjects.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s.id,
								children: s.name
							}, s.id))
						})]
					}),
					analytics && (topWeakTopic || analytics.unmasteredMistakesCount > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Diagnostic Context Active:" }),
							" ",
							topWeakTopic ? `Weakest topic ${topWeakTopic.subjectName} (${topWeakTopic.topicTitle} · ${topWeakTopic.accuracy}%)` : "Tracking your 4 subjects",
							" ",
							"· ",
							analytics.unmasteredMistakesCount,
							" active mistake",
							analytics.unmasteredMistakesCount === 1 ? "" : "s"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald-700 font-semibold",
							children: "Auto-injected into tutor replies"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-2.5",
						children: quickPrompts.map((qp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: sending,
							onClick: () => sendPrompt(qp),
							className: "min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-left text-xs font-medium text-slate-800 flex items-center gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: qp })]
						}, qp))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl flex flex-col h-[460px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-4 sm:p-6 space-y-4",
						children: [
							history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-2.5 text-slate-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-5 h-5 text-emerald-700" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-display text-base font-bold text-slate-900",
										children: ["Ready for ", activeSubjectName]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm leading-relaxed",
										children: "Ask for clear JAMB concept explanations, worked calculations, or UTME-style drill questions tailored to your 4-subject study plan."
									})
								]
							}) : history.map((msg) => {
								const isUser = msg.role === "user";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex flex-col ${isUser ? "items-end" : "items-start"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-500 mb-1 px-1",
										children: [
											isUser ? user.fullName.split(" ")[0] : "LiftOff AI Tutor",
											msg.subjectName ? ` · ${msg.subjectName}` : "",
											" · ",
											new Date(msg.createdAt).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${isUser ? "bg-slate-900 text-white" : "bg-slate-50 border border-slate-200 text-slate-800"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiMessageContent, {
											text: msg.content,
											isUser
										})
									})]
								}, msg.id);
							}),
							sending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl px-4 py-3 bg-slate-50 border border-slate-200 text-sm text-slate-600",
									children: "Thinking through your question..."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: listEndRef })
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-3 sm:mx-4 mb-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-800",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							sendPrompt(prompt);
						},
						className: "border-t border-slate-200 p-3 sm:p-4 flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							enterKeyHint: "send",
							value: prompt,
							onChange: (e) => setPrompt(e.target.value),
							disabled: sending,
							placeholder: `Ask about ${activeSubjectName}...`,
							className: "flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 text-sm disabled:bg-slate-100"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: sending || !prompt.trim(),
							className: "min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Send"
							})]
						})]
					})
				]
			})
		]
	});
}
export { AiTutorSection };
