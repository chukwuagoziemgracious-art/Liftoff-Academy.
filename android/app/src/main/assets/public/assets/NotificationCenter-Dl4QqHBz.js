import { A as getCachedApiData, C as requestAppNotificationPermission, D as ApiError, E as require_jsx_runtime, H as Settings, M as invalidateApiCache, O as apiRequest, P as saveCachedUserProfile, Q as Clock, S as openAndroidNotificationSettings, T as syncSundayReminderSchedule, at as BellRing, b as isAndroidNativeNotifications, dt as __toESM, it as Bell, k as cachedApiRequest, ut as require_react, v as dispatchUnreadNotificationsToDevice, w as showAppLocalNotification, x as markFirstLaunchNotificationPromptSeen, y as getAppNotificationStatus } from "./index-Df1FCJhi.js";
import { t as Check } from "./check-BQ67WOQ2.js";
import { t as Smartphone } from "./smartphone-Dj-d7TCw.js";
// src/components/NotificationCenter.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NotificationCenter({ user, onUserUpdated, onUnreadCountChange }) {
	const [notifications, setNotifications] = (0, import_react.useState)(() => getCachedApiData("/api/notifications")?.notifications ?? []);
	const [loading, setLoading] = (0, import_react.useState)(() => notifications.length === 0);
	const [error, setError] = (0, import_react.useState)(null);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const [timeSlot1, setTimeSlot1] = (0, import_react.useState)(user.preferredReadingTimes[0] ?? "16:00");
	const [timeSlot2, setTimeSlot2] = (0, import_react.useState)(user.preferredReadingTimes[1] ?? "20:30");
	const [permissionStatus, setPermissionStatus] = (0, import_react.useState)("prompt");
	const [savingPrefs, setSavingPrefs] = (0, import_react.useState)(false);
	const isAndroid = isAndroidNativeNotifications();
	async function loadNotifications(forceRefresh = false) {
		if (notifications.length === 0) setLoading(true);
		try {
			const res = await cachedApiRequest("/api/notifications", {
				ttlMs: 15e3,
				forceRefresh
			});
			setNotifications(res.notifications);
			onUnreadCountChange(res.unreadCount);
			if (user.notificationsEnabled) dispatchUnreadNotificationsToDevice(res.notifications, true);
		} catch (err) {
			if (notifications.length === 0) setError(err instanceof ApiError ? err.message : "Unable to load notifications.");
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadNotifications(notifications.length > 0);
		getAppNotificationStatus().then(setPermissionStatus);
	}, []);
	async function handleMarkRead(id) {
		await apiRequest(`/api/notifications/${id}/read`, { method: "POST" });
		invalidateApiCache("/api/notifications");
		invalidateApiCache("/api/student/dashboard");
		const next = notifications.map((n) => n.id === id ? {
			...n,
			isRead: true
		} : n);
		setNotifications(next);
		onUnreadCountChange(next.filter((n) => !n.isRead).length);
	}
	async function handleMarkAllRead() {
		await apiRequest("/api/notifications/read-all", { method: "POST" });
		invalidateApiCache("/api/notifications");
		invalidateApiCache("/api/student/dashboard");
		setNotifications((prev) => prev.map((n) => ({
			...n,
			isRead: true
		})));
		onUnreadCountChange(0);
	}
	async function handleEnableDeviceNotifications() {
		setError(null);
		setFeedback(null);
		await markFirstLaunchNotificationPromptSeen();
		const result = await requestAppNotificationPermission();
		setPermissionStatus(result.status);
		if (result.status === "unsupported") {
			setError("This browser does not support standard Web Notifications. In-app alerts remain active.");
			return;
		}
		if (result.granted) try {
			const res = await apiRequest("/api/student/preferences", {
				method: "PATCH",
				body: { notificationsEnabled: true }
			});
			onUserUpdated(res.user);
			saveCachedUserProfile(res.user);
			await syncSundayReminderSchedule(true);
			setFeedback(isAndroid ? "Android notifications and Sunday Bible alerts (Africa/Lagos) are active." : "Browser alerts and Sunday Bible notifications are active.");
			await showAppLocalNotification({
				title: "LiftOff Academy Reminders Active",
				body: "You will receive alerts for Sunday Bible passages (Africa/Lagos), daily reading goals, 8:00 PM tutorials, and Saturday mock exams.",
				channelId: "liftoff_general"
			});
			loadNotifications(true);
		} catch (err) {
			setError(err instanceof ApiError ? err.message : "Unable to save notification preference.");
		}
		else setError(isAndroid ? "Android notification permission was not granted. Tap \"Open Android Settings\" below to enable notifications anytime." : "Notification permission was not granted. You can still read every alert inside this Notification Centre.");
	}
	async function handleSaveReadingTimes(e) {
		e.preventDefault();
		setSavingPrefs(true);
		setError(null);
		setFeedback(null);
		try {
			const times = [timeSlot1, timeSlot2].filter((t) => /^\d{2}:\d{2}$/.test(t));
			const res = await apiRequest("/api/student/preferences", {
				method: "PATCH",
				body: { preferredReadingTimes: times }
			});
			onUserUpdated(res.user);
			saveCachedUserProfile(res.user);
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
								children: "Device Notification Status & Sunday Alerts"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-slate-600 leading-relaxed",
							children: "In-app reminders always appear below. When device notifications are allowed, you also receive alerts for weekly Sunday Bible passages (Africa/Lagos), 8:00 PM tutorials, and mock exam schedules."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								isAndroid ? "Android Permission Status:" : "Browser Notification Status:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "uppercase",
									children: permissionStatus
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								"Sunday Bible Notifications:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: user.notificationsEnabled ? "text-emerald-700" : "text-slate-600",
									children: user.notificationsEnabled ? "Enabled (Africa/Lagos)" : "Not enabled yet"
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleEnableDeviceNotifications,
								disabled: permissionStatus === "unsupported",
								className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-sm font-semibold text-slate-900 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: permissionStatus === "granted" && user.notificationsEnabled ? "Notifications Active" : isAndroid ? "Enable Android Notifications" : "Enable Browser Notifications" })]
							}), isAndroid && permissionStatus !== "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void openAndroidNotificationSettings(),
								className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Android Settings" })]
							})]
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
