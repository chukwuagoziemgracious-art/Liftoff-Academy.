import { $ as ClipboardCheck, A as getCachedApiData, D as ApiError, E as require_jsx_runtime, K as Lock, L as Users, M as invalidateApiCache, O as apiRequest, Q as Clock, Z as CloudOff, a as getCachedAnalytics, ct as createLucideIcon, dt as __toESM, et as CircleCheck, f as saveCachedAnalytics, it as Bell, k as cachedApiRequest, l as getOfflineBundle, o as getCachedDashboard, ot as Award, p as saveCachedDashboard, rt as BookOpen, st as ArrowRight, tt as CalendarClock, ut as require_react, z as TriangleAlert } from "./index-Df1FCJhi.js";
import { n as Megaphone, r as Activity, t as TrendingUp } from "./trending-up-Bp5d-NgW.js";
import { t as Bookmark } from "./bookmark-AmqukzGv.js";
import { t as Check } from "./check-BQ67WOQ2.js";
import { t as Layers } from "./layers-yLX_Uqi6.js";
import { t as Sparkles } from "./sparkles-DySYbZBg.js";
import { t as Target } from "./target-CckAxuoq.js";
import { SundayReflectionView } from "./SundayReflectionView-Dhyhhz-2.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Timer = createLucideIcon("timer", [
	["line", {
		x1: "10",
		x2: "14",
		y1: "2",
		y2: "2",
		key: "14vaq8"
	}],
	["line", {
		x1: "12",
		x2: "15",
		y1: "14",
		y2: "11",
		key: "17fdiu"
	}],
	["circle", {
		cx: "12",
		cy: "14",
		r: "8",
		key: "1e1u0o"
	}]
]);
// src/components/StudentDashboard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatRelativeTime(iso) {
	const ms = Date.parse(iso);
	if (!Number.isFinite(ms)) return "";
	const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 6e4));
	if (diffMin < 1) return "Just now";
	if (diffMin < 60) return `${diffMin}m ago`;
	const diffHr = Math.floor(diffMin / 60);
	if (diffHr < 24) return `${diffHr}h ago`;
	const diffDays = Math.floor(diffHr / 24);
	if (diffDays < 7) return `${diffDays}d ago`;
	return new Date(ms).toLocaleDateString();
}
function StudentDashboard({ user, onUserUpdated, onOpenSubject, onOpenLesson, onStartAdaptiveDrill, onNavigateTab, onUnreadCountChange }) {
	const [data, setData] = (0, import_react.useState)(null);
	const [analytics, setAnalytics] = (0, import_react.useState)(null);
	const [allSubjects, setAllSubjects] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [offlineNotice, setOfflineNotice] = (0, import_react.useState)(null);
	const [showChangeModal, setShowChangeModal] = (0, import_react.useState)(false);
	const [requestedIds, setRequestedIds] = (0, import_react.useState)(user.selectedSubjectIds);
	const [submittingRequest, setSubmittingRequest] = (0, import_react.useState)(false);
	const [requestFeedback, setRequestFeedback] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		const syncDash = getCachedApiData("/api/student/dashboard", 6e5);
		const syncCatalog = getCachedApiData("/api/subjects/catalog", 9e5);
		const syncAnalytics = getCachedApiData("/api/learning/analytics", 6e5);
		if (syncDash) {
			setData(syncDash);
			if (syncCatalog?.subjects) setAllSubjects(syncCatalog.subjects);
			if (syncAnalytics?.analytics) setAnalytics(syncAnalytics.analytics);
			setLoading(false);
		} else {
			setLoading(true);
			Promise.all([getCachedDashboard(), getCachedAnalytics()]).then(([idbDash, idbAnalytics]) => {
				if (!active || !idbDash) return;
				setData((prev) => prev ?? idbDash);
				if (idbAnalytics) setAnalytics((prev) => prev ?? idbAnalytics);
				setLoading(false);
			});
		}
		setError(null);
		setOfflineNotice(null);
		Promise.all([
			cachedApiRequest("/api/student/dashboard", { ttlMs: 3e4 }),
			cachedApiRequest("/api/subjects/catalog", { ttlMs: 12e4 }),
			cachedApiRequest("/api/learning/analytics", { ttlMs: 6e4 }).catch(() => null)
		]).then(([res, catalog, analyticsRes]) => {
			if (!active) return;
			setData(res);
			setAllSubjects(catalog.subjects);
			if (typeof res.unreadNotificationsCount === "number" && onUnreadCountChange) onUnreadCountChange(res.unreadNotificationsCount);
			saveCachedDashboard(res);
			if (analyticsRes?.analytics) {
				setAnalytics(analyticsRes.analytics);
				saveCachedAnalytics(analyticsRes.analytics);
			}
		}).catch(async () => {
			if (!active) return;
			if (syncDash) {
				setOfflineNotice("Offline mode: displaying your last synced dashboard.");
				return;
			}
			const [cachedDash, cachedAnalytics, cachedBundle] = await Promise.all([
				getCachedDashboard(),
				getCachedAnalytics(),
				getOfflineBundle()
			]);
			if (!active) return;
			if (cachedDash) {
				setData(cachedDash);
				if (cachedAnalytics) setAnalytics(cachedAnalytics);
				setOfflineNotice("Offline mode: displaying your last synced dashboard and analytics.");
				return;
			}
			if (cachedBundle) {
				const completedLessonsCount = cachedBundle.lessons.filter((l) => l.completed).length;
				setData({
					isSunday: false,
					sundayPassage: null,
					todayTimetable: {
						dayName: "Study Day",
						subjectName: cachedBundle.subjects[0]?.name ?? "JAMB Subjects",
						timeLabel: "8:00 PM WAT",
						description: "Offline study pack active — open Lessons, Novel Guide, or CBT Drills.",
						isRestDay: false
					},
					jambExamDate: cachedBundle.studyPlan?.jambExamDate ?? null,
					jambExamWindowStart: cachedBundle.studyPlan?.jambExamWindowStart ?? null,
					jambExamWindowEnd: cachedBundle.studyPlan?.jambExamWindowEnd ?? null,
					jambExamLabel: cachedBundle.studyPlan?.jambExamLabel ?? "2027 JAMB UTME",
					subjects: cachedBundle.subjects,
					recentLessons: cachedBundle.lessons.slice(0, 6),
					quizzesCount: cachedBundle.quizzes.length,
					attemptsCount: 0,
					averageQuizScore: null,
					recentQuizAttempts: [],
					recentMockAttempts: [],
					recentNotifications: [],
					unreadNotificationsCount: 0,
					learningActivities: [],
					totalLessons: cachedBundle.lessons.length,
					completedLessons: completedLessonsCount,
					announcements: [],
					studyPlan: cachedBundle.studyPlan,
					readingStats: null
				});
				if (cachedAnalytics) setAnalytics(cachedAnalytics);
				setOfflineNotice("Offline mode: displaying data from your downloaded study pack.");
				return;
			}
			setError("Unable to load your dashboard right now.");
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [user.selectedSubjectIds.join(",")]);
	async function handleMarkNotificationRead(id) {
		try {
			await apiRequest(`/api/notifications/${id}/read`, { method: "POST" });
			invalidateApiCache("/api/student/dashboard");
			invalidateApiCache("/api/notifications");
			if (!data) return;
			const wasUnread = (data.recentNotifications ?? []).some((n) => n.id === id && !n.isRead);
			const nextList = (data.recentNotifications ?? []).map((n) => n.id === id ? {
				...n,
				isRead: true
			} : n);
			const currentUnread = data.unreadNotificationsCount ?? nextList.filter((n) => !n.isRead).length;
			const nextUnread = wasUnread ? Math.max(0, currentUnread - 1) : currentUnread;
			setData({
				...data,
				recentNotifications: nextList,
				unreadNotificationsCount: nextUnread
			});
			if (onUnreadCountChange) onUnreadCountChange(nextUnread);
		} catch {}
	}
	async function handleSubmitSubjectCorrection(e) {
		e.preventDefault();
		if (requestedIds.length !== 4) {
			setError("Select exactly 4 subjects for your correction request.");
			return;
		}
		setSubmittingRequest(true);
		setError(null);
		try {
			onUserUpdated((await apiRequest("/api/student/subject-change-request", {
				method: "POST",
				body: { subjectIds: requestedIds }
			})).user);
			setShowChangeModal(false);
			setRequestFeedback("Subject correction request sent to the administrator. Your current 4 subjects remain active until approved.");
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to submit correction request.");
		} finally {
			setSubmittingRequest(false);
		}
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-pulse",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 bg-white border border-slate-200 rounded-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 bg-white border border-slate-200 rounded-2xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 bg-white border border-slate-200 rounded-2xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 bg-white border border-slate-200 rounded-2xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 bg-white border border-slate-200 rounded-2xl" })
			]
		})]
	});
	if (error && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-red-200 rounded-2xl p-6 text-sm text-red-700",
		children: error
	});
	if (!data) return null;
	if (data.isSunday && user.role === "student") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SundayReflectionView, { initialPassage: data.sundayPassage })
	});
	const progressPct = data.totalLessons > 0 ? Math.round(data.completedLessons / data.totalLessons * 100) : 0;
	const readingMinutesToday = data.readingStats ? Math.floor(data.readingStats.todaySeconds / 60) : 0;
	const dailyTargetMinutes = data.readingStats?.dailyTargetMinutes ?? 180;
	const readingGoalPct = Math.min(100, Math.round(readingMinutesToday / Math.max(1, dailyTargetMinutes) * 100));
	const todayTopics = data.studyPlan?.schedule[0]?.topics ?? [];
	const recentQuizzes = data.recentQuizAttempts ?? [];
	const recentMocks = data.recentMockAttempts ?? [];
	const recentNotifications = data.recentNotifications ?? [];
	const unreadCount = data.unreadNotificationsCount ?? recentNotifications.filter((n) => !n.isRead).length;
	const learningActivities = data.learningActivities ?? [];
	const subjectMasteryMap = new Map((analytics?.subjectMastery ?? []).map((sm) => [sm.subjectId, sm]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 sm:space-y-7",
		children: [
			offlineNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: offlineNotice })]
			}),
			requestFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3 text-sm",
				children: requestFeedback
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-medium text-emerald-700",
							children: "Personal JAMB Workspace · LiftOff Academy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900",
							children: ["Welcome back, ", user.fullName.split(" ")[0]]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm sm:text-base text-slate-600",
							children: "Track your 4-subject UTME progress, daily study hours, recent CBT and mock scores, and live study notifications in one workspace."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigateTab("planner"),
									className: "min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0",
									children: "Start Reading Timer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigateTab("quizzes"),
									className: "min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0",
									children: "Take CBT Drill"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigateTab("tutor"),
									className: "min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0",
									children: "Ask AI Tutor"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-xs text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.jambExamLabel })]
							}), data.jambExamDate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-slate-300 tabular-nums",
								children: ["Target: ", data.jambExamDate]
							})]
						}),
						data.studyPlan && data.studyPlan.daysUntilExam !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-3 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-2xl sm:text-3xl font-bold tabular-nums",
									children: data.studyPlan.daysUntilExam
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-300",
									children: "Days to Target"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-2xl sm:text-3xl font-bold tabular-nums text-emerald-300",
									children: data.studyPlan.remainingStudyDays
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-300",
									children: "Study Days Left"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-2xl sm:text-3xl font-bold tabular-nums",
									children: [data.studyPlan.dailyTopicTarget, "/day"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-300",
									children: "Syllabus Pace"
								})] })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
							children: "Official JAMB examination date has not been set by your administrator yet. A 60-day preparation pace is active in your study planner."
						}),
						data.jambExamWindowStart && data.jambExamWindowEnd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-slate-800 text-[11px] text-slate-300 leading-relaxed",
							children: [
								"UTME Window: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-white",
									children: data.jambExamWindowStart
								}),
								" to",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-white",
									children: data.jambExamWindowEnd
								}),
								" (Africa/Lagos)"
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-slate-500",
								children: "Overall Progress"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display text-2xl font-bold text-slate-900 tabular-nums",
								children: [progressPct, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-500 tabular-nums",
								children: [
									data.completedLessons,
									"/",
									data.totalLessons,
									" lessons ·",
									" ",
									data.studyPlan ? `${data.studyPlan.completedReferenceTopicsCount}/${data.studyPlan.referenceTopicsCount} topics` : "Syllabus active"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-slate-500",
								children: "Study Time Logged"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl font-bold text-emerald-700 tabular-nums",
								children: data.readingStats ? `${data.readingStats.totalHours}h` : "0h"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-500 tabular-nums",
								children: [
									readingMinutesToday,
									"/",
									dailyTargetMinutes,
									"m today ·",
									" ",
									data.readingStats?.streakDays ?? 0,
									"d streak"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium text-slate-500",
								children: "Test Scores"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl font-bold text-slate-900 tabular-nums",
								children: data.averageQuizScore !== null ? `${data.averageQuizScore}%` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-500 tabular-nums",
								children: [
									data.attemptsCount,
									" CBT ·",
									" ",
									recentMocks[0] ? `Mock ${recentMocks[0].scoreOver400}/400` : "No mock yet"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigateTab("notifications"),
						className: "text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4 sm:p-5 space-y-1 transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs font-medium text-slate-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Notifications" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 text-emerald-600" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display text-2xl font-bold text-slate-900 tabular-nums",
								children: [unreadCount, " unread"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-500 tabular-nums",
								children: [
									recentNotifications.length,
									" recent alert",
									recentNotifications.length === 1 ? "" : "s"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg sm:text-xl font-bold text-slate-900",
						children: "Your Selected 4 JAMB Subjects"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs sm:text-sm text-slate-600 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Locked to your preparation plan & weekly mock exam", user.pendingSubjectChangeRequest ? " · Correction request pending admin approval" : ""] })]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setRequestedIds(user.selectedSubjectIds);
								setShowChangeModal(true);
							},
							className: "text-xs font-semibold text-slate-600 hover:text-slate-900 underline",
							children: "Request Subject Correction"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("lessons"),
							className: "text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0",
							children: "All Lessons"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: data.subjects.map((subj) => {
						const total = subj.lessonCount ?? 0;
						const done = subj.completedCount ?? 0;
						const pct = total > 0 ? Math.round(done / total * 100) : 0;
						const mastery = subjectMasteryMap.get(subj.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenSubject(subj.id),
							className: "text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors",
										children: subj.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 line-clamp-2",
									children: subj.description
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 pt-2 border-t border-slate-100",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs text-slate-500 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											done,
											"/",
											total,
											" lessons"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-700",
											children: [pct, "%"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 w-full bg-slate-100 rounded-full overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-emerald-600 rounded-full transition-all",
											style: { width: `${pct}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-500 tabular-nums",
										children: [
											"Drill accuracy:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-700",
												children: mastery?.accuracy !== null && mastery?.accuracy !== void 0 ? `${mastery.accuracy}%` : "Not tested"
											})
										]
									})
								]
							})]
						}, subj.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5",
				children: [data.readingStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base font-bold text-slate-900",
									children: "Study Time & Daily Reading Target"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigateTab("planner"),
								className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap",
								children: "Open Reading Timer →"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Today"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-lg font-bold text-slate-900",
									children: [
										readingMinutesToday,
										" / ",
										dailyTargetMinutes,
										"m"
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Total Hours"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-lg font-bold text-slate-900",
									children: [data.readingStats.totalHours, "h"]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Study Streak"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-lg font-bold text-emerald-700",
									children: [data.readingStats.streakDays, " days"]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-slate-500",
									children: "Consistency"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-lg font-bold text-slate-900",
									children: [data.readingStats.consistencyPercentage, "%"]
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 w-full bg-slate-100 rounded-full overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-emerald-600 rounded-full transition-all",
								style: { width: `${readingGoalPct}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600",
							children: data.readingStats.encouragement
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold text-emerald-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Today’s Schedule · ", data.todayTimetable.dayName] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-display text-lg font-bold text-slate-900",
								children: [
									data.todayTimetable.subjectName,
									" · ",
									data.todayTimetable.timeLabel
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-600",
								children: data.todayTimetable.description
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("tutorials"),
							className: "min-h-[42px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0",
							children: "Open 8 PM Class"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("mock"),
							className: "min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap shrink-0",
							children: "Saturday Mock"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-slate-900",
								children: "Recent Test Scores"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "CBT practice drills and weekly Saturday UTME mock results"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("quizzes"),
							className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap",
							children: "Open CBT Center →"
						})]
					}), recentQuizzes.length === 0 && recentMocks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-slate-800",
								children: "No CBT or Mock test scores yet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600",
								children: "Complete your first timed CBT practice drill or Saturday mock exam to record your baseline score and unlock topic mastery tracking."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onNavigateTab("quizzes"),
								className: "min-h-[38px] px-3.5 rounded-lg bg-slate-900 text-white text-xs font-semibold",
								children: "Start First CBT Drill"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [recentMocks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold uppercase tracking-wide text-slate-400",
								children: "Weekly Mock Exams (/400)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: recentMocks.slice(0, 4).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-slate-200 bg-slate-50/60 p-3 flex items-center justify-between gap-3 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-semibold text-slate-900",
										children: ["Mock · ", m.weekKey]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-500",
										children: [
											m.rawCorrect,
											"/",
											m.totalQuestions,
											" correct ·",
											" ",
											new Date(m.submittedAt).toLocaleDateString()
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono text-base font-bold text-emerald-700 shrink-0",
										children: [m.scoreOver400, "/400"]
									})]
								}, m.id))
							})]
						}), recentQuizzes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-semibold uppercase tracking-wide text-slate-400",
								children: "CBT Practice Drills"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100",
								children: recentQuizzes.map((qa) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-2.5 flex items-center justify-between gap-3 text-sm tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium text-slate-900 truncate",
											children: qa.quizTitle
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-500",
											children: [
												qa.subjectName,
												" · ",
												qa.score,
												"/",
												qa.totalQuestions,
												" correct ·",
												" ",
												formatRelativeTime(qa.completedAt)
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `font-mono text-sm font-bold shrink-0 ${qa.percentage >= 75 ? "text-emerald-700" : qa.percentage >= 50 ? "text-amber-700" : "text-rose-700"}`,
										children: [qa.percentage, "%"]
									})]
								}, qa.id))
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-slate-900",
								children: "Notifications"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("notifications"),
							className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap",
							children: "Manage All →"
						})]
					}), recentNotifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-500",
						children: "No notifications yet. Reading reminders, tutorial alerts, and mock announcements will appear here."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-slate-100",
						children: recentNotifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-3 first:pt-0 last:pb-0 space-y-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold text-slate-900",
											children: [n.title, !n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 text-[11px] font-bold text-emerald-700",
												children: "· Unread"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 leading-relaxed mt-0.5",
											children: n.body
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] text-slate-400 mt-1",
											children: formatRelativeTime(n.createdAt)
										})
									]
								}), !n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleMarkNotificationRead(n.id),
									"aria-label": "Mark notification read",
									className: "min-h-[34px] min-w-[34px] rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 shrink-0",
									title: "Mark read",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
								})]
							})
						}, n.id))
					})]
				})]
			}),
			analytics && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-slate-900",
							children: "Topic Mastery & Adaptive Readiness"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Subject accuracy, spaced repetition retention, and weak syllabus topics"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							analytics.dueSpacedRepetitionCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onStartAdaptiveDrill ? onStartAdaptiveDrill("spaced_repetition") : onNavigateTab("quizzes"),
								className: "min-h-[38px] px-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap",
								children: [
									"Review ",
									analytics.dueSpacedRepetitionCount,
									" Due Card",
									analytics.dueSpacedRepetitionCount === 1 ? "" : "s"
								]
							}),
							analytics.unmasteredMistakesCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onStartAdaptiveDrill ? onStartAdaptiveDrill("mistakes") : onNavigateTab("quizzes"),
								className: "min-h-[38px] px-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900 hover:bg-rose-100 whitespace-nowrap",
								children: [
									"Fix ",
									analytics.unmasteredMistakesCount,
									" Mistake",
									analytics.unmasteredMistakesCount === 1 ? "" : "s"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onStartAdaptiveDrill ? onStartAdaptiveDrill("weak_areas") : onNavigateTab("quizzes"),
								className: "min-h-[38px] px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice Weak Areas" })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-semibold text-slate-700",
							children: "Registered Subject Mastery"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: analytics.subjectMastery.map((sm) => {
								const pct = sm.accuracy ?? 0;
								const sylPct = sm.syllabusTotal > 0 ? Math.round(sm.syllabusCompleted / sm.syllabusTotal * 100) : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-slate-900",
											children: sm.subjectName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-600 tabular-nums",
											children: [
												"Accuracy:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-slate-900",
													children: sm.accuracy !== null ? `${sm.accuracy}%` : "No drills yet"
												}),
												" ",
												"(",
												sm.questionsAttempted,
												" Qs) · Syllabus ",
												sm.syllabusCompleted,
												"/",
												sm.syllabusTotal,
												" (",
												sylPct,
												"%)"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2 w-full bg-slate-200 rounded-full overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full rounded-full transition-all ${pct >= 75 ? "bg-emerald-600" : pct >= 50 ? "bg-amber-500" : pct > 0 ? "bg-rose-500" : "bg-slate-300"}`,
											style: { width: `${Math.max(4, pct)}%` }
										})
									})]
								}, sm.subjectId);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-semibold text-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weak & Strong Topics" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-slate-500 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-3.5 h-3.5 text-amber-500" }),
											analytics.bookmarkedCount,
											" saved"
										]
									})]
								}), analytics.weakTopics.length === 0 && analytics.strongTopics.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 leading-relaxed",
									children: "Complete adaptive CBT drills to pinpoint your strongest and weakest IBASS syllabus topics automatically."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 text-xs",
									children: [analytics.weakTopics.slice(0, 3).map((wt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 rounded-lg bg-rose-50 border border-rose-200 px-2.5 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate font-medium text-rose-950",
											children: [
												"Needs Work: ",
												wt.subjectName,
												" — ",
												wt.topicTitle
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-rose-800 shrink-0 tabular-nums",
											children: [wt.accuracy, "%"]
										})]
									}, wt.topicId)), analytics.strongTopics.slice(0, 2).map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate font-medium text-emerald-950",
											children: [
												"Strong: ",
												st.subjectName,
												" — ",
												st.topicTitle
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-emerald-800 shrink-0 tabular-nums",
											children: [st.accuracy, "%"]
										})]
									}, st.topicId))]
								})]
							}),
							analytics.readinessEstimate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 text-xs font-semibold text-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5 text-emerald-600" }), "UTME Readiness Estimate"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-[11px] font-bold uppercase tracking-wide ${analytics.readinessEstimate.confidence === "high" ? "text-emerald-700" : analytics.readinessEstimate.confidence === "medium" ? "text-amber-700" : "text-slate-600"}`,
											children: [analytics.readinessEstimate.confidence, " confidence"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono text-lg font-extrabold text-slate-900 tabular-nums",
											children: [
												analytics.readinessEstimate.minScore,
												" – ",
												analytics.readinessEstimate.maxScore,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-normal text-slate-500",
													children: " / 400"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold text-emerald-700 tabular-nums",
											children: ["Midpoint: ", analytics.readinessEstimate.projectedMidpoint]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-600 leading-relaxed",
										children: analytics.readinessEstimate.confidenceReason
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-slate-500 leading-relaxed border-t border-slate-200 pt-1.5",
										children: analytics.readinessEstimate.disclaimer
									})
								]
							}),
							analytics.weaknessBreakdown && analytics.weaknessBreakdown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-rose-200 bg-rose-50/40 p-3.5 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 text-xs font-semibold text-rose-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-rose-600" }), "Mistake Pattern Diagnosis"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onStartAdaptiveDrill ? onStartAdaptiveDrill("mistakes") : onNavigateTab("quizzes"),
										className: "text-[11px] font-bold text-rose-800 hover:underline",
										children: "Drill Mistakes →"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: analytics.weaknessBreakdown.slice(0, 3).map((wb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-white border border-rose-100 px-2.5 py-2 text-xs space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between font-semibold text-slate-900",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: wb.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-rose-700 tabular-nums",
												children: [wb.count, " active"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-slate-600",
											children: wb.guidance
										})]
									}, wb.category))
								})]
							}),
							analytics.urgentRecommendations[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-950 leading-relaxed",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Next Best Step:" }),
									" ",
									analytics.urgentRecommendations[0]
								]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-slate-900",
										children: "Today’s Learning Tasks"
									}), todayTopics.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold text-slate-500 tabular-nums",
										children: [
											todayTopics.filter((t) => t.completed).length,
											"/",
											todayTopics.length,
											" completed"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigateTab("planner"),
									className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap",
									children: "Full Planner →"
								})]
							}), todayTopics.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-600",
								children: "All registered syllabus topics are completed! Use CBT drills and the AI Tutor for revision."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: todayTopics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-semibold text-slate-600",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-700",
													children: topic.subjectName
												}),
												" ·",
												" ",
												topic.recommendedMinutes,
												" min",
												topic.completed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-700",
													children: " · Completed"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-slate-900 truncate",
											children: topic.title
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [topic.lessonId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onOpenLesson(topic.subjectId, topic.lessonId),
											className: "min-h-[38px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 whitespace-nowrap",
											children: "Open Lesson"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onStartAdaptiveDrill ? onStartAdaptiveDrill({
												mode: "topic",
												subjectId: topic.subjectId,
												syllabusTopicId: topic.topicId,
												topicTitle: topic.title
											}) : onNavigateTab("quizzes"),
											className: "min-h-[38px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white whitespace-nowrap",
											children: "Practice"
										})]
									})]
								}, topic.topicId))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-slate-900",
										children: "Recent Learning Activities"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-slate-500 tabular-nums",
									children: [learningActivities.length, " recent"]
								})]
							}), learningActivities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-500",
								children: "Your reading timer logs, completed lessons, CBT drills, and AI tutor sessions will appear here as you study."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100",
								children: learningActivities.map((act) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-medium text-slate-900 truncate",
											children: act.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-slate-500 truncate",
											children: act.subtitle
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-400 whitespace-nowrap shrink-0 tabular-nums",
										children: formatRelativeTime(act.timestamp)
									})]
								}, act.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-slate-900",
										children: "Recommended Lessons"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNavigateTab("lessons"),
									className: "text-xs font-semibold text-slate-600 hover:text-slate-900",
									children: "View Library"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-slate-100",
								children: data.recentLessons.map((lesson) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenLesson(lesson.subjectId, lesson.id),
									className: "w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 rounded-xl px-2 -mx-2 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-500",
											children: [
												lesson.topic,
												" · ",
												lesson.durationMinutes,
												" min read"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium text-sm sm:text-base text-slate-900 truncate",
											children: lesson.title
										})]
									}), lesson.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Done" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400 shrink-0" })]
								}, lesson.id))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white border border-slate-200 rounded-2xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-36 w-full bg-slate-100 relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/src/assets/images/liftoff_cbt_banner_1796839625534.jpg",
									alt: "JAMB CBT practice notebook, calculator, and exam tablet",
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs font-medium text-emerald-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Timed Exam Simulation" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-slate-900",
										children: "Adaptive Drills & CBT Practice"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-600",
										children: "Drill weak syllabus topics, retest your Mistake Notebook, or review spaced repetition cards."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onNavigateTab("quizzes"),
											className: "min-h-[44px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors",
											children: "Adaptive CBT"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onNavigateTab("tutor"),
											className: "min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors",
											children: "Ask AI Tutor"
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-gradient-to-br from-emerald-950 to-teal-900 text-white rounded-2xl p-5 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2027 Prescribed Use of English Novel" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold",
									children: "Wounds to Wings · Adekoya S. Ebunoluwa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-emerald-100 leading-relaxed",
									children: "10 of the 60 UTME Use of English questions test this text. Read chapters offline, take personal notes, listen with read-aloud, and drill novel questions."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigateTab("novel"),
									className: "w-full min-h-[42px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Novel Reader & Study Guide" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "bg-white border border-slate-200 rounded-2xl p-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-base font-bold text-slate-900",
										children: "Community Updates"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigateTab("community"),
									className: "text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Chat" })]
								})]
							}), data.announcements.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-500",
								children: "No new announcements right now."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 divide-y divide-slate-100",
								children: data.announcements.map((ann) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 first:pt-0 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium text-sm text-slate-900",
											children: ann.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
											children: ann.body
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-400",
											children: [
												ann.authorName,
												" · ",
												new Date(ann.createdAt).toLocaleDateString()
											]
										})
									]
								}, ann.id))
							})]
						})
					]
				})]
			}),
			showChangeModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitSubjectCorrection,
					className: "bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold text-slate-900",
								children: "Request JAMB Subject Correction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-600",
								children: [
									"Use of English is compulsory. Choose 3 additional official UTME subjects (",
									requestedIds.length,
									"/4 selected)."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: allSubjects.filter((s) => s.isEligibleUtme !== false).map((s) => {
								const isCompulsory = s.id === "subj-english" || s.isCoreCompulsory;
								const selected = isCompulsory || requestedIds.includes(s.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (isCompulsory) return;
										setRequestedIds((prev) => {
											const withEnglish = prev.includes("subj-english") ? prev : ["subj-english", ...prev.slice(0, 3)];
											return withEnglish.includes(s.id) ? withEnglish.filter((id) => id !== s.id) : withEnglish.length < 4 ? [...withEnglish, s.id] : withEnglish;
										});
									},
									className: `min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 ${selected ? "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.name }), isCompulsory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-emerald-700 shrink-0" })]
								}, s.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowChangeModal(false),
								className: "min-h-[42px] px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: submittingRequest || requestedIds.length !== 4,
								className: "min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold",
								children: submittingRequest ? "Sending..." : "Send Request to Admin"
							})]
						})
					]
				})
			})
		]
	});
}
export { StudentDashboard };
