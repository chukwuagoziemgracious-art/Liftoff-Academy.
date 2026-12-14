import { t as CircleAlert } from "./circle-alert-K1-ENSh6.js";
import { t as Bookmark } from "./bookmark-AmqukzGv.js";
import { A as getCachedApiData, D as ApiError, E as require_jsx_runtime, L as Users, O as apiRequest, X as Download, ct as createLucideIcon, d as queueOfflineAction, dt as __toESM, et as CircleCheck, k as cachedApiRequest, l as getOfflineBundle, m as saveLocalNovelProgress, r as downloadOfflineBundle, rt as BookOpen, s as getLocalNovelProgress, ut as require_react } from "./index-Df1FCJhi.js";
import { t as FileText } from "./file-text-BEKSJLrc.js";
import { t as Layers } from "./layers-yLX_Uqi6.js";
import { t as Sparkles } from "./sparkles-DySYbZBg.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Headphones = createLucideIcon("headphones", [["path", {
	d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
	key: "1xhozi"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var StickyNote = createLucideIcon("sticky-note", [["path", {
	d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",
	key: "qazsjp"
}], ["path", {
	d: "M15 3v4a2 2 0 0 0 2 2h4",
	key: "40519r"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var VolumeX = createLucideIcon("volume-x", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "9",
		y2: "15",
		key: "1ewh16"
	}],
	["line", {
		x1: "16",
		x2: "22",
		y1: "9",
		y2: "15",
		key: "5ykzw1"
	}]
]);
// src/components/NovelStudySection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NovelStudySection({ selectedSubjectIds, onLaunchNovelDrill, onQueuedOfflineAction }) {
	const [novel, setNovel] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)({
		lastChapterId: null,
		scrollPercent: 0,
		bookmarkedChapterIds: [],
		notesByChapter: {},
		updatedAt: ""
	});
	const [novelQuestionCount, setNovelQuestionCount] = (0, import_react.useState)(0);
	const [activeTab, setActiveTab] = (0, import_react.useState)("reader");
	const [activeChapterId, setActiveChapterId] = (0, import_react.useState)(null);
	const [fontSize, setFontSize] = (0, import_react.useState)("md");
	const [sepiaMode, setSepiaMode] = (0, import_react.useState)(false);
	const [noteDraft, setNoteDraft] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [savingNote, setSavingNote] = (0, import_react.useState)(false);
	const [statusNotice, setStatusNotice] = (0, import_react.useState)("");
	const [offlineCached, setOfflineCached] = (0, import_react.useState)(false);
	const [speaking, setSpeaking] = (0, import_react.useState)(false);
	const readerRef = (0, import_react.useRef)(null);
	const scrollSaveTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		const applyNovelResponse = (res, localProg) => {
			const localTs = localProg?.updatedAt ? Date.parse(localProg.updatedAt) : 0;
			const serverTs = res.progress.updatedAt ? Date.parse(res.progress.updatedAt) : 0;
			const effectiveProgress = localProg && localTs > serverTs ? localProg : res.progress;
			setNovel(res.novel);
			setProgress(effectiveProgress);
			setNovelQuestionCount(res.novelQuestionCount);
			saveLocalNovelProgress(effectiveProgress);
			if (localProg && localTs > serverTs) apiRequest("/api/novel/progress", {
				method: "POST",
				body: localProg
			}).catch(() => {});
			const initialChId = effectiveProgress.lastChapterId ?? res.novel.chapters[0]?.id ?? null;
			setActiveChapterId((prev) => prev ?? initialChId);
			if (initialChId) setNoteDraft((prev) => prev || (effectiveProgress.notesByChapter[initialChId] ?? ""));
		};
		const load = async () => {
			const syncCached = getCachedApiData("/api/novel", 9e5);
			if (syncCached?.novel) {
				setNovel(syncCached.novel);
				setNovelQuestionCount(syncCached.novelQuestionCount);
				const firstId = syncCached.progress?.lastChapterId ?? syncCached.novel.chapters[0]?.id ?? null;
				if (firstId) setActiveChapterId(firstId);
				setLoading(false);
			} else setLoading(true);
			try {
				const [res, localProg] = await Promise.all([cachedApiRequest("/api/novel", { ttlMs: 3e5 }), getLocalNovelProgress()]);
				if (!active) return;
				applyNovelResponse(res, localProg);
				const cached = await getOfflineBundle();
				if (active && cached?.prescribedNovel) setOfflineCached(true);
			} catch (err) {
				if (syncCached?.novel) {
					setOfflineCached(true);
					return;
				}
				const [cached, localProg] = await Promise.all([getOfflineBundle(), getLocalNovelProgress()]);
				if (active && cached?.prescribedNovel) {
					setNovel(cached.prescribedNovel);
					const effectiveProgress = localProg ?? cached.novelProgress ?? null;
					if (effectiveProgress) setProgress(effectiveProgress);
					const firstId = effectiveProgress?.lastChapterId ?? cached.prescribedNovel.chapters[0]?.id ?? null;
					setActiveChapterId(firstId);
					if (firstId && effectiveProgress) setNoteDraft(effectiveProgress.notesByChapter[firstId] ?? "");
					setOfflineCached(true);
					setStatusNotice("Viewing downloaded offline novel guide — your bookmarks and notes stay saved locally.");
				} else if (active && err instanceof ApiError) setStatusNotice(err.message);
			} finally {
				if (active) setLoading(false);
			}
		};
		load();
		return () => {
			active = false;
			if (scrollSaveTimerRef.current !== null) window.clearTimeout(scrollSaveTimerRef.current);
			if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
		};
	}, []);
	const currentChapter = novel?.chapters.find((c) => c.id === activeChapterId) ?? novel?.chapters[0] ?? null;
	const persistProgress = async (next) => {
		setProgress(next);
		await saveLocalNovelProgress(next);
		try {
			await apiRequest("/api/novel/progress", {
				method: "POST",
				body: next
			});
		} catch {
			await queueOfflineAction({
				type: "novel_progress",
				lastChapterId: next.lastChapterId,
				scrollPercent: next.scrollPercent,
				bookmarkedChapterIds: next.bookmarkedChapterIds,
				notesByChapter: next.notesByChapter
			});
			await onQueuedOfflineAction();
			setStatusNotice("Saved offline — progress and notes will sync when reconnected.");
		}
	};
	const currentChapterIndex = novel?.chapters.findIndex((c) => c.id === currentChapter?.id) ?? -1;
	const prevChapter = currentChapterIndex > 0 && novel ? novel.chapters[currentChapterIndex - 1] : null;
	const nextChapter = currentChapterIndex >= 0 && novel && currentChapterIndex + 1 < novel.chapters.length ? novel.chapters[currentChapterIndex + 1] : null;
	const handleSelectChapter = (chapterId) => {
		if (typeof window !== "undefined" && "speechSynthesis" in window) {
			window.speechSynthesis.cancel();
			setSpeaking(false);
		}
		setActiveChapterId(chapterId);
		setNoteDraft(progress.notesByChapter[chapterId] ?? "");
		if (readerRef.current) readerRef.current.scrollTop = 0;
		persistProgress({
			...progress,
			lastChapterId: chapterId,
			scrollPercent: 0,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const handleToggleBookmark = () => {
		if (!currentChapter) return;
		const nextBookmarks = progress.bookmarkedChapterIds.includes(currentChapter.id) ? progress.bookmarkedChapterIds.filter((id) => id !== currentChapter.id) : [...progress.bookmarkedChapterIds, currentChapter.id];
		persistProgress({
			...progress,
			bookmarkedChapterIds: nextBookmarks,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const handleSaveNote = async () => {
		if (!currentChapter) return;
		setSavingNote(true);
		const next = {
			...progress,
			lastChapterId: currentChapter.id,
			notesByChapter: {
				...progress.notesByChapter,
				[currentChapter.id]: noteDraft
			},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		await persistProgress(next);
		setSavingNote(false);
		setStatusNotice("Chapter study note saved.");
	};
	const handleDownloadOffline = async () => {
		try {
			await downloadOfflineBundle(selectedSubjectIds);
			setOfflineCached(true);
			setStatusNotice("Novel study guide and your subject pack saved for offline reading.");
		} catch (err) {
			setStatusNotice(err instanceof Error ? err.message : "Unable to cache offline pack.");
		}
	};
	const toggleReadAloud = () => {
		if (!currentChapter || typeof window === "undefined" || !("speechSynthesis" in window)) {
			setStatusNotice("Audio read-aloud is not supported in this browser.");
			return;
		}
		if (speaking) {
			window.speechSynthesis.cancel();
			setSpeaking(false);
			return;
		}
		const textToRead = `${currentChapter.title}. ${currentChapter.summary ? `${currentChapter.summary}. ` : ""}${currentChapter.content}`;
		const utter = new SpeechSynthesisUtterance(textToRead.slice(0, 6e3));
		utter.rate = .95;
		utter.onend = () => setSpeaking(false);
		utter.onerror = () => setSpeaking(false);
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(utter);
		setSpeaking(true);
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
		children: [
			"Loading 2027 Prescribed Use of English Novel (",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Wounds to Wings" }),
			")..."
		]
	});
	if (!novel) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800",
		children: statusNotice || "Prescribed novel data is unavailable."
	});
	const fontSizeClass = fontSize === "sm" ? "text-sm leading-relaxed" : fontSize === "lg" ? "text-lg leading-loose" : "text-base leading-relaxed";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 p-5 text-white shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-emerald-300",
							children: [novel.examScope || `${novel.examYear} UTME`, " · Compulsory Use of English Text"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-2xl font-extrabold tracking-tight",
							children: novel.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-emerald-100",
							children: ["by ", novel.author]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-3xl text-xs leading-relaxed text-emerald-100/90",
							children: novel.officialSummary || novel.importNotice
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleDownloadOffline,
							className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-800/70 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700",
							children: [offlineCached ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), offlineCached ? "Saved Offline" : "Save Offline"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onLaunchNovelDrill,
							className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }),
								"Novel CBT Drill (",
								novelQuestionCount > 0 ? `${novelQuestionCount} Qs` : "Practice",
								")"
							]
						})]
					})]
				})
			}),
			!novel.hasAuthorizedFullText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: "Full Novel Text Awaiting Authorized Upload"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "leading-relaxed",
						children: [novel.sourceNotice || novel.importNotice, " LiftOff Academy never fabricates copyrighted chapters. Use the Character Guide, Themes, Settings, and Use of English Mock Prep below, or ask your Administrator to import an authorized copy in the Admin Console → Prescribed Novel tab."]
					})]
				})]
			}),
			statusNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900",
				children: statusNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					{
						id: "reader",
						label: `Chapter Reader (${novel.chapters.length})`,
						icon: BookOpen
					},
					{
						id: "characters",
						label: "Characters",
						icon: Users
					},
					{
						id: "themes",
						label: "Core Themes",
						icon: Layers
					},
					{
						id: "settings",
						label: "Settings & Exam Blueprint",
						icon: MapPin
					}
				].map((tab) => {
					const Icon = tab.icon;
					const active = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab(tab.id),
						className: `inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${active ? "bg-emerald-700 text-white shadow-xs" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), tab.label]
					}, tab.id);
				})
			}),
			activeTab === "reader" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[280px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-xs font-bold uppercase tracking-wider text-slate-500",
						children: [
							"Chapters (",
							novel.chapters.length,
							")"
						]
					}), novel.chapters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs leading-relaxed text-slate-500",
						children: [
							"No chapters imported yet. Once the administrator pastes or uploads an authorized copy of ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Wounds to Wings" }),
							", chapters, summaries, audio read-aloud, and personal notes will appear here."
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-1.5",
						children: novel.chapters.map((ch) => {
							const isActive = currentChapter?.id === ch.id;
							const isBookmarked = progress.bookmarkedChapterIds.includes(ch.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSelectChapter(ch.id),
								className: `flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition ${isActive ? "bg-emerald-50 font-bold text-emerald-900 ring-1 ring-emerald-200" : "text-slate-700 hover:bg-slate-50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "line-clamp-2",
									children: [
										"Ch. ",
										ch.chapterNumber,
										": ",
										ch.title
									]
								}), isBookmarked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5 shrink-0 fill-amber-500 text-amber-500" })]
							}, ch.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: currentChapter ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl border p-5 transition ${sepiaMode ? "border-amber-200 bg-[#fbf5e6] text-stone-900" : "border-slate-200 bg-white text-slate-900"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[11px] font-semibold uppercase text-emerald-700",
									children: [
										"Chapter ",
										currentChapter.chapterNumber,
										currentChapter.estimatedMinutes ? ` · ~${currentChapter.estimatedMinutes} min read` : "",
										" ",
										"·",
										" ",
										currentChapter.verificationStatus === "verified" ? "Admin Verified" : "Needs Review"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg font-extrabold",
									children: currentChapter.title
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setFontSize((f) => f === "sm" ? "md" : f === "md" ? "lg" : "sm"),
											className: "rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-bold text-slate-700",
											title: "Cycle font size",
											children: [
												"Aa (",
												fontSize.toUpperCase(),
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSepiaMode((s) => !s),
											className: "rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-bold text-slate-700",
											children: sepiaMode ? "Light" : "Sepia"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleToggleBookmark,
											className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-bold text-slate-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `h-3.5 w-3.5 ${progress.bookmarkedChapterIds.includes(currentChapter.id) ? "fill-amber-500 text-amber-500" : ""}` }), "Save"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: toggleReadAloud,
											className: "inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800",
											children: [speaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5" }), speaking ? "Stop Audio" : "Listen"]
										})
									]
								})]
							}),
							currentChapter.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
									controls: true,
									preload: "none",
									src: currentChapter.audioUrl,
									className: "w-full"
								})
							}),
							currentChapter.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 rounded-xl border border-emerald-200/70 bg-emerald-50/70 p-3.5 text-xs text-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-emerald-900",
									children: "Chapter Study Summary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 leading-relaxed",
									children: currentChapter.summary
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: readerRef,
								className: `mt-4 max-h-[480px] space-y-4 overflow-y-auto pr-2 whitespace-pre-wrap ${fontSizeClass}`,
								onScroll: (e) => {
									const el = e.currentTarget;
									const maxScroll = el.scrollHeight - el.clientHeight;
									if (maxScroll > 0) {
										const pct = Math.round(el.scrollTop / maxScroll * 100);
										if (Math.abs(pct - progress.scrollPercent) >= 15) {
											const updated = {
												...progress,
												scrollPercent: pct,
												updatedAt: (/* @__PURE__ */ new Date()).toISOString()
											};
											setProgress(updated);
											saveLocalNovelProgress(updated);
											if (scrollSaveTimerRef.current !== null) window.clearTimeout(scrollSaveTimerRef.current);
											scrollSaveTimerRef.current = window.setTimeout(() => {
												persistProgress(updated);
											}, 1200);
										}
									}
								},
								children: currentChapter.content
							}),
							(currentChapter.keyEvents.length > 0 || currentChapter.examFocusNotes) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2",
								children: [currentChapter.keyEvents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-slate-50 p-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-900",
										children: "Key Plot Events"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 list-disc space-y-1 pl-4 text-slate-700",
										children: currentChapter.keyEvents.map((ev, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: ev }, idx))
									})]
								}), currentChapter.examFocusNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-amber-50 p-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-amber-900",
										children: "UTME Exam Focus"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 leading-relaxed text-slate-700",
										children: currentChapter.examFocusNotes
									})]
								})]
							}),
							(prevChapter || nextChapter) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !prevChapter,
									onClick: () => prevChapter && handleSelectChapter(prevChapter.id),
									className: "min-h-[40px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40",
									children: ["← ", prevChapter ? `Ch. ${prevChapter.chapterNumber}` : "Start"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !nextChapter,
									onClick: () => nextChapter && handleSelectChapter(nextChapter.id),
									className: "min-h-[40px] rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-40",
									children: nextChapter ? `Next: Ch. ${nextChapter.chapterNumber} →` : "Final Chapter"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-xs font-bold text-slate-900",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyNote, { className: "h-4 w-4 text-emerald-700" }),
									"My Personal Notes — ",
									currentChapter.title
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingNote,
								onClick: handleSaveNote,
								className: "rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60",
								children: savingNote ? "Saving..." : "Save Note"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: noteDraft,
							onChange: (e) => setNoteDraft(e.target.value),
							placeholder: "Write character motivations, key turning points, or memory cues for this chapter...",
							className: "mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 outline-none focus:border-emerald-500 focus:bg-white"
						})]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 font-bold text-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-emerald-700" }), "Official UTME Reading Text Overview"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs leading-relaxed",
							children: [
								"JAMB assigns ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10 of the 60 Use of English questions" }),
								" in UTME specifically to the prescribed prose text (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: novel.title }),
								" by ",
								novel.author,
								"). Review the Characters, Core Themes, and Exam Blueprint tabs right now, and check back once authorized chapter copies are imported."
							]
						})]
					})
				})]
			}),
			activeTab === "characters" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: novel.characters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500",
					children: "Character profiles populate automatically as authorized chapters are imported or edited in Admin Console → Prescribed Novel."
				}) : novel.characters.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-slate-900",
							children: c.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800",
							children: c.role
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs leading-relaxed text-slate-600",
						children: c.traits
					})]
				}, c.id || idx))
			}),
			activeTab === "themes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: novel.coreThemes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500",
					children: "Core themes populate when authorized chapter guides or metadata are imported by the administrator."
				}) : novel.coreThemes.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold text-emerald-900",
						children: t.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs leading-relaxed text-slate-600",
						children: t.explanation || t.description
					})]
				}, idx))
			}),
			activeTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold text-slate-900",
						children: "UTME Use of English Question Split"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1.5 text-xs leading-relaxed text-slate-600",
						children: [
							"In LiftOff Academy Weekly Mock Exams, Use of English (60 questions) automatically reserves",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10 questions" }),
							" for ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Wounds to Wings" }),
							" once approved novel questions are present in the bank, alongside Comprehension/Cloze, Lexis & Structure, and Oral Forms."
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: novel.settingsList.map((s, idx) => {
						const title = typeof s === "string" ? s : s.place;
						const detail = typeof s === "string" ? "" : s.significance;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-slate-900",
								children: title
							}), detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-slate-600",
								children: detail
							})]
						}, idx);
					})
				})]
			})
		]
	});
}
export { NovelStudySection };
