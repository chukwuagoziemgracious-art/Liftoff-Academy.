export type UserRole = 'student' | 'admin';

export type MockClosingPolicy = 'auto_submit_saved' | 'exclude_incomplete';

export type SyllabusVerificationStatus = 'verified' | 'reference_unverified' | 'rejected';

export interface MockScoringConfig {
  englishQuestionCount: number;
  subjectQuestionCount: number;
  subjectMaxScore: number;
  durationMinutes: number;
  negativeMarking: boolean;
}

export interface PublicSettings {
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
  isWhatsappConfigured: boolean;
  supabaseConfigured: boolean;
  aiApiKeyConfigured: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  selectedSubjectIds: string[];
  subjectsLocked: boolean;
  pendingSubjectChangeRequest?: string[] | null;
  availableReadingMinutes: number;
  preferredReadingTimes: string[];
  notificationsEnabled: boolean;
  createdAt: string;
}

export interface Subject {
  id: string;
  slug: string;
  name: string;
  description: string;
  accentColor: string;
  sortOrder: number;
  isCoreCompulsory?: boolean;
  isEligibleUtme?: boolean;
  lessonCount?: number;
  completedCount?: number;
}

export interface LessonConceptCheck {
  id: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  subjectId: string;
  syllabusTopicId?: string | null;
  topic: string;
  title: string;
  summary: string;
  content: string;
  conceptChecks?: LessonConceptCheck[];
  materialTitle?: string;
  materialUrl?: string;
  durationMinutes: number;
  sortOrder: number;
  createdAt: string;
  completed?: boolean;
}

export interface SyllabusTopic {
  id: string;
  subjectId: string;
  subjectName?: string;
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
  completed?: boolean;
}

export interface PlannerDayItem {
  date: string;
  dayLabel: string;
  isSunday: boolean;
  topics: Array<{
    topicId: string;
    subjectId: string;
    subjectName: string;
    examYear: string;
    section: string;
    title: string;
    subtopics: string[];
    objectives: string[];
    recommendedMinutes: number;
    source: string;
    sourceUrl: string;
    verificationStatus: SyllabusVerificationStatus;
    completed: boolean;
    practiceQuizId: string | null;
  }>;
}

export interface StudyPlanSummary {
  jambExamDate: string | null;
  jambExamWindowStart: string | null;
  jambExamWindowEnd: string | null;
  jambExamLabel: string;
  daysUntilExam: number | null;
  remainingStudyDays: number;
  totalRequiredTopics: number;
  completedTopicsCount: number;
  remainingTopicsCount: number;
  officialVerifiedTopicsCount: number;
  completedVerifiedTopicsCount: number;
  officialCompletionPercentage: number;
  referenceTopicsCount: number;
  completedReferenceTopicsCount: number;
  dailyTopicTarget: number;
  weeklyTopicTarget: number;
  expectedCompletionDate: string | null;
  syllabusComplete: boolean;
  schedule: PlannerDayItem[];
}

export interface ReadingSessionActive {
  id: string;
  subjectId: string;
  startedAt: string;
  pausedAt: string | null;
  accumulatedSeconds: number;
}

export interface ReadingStats {
  dailyTargetMinutes: number;
  todaySeconds: number;
  remainingTodaySeconds: number;
  weeklySeconds: number;
  totalHours: number;
  streakDays: number;
  missedDays: number;
  consistencyPercentage: number;
  activeSession: ReadingSessionActive | null;
  recentLogs: Array<{
    id: string;
    subjectId: string;
    subjectName: string;
    durationSeconds: number;
    endedAt: string;
  }>;
  encouragement: string;
}

export interface AiTutorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  subjectName?: string;
  topicTitle?: string;
  createdAt: string;
}

export interface AiServiceStatus {
  available: boolean;
  reason?: 'admin_disabled' | 'api_key_missing' | 'upstream_error';
  message: string;
}

export interface QuizQuestionPublic {
  id: string;
  quizId: string;
  questionText: string;
  options: [string, string, string, string];
  sortOrder: number;
}

export interface QuizQuestionFull extends QuizQuestionPublic {
  correctIndex: number;
  explanation: string;
}

