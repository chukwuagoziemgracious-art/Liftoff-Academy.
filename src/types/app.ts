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
  showOnLeaderboard?: boolean;
  communityDisplayMode?: 'full_name' | 'first_name_only';
  accessActivatedAt?: string | null;
  accessExpiresAt?: string | null;
  accessExpired?: boolean;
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
  reexplanation?: string;
}

export interface LessonVideoEmbed {
  youtubeId: string;
  title: string;
  durationLabel: string;
  durationSeconds?: number;
  channelName: string;
  keyTakeaway?: string;
  summary?: string;
}

export interface Lesson {
  id: string;
  subjectId: string;
  syllabusTopicId?: string | null;
  syllabusTopicTitle?: string;
  topic: string;
  title: string;
  summary: string;
  content: string;
  conceptChecks?: LessonConceptCheck[];
  conceptCheckCount?: number;
  videoEmbed?: LessonVideoEmbed;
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
    lessonId?: string | null;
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
    stepByStepSteps?: string[];
    conceptTip?: string;
  }>;
}

export interface CommunityChannel {
  id: string;
  slug: string;
  name: string;
  description: string;
  subjectId: string | null;
  isGeneral: boolean;
  memberIds?: string[];
  activeTutorial?: {
    id: string;
    topicTitle: string;
    status: 'scheduled' | 'live' | 'completed' | 'ai_unavailable';
    dateKey: string;
  } | null;
}

export interface CommunityMessage {
  id: string;
  channelId: string;
  userId: string;
  authorName: string;
  authorRole: UserRole;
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
  createdAt: string;
}

export interface CommunityMemberTagOption {
  id: string;
  name: string;
  handle: string;
  role: UserRole | 'ai';
  subtitle?: string;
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
  channelId?: string | null;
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

export type MockQuestionVerificationStatus =
  | 'draft'
  | 'generated'
  | 'awaiting_review'
  | 'reviewed'
  | 'approved'
  | 'rejected';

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

export interface MockQualityAuditSummary {
  shortExplanationsCount: number;
  skewedAnswerSubjects: Array<{
    subjectId: string;
    subjectName: string;
    maxOptionShare: number;
  }>;
  sampleIssues: Array<{
    questionId: string;
    subjectName: string;
    issue: string;
  }>;
}

export interface MockCoverageReport {
  generatedAt: string;
  totalQuestions: number;
  approvedQuestions: number;
  pendingReviewQuestions: number;
  draftQuestions?: number;
  generatedQuestions?: number;
  awaitingReviewQuestions?: number;
  reviewedQuestions?: number;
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
  qualityAudit?: MockQualityAuditSummary;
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
  stepByStepSteps?: string[];
  conceptTip?: string;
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
    | 'revision'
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

export type AnnouncementCategory = 'jamb_news' | 'exam_update' | 'deadline' | 'academy';

export interface Announcement {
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

export interface AccessCodeAdminView {
  id: string;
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

export interface StudentAdminView {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  accessActivatedAt?: string | null;
  accessExpiresAt?: string | null;
  accessExpired?: boolean;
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
  emailConfigured?: boolean;
  emailProvider?: 'resend' | 'brevo' | 'smtp' | null;
}

// ==========================================
// PRESCRIBED 2027 NOVEL (WOUNDS TO WINGS)
// ==========================================

export type NovelVerificationStatus = 'verified' | 'needs_review';

export type SubjectSummary = Subject;
export type Quiz = QuizSummary;
export type StudyPlan = StudyPlanSummary;

export interface PrescribedNovelVocabularyItem {
  word: string;
  meaning: string;
  context: string;
  chapterNumber?: number;
  chapterTitle?: string;
}

export interface PrescribedNovelChapter {
  id: string;
  chapterNumber: number;
  title: string;
  content: string;
  summary: string;
  keyEvents: string[];
  themes: string[];
  vocabulary?: PrescribedNovelVocabularyItem[];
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
  vocabulary?: PrescribedNovelVocabularyItem[];
  revisionNotes?: string[];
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

export type WeaknessCategory =
  | 'conceptual_gap'
  | 'calculation_error'
  | 'formula_misuse'
  | 'question_misinterpretation'
  | 'retention_decay';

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
  weaknessCategory?: WeaknessCategory;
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

export interface PracticeLaunchTarget {
  mode: AdaptivePracticeMode;
  subjectId?: string;
  syllabusTopicId?: string;
  topicTitle?: string;
}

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
    stepByStepSteps?: string[];
    conceptTip?: string;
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

export interface WeaknessBreakdownItem {
  category: WeaknessCategory;
  label: string;
  count: number;
  guidance: string;
}

export interface ReadinessEstimateSummary {
  minScore: number;
  maxScore: number;
  projectedMidpoint: number;
  confidence: 'low' | 'medium' | 'high';
  totalEvidenceQuestions: number;
  coveredSubjectsCount: number;
  mockCount: number;
  confidenceReason: string;
  disclaimer: string;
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
  weaknessBreakdown?: WeaknessBreakdownItem[];
  readinessEstimate?: ReadinessEstimateSummary;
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

// ==========================================
// PERSONALISED STUDENT & REAL-TIME ADMIN ANALYTICS
// ==========================================

export interface StudentQuizAttemptSummary {
  id: string;
  quizId: string;
  quizTitle: string;
  subjectId: string;
  subjectName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
}

export interface StudentMockAttemptSummary {
  id: string;
  weekKey: string;
  scoreOver400: number;
  rawCorrect: number;
  totalQuestions: number;
  submittedAt: string;
}

export interface StudentLearningActivityItem {
  id: string;
  type: 'reading' | 'lesson' | 'syllabus' | 'quiz' | 'mock' | 'ai_tutor' | 'assignment' | 'novel';
  title: string;
  subtitle: string;
  timestamp: string;
}

export type AdminPerformanceSegment =
  | 'high_performing'
  | 'on_track'
  | 'struggling'
  | 'falling_behind'
  | 'inactive';

export type AdminInactivityStatus =
  | 'active_today'
  | 'recent'
  | 'at_risk'
  | 'inactive'
  | 'never_started';

export interface AdminStudentActivityEvent {
  id: string;
  type:
    | 'reading'
    | 'lesson'
    | 'syllabus'
    | 'quiz'
    | 'mock'
    | 'ai_tutor'
    | 'tutorial'
    | 'assignment'
    | 'community'
    | 'novel';
  title: string;
  detail: string;
  timestamp: string;
}

export interface AdminStudentPerformanceReport {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  accessActivatedAt?: string | null;
  accessExpiresAt?: string | null;
  accessExpired?: boolean;
  selectedSubjectIds: string[];
  selectedSubjectNames: string[];
  subjectsLocked: boolean;
  pendingSubjectChangeRequest: string[] | null;
  hasPendingRecovery: boolean;

