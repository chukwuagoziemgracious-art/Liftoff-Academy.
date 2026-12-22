import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AppReleaseRecord,
  LessonConceptCheck,
  LessonVideoEmbed,
  MistakeNotebookItem,
  MockClosingPolicy,
  MockQuestionSourceLabel,
  MockQuestionVerificationStatus,
  MockScoringConfig,
  NovelReaderProgress,
  PrescribedNovelMetadata,
  SpacedRepetitionItem,
  SyllabusVerificationStatus,
} from '../src/types/app.ts';
import { getFullMockBankSeed } from './mock-bank-seed.ts';
import { getAdvancedUtmeLessons } from './lessons-seed.ts';
import {
  buildCompleteSyllabusLessons,
  getAdditionalClassicQuizzes,
  upgradeMockQuestionExplanation,
} from './syllabus-lessons.ts';
import {
  cleanOptionsList,
  cleanPlainQuestionText,
  stripUnrenderedMarkdownStars,
} from './lessons/index.ts';
import { attachLessonVideoEmbeds } from './lesson-videos.ts';
import {
  createWoundsToWingsPrescribedNovel,
  getWoundsToWingsMockQuestions,
} from './novel-seed.ts';
import {
  createBrainstormingSessionForDate,
  getDefaultRevisionItems,
  getDefaultUtmeAnnouncements,
} from './revision-seed.ts';
import type {
  AnnouncementCategory,
  BrainstormingSession,
  ClassQuestion,
  FlashcardProgressRecord,
  RevisionItem,
} from '../src/types/app.ts';

export const DEFAULT_MOCK_SCORING_CONFIG: MockScoringConfig = {
  englishQuestionCount: 60,
  subjectQuestionCount: 40,
  subjectMaxScore: 100,
  durationMinutes: 120,
  negativeMarking: false,
};

export interface StoredSettings {
  whatsappGroupLink: string;
  adminWhatsappNumber: string;
  academyTagline: string;
  jambExamDate: string | null;
  jambExamWindowStart: string | null;
  jambExamWindowEnd: string | null;
  jambExamLabel: string;
  mockScoringConfig: MockScoringConfig;
  aiTutorEnabled: boolean;
  cooperativeTutorialsEnabled: boolean;
  mockClosingPolicy: MockClosingPolicy;
}

export interface StoredAccessCode {
  id: string;
  codeHash: string;
  codePreview: string;
  codePlaintext?: string;
  label: string;
  maxUses: number;
  usesCount: number;
  activatedAt?: string | null;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: 'student' | 'admin';
  accessCodeId: string | null;
  accessActivatedAt?: string | null;
  accessExpiresAt?: string | null;
  selectedSubjectIds: string[];
  subjectsLocked: boolean;
  pendingSubjectChangeRequest: string[] | null;
  availableReadingMinutes: number;
  preferredReadingTimes: string[];
  notificationsEnabled: boolean;
  showOnLeaderboard?: boolean;
  communityDisplayMode?: 'full_name' | 'first_name_only';
  lastLoginAt?: string | null;
  lastActiveAt?: string | null;
  recoveryCodeHash: string | null;
  recoveryExpiresAt: string | null;
  recoveryRequestedAt: string | null;
  passwordUpdatedAt?: string | null;
  recoveryUpdatedAt?: string | null;
  createdAt: string;
}

export interface StoredSubject {
  id: string;
  slug: string;
  name: string;
  description: string;
  accentColor: string;
  isCoreCompulsory: boolean;
  isEligibleUtme: boolean;
  sortOrder: number;
}

export interface StoredLesson {
  id: string;
  subjectId: string;
  syllabusTopicId?: string | null;
  syllabusTopicTitle?: string;
  topic: string;
  title: string;
  summary: string;
  content: string;
  conceptChecks?: LessonConceptCheck[];
  videoEmbed?: LessonVideoEmbed;
  materialTitle?: string;
  materialUrl?: string;
  durationMinutes: number;
  sortOrder: number;
  createdAt: string;
}

export interface StoredLessonProgress {
  userId: string;
  lessonId: string;
  completedAt: string;
}

export interface StoredSyllabusTopic {
  id: string;
  subjectId: string;
  examYear: string;
  section: string;
  title: string;
  subtopics: string[];
  objectives: string[];
  recommendedMinutes: number;
  sortOrder: number;
  source: string;
  sourceUrl: string;
  verificationStatus: SyllabusVerificationStatus;
  isOfficialVerified: boolean;
}

export interface StoredSyllabusProgress {
  userId: string;
  topicId: string;
  completedAt: string;
}

export interface StoredReadingSession {
  id: string;
  userId: string;
  subjectId: string;
  startedAt: string;
  pausedAt: string | null;
  accumulatedSeconds: number;
  isCompleted: boolean;
  endedAt: string | null;
  dateKey: string;
}

export interface StoredAiTutorMessage {
  id: string;
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  subjectName?: string;
  topicTitle?: string;
  createdAt: string;
}

export interface StoredQuiz {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  durationMinutes: number;
  isCbt: boolean;
  createdAt: string;
}

export interface StoredQuizQuestion {
  id: string;
  quizId: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  sortOrder: number;
}

export interface StoredQuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  answers: Array<{
    questionId: string;
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
  }>;
  completedAt: string;
}

export interface StoredChannel {
  id: string;
  slug: string;
  name: string;
  description: string;
  subjectId: string | null;
  isGeneral: boolean;
  memberIds?: string[];
}

export interface StoredMessage {
  id: string;
  channelId: string;
  userId: string;
  authorName: string;
  authorRole: 'student' | 'admin';
  content: string;
  isPinned: boolean;
  messageType?: 'chat' | 'system' | 'sunday_bible' | 'ai_tutor' | 'brainstorm_results';
  attachmentType?: 'image' | 'audio';
  attachmentDataUrl?: string;
  attachmentDurationSec?: number;
  attachmentMimeType?: string;
  tutorialSessionId?: string;
  replyToId?: string;
  replyToAuthor?: string;
  replyToExcerpt?: string;
  mentions?: string[];
  dedupeKey?: string;
  createdAt: string;
}

export interface StoredTutorialSession {
  id: string;
  dateKey: string;
  dayOfWeek: string;
  subjectId: string;
  subjectName: string;
  channelId?: string | null;
  topicTitle: string;
  status: 'scheduled' | 'live' | 'completed' | 'ai_unavailable';
  statusNote: string;
  messages: Array<{
    id: string;
    authorName: string;
    authorRole: 'ai' | 'student' | 'admin';
    content: string;
    stageTag?: string;
    createdAt: string;
  }>;
  assignmentId: string | null;
  startedAt: string;
}