export interface QuizSummary {
  id: string;
  subjectId: string;
  subjectName?: string;
  title: string;
  description: string;
  durationMinutes: number;
  isCbt: boolean;
  questionCount: number;
  createdAt: string;
  bestScore?: number | null;
}

export interface QuizAttemptResult {
  id: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
  breakdown: Array<{
    questionId: string;
    questionText: string;
    options: [string, string, string, string];
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    explanation: string;
  }>;
}

export interface CommunityChannel {
  id: string;
  slug: string;
  name: string;
  description: string;
  subjectId: string | null;
  isGeneral: boolean;
}

export interface CommunityMessage {
  id: string;
  channelId: string;
  userId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  isPinned: boolean;
  createdAt: string;
}

export interface TutorialMessage {
  id: string;
  authorName: string;
  authorRole: 'ai' | 'student' | 'admin';
  content: string;
  stageTag?: string;
  createdAt: string;
}

export interface CooperativeTutorialSession {
  id: string;
  dateKey: string;
  dayOfWeek: string;
  subjectId: string;
  subjectName: string;
  topicTitle: string;
  status: 'scheduled' | 'live' | 'completed' | 'ai_unavailable';
  statusNote: string;
  messages: TutorialMessage[];
  assignmentId: string | null;
  startedAt: string;
}

export interface DailyAssignmentQuestion {
  id: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex?: number;
  explanation?: string;
}

export interface DailyAssignment {
  id: string;
  tutorialId: string;
  subjectId: string;
  subjectName: string;
  title: string;
  dueAt: string;
  reviewStatus: 'pending_review' | 'approved_published';
  questions: DailyAssignmentQuestion[];
  mySubmission?: {
    score: number;
    totalQuestions: number;
    submittedAt: string;
    answers: number[];
  } | null;
  rankings?: Array<{
    studentName: string;
    score: number;
    totalQuestions: number;
  }>;
}

export type MockQuestionSourceLabel =
  | 'liftoff_original_practice'
  | 'verified_past_question'
  | 'admin_authored'
  | 'ai_assisted_verified'
  | 'practice_bank';

export type MockQuestionVerificationStatus = 'approved' | 'pending_review' | 'rejected';

export interface MockBankQuestion {
  id: string;
  subjectId: string;
  subjectName?: string;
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
  createdAt: string;
}

export interface MockTopicCoverageItem {
  topicId: string;
  topicTitle: string;
  section: string;
  totalQuestions: number;
  approvedQuestions: number;
  pendingQuestions: number;
  needsMore: boolean;
}

export interface MockSubjectCoverageSummary {
  subjectId: string;
  subjectName: string;
  targetMinimum: number;
  totalQuestions: number;
  approvedQuestions: number;
  pendingReviewQuestions: number;
  rejectedQuestions: number;
  liftoffOriginalCount: number;
  verifiedPastCount: number;
  humanReviewedCount: number;
  totalTopics: number;
  coveredTopicsCount: number;
  uncoveredTopicsCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  calculationCount: number;
  uncoveredTopics: Array<{ topicId: string; topicTitle: string }>;
  topics: MockTopicCoverageItem[];
}

export interface MockCoverageReport {
  generatedAt: string;
  totalQuestions: number;
  approvedQuestions: number;
  pendingReviewQuestions: number;
  rejectedQuestions: number;
  humanReviewedQuestions: number;
  unlinkedQuestionsCount: number;
  duplicateCount: number;
  duplicates: Array<{
    subjectId: string;
    subjectName: string;
    questionText: string;
    questionIds: string[];
  }>;
  bySubject: MockSubjectCoverageSummary[];
}

export interface MockSubjectCountStatus {
  subjectId: string;
  subjectName: string;
  count: number;
  target: number;
}

export interface MockExamReviewItem {
  id: string;
  subjectId: string;
  subjectName: string;
  questionText: string;
  options: [string, string, string, string];
  selectedIndex: number | null;
  correctIndex: number;
  explanation: string;
}