  // Activity & Inactivity
  lastActiveAt: string | null;
  daysInactive: number;
  isActiveToday: boolean;
  inactivityStatus: AdminInactivityStatus;
  recentActivities: AdminStudentActivityEvent[];

  // Attendance
  activeStudyDays: number;
  daysMeetingGoal: number;
  weeklyActiveDays: number;
  tutorialsParticipated: number;
  tutorialsHeldTotal: number;
  assignmentsSubmitted: number;
  assignmentsTotal: number;
  mocksAttended: number;
  mocksAvailable: number;
  aiTutorQuestionsCount: number;
  communityMessagesCount: number;

  // Study Time
  todayReadingMinutes: number;
  weeklyReadingHours: number;
  totalReadingHours: number;
  streakDays: number;
  missedDays: number;
  consistencyPercentage: number;

  // Progress
  completedLessons: number;
  totalRegisteredLessons: number;
  lessonCompletionPct: number;
  completedTopics: number;
  totalRegisteredTopics: number;
  syllabusCompletionPct: number;
  novelChaptersBookmarked: number;
  novelScrollPercent: number;

  // Test Scores
  quizzesTaken: number;
  averageQuizScore: number | null;
  latestQuizScore: number | null;
  bestQuizScore: number | null;
  mockAttemptsCount: number;
  latestMockScoreOver400: number | null;
  bestMockScoreOver400: number | null;
  recentTestScores: Array<{
    id: string;
    kind: 'quiz' | 'mock' | 'assignment';
    title: string;
    scoreLabel: string;
    percentage: number;
    completedAt: string;
  }>;
  readinessEstimate: ReadinessEstimateSummary;

  // Topic Mastery, Strengths & Weaknesses
  overallTopicMasteryPct: number | null;
  subjectMastery: LearningAnalyticsSummary['subjectMastery'];
  strongTopics: TopicMasterySummary[];
  weakTopics: TopicMasterySummary[];
  weaknessBreakdown: WeaknessBreakdownItem[];
  unmasteredMistakesCount: number;
  dueSpacedRepetitionCount: number;
  strengthsSummary: string[];
  weaknessesSummary: string[];

