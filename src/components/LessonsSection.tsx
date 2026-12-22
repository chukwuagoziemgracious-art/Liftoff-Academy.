import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  Search,
  Video,
  WifiOff,
} from 'lucide-react';
import bioCellImg from '../assets/images/bio_cell_structure_1797072186711.jpg';
import bioEcologyImg from '../assets/images/bio_ecology_foodweb_1797072188521.jpg';
import bioGeneticsImg from '../assets/images/bio_genetics_dna_1797072187079.jpg';
import bioPhysiologyImg from '../assets/images/bio_human_nephron_heart_1797072187796.jpg';
import bioPhotoImg from '../assets/images/bio_photosynthesis_cycle_1797072187708.jpg';
import { apiRequest, cachedApiRequest, getCachedApiData, invalidateApiCache } from '../lib/api';
import {
  downloadOfflineBundle,
  getBookmarkedLessonIds,
  getOfflineBundle,
  queueOfflineAction,
  toggleBookmarkedLessonId,
} from '../lib/offlineDb';
import { StepByStepExplanation } from './StepByStepExplanation';
import type { Lesson, Subject, SyllabusTopic } from '../types/app';

interface TopicMasteryMap {
  [topicId: string]: { attempts: number; correct: number; accuracy: number };
}

interface LessonsSectionProps {
  initialSubjectId?: string | null;
  initialLessonId?: string | null;
  onPracticeTopic?: (subjectId: string, syllabusTopicId: string, topicTitle: string) => void;
  onQueuedOfflineAction?: () => Promise<void>;
}

interface BiologyFigure {
  src: string;
  title: string;
  alt: string;
  caption: string;
}

const QUESTIONS_PER_PAGE = 5;
const LAST_LESSON_STORAGE_KEY = 'liftoff_last_lesson_v1';
const LESSON_SCROLL_STORAGE_KEY = 'liftoff_lesson_scroll_v1';

interface SavedLastLesson {
  subjectId: string;
  lessonId: string;
  title: string;
  updatedAt: string;
}