export interface StoredAssignment {
  id: string;
  tutorialId: string;
  subjectId: string;
  subjectName: string;
  title: string;
  dueAt: string;
  reviewStatus: 'pending_review' | 'approved_published';
  questions: Array<{
    id: string;
    questionText: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }>;
  submissions: Array<{
    id: string;
    userId: string;
    studentName: string;
    answers: number[];
    score: number;
    totalQuestions: number;
    submittedAt: string;
  }>;
  createdAt: string;
}

export interface StoredMockQuestion {
  id: string;
  subjectId: string;
  syllabusTopicId?: string | null;
  syllabusTopicTitle?: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  sourceLabel: MockQuestionSourceLabel;
  sourceDetail?: string;
  verificationStatus: MockQuestionVerificationStatus;
  humanReviewed?: boolean;
  isApproved: boolean;
  isPrescribedNovel?: boolean;
  createdAt: string;
}

export interface StoredMockPaper {
  id: string;
  weekKey: string;
  combinationKey: string;
  subjectIds: string[];
  questionIds: string[];
  durationMinutes: number;
  isApproved: boolean;
  createdAt: string;
}

export interface StoredMockAttempt {
  id: string;
  weekKey: string;
  combinationKey: string;
  userId: string;
  studentName: string;
  questionIds: string[];
  answers: Record<string, number>;
  startedAt: string;
  mustEndAt: string;
  submittedAt: string | null;
  status: 'in_progress' | 'submitted' | 'expired_excluded';
  rawCorrect: number;
  totalQuestions: number;
  scoreOver400: number;
  subjectBreakdown: Array<{
    subjectId: string;
    subjectName: string;
    correct: number;
    total: number;
    scoreOver100: number;
  }>;
}

export interface StoredWeeklyLeaderboard {
  weekKey: string;
  examDateLabel: string;
  isPublished: boolean;
  publishedAt: string | null;
}

export interface StoredBiblePassage {
  id: string;
  reference: string;
  passageText: string;
  reflectionNote: string;
  scheduledDate: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface StoredNotification {
  id: string;
  userId: string | 'all';
  type:
    | 'reading_reminder'
    | 'reading_target'
    | 'revision'
    | 'tutorial'
    | 'assignment'
    | 'mock_exam'
    | 'announcement'
    | 'system';
  title: string;
  body: string;
  dedupeKey?: string;
  templateId?: string;
  slot?: 'routine' | 'save' | 'social' | 'sunday' | 'admin';
  readByUserIds: string[];
  createdAt: string;
}

export interface StoredPeerEvent {
  id: string;
  userId: string;
  kind: 'login' | 'quiz_drill' | 'practice_drill' | 'brainstorm_submit' | 'mock_submit' | 'reading_start';
  subjectId?: string;
  subjectName?: string;
  percentage?: number;
  scoreOver400?: number;
  createdAt: string;
}

export interface StoredAnnouncement {
  id: string;
  title: string;
  body: string;
  authorName: string;
  category?: AnnouncementCategory;
  isPinned?: boolean;
  isImportant?: boolean;
  sourceLabel?: string;
  effectiveDate?: string | null;
  createdAt: string;
}

export interface DatabaseState {
  settings: StoredSettings;
  accessCodes: StoredAccessCode[];
  users: StoredUser[];
  subjects: StoredSubject[];
  lessons: StoredLesson[];
  lessonProgress: StoredLessonProgress[];
  syllabusTopics: StoredSyllabusTopic[];
  syllabusProgress: StoredSyllabusProgress[];
  readingSessions: StoredReadingSession[];
  aiTutorMessages: StoredAiTutorMessage[];
  quizzes: StoredQuiz[];
  quizQuestions: StoredQuizQuestion[];
  quizAttempts: StoredQuizAttempt[];
  channels: StoredChannel[];
  messages: StoredMessage[];
  tutorialSessions: StoredTutorialSession[];
  assignments: StoredAssignment[];
  mockQuestions: StoredMockQuestion[];
  mockPapers: StoredMockPaper[];
  mockAttempts: StoredMockAttempt[];
  weeklyLeaderboards: StoredWeeklyLeaderboard[];
  biblePassages: StoredBiblePassage[];
  recentPeerEvents?: StoredPeerEvent[];
  notifications: StoredNotification[];
  announcements: StoredAnnouncement[];
  revisionItems?: RevisionItem[];
  flashcardProgressByUser?: Record<string, Record<string, FlashcardProgressRecord>>;
  brainstormingSessions?: BrainstormingSession[];
  classQuestions?: ClassQuestion[];
  revokedTokens: string[];
  prescribedNovel: PrescribedNovelMetadata;
  novelProgressByUser: Record<string, NovelReaderProgress>;
  mistakeNotebookByUser: Record<string, MistakeNotebookItem[]>;
  bookmarkedQuestionsByUser: Record<string, string[]>;
  spacedRepetitionByUser: Record<string, SpacedRepetitionItem[]>;
  topicMasteryByUser: Record<
    string,
    Record<string, { attempts: number; correct: number; lastPracticedAt: string }>
  >;
  processedSyncIds: string[];
  schedulerRuns: Array<{
    id: string;
    taskName: string;
    status: 'ok' | 'caught_up' | 'error';
    message: string;
    ranAt: string;
  }>;
  systemErrors: Array<{
    id: string;
    context: string;
    message: string;
    occurredAt: string;
  }>;
  lastBackupAt: string | null;
  appReleases?: AppReleaseRecord[];
}

export function createDefaultPrescribedNovel(now = new Date().toISOString()): PrescribedNovelMetadata {
  const novel = createWoundsToWingsPrescribedNovel(now);
  return {
    ...novel,
    chapters: novel.chapters.map((ch) => ({
      ...ch,
      title: cleanPlainQuestionText(ch.title),
      summary: cleanPlainQuestionText(ch.summary),
      content: stripUnrenderedMarkdownStars(ch.content),
    })),
  };
}

export function getRecognisedJambSubjects(): StoredSubject[] {
  return [
    {
      id: 'subj-english',
      slug: 'english',
      name: 'Use of English',
      description: 'Compulsory UTME subject covering comprehension, lexis & structure, and oral forms.',
      accentColor: 'emerald',
      isCoreCompulsory: true,
      isEligibleUtme: true,
      sortOrder: 1,
    },
    {
      id: 'subj-math',
      slug: 'mathematics',
      name: 'Mathematics',
      description: 'Number bases, indices, algebra, coordinate geometry, trigonometry, and calculus.',
      accentColor: 'blue',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 2,
    },
    {
      id: 'subj-physics',
      slug: 'physics',
      name: 'Physics',
      description: 'Mechanics, thermal physics, waves & optics, electricity, magnetism, and modern physics.',
      accentColor: 'indigo',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 3,
    },
    {
      id: 'subj-chemistry',
      slug: 'chemistry',
      name: 'Chemistry',
      description: 'Atomic structure, stoichiometry, equilibrium, electrochemistry, metals, and organic chemistry.',
      accentColor: 'amber',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 4,
    },
    {
      id: 'subj-biology',
      slug: 'biology',
      name: 'Biology',
      description: 'Cell biology, plant & animal physiology, genetics, ecology, and evolution.',
      accentColor: 'teal',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 5,
    },
    {
      id: 'subj-government',
      slug: 'government',
      name: 'Government',
      description: 'Elements of government, Nigerian constitutional development, federalism, and international bodies.',
      accentColor: 'slate',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 6,
    },
    {
      id: 'subj-economics',
      slug: 'economics',
      name: 'Economics',
      description: 'Demand & supply, production, market structures, national income, money & banking, and trade.',
      accentColor: 'emerald',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 7,
    },
    {
      id: 'subj-literature',
      slug: 'literature',
      name: 'Literature in English',
      description: 'Literary appreciation, genres, African & non-African prose, drama, and poetry.',
      accentColor: 'indigo',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 8,
    },
    {
      id: 'subj-further-math',
      slug: 'further-mathematics',
      name: 'Further Mathematics',
      description: 'Not on JAMB IBASS UTME subject list (retained only for legacy records).',
      accentColor: 'blue',
      isCoreCompulsory: false,
      isEligibleUtme: false,
      sortOrder: 9,
    },
    {
      id: 'subj-geography',
      slug: 'geography',
      name: 'Geography',
      description: 'Map reading, physical geography, climate & vegetation, population, and regional geography.',
      accentColor: 'teal',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 10,
    },
    {
      id: 'subj-agric',
      slug: 'agricultural-science',
      name: 'Agricultural Science',
      description: 'Soil science, crop & animal production, agricultural ecology, genetics, and farm economics.',
      accentColor: 'emerald',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 11,
    },
    {
      id: 'subj-crs',
      slug: 'crs',
      name: 'Christian Religious Studies',
      description: 'Old & New Testament themes, leadership, faith, parables, and early church epistles.',
      accentColor: 'amber',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 12,
    },
    {
      id: 'subj-commerce',
      slug: 'commerce',
      name: 'Commerce',
      description: 'Trade, business units, banking, insurance, marketing, and consumer protection.',
      accentColor: 'blue',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 13,
    },
    {
      id: 'subj-accounting',
      slug: 'accounting',
      name: 'Principles of Accounting',
      description: 'Double-entry bookkeeping, trial balance, final accounts, partnerships, and company accounts.',
      accentColor: 'slate',
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 14,
    },
  ];
}

interface RawIbassRecord {
  subjectId: string;
  examYear: string;
  section: string;
  title: string;
  subtopics: string[];
  objectives: string[];
  recommendedMinutes: number;
  source: string;
  sourceUrl: string;
  verificationStatus: SyllabusVerificationStatus;
  isOfficialVerified: boolean;
}

export function getInitialSyllabusTopics(): StoredSyllabusTopic[] {
  const ibassPath = path.resolve(process.cwd(), 'server/ibass-syllabus.json');
  const rawJson = fs.readFileSync(ibassPath, 'utf8');
  const parsed = JSON.parse(rawJson) as RawIbassRecord[];

  const perSubjectOrder: Record<string, number> = {};
  return parsed.map((item, idx) => {
    perSubjectOrder[item.subjectId] = (perSubjectOrder[item.subjectId] ?? 0) + 1;
    const slug = item.subjectId.replace('subj-', '');
    return {
      id: `syl-ibass-${slug}-${idx + 1}`,
      subjectId: item.subjectId,
      examYear: item.examYear || 'Latest IBASS Edition (Undated)',
      section: item.section || 'Core Syllabus',
      title: item.title.trim(),
      subtopics: (item.subtopics ?? [])
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && s !== 'NOTE:'),
      objectives: (item.objectives ?? []).map((o) => o.trim()).filter(Boolean),
      recommendedMinutes: item.recommendedMinutes || 45,
      sortOrder: perSubjectOrder[item.subjectId],
      source: item.source,
      sourceUrl: item.sourceUrl,
      verificationStatus: item.verificationStatus ?? 'reference_unverified',
      isOfficialVerified: false,
    };
  });
}

