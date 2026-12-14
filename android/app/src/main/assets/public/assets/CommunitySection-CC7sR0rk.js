import { A as getCachedApiData, B as Trash2, E as require_jsx_runtime, F as setCachedApiData, L as Users, O as apiRequest, ct as createLucideIcon, dt as __toESM, k as cachedApiRequest, ut as require_react } from "./index-Df1FCJhi.js";
import { t as BookHeart } from "./book-heart-cp-pGyda.js";
import { t as Send } from "./send-BWBwLg_X.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pin = createLucideIcon("pin", [["path", {
	d: "M12 17v5",
	key: "bb1du9"
}], ["path", {
	d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
	key: "1nkz8b"
}]]);
// src/lib/supabase.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getBrowserSupabase() {
	return null;
}
// src/components/CommunitySection.tsx
var import_jsx_runtime = require_jsx_runtime();
function CommunitySection({ user }) {
	const [channels, setChannels] = (0, import_react.useState)(() => getCachedApiData("/api/community/channels")?.channels ?? []);
	const [activeChannelId, setActiveChannelId] = (0, import_react.useState)(() => getCachedApiData("/api/community/channels")?.channels[0]?.id ?? null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(() => channels.length === 0);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		cachedApiRequest("/api/community/channels", {
			ttlMs: 6e4,
			forceRefresh: channels.length > 0
		}).then((res) => {
			if (!active) return;
			setChannels(res.channels);
			if (!activeChannelId && res.channels.length > 0) setActiveChannelId(res.channels[0].id);
		}).catch((err) => {
			if (active && channels.length === 0) setError(err instanceof Error ? err.message : "Unable to load community groups.");
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, []);
	async function fetchMessages(channelId) {
		if (typeof navigator !== "undefined" && !navigator.onLine) return;
		try {
			const res = await apiRequest(`/api/community/channels/${channelId}/messages`);
			setCachedApiData(`/api/community/channels/${channelId}/messages`, res, false);
			setMessages((prev) => {
				if (prev.length === res.messages.length && prev[prev.length - 1]?.id === res.messages[res.messages.length - 1]?.id && prev.filter((m) => m.isPinned).length === res.messages.filter((m) => m.isPinned).length) return prev;
				return res.messages;
			});
		} catch {}
	}
	(0, import_react.useEffect)(() => {
		if (!activeChannelId) return;
		const cachedMsgs = getCachedApiData(`/api/community/channels/${activeChannelId}/messages`, 12e4);
		if (cachedMsgs) setMessages(cachedMsgs.messages);
		fetchMessages(activeChannelId);
		const supabase = getBrowserSupabase();
		if (supabase) {
			const sub = supabase.channel(`room:${activeChannelId}`).on("postgres_changes", {
				event: "*",
				schema: "public",
				table: "community_messages",
				filter: `channel_id=eq.${activeChannelId}`
			}, () => {
				fetchMessages(activeChannelId);
			}).subscribe();
			return () => {
				supabase.removeChannel(sub);
			};
		}
		const interval = setInterval(() => {
			if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
			fetchMessages(activeChannelId);
		}, 6e3);
		return () => clearInterval(interval);
	}, [activeChannelId]);
	async function handleSend(e) {
		e.preventDefault();
		if (!activeChannelId || !draft.trim() || sending) return;
		setSending(true);
		setError(null);
		try {
			const res = await apiRequest(`/api/community/channels/${activeChannelId}/messages`, {
				method: "POST",
				body: { content: draft.trim() }
			});
			setMessages((prev) => [...prev, res.message]);
			setDraft("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to send message.");
		} finally {
			setSending(false);
		}
	}
	async function handleDeleteMessage(id) {
		try {
			await apiRequest(`/api/admin/community/messages/${id}`, { method: "DELETE" });
			setMessages((prev) => prev.filter((m) => m.id !== id));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to delete message.");
		}
	}
	async function handlePinMessage(id) {
		try {
			const res = await apiRequest(`/api/admin/community/messages/${id}/pin`, { method: "PATCH" });
			setMessages((prev) => prev.map((m) => m.id === id ? res.message : m));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to update pin state.");
		}
	}
	const activeChannel = channels.find((c) => c.id === activeChannelId) ?? null;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500",
		children: "Loading study groups..."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold text-slate-900",
					children: "Learning Community"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600",
					children: "Collaborate in the General Class or join subject-specific JAMB discussion groups."
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-800",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-2 pb-2 text-xs font-semibold text-slate-500",
						children: "Discussion Groups"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0",
						children: channels.map((ch) => {
							const selected = ch.id === activeChannelId;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveChannelId(ch.id),
								className: `min-h-[44px] px-3.5 py-2.5 rounded-xl text-left transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 ${selected ? "bg-slate-900 text-white" : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 lg:border-transparent"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-sm font-semibold flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ch.name }), ch.isGeneral && ch.memberIds && ch.memberIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[11px] font-medium tabular-nums inline-flex items-center gap-1 ${selected ? "text-emerald-300" : "text-slate-500"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }), ch.memberIds.length]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `hidden lg:block text-xs mt-0.5 line-clamp-1 ${selected ? "text-slate-300" : "text-slate-500"}`,
									children: ch.description
								})]
							}, ch.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col min-h-[460px] max-h-[640px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold text-slate-900",
								children: activeChannel?.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: activeChannel?.description
							})] }), activeChannel?.isGeneral && activeChannel.memberIds && activeChannel.memberIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-medium text-slate-500 tabular-nums shrink-0",
								children: [
									activeChannel.memberIds.length,
									" member",
									activeChannel.memberIds.length === 1 ? "" : "s"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5",
							children: messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-12 text-center text-sm text-slate-500",
								children: "No messages in this group yet. Start the discussion below!"
							}) : messages.map((msg) => {
								if (msg.messageType === "system" || msg.userId === "system") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center py-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/80 px-3.5 py-1 text-xs text-slate-600 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.content }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-slate-400 tabular-nums",
											children: new Date(msg.createdAt).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											})
										})]
									})
								}, msg.id);
								if (msg.messageType === "sunday_bible" || msg.userId === "system-sunday-bible") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-xl border border-amber-200 bg-amber-50/75 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-xs font-semibold text-amber-900",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookHeart, { className: "w-4 h-4 text-amber-700 shrink-0" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.authorName || "Sunday Bible Passage" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-amber-700/80 font-normal tabular-nums",
													children: [
														"·",
														" ",
														new Date(msg.createdAt).toLocaleDateString([], {
															month: "short",
															day: "numeric"
														})
													]
												})
											]
										}), user.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleDeleteMessage(msg.id),
											"aria-label": "Delete message",
											className: "p-1.5 rounded-lg text-red-600 hover:bg-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-800 whitespace-pre-wrap leading-relaxed",
										children: msg.content
									})]
								}, msg.id);
								const isMe = msg.userId === user.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `p-3.5 rounded-xl border ${msg.isPinned ? "bg-amber-50/70 border-amber-200" : isMe ? "bg-emerald-50/50 border-emerald-200" : "bg-slate-50 border-slate-200"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-slate-600 flex items-center gap-1.5 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-900",
													children: msg.authorName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.authorRole === "admin" ? "Administrator" : "Student" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums text-slate-500",
													children: new Date(msg.createdAt).toLocaleTimeString([], {
														hour: "2-digit",
														minute: "2-digit"
													})
												}),
												msg.isPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-700 font-medium",
													children: "Pinned"
												})] })
											]
										}), user.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handlePinMessage(msg.id),
												"aria-label": "Pin or unpin message",
												className: "p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-slate-900",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3.5 h-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteMessage(msg.id),
												"aria-label": "Delete message",
												className: "p-1.5 rounded-lg text-red-600 hover:bg-white",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-800 whitespace-pre-wrap leading-relaxed",
										children: msg.content
									})]
								}, msg.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSend,
							className: "p-3 sm:p-4 border-t border-slate-200 flex items-center gap-2.5 bg-slate-50/70 rounded-b-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: draft,
								onChange: (e) => setDraft(e.target.value),
								placeholder: `Message ${activeChannel?.name ?? "group"}...`,
								maxLength: 1e3,
								className: "flex-1 min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: sending || !draft.trim(),
								className: "min-h-[44px] px-4 sm:px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-sm font-semibold flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Send"
								})]
							})]
						})
					]
				})]
			})
		]
	});
}
export { CommunitySection };