export interface MockExamStatus {
  weekKey: string;
  examDateLabel: string;
  isSaturdayWindowOpen: boolean;
  windowMessage: string;
  combinationKey: string;
  subjectNames: string[];
  subjectCounts: MockSubjectCountStatus[];
  paperApproved: boolean;
  questionCount: number;
  expectedTotalQuestions: number;
  durationMinutes: number;
  resultsReleased: boolean;
  scoringNotice: string;
  activeAttempt: {
    id: string;
    startedAt: string;
    mustEndAt: string;
    remainingSeconds: number;
    savedAnswers: Record<string, number>;
    questions: Array<{
      id: string;
      subjectId: string;
      subjectName: string;
      topic: string;
      questionText: string;
      options: [string, string, string, string];
    }>;
  } | null;
  completedAttempt: {
    id: string;
    scoreOver400: number | null;
    rawCorrect: number | null;
    totalQuestions: number;
    subjectBreakdown: Array<{
      subjectId: string;
      subjectName: string;
      correct: number;
      total: number;
      scoreOver100: number;
    }>;
    submittedAt: string;
  } | null;
  reviewQuestions?: MockExamReviewItem[];
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  combinationLabel: string;
  subjectScores: Array<{
    subjectId: string;
    subjectName: string;
    scoreOver100: number;
  }>;
  scoreOver400: number;
  submittedAt: string;
}

export interface WeeklyLeaderboard {
  weekKey: string;
  examDateLabel: string;
  isPublished: boolean;
  scoringNotice: string;
  entries: LeaderboardEntry[];
  myPosition: LeaderboardEntry | null;
}

export interface BiblePassage {
  id: string;
  reference: string;
  passageText: string;
  reflectionNote: string;
  scheduledDate: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  type:
    | 'reading_reminder'
    | 'reading_target'
    | 'tutorial'
    | 'assignment'
    | 'mock_exam'
    | 'announcement'
    | 'system';
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  authorName: string;
  createdAt: string;
}