export function getInitialMockQuestions(
  syllabusTopics?: StoredSyllabusTopic[],
): StoredMockQuestion[] {
  const topics = syllabusTopics ?? getInitialSyllabusTopics();
  const rawQuestions = getFullMockBankSeed();

  const mapped = rawQuestions.map((q) => {
    const upgraded = upgradeMockQuestionExplanation(q);
    if (upgraded.syllabusTopicId && topics.some((t) => t.id === upgraded.syllabusTopicId)) {
      return upgraded;
    }
    const targetName = (upgraded.syllabusTopicTitle ?? upgraded.topic).toLowerCase();
    const subjTopics = topics.filter((t) => t.subjectId === upgraded.subjectId);
    const matched =
      subjTopics.find(
        (t) =>
          t.title.toLowerCase().includes(targetName) ||
          targetName.includes(t.title.toLowerCase()),
      ) ?? subjTopics[0];
    return {
      ...upgraded,
      syllabusTopicId: matched?.id ?? null,
      syllabusTopicTitle: matched?.title ?? upgraded.syllabusTopicTitle ?? upgraded.topic,
    };
  });

  const novelQuestions = getWoundsToWingsMockQuestions(topics);
  const existingIds = new Set(mapped.map((q) => q.id));
  for (const nq of novelQuestions) {
    if (!existingIds.has(nq.id)) {
      mapped.push(upgradeMockQuestionExplanation(nq));
    }
  }
  return mapped;
}

