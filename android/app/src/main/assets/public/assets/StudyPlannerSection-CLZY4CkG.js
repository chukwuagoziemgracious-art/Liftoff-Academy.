import { D as ApiError, E as require_jsx_runtime, O as apiRequest, Z as CloudOff, ct as createLucideIcon, d as queueOfflineAction, dt as __toESM, et as CircleCheck, l as getOfflineBundle, ut as require_react } from "./index-Df1FCJhi.js";
import { t as Circle } from "./circle-D8KekfxJ.js";
import { t as Flame } from "./flame-CbrJWY4I.js";
import { t as Play } from "./play-DXPSr0G-.js";
import { t as Target } from "./target-CckAxuoq.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calendar = createLucideIcon("calendar", [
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
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pause = createLucideIcon("pause", [["rect", {
	x: "14",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "kaeet6"
}], ["rect", {
	x: "5",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "1wsw3u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
// src/components/StudyPlannerSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function StudyPlannerSection({ user, subjects, onOpenLesson, onPracticeTopic, onQueuedOfflineAction }) {
	const [plan, setPlan] = (0, import_react.useState)(null);
	const [stats, setStats] = (0, import_react.useState)(null);
	const [isSunday, setIsSunday] = (0, import_react.useState)(false);
	const [selectedTimerSubject, setSelectedTimerSubject] = (0, import_react.useState)(user.selectedSubjectIds[0] ?? "subj-english");
	const [liveTickOffset, setLiveTickOffset] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [timerBusy, setTimerBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [offlineModeNotice, setOfflineModeNotice] = (0, import_react.useState)(null);
	const [offlineMinutes, setOfflineMinutes] = (0, import_react.useState)(30);
	const registeredSubjects = subjects.filter((s) => user.selectedSubjectIds.includes(s.id));
	async function loadAll() {
		setLoading(true);
		setOfflineModeNotice(null);
		try {
			const [planRes, readRes] = await Promise.all([apiRequest("/api/student/planner"), apiRequest("/api/student/reading")]);
			setPlan(planRes.plan);
			setIsSunday(planRes.isSunday || readRes.isSunday);
			setStats(readRes.stats);
			if (readRes.stats.activeSession) setSelectedTimerSubject(readRes.stats.activeSession.subjectId);
			setLiveTickOffset(0);
		} catch (err) {
			const cached = await getOfflineBundle();
			if (cached?.studyPlan) {
				setPlan(cached.studyPlan);
				setStats({
					dailyTargetMinutes: 180,
					todaySeconds: 0,
					remainingTodaySeconds: 10800,
					weeklySeconds: 0,
					totalHours: 0,
					streakDays: 0,
					missedDays: 0,
					consistencyPercentage: 0,
					activeSession: null,
					recentLogs: [],
					encouragement: "Offline study pack loaded. You can check off completed syllabus topics and log study minutes offline."
				});
				setOfflineModeNotice("Offline mode: viewing your downloaded study planner. Completed topics and reading minutes queue automatically for sync.");
			} else setError(err instanceof ApiError ? err.message : "Unable to load study planner.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadAll();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!stats?.activeSession || stats.activeSession.pausedAt) {
			setLiveTickOffset(0);
			return;
		}
		const interval = setInterval(() => {
			setLiveTickOffset((t) => t + 1);
		}, 1e3);
		return () => clearInterval(interval);
	}, [stats?.activeSession?.id, stats?.activeSession?.pausedAt]);
	async function handleTimerAction(action) {
		setTimerBusy(true);
		setError(null);
		try {
			const res = await apiRequest(`/api/student/reading/${action}`, {
				method: "POST",
				body: action === "start" ? { subjectId: selectedTimerSubject } : void 0
			});
			setStats(res.stats);
			setLiveTickOffset(0);
		} catch (err) {
			setError(err instanceof ApiError && err.isOffline ? "Live reading timer requires internet; use the Offline Reading Log below to record study minutes while disconnected." : err instanceof ApiError ? err.message : "Timer update failed.");
		} finally {
			setTimerBusy(false);
		}
	}
	async function handleQueueOfflineReadingLog() {
		const secs = Math.max(5, Math.min(240, offlineMinutes)) * 60;
		const lagosDateKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(/* @__PURE__ */ new Date());
		await queueOfflineAction({
			type: "reading_log",
			subjectId: selectedTimerSubject,
			durationSeconds: secs,
			dateKey: lagosDateKey
		});
		await onQueuedOfflineAction?.();
		setStats((prev) => prev ? {
			...prev,
			todaySeconds: prev.todaySeconds + secs,
			remainingTodaySeconds: Math.max(0, prev.remainingTodaySeconds - secs)
		} : prev);
		setOfflineModeNotice(`Queued ${offlineMinutes} min offline reading log. It will sync automatically when reconnected.`);
	}
	async function handleToggleTopic(topicId) {
		const nextCompleted = !((plan?.schedule.flatMap((d) => d.topics).find((t) => t.topicId === topicId))?.completed ?? false);
		try {
			await apiRequest(`/api/student/syllabus/${topicId}/complete`, { method: "POST" });
			const res = await apiRequest("/api/student/planner");
			setPlan(res.plan);
		} catch {
			await queueOfflineAction({
				type: "syllabus_complete",
				topicId,
				completed: nextCompleted
			});
			await onQueuedOfflineAction?.();
			setPlan((prev) => prev ? {
				...prev,
				schedule: prev.schedule.map((day) => ({
					...day,
					topics: day.topics.map((t) => t.topicId === topicId ? {
						...t,
						completed: nextCompleted
					} : t)
				}))
			} : prev);
			setOfflineModeNotice("Topic status saved offline and queued for sync.");
		}
	}
	function formatHMS(totalSeconds) {
		const s = Math.max(0, Math.floor(totalSeconds));
		const hrs = Math.floor(s / 3600);
		const mins = Math.floor(s % 3600 / 60);
		const secs = s % 60;
		return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	}
	if (loading || !plan || !stats) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500",
		children: "Loading your personalised syllabus plan and reading timer..."
	});
	const activeSessionLiveSecs = stats.activeSession ? stats.activeSession.accumulatedSeconds + (stats.activeSession.pausedAt ? 0 : Math.max(0, Math.floor((Date.now() - Date.parse(stats.activeSession.startedAt)) / 1e3))) : 0;
	const adjustedTodaySecs = stats.todaySeconds + (stats.activeSession && !stats.activeSession.pausedAt ? liveTickOffset : 0);
	const adjustedSessionSecs = activeSessionLiveSecs;
	const targetSecs = stats.dailyTargetMinutes * 60;
	const remainingSecs = Math.max(0, targetSecs - adjustedTodaySecs);
	const todayPct = Math.min(100, Math.round(adjustedTodaySecs / targetSecs * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold text-slate-900",
					children: "Study Planner & 3-Hour Daily Reading Timer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600",
					children: "Server-verified reading accountability and a structured syllabus plan tailored to your four JAMB subjects."
				})]
			}),
			offlineModeNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: offlineModeNotice })]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-sm",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold text-emerald-700",
										children: "Daily Reading Accountability · Minimum 3 Hours"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums",
										children: formatHMS(adjustedTodaySecs)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs sm:text-sm text-slate-600 tabular-nums",
										children: remainingSecs === 0 ? "Daily 3-hour reading target completed!" : `${formatHMS(remainingSecs)} remaining to reach today’s ${stats.dailyTargetMinutes}-minute target`
									})
								]
							}), stats.activeSession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-2.5 rounded-xl bg-slate-900 text-white text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-300",
									children: stats.activeSession.pausedAt ? "Session Paused" : "Session Running"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-lg font-bold tabular-nums",
									children: formatHMS(adjustedSessionSecs)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-slate-500 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Today’s Progress" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-slate-800",
									children: [todayPct, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full bg-slate-100 rounded-full overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-emerald-600 rounded-full transition-all",
									style: { width: `${todayPct}%` }
								})
							})]
						}),
						isSunday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700",
							children: "Today is Sunday. Reading timers and academic schedules pause on Sundays for rest and reflection."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col sm:flex-row sm:items-center gap-3",
							children: !stats.activeSession ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: selectedTimerSubject,
								onChange: (e) => setSelectedTimerSubject(e.target.value),
								"aria-label": "Select subject for reading session",
								className: "flex-1 min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-medium",
								children: registeredSubjects.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.id,
									children: s.name
								}, s.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: timerBusy,
								onClick: () => handleTimerAction("start"),
								className: "min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Reading Session" })]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [stats.activeSession.pausedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: timerBusy,
								onClick: () => handleTimerAction("resume"),
								className: "flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume Timer" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: timerBusy,
								onClick: () => handleTimerAction("pause"),
								className: "flex-1 min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause Timer" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: timerBusy,
								onClick: () => handleTimerAction("stop"),
								className: "flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop & Save Session" })]
							})] })
						}),
						!isSunday && (offlineModeNotice || typeof navigator !== "undefined" && !navigator.onLine) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-200 bg-amber-50 p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-amber-950",
								children: "Log Completed Offline Reading:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: offlineMinutes,
									onChange: (e) => setOfflineMinutes(Number(e.target.value)),
									className: "min-h-[36px] px-2 rounded-lg border border-amber-300 bg-white text-xs font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 15,
											children: "15 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 30,
											children: "30 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 45,
											children: "45 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 60,
											children: "60 min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 90,
											children: "90 min"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleQueueOfflineReadingLog,
									className: "min-h-[36px] px-3 rounded-lg bg-amber-700 text-white font-semibold hover:bg-amber-800",
									children: "Queue Reading Log"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700",
							children: stats.encouragement
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reading Streak" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-2xl font-bold text-slate-900 tabular-nums mt-1",
									children: [
										stats.streakDays,
										" ",
										stats.streakDays === 1 ? "day" : "days"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Consistency" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-2xl font-bold text-slate-900 tabular-nums mt-1",
									children: [stats.consistencyPercentage, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "This Week"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-xl font-bold text-slate-900 tabular-nums mt-1",
									children: [(stats.weeklySeconds / 3600).toFixed(1), " hrs"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Total / Missed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-xl font-bold text-slate-900 tabular-nums mt-1",
									children: [
										stats.totalHours,
										"h · ",
										stats.missedDays,
										" missed"
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t border-slate-100 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-semibold text-slate-500",
							children: "Recent Saved Sessions"
						}), stats.recentLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "No completed reading sessions logged yet. Start the timer to record your first session."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-36 overflow-y-auto",
							children: stats.recentLogs.slice(0, 4).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium truncate pr-2",
									children: log.subjectName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums text-slate-500 shrink-0",
									children: [
										Math.round(log.durationSeconds / 60),
										" min ·",
										" ",
										new Date(log.endedAt).toLocaleDateString()
									]
								})]
							}, log.id))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg sm:text-xl font-bold text-slate-900",
							children: "Personalised Syllabus Plan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600",
							children: plan.jambExamDate ? `${plan.jambExamLabel}: ${plan.jambExamWindowStart ?? plan.jambExamDate} – ${plan.jambExamWindowEnd ?? plan.jambExamDate} (WAT) · Target ${plan.jambExamDate} (${plan.daysUntilExam} days / ${plan.remainingStudyDays} study days left)` : "JAMB Exam Date pending administrator configuration — showing a balanced 30-day study pace."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4 text-xs sm:text-sm tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500",
								children: "Official 2027 Verified: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-slate-900",
								children: [
									plan.officialCompletionPercentage,
									"% (",
									plan.completedVerifiedTopicsCount,
									"/",
									plan.officialVerifiedTopicsCount,
									")"
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500",
								children: "IBASS Ref Progress: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-emerald-700",
								children: [
									plan.completedReferenceTopicsCount,
									"/",
									plan.referenceTopicsCount
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500",
								children: "Daily Target: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-slate-900",
								children: [plan.dailyTopicTarget, " topics/day"]
							})] }),
							plan.expectedCompletionDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500",
								children: "Est. Finish: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-slate-900",
								children: plan.expectedCompletionDate
							})] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: plan.schedule.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-4 sm:p-5 rounded-xl border ${day.isSunday ? "bg-slate-50 border-slate-200" : "bg-white border-slate-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 font-display text-sm sm:text-base font-bold text-slate-900",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: day.dayLabel })]
							}), day.isSunday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-slate-500",
								children: "Rest & Bible Reflection Only"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-slate-500 tabular-nums",
								children: [
									day.topics.length,
									" ",
									day.topics.length === 1 ? "topic" : "topics",
									" scheduled"
								]
							})]
						}), day.isSunday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600",
							children: "No academic syllabus topics, assignments, or reading timers are scheduled on Sundays."
						}) : day.topics.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-500",
							children: plan.syllabusComplete ? "All required syllabus topics for your 4 subjects are marked complete! Focus on revision and mock CBT drills." : "No topics assigned to this slot."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-100",
							children: day.topics.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-500",
											children: [
												t.subjectName,
												" · ",
												t.section,
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tabular-nums",
													children: [t.recommendedMinutes, " min"]
												}),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: t.verificationStatus === "verified" ? "text-emerald-700 font-semibold" : "text-amber-700 font-medium",
													children: t.verificationStatus === "verified" ? `Verified ${t.examYear}` : `IBASS Reference (${t.examYear})`
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display font-semibold text-sm sm:text-base text-slate-900",
											children: t.title
										}),
										t.subtopics.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-700",
												children: "Subtopics: "
											}), t.subtopics.join(" · ")]
										}),
										t.objectives.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-700",
												children: "Objectives: "
											}), t.objectives.join("; ")]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 shrink-0",
									children: [
										t.lessonId && onOpenLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onOpenLesson(t.subjectId, t.lessonId),
											className: "min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap",
											children: "Open Lesson"
										}),
										onPracticeTopic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onPracticeTopic(t.subjectId, t.topicId, t.title),
											className: "min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white whitespace-nowrap",
											children: "Practice"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isSunday,
											onClick: () => handleToggleTopic(t.topicId),
											className: `min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 shrink-0 ${t.completed ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"}`,
											children: [t.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-4 h-4 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.completed ? "Completed" : "Mark Done" })]
										})
									]
								})]
							}, t.topicId))
						})]
					}, day.date))
				})]
			})
		]
	});
}
export { StudyPlannerSection };