export interface AccessCodeAdminView {
  id: string;
  codePreview: string;
  codePlaintext?: string;
  label: string;
  maxUses: number;
  usesCount: number;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface StudentAdminView {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  selectedSubjectIds: string[];
  selectedSubjectNames: string[];
  subjectsLocked: boolean;
  pendingSubjectChangeRequest: string[] | null;
  completedLessons: number;
  completedTopics: number;
  totalReadingHours: number;
  consistencyPercentage: number;
  quizzesTaken: number;
  averageScore: number | null;
  hasPendingRecovery: boolean;
}

export interface IntegrationStatus {
  storageMode: 'supabase' | 'local';
  supabaseBackendConfigured: boolean;
  supabaseRealtimeConfigured: boolean;
  adminPasscodeEnvConfigured: boolean;
  adminAccountClaimed: boolean;
  whatsappGroupConfigured: boolean;
  whatsappNumberConfigured: boolean;
  aiApiKeyConfigured: boolean;
  aiTutorEnabled: boolean;
  jambExamDateConfigured: boolean;
}

// ==========================================
// PRESCRIBED 2027 NOVEL (WOUNDS TO WINGS)
// ==========================================

export type NovelVerificationStatus = 'verified' | 'needs_review';

export type SubjectSummary = Subject;
export type Quiz = QuizSummary;
export type StudyPlan = StudyPlanSummary;

export interface PrescribedNovelChapter {
  id: string;
  chapterNumber: number;
  title: string;
  content: string;
  summary: string;
  keyEvents: string[];
  themes: string[];
  charactersPresent?: string[];
  charactersMentioned?: string[];
  examFocusNotes?: string;
  estimatedMinutes?: number;
  audioUrl?: string;
  sourceLabel?: string;
  verificationStatus: NovelVerificationStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface PrescribedNovelCharacter {
  id?: string;
  name: string;
  role: string;
  traits: string;
  relationships?: string;
  significance?: string;
  verificationStatus?: NovelVerificationStatus;
}

export interface PrescribedNovelMetadata {
  title: string;
  author: string;
  examYear: string;
  examScope?: string;
  subjectId: string;
  hasAuthorizedFullText: boolean;
  importNotice: string;
  sourceNotice?: string;
  officialSummary?: string;
  mockTargetQuestions: number;
  chapters: PrescribedNovelChapter[];
  characters: PrescribedNovelCharacter[];
  coreThemes: Array<{
    title: string;
    description?: string;
    explanation?: string;
    verificationStatus?: NovelVerificationStatus;
  }>;
  settingsList: Array<
    string | { place: string; significance: string; verificationStatus?: NovelVerificationStatus }
  >;
  updatedAt: string;
}

export type PrescribedNovel = PrescribedNovelMetadata;

export interface NovelReaderProgress {
  lastChapterId: string | null;
  scrollPercent: number;
  scrollPercentByChapter?: Record<string, number>;
  completedChapterIds?: string[];
  bookmarkedChapterIds: string[];
  notesByChapter: Record<string, string>;
  updatedAt: string;
}

// ==========================================
// MISTAKE NOTEBOOK, SPACED REPETITION & ADAPTIVE PRACTICE
// ==========================================

export interface MistakeNotebookItem {
  questionId: string;
  subjectId: string;
  subjectName?: string;
  syllabusTopicId?: string | null;
  topic: string;
  questionText: string;
  options: [string, string, string, string];
  lastSelectedIndex: number | null;
  correctIndex: number;
  explanation: string;
  missCount: number;
  mastered: boolean;
  lastMissedAt: string;
  nextReviewAt: string;
}

export interface SpacedRepetitionItem {
  questionId: string;
  subjectId: string;
  syllabusTopicId?: string | null;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
  lastReviewedAt: string;
}

export type AdaptivePracticeMode =
  | 'weak_areas'
  | 'topic'
  | 'spaced_repetition'
  | 'mistakes'
  | 'progressive'
  | 'novel';

export interface AdaptivePracticeQuestion {
  id: string;
  subjectId: string;
  subjectName: string;
  syllabusTopicId?: string | null;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionText: string;
  options: [string, string, string, string];
  correctIndex?: number;
  explanation?: string;
  isBookmarked?: boolean;
}

export interface AdaptivePracticeResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  breakdown: Array<{
    questionId: string;
    subjectId: string;
    topic: string;
    questionText: string;
    options: [string, string, string, string];
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    explanation: string;
  }>;
}

export interface TopicMasterySummary {
  topicId: string;
  topicTitle: string;
  subjectId: string;
  subjectName: string;
  attempts: number;
  correct: number;
  accuracy: number;
}

export interface LearningAnalyticsSummary {
  dueSpacedRepetitionCount: number;
  unmasteredMistakesCount: number;
  bookmarkedCount: number;
  subjectMastery: Array<{
    subjectId: string;
    subjectName: string;
    questionsAttempted: number;
    accuracy: number | null;
    syllabusCompleted: number;
    syllabusTotal: number;
  }>;
  weakTopics: TopicMasterySummary[];
  strongTopics: TopicMasterySummary[];
  mockHistory: Array<{
    weekKey: string;
    scoreOver400: number;
    rawCorrect: number;
    totalQuestions: number;
    submittedAt: string;
  }>;
  urgentRecommendations: string[];
}

// ==========================================
// OFFLINE & ADMIN HEALTH
// ==========================================

export type OfflineSyncAction =
  | {
      syncId: string;
      timestamp?: string;
      type: 'lesson_complete';
      lessonId: string;
      completed: boolean;
    }
  | {
      syncId: string;
      timestamp?: string;
      type: 'syllabus_complete';
      topicId: string;
      completed: boolean;
    }
  | {
      syncId: string;
      timestamp?: string;
      type: 'reading_log';
      subjectId: string;
      durationSeconds: number;
      dateKey: string;
    }
  | {
      syncId: string;
      timestamp?: string;
      type: 'practice_result';
      outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }>;
    }
  | {
      syncId: string;
      timestamp?: string;
      type: 'novel_progress';
      lastChapterId: string | null;
      scrollPercent: number;
      bookmarkedChapterIds: string[];
      notesByChapter: Record<string, string>;
    };

export interface AdminSystemHealth {
  storageMode: 'supabase' | 'local';
  dbFileSizeBytes: number;
  lastBackupAt: string | null;
  pendingQuestionsCount: number;
  pendingAssignmentsCount: number;
  pendingSubjectRequestsCount: number;
  schedulerRuns: Array<{
    id: string;
    taskName: string;
    status: 'ok' | 'caught_up' | 'error';
    message: string;
    ranAt: string;
  }>;
  recentErrors: Array<{
    id: string;
    context: string;
    message: string;
    occurredAt: string;
  }>;
}