function readLastLesson(): SavedLastLesson | null {
  try {
    const raw = localStorage.getItem(LAST_LESSON_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedLastLesson>;
    if (parsed.subjectId && parsed.lessonId && parsed.title) {
      return parsed as SavedLastLesson;
    }
    return null;
  } catch {
    return null;
  }
}

function saveLastLesson(entry: SavedLastLesson) {
  try {
    localStorage.setItem(LAST_LESSON_STORAGE_KEY, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors
  }
}

function readLessonScrollMap(): Record<string, number> {
  try {
    const raw = localStorage.getItem(LESSON_SCROLL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveLessonScrollPercent(lessonId: string, pct: number) {
  try {
    const map = readLessonScrollMap();
    map[lessonId] = Math.max(0, Math.min(100, Math.round(pct)));
    localStorage.setItem(LESSON_SCROLL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function getBiologyDiagram(lesson: Lesson): BiologyFigure {
  const haystack = `${lesson.title} ${lesson.topic} ${lesson.summary}`.toLowerCase();

  if (/photosynth|nutrition|respir|calvin|chloroplast|glycolysis|krebs/.test(haystack)) {
    return {
      src: bioPhotoImg,
      title: 'Figure: Chloroplast Structure, Light Stage & Calvin Cycle Pathways',
      alt: 'Labeled textbook diagram showing chloroplast thylakoid grana light reactions and stroma Calvin cycle',
      caption:
        'Photosynthetic energy conversion inside the chloroplast: photolysis of water in thylakoid grana generates ATP and NADPH to drive carbon(IV) oxide fixation in the stroma.',
    };
  }

  if (/heredit|genetic|dna|chromosom|mendel|variation|evolution|biotech|reproduct/.test(haystack)) {
    return {
      src: bioGeneticsImg,
      title: 'Figure: Chromosome Structure, DNA Double Helix & Mendelian Monohybrid Cross',
      alt: 'Labeled biology diagram of chromosomes, DNA double helix base pairing, and Punnett square Tt x Tt cross',
      caption:
        'Chromosomal organization of hereditary units (DNA -> gene loci -> chromatids) alongside a monohybrid cross (Tt × Tt) yielding a 1 TT : 2 Tt : 1 tt genotypic ratio.',
    };
  }

  if (/excret|nephron|kidney|homeostas|transport|heart|circul|nerv|co-ordinat|coordinat|form and function/.test(haystack)) {
    return {
      src: bioPhysiologyImg,
      title: 'Figure: Mammalian Nephron Structure, Ultrafiltration & Osmoregulation',
      alt: 'Labeled diagram of human kidney nephron showing Bowman capsule, glomerulus, proximal tubule, loop of Henle, and collecting duct',
      caption:
        'Functional anatomy of the kidney nephron: high-pressure ultrafiltration in the glomerulus/Bowman’s capsule followed by selective reabsorption of glucose, ions, and ADH-regulated water along the tubules.',
    };
  }

  if (/ecolog|biome|habitat|soil|symbio|population|environment|adaptive|colouration|adaptation/.test(haystack)) {
    return {
      src: bioEcologyImg,
      title: 'Figure: Trophic Energy Pyramid, Nutrient Cycling & Soil Profile',
      alt: 'Labeled ecology diagram displaying trophic pyramid of energy, nutrient decomposers, and soil horizons',
      caption:
        'Ecosystem energy transfer (~10% efficiency across trophic levels from producers to top consumers), mineral recycling by decomposers, and stratified soil horizons (A, B, and C).',
    };
  }

  return {
    src: bioCellImg,
    title: 'Figure: Ultrastructure of Plant & Animal Eukaryotic Cells',
    alt: 'Labeled comparative diagram of plant and animal cells showing nucleus, mitochondria, chloroplast, vacuole, cell wall, and ribosomes',
    caption:
      'Comparative cellular organization highlighting shared organelles (nucleus, mitochondria, endoplasmic reticulum, Golgi apparatus, ribosomes) and plant-specific features (cellulose cell wall, chloroplasts, large central vacuole).',
  };
}

function renderInlineFormatting(
  str: string,
  strongClass = 'font-bold text-slate-900 dark:text-slate-100',
) {
  const tokens = str.split(/(\*\*[^*]+\*\*)/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className={strongClass}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    // Strip any stray unclosed ** marker cleanly
    return part.replace(/\*\*/g, '');
  });
}

function renderMarkdownContent(
  content: string,
  lesson: Lesson,
  isBiology: boolean,
  textScale: 'compact' | 'standard' | 'large',
) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  const bioFigure = isBiology ? getBiologyDiagram(lesson) : null;

  const bodySizeClass =
    textScale === 'large'
      ? 'text-base sm:text-[17px] leading-8'
      : textScale === 'compact'
        ? 'text-sm leading-6'
        : 'text-[15px] sm:text-base leading-7';

  let paragraphBuffer: string[] = [];
  let bulletBuffer: string[] = [];
  let orderedBuffer: string[] = [];
  let inWorkedExample = false;
  let workedExampleBuffer: React.ReactNode[] = [];
  let exampleCounter = 0;

  function pushElement(node: React.ReactNode) {
    if (inWorkedExample) {
      workedExampleBuffer.push(node);
    } else {
      elements.push(node);
    }
  }

  function flushWorkedExample() {
    if (!inWorkedExample) return;
    if (workedExampleBuffer.length > 0) {
      exampleCounter += 1;
      elements.push(
        <div
          key={`wx-${exampleCounter}-${elements.length}`}
          className="my-5 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/45 dark:bg-emerald-950/25 px-5 py-4 space-y-2"
        >
          {workedExampleBuffer}
        </div>,
      );
    }
    workedExampleBuffer = [];
    inWorkedExample = false;
  }

  function flushParagraph() {
    if (paragraphBuffer.length === 0) return;
    const text = paragraphBuffer.join(' ');
    paragraphBuffer = [];
    pushElement(
      <p
        key={`p-${elements.length}-${workedExampleBuffer.length}`}
        className={`text-slate-700 dark:text-slate-300 ${bodySizeClass}`}
      >
        {renderInlineFormatting(text)}
      </p>,
    );
  }

  function flushLists() {
    if (bulletBuffer.length > 0) {
      const items = [...bulletBuffer];
      bulletBuffer = [];
      pushElement(
        <ul
          key={`ul-${elements.length}-${workedExampleBuffer.length}`}
          className={`my-2.5 ml-5 list-disc space-y-2 text-slate-700 dark:text-slate-300 ${bodySizeClass}`}
        >
          {items.map((item, idx) => (
            <li key={idx} className="pl-1">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ul>,
      );
    }
    if (orderedBuffer.length > 0) {
      const items = [...orderedBuffer];
      orderedBuffer = [];
      pushElement(
        <ol
          key={`ol-${elements.length}-${workedExampleBuffer.length}`}
          className={`my-2.5 ml-5 list-decimal space-y-2 text-slate-700 dark:text-slate-300 ${bodySizeClass}`}
        >
          {items.map((item, idx) => (
            <li key={idx} className="pl-1">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ol>,
      );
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

    // Markdown # / ## / ### Headings
    if (trimmed.startsWith('# ')) {
      flushAll();
      flushWorkedExample();
      elements.push(
        <h2
          key={`h1-${i}`}
          className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-2 pb-2.5 border-b border-slate-200 dark:border-slate-700 tracking-tight"
        >
          {renderInlineFormatting(trimmed.slice(2))}
        </h2>,
      );
      continue;
    }

    if (trimmed.startsWith('## ')) {
      flushAll();
      flushWorkedExample();
      elements.push(
        <h3
          key={`h2-${i}`}
          className="font-display text-lg sm:text-xl font-bold text-emerald-950 dark:text-emerald-300 pt-4 pb-1"
        >
          {renderInlineFormatting(trimmed.slice(3))}
        </h3>,
      );
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushAll();
      elements.push(
        <h4
          key={`h3-${i}`}
          className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 pt-3"
        >
          {renderInlineFormatting(trimmed.slice(4))}
        </h4>,
      );
      continue;
    }

    // Check for Worked Example header line e.g. **Worked Example 1 — ...**
    const isWorkedHeader = /^\*\*Worked (Example|Calculation|Analytical Example)[^*]*\*\*:?$/i.test(
      trimmed,
    );
    if (isWorkedHeader) {
      flushAll();
      flushWorkedExample();
      inWorkedExample = true;
      const cleanHeading = trimmed.replace(/^\*\*|\*\*:?$/g, '');
      workedExampleBuffer.push(
        <div
          key={`wh-${i}`}
          className="font-display text-sm sm:text-base font-bold text-emerald-900 dark:text-emerald-300 border-b border-emerald-200/70 dark:border-emerald-800/60 pb-1.5"
        >
          {cleanHeading}
        </div>,
      );
      continue;
    }

    // Check for standalone bold section header line: **1. Learning Objectives** or **2.1 ...**
    const isStandaloneBoldHeading =
      trimmed.startsWith('**') &&
      trimmed.endsWith('**') &&
      trimmed.indexOf('**', 2) === trimmed.length - 2 &&
      trimmed.length < 140;

    if (isStandaloneBoldHeading) {
      const inner = trimmed.slice(2, -2).trim();
      const isMinorLabel = /^(Problem|Options|Step-by-Step Solution|Solution|Final Answer|Correct Answer|Answer):?$/i.test(
        inner,
      );
      if (isMinorLabel) {
        flushAll();
        pushElement(
          <div
            key={`lbl-${i}`}
            className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base pt-1"
          >
            {inner}
          </div>,
        );
      } else {
        flushAll();
        flushWorkedExample();
        elements.push(
          <h3
            key={`bh-${i}`}
            className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-5 pb-1 border-b border-slate-100 dark:border-slate-800"
          >
            {inner}
          </h3>,
        );
      }
      continue;
    }

    // Numbered items: 1. ... or 2. ...
    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      flushParagraph();
      if (bulletBuffer.length > 0) flushLists();
      orderedBuffer.push(orderedMatch[1]);
      continue;
    }

    // Bullet items: • ... or - ... or * ...
    if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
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

  return (
    <div className="space-y-3">
      {bioFigure && (
        <figure className="my-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="bg-emerald-50/70 dark:bg-emerald-950/40 px-4 py-2.5 border-b border-emerald-100 dark:border-emerald-900/60 flex items-center gap-2 text-emerald-950 dark:text-emerald-200 font-bold text-xs sm:text-sm">
            <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{bioFigure.title}</span>
          </div>
          <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 flex justify-center">
            <img
              src={bioFigure.src}
              alt={bioFigure.alt}
              className="w-full max-w-2xl rounded-lg object-contain max-h-[380px] border border-slate-100 dark:border-slate-800"
              loading="lazy"
            />
          </div>
          <figcaption className="px-4 py-3 bg-slate-50 dark:bg-slate-800/70 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {bioFigure.caption}
          </figcaption>
        </figure>
      )}
      {elements}
    </div>
  );
}

export function LessonsSection({
  initialSubjectId,
  initialLessonId,
  onPracticeTopic,
  onQueuedOfflineAction,
}: LessonsSectionProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [syllabusTopics, setSyllabusTopics] = useState<SyllabusTopic[]>([]);
  const [topicMastery, setTopicMastery] = useState<TopicMasteryMap>({});
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(
    initialSubjectId ?? null,
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(
    initialLessonId ?? null,
  );
  const [viewMode, setViewMode] = useState<'lessons' | 'syllabus'>('lessons');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingLessonId, setLoadingLessonId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [offlineNotice, setOfflineNotice] = useState('');
  const [savingOffline, setSavingOffline] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [checkSelections, setCheckSelections] = useState<Record<string, number>>({});
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<Record<string, boolean>>({});
  const [showAltExplanationIds, setShowAltExplanationIds] = useState<Record<string, boolean>>({});
  const [checkPage, setCheckPage] = useState(0);
  const [showAllChecks, setShowAllChecks] = useState(false);
  const [textScale, setTextScale] = useState<'compact' | 'standard' | 'large'>('standard');
  const [readingTheme, setReadingTheme] = useState<'paper' | 'warm'>('paper');
  const [lastLesson, setLastLesson] = useState<SavedLastLesson | null>(() => readLastLesson());
  const [readProgress, setReadProgress] = useState(0);
  const readerTopRef = useRef<HTMLDivElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);
  const autoCompletedRef = useRef<Set<string>>(new Set());
  const scrollRestoredLessonRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialSubjectId) setSelectedSubjectId(initialSubjectId);
    if (initialLessonId) {
      setSelectedLessonId(initialLessonId);
      setViewMode('lessons');
      setCheckPage(0);
    }
  }, [initialSubjectId, initialLessonId]);

  useEffect(() => {
    let active = true;
    void getBookmarkedLessonIds().then((ids) => {
      if (active) setBookmarkedIds(ids);
    });

    type SubjectsSummaryResponse = {
      subjects: Subject[];
      lessons: Lesson[];
      syllabusTopics?: SyllabusTopic[];
      topicMastery?: TopicMasteryMap;
    };

    const cachedMem = getCachedApiData<SubjectsSummaryResponse>(
      '/api/subjects?summary=1',
      15 * 60_000,
    );
    const hydrateFromOffline = async (notice?: string) => {
      const cached = await getOfflineBundle();
      if (!active || !cached || cached.lessons.length === 0) return false;
      setSubjects(
        cached.subjects.map((s) => ({
          ...s,
          sortOrder: 0,
        })) as Subject[],
      );
      setLessons(cached.lessons);
      setSyllabusTopics(cached.syllabusTopics ?? []);
      setTopicMastery(cached.topicMastery ?? {});
      if (!selectedSubjectId && cached.subjects.length > 0) {
        setSelectedSubjectId(cached.subjects[0].id);
      }
      setLoading(false);
      if (notice) setOfflineNotice(notice);
      return true;
    };

    if (cachedMem) {
      setSubjects(cachedMem.subjects);
      setLessons((prev) => {
        const fullById = new Map(prev.filter((l) => l.content).map((l) => [l.id, l]));
        return cachedMem.lessons.map((l) => {
          const existingFull = fullById.get(l.id);
          return existingFull ? { ...existingFull, completed: l.completed } : l;
        });
      });
      setSyllabusTopics(cachedMem.syllabusTopics ?? []);
      setTopicMastery(cachedMem.topicMastery ?? {});
      if (!selectedSubjectId && cachedMem.subjects.length > 0) {
        setSelectedSubjectId(cachedMem.subjects[0].id);
      }
      setLoading(false);
    } else {
      setLoading(true);
      // Hydrate immediately from IndexedDB so downloaded chapters never wait on network
      void hydrateFromOffline(
        typeof navigator !== 'undefined' && !navigator.onLine
          ? 'Offline mode · reading from your downloaded library.'
          : undefined,
      );
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      void hydrateFromOffline('Offline mode · reading from your downloaded library.').finally(() => {
        if (active) setLoading(false);
      });
      return () => {
        active = false;
      };
    }

    cachedApiRequest<SubjectsSummaryResponse>('/api/subjects?summary=1', {
      ttlMs: 30_000,
      forceRefresh: Boolean(cachedMem),
    })
      .then((res) => {
        if (!active) return;
        setSubjects(res.subjects);
        setLessons((prev) => {
          const fullById = new Map(prev.filter((l) => l.content).map((l) => [l.id, l]));
          return res.lessons.map((l) => {
            const existingFull = fullById.get(l.id);
            return existingFull ? { ...existingFull, completed: l.completed } : l;
          });
        });
        setSyllabusTopics(res.syllabusTopics ?? []);
        setTopicMastery(res.topicMastery ?? {});
        if (!selectedSubjectId && res.subjects.length > 0) {
          setSelectedSubjectId(res.subjects[0].id);
        }
        setOfflineNotice('');
      })
      .catch(async () => {
        if (cachedMem) return;
        await hydrateFromOffline('Offline mode · reading from your downloaded library.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentSubject = useMemo(
    () => subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0] ?? null,
    [subjects, selectedSubjectId],
  );

  const allSubjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === currentSubject?.id),
    [lessons, currentSubject],
  );

  const subjectLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allSubjectLessons.filter((l) =>
      q
        ? l.title.toLowerCase().includes(q) ||
          l.topic.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q)
        : true,
    );
  }, [allSubjectLessons, searchQuery]);

  const subjectTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return syllabusTopics
      .filter((t) => t.subjectId === currentSubject?.id)
      .filter((t) =>
        q
          ? t.title.toLowerCase().includes(q) ||
            t.section.toLowerCase().includes(q) ||
            t.subtopics.some((s) => s.toLowerCase().includes(q))
          : true,
      );
  }, [syllabusTopics, currentSubject, searchQuery]);

  const lessonByTopicId = useMemo(() => {
    const map = new Map<string, Lesson>();
    for (const l of lessons) {
      if (l.syllabusTopicId && !map.has(l.syllabusTopicId)) {
        map.set(l.syllabusTopicId, l);
      }
    }
    return map;
  }, [lessons]);

  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === selectedLessonId) ?? null,
    [lessons, selectedLessonId],
  );

  const activeLessonIndex = useMemo(
    () => (activeLesson ? allSubjectLessons.findIndex((l) => l.id === activeLesson.id) : -1),
    [activeLesson, allSubjectLessons],
  );

  const prevLesson = activeLessonIndex > 0 ? allSubjectLessons[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex + 1 < allSubjectLessons.length
      ? allSubjectLessons[activeLessonIndex + 1]
      : null;

  // Track last opened lesson & hydrate full chapter offline-first
  useEffect(() => {
    if (!selectedLessonId) return;
    const current = lessons.find((l) => l.id === selectedLessonId);
    if (current) {
      const entry: SavedLastLesson = {
        subjectId: current.subjectId,
        lessonId: current.id,
        title: current.title,
        updatedAt: new Date().toISOString(),
      };
      setLastLesson(entry);
      saveLastLesson(entry);
    }

    if (!current || (current.content && current.content.trim().length > 0)) {
      if (
        nextLesson &&
        (!nextLesson.content || nextLesson.content.trim().length === 0) &&
        (typeof navigator === 'undefined' || navigator.onLine)
      ) {
        void cachedApiRequest<{ lesson: Lesson }>(`/api/lessons/${nextLesson.id}`, {
          ttlMs: 10 * 60_000,
        }).catch(() => undefined);
      }
      return;
    }

    let active = true;
    setLoadingLessonId(selectedLessonId);

    (async () => {
      // Immediately check offline bundle so downloaded chapters open instantly
      const offline = await getOfflineBundle();
      const foundOffline = offline?.lessons.find((l) => l.id === selectedLessonId);
      if (active && foundOffline && foundOffline.content) {
        setLessons((prev) =>
          prev.map((l) => (l.id === selectedLessonId ? { ...l, ...foundOffline } : l)),
        );
        setLoadingLessonId(null);
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          setOfflineNotice('Reading downloaded chapter offline.');
          return;
        }
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        if (active) setLoadingLessonId(null);
        return;
      }

      try {
        const res = await cachedApiRequest<{ lesson: Lesson }>(
          `/api/lessons/${selectedLessonId}`,
          { ttlMs: 10 * 60_000 },
        );
        if (!active || !res.lesson) return;
        setLessons((prev) =>
          prev.map((l) => (l.id === selectedLessonId ? { ...l, ...res.lesson } : l)),
        );
      } catch {
        if (active && foundOffline) {
          setLessons((prev) =>
            prev.map((l) => (l.id === selectedLessonId ? { ...l, ...foundOffline } : l)),
          );
          setOfflineNotice('Reading downloaded chapter offline.');
        }
      } finally {
        if (active) setLoadingLessonId(null);
      }
    })();

    return () => {
      active = false;
    };
  }, [selectedLessonId, lessons.length, nextLesson?.id]);

  // Live window reading progress bar & smooth scroll restoration
  useEffect(() => {
    if (!activeLesson?.id) {
      setReadProgress(0);
      scrollRestoredLessonRef.current = null;
      return;
    }

    if (scrollRestoredLessonRef.current !== activeLesson.id && activeLesson.content) {
      scrollRestoredLessonRef.current = activeLesson.id;
      const savedPct = readLessonScrollMap()[activeLesson.id] ?? 0;
      if (savedPct > 5 && savedPct < 98) {
        requestAnimationFrame(() => {
          const el = articleRef.current;
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY;
          const span = Math.max(1, el.scrollHeight - window.innerHeight);
          window.scrollTo({ top: top + (savedPct / 100) * span, behavior: 'auto' });
        });
      }
    }

    let saveTimer: number | null = null;
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.scrollHeight - window.innerHeight);
      const passed = Math.max(0, -rect.top);
      const pct = Math.min(100, Math.round((passed / total) * 100));
      setReadProgress(pct);
      if (saveTimer !== null) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        saveLessonScrollPercent(activeLesson.id, pct);
      }, 450);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (saveTimer !== null) window.clearTimeout(saveTimer);
    };
  }, [activeLesson?.id, activeLesson?.content]);

  const lessonChecks = activeLesson?.conceptChecks ?? [];
  const totalChecks = lessonChecks.length;
  const passThreshold = totalChecks >= 20 ? 15 : Math.max(1, Math.ceil(totalChecks * 0.75));

  const checkStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const chk of lessonChecks) {
      const sel = checkSelections[chk.id];
      if (sel !== undefined) {
        answered += 1;
        if (sel === chk.correctIndex && !revealedAnswerIds[chk.id]) {
          correct += 1;
        }
      }
    }
    return {
      answered,
      correct,
      passed: totalChecks > 0 && correct >= passThreshold,
    };
  }, [lessonChecks, checkSelections, revealedAnswerIds, totalChecks, passThreshold]);

  async function setLessonCompletion(lessonId: string, desiredCompleted?: boolean) {
    setTogglingId(lessonId);
    const existing = lessons.find((l) => l.id === lessonId);
    const targetCompleted = desiredCompleted ?? !existing?.completed;
    try {
      const res = await apiRequest<{ lessonId: string; completed: boolean }>(
        `/api/lessons/${lessonId}/complete`,
        {
          method: 'POST',
          body: desiredCompleted !== undefined ? { completed: desiredCompleted } : undefined,
        },
      );
      setLessons((prev) =>
        prev.map((l) => (l.id === lessonId ? { ...l, completed: res.completed } : l)),
      );
      if (Boolean(existing?.completed) !== res.completed) {
        setSubjects((prev) =>
          prev.map((s) => {
            if (s.id !== (existing?.subjectId ?? currentSubject?.id)) return s;
            const delta = res.completed ? 1 : -1;
            return {
              ...s,
              completedCount: Math.max(0, (s.completedCount ?? 0) + delta),
            };
          }),
        );
      }
      invalidateApiCache('/api/subjects');
      invalidateApiCache('/api/student/dashboard');
    } catch {
      await queueOfflineAction({
        type: 'lesson_complete',
        lessonId,
        completed: targetCompleted,
      });
      setLessons((prev) =>
        prev.map((l) => (l.id === lessonId ? { ...l, completed: targetCompleted } : l)),
      );
      setOfflineNotice('Saved completion offline — will sync automatically when online.');
      await onQueuedOfflineAction?.();
    } finally {
      setTogglingId(null);
    }
  }

  // Automatically record completion once student scores >= 15/20 on the lesson's mastery checks
  useEffect(() => {
    if (!activeLesson) return;
    if (checkStats.passed && !activeLesson.completed && !autoCompletedRef.current.has(activeLesson.id)) {
      autoCompletedRef.current.add(activeLesson.id);
      void setLessonCompletion(activeLesson.id, true);
    }
  }, [activeLesson, checkStats.passed]);

  function openLesson(lessonId: string) {
    setSelectedLessonId(lessonId);
    setCheckPage(0);
    setShowAllChecks(false);
    setTimeout(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }

  function handleRetryMissedChecks() {
    if (!activeLesson) return;
    const missedIds: string[] = [];
    const firstMissedIndices: number[] = [];

    lessonChecks.forEach((chk, idx) => {
      const sel = checkSelections[chk.id];
      const wasSolvedCleanly = sel === chk.correctIndex && !revealedAnswerIds[chk.id];
      if (!wasSolvedCleanly) {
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

    if (!showAllChecks && firstMissedIndices.length > 0) {
      setCheckPage(Math.floor(firstMissedIndices[0] / QUESTIONS_PER_PAGE));
    }
  }

  async function handleSaveSubjectOffline() {
    if (!currentSubject) return;
    setSavingOffline(true);
    try {
      await downloadOfflineBundle(subjects.map((s) => s.id));
      setOfflineNotice(`Downloaded ${lessons.length} lessons across your subjects for offline access.`);
    } catch {
      setOfflineNotice('Unable to save offline bundle while disconnected.');
    } finally {
      setSavingOffline(false);
    }
  }

  async function handleToggleBookmark(lessonId: string) {
    const next = await toggleBookmarkedLessonId(lessonId);
    setBookmarkedIds(next);
  }

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-14 surface-card rounded-2xl w-1/2" />
        <div className="h-12 surface-card rounded-2xl" />
        <div className="h-72 surface-card rounded-3xl" />
      </div>
    );
  }

  const activeTopicMastery =
    activeLesson?.syllabusTopicId && topicMastery[activeLesson.syllabusTopicId]
      ? topicMastery[activeLesson.syllabusTopicId]
      : null;

  const totalCheckPages = Math.max(1, Math.ceil(totalChecks / QUESTIONS_PER_PAGE));
  const clampedPage = Math.min(checkPage, totalCheckPages - 1);
  const visibleChecks = showAllChecks
    ? lessonChecks.map((check, idx) => ({ check, idx }))
    : lessonChecks
        .slice(clampedPage * QUESTIONS_PER_PAGE, (clampedPage + 1) * QUESTIONS_PER_PAGE)
        .map((check, localIdx) => ({
          check,
          idx: clampedPage * QUESTIONS_PER_PAGE + localIdx,
        }));

  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
  const resumeCandidate =
    !activeLesson && lastLesson && lessons.some((l) => l.id === lastLesson.lessonId)
      ? lastLesson
      : null;

  return (
    <div className="space-y-5" ref={readerTopRef}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Lessons
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Textbook chapters, worked examples, and mastery checks.
          </p>
        </div>
        <button
          type="button"
          disabled={savingOffline}
          onClick={handleSaveSubjectOffline}
          className="press-feedback inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950 disabled:opacity-60 transition-colors"
        >
          <Download className="h-4 w-4" />
          {savingOffline ? 'Saving…' : 'Save offline'}
        </button>
      </div>

      {offlineNotice && (
        <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/50 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200">
          {offlineNotice}
        </div>
      )}

      {/* Subject Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {subjects.map((subj) => {
          const isActive = currentSubject?.id === subj.id;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => {
                setSelectedSubjectId(subj.id);
                setSelectedLessonId(null);
              }}
              className={`press-feedback min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                isActive
                  ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {subj.name}
            </button>
          );
        })}
      </div>

      {resumeCandidate && (
        <button
          type="button"
          onClick={() => {
            setSelectedSubjectId(resumeCandidate.subjectId);
            openLesson(resumeCandidate.lessonId);
          }}
          className="press-feedback w-full surface-card rounded-2xl p-4 flex items-center justify-between gap-4 text-left hover:border-emerald-300 dark:hover:border-emerald-800 transition-colors group"
        >
          <div className="min-w-0 space-y-0.5">
            <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              Continue reading
            </div>
            <div className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
              {resumeCandidate.title}
            </div>
          </div>
          <span className="min-h-[38px] px-3.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0">
            <span>Resume</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>
      )}

      {activeLesson ? (
        /* Textbook Reader View */
        <article
          ref={articleRef}
          className="surface-card rounded-3xl p-4 sm:p-8 space-y-6 relative overflow-hidden"
        >
          {/* Reading progress hairline */}
          <div className="sticky top-14 z-20 -mx-4 sm:-mx-8 -mt-4 sm:-mt-8 h-1 bg-slate-100/90 dark:bg-slate-800/90 overflow-hidden">
            <div
              className="h-full bg-emerald-600 origin-left transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${readProgress / 100})` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 pt-1">
            <button
              type="button"
              onClick={() => setSelectedLessonId(null)}
              className="press-feedback min-h-[42px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{currentSubject?.name}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-1 text-xs">
                {(['compact', 'standard', 'large'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTextScale(sz)}
                    className={`px-2.5 py-1 rounded-lg font-semibold ${
                      textScale === sz
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {sz === 'compact' ? 'A-' : sz === 'standard' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setReadingTheme((t) => (t === 'paper' ? 'warm' : 'paper'))}
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                {readingTheme === 'paper' ? 'Warm Paper' : 'Crisp Paper'}
              </button>

              {activeLesson.syllabusTopicId && onPracticeTopic && (
                <button
                  type="button"
                  onClick={() =>
                    onPracticeTopic(
                      activeLesson.subjectId,
                      activeLesson.syllabusTopicId!,
                      activeLesson.syllabusTopicTitle ?? activeLesson.title,
                    )
                  }
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Practice Topic Drill</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleToggleBookmark(activeLesson.id)}
                className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1.5"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    bookmarkedIds.includes(activeLesson.id) ? 'fill-amber-500 text-amber-500' : ''
                  }`}
                />
                <span>{bookmarkedIds.includes(activeLesson.id) ? 'Saved' : 'Bookmark'}</span>
              </button>

              <button
                type="button"
                disabled={togglingId === activeLesson.id}
                onClick={() => setLessonCompletion(activeLesson.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors ${
                  activeLesson.completed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {activeLesson.completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Lesson Learned</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    <span>Mark Learned</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <header className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
              <span>
                Chapter {activeLessonIndex >= 0 ? activeLessonIndex + 1 : 1} of{' '}
                {allSubjectLessons.length} · {currentSubject?.name} · {activeLesson.topic} ·{' '}
                {activeLesson.durationMinutes} min
              </span>
              {activeTopicMastery && (
                <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-700 dark:text-slate-200 font-semibold">
                  CBT Mastery: {activeTopicMastery.accuracy}% ({activeTopicMastery.correct}/
                  {activeTopicMastery.attempts})
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {activeLesson.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {renderInlineFormatting(activeLesson.summary)}
            </p>
          </header>

          {/* Embedded Quick Video Explainer (< 5 minutes) for Hard Maths / Chemistry / Physics */}
          {activeLesson.videoEmbed && (
            <section className="max-w-3xl mx-auto rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/40 dark:bg-indigo-950/25 overflow-hidden">
              <div className="px-4 py-3 border-b border-indigo-200/70 dark:border-indigo-900/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <Video className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      Quick Concept Video · {activeLesson.videoEmbed.durationLabel} (&lt; 5 min) ·{' '}
                      {activeLesson.videoEmbed.channelName}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                      {activeLesson.videoEmbed.title}
                    </h3>
                  </div>
                </div>
              </div>

              {isOnline ? (
                <div className="aspect-video w-full bg-slate-950">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeLesson.videoEmbed.youtubeId}?rel=0`}
                    title={activeLesson.videoEmbed.title}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="p-6 text-center space-y-2 bg-slate-900 text-slate-200">
                  <WifiOff className="w-6 h-6 mx-auto text-amber-400" />
                  <p className="text-xs sm:text-sm font-medium">
                    Connect briefly to play this {activeLesson.videoEmbed.durationLabel} video explainer. Your textbook chapter and 20 mastery checks below work 100% offline.
                  </p>
                </div>
              )}

              <div className="px-4 py-3 bg-white/80 dark:bg-slate-900/70 border-t border-indigo-200/70 dark:border-indigo-900/60 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-indigo-800 dark:text-indigo-300">Key Video Takeaway:</strong>{' '}
                {activeLesson.videoEmbed.keyTakeaway}
              </div>
            </section>
          )}

          {/* Continuous Textbook Reading Column */}
          <div
            className={`max-w-[68ch] mx-auto rounded-2xl border p-5 sm:p-8 ${
              readingTheme === 'warm'
                ? 'bg-[#fbf6ea] dark:bg-stone-900/90 border-amber-200/70 dark:border-amber-900/50'
                : 'bg-slate-50/60 dark:bg-slate-950/60 border-slate-200/80 dark:border-slate-800'
            }`}
          >
            {loadingLessonId === activeLesson.id && !activeLesson.content ? (
              <div className="space-y-3 animate-pulse py-4">
                <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-24 w-full bg-slate-100 dark:bg-slate-800/70 rounded-xl" />
              </div>
            ) : (
              renderMarkdownContent(
                activeLesson.content || activeLesson.summary,
                activeLesson,
                currentSubject?.id === 'subj-biology',
                textScale,
              )
            )}
          </div>

          {/* 20-Question Lesson Mastery Check with 15/20 Threshold & Continue Flow */}
          {totalChecks > 0 && (
            <section className="max-w-3xl mx-auto space-y-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/35 dark:bg-emerald-950/20 p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/70 dark:border-emerald-900/60 pb-4">
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Lesson Mastery Test ({totalChecks} Questions · {passThreshold}/{totalChecks} to Pass)
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Score at least {passThreshold} out of {totalChecks} (75%) to confirm you learned this lesson and continue to the next chapter.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold tabular-nums border ${
                      checkStats.passed
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Score: {checkStats.correct} / {totalChecks} · Answered {checkStats.answered}/
                    {totalChecks}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllChecks((v) => !v)}
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    {showAllChecks ? 'Paged (5 / view)' : `Show All ${totalChecks}`}
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      checkStats.passed ? 'bg-emerald-600' : 'bg-emerald-500'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.round((checkStats.correct / totalChecks) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                  <span>
                    {checkStats.passed
                      ? `Mastery threshold reached (${checkStats.correct}/${totalChecks})`
                      : `${Math.max(0, passThreshold - checkStats.correct)} more correct answer${
                          passThreshold - checkStats.correct === 1 ? '' : 's'
                        } needed to pass (${passThreshold}/${totalChecks} required)`}
                  </span>
                  <span>Target: {passThreshold}/{totalChecks}</span>
                </div>
              </div>

              {!showAllChecks && totalCheckPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {Array.from({ length: totalCheckPages }).map((_, pIdx) => {
                      const startNum = pIdx * QUESTIONS_PER_PAGE + 1;
                      const endNum = Math.min(totalChecks, (pIdx + 1) * QUESTIONS_PER_PAGE);
                      const isCurrent = clampedPage === pIdx;
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => setCheckPage(pIdx)}
                          className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                            isCurrent
                              ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          Q{startNum}–{endNum}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {visibleChecks.map(({ check, idx }) => {
                  const chosen = checkSelections[check.id];
                  const answered = chosen !== undefined;
                  const isCorrectChoice = answered && chosen === check.correctIndex;
                  const answerRevealed = isCorrectChoice || Boolean(revealedAnswerIds[check.id]);
                  const showAlt = Boolean(showAltExplanationIds[check.id]);

                  return (
                    <div
                      key={check.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                        {idx + 1}. {renderInlineFormatting(check.questionText)}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {check.options.map((opt, optIdx) => {
                          const isChosen = chosen === optIdx;
                          const isCorrect = optIdx === check.correctIndex;
                          let style =
                            'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700';
                          if (answered) {
                            if (isCorrect && answerRevealed) {
                              style =
                                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
                            } else if (isChosen && !isCorrect) {
                              style =
                                'border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200 font-semibold';
                            } else if (answerRevealed) {
                              style =
                                'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={answerRevealed}
                              onClick={() =>
                                setCheckSelections((prev) => ({ ...prev, [check.id]: optIdx }))
                              }
                              className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition ${style}`}
                            >
                              <span className="font-bold mr-1.5">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              {renderInlineFormatting(opt)}
                            </button>
                          );
                        })}
                      </div>

                      {answered && !isCorrectChoice && !answerRevealed && (
                        <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/40 p-3 space-y-2 text-xs text-slate-800 dark:text-amber-100">
                          <div className="font-semibold text-amber-900 dark:text-amber-200">
                            Not quite right — use the step hint below and retry before checking the answer key.
                          </div>
                          {showAlt && (
                            <div className="rounded bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 p-2.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                              <strong>Hint:</strong>{' '}
                              {renderInlineFormatting(check.reexplanation || check.explanation)}
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2">
                            {!showAlt && (
                              <button
                                type="button"
                                onClick={() =>
                                  setShowAltExplanationIds((prev) => ({ ...prev, [check.id]: true }))
                                }
                                className="min-h-[34px] px-3 py-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 font-semibold hover:bg-amber-100 dark:hover:bg-slate-700"
                              >
                                Show Step Hint
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setCheckSelections((prev) => {
                                  const next = { ...prev };
                                  delete next[check.id];
                                  return next;
                                });
                              }}
                              className="min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white font-semibold inline-flex items-center gap-1"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Retry Question
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedAnswerIds((prev) => ({ ...prev, [check.id]: true }))
                              }
                              className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold"
                            >
                              Reveal Solution
                            </button>
                          </div>
                        </div>
                      )}

                      {answerRevealed && (
                        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed space-y-2">
                          <div>
                            <strong
                              className={
                                isCorrectChoice
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              }
                            >
                              {isCorrectChoice ? 'Correct: ' : 'Worked Explanation: '}
                            </strong>
                            {renderInlineFormatting(check.explanation)}
                          </div>
                          <StepByStepExplanation
                            subjectName={currentSubject?.name}
                            topic={activeLesson.topic}
                            questionText={check.questionText}
                            options={check.options}
                            correctIndex={check.correctIndex}
                            selectedIndex={chosen ?? null}
                            explanation={check.explanation}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Page Navigation inside 20-Question Check */}
              {!showAllChecks && totalCheckPages > 1 && (
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    disabled={clampedPage === 0}
                    onClick={() => setCheckPage((p) => Math.max(0, p - 1))}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous 5</span>
                  </button>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                    Set {clampedPage + 1} of {totalCheckPages}
                  </span>
                  <button
                    type="button"
                    disabled={clampedPage >= totalCheckPages - 1}
                    onClick={() => setCheckPage((p) => Math.min(totalCheckPages - 1, p + 1))}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-40 flex items-center gap-1.5"
                  >
                    <span>Next 5 Questions</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Completion Outcome Banner + Continue to Next Lesson */}
              {checkStats.passed ? (
                <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>
                        Lesson Mastered! ({checkStats.correct}/{totalChecks} Correct)
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      You achieved the {passThreshold}/{totalChecks} mastery requirement. This chapter has been marked learned.
                    </p>
                  </div>

                  {nextLesson ? (
                    <button
                      type="button"
                      onClick={() => openLesson(nextLesson.id)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0"
                    >
                      <span>Continue to Next Lesson</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedLessonId(null)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0"
                    >
                      <span>Back to {currentSubject?.name} Topics</span>
                    </button>
                  )}
                </div>
              ) : checkStats.answered >= totalChecks ? (
                <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-bold text-sm sm:text-base text-amber-900 dark:text-amber-300">
                      Score: {checkStats.correct}/{totalChecks} — Minimum {passThreshold}/{totalChecks} Needed to Pass
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Review the worked solutions above and retry the missed questions to unlock mastery completion.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetryMissedChecks}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retry Missed Questions</span>
                  </button>
                </div>
              ) : null}
            </section>
          )}

          {/* Bottom Chapter Navigation */}
          <div className="max-w-3xl mx-auto pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => openLesson(prevLesson.id)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="truncate max-w-[200px] sm:max-w-[260px]">
                  Prev: {prevLesson.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextLesson && (
              <button
                type="button"
                onClick={() => openLesson(nextLesson.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 ${
                  checkStats.passed || activeLesson.completed
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="truncate max-w-[200px] sm:max-w-[260px]">
                  Next: {nextLesson.title}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {activeLesson.materialUrl && !activeLesson.videoEmbed && (
            <div className="max-w-3xl mx-auto p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {activeLesson.materialTitle || 'Attached Study Material'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    External learning resource
                  </div>
                </div>
              </div>
              <a
                href={activeLesson.materialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>Open Material</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </article>
      ) : (
        /* Subject Lessons & IBASS Topic Explorer */
        <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-5">
          {currentSubject && (
            <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {currentSubject.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {currentSubject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('lessons')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      viewMode === 'lessons'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Textbook Chapters ({subjectLessons.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('syllabus')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1 ${
                      viewMode === 'syllabus'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Syllabus Topics ({subjectTopics.length})</span>
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter topics or notes..."
                    className="min-h-[38px] pl-8 pr-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs w-48"
                  />
                </div>
              </div>
            </div>
          )}

          {viewMode === 'syllabus' ? (
            subjectTopics.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No syllabus topics match your filter.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {subjectTopics.map((topic, idx) => {
                  const linkedLesson = lessonByTopicId.get(topic.id) ?? null;
                  const mastery = topicMastery[topic.id];
                  return (
                    <div
                      key={topic.id}
                      className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono">
                            {String(idx + 1).padStart(2, '0')} · {topic.section}
                          </span>
                          {mastery ? (
                            <span
                              className={`font-semibold tabular-nums ${
                                mastery.accuracy >= 70
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              · Mastery {mastery.accuracy}% ({mastery.correct}/{mastery.attempts})
                            </span>
                          ) : (
                            <span className="text-slate-400 dark:text-slate-500">· Not quizzed</span>
                          )}
                          {linkedLesson?.videoEmbed && (
                            <span className="inline-flex items-center gap-1 font-medium text-indigo-700 dark:text-indigo-400">
                              · <Video className="w-3 h-3" />
                              {linkedLesson.videoEmbed.durationLabel}
                            </span>
                          )}
                        </div>
                        <div className="font-display font-semibold text-base text-slate-900 dark:text-white">
                          {topic.title}
                        </div>
                        {topic.objectives.length > 0 && (
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                            {topic.objectives[0]}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {onPracticeTopic && (
                          <button
                            type="button"
                            onClick={() =>
                              onPracticeTopic(topic.subjectId, topic.id, topic.title)
                            }
                            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1.5"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>Practice</span>
                          </button>
                        )}
                        {linkedLesson && (
                          <button
                            type="button"
                            onClick={() => openLesson(linkedLesson.id)}
                            className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Open Chapter</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : subjectLessons.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No lessons match your filter.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {subjectLessons.map((lesson, idx) => {
                const mastery = lesson.syllabusTopicId
                  ? topicMastery[lesson.syllabusTopicId]
                  : undefined;
                return (
                  <div
                    key={lesson.id}
                    className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => openLesson(lesson.id)}
                      className="text-left flex-1 space-y-1 group"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>
                          Ch. {String(idx + 1).padStart(2, '0')} · {lesson.topic} ·{' '}
                          {lesson.durationMinutes} min
                        </span>
                        {(lesson.conceptCheckCount ?? lesson.conceptChecks?.length ?? 0) > 0 && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            · {lesson.conceptCheckCount ?? lesson.conceptChecks?.length} Qs
                          </span>
                        )}
                        {lesson.videoEmbed && (
                          <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-400 font-medium">
                            · <Video className="w-3 h-3" />
                            {lesson.videoEmbed.durationLabel}
                          </span>
                        )}
                        {mastery && (
                          <span
                            className={`font-semibold ${
                              mastery.accuracy >= 70
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            · Mastery {mastery.accuracy}%
                          </span>
                        )}
                        {bookmarkedIds.includes(lesson.id) && (
                          <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500 ml-1" />
                        )}
                      </div>
                      <div className="font-display font-semibold text-base text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {lesson.title}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                        {lesson.summary}
                      </p>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={togglingId === lesson.id}
                        onClick={() => setLessonCompletion(lesson.id)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                          lesson.completed
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                        }`}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                        <span>{lesson.completed ? 'Learned' : 'Mark Done'}</span>
                      </button>

                      {lesson.syllabusTopicId && onPracticeTopic && (
                        <button
                          type="button"
                          onClick={() =>
                            onPracticeTopic(
                              lesson.subjectId,
                              lesson.syllabusTopicId!,
                              lesson.syllabusTopicTitle ?? lesson.title,
                            )
                          }
                          className="min-h-[42px] px-3 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Drill</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openLesson(lesson.id)}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