export function getDefaultSundayBiblePassages(now = new Date().toISOString()): StoredBiblePassage[] {
  return [
    {
      id: 'bible-1',
      reference: 'Proverbs 16:3',
      passageText: 'Commit to the Lord whatever you do, and he will establish your plans.',
      reflectionNote:
        'Sunday is dedicated to rest, worship, and spiritual renewal. Step back from textbooks today and enter the new week refreshed and focused.',
      scheduledDate: null,
      isActive: true,
      createdAt: now,
    },
    {
      id: 'bible-2',
      reference: 'Philippians 4:13',
      passageText: 'I can do all this through him who gives me strength.',
      reflectionNote:
        'Trust God with your preparation, stay diligent Monday through Saturday, and rest peacefully every Sunday.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-3',
      reference: 'Joshua 1:9',
      passageText:
        'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
      reflectionNote:
        'Approach your upcoming week of UTME studies with courage, clarity, and peace of mind.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-4',
      reference: 'James 1:5',
      passageText:
        'If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.',
      reflectionNote:
        'Ask for divine wisdom and retentive memory as you prepare to master your four subjects.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-5',
      reference: 'Isaiah 40:31',
      passageText:
        'Those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary.',
      reflectionNote:
        'True endurance comes from knowing when to work hard and when to rest in faith.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-6',
      reference: 'Proverbs 3:5–6',
      passageText:
        'Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.',
      reflectionNote:
        'Dedicate your academic goals to God today and walk calmly into the new study week.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-7',
      reference: 'Jeremiah 29:11',
      passageText:
        'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
      reflectionNote:
        'Stay hopeful and disciplined—every consistent hour of study builds toward your future.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-8',
      reference: 'Psalm 119:105',
      passageText: 'Your word is a lamp for my feet, a light on my path.',
      reflectionNote:
        'Let wisdom and integrity guide every choice you make in class, practice, and exams.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-9',
      reference: 'Colossians 3:23',
      passageText:
        'Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.',
      reflectionNote:
        'Excellence is a daily habit. Rest today so you can give your best effort tomorrow.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-10',
      reference: 'Proverbs 4:7',
      passageText:
        'The beginning of wisdom is this: Get wisdom. Though it cost all you have, get understanding.',
      reflectionNote:
        'Seek genuine understanding rather than cramming; comprehension lasts through exam day.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-11',
      reference: '2 Timothy 1:7',
      passageText:
        'For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.',
      reflectionNote:
        'Replace exam anxiety with calm self-discipline and steady daily preparation.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
    {
      id: 'bible-12',
      reference: 'Psalm 121:1–2',
      passageText:
        'I lift up my eyes to the mountains—where does my help come from? My help comes from the Lord, the Maker of heaven and earth.',
      reflectionNote:
        'Pause today to give thanks, recharge your mind, and gather strength for Monday.',
      scheduledDate: null,
      isActive: false,
      createdAt: now,
    },
  ];
}

export function getInitialChannels(): StoredChannel[] {
  const subjects = getRecognisedJambSubjects();
  const list: StoredChannel[] = [
    {
      id: 'chan-general',
      slug: 'general',
      name: 'General Class',
      description:
        'All-member General Class for Sunday Bible reflections, UTME announcements, study motivation, and peer check-ins.',
      subjectId: null,
      isGeneral: true,
      memberIds: [],
    },
  ];
  for (const subj of subjects) {
    list.push({
      id: `chan-${subj.slug}`,
      slug: subj.slug,
      name: `${subj.name} Group`,
      description: `Focused JAMB discussion, Q&A, and 8 PM cooperative tutorials for ${subj.name}.`,
      subjectId: subj.id,
      isGeneral: false,
    });
  }
  return list;
}

export function createInitialDatabaseState(): DatabaseState {
  const now = new Date().toISOString();
  const subjects = getRecognisedJambSubjects();

  const lessons: StoredLesson[] = [
    {
      id: 'les-eng-1',
      subjectId: 'subj-english',
      topic: 'Grammar & Concord',
      title: 'Rules of Subject-Verb Agreement in UTME',
      summary: 'Master compound subjects, proximity concord, collective nouns, and correlative conjunctions tested every year in JAMB.',
      content:
        '# SUBJECT-VERB AGREEMENT (CONCORD)\n\n' +
        '**Subject:** Use of English | **Syllabus Area:** Lexis and Structure\n\n' +
        '**1. Introduction & Core Principle**\n' +
        'Subject-verb agreement (concord) requires a finite verb to match its grammatical subject in number and person. Because examiners often insert long modifying phrases between the subject and the verb, candidates must isolate the true headword before choosing a verb.\n\n' +
        '**2. Compound Subjects Joined by Parenthetical Connectors**\n' +
        'When a singular noun is joined to another noun by "with", "as well as", "together with", "along with", "accompanied by", or "no less than", the verb agrees strictly with the FIRST subject.\n' +
        '• **Worked Example:** "The principal, along with the senior teachers, **is** attending the briefing." (Ignore ", along with the senior teachers," — the core subject is "The principal".)\n\n' +
        '**3. Proximity Concord ("Either...or" and "Neither...nor")**\n' +
        'When two subjects are linked by "either...or", "neither...nor", or "not only...but also", the verb agrees with the noun or pronoun CLOSEST to the verb.\n' +
        '• **Worked Example:** "Neither the coach nor the reserved players **were** ready to concede."\n\n' +
        '**4. Indefinite Pronouns & Collective Nouns**\n' +
        'Indefinite pronouns such as "each", "everyone", "everybody", "someone", "nobody", "anyone", "either", and "neither" always take a singular verb. Collective nouns take a singular verb when acting as one unit and a plural verb when members act individually.',
      materialTitle: 'UTME Concord Quick Reference Sheet',
      materialUrl: 'https://jamb.gov.ng',
      durationMinutes: 20,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: 'les-eng-2',
      subjectId: 'subj-english',
      topic: 'Comprehension & Register',
      title: 'Context Clues & Tone Analysis',
      summary: 'Learn how to deduce unfamiliar vocabulary, grammatical function, and authorial attitude systematically.',
      content:
        '# COMPREHENSION, CONTEXT CLUES & TONE ANALYSIS\n\n' +
        '**Subject:** Use of English | **Syllabus Area:** Comprehension & Register\n\n' +
        '**1. Reading Strategy for Passages**\n' +
        'JAMB comprehension passages assess literal recall, inference, contextual vocabulary, and authorial attitude. Read the passage paragraph by paragraph to map the main claim of each section before inspecting options.\n\n' +
        '**2. Identifying Author Tone & Attitude**\n' +
        'Pay close attention to evaluative adjectives, modal verbs, and contrast markers ("nevertheless", "however", "ironically", "commendable", "touted as"). A contrast between grand promises and modest outcomes signals skepticism or mild irony.\n\n' +
        '**3. Synonym & Antonym Verification Rule**\n' +
        'Always substitute your chosen option directly back into the original sentence in the passage. A valid replacement must match BOTH contextual meaning and exact grammatical category (noun, verb, adjective, or adverb) as well as register.',
      durationMinutes: 18,
      sortOrder: 2,
      createdAt: now,
    },
    {
      id: 'les-math-1',
      subjectId: 'subj-math',
      topic: 'Algebra & Indices',
      title: 'Laws of Indices, Logarithms & Surds',
      summary: 'Step-by-step methods and worked problems on exponential equations, logarithms, and surd rationalization.',
      content:
        '# INDICES, LOGARITHMS AND SURDS\n\n' +
        '**1. Core Index & Logarithm Laws**\n' +
        '• **Multiplication & Division:** aᵐ × aⁿ = aᵐ⁺ⁿ and aᵐ ÷ aⁿ = aᵐ⁻ⁿ\n' +
        '• **Negative & Fractional Powers:** a⁻ⁿ = 1/aⁿ and a^(p/q) = (q√a)ᵖ\n' +
        '• **Logarithm Laws:** log_b(xy) = log_b(x) + log_b(y), log_b(x/y) = log_b(x) − log_b(y), log_b(xᵏ) = k·log_b(x)\n\n' +
        '**2. How to Rationalize Surds**\n' +
        'Multiply both numerator and denominator by the conjugate of the denominator. For a denominator (a − √b), multiply by (a + √b) so the denominator simplifies via difference of squares to a² − b.',
      durationMinutes: 25,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: 'les-math-2',
      subjectId: 'subj-math',
      topic: 'Calculus Basics',
      title: 'Differentiation & Rates of Change',
      summary: 'Step-by-step solutions for gradients of curves, stationary points, and velocity/acceleration problems.',
      content:
        '# DIFFERENTIATION & RATES OF CHANGE\n\n' +
        '**1. Core Differentiation Rules**\n' +
        'For any power term y = a·xⁿ, the derivative is dy/dx = n·a·xⁿ⁻¹. Constants differentiate to zero.\n\n' +
        '**2. Turning Points & Kinematics**\n' +
        'Set dy/dx = 0 to locate stationary points, and test with d²y/dx² (> 0 gives a minimum, < 0 gives a maximum). Velocity v = ds/dt and acceleration a = dv/dt.',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
    },
    {
      id: 'les-phy-1',
      subjectId: 'subj-physics',
      topic: 'Mechanics',
      title: 'Equations of Uniformly Accelerated Motion & Projectiles',
      summary: 'Apply the four SUVAT equations and calculate time of flight, maximum height, and horizontal range.',
      content:
        'Projectile motion combines constant horizontal velocity (u cos θ) with vertical motion under gravity (g ≈ 10 m/s²).\n\n' +
        'Key Projectile Formulas:\n' +
        '• Time of flight: T = (2u sin θ) / g\n' +
        '• Maximum height: H = (u² sin² θ) / (2g)\n' +
        '• Horizontal range: R = (u² sin 2θ) / g (Maximum when θ = 45°).',
      durationMinutes: 24,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: 'les-phy-2',
      subjectId: 'subj-physics',
      topic: 'Electricity',
      title: 'Ohm’s Law, Resistors & Internal Resistance',
      summary: 'Solve series-parallel resistor networks and compute terminal potential difference using E = I(R + r).',
      content:
        'In a closed circuit with a cell of EMF E and internal resistance r connected to external load R:\n' +
        'I = E / (R + r), and terminal p.d. V = IR = E - Ir.\n\n' +
        'For resistors in parallel: 1/R_total = 1/R1 + 1/R2. Total resistance is always smaller than the smallest individual branch.',
      durationMinutes: 20,
      sortOrder: 2,
      createdAt: now,
    },
    {
      id: 'les-chem-1',
      subjectId: 'subj-chemistry',
      topic: 'Stoichiometry & Gas Laws',
      title: 'Mole Concept, Molar Volume & Ideal Gas Calculations',
      summary: 'Convert between mass, moles, Avogadro number, and gas volumes at STP cleanly.',
      content:
        'One mole of any substance contains 6.02 × 10^23 elementary particles.\n\n' +
        '1. Moles from mass: n = mass (g) / molar mass (g/mol)\n' +
        '2. Molar volume at STP: 1 mole of an ideal gas occupies 22.4 dm³ at 273 K and 1 atm.\n' +
        '3. Combined Gas Equation: (P1·V1)/T1 = (P2·V2)/T2 (temperature always in Kelvin!).',
      durationMinutes: 20,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: 'les-chem-2',
      subjectId: 'subj-chemistry',
      topic: 'Acids, Bases & Salts',
      title: 'pH Scale, Indicators & Salt Hydrolysis',
      summary: 'Calculate pH of strong acids/bases and identify acidic, basic, and neutral salts.',
      content:
        'pH = -log10[H+], and pH + pOH = 14 at 25°C.\n\n' +
        '• Salt of strong acid + weak base (e.g. NH4Cl) hydrolyzes to give an acidic solution (pH < 7).\n' +
        '• Salt of weak acid + strong base (e.g. Na2CO3) hydrolyzes to give an alkaline solution (pH > 7).',
      durationMinutes: 18,
      sortOrder: 2,
      createdAt: now,
    },
    {
      id: 'les-bio-1',
      subjectId: 'subj-biology',
      topic: 'Cell Biology',
      title: 'Prokaryotic vs Eukaryotic Cells & Organelle Functions',
      summary: 'Compare plant, animal, and bacterial cells and review osmosis, diffusion, and active transport.',
      content:
        'Eukaryotic cells possess membrane-bound organelles including mitochondria (ATP synthesis), ribosomes (protein synthesis), Golgi apparatus (packaging), and lysosomes.\n\n' +
        'Plant vs Animal Differences:\n' +
        'Plant cells feature a cellulose cell wall, chloroplasts, and a large central vacuole, while animal cells have centrioles and lack cell walls.',
      durationMinutes: 18,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: 'les-bio-2',
      subjectId: 'subj-biology',
      topic: 'Genetics',
      title: 'Mendelian Monohybrid Crosses & Sex-Linked Traits',
      summary: 'Predict F1 and F2 phenotypic ratios and solve blood group & sickle-cell inheritance questions.',
      content:
        'In a heterozygous monohybrid cross (Tt × Tt), the genotypic ratio is 1 TT : 2 Tt : 1 tt, giving a phenotypic ratio of 3 : 1 under complete dominance.\n\n' +
        'Sex-linked traits such as haemophilia and red-green colour blindness are carried on the X chromosome and appear more frequently in males (XY).',
      durationMinutes: 22,
      sortOrder: 2,
      createdAt: now,
    },
    ...getAdvancedUtmeLessons(now),
  ];

  const quizzes: StoredQuiz[] = [
    {
      id: 'quiz-eng-1',
      subjectId: 'subj-english',
      title: 'Use of English — Concord & Lexis Drill',
      description: '5 UTME-standard questions testing subject-verb agreement, idioms, and register.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-math-1',
      subjectId: 'subj-math',
      title: 'Mathematics — Indices, Surds & Algebra CBT',
      description: 'Timed UTME drill covering exponential laws, logarithms, and differentiation.',
      durationMinutes: 12,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-phy-1',
      subjectId: 'subj-physics',
      title: 'Physics — Mechanics & Electricity CBT',
      description: 'Practice projectile motion, Newton’s laws, and circuit calculations.',
      durationMinutes: 12,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-chem-1',
      subjectId: 'subj-chemistry',
      title: 'Chemistry — Stoichiometry & Acids CBT',
      description: 'Core JAMB calculations on moles, gas volumes, and pH.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
    {
      id: 'quiz-bio-1',
      subjectId: 'subj-biology',
      title: 'Biology — Cells & Genetics CBT',
      description: 'Verify mastery of organelle functions, osmosis, and Mendelian ratios.',
      durationMinutes: 10,
      isCbt: true,
      createdAt: now,
    },
  ];

  const quizQuestions: StoredQuizQuestion[] = [
    {
      id: 'qq-eng-1',
      quizId: 'quiz-eng-1',
      questionText: 'The vice-chancellor, together with the deans of faculties, ____ expected at the convocation.',
      options: ['are', 'were', 'is', 'have been'],
      correctIndex: 2,
      explanation: 'When "together with" connects two nouns, the verb agrees with the first subject ("The vice-chancellor"), which is singular.',
      sortOrder: 1,
    },
    {
      id: 'qq-eng-2',
      quizId: 'quiz-eng-1',
      questionText: 'Neither the prefects nor the class captain ____ aware of the timetable change.',
      options: ['were', 'was', 'are', 'have'],
      correctIndex: 1,
      explanation: 'Under proximity concord with "neither...nor", the verb agrees with the nearer subject ("the class captain"), which is singular.',
      sortOrder: 2,
    },
    {
      id: 'qq-eng-3',
      quizId: 'quiz-eng-1',
      questionText: 'Choose the word nearest in meaning to "ephemeral": The fame of the viral video proved ephemeral.',
      options: ['lasting', 'short-lived', 'undeserved', 'worldwide'],
      correctIndex: 1,
      explanation: '"Ephemeral" means lasting for a very short time.',
      sortOrder: 3,
    },
    {
      id: 'qq-eng-4',
      quizId: 'quiz-eng-1',
      questionText: 'It is high time we ____ preparing seriously for the UTME examination.',
      options: ['start', 'started', 'will start', 'have started'],
      correctIndex: 1,
      explanation: 'The expression "It is high time" takes the past tense form of the verb to express an urgent present obligation.',
      sortOrder: 4,
    },
    {
      id: 'qq-eng-5',
      quizId: 'quiz-eng-1',
      questionText: 'No sooner had the invigilator distributed the scripts ____ the bell rang.',
      options: ['when', 'than', 'that', 'while'],
      correctIndex: 1,
      explanation: '"No sooner" always pairs with the correlative conjunction "than".',
      sortOrder: 5,
    },
    {
      id: 'qq-math-1',
      quizId: 'quiz-math-1',
      questionText: 'Evaluate 27^(-2/3).',
      options: ['1/9', '9', '1/3', '-9'],
      correctIndex: 0,
      explanation: '27^(-2/3) = 1 / (27^(2/3)) = 1 / (3^2) = 1/9.',
      sortOrder: 1,
    },
    {
      id: 'qq-math-2',
      quizId: 'quiz-math-1',
      questionText: 'If log10(2) = 0.3010 and log10(3) = 0.4771, find log10(6).',
      options: ['0.1761', '0.7781', '0.6020', '0.9542'],
      correctIndex: 1,
      explanation: 'log10(6) = log10(2 × 3) = log10(2) + log10(3) = 0.3010 + 0.4771 = 0.7781.',
      sortOrder: 2,
    },
    {
      id: 'qq-math-3',
      quizId: 'quiz-math-1',
      questionText: 'Simplify 6 / (√5 - √2).',
      options: ['2(√5 + √2)', '2(√5 - √2)', '3(√5 + √2)', '√5 + √2'],
      correctIndex: 0,
      explanation: 'Multiply top and bottom by (√5 + √2): 6(√5 + √2) / (5 - 2) = 2(√5 + √2).',
      sortOrder: 3,
    },
    {
      id: 'qq-math-4',
      quizId: 'quiz-math-1',
      questionText: 'Find dy/dx if y = 3x^3 - 4x + 7.',
      options: ['9x^2 - 4', '3x^2 - 4', '9x^2 + 7', '6x^2 - 4'],
      correctIndex: 0,
      explanation: 'Differentiating term by term gives 3(3x^2) - 4 + 0 = 9x^2 - 4.',
      sortOrder: 4,
    },
    {
      id: 'qq-math-5',
      quizId: 'quiz-math-1',
      questionText: 'Solve for x: 2^(2x - 1) = 8.',
      options: ['1', '2', '3/2', '4'],
      correctIndex: 1,
      explanation: '8 = 2^3, so 2x - 1 = 3, giving 2x = 4 and x = 2.',
      sortOrder: 5,
    },
    {
      id: 'qq-math-6',
      quizId: 'quiz-math-1',
      questionText: 'If α and β are the roots of 2x² - 5x + 4 = 0, evaluate α² + β².',
      options: ['9/4', '25/4', '17/4', '41/4'],
      correctIndex: 0,
      explanation: 'α + β = 5/2 and αβ = 4/2 = 2. α² + β² = (α + β)² - 2αβ = 25/4 - 4 = 9/4.',
      sortOrder: 6,
    },
    {
      id: 'qq-math-7',
      quizId: 'quiz-math-1',
      questionText: 'Given the 2×2 matrix A = [[3, -2], [1, 4]], find the determinant of 2A.',
      options: ['14', '28', '56', '112'],
      correctIndex: 2,
      explanation: 'det(A) = (3)(4) - (-2)(1) = 14. For a 2×2 matrix, det(2A) = 2² det(A) = 4 × 14 = 56.',
      sortOrder: 7,
    },
    {
      id: 'qq-math-8',
      quizId: 'quiz-math-1',
      questionText: 'A binary operation * on real numbers is defined by a * b = a + b + ab. Find the inverse of 3 under *.',
      options: ['-3/4', '-4/3', '3/4', '-3'],
      correctIndex: 0,
      explanation: 'Identity e satisfies a + e + ae = a => e = 0. Inverse x of 3 satisfies 3 + x + 3x = 0 => 4x = -3 => x = -3/4.',
      sortOrder: 8,
    },
    {
      id: 'qq-math-9',
      quizId: 'quiz-math-1',
      questionText: 'Evaluate the definite integral ∫₁³ (3x² - 4x + 1) dx.',
      options: ['10', '12', '14', '18'],
      correctIndex: 1,
      explanation: 'Antiderivative is x³ - 2x² + x. At x=3: 27 - 18 + 3 = 12; at x=1: 1 - 2 + 1 = 0. Value = 12.',
      sortOrder: 9,
    },
    {
      id: 'qq-math-10',
      quizId: 'quiz-math-1',
      questionText: 'Find the equation of the line through (3, -1) perpendicular to 2x - 4y + 5 = 0.',
      options: ['y + 2x = 5', '2y - x = -5', 'y - 2x = -7', 'y + 2x = 1'],
      correctIndex: 0,
      explanation: 'Gradient of given line is 2/4 = 1/2, so perpendicular gradient is -2. Using y - (-1) = -2(x - 3) gives y + 2x = 5.',
      sortOrder: 10,
    },
    {
      id: 'qq-phy-1',
      quizId: 'quiz-phy-1',
      questionText: 'At what angle of projection does a projectile achieve maximum horizontal range on level ground?',
      options: ['30°', '45°', '60°', '90°'],
      correctIndex: 1,
      explanation: 'Since R = (u² sin 2θ)/g, R is maximum when sin 2θ = 1, meaning 2θ = 90° and θ = 45°.',
      sortOrder: 1,
    },
    {
      id: 'qq-phy-2',
      quizId: 'quiz-phy-1',
      questionText: 'A ball is thrown vertically upward with velocity 20 m/s. Take g = 10 m/s². Find the maximum height reached.',
      options: ['10 m', '20 m', '40 m', '200 m'],
      correctIndex: 1,
      explanation: 'At maximum height v = 0. Using v² = u² - 2gh: 0 = 400 - 20h, so h = 20 m.',
      sortOrder: 2,
    },
    {
      id: 'qq-phy-3',
      quizId: 'quiz-phy-1',
      questionText: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their effective resistance?',
      options: ['9 Ω', '4.5 Ω', '2 Ω', '0.5 Ω'],
      correctIndex: 2,
      explanation: '1/R = 1/6 + 1/3 = 3/6 = 1/2, hence R = 2 Ω.',
      sortOrder: 3,
    },
    {
      id: 'qq-phy-4',
      quizId: 'quiz-phy-1',
      questionText: 'A cell of EMF 2.0 V and internal resistance 1 Ω supplies a 4 Ω resistor. Find the current in the circuit.',
      options: ['0.4 A', '0.5 A', '2.0 A', '8.0 A'],
      correctIndex: 0,
      explanation: 'I = E / (R + r) = 2.0 / (4 + 1) = 2.0 / 5 = 0.4 A.',
      sortOrder: 4,
    },
    {
      id: 'qq-phy-5',
      quizId: 'quiz-phy-1',
      questionText: 'Which physical quantity is the slope of a velocity-time graph?',
      options: ['Displacement', 'Speed', 'Acceleration', 'Momentum'],
      correctIndex: 2,
      explanation: 'The gradient Δv / Δt on a velocity-time graph represents acceleration.',
      sortOrder: 5,
    },
    {
      id: 'qq-phy-6',
      quizId: 'quiz-phy-1',
      questionText: 'A projectile is launched at 40 m/s at 30° to the horizontal. Take g = 10 m/s². Calculate its maximum height.',
      options: ['10 m', '20 m', '40 m', '80 m'],
      correctIndex: 1,
      explanation: 'H = u² sin²30° / (2g) = (1600 × 0.25) / 20 = 400 / 20 = 20 m.',
      sortOrder: 6,
    },
    {
      id: 'qq-phy-7',
      quizId: 'quiz-phy-1',
      questionText: 'A 3 kg wooden block rests on a rough horizontal table with coefficient of static friction μ = 0.4. Take g = 10 m/s². What minimum horizontal force just moves the block?',
      options: ['7.5 N', '12 N', '15 N', '30 N'],
      correctIndex: 1,
      explanation: 'Normal reaction N = mg = 3 × 10 = 30 N. Limiting friction F = μN = 0.4 × 30 = 12 N.',
      sortOrder: 7,
    },
    {
      id: 'qq-phy-8',
      quizId: 'quiz-phy-1',
      questionText: 'A 10 kg mass moving at 6 m/s collides and sticks to a stationary 5 kg mass. Find their common velocity.',
      options: ['2 m/s', '3 m/s', '4 m/s', '12 m/s'],
      correctIndex: 2,
      explanation: 'Conservation of momentum: 10(6) = (10 + 5)v => v = 60 / 15 = 4 m/s.',
      sortOrder: 8,
    },
    {
      id: 'qq-phy-9',
      quizId: 'quiz-phy-1',
      questionText: 'An AC series circuit has R = 6 Ω, X_L = 12 Ω, and X_C = 4 Ω. Calculate the impedance Z.',
      options: ['8 Ω', '10 Ω', '14 Ω', '22 Ω'],
      correctIndex: 1,
      explanation: 'Z = √(R² + (X_L - X_C)²) = √(6² + 8²) = √100 = 10 Ω.',
      sortOrder: 9,
    },
    {
      id: 'qq-phy-10',
      quizId: 'quiz-phy-1',
      questionText: 'A radioactive isotope has a half-life of 4 days. What fraction of a 64 g sample remains undecayed after 16 days?',
      options: ['2 g', '4 g', '8 g', '16 g'],
      correctIndex: 1,
      explanation: 'Number of half-lives n = 16 / 4 = 4. Remaining mass = 64 × (1/2)⁴ = 64 / 16 = 4 g.',
      sortOrder: 10,
    },
    {
      id: 'qq-chem-1',
      quizId: 'quiz-chem-1',
      questionText: 'What volume does 2 moles of oxygen gas occupy at STP? (Molar volume = 22.4 dm³)',
      options: ['11.2 dm³', '22.4 dm³', '44.8 dm³', '67.2 dm³'],
      correctIndex: 2,
      explanation: 'Volume = n × 22.4 dm³ = 2 × 22.4 = 44.8 dm³.',
      sortOrder: 1,
    },
    {
      id: 'qq-chem-2',
      quizId: 'quiz-chem-1',
      questionText: 'How many moles are present in 10 g of CaCO3? (Ca=40, C=12, O=16)',
      options: ['0.1 mol', '0.2 mol', '1.0 mol', '10.0 mol'],
      correctIndex: 0,
      explanation: 'Molar mass of CaCO3 = 40 + 12 + 48 = 100 g/mol. Moles = 10 / 100 = 0.1 mol.',
      sortOrder: 2,
    },
    {
      id: 'qq-chem-3',
      quizId: 'quiz-chem-1',
      questionText: 'What is the pH of a 0.001 M HCl solution?',
      options: ['1', '2', '3', '11'],
      correctIndex: 2,
      explanation: 'HCl is a strong monoprotic acid, so [H+] = 10^-3 M, giving pH = -log10(10^-3) = 3.',
      sortOrder: 3,
    },
    {
      id: 'qq-chem-4',
      quizId: 'quiz-chem-1',
      questionText: 'Which of the following salts dissolves in water to yield an acidic solution?',
      options: ['NaCl', 'CH3COONa', 'NH4Cl', 'Na2CO3'],
      correctIndex: 2,
      explanation: 'NH4Cl is formed from a strong acid (HCl) and a weak base (NH3), so NH4+ hydrolyzes to produce H3O+.',
      sortOrder: 4,
    },
    {
      id: 'qq-chem-5',
      quizId: 'quiz-chem-1',
      questionText: 'In the combined gas law, temperature must always be expressed in which unit?',
      options: ['Celsius', 'Fahrenheit', 'Kelvin', 'Rankine'],
      correctIndex: 2,
      explanation: 'Gas laws use absolute thermodynamic temperature in Kelvin (K = °C + 273).',
      sortOrder: 5,
    },
    {
      id: 'qq-bio-1',
      quizId: 'quiz-bio-1',
      questionText: 'Which organelle is primarily responsible for ATP energy production in eukaryotic cells?',
      options: ['Ribosome', 'Mitochondrion', 'Golgi body', 'Lysosome'],
      correctIndex: 1,
      explanation: 'Mitochondria carry out aerobic cellular respiration to generate ATP.',
      sortOrder: 1,
    },
    {
      id: 'qq-bio-2',
      quizId: 'quiz-bio-1',
      questionText: 'Which structure distinguishes a plant cell from an animal cell?',
      options: ['Plasma membrane', 'Nucleus', 'Cellulose cell wall', 'Endoplasmic reticulum'],
      correctIndex: 2,
      explanation: 'Plant cells have a rigid cellulose cell wall outside the plasma membrane, whereas animal cells do not.',
      sortOrder: 2,
    },
    {
      id: 'qq-bio-3',
      quizId: 'quiz-bio-1',
      questionText: 'In a cross between two heterozygous tall pea plants (Tt × Tt), what is the expected phenotypic ratio?',
      options: ['1:1', '2:1', '3:1', '9:3:3:1'],
      correctIndex: 2,
      explanation: 'The genotypes are 1 TT : 2 Tt : 1 tt, resulting in 3 tall : 1 dwarf.',
      sortOrder: 3,
    },
    {
      id: 'qq-bio-4',
      quizId: 'quiz-bio-1',
      questionText: 'Movement of water molecules across a selectively permeable membrane from higher to lower water potential is called:',
      options: ['Active transport', 'Osmosis', 'Phagocytosis', 'Translocation'],
      correctIndex: 1,
      explanation: 'Osmosis is the passive net diffusion of water across a semi-permeable membrane down a water potential gradient.',
      sortOrder: 4,
    },
    {
      id: 'qq-bio-5',
      quizId: 'quiz-bio-1',
      questionText: 'Haemophilia occurs more frequently in males than females because the gene is:',
      options: ['Autosomal dominant', 'Located on the Y chromosome', 'X-linked recessive', 'Mitochondrial'],
      correctIndex: 2,
      explanation: 'Males have only one X chromosome (XY), so a single recessive allele on their X chromosome expresses the trait.',
      sortOrder: 5,
    },
  ];

  const extraClassic = getAdditionalClassicQuizzes(now);
  quizzes.push(...extraClassic.quizzes);
  quizQuestions.push(...extraClassic.quizQuestions);
  for (let i = 0; i < quizQuestions.length; i++) {
    const qq = quizQuestions[i];
    quizQuestions[i] = {
      ...qq,
      questionText: cleanPlainQuestionText(qq.questionText),
      options: cleanOptionsList(qq.options),
      explanation: cleanPlainQuestionText(qq.explanation),
    };
  }

  const channels = getInitialChannels();

  const messages: StoredMessage[] = [
    {
      id: 'msg-welcome-1',
      channelId: 'chan-general',
      userId: 'system-abbason',
      authorName: 'The Abbason Hub Team',
      authorRole: 'admin',
      content:
        'Welcome to LiftOff Academy! Register your four JAMB subjects, stick to your 3-hour daily reading target, join the 8 PM cooperative tutorials, and sit for the Saturday Mock Exam.',
      isPinned: true,
      createdAt: now,
    },
  ];

  const biblePassages: StoredBiblePassage[] = getDefaultSundayBiblePassages(now);

  const announcements: StoredAnnouncement[] = getDefaultUtmeAnnouncements(now);

  const initialSyllabus = getInitialSyllabusTopics();
  const initialMockQuestions = getInitialMockQuestions(initialSyllabus);
  const subjectNameById = new Map(subjects.map((s) => [s.id, s.name]));
  const completeLessons = attachLessonVideoEmbeds(
    buildCompleteSyllabusLessons(
      initialSyllabus,
      lessons,
      initialMockQuestions,
      now,
      subjectNameById,
    ),
  );

  const todayKey = now.slice(0, 10);

  return {
    settings: {
      whatsappGroupLink: 'https://chat.whatsapp.com/PLACEHOLDER-GROUP-LINK',
      adminWhatsappNumber: 'PLACEHOLDER_ADMIN_NUMBER',
      academyTagline: 'You don’t have to be great to start, but you have to start to be great.',
      jambExamDate: '2027-03-15',
      jambExamWindowStart: '2027-03-15',
      jambExamWindowEnd: '2027-03-25',
      jambExamLabel: '2027 JAMB UTME Examination Window',
      mockScoringConfig: { ...DEFAULT_MOCK_SCORING_CONFIG },
      aiTutorEnabled: true,
      cooperativeTutorialsEnabled: true,
      mockClosingPolicy: 'auto_submit_saved',
    },
    accessCodes: [],
    users: [],
    subjects,
    lessons: completeLessons,
    lessonProgress: [],
    syllabusTopics: initialSyllabus,
    syllabusProgress: [],
    readingSessions: [],
    aiTutorMessages: [],
    quizzes,
    quizQuestions,
    quizAttempts: [],
    channels,
    messages,
    tutorialSessions: [],
    assignments: [],
    mockQuestions: initialMockQuestions,
    mockPapers: [],
    mockAttempts: [],
    weeklyLeaderboards: [],
    biblePassages,
    notifications: [],
    announcements,
    revisionItems: getDefaultRevisionItems(now),
    flashcardProgressByUser: {},
    brainstormingSessions: [createBrainstormingSessionForDate(todayKey, new Date().getDay(), now)],
    classQuestions: [],
    revokedTokens: [],
    prescribedNovel: createDefaultPrescribedNovel(now),
    novelProgressByUser: {},
    mistakeNotebookByUser: {},
    bookmarkedQuestionsByUser: {},
    spacedRepetitionByUser: {},
    topicMasteryByUser: {},
    processedSyncIds: [],
    schedulerRuns: [],
    systemErrors: [],
    lastBackupAt: null,
    appReleases: [],
  };
}
