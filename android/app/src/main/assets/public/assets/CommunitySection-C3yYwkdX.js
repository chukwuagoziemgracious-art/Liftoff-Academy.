import { G as __toESM, H as createLucideIcon, S as require_jsx_runtime, T as Trash2, W as require_react, y as apiRequest } from "./index-CRAbiVVo.js";
import { t as Send } from "./send-BewpfPvM.js";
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
	const [channels, setChannels] = (0, import_react.useState)([]);
	const [activeChannelId, setActiveChannelId] = (0, import_react.useState)(null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		apiRequest("/api/community/channels").then((res) => {
			setChannels(res.channels);
			if (res.channels.length > 0) setActiveChannelId(res.channels[0].id);
		}).catch((err) => {
			setError(err instanceof Error ? err.message : "Unable to load community groups.");
		}).finally(() => setLoading(false));
	}, []);
	async function fetchMessages(channelId) {
		try {
			const res = await apiRequest(`/api/community/channels/${channelId}/messages`);
			setMessages(res.messages);
		} catch {}
	}
	(0, import_react.useEffect)(() => {
		if (!activeChannelId) return;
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
			fetchMessages(activeChannelId);
		}, 5e3);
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
					children: "Collaborate in the General Study Hall or join subject-specific JAMB discussion groups."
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
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-sm font-semibold",
									children: ch.name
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
							className: "px-5 py-4 border-b border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold text-slate-900",
								children: activeChannel?.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: activeChannel?.description
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",
							children: messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-12 text-center text-sm text-slate-500",
								children: "No messages in this group yet. Start the discussion below!"
							}) : messages.map((msg) => {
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
