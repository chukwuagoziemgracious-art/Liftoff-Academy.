import { A as getCachedApiData, E as require_jsx_runtime, M as invalidateApiCache, O as apiRequest, U as RotateCcw, X as Download, Y as ExternalLink, _ as toggleBookmarkedLessonId, ct as createLucideIcon, d as queueOfflineAction, dt as __toESM, et as CircleCheck, i as getBookmarkedLessonIds, k as cachedApiRequest, l as getOfflineBundle, r as downloadOfflineBundle, rt as BookOpen, st as ArrowRight, ut as require_react } from "./index-Df1FCJhi.js";
import { t as ArrowLeft } from "./arrow-left-DutC3XZU.js";
import { t as Bookmark } from "./bookmark-AmqukzGv.js";
import { t as Circle } from "./circle-D8KekfxJ.js";
import { t as FileText } from "./file-text-BEKSJLrc.js";
import { t as Layers } from "./layers-yLX_Uqi6.js";
import { t as Play } from "./play-DXPSr0G-.js";
import { t as Search } from "./search-C-_8RzgR.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
// src/assets/images/bio_cell_structure_1797072186711.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var bio_cell_structure_1797072186711_default = "/assets/bio_cell_structure_1797072186711-DJV3hSk-.jpg";
// src/assets/images/bio_ecology_foodweb_1797072188521.jpg
var bio_ecology_foodweb_1797072188521_default = "/assets/bio_ecology_foodweb_1797072188521-Bj_gR63O.jpg";
// src/assets/images/bio_genetics_dna_1797072187079.jpg
var bio_genetics_dna_1797072187079_default = "/assets/bio_genetics_dna_1797072187079-BBWgVbdd.jpg";
// src/assets/images/bio_human_nephron_heart_1797072187796.jpg
var bio_human_nephron_heart_1797072187796_default = "/assets/bio_human_nephron_heart_1797072187796-FnfRYekc.jpg";
// src/assets/images/bio_photosynthesis_cycle_1797072187708.jpg
var bio_photosynthesis_cycle_1797072187708_default = "/assets/bio_photosynthesis_cycle_1797072187708-bYSLP6KZ.jpg";
// src/components/LessonsSection.tsx
var import_jsx_runtime = require_jsx_runtime();
var QUESTIONS_PER_PAGE = 5;
function getBiologyDiagram(lesson) {
	const haystack = `${lesson.title} ${lesson.topic} ${lesson.summary}`.toLowerCase();
	if (/photosynth|nutrition|respir|calvin|chloroplast|glycolysis|krebs/.test(haystack)) return {
		src: bio_photosynthesis_cycle_1797072187708_default,
		title: "Figure: Chloroplast Structure, Light Stage & Calvin Cycle Pathways",
		alt: "Labeled textbook diagram showing chloroplast thylakoid grana light reactions and stroma Calvin cycle",
		caption: "Photosynthetic energy conversion inside the chloroplast: photolysis of water in thylakoid grana generates ATP and NADPH to drive carbon(IV) oxide fixation in the stroma."
	};
	if (/heredit|genetic|dna|chromosom|mendel|variation|evolution|biotech|reproduct/.test(haystack)) return {
		src: bio_genetics_dna_1797072187079_default,
		title: "Figure: Chromosome Structure, DNA Double Helix & Mendelian Monohybrid Cross",
		alt: "Labeled biology diagram of chromosomes, DNA double helix base pairing, and Punnett square Tt x Tt cross",
		caption: "Chromosomal organization of hereditary units (DNA -> gene loci -> chromatids) alongside a monohybrid cross (Tt × Tt) yielding a 1 TT : 2 Tt : 1 tt genotypic ratio."
	};
	if (/excret|nephron|kidney|homeostas|transport|heart|circul|nerv|co-ordinat|coordinat|form and function/.test(haystack)) return {
		src: bio_human_nephron_heart_1797072187796_default,
		title: "Figure: Mammalian Nephron Structure, Ultrafiltration & Osmoregulation",
		alt: "Labeled diagram of human kidney nephron showing Bowman capsule, glomerulus, proximal tubule, loop of Henle, and collecting duct",
		caption: "Functional anatomy of the kidney nephron: high-pressure ultrafiltration in the glomerulus/Bowman’s capsule followed by selective reabsorption of glucose, ions, and ADH-regulated water along the tubules."
	};
	if (/ecolog|biome|habitat|soil|symbio|population|environment|adaptive|colouration|adaptation/.test(haystack)) return {
		src: bio_ecology_foodweb_1797072188521_default,
		title: "Figure: Trophic Energy Pyramid, Nutrient Cycling & Soil Profile",
		alt: "Labeled ecology diagram displaying trophic pyramid of energy, nutrient decomposers, and soil horizons",
		caption: "Ecosystem energy transfer (~10% efficiency across trophic levels from producers to top consumers), mineral recycling by decomposers, and stratified soil horizons (A, B, and C)."
	};
	return {
		src: bio_cell_structure_1797072186711_default,
		title: "Figure: Ultrastructure of Plant & Animal Eukaryotic Cells",
		alt: "Labeled comparative diagram of plant and animal cells showing nucleus, mitochondria, chloroplast, vacuole, cell wall, and ribosomes",
		caption: "Comparative cellular organization highlighting shared organelles (nucleus, mitochondria, endoplasmic reticulum, Golgi apparatus, ribosomes) and plant-specific features (cellulose cell wall, chloroplasts, large central vacuole)."
	};
}
function renderInlineFormatting(str, strongClass = "font-bold text-slate-900") {
	return str.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
		if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: strongClass,
			children: part.slice(2, -2)
		}, i);
		return part.replace(/\*\*/g, "");
	});
}
function renderMarkdownContent(content, lesson, isBiology, textScale) {
	const lines = content.split("\n");
	const elements = [];
	const bioFigure = isBiology ? getBiologyDiagram(lesson) : null;
	const bodySizeClass = textScale === "large" ? "text-base sm:text-[17px] leading-8" : textScale === "compact" ? "text-sm leading-6" : "text-[15px] sm:text-base leading-7";
	let paragraphBuffer = [];
	let bulletBuffer = [];
	let orderedBuffer = [];
	let inWorkedExample = false;
	let workedExampleBuffer = [];
	let exampleCounter = 0;
	function pushElement(node) {
		if (inWorkedExample) workedExampleBuffer.push(node);
		else elements.push(node);
	}
	function flushWorkedExample() {
		if (!inWorkedExample) return;
		if (workedExampleBuffer.length > 0) {
			exampleCounter += 1;
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "my-5 border-l-4 border-emerald-600 bg-emerald-50/35 pl-4 pr-3 py-3 rounded-r-xl space-y-2",
				children: workedExampleBuffer
			}, `wx-${exampleCounter}-${elements.length}`));
		}
		workedExampleBuffer = [];
		inWorkedExample = false;
	}
	function flushParagraph() {
		if (paragraphBuffer.length === 0) return;
		const text = paragraphBuffer.join(" ");
		paragraphBuffer = [];
		pushElement(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-slate-700 ${bodySizeClass}`,
			children: renderInlineFormatting(text)
		}, `p-${elements.length}-${workedExampleBuffer.length}`));
	}
	function flushLists() {
		if (bulletBuffer.length > 0) {
			const items = [...bulletBuffer];
			bulletBuffer = [];
			pushElement(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: `my-2.5 ml-5 list-disc space-y-2 text-slate-700 ${bodySizeClass}`,
				children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "pl-1",
					children: renderInlineFormatting(item)
				}, idx))
			}, `ul-${elements.length}-${workedExampleBuffer.length}`));
		}
		if (orderedBuffer.length > 0) {
			const items = [...orderedBuffer];
			orderedBuffer = [];
			pushElement(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: `my-2.5 ml-5 list-decimal space-y-2 text-slate-700 ${bodySizeClass}`,
				children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "pl-1",
					children: renderInlineFormatting(item)
				}, idx))
			}, `ol-${elements.length}-${workedExampleBuffer.length}`));
		}
	}
	function flushAll() {
		flushParagraph();
		flushLists();
	}
	for (let i = 0; i < lines.length; i++) {
		const trimmed = lines[i].trim();
		if (!trimmed) {
			flushAll();
			continue;
		}
		if (trimmed.startsWith("# ")) {
			flushAll();
			flushWorkedExample();
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl sm:text-2xl font-bold text-slate-900 pt-2 pb-2.5 border-b border-slate-200 tracking-tight",
				children: renderInlineFormatting(trimmed.slice(2))
			}, `h1-${i}`));
			continue;
		}
		if (trimmed.startsWith("## ")) {
			flushAll();
			flushWorkedExample();
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg sm:text-xl font-bold text-emerald-950 pt-4 pb-1",
				children: renderInlineFormatting(trimmed.slice(3))
			}, `h2-${i}`));
			continue;
		}
		if (trimmed.startsWith("### ")) {
			flushAll();
			elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-display text-base sm:text-lg font-bold text-slate-900 pt-3",
				children: renderInlineFormatting(trimmed.slice(4))
			}, `h3-${i}`));
			continue;
		}
		if (/^\*\*Worked (Example|Calculation|Analytical Example)[^*]*\*\*:?$/i.test(trimmed)) {
			flushAll();
			flushWorkedExample();
			inWorkedExample = true;
			const cleanHeading = trimmed.replace(/^\*\*|\*\*:?$/g, "");
			workedExampleBuffer.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-sm sm:text-base font-bold text-emerald-900 border-b border-emerald-200/70 pb-1.5",
				children: cleanHeading
			}, `wh-${i}`));
			continue;
		}
		if (trimmed.startsWith("**") && trimmed.endsWith("**") && trimmed.indexOf("**", 2) === trimmed.length - 2 && trimmed.length < 140) {
			const inner = trimmed.slice(2, -2).trim();
			if (/^(Problem|Options|Step-by-Step Solution|Solution|Final Answer|Correct Answer|Answer):?$/i.test(inner)) {
				flushAll();
				pushElement(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-bold text-slate-900 text-sm sm:text-base pt-1",
					children: inner
				}, `lbl-${i}`));
			} else {
				flushAll();
				flushWorkedExample();
				elements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base sm:text-lg font-bold text-slate-900 pt-5 pb-1 border-b border-slate-100",
					children: inner
				}, `bh-${i}`));
			}
			continue;
		}
		const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
		if (orderedMatch) {
			flushParagraph();
			if (bulletBuffer.length > 0) flushLists();
			orderedBuffer.push(orderedMatch[1]);
			continue;
		}
		if (trimmed.startsWith("• ") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
			flushParagraph();
			if (orderedBuffer.length > 0) flushLists();
			bulletBuffer.push(trimmed.slice(2));
			continue;
		}
		flushLists();
		paragraphBuffer.push(trimmed);
	}
	flushAll();
	flushWorkedExample();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [bioFigure && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "my-4 rounded-xl border border-emerald-200 bg-white overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-emerald-50/70 px-4 py-2.5 border-b border-emerald-100 flex items-center gap-2 text-emerald-950 font-bold text-xs sm:text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bioFigure.title })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3 sm:p-4 bg-white flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: bioFigure.src,
						alt: bioFigure.alt,
						className: "w-full max-w-2xl rounded-lg object-contain max-h-[380px] border border-slate-100",
						loading: "lazy"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "px-4 py-3 bg-slate-50 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed",
					children: bioFigure.caption
				})
			]
		}), elements]
	});
}
function LessonsSection({ initialSubjectId, initialLessonId, onPracticeTopic, onQueuedOfflineAction }) {
	const [subjects, setSubjects] = (0, import_react.useState)([]);
	const [lessons, setLessons] = (0, import_react.useState)([]);
	const [syllabusTopics, setSyllabusTopics] = (0, import_react.useState)([]);
	const [topicMastery, setTopicMastery] = (0, import_react.useState)({});
	const [selectedSubjectId, setSelectedSubjectId] = (0, import_react.useState)(initialSubjectId ?? null);
	const [selectedLessonId, setSelectedLessonId] = (0, import_react.useState)(initialLessonId ?? null);
	const [viewMode, setViewMode] = (0, import_react.useState)("lessons");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [loadingLessonId, setLoadingLessonId] = (0, import_react.useState)(null);
	const [togglingId, setTogglingId] = (0, import_react.useState)(null);
	const [offlineNotice, setOfflineNotice] = (0, import_react.useState)("");
	const [savingOffline, setSavingOffline] = (0, import_react.useState)(false);
	const [bookmarkedIds, setBookmarkedIds] = (0, import_react.useState)([]);
	const [checkSelections, setCheckSelections] = (0, import_react.useState)({});
	const [revealedAnswerIds, setRevealedAnswerIds] = (0, import_react.useState)({});
	const [showAltExplanationIds, setShowAltExplanationIds] = (0, import_react.useState)({});
	const [checkPage, setCheckPage] = (0, import_react.useState)(0);
	const [showAllChecks, setShowAllChecks] = (0, import_react.useState)(false);
	const [textScale, setTextScale] = (0, import_react.useState)("standard");
	const [readingTheme, setReadingTheme] = (0, import_react.useState)("paper");
	const readerTopRef = (0, import_react.useRef)(null);
	const autoCompletedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (initialSubjectId) setSelectedSubjectId(initialSubjectId);
		if (initialLessonId) {
			setSelectedLessonId(initialLessonId);
			setViewMode("lessons");
			setCheckPage(0);
		}
	}, [initialSubjectId, initialLessonId]);
	(0, import_react.useEffect)(() => {
		let active = true;
		getBookmarkedLessonIds().then((ids) => {
			if (active) setBookmarkedIds(ids);
		});
		const cachedMem = getCachedApiData("/api/subjects?summary=1", 9e5);
		if (cachedMem) {
			setSubjects(cachedMem.subjects);
			setLessons((prev) => {
				const fullById = new Map(prev.filter((l) => l.content).map((l) => [l.id, l]));
				return cachedMem.lessons.map((l) => {
					const existingFull = fullById.get(l.id);
					return existingFull ? {
						...existingFull,
						completed: l.completed
					} : l;
				});
			});
			setSyllabusTopics(cachedMem.syllabusTopics ?? []);
			setTopicMastery(cachedMem.topicMastery ?? {});
			if (!selectedSubjectId && cachedMem.subjects.length > 0) setSelectedSubjectId(cachedMem.subjects[0].id);
			setLoading(false);
		} else setLoading(true);
		cachedApiRequest("/api/subjects?summary=1", {
			ttlMs: 3e4,
			forceRefresh: Boolean(cachedMem)
		}).then((res) => {
			if (!active) return;
			setSubjects(res.subjects);
			setLessons((prev) => {
				const fullById = new Map(prev.filter((l) => l.content).map((l) => [l.id, l]));
				return res.lessons.map((l) => {
					const existingFull = fullById.get(l.id);
					return existingFull ? {
						...existingFull,
						completed: l.completed
					} : l;
				});
			});
			setSyllabusTopics(res.syllabusTopics ?? []);
			setTopicMastery(res.topicMastery ?? {});
			if (!selectedSubjectId && res.subjects.length > 0) setSelectedSubjectId(res.subjects[0].id);
		}).catch(async () => {
			if (cachedMem) return;
			const cached = await getOfflineBundle();
			if (active && cached && cached.lessons.length > 0) {
				setSubjects(cached.subjects.map((s) => ({
					...s,
					sortOrder: 0
				})));
				setLessons(cached.lessons);
				setSyllabusTopics(cached.syllabusTopics ?? []);
				setTopicMastery(cached.topicMastery ?? {});
				if (!selectedSubjectId && cached.subjects.length > 0) setSelectedSubjectId(cached.subjects[0].id);
				setOfflineNotice("Viewing downloaded offline lessons & syllabus topics.");
			}
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, []);
	const currentSubject = (0, import_react.useMemo)(() => subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0] ?? null, [subjects, selectedSubjectId]);
	const allSubjectLessons = (0, import_react.useMemo)(() => lessons.filter((l) => l.subjectId === currentSubject?.id), [lessons, currentSubject]);
	const subjectLessons = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return allSubjectLessons.filter((l) => q ? l.title.toLowerCase().includes(q) || l.topic.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q) : true);
	}, [allSubjectLessons, searchQuery]);
	const subjectTopics = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return syllabusTopics.filter((t) => t.subjectId === currentSubject?.id).filter((t) => q ? t.title.toLowerCase().includes(q) || t.section.toLowerCase().includes(q) || t.subtopics.some((s) => s.toLowerCase().includes(q)) : true);
	}, [
		syllabusTopics,
		currentSubject,
		searchQuery
	]);
	const lessonByTopicId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const l of lessons) if (l.syllabusTopicId && !map.has(l.syllabusTopicId)) map.set(l.syllabusTopicId, l);
		return map;
	}, [lessons]);
	const activeLesson = (0, import_react.useMemo)(() => lessons.find((l) => l.id === selectedLessonId) ?? null, [lessons, selectedLessonId]);
	const activeLessonIndex = (0, import_react.useMemo)(() => activeLesson ? allSubjectLessons.findIndex((l) => l.id === activeLesson.id) : -1, [activeLesson, allSubjectLessons]);
	const prevLesson = activeLessonIndex > 0 ? allSubjectLessons[activeLessonIndex - 1] : null;
	const nextLesson = activeLessonIndex >= 0 && activeLessonIndex + 1 < allSubjectLessons.length ? allSubjectLessons[activeLessonIndex + 1] : null;
	(0, import_react.useEffect)(() => {
		if (!selectedLessonId) return;
		const current = lessons.find((l) => l.id === selectedLessonId);
		if (!current || current.content && current.content.trim().length > 0) {
			if (nextLesson && (!nextLesson.content || nextLesson.content.trim().length === 0)) cachedApiRequest(`/api/lessons/${nextLesson.id}`, { ttlMs: 6e5 }).catch(() => void 0);
			return;
		}
		let active = true;
		setLoadingLessonId(selectedLessonId);
		(async () => {
			try {
				const res = await cachedApiRequest(`/api/lessons/${selectedLessonId}`, { ttlMs: 6e5 });
				if (!active || !res.lesson) return;
				setLessons((prev) => prev.map((l) => l.id === selectedLessonId ? {
					...l,
					...res.lesson
				} : l));
			} catch {
				const found = (await getOfflineBundle())?.lessons.find((l) => l.id === selectedLessonId);
				if (active && found) {
					setLessons((prev) => prev.map((l) => l.id === selectedLessonId ? {
						...l,
						...found
					} : l));
					setOfflineNotice("Viewing downloaded offline chapter.");
				}
			} finally {
				if (active) setLoadingLessonId(null);
			}
		})();
		return () => {
			active = false;
		};
	}, [
		selectedLessonId,
		lessons.length,
		nextLesson?.id
	]);
	const lessonChecks = activeLesson?.conceptChecks ?? [];
	const totalChecks = lessonChecks.length;
	const passThreshold = totalChecks >= 20 ? 15 : Math.max(1, Math.ceil(totalChecks * .75));
	const checkStats = (0, import_react.useMemo)(() => {
		let answered = 0;
		let correct = 0;
		for (const chk of lessonChecks) {
			const sel = checkSelections[chk.id];
			if (sel !== void 0) {
				answered += 1;
				if (sel === chk.correctIndex && !revealedAnswerIds[chk.id]) correct += 1;
			}
		}
		return {
			answered,
			correct,
			passed: totalChecks > 0 && correct >= passThreshold
		};
	}, [
		lessonChecks,
		checkSelections,
		revealedAnswerIds,
		totalChecks,
		passThreshold
	]);
	async function setLessonCompletion(lessonId, desiredCompleted) {
		setTogglingId(lessonId);
		const existing = lessons.find((l) => l.id === lessonId);
		const targetCompleted = desiredCompleted ?? !existing?.completed;
		try {
			const res = await apiRequest(`/api/lessons/${lessonId}/complete`, {
				method: "POST",
				body: desiredCompleted !== void 0 ? { completed: desiredCompleted } : void 0
			});
			setLessons((prev) => prev.map((l) => l.id === lessonId ? {
				...l,
				completed: res.completed
			} : l));
			if (Boolean(existing?.completed) !== res.completed) setSubjects((prev) => prev.map((s) => {
				if (s.id !== (existing?.subjectId ?? currentSubject?.id)) return s;
				const delta = res.completed ? 1 : -1;
				return {
					...s,
					completedCount: Math.max(0, (s.completedCount ?? 0) + delta)
				};
			}));
			invalidateApiCache("/api/subjects");
			invalidateApiCache("/api/student/dashboard");
		} catch {
			await queueOfflineAction({
				type: "lesson_complete",
				lessonId,
				completed: targetCompleted
			});
			setLessons((prev) => prev.map((l) => l.id === lessonId ? {
				...l,
				completed: targetCompleted
			} : l));
			setOfflineNotice("Saved completion offline — will sync automatically when online.");
			await onQueuedOfflineAction?.();
		} finally {
			setTogglingId(null);
		}
	}
	(0, import_react.useEffect)(() => {
		if (!activeLesson) return;
		if (checkStats.passed && !activeLesson.completed && !autoCompletedRef.current.has(activeLesson.id)) {
			autoCompletedRef.current.add(activeLesson.id);
			setLessonCompletion(activeLesson.id, true);
		}
	}, [activeLesson, checkStats.passed]);
	function openLesson(lessonId) {
		setSelectedLessonId(lessonId);
		setCheckPage(0);
		setShowAllChecks(false);
		setTimeout(() => {
			readerTopRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 30);
	}
	function handleRetryMissedChecks() {
		if (!activeLesson) return;
		const missedIds = [];
		const firstMissedIndices = [];
		lessonChecks.forEach((chk, idx) => {
			if (!(checkSelections[chk.id] === chk.correctIndex && !revealedAnswerIds[chk.id])) {
				missedIds.push(chk.id);
				firstMissedIndices.push(idx);
			}
		});
		if (missedIds.length === 0) return;
		setCheckSelections((prev) => {
			const next = { ...prev };
			for (const id of missedIds) delete next[id];
			return next;
		});
		setRevealedAnswerIds((prev) => {
			const next = { ...prev };
			for (const id of missedIds) delete next[id];
			return next;
		});
		if (!showAllChecks && firstMissedIndices.length > 0) setCheckPage(Math.floor(firstMissedIndices[0] / QUESTIONS_PER_PAGE));
	}
	async function handleSaveSubjectOffline() {
		if (!currentSubject) return;
		setSavingOffline(true);
		try {
			await downloadOfflineBundle(subjects.map((s) => s.id));
			setOfflineNotice(`Downloaded ${lessons.length} lessons across your subjects for offline access.`);
		} catch {
			setOfflineNotice("Unable to save offline bundle while disconnected.");
		} finally {
			setSavingOffline(false);
		}
	}
	async function handleToggleBookmark(lessonId) {
		const next = await toggleBookmarkedLessonId(lessonId);
		setBookmarkedIds(next);
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500",
		children: "Loading study library..."
	});
	const activeTopicMastery = activeLesson?.syllabusTopicId && topicMastery[activeLesson.syllabusTopicId] ? topicMastery[activeLesson.syllabusTopicId] : null;
	const totalCheckPages = Math.max(1, Math.ceil(totalChecks / QUESTIONS_PER_PAGE));
	const clampedPage = Math.min(checkPage, totalCheckPages - 1);
	const visibleChecks = showAllChecks ? lessonChecks.map((check, idx) => ({
		check,
		idx
	})) : lessonChecks.slice(clampedPage * QUESTIONS_PER_PAGE, (clampedPage + 1) * QUESTIONS_PER_PAGE).map((check, localIdx) => ({
		check,
		idx: clampedPage * QUESTIONS_PER_PAGE + localIdx
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		ref: readerTopRef,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold text-slate-900",
						children: "Lessons & IBASS Curriculum Library"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-600",
						children: "Structured SS3 textbook chapters, worked calculation examples, and 20-question mastery checks across all syllabus topics."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: savingOffline,
					onClick: handleSaveSubjectOffline,
					className: "inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), savingOffline ? "Saving Offline..." : "Save Lessons Offline"]
				})]
			}),
			offlineNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900",
				children: offlineNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 overflow-x-auto pb-1",
				children: subjects.map((subj) => {
					const isActive = currentSubject?.id === subj.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setSelectedSubjectId(subj.id);
							setSelectedLessonId(null);
						},
						className: `min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${isActive ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`,
						children: subj.name
					}, subj.id);
				})
			}),
			activeLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedLessonId(null),
							className: "min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Back to ", currentSubject?.name] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs",
									children: [
										"compact",
										"standard",
										"large"
									].map((sz) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTextScale(sz),
										className: `px-2.5 py-1 rounded-lg font-semibold ${textScale === sz ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`,
										children: sz === "compact" ? "A-" : sz === "standard" ? "A" : "A+"
									}, sz))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReadingTheme((t) => t === "paper" ? "warm" : "paper"),
									className: "min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50",
									children: readingTheme === "paper" ? "Warm Paper" : "Crisp White"
								}),
								activeLesson.syllabusTopicId && onPracticeTopic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPracticeTopic(activeLesson.subjectId, activeLesson.syllabusTopicId, activeLesson.syllabusTopicTitle ?? activeLesson.title),
									className: "min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice Topic Drill" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleToggleBookmark(activeLesson.id),
									className: "min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${bookmarkedIds.includes(activeLesson.id) ? "fill-amber-500 text-amber-500" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bookmarkedIds.includes(activeLesson.id) ? "Saved" : "Bookmark" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: togglingId === activeLesson.id,
									onClick: () => setLessonCompletion(activeLesson.id),
									className: `min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors ${activeLesson.completed ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-slate-100 text-slate-900 hover:bg-slate-200"}`,
									children: activeLesson.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lesson Learned" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mark Learned" })] })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "space-y-2 border-b border-slate-100 pb-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Chapter ",
									activeLessonIndex >= 0 ? activeLessonIndex + 1 : 1,
									" of",
									" ",
									allSubjectLessons.length,
									" · ",
									currentSubject?.name,
									" · ",
									activeLesson.topic,
									" ·",
									" ",
									activeLesson.durationMinutes,
									" min"
								] }), activeTopicMastery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded bg-slate-100 px-2 py-0.5 text-slate-700 font-semibold",
									children: [
										"CBT Mastery: ",
										activeTopicMastery.accuracy,
										"% (",
										activeTopicMastery.correct,
										"/",
										activeTopicMastery.attempts,
										")"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl sm:text-3xl font-bold text-slate-900",
								children: activeLesson.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm sm:text-base text-slate-600 leading-relaxed",
								children: renderInlineFormatting(activeLesson.summary)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `max-w-3xl mx-auto rounded-2xl border p-5 sm:p-8 ${readingTheme === "warm" ? "bg-[#fcfaf2] border-amber-200/70" : "bg-slate-50/70 border-slate-200"}`,
						children: loadingLessonId === activeLesson.id && !activeLesson.content ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 animate-pulse py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-2/3 bg-slate-200 rounded" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full bg-slate-200 rounded" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-5/6 bg-slate-200 rounded" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 w-full bg-slate-100 rounded-xl" })
							]
						}) : renderMarkdownContent(activeLesson.content || activeLesson.summary, activeLesson, currentSubject?.id === "subj-biology", textScale)
					}),
					totalChecks > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "max-w-3xl mx-auto space-y-5 rounded-2xl border border-emerald-200 bg-emerald-50/35 p-4 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/70 pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5 text-emerald-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-display text-base font-bold text-slate-900",
										children: [
											"Lesson Mastery Test (",
											totalChecks,
											" Questions · ",
											passThreshold,
											"/",
											totalChecks,
											" to Pass)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-600 mt-0.5",
										children: [
											"Score at least ",
											passThreshold,
											" out of ",
											totalChecks,
											" (75%) to confirm you learned this lesson and continue to the next chapter."
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `rounded-lg px-3 py-1.5 text-xs font-bold tabular-nums border ${checkStats.passed ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-900 border-slate-200"}`,
										children: [
											"Score: ",
											checkStats.correct,
											" / ",
											totalChecks,
											" · Answered ",
											checkStats.answered,
											"/",
											totalChecks
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAllChecks((v) => !v),
										className: "min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50",
										children: showAllChecks ? "Paged (5 / view)" : `Show All ${totalChecks}`
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2.5 w-full rounded-full bg-white border border-emerald-100 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full transition-all duration-300 ${checkStats.passed ? "bg-emerald-600" : "bg-emerald-500"}`,
										style: { width: `${Math.min(100, Math.round(checkStats.correct / totalChecks * 100))}%` }
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] font-medium text-slate-600 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checkStats.passed ? `Mastery threshold reached (${checkStats.correct}/${totalChecks})` : `${Math.max(0, passThreshold - checkStats.correct)} more correct answer${passThreshold - checkStats.correct === 1 ? "" : "s"} needed to pass (${passThreshold}/${totalChecks} required)` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Target: ",
										passThreshold,
										"/",
										totalChecks
									] })]
								})]
							}),
							!showAllChecks && totalCheckPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: Array.from({ length: totalCheckPages }).map((_, pIdx) => {
										const startNum = pIdx * QUESTIONS_PER_PAGE + 1;
										const endNum = Math.min(totalChecks, (pIdx + 1) * QUESTIONS_PER_PAGE);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setCheckPage(pIdx),
											className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border transition ${clampedPage === pIdx ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`,
											children: [
												"Q",
												startNum,
												"–",
												endNum
											]
										}, pIdx);
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: visibleChecks.map(({ check, idx }) => {
									const chosen = checkSelections[check.id];
									const answered = chosen !== void 0;
									const isCorrectChoice = answered && chosen === check.correctIndex;
									const answerRevealed = isCorrectChoice || Boolean(revealedAnswerIds[check.id]);
									const showAlt = Boolean(showAltExplanationIds[check.id]);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm font-bold text-slate-900 leading-relaxed",
												children: [
													idx + 1,
													". ",
													renderInlineFormatting(check.questionText)
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid gap-2 sm:grid-cols-2",
												children: check.options.map((opt, optIdx) => {
													const isChosen = chosen === optIdx;
													const isCorrect = optIdx === check.correctIndex;
													let style = "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100";
													if (answered) {
														if (isCorrect && answerRevealed) style = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
														else if (isChosen && !isCorrect) style = "border-rose-400 bg-rose-50 text-rose-950 font-semibold";
														else if (answerRevealed) style = "border-slate-200 bg-white text-slate-400";
													}
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: answerRevealed,
														onClick: () => setCheckSelections((prev) => ({
															...prev,
															[check.id]: optIdx
														})),
														className: `min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition ${style}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold mr-1.5",
															children: [String.fromCharCode(65 + optIdx), "."]
														}), renderInlineFormatting(opt)]
													}, optIdx);
												})
											}),
											answered && !isCorrectChoice && !answerRevealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg border border-amber-200 bg-amber-50/70 p-3 space-y-2 text-xs text-slate-800",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-semibold text-amber-900",
														children: "Not quite right — use the step hint below and retry before checking the answer key."
													}),
													showAlt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded bg-white border border-amber-200 p-2.5 text-slate-700 leading-relaxed",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hint:" }),
															" ",
															renderInlineFormatting(check.reexplanation || check.explanation)
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															!showAlt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setShowAltExplanationIds((prev) => ({
																	...prev,
																	[check.id]: true
																})),
																className: "min-h-[34px] px-3 py-1 rounded-lg border border-amber-300 bg-white text-amber-900 font-semibold hover:bg-amber-100",
																children: "Show Step Hint"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	setCheckSelections((prev) => {
																		const next = { ...prev };
																		delete next[check.id];
																		return next;
																	});
																},
																className: "min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 text-white font-semibold inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), "Retry Question"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setRevealedAnswerIds((prev) => ({
																	...prev,
																	[check.id]: true
																})),
																className: "min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold",
																children: "Reveal Solution"
															})
														]
													})
												]
											}),
											answerRevealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: isCorrectChoice ? "text-emerald-700" : "text-rose-700",
													children: isCorrectChoice ? "Correct: " : "Worked Explanation: "
												}), renderInlineFormatting(check.explanation)]
											})
										]
									}, check.id);
								})
							}),
							!showAllChecks && totalCheckPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: clampedPage === 0,
										onClick: () => setCheckPage((p) => Math.max(0, p - 1)),
										className: "min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous 5" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-medium text-slate-600 tabular-nums",
										children: [
											"Set ",
											clampedPage + 1,
											" of ",
											totalCheckPages
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: clampedPage >= totalCheckPages - 1,
										onClick: () => setCheckPage((p) => Math.min(totalCheckPages - 1, p + 1)),
										className: "min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-40 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next 5 Questions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
									})
								]
							}),
							checkStats.passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-300 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-emerald-700 font-bold text-sm sm:text-base",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Lesson Mastered! (",
											checkStats.correct,
											"/",
											totalChecks,
											" Correct)"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs sm:text-sm text-slate-600",
										children: [
											"You achieved the ",
											passThreshold,
											"/",
											totalChecks,
											" mastery requirement. This chapter has been marked learned."
										]
									})]
								}), nextLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openLesson(nextLesson.id),
									className: "min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continue to Next Lesson" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedLessonId(null),
									className: "min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Back to ",
										currentSubject?.name,
										" Topics"
									] })
								})]
							}) : checkStats.answered >= totalChecks ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-amber-300 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold text-sm sm:text-base text-amber-900",
										children: [
											"Score: ",
											checkStats.correct,
											"/",
											totalChecks,
											" — Minimum ",
											passThreshold,
											"/",
											totalChecks,
											" Needed to Pass"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-slate-600",
										children: "Review the worked solutions above and retry the missed questions to unlock mastery completion."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleRetryMissedChecks,
									className: "min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retry Missed Questions" })]
								})]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
						children: [prevLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openLesson(prevLesson.id),
							className: "min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate max-w-[200px] sm:max-w-[260px]",
								children: ["Prev: ", prevLesson.title]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), nextLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openLesson(nextLesson.id),
							className: `min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 ${checkStats.passed || activeLesson.completed ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "border border-slate-200 bg-white hover:bg-slate-50 text-slate-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate max-w-[200px] sm:max-w-[260px]",
								children: ["Next: ", nextLesson.title]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
						})]
					}),
					activeLesson.materialUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold text-slate-900",
								children: activeLesson.materialTitle || "Attached Study Material"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-slate-500",
								children: "External learning resource"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: activeLesson.materialUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Material" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5",
				children: [currentSubject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-slate-100 pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold text-slate-900",
								children: currentSubject.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-600",
								children: currentSubject.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500",
								children: "Score at least 15/20 on each lesson's concept check to mark it learned and advance cleanly."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewMode("lessons"),
								className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition ${viewMode === "lessons" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"Textbook Chapters (",
									subjectLessons.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setViewMode("syllabus"),
								className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1 ${viewMode === "syllabus" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Syllabus Topics (",
									subjectTopics.length,
									")"
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Filter topics or notes...",
								className: "min-h-[38px] pl-8 pr-3 rounded-xl border border-slate-200 text-xs w-48"
							})]
						})]
					})]
				}), viewMode === "syllabus" ? subjectTopics.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-10 text-center text-sm text-slate-500",
					children: "No syllabus topics match your filter."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: subjectTopics.map((topic, idx) => {
						const linkedLesson = lessonByTopicId.get(topic.id) ?? null;
						const mastery = topicMastery[topic.id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs text-slate-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono",
											children: [
												"Topic ",
												String(idx + 1).padStart(2, "0"),
												" · ",
												topic.section
											]
										}), mastery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `rounded px-2 py-0.5 text-[10px] font-bold tabular-nums ${mastery.accuracy >= 70 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`,
											children: [
												"Mastery: ",
												mastery.accuracy,
												"% (",
												mastery.correct,
												"/",
												mastery.attempts,
												")"
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500",
											children: "Not quizzed yet"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display font-semibold text-base text-slate-900",
										children: topic.title
									}),
									topic.objectives.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 line-clamp-2",
										children: topic.objectives[0]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [onPracticeTopic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onPracticeTopic(topic.subjectId, topic.id, topic.title),
									className: "min-h-[40px] px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice" })]
								}), linkedLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openLesson(linkedLesson.id),
									className: "min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Chapter" })]
								})]
							})]
						}, topic.id);
					})
				}) : subjectLessons.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-10 text-center text-sm text-slate-500",
					children: "No lessons match your filter."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: subjectLessons.map((lesson, idx) => {
						const mastery = lesson.syllabusTopicId ? topicMastery[lesson.syllabusTopicId] : void 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openLesson(lesson.id),
								className: "text-left flex-1 space-y-1 group",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Chapter ",
												String(idx + 1).padStart(2, "0"),
												" · ",
												lesson.topic,
												" ·",
												" ",
												lesson.durationMinutes,
												" min"
											] }),
											(lesson.conceptCheckCount ?? lesson.conceptChecks?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700",
												children: [lesson.conceptCheckCount ?? lesson.conceptChecks?.length, " questions"]
											}),
											mastery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `rounded px-1.5 py-0.5 text-[10px] font-semibold ${mastery.accuracy >= 70 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`,
												children: [
													"Mastery ",
													mastery.accuracy,
													"%"
												]
											}),
											bookmarkedIds.includes(lesson.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5 fill-amber-500 text-amber-500" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display font-semibold text-base text-slate-900 group-hover:text-emerald-700 transition-colors",
										children: lesson.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-600 line-clamp-2",
										children: lesson.summary
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: togglingId === lesson.id,
										onClick: () => setLessonCompletion(lesson.id),
										className: `min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${lesson.completed ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`,
										children: [lesson.completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lesson.completed ? "Learned" : "Mark Done" })]
									}),
									lesson.syllabusTopicId && onPracticeTopic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onPracticeTopic(lesson.subjectId, lesson.syllabusTopicId, lesson.syllabusTopicTitle ?? lesson.title),
										className: "min-h-[42px] px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Drill" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openLesson(lesson.id),
										className: "min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read" })]
									})
								]
							})]
						}, lesson.id);
					})
				})]
			})
		]
	});
}
export { LessonsSection };