  // Performance Segment & Actionable Insights
  performanceSegment: AdminPerformanceSegment;
  performanceScore: number;
  segmentReasons: string[];
  actionableInsights: string[];
}

export interface AdminAnalyticsCohortSummary {
  generatedAt: string;
  totalStudents: number;
  activeTodayCount: number;
  highPerformingCount: number;
  onTrackCount: number;
  strugglingCount: number;
  fallingBehindCount: number;
  inactiveCount: number;
  pendingSubjectRequestsCount: number;
  avgStudyHours: number;
  avgConsistencyPct: number;
  avgTestScorePct: number | null;
  avgMockScoreOver400: number | null;
  avgProgressPct: number;
  totalQuizAttempts: number;
  totalMockAttempts: number;
  cohortWeakTopics: Array<{
    topicId: string;
    topicTitle: string;
    subjectName: string;
    avgAccuracy: number;
    studentCount: number;
  }>;
  cohortInsights: string[];
  students: AdminStudentPerformanceReport[];
}

export type AppReleaseStorageType = 'external_url' | 'server_local' | 'supabase_storage';

export interface AppReleaseRecord {
  id: string;
  versionCode: number;
  versionName: string;
  releaseNotes: string;
  mandatory: boolean;
  minSupportedVersionCode: number;
  downloadUrl: string;
  storageType: AppReleaseStorageType;
  storagePath?: string | null;
  sha256: string;
  fileSizeBytes: number | null;
  isActive: boolean;
  publishedBy: string;
  publishedAt: string;
}

export interface AppUpdateCheckResponse {
  updateAvailable: boolean;
  mandatory: boolean;
  currentVersionCode: number;
  latestRelease: Omit<AppReleaseRecord, 'storagePath' | 'publishedBy' | 'isActive'> | null;
}

// ==========================================
// VISUAL STICKY NOTES & FLASHCARDS
// ==========================================

export type RevisionItemType = 'formula' | 'note' | 'flashcard';
export type FlashcardMasteryStatus = 'new' | 'learning' | 'mastered';
export type StickyNoteColor = 'amber' | 'sky' | 'emerald' | 'rose' | 'violet' | 'teal';
export type StickyDiagramKind =
  | 'right_triangle'
  | 'cube_3d'
  | 'exp_curve'
  | 'sine_wave'
  | 'coord_box'
  | 'circle_centre'
  | 'projectile_arc'
  | 'series_parallel'
  | 'converging_lens'
  | 'half_life_decay'
  | 'ph_scale'
  | 'electrolysis_cell'
  | 'equilibrium_shift'
  | 'periodic_arrows'
  | 'osmosis_cell'
  | 'punnett_square'
  | 'nitrogen_cycle'
  | 'heart_chambers'
  | 'supply_demand'
  | 'cost_curves_mc_ac'
  | 'contours_valley'
  | 'ruminant_stomach'
  | 't_account';

export interface RevisionItem {
  id: string;
  subjectId: string;
  subjectName?: string;
  type: RevisionItemType;
  topic: string;
  title: string;
  summary: string;
  formulaExpression?: string;
  variablesNote?: string;
  examTrap?: string;
  flashcardFront?: string;
  flashcardBack?: string;
  memoryHook?: string;
  stickyColor?: StickyNoteColor;
  visualCue?: string;
  diagramKind?: StickyDiagramKind;
  difficulty?: 'core' | 'high_yield' | 'tricky';
  createdAt: string;
}

export interface FlashcardProgressRecord {
  itemId: string;
  status: FlashcardMasteryStatus;
  reviewCount: number;
  updatedAt: string;
}

export interface StepByStepExplanationResult {
  steps: string[];
  keyConcept: string;
  whyOtherOptionsFail?: string;
  examTip: string;
  source: 'ai' | 'structured';
}

// ==========================================
// GENERAL CLASS ENGAGEMENT (BRAINSTORMING & Q&A)
// ==========================================

export interface BrainstormingResponse {
  id: string;
  userId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  upvotes: string[];
  isHighlighted?: boolean;
  createdAt: string;
}

export interface BrainstormingMcqQuestion {
  id: string;
  questionText: string;
  options: [string, string, string, string];
  correctIndex?: number;
  explanation?: string;
  topic?: string;
}

export interface BrainstormingAttempt {
  userId: string;
  studentName: string;
  startedAt: string;
  mustEndAt: string;
  answers: Record<string, number>;
  submittedAt: string | null;
  score: number | null;
  totalQuestions: number;
  durationSeconds?: number;
}

export interface BrainstormingRankingEntry {
  rank?: number;
  userId: string;
  studentName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds?: number;
}

export interface BrainstormingSession {
  id: string;
  dateKey: string;
  subjectId: string;
  subjectName: string;
  title: string;
  prompt: string;
  guidancePoints: string[];
  mode?: 'mcq_timed' | 'discussion';
  durationMinutes?: number;
  opensAt?: string;
  closesAt?: string;
  questions?: BrainstormingMcqQuestion[];
  questionCount?: number;
  attemptsByUser?: Record<string, BrainstormingAttempt>;
  myAttempt?: BrainstormingAttempt | null;
  rankings?: BrainstormingRankingEntry[];
  gradedAt?: string | null;
  resultsPostedToGroup?: boolean;
  status: 'live' | 'closed';
  responses: BrainstormingResponse[];
  summaryNote?: string;
  createdAt: string;
}

export interface ClassQuestionAnswer {
  id: string;
  userId: string;
  authorName: string;
  authorRole: UserRole;
  body: string;
  upvotes: string[];
  isAccepted?: boolean;
  createdAt: string;
}

export interface ClassQuestion {
  id: string;
  subjectId: string;
  subjectName: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  answers: ClassQuestionAnswer[];
  isResolved: boolean;
  createdAt: string;
}

