import { G as __toESM, H as createLucideIcon, P as Clock, S as require_jsx_runtime, W as require_react, v as ApiError, y as apiRequest, z as Bell } from "./index-CRAbiVVo.js";
import { t as Check } from "./check-C5l09wUD.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellRing = createLucideIcon("bell-ring", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M22 8c0-2.3-.8-4.3-2-6",
		key: "5bb3ad"
	}],
	["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}],
	["path", {
		d: "M4 2C2.8 3.7 2 5.7 2 8",
		key: "tap9e0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
// src/components/NotificationCenter.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NotificationCenter({ user, onUserUpdated, onUnreadCountChange }) {
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [timeSlot1, setTimeSlot1] = (0, import_react.useState)(user.preferredReadingTimes[0] ?? "16:00");
	const [timeSlot2, setTimeSlot2] = (0, import_react.useState)(user.preferredReadingTimes[1] ?? "20:30");
	const [browserPermission, setBrowserPermission] = (0, import_react.useState)(() => typeof window !== "undefined" && "Notification" in window ? window.Notification.permission : "unsupported");
	const [savingPrefs, setSavingPrefs] = (0, import_react.useState)(false);
	async function loadNotifications() {
		setLoading(true);
		try {
			const res = await apiRequest("/api/notifications");
			setNotifications(res.notifications);
			onUnreadCountChange(res.unreadCount);
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to load notifications.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadNotifications();
	}, []);
	async function handleMarkRead(id) {
		await apiRequest(`/api/notifications/${id}/read`, { method: "POST" });
		const next = notifications.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n);
		setNotifications(next);
		onUnreadCountChange(next.filter((n) => !n.isRead).length);
	}
	async function handleMarkAllRead() {
		await apiRequest("/api/notifications/read-all", { method: "POST" });
		setNotifications((prev) => prev.map((n) => ({
			...n,
			isRead: true
		})));
		onUnreadCountChange(0);
	}
	async function handleEnableBrowserNotifications() {
		setError(null);
		setFeedback(null);
		if (typeof window === "undefined" || !("Notification" in window)) {
			setBrowserPermission("unsupported");
			setError("This browser does not support standard Web Notifications. In-app alerts remain active.");
			return;
		}
		try {
			const perm = await window.Notification.requestPermission();
			setBrowserPermission(perm);
			if (perm === "granted") {
				onUserUpdated((await apiRequest("/api/student/preferences", {
					method: "PATCH",
					body: { notificationsEnabled: true }
				})).user);
				setFeedback("Browser alerts enabled while LiftOff Academy is open.");
				new window.Notification("LiftOff Academy Reminders Active", { body: "You will receive browser reminders for reading targets, 8:00 PM tutorials, and Saturday mock exams while this tab is open." });
			} else setError("Notification permission was not granted. You can still read every alert inside this Notification Centre.");
		} catch {
			setError("Unable to request notification permission.");
		}
	}
	async function handleSaveReadingTimes(e) {
		e.preventDefault();
		setSavingPrefs(true);
		setError(null);
		setFeedback(null);
		try {
			const times = [timeSlot1, timeSlot2].filter((t) => /^\d{2}:\d{2}$/.test(t));
			onUserUpdated((await apiRequest("/api/student/preferences", {
				method: "PATCH",
				body: { preferredReadingTimes: times }
			})).user);
			setFeedback("Preferred reading reminder times saved (WAT).");
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to save reading times.");
		} finally {
			setSavingPrefs(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveReadingTimes,
					className: "lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-slate-900",
								children: "Preferred Daily Reading Times (WAT)"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600",
							children: "Choose two preferred daily study windows (Monday–Saturday). LiftOff Academy sends gentle reminders to help you complete your 3-hour daily reading goal."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "pref-t1",
								className: "block text-xs font-medium text-slate-700 mb-1",
								children: "First Session"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "pref-t1",
								type: "time",
								value: timeSlot1,
								onChange: (e) => setTimeSlot1(e.target.value),
								className: "w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "pref-t2",
								className: "block text-xs font-medium text-slate-700 mb-1",
								children: "Second Session"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "pref-t2",
								type: "time",
								value: timeSlot2,
								onChange: (e) => setTimeSlot2(e.target.value),
								className: "w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: savingPrefs,
							className: "min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold",
							children: savingPrefs ? "Saving..." : "Save Reminder Times"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-slate-900",
								children: "Device Alert Status & Android Guidance"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "In-app reminders always appear below. You can also opt in to Browser Notifications while the app is open. Full background push when the browser is closed requires a Web Push VAPID service on the deployed server."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								"Browser Notification Status:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "uppercase",
									children: browserPermission
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								"Android Chrome tip: tap the browser menu (⋮) and choose",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home screen" }),
								" for fast daily access."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleEnableBrowserNotifications,
							disabled: browserPermission === "unsupported",
							className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-sm font-semibold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: browserPermission === "granted" ? "Browser Alerts Granted" : "Enable Browser Notifications" })]
						})
					]
				})]
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900",
				children: feedback
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-900",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-slate-900",
							children: "Notification Centre"
						})]
					}), notifications.some((n) => !n.isRead) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleMarkAllRead,
						className: "min-h-[38px] px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700",
						children: "Mark All Read"
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-500",
					children: "Loading alerts..."
				}) : notifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-500",
					children: "No notifications yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `py-3.5 flex items-start justify-between gap-4 ${n.isRead ? "opacity-75" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs text-slate-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-emerald-700 uppercase",
											children: n.type.replace("_", " ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(n.createdAt).toLocaleString() })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold text-sm text-slate-900",
									children: n.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-600",
									children: n.body
								})
							]
						}), !n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleMarkRead(n.id),
							className: "min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read" })]
						})]
					}, n.id))
				})]
			})
		]
	});
}
export { NotificationCenter };
