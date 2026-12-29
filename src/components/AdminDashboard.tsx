import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Download,
  HardDrive,
  KeyRound,
  Megaphone,
  Plus,
  RefreshCw,
  Settings,
  Sparkles,
  Sun,
  Trash2,
  Trophy,
  Upload,
} from 'lucide-react';
import { apiRequest, ApiError, getSessionToken, resolveApiUrl } from '../lib/api';
import { AdminAnalyticsSection } from './AdminAnalyticsSection';
import { AdminAppUpdatesSection } from './AdminAppUpdatesSection';
import { LeaderboardCardGenerator } from './LeaderboardCardGenerator';
import type {
  AccessCodeAdminView,
  AdminAnalyticsCohortSummary,
  AdminSystemHealth,
  Announcement,
  AnnouncementCategory,
  BiblePassage,
  CooperativeTutorialSession,
  DailyAssignment,
  IntegrationStatus,
  Lesson,
  MockBankQuestion,
  MockClosingPolicy,
  MockCoverageReport,
  MockQuestionSourceLabel,
  MockQuestionVerificationStatus,
  MockScoringConfig,
  MockSubjectCountStatus,
  NovelVerificationStatus,
  PrescribedNovel,
  PublicSettings,
  QuizSummary,
  Subject,
  SyllabusTopic,
  SyllabusVerificationStatus,
  WeeklyLeaderboard,
} from '../types/app';

type AdminTab =
  | 'overview'
  | 'codes'
  | 'students'
  | 'curriculum'
  | 'syllabus'
  | 'quizzes'
  | 'tutorials'
  | 'mocks'
  | 'novel'
  | 'sunday'
  | 'announcements'
  | 'updates'
  | 'settings'
  | 'health';

interface AdminMockPaperView {
  id: string;
  weekKey: string;
  combinationKey: string;
  subjectNames: string[];
  questionIds: string[];
  subjectCounts?: MockSubjectCountStatus[];
  expectedTotalQuestions?: number;
  durationMinutes: number;
  isApproved: boolean;
}

interface AdminDashboardProps {
  onSettingsUpdated: () => void;
  onOpenCommunity: () => void;
}

export function AdminDashboard({ onSettingsUpdated, onOpenCommunity }: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [loading, setLoading] = useState(true);
  const [overviewLoaded, setOverviewLoaded] = useState(false);
  const [tabRefreshing, setTabRefreshing] = useState(false);
  const [tabLoading, setTabLoading] = useState<AdminTab | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const loadedTabsRef = useRef<Set<string>>(new Set());

  // Overview
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeAccessCodes: 0,
    totalSubjects: 0,
    totalLessons: 0,
    totalQuizzes: 0,
    totalAnnouncements: 0,
    totalSyllabusTopics: 0,
    totalMockQuestions: 0,
  });
  const [integrations, setIntegrations] = useState<IntegrationStatus | null>(null);

  // Access codes
  const [codes, setCodes] = useState<AccessCodeAdminView[]>([]);
  const [codeBusy, setCodeBusy] = useState(false);
  const [newCodePlaintext, setNewCodePlaintext] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [codeLabel, setCodeLabel] = useState('JAMB Student Access');
  const [codeMaxUses, setCodeMaxUses] = useState(1);
  const [codeExpiryHours, setCodeExpiryHours] = useState<string>('');

  // Students & Subject Corrections
  const [cohortAnalytics, setCohortAnalytics] = useState<AdminAnalyticsCohortSummary | null>(null);
  const [catalogSubjects, setCatalogSubjects] = useState<Subject[]>([]);
  const [issuedRecovery, setIssuedRecovery] = useState<{
    studentName: string;
    recoveryCode: string;
    emailedTo?: string | null;
  } | null>(null);

  // Curriculum
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [subjName, setSubjName] = useState('');
  const [subjDesc, setSubjDesc] = useState('');
  const [lesSubjectId, setLesSubjectId] = useState('');
  const [lesTopic, setLesTopic] = useState('');
  const [lesTitle, setLesTitle] = useState('');
  const [lesSummary, setLesSummary] = useState('');
  const [lesContent, setLesContent] = useState('');
  const [lesMaterialTitle, setLesMaterialTitle] = useState('');
  const [lesMaterialUrl, setLesMaterialUrl] = useState('');
  const [lesDuration, setLesDuration] = useState(20);

  // Syllabus Manager
  const [syllabusTopics, setSyllabusTopics] = useState<SyllabusTopic[]>([]);
  const [sylSubjectId, setSylSubjectId] = useState('');
  const [sylExamYear, setSylExamYear] = useState('2027');
  const [sylSection, setSylSection] = useState('');
  const [sylTitle, setSylTitle] = useState('');
  const [sylSubtopicsText, setSylSubtopicsText] = useState('');
  const [sylObjectivesText, setSylObjectivesText] = useState('');
  const [sylMinutes, setSylMinutes] = useState(45);
  const [sylSource, setSylSource] = useState('JAMB Official IBASS');
  const [sylSourceUrl, setSylSourceUrl] = useState('https://ibass.jamb.gov.ng/');
  const [sylVerificationStatus, setSylVerificationStatus] =
    useState<SyllabusVerificationStatus>('reference_unverified');
  const [sylFilterSubject, setSylFilterSubject] = useState('all');
  const [sylFilterStatus, setSylFilterStatus] = useState<'all' | SyllabusVerificationStatus>('all');
  const [bulkVerifyYear, setBulkVerifyYear] = useState('2027');
  const [showReplaceSyllabus, setShowReplaceSyllabus] = useState(false);
  const [replaceJsonText, setReplaceJsonText] = useState('');
  const [replaceMarkVerified, setReplaceMarkVerified] = useState(true);
  const [editingTopicId, setEditingTopicId] = useState<string | null>(null);
  const [editTopicTitle, setEditTopicTitle] = useState('');
  const [editTopicSection, setEditTopicSection] = useState('');
  const [editTopicYear, setEditTopicYear] = useState('');

  // Quizzes
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [quizSubjectId, setQuizSubjectId] = useState('');
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDesc, setQuizDesc] = useState('');
  const [quizDuration, setQuizDuration] = useState(15);
  const [qTargetQuizId, setQTargetQuizId] = useState('');
  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrectIndex, setQCorrectIndex] = useState(0);
  const [qExplanation, setQExplanation] = useState('');

  // Tutorials & Assignments
  const [tutorialSessions, setTutorialSessions] = useState<CooperativeTutorialSession[]>([]);
  const [assignments, setAssignments] = useState<DailyAssignment[]>([]);
  const [trigSubjectId, setTrigSubjectId] = useState('');
  const [trigTopicTitle, setTrigTopicTitle] = useState('');

  // Mock Exam Bank, Coverage Report & Leaderboard
  const [mockWeekKey, setMockWeekKey] = useState('');
  const [mockScoringNotice, setMockScoringNotice] = useState('');
  const [mockQuestions, setMockQuestions] = useState<MockBankQuestion[]>([]);
  const [mockCoverageReport, setMockCoverageReport] = useState<MockCoverageReport | null>(null);
  const [mockPapers, setMockPapers] = useState<AdminMockPaperView[]>([]);
  const [leaderboard, setLeaderboard] = useState<WeeklyLeaderboard | null>(null);
  const [mqSubjectId, setMqSubjectId] = useState('');
  const [mqSyllabusTopicId, setMqSyllabusTopicId] = useState('');
  const [mqTopic, setMqTopic] = useState('');
  const [mqDifficulty, setMqDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [mqText, setMqText] = useState('');
  const [mqOptA, setMqOptA] = useState('');
  const [mqOptB, setMqOptB] = useState('');
  const [mqOptC, setMqOptC] = useState('');
  const [mqOptD, setMqOptD] = useState('');
  const [mqCorrectIndex, setMqCorrectIndex] = useState(0);
  const [mqExplanation, setMqExplanation] = useState('');
  const [mqSourceLabel, setMqSourceLabel] = useState<MockQuestionSourceLabel>('admin_authored');
  const [mqSourceDetail, setMqSourceDetail] = useState('');
  const [mqVerificationStatus, setMqVerificationStatus] =
    useState<MockQuestionVerificationStatus>('approved');
  const [showBulkMockJson, setShowBulkMockJson] = useState(false);
  const [bulkMockJson, setBulkMockJson] = useState('');
  const [bulkMockSourceLabel, setBulkMockSourceLabel] =
    useState<MockQuestionSourceLabel>('liftoff_original_practice');
  const [bulkMockStatus, setBulkMockStatus] =
    useState<MockQuestionVerificationStatus>('awaiting_review');

  // Mock Bank Filtering, Drill-down & Inline Question Editor
  const [mqFilterSubject, setMqFilterSubject] = useState('all');
  const [mqFilterTopic, setMqFilterTopic] = useState('all');
  const [mqFilterDifficulty, setMqFilterDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>(
    'all',
  );
  const [mqFilterStatus, setMqFilterStatus] = useState<'all' | MockQuestionVerificationStatus>('all');
  const [mqFilterSource, setMqFilterSource] = useState<'all' | MockQuestionSourceLabel>('all');
  const [mqFilterAudit, setMqFilterAudit] = useState<'all' | 'human_reviewed' | 'needs_audit'>('all');
  const [mqSearch, setMqSearch] = useState('');
  const [mqVisibleLimit, setMqVisibleLimit] = useState(50);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [coverageDrillSubjectId, setCoverageDrillSubjectId] = useState<string>('');
  const [showOnlyGapTopics, setShowOnlyGapTopics] = useState(false);
  const [editingMockQuestion, setEditingMockQuestion] = useState<{
    id: string;
    subjectId: string;
    syllabusTopicId: string;
    topic: string;
    difficulty: 'easy' | 'medium' | 'hard';
    questionText: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
    sourceLabel: MockQuestionSourceLabel;
    sourceDetail: string;
    verificationStatus: MockQuestionVerificationStatus;
  } | null>(null);

  // Sunday Bible Passages & Broadcast Notifications
  const [biblePassages, setBiblePassages] = useState<BiblePassage[]>([]);
  const [bpRef, setBpRef] = useState('');
  const [bpText, setBpText] = useState('');
  const [bpNote, setBpNote] = useState('');
  const [bpDate, setBpDate] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');

  // Announcements & General Class Brainstorming
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annCategory, setAnnCategory] = useState<AnnouncementCategory>('jamb_news');
  const [annSourceLabel, setAnnSourceLabel] = useState('JAMB Official / LiftOff Academy');
  const [annEffectiveDate, setAnnEffectiveDate] = useState('');
  const [annIsPinned, setAnnIsPinned] = useState(false);
  const [annIsImportant, setAnnIsImportant] = useState(true);
  const [bsSubjectId, setBsSubjectId] = useState('subj-english');
  const [bsTitle, setBsTitle] = useState('');
  const [bsPrompt, setBsPrompt] = useState('');

  // WhatsApp, Exam Date, AI & Mock Settings
  const [waGroupLink, setWaGroupLink] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [tagline, setTagline] = useState('');
  const [jambExamDate, setJambExamDate] = useState('');
  const [jambExamWindowStart, setJambExamWindowStart] = useState('');
  const [jambExamWindowEnd, setJambExamWindowEnd] = useState('');
  const [jambExamLabel, setJambExamLabel] = useState('2027 JAMB UTME Examination Window');
  const [mockScoringConfig, setMockScoringConfig] = useState<MockScoringConfig>({
    englishQuestionCount: 60,
    subjectQuestionCount: 40,
    subjectMaxScore: 100,
    durationMinutes: 120,
    negativeMarking: false,
  });
  const [aiTutorEnabled, setAiTutorEnabled] = useState(true);
  const [cooperativeTutorialsEnabled, setCooperativeTutorialsEnabled] = useState(true);
  const [mockClosingPolicy, setMockClosingPolicy] =
    useState<MockClosingPolicy>('auto_submit_saved');

  // Prescribed 2027 Novel (Wounds to Wings)
  const [novel, setNovel] = useState<PrescribedNovel | null>(null);
  const [novelTitle, setNovelTitle] = useState('Wounds to Wings');
  const [novelAuthor, setNovelAuthor] = useState('Adekoya Samuel Ebunoluwa');
  const [novelSummary, setNovelSummary] = useState('');
  const [novelNotice, setNovelNotice] = useState('');
  const [novelBulkText, setNovelBulkText] = useState('');
  const [novelReplaceExisting, setNovelReplaceExisting] = useState(false);
  const [novelChNumber, setNovelChNumber] = useState(1);
  const [novelChTitle, setNovelChTitle] = useState('');
  const [novelChContent, setNovelChContent] = useState('');
  const [novelChSummary, setNovelChSummary] = useState('');
  const [novelChAudioUrl, setNovelChAudioUrl] = useState('');
  const [novelBusy, setNovelBusy] = useState(false);

  // System Health, Backup & Restore
  const [systemHealth, setSystemHealth] = useState<AdminSystemHealth | null>(null);
  const [restoreJsonText, setRestoreJsonText] = useState('');
  const [confirmRestoreArmed, setConfirmRestoreArmed] = useState(false);
  const [backupBusy, setBackupBusy] = useState(false);

  const [lessonsVisibleLimit, setLessonsVisibleLimit] = useState(60);

  const loadOverviewSlice = useCallback(async (includeAnalytics = true) => {
    const [ov, catalogRes, analyticsRes] = await Promise.all([
      apiRequest<{
        stats: typeof stats;
        settings: PublicSettings;
        integrations: IntegrationStatus;
      }>('/api/admin/overview'),
      catalogSubjects.length === 0
        ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
        : Promise.resolve(null),
      includeAnalytics
        ? apiRequest<AdminAnalyticsCohortSummary>('/api/admin/analytics').catch(() => null)
        : Promise.resolve(null),
    ]);

    // Validate the overview response before updating dashboard state. A malformed
    // or empty API payload must never replace the initialized stats object with undefined.
    if (!ov || typeof ov !== 'object') {
      throw new ApiError('The server returned an invalid administrator overview. Please refresh.', 502);
    }
    const overviewStats = ov.stats && typeof ov.stats === 'object' ? ov.stats : null;
    if (!overviewStats || typeof overviewStats.totalStudents !== 'number') {
      throw new ApiError('The administrator overview response is incomplete. Please refresh.', 502);
    }
    const overviewSettings = ov.settings && typeof ov.settings === 'object' ? ov.settings : null;
    if (!overviewSettings) {
      throw new ApiError('The administrator settings response is incomplete. Please refresh.', 502);
    }

    setOverviewLoaded(true);
    setStats({
      totalStudents: overviewStats.totalStudents ?? 0,
      activeAccessCodes: overviewStats.activeAccessCodes ?? 0,
      totalSubjects: overviewStats.totalSubjects ?? 0,
      totalLessons: overviewStats.totalLessons ?? 0,
      totalQuizzes: overviewStats.totalQuizzes ?? 0,
      totalAnnouncements: overviewStats.totalAnnouncements ?? 0,
      totalSyllabusTopics: overviewStats.totalSyllabusTopics ?? 0,
      totalMockQuestions: overviewStats.totalMockQuestions ?? 0,
    });
    setIntegrations(ov.integrations ?? null);
    setWaGroupLink(overviewSettings.whatsappGroupLink ?? '');
    setWaNumber(overviewSettings.adminWhatsappNumber ?? '');
    setTagline(overviewSettings.academyTagline ?? '');
    setJambExamDate(overviewSettings.jambExamDate ?? '');
    setJambExamWindowStart(overviewSettings.jambExamWindowStart ?? '');
    setJambExamWindowEnd(overviewSettings.jambExamWindowEnd ?? '');
    setJambExamLabel(overviewSettings.jambExamLabel || '2027 JAMB UTME Examination Window');
    if (overviewSettings.mockScoringConfig) {
      setMockScoringConfig(overviewSettings.mockScoringConfig);
    }
    setAiTutorEnabled(true);
    setCooperativeTutorialsEnabled(overviewSettings.cooperativeTutorialsEnabled ?? false);
    setMockClosingPolicy(overviewSettings.mockClosingPolicy ?? 'auto_submit_saved');

    if (catalogRes) {
      setCatalogSubjects(catalogRes.subjects);
      if (!sylSubjectId && catalogRes.subjects[0]) setSylSubjectId(catalogRes.subjects[0].id);
      if (!mqSubjectId && catalogRes.subjects[0]) setMqSubjectId(catalogRes.subjects[0].id);
      if (!trigSubjectId && catalogRes.subjects[0]) setTrigSubjectId(catalogRes.subjects[0].id);
    }
    if (analyticsRes) {
      setCohortAnalytics(analyticsRes);
      loadedTabsRef.current.add('students');
    }
    loadedTabsRef.current.add('overview');
  }, [catalogSubjects.length, mqSubjectId, sylSubjectId, trigSubjectId]);

  const loadTabSlice = useCallback(async (targetTab: AdminTab, silent = false) => {
    const firstVisit = !loadedTabsRef.current.has(targetTab);
    if (!silent && firstVisit) {
      setTabLoading(targetTab);
    }
    try {
      if (targetTab === 'overview' || targetTab === 'settings') {
        await loadOverviewSlice(targetTab === 'overview');
      } else if (targetTab === 'codes') {
        const cd = await apiRequest<{ codes: AccessCodeAdminView[] }>('/api/admin/codes');
        setCodes(cd.codes);
      } else if (targetTab === 'students') {
        const [analyticsRes, catalogRes] = await Promise.all([
          apiRequest<AdminAnalyticsCohortSummary>('/api/admin/analytics'),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setCohortAnalytics(analyticsRes);
        if (catalogRes) setCatalogSubjects(catalogRes.subjects);
      } else if (targetTab === 'curriculum') {
        const [subRes, catalogRes] = await Promise.all([
          apiRequest<{ subjects: Subject[]; lessons: Lesson[] }>('/api/subjects?summary=1'),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setSubjects(subRes.subjects);
        setLessons(subRes.lessons);
        if (!lesSubjectId && subRes.subjects[0]) setLesSubjectId(subRes.subjects[0].id);
        if (catalogRes) setCatalogSubjects(catalogRes.subjects);
      } else if (targetTab === 'syllabus') {
        const [sylRes, catalogRes] = await Promise.all([
          apiRequest<{ topics: SyllabusTopic[] }>('/api/admin/syllabus'),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setSyllabusTopics(sylRes.topics);
        if (catalogRes) {
          setCatalogSubjects(catalogRes.subjects);
          if (!sylSubjectId && catalogRes.subjects[0]) setSylSubjectId(catalogRes.subjects[0].id);
        }
      } else if (targetTab === 'quizzes') {
        const [qzRes, subRes] = await Promise.all([
          apiRequest<{ quizzes: QuizSummary[] }>('/api/quizzes'),
          subjects.length === 0
            ? apiRequest<{ subjects: Subject[]; lessons: Lesson[] }>('/api/subjects?summary=1')
            : Promise.resolve(null),
        ]);
        setQuizzes(qzRes.quizzes);
        if (!qTargetQuizId && qzRes.quizzes[0]) setQTargetQuizId(qzRes.quizzes[0].id);
        if (subRes) {
          setSubjects(subRes.subjects);
          setLessons(subRes.lessons);
          if (!quizSubjectId && subRes.subjects[0]) setQuizSubjectId(subRes.subjects[0].id);
        }
      } else if (targetTab === 'tutorials') {
        const [tutRes, catalogRes] = await Promise.all([
          apiRequest<{
            sessions: CooperativeTutorialSession[];
            assignments: DailyAssignment[];
          }>('/api/tutorials'),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setTutorialSessions(tutRes.sessions);
        setAssignments(tutRes.assignments);
        if (catalogRes) {
          setCatalogSubjects(catalogRes.subjects);
          if (!trigSubjectId && catalogRes.subjects[0]) setTrigSubjectId(catalogRes.subjects[0].id);
        }
      } else if (targetTab === 'mocks') {
        const [mockBankRes, lbRes, sylRes, catalogRes] = await Promise.all([
          apiRequest<{
            weekKey: string;
            scoringConfig?: MockScoringConfig;
            scoringNotice?: string;
            coverageReport?: MockCoverageReport;
            questions: MockBankQuestion[];
            papers: AdminMockPaperView[];
          }>('/api/admin/mock-bank'),
          apiRequest<WeeklyLeaderboard>('/api/mock-exam/leaderboard'),
          syllabusTopics.length === 0
            ? apiRequest<{ topics: SyllabusTopic[] }>('/api/admin/syllabus')
            : Promise.resolve(null),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setMockWeekKey(mockBankRes.weekKey);
        setMockScoringNotice(mockBankRes.scoringNotice ?? '');
        setMockCoverageReport(mockBankRes.coverageReport ?? null);
        setMockQuestions(mockBankRes.questions);
        setMockPapers(mockBankRes.papers);
        setLeaderboard(lbRes);
        if (sylRes) setSyllabusTopics(sylRes.topics);
        if (catalogRes) {
          setCatalogSubjects(catalogRes.subjects);
          if (!mqSubjectId && catalogRes.subjects[0]) setMqSubjectId(catalogRes.subjects[0].id);
        }
      } else if (targetTab === 'novel') {
        const novelRes = await apiRequest<{ novel: PrescribedNovel }>('/api/novel').catch(() => null);
        if (novelRes?.novel) {
          setNovel(novelRes.novel);
          setNovelTitle(novelRes.novel.title);
          setNovelAuthor(novelRes.novel.author);
          setNovelSummary(novelRes.novel.officialSummary ?? '');
          setNovelNotice(novelRes.novel.sourceNotice ?? novelRes.novel.importNotice ?? '');
          setNovelChNumber(novelRes.novel.chapters.length + 1);
        }
      } else if (targetTab === 'sunday' || targetTab === 'announcements') {
        const [bpRes, dashRes, catalogRes] = await Promise.all([
          apiRequest<{ passages: BiblePassage[] }>('/api/admin/bible-passages'),
          apiRequest<{ announcements: Announcement[] }>('/api/student/dashboard'),
          catalogSubjects.length === 0
            ? apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
            : Promise.resolve(null),
        ]);
        setBiblePassages(bpRes.passages);
        setAnnouncements(dashRes.announcements);
        if (catalogRes) setCatalogSubjects(catalogRes.subjects);
      } else if (targetTab === 'health') {
        const healthRes = await apiRequest<{ health: AdminSystemHealth }>('/api/admin/system/health');
        if (healthRes?.health) {
          setSystemHealth(healthRes.health);
        }
      }
      loadedTabsRef.current.add(targetTab);
    } catch (err) {
      if (!silent) {
        setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load tab data.');
      }
    } finally {
      setTabLoading((prev) => (prev === targetTab ? null : prev));
    }
  }, [
    catalogSubjects.length,
    lesSubjectId,
    loadOverviewSlice,
    mqSubjectId,
    qTargetQuizId,
    quizSubjectId,
    subjects.length,
    sylSubjectId,
    syllabusTopics.length,
    trigSubjectId,
  ]);

  async function refreshCurrentTab() {
    setTabRefreshing(true);
    setErrorMsg(null);
    try {
      await Promise.all([
        loadOverviewSlice(tab === 'overview' || tab === 'students'),
        tab !== 'overview' ? loadTabSlice(tab, true) : Promise.resolve(),
      ]);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to refresh admin data.');
    } finally {
      setTabRefreshing(false);
    }
  }

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);
    loadOverviewSlice(true)
      .catch((err) => {
        if (active) {
          setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load admin data.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loading || tab === 'overview' || tab === 'updates') return;
    void loadTabSlice(tab, loadedTabsRef.current.has(tab));
  }, [loading, tab, loadTabSlice]);

  function notify(msg: string) {
    setErrorMsg(null);
    setFeedback(msg);
  }

  async function handleGenerateCode(e: React.FormEvent) {
    e.preventDefault();
    if (codeBusy) return;
    setErrorMsg(null);
    setCodeBusy(true);
    try {
      const res = await apiRequest<{ code: AccessCodeAdminView }>('/api/admin/codes', {
        method: 'POST',
        body: {
          label: codeLabel,
          maxUses: codeMaxUses,
          expiresInHours: codeExpiryHours ? Number(codeExpiryHours) : null,
        },
      });
      setNewCodePlaintext(res.code.codePlaintext ?? null);
      setCopiedCode(false);
      setCodes((prev) => [res.code, ...prev]);
      setStats((prev) => ({ ...prev, activeAccessCodes: prev.activeAccessCodes + 1 }));
      loadedTabsRef.current.add('codes');
      notify('New access code generated. Copy and send it to the student.');
      void loadOverviewSlice(false).catch(() => undefined);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Could not generate code.');
    } finally {
      setCodeBusy(false);
    }
  }

  async function handleToggleCode(id: string, isActive: boolean) {
    const res = await apiRequest<{ code: AccessCodeAdminView }>(`/api/admin/codes/${id}`, {
      method: 'PATCH',
      body: { isActive: !isActive },
    });
    setCodes((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: res.code.isActive } : c)));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleDeleteCode(id: string) {
    await apiRequest(`/api/admin/codes/${id}`, { method: 'DELETE' });
    setCodes((prev) => prev.filter((c) => c.id !== id));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleIssueRecovery(studentId: string) {
    const res = await apiRequest<{
      studentName: string;
      recoveryCode: string;
      emailedTo?: string | null;
    }>(`/api/admin/students/${studentId}/reset-code`, { method: 'POST' });
    setIssuedRecovery(res);
    if (res.emailedTo) {
      notify(`6-digit reset code generated and emailed directly to ${res.emailedTo}.`);
    }
    void loadTabSlice('students', true);
  }

  async function handleSaveStudentSubjects(studentId: string, subjectIds: string[]): Promise<boolean> {
    if (subjectIds.length !== 4) {
      setErrorMsg('Student must have exactly 4 registered JAMB subjects.');
      return false;
    }
    try {
      await apiRequest(`/api/admin/students/${studentId}/subjects`, {
        method: 'PATCH',
        body: { subjectIds },
      });
      await loadTabSlice('students', true);
      notify('Student JAMB subject combination updated and study plan recalculated.');
      return true;
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update student subjects.');
      return false;
    }
  }

  async function handleCreateSubject(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/subjects', {
        method: 'POST',
        body: { name: subjName, description: subjDesc, accentColor: 'emerald' },
      });
      setSubjName('');
      setSubjDesc('');
      void loadTabSlice('curriculum', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('Subject created.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to add subject.');
    }
  }

  async function handleCreateLesson(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/lessons', {
        method: 'POST',
        body: {
          subjectId: lesSubjectId,
          topic: lesTopic,
          title: lesTitle,
          summary: lesSummary,
          content: lesContent,
          materialTitle: lesMaterialTitle,
          materialUrl: lesMaterialUrl,
          durationMinutes: lesDuration,
        },
      });
      setLesTopic('');
      setLesTitle('');
      setLesSummary('');
      setLesContent('');
      setLesMaterialTitle('');
      setLesMaterialUrl('');
      await loadTabSlice('curriculum', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('Lesson published to student library.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to publish lesson.');
    }
  }

  async function handleDeleteLesson(id: string) {
    await apiRequest(`/api/admin/lessons/${id}`, { method: 'DELETE' });
    setLessons((prev) => prev.filter((l) => l.id !== id));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleCreateSyllabusTopic(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/syllabus', {
        method: 'POST',
        body: {
          subjectId: sylSubjectId,
          examYear: sylExamYear,
          section: sylSection,
          title: sylTitle,
          subtopics: sylSubtopicsText.split('\n').map((s) => s.trim()).filter(Boolean),
          objectives: sylObjectivesText.split('\n').map((s) => s.trim()).filter(Boolean),
          recommendedMinutes: sylMinutes,
          source: sylSource,
          sourceUrl: sylSourceUrl,
          verificationStatus: sylVerificationStatus,
        },
      });
      setSylSection('');
      setSylTitle('');
      setSylSubtopicsText('');
      setSylObjectivesText('');
      await loadTabSlice('syllabus', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('Syllabus topic added to personal study planner pool.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to add syllabus topic.');
    }
  }

  async function handleSetTopicVerification(
    topicId: string,
    verificationStatus: SyllabusVerificationStatus,
  ) {
    await apiRequest(`/api/admin/syllabus/${topicId}`, {
      method: 'PATCH',
      body: { verificationStatus },
    });
    setSyllabusTopics((prev) =>
      prev.map((t) =>
        t.id === topicId
          ? { ...t, verificationStatus, isOfficialVerified: verificationStatus === 'verified' }
          : t,
      ),
    );
  }

  async function handleSaveTopicEdit(topicId: string) {
    try {
      await apiRequest(`/api/admin/syllabus/${topicId}`, {
        method: 'PATCH',
        body: {
          title: editTopicTitle,
          section: editTopicSection,
          examYear: editTopicYear,
        },
      });
      setEditingTopicId(null);
      await loadTabSlice('syllabus', true);
      notify('Syllabus topic updated.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update topic.');
    }
  }

  async function handleBulkVerifySubject(verificationStatus: 'verified' | 'reference_unverified') {
    if (sylFilterSubject === 'all') {
      setErrorMsg('Select a specific subject in the filter dropdown before bulk verification.');
      return;
    }
    try {
      const res = await apiRequest<{ updatedCount: number }>('/api/admin/syllabus/bulk-verify', {
        method: 'POST',
        body: {
          subjectId: sylFilterSubject,
          verificationStatus,
          examYear: verificationStatus === 'verified' ? bulkVerifyYear : undefined,
        },
      });
      await loadTabSlice('syllabus', true);
      notify(
        `Updated ${res.updatedCount} syllabus topics for the selected subject to ${
          verificationStatus === 'verified' ? `Verified (${bulkVerifyYear})` : 'Reference Unverified'
        }.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to bulk-update syllabus.');
    }
  }

  async function handleReplaceSubjectSyllabus(e: React.FormEvent) {
    e.preventDefault();
    try {
      const parsed = JSON.parse(replaceJsonText) as unknown;
      if (!Array.isArray(parsed)) {
        setErrorMsg('Upload JSON must be an array of { section, title, subtopics, objectives }.');
        return;
      }
      const res = await apiRequest<{ insertedCount: number }>('/api/admin/syllabus/replace-subject', {
        method: 'POST',
        body: {
          subjectId: sylSubjectId,
          examYear: sylExamYear || '2027',
          source: sylSource || 'JAMB Official IBASS',
          sourceUrl: sylSourceUrl || 'https://ibass.jamb.gov.ng/',
          markVerified: replaceMarkVerified,
          topics: parsed,
        },
      });
      setShowReplaceSyllabus(false);
      setReplaceJsonText('');
      await loadTabSlice('syllabus', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify(`Replaced subject syllabus with ${res.insertedCount} official topics.`);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Invalid JSON or unable to replace syllabus.',
      );
    }
  }

  async function handleDeleteSyllabusTopic(id: string) {
    await apiRequest(`/api/admin/syllabus/${id}`, { method: 'DELETE' });
    setSyllabusTopics((prev) => prev.filter((t) => t.id !== id));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleCreateQuiz(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await apiRequest<{ quiz: { id: string } }>('/api/admin/quizzes', {
        method: 'POST',
        body: {
          subjectId: quizSubjectId,
          title: quizTitle,
          description: quizDesc,
          durationMinutes: quizDuration,
          isCbt: true,
        },
      });
      setQuizTitle('');
      setQuizDesc('');
      setQTargetQuizId(res.quiz.id);
      await loadTabSlice('quizzes', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('CBT quiz created. Add questions below.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to create quiz.');
    }
  }

  async function handleAddQuestion(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest(`/api/admin/quizzes/${qTargetQuizId}/questions`, {
        method: 'POST',
        body: {
          questionText: qText,
          options: [qOptA, qOptB, qOptC, qOptD],
          correctIndex: qCorrectIndex,
          explanation: qExplanation,
        },
      });
      setQText('');
      setQOptA('');
      setQOptB('');
      setQOptC('');
      setQOptD('');
      setQExplanation('');
      await loadTabSlice('quizzes', true);
      notify('Question added to CBT quiz.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to add question.');
    }
  }

  async function handleDeleteQuiz(id: string) {
    await apiRequest(`/api/admin/quizzes/${id}`, { method: 'DELETE' });
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleTriggerTutorial(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/tutorials/trigger', {
        method: 'POST',
        body: {
          subjectId: trigSubjectId || undefined,
          topicTitle: trigTopicTitle.trim() || undefined,
        },
      });
      setTrigTopicTitle('');
      await loadTabSlice('tutorials', true);
      notify('Cooperative tutorial triggered and posted to students.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to trigger tutorial.');
    }
  }

  async function handleGenerateAssignment(tutorialId: string) {
    try {
      await apiRequest(`/api/admin/tutorials/${tutorialId}/generate-assignment`, {
        method: 'POST',
      });
      await loadTabSlice('tutorials', true);
      notify('Daily assignment generated. Review answer keys before publishing results.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to generate assignment.');
    }
  }

  async function handleApproveAssignment(assignmentId: string) {
    await apiRequest(`/api/admin/assignments/${assignmentId}`, {
      method: 'PATCH',
      body: { reviewStatus: 'approved_published' },
    });
    await loadTabSlice('tutorials', true);
    notify('Assignment answer keys verified and results published to students.');
  }

  async function handleAddMockQuestion(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/mock-questions', {
        method: 'POST',
        body: {
          subjectId: mqSubjectId,
          syllabusTopicId: mqSyllabusTopicId || null,
          topic: mqTopic || 'UTME Core',
          difficulty: mqDifficulty,
          questionText: mqText,
          options: [mqOptA, mqOptB, mqOptC, mqOptD],
          correctIndex: mqCorrectIndex,
          explanation: mqExplanation,
          sourceLabel: mqSourceLabel,
          sourceDetail: mqSourceDetail,
          verificationStatus: mqVerificationStatus,
          humanReviewed: true,
        },
      });
      setMqTopic('');
      setMqText('');
      setMqOptA('');
      setMqOptB('');
      setMqOptC('');
      setMqOptD('');
      setMqExplanation('');
      setMqSourceDetail('');
      await loadTabSlice('mocks', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('Question saved to Weekly Mock Exam bank.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to add mock question.');
    }
  }

  async function handleBulkImportMockQuestions(e: React.FormEvent) {
    e.preventDefault();
    try {
      const parsed = JSON.parse(bulkMockJson) as unknown;
      if (!Array.isArray(parsed)) {
        setErrorMsg('JSON must be an array of question objects.');
        return;
      }
      const res = await apiRequest<{ addedCount: number; skippedDuplicates: number }>(
        '/api/admin/mock-questions/bulk',
        {
          method: 'POST',
          body: {
            subjectId: mqSubjectId,
            questions: parsed,
            sourceLabel: bulkMockSourceLabel,
            verificationStatus: bulkMockStatus,
            humanReviewed: bulkMockStatus === 'approved',
          },
        },
      );
      setBulkMockJson('');
      setShowBulkMockJson(false);
      await loadTabSlice('mocks', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify(
        `Imported ${res.addedCount} unique mock questions (${res.skippedDuplicates} duplicates skipped).`,
      );
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Invalid JSON or unable to import questions.',
      );
    }
  }

  async function handleUpdateQuestionStatus(
    questionId: string,
    verificationStatus: MockQuestionVerificationStatus,
  ) {
    try {
      await apiRequest(`/api/admin/mock-questions/${questionId}`, {
        method: 'PATCH',
        body: { verificationStatus, humanReviewed: true },
      });
      setMockQuestions((prev) =>
        prev.map((q) =>
          q.id === questionId
            ? {
                ...q,
                verificationStatus,
                isApproved: verificationStatus === 'approved',
                humanReviewed: true,
              }
            : q,
        ),
      );
      notify(`Question marked as ${verificationStatus.replace('_', ' ')}.`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update question status.');
    }
  }

  async function handleBulkQuestionStatus(verificationStatus: MockQuestionVerificationStatus) {
    if (selectedQuestionIds.length === 0) return;
    try {
      const res = await apiRequest<{ updatedCount: number }>(
        '/api/admin/mock-questions/bulk-status',
        {
          method: 'POST',
          body: {
            questionIds: selectedQuestionIds,
            verificationStatus,
            humanReviewed:
              verificationStatus === 'reviewed' ||
              verificationStatus === 'approved' ||
              verificationStatus === 'rejected',
          },
        },
      );
      setSelectedQuestionIds([]);
      await loadTabSlice('mocks', true);
      notify(`Updated ${res.updatedCount} selected questions to ${verificationStatus.replace('_', ' ')}.`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to bulk update questions.');
    }
  }

  async function handleSaveEditedMockQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!editingMockQuestion) return;
    try {
      await apiRequest(`/api/admin/mock-questions/${editingMockQuestion.id}`, {
        method: 'PATCH',
        body: {
          subjectId: editingMockQuestion.subjectId,
          syllabusTopicId: editingMockQuestion.syllabusTopicId || null,
          topic: editingMockQuestion.topic,
          difficulty: editingMockQuestion.difficulty,
          questionText: editingMockQuestion.questionText,
          options: editingMockQuestion.options,
          correctIndex: editingMockQuestion.correctIndex,
          explanation: editingMockQuestion.explanation,
          sourceLabel: editingMockQuestion.sourceLabel,
          sourceDetail: editingMockQuestion.sourceDetail,
          verificationStatus: editingMockQuestion.verificationStatus,
          humanReviewed: true,
        },
      });
      setEditingMockQuestion(null);
      await loadTabSlice('mocks', true);
      notify('Question updated and marked as reviewed.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to save question edits.');
    }
  }

  async function handleToggleMockPaperApprove(paperId: string, current: boolean) {
    await apiRequest(`/api/admin/mock-papers/${paperId}/approve`, {
      method: 'POST',
      body: { isApproved: !current },
    });
    setMockPapers((prev) =>
      prev.map((p) => (p.id === paperId ? { ...p, isApproved: !current } : p)),
    );
    notify(!current ? 'Weekly Mock paper approved for students.' : 'Mock paper set to pending.');
  }

  async function handleRegenerateMockPaper(paperId: string) {
    try {
      const res = await apiRequest<{ questionCount: number }>(
        `/api/admin/mock-papers/${paperId}/regenerate`,
        { method: 'POST' },
      );
      await loadTabSlice('mocks', true);
      notify(
        `Rebuilt combination paper with ${res.questionCount} questions. Review and approve before students begin.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to regenerate mock paper.');
    }
  }

  async function handlePublishLeaderboard() {
    await apiRequest('/api/admin/leaderboard/publish', {
      method: 'POST',
      body: { weekKey: mockWeekKey },
    });
    await loadTabSlice('mocks', true);
    notify('Saturday Mock Exam Leaderboard published to all students.');
  }

  async function handleCreateBiblePassage(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/bible-passages', {
        method: 'POST',
        body: {
          reference: bpRef,
          passageText: bpText,
          reflectionNote: bpNote,
          scheduledDate: bpDate || null,
          isActive: true,
        },
      });
      setBpRef('');
      setBpText('');
      setBpNote('');
      setBpDate('');
      await loadTabSlice('sunday', true);
      notify('Sunday Bible passage saved and activated.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to save Bible passage.');
    }
  }

  async function handleBroadcastNotification(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/notifications/broadcast', {
        method: 'POST',
        body: { title: notifTitle, body: notifBody },
      });
      setNotifTitle('');
      setNotifBody('');
      notify('In-app notification sent to all students.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to broadcast alert.');
    }
  }

  async function handlePostAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/announcements', {
        method: 'POST',
        body: {
          title: annTitle,
          body: annBody,
          category: annCategory,
          sourceLabel: annSourceLabel.trim() || undefined,
          effectiveDate: annEffectiveDate.trim() || undefined,
          isPinned: annIsPinned,
          isImportant: annIsImportant,
        },
      });
      setAnnTitle('');
      setAnnBody('');
      setAnnEffectiveDate('');
      setAnnIsPinned(false);
      await loadTabSlice('announcements', true);
      void loadOverviewSlice(false).catch(() => undefined);
      notify('UTME announcement published and sent to eligible student notifications.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to post announcement.');
    }
  }

  async function handlePublishBrainstormingSession(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/community/brainstorming', {
        method: 'POST',
        body: {
          subjectId: bsSubjectId,
          title: bsTitle,
          prompt: bsPrompt,
        },
      });
      setBsTitle('');
      setBsPrompt('');
      notify('Brainstorming prompt published to General Class and student notifications.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to publish brainstorming session.');
    }
  }

  async function handleDeleteAnnouncement(id: string) {
    await apiRequest(`/api/admin/announcements/${id}`, { method: 'DELETE' });
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    void loadOverviewSlice(false).catch(() => undefined);
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/settings', {
        method: 'PATCH',
        body: {
          whatsappGroupLink: waGroupLink,
          adminWhatsappNumber: waNumber,
          academyTagline: tagline,
          jambExamDate: jambExamDate || null,
          jambExamWindowStart: jambExamWindowStart || null,
          jambExamWindowEnd: jambExamWindowEnd || null,
          jambExamLabel,
          mockScoringConfig,
          aiTutorEnabled,
          cooperativeTutorialsEnabled,
          mockClosingPolicy,
        },
      });
      onSettingsUpdated();
      await loadOverviewSlice(false);
      notify('Exam schedule, scoring blueprint, AI controls, and WhatsApp settings updated.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update settings.');
    }
  }

  async function handleSaveNovelMetadata(e: React.FormEvent) {
    e.preventDefault();
    setNovelBusy(true);
    try {
      await apiRequest('/api/admin/novel/metadata', {
        method: 'PATCH',
        body: {
          title: novelTitle,
          author: novelAuthor,
          officialSummary: novelSummary,
          sourceNotice: novelNotice,
        },
      });
      await loadTabSlice('novel', true);
      notify('Prescribed novel metadata updated.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update novel metadata.');
    } finally {
      setNovelBusy(false);
    }
  }

  async function handleImportNovelText(e: React.FormEvent) {
    e.preventDefault();
    setNovelBusy(true);
    try {
      const res = await apiRequest<{ importedCount: number }>('/api/admin/novel/import-text', {
        method: 'POST',
        body: {
          rawText: novelBulkText,
          sourceNotice: novelNotice || 'Authorized copy uploaded by administrator',
          replaceExisting: novelReplaceExisting,
        },
      });
      setNovelBulkText('');
      await loadTabSlice('novel', true);
      notify(`Imported ${res.importedCount} chapter section(s) for Wounds to Wings.`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to import novel text.');
    } finally {
      setNovelBusy(false);
    }
  }

  async function handleAddNovelChapter(e: React.FormEvent) {
    e.preventDefault();
    setNovelBusy(true);
    try {
      await apiRequest('/api/admin/novel/chapters', {
        method: 'POST',
        body: {
          chapterNumber: novelChNumber,
          title: novelChTitle,
          content: novelChContent,
          summary: novelChSummary,
          audioUrl: novelChAudioUrl || undefined,
          verificationStatus: 'verified',
        },
      });
      setNovelChTitle('');
      setNovelChContent('');
      setNovelChSummary('');
      setNovelChAudioUrl('');
      await loadTabSlice('novel', true);
      notify('Novel chapter added and published.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to add novel chapter.');
    } finally {
      setNovelBusy(false);
    }
  }

  async function handleToggleChapterVerification(chapterId: string, current: NovelVerificationStatus) {
    const next: NovelVerificationStatus = current === 'verified' ? 'needs_review' : 'verified';
    await apiRequest(`/api/admin/novel/chapters/${chapterId}`, {
      method: 'PATCH',
      body: { verificationStatus: next },
    });
    await loadTabSlice('novel', true);
    notify(`Chapter marked ${next === 'verified' ? 'Verified' : 'Needs Review'}.`);
  }

  async function handleAiExtractChapter(chapterId: string) {
    setNovelBusy(true);
    setErrorMsg(null);
    try {
      const res = await apiRequest<{ generatedQuestionsCount: number }>(
        `/api/admin/novel/chapters/${chapterId}/ai-extract`,
        { method: 'POST' },
      );
      await loadTabSlice('novel', true);
      notify(
        `AI study guide extracted and ${res.generatedQuestionsCount} draft question(s) queued as Pending Review in Mock Bank.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to extract AI study guide.');
    } finally {
      setNovelBusy(false);
    }
  }

  async function handleDeleteNovelChapter(chapterId: string) {
    await apiRequest(`/api/admin/novel/chapters/${chapterId}`, { method: 'DELETE' });
    await loadTabSlice('novel', true);
  }

  async function handleCreateSnapshotNow() {
    setBackupBusy(true);
    try {
      const res = await apiRequest<{ backupAt: string; sizeBytes: number; backupKey: string }>(
        '/api/admin/system/backup-now',
        { method: 'POST' },
      );
      await loadTabSlice('health', true);
      notify(`Backup snapshot saved (${res.backupKey}).`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to create snapshot.');
    } finally {
      setBackupBusy(false);
    }
  }

  async function handleDownloadBackupJson() {
    setBackupBusy(true);
    try {
      const headers: Record<string, string> = { 'X-Requested-With': 'LiftOff' };
      const token = getSessionToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(resolveApiUrl('/api/admin/system/backup'), {
        credentials: token ? 'omit' : 'include',
        headers,
      });
      if (!res.ok) throw new Error('Unable to export database backup.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `liftoff-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      notify('Full backup JSON downloaded.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setBackupBusy(false);
    }
  }

  async function handleRestoreFromJson() {
    setBackupBusy(true);
    setErrorMsg(null);
    try {
      const parsed = JSON.parse(restoreJsonText) as unknown;
      await apiRequest('/api/admin/system/restore', {
        method: 'POST',
        body: { snapshot: parsed },
      });
      setRestoreJsonText('');
      setConfirmRestoreArmed(false);
      loadedTabsRef.current.clear();
      await Promise.all([loadOverviewSlice(true), loadTabSlice('health', true)]);
      notify('Database restored from backup snapshot.');
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Invalid backup JSON or restore failed.');
    } finally {
      setBackupBusy(false);
    }
  }

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'students', label: 'Student Analytics' },
    { id: 'codes', label: 'Access Codes' },
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'curriculum', label: 'Lessons' },
    { id: 'quizzes', label: 'CBT Drills' },
    { id: 'tutorials', label: '8PM Tutorials' },
    { id: 'mocks', label: 'Mock & Leaderboard' },
    { id: 'novel', label: 'Prescribed Novel' },
    { id: 'sunday', label: 'Sunday & Alerts' },
    { id: 'announcements', label: 'Announcements' },
    { id: 'updates', label: 'App Updates' },
    { id: 'settings', label: 'Exam & Settings' },
    { id: 'health', label: 'Health & Backups' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Administrator Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage JAMB exam date, student combinations, syllabus, AI approvals, tutorials, and
            mock exams.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshCurrentTab}
          disabled={tabRefreshing}
          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 flex items-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${tabRefreshing ? 'animate-spin' : ''}`} />
          <span>{tabRefreshing ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </div>

      {/* Admin Sub-Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setFeedback(null);
              setErrorMsg(null);
            }}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
              tab === t.id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl px-4 py-3 text-sm">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-sm text-slate-500 dark:text-slate-400">
          Loading administrator controls...
        </div>
      ) : tabLoading === tab ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-sm text-slate-500 dark:text-slate-400">
          Loading section data...
        </div>
      ) : (
        <>
          {/* OVERVIEW & INTEGRATIONS */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Registered Students</div>
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                    {overviewLoaded ? stats.totalStudents : '—'}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Active Access Codes</div>
                  <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
                    {overviewLoaded ? stats.activeAccessCodes : '—'}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Syllabus & Lessons</div>
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                    {stats.totalSyllabusTopics} / {stats.totalLessons}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Mock Bank & CBT</div>
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                    {stats.totalMockQuestions} / {stats.totalQuizzes}
                  </div>
                </div>
              </div>

              {cohortAnalytics && (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Real-Time Student Cohort Snapshot
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        Live activity, performance segments, study hours, and test averages across{' '}
                        {cohortAnalytics.totalStudents} student(s)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('students')}
                      className="min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      Open Full Student Analytics →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Active Today</div>
                      <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        {cohortAnalytics.activeTodayCount}/{cohortAnalytics.totalStudents}
                      </div>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3">
                      <div className="text-[11px] text-emerald-800 dark:text-emerald-300">High Performing</div>
                      <div className="font-display text-xl font-bold text-emerald-800 dark:text-emerald-200">
                        {cohortAnalytics.highPerformingCount}
                      </div>
                    </div>
                    <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3">
                      <div className="text-[11px] text-rose-800 dark:text-rose-300">Struggling / Behind</div>
                      <div className="font-display text-xl font-bold text-rose-800 dark:text-rose-200">
                        {cohortAnalytics.strugglingCount + cohortAnalytics.fallingBehindCount}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Inactive</div>
                      <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        {cohortAnalytics.inactiveCount}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Avg Study Hours</div>
                      <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        {cohortAnalytics.avgStudyHours}h
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Avg CBT Score</div>
                      <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        {cohortAnalytics.avgTestScorePct !== null
                          ? `${cohortAnalytics.avgTestScorePct}%`
                          : '—'}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {integrations && (
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Integration & Platform Readiness Status
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Keep LiftOff Academy portable across hosts. API keys stay strictly on the
                        server via environment variables.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenCommunity}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Moderate Community Chat
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">Official JAMB Exam Date</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {integrations.jambExamDateConfigured
                            ? `Configured (${jambExamDate}). All student countdowns & study targets sync to this date.`
                            : 'Not configured yet. Students currently follow a default 60-day pace.'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab('settings')}
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 shrink-0"
                      >
                        {integrations.jambExamDateConfigured ? 'Update Date' : 'Set Date'}
                      </button>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          Personal AI Tutor &amp; Cooperative Moderator
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {integrations.aiApiKeyConfigured
                            ? 'AI Tutor mode is permanently enabled and server GEMINI_API_KEY is active.'
                            : 'AI Tutor mode is permanently enabled. Set GEMINI_API_KEY in server environment (.env) to serve replies.'}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                        Always Active
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">Database Persistence</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {integrations.supabaseBackendConfigured
                            ? 'Connected to Supabase PostgreSQL via server service role.'
                            : 'Running on portable local JSON storage (./data/liftoff-db.json). Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env to switch to Supabase.'}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                        {integrations.supabaseBackendConfigured ? 'Supabase Active' : 'Local Mode'}
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          Automated Password-Reset Email
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {integrations.emailConfigured
                            ? `Active (${integrations.emailProvider?.toUpperCase()}). Forgotten-password reset codes are emailed directly to students.`
                            : 'Not configured yet. Set SMTP_USER + SMTP_PASS (or RESEND_API_KEY / BREVO_API_KEY) on the server to email reset codes automatically.'}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          integrations.emailConfigured
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {integrations.emailConfigured ? 'Email Active' : 'Admin Fallback'}
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          WhatsApp Group & Admin Contact
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {integrations.whatsappGroupConfigured && integrations.whatsappNumberConfigured
                            ? 'Custom WhatsApp group invite and admin contact configured.'
                            : 'Using placeholder values. Open Exam & Settings tab to enter your real invite link and phone number.'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab('settings')}
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 shrink-0"
                      >
                        {integrations.whatsappGroupConfigured ? 'Edit Links' : 'Configure Now'}
                      </button>
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}

          {/* ACCESS CODES */}
          {tab === 'codes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleGenerateCode}
                className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Generate Access Code
                  </h2>
                </div>

                <div>
                  <label htmlFor="code-label" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Batch / Student Label
                  </label>
                  <input
                    id="code-label"
                    type="text"
                    required
                    value={codeLabel}
                    onChange={(e) => setCodeLabel(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="code-uses" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Max Uses
                    </label>
                    <input
                      id="code-uses"
                      type="number"
                      min={1}
                      max={500}
                      value={codeMaxUses}
                      onChange={(e) => setCodeMaxUses(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="code-exp" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Validity Rule
                    </label>
                    <select
                      id="code-exp"
                      value={codeExpiryHours}
                      onChange={(e) => setCodeExpiryHours(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">1 month after activation</option>
                      <option value="24">Claim within 24h (then 1 month)</option>
                      <option value="72">Claim within 3 days (then 1 month)</option>
                      <option value="168">Claim within 7 days (then 1 month)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={codeBusy}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{codeBusy ? 'Issuing Code...' : 'Issue Access Code'}</span>
                </button>

                {newCodePlaintext && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 space-y-2">
                    <div className="text-xs font-medium text-emerald-800 dark:text-emerald-200">
                      Copy this code now (stored hashed on server):
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 rounded-lg px-3 py-2">
                      <span className="font-mono text-base font-bold text-slate-900 dark:text-slate-100 tracking-wider">
                        {newCodePlaintext}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(newCodePlaintext);
                          setCopiedCode(true);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Issued Access Codes</h2>
                {codes.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No access codes generated yet. Issue a code on the left to onboard your first
                    student.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {codes.map((c) => {
                      const expired = Boolean(
                        c.expiresAt && new Date(c.expiresAt).getTime() <= Date.now(),
                      );
                      const exhausted = c.usesCount >= c.maxUses;
                      const expiryNote = c.activatedAt
                        ? `Activated ${new Date(c.activatedAt).toLocaleDateString()} · ${
                            expired ? 'Expired' : 'Expires'
                          } ${c.expiresAt ? new Date(c.expiresAt).toLocaleDateString() : ''}`
                        : c.expiresAt
                          ? `Unactivated · Claim before ${new Date(c.expiresAt).toLocaleDateString()}`
                          : 'Unactivated · Valid 1 month upon activation';
                      return (
                        <div
                          key={c.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                              {c.codePreview}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                              {c.label} · Used {c.usesCount}/{c.maxUses} ·{' '}
                              {expired
                                ? 'Expired'
                                : exhausted
                                  ? 'Activated (Used up)'
                                  : c.isActive
                                    ? 'Active'
                                    : 'Revoked'}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {expiryNote}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleCode(c.id, c.isActive)}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                            >
                              {c.isActive ? 'Deactivate' : 'Reactivate'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCode(c.id)}
                              aria-label="Delete code"
                              className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* REAL-TIME STUDENT ANALYTICS & PERFORMANCE MONITOR */}
          {tab === 'students' && (
            <AdminAnalyticsSection
              catalogSubjects={catalogSubjects}
              initialReport={cohortAnalytics}
              onReportUpdated={setCohortAnalytics}
              onRefreshParentStudents={() => loadTabSlice('students', true)}
              onIssueRecovery={handleIssueRecovery}
              issuedRecovery={issuedRecovery}
              onSaveStudentSubjects={handleSaveStudentSubjects}
            />
          )}

          {/* SYLLABUS MANAGER */}
          {tab === 'syllabus' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleCreateSyllabusTopic}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Add Syllabus Topic
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowReplaceSyllabus((v) => !v)}
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                    >
                      {showReplaceSyllabus ? 'Hide JSON Replace' : 'Replace Subject JSON'}
                    </button>
                  </div>
                  <select
                    value={sylSubjectId}
                    onChange={(e) => setSylSubjectId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {catalogSubjects
                      .filter((s) => s.isEligibleUtme !== false)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={sylExamYear}
                      onChange={(e) => setSylExamYear(e.target.value)}
                      placeholder="Exam Year (e.g. 2027)"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <select
                      value={sylVerificationStatus}
                      onChange={(e) =>
                        setSylVerificationStatus(e.target.value as SyllabusVerificationStatus)
                      }
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="reference_unverified">Reference (Unverified)</option>
                      <option value="verified">Official Verified</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    value={sylSection}
                    onChange={(e) => setSylSection(e.target.value)}
                    placeholder="Section (e.g. Mechanics & Properties of Matter)"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    required
                    value={sylTitle}
                    onChange={(e) => setSylTitle(e.target.value)}
                    placeholder="Topic title"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <textarea
                    rows={2}
                    value={sylSubtopicsText}
                    onChange={(e) => setSylSubtopicsText(e.target.value)}
                    placeholder="Subtopics (one per line)"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <textarea
                    rows={2}
                    value={sylObjectivesText}
                    onChange={(e) => setSylObjectivesText(e.target.value)}
                    placeholder="JAMB learning objectives (one per line)"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={sylSource}
                      onChange={(e) => setSylSource(e.target.value)}
                      placeholder="Source (IBASS)"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                    />
                    <input
                      type="number"
                      min={15}
                      max={180}
                      value={sylMinutes}
                      onChange={(e) => setSylMinutes(Number(e.target.value))}
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 tabular-nums"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Add Syllabus Topic
                  </button>
                </form>

                {showReplaceSyllabus && (
                  <form
                    onSubmit={handleReplaceSubjectSyllabus}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
                  >
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Replace Syllabus for Selected Subject
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Paste a JSON array of <code>{'[{ section, title, subtopics, objectives }]'}</code>{' '}
                      when JAMB publishes a 2027 update.
                    </p>
                    <textarea
                      required
                      rows={5}
                      value={replaceJsonText}
                      onChange={(e) => setReplaceJsonText(e.target.value)}
                      placeholder='[{"section":"Section A","title":"Topic 1","subtopics":["..."],"objectives":["..."]}]'
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={replaceMarkVerified}
                        onChange={(e) => setReplaceMarkVerified(e.target.checked)}
                      />
                      <span>Mark imported topics as Verified ({sylExamYear || '2027'})</span>
                    </label>
                    <button
                      type="submit"
                      className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                    >
                      Replace Subject Syllabus
                    </button>
                  </form>
                )}
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      IBASS & Verified Syllabus Pool ({syllabusTopics.length})
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Only topics marked <strong>Verified</strong> count toward official 2027
                      syllabus completion percentages.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={sylFilterSubject}
                    onChange={(e) => setSylFilterSubject(e.target.value)}
                    className="min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Subjects</option>
                    {catalogSubjects
                      .filter((s) => s.isEligibleUtme !== false)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                  <select
                    value={sylFilterStatus}
                    onChange={(e) =>
                      setSylFilterStatus(e.target.value as 'all' | SyllabusVerificationStatus)
                    }
                    className="min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Statuses</option>
                    <option value="verified">Verified Only</option>
                    <option value="reference_unverified">IBASS Reference (Unverified)</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={bulkVerifyYear}
                      onChange={(e) => setBulkVerifyYear(e.target.value)}
                      aria-label="Target verification year"
                      className="w-16 min-h-[40px] px-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-center text-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => handleBulkVerifySubject('verified')}
                      className="flex-1 min-h-[40px] px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      Verify Subject
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[540px] overflow-y-auto">
                  {syllabusTopics
                    .filter(
                      (t) =>
                        (sylFilterSubject === 'all' || t.subjectId === sylFilterSubject) &&
                        (sylFilterStatus === 'all' || t.verificationStatus === sylFilterStatus),
                    )
                    .map((t) => {
                      const isEditingTopic = editingTopicId === t.id;
                      return (
                        <div key={t.id} className="py-3 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                {t.subjectName} · {t.section} · {t.examYear} ·{' '}
                                <span
                                  className={
                                    t.verificationStatus === 'verified'
                                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                      : t.verificationStatus === 'rejected'
                                        ? 'text-red-700 dark:text-red-400 font-semibold'
                                        : 'text-amber-700 dark:text-amber-400 font-medium'
                                  }
                                >
                                  {t.verificationStatus === 'verified'
                                    ? 'Verified'
                                    : t.verificationStatus === 'rejected'
                                      ? 'Rejected'
                                      : 'Reference (Unverified)'}
                                </span>
                              </div>
                              <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
                                {t.title}
                              </div>
                              <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                                {t.source} · {t.sourceUrl}
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditingTopic) {
                                    setEditingTopicId(null);
                                  } else {
                                    setEditingTopicId(t.id);
                                    setEditTopicTitle(t.title);
                                    setEditTopicSection(t.section);
                                    setEditTopicYear(t.examYear);
                                  }
                                }}
                                className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                              >
                                {isEditingTopic ? 'Close' : 'Edit'}
                              </button>
                              {t.verificationStatus !== 'verified' ? (
                                <button
                                  type="button"
                                  onClick={() => handleSetTopicVerification(t.id, 'verified')}
                                  className="min-h-[34px] px-2.5 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
                                >
                                  Approve
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSetTopicVerification(t.id, 'reference_unverified')
                                  }
                                  className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                                >
                                  Unverify
                                </button>
                              )}
                              {t.verificationStatus !== 'rejected' && (
                                <button
                                  type="button"
                                  onClick={() => handleSetTopicVerification(t.id, 'rejected')}
                                  className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40"
                                >
                                  Reject
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteSyllabusTopic(t.id)}
                                aria-label="Delete syllabus topic"
                                className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {isEditingTopic && (
                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-4 gap-2">
                              <input
                                type="text"
                                value={editTopicTitle}
                                onChange={(e) => setEditTopicTitle(e.target.value)}
                                className="sm:col-span-2 min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                              />
                              <input
                                type="text"
                                value={editTopicSection}
                                onChange={(e) => setEditTopicSection(e.target.value)}
                                className="min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                              />
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={editTopicYear}
                                  onChange={(e) => setEditTopicYear(e.target.value)}
                                  className="w-20 min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveTopicEdit(t.id)}
                                  className="flex-1 min-h-[36px] px-2.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-semibold"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* SUBJECTS & LESSONS (PRESERVED) */}
          {tab === 'curriculum' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleCreateLesson}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Publish Lesson</h2>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                    <select
                      value={lesSubjectId}
                      onChange={(e) => setLesSubjectId(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Topic</label>
                      <input
                        type="text"
                        required
                        value={lesTopic}
                        onChange={(e) => setLesTopic(e.target.value)}
                        placeholder="e.g. Organic Chemistry"
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Read Time (min)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={120}
                        value={lesDuration}
                        onChange={(e) => setLesDuration(Number(e.target.value))}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Lesson Title
                    </label>
                    <input
                      type="text"
                      required
                      value={lesTitle}
                      onChange={(e) => setLesTitle(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Short Summary
                    </label>
                    <input
                      type="text"
                      value={lesSummary}
                      onChange={(e) => setLesSummary(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Lesson Notes
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={lesContent}
                      onChange={(e) => setLesContent(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={lesMaterialTitle}
                      onChange={(e) => setLesMaterialTitle(e.target.value)}
                      placeholder="Material title (optional)"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="url"
                      value={lesMaterialUrl}
                      onChange={(e) => setLesMaterialUrl(e.target.value)}
                      placeholder="https://... (optional)"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Publish Lesson
                  </button>
                </form>

                <form
                  onSubmit={handleCreateSubject}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Add New Subject
                  </h3>
                  <input
                    type="text"
                    required
                    value={subjName}
                    onChange={(e) => setSubjName(e.target.value)}
                    placeholder="Subject name (e.g. Commerce)"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    required
                    value={subjDesc}
                    onChange={(e) => setSubjDesc(e.target.value)}
                    placeholder="Short JAMB syllabus summary"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Add Subject
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Existing Lessons ({lessons.length})
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {lessons.slice(0, lessonsVisibleLimit).map((l) => {
                    const subj = subjects.find((s) => s.id === l.subjectId);
                    return (
                      <div key={l.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {subj?.name} · {l.topic}
                          </div>
                          <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{l.title}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteLesson(l.id)}
                          aria-label="Delete lesson"
                          className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                {lessons.length > lessonsVisibleLimit && (
                  <button
                    type="button"
                    onClick={() => setLessonsVisibleLimit((n) => n + 60)}
                    className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Show more lessons ({lessons.length - lessonsVisibleLimit} remaining)
                  </button>
                )}
              </div>
            </div>
          )}

          {/* QUIZZES & CBT (PRESERVED) */}
          {tab === 'quizzes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleCreateQuiz}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">Create CBT Quiz</h2>
                  <select
                    value={quizSubjectId}
                    onChange={(e) => setQuizSubjectId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={quizTitle}
                    onChange={(e) => setQuizTitle(e.target.value)}
                    placeholder="Quiz title"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    value={quizDesc}
                    onChange={(e) => setQuizDesc(e.target.value)}
                    placeholder="Description"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="number"
                    min={3}
                    max={120}
                    value={quizDuration}
                    onChange={(e) => setQuizDuration(Number(e.target.value))}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 tabular-nums"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Create Quiz
                  </button>
                </form>

                <form
                  onSubmit={handleAddQuestion}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Add Multiple-Choice Question
                  </h3>
                  <select
                    value={qTargetQuizId}
                    onChange={(e) => setQTargetQuizId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {quizzes.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    required
                    rows={3}
                    value={qText}
                    onChange={(e) => setQText(e.target.value)}
                    placeholder="Question prompt"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <div className="grid grid-cols-1 gap-2">
                    <input
                      type="text"
                      required
                      value={qOptA}
                      onChange={(e) => setQOptA(e.target.value)}
                      placeholder="Option A"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={qOptB}
                      onChange={(e) => setQOptB(e.target.value)}
                      placeholder="Option B"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={qOptC}
                      onChange={(e) => setQOptC(e.target.value)}
                      placeholder="Option C"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={qOptD}
                      onChange={(e) => setQOptD(e.target.value)}
                      placeholder="Option D"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>
                  <select
                    value={qCorrectIndex}
                    onChange={(e) => setQCorrectIndex(Number(e.target.value))}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value={0}>Correct Answer: Option A</option>
                    <option value={1}>Correct Answer: Option B</option>
                    <option value={2}>Correct Answer: Option C</option>
                    <option value={3}>Correct Answer: Option D</option>
                  </select>
                  <textarea
                    rows={2}
                    value={qExplanation}
                    onChange={(e) => setQExplanation(e.target.value)}
                    placeholder="Step-by-step explanation shown after submission"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                  >
                    Add Question
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Existing Quizzes ({quizzes.length})
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {quizzes.map((q) => (
                    <div key={q.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {q.subjectName} · {q.questionCount} questions · {q.durationMinutes} min
                        </div>
                        <div className="font-medium text-sm text-slate-900 dark:text-slate-100">{q.title}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuiz(q.id)}
                        aria-label="Delete quiz"
                        className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 8 PM TUTORIALS & DAILY ASSIGNMENTS */}
          {tab === 'tutorials' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleTriggerTutorial}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Trigger 8:00 PM Cooperative Tutorial
                    </h2>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    The backend scheduler runs automatically at 8:00 PM WAT (Mon–Sat). Trigger
                    manually here to test or launch a group session early.
                  </p>
                  <select
                    value={trigSubjectId}
                    onChange={(e) => setTrigSubjectId(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {catalogSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={trigTopicTitle}
                    onChange={(e) => setTrigTopicTitle(e.target.value)}
                    placeholder="Optional topic focus"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Launch Cooperative Tutorial Session
                  </button>
                </form>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Tutorial Sessions ({tutorialSessions.length})
                  </h3>
                  {tutorialSessions.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">No cooperative tutorial sessions yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {tutorialSessions.map((sess) => (
                        <div key={sess.id} className="py-3 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {sess.dateKey} · {sess.subjectName}
                            </div>
                            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {sess.topicTitle}
                            </div>
                          </div>
                          {!sess.assignmentId && (
                            <button
                              type="button"
                              onClick={() => handleGenerateAssignment(sess.id)}
                              className="min-h-[36px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
                            >
                              Generate Assignment
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <form
                  onSubmit={handlePublishBrainstormingSession}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Publish General Class Brainstorming
                    </h3>
                    <button
                      type="button"
                      onClick={onOpenCommunity}
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      Open Class →
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Launch an academic discussion prompt in General Class (in addition to the
                    12:00 PM WAT Mon–Sat schedule).
                  </p>
                  <select
                    value={bsSubjectId}
                    onChange={(e) => setBsSubjectId(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {catalogSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={bsTitle}
                    onChange={(e) => setBsTitle(e.target.value)}
                    placeholder="Brainstorming title (e.g. Projectile Angle Trap)"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <textarea
                    required
                    rows={3}
                    value={bsPrompt}
                    onChange={(e) => setBsPrompt(e.target.value)}
                    placeholder="Write the problem or debate question for students..."
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    Publish Brainstorming Prompt
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Daily Assignments & Answer Key Verification ({assignments.length})
                </h2>
                {assignments.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No daily assignments generated yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {assignments.map((a) => (
                      <div key={a.id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {a.subjectName} · {a.questions.length} questions ·{' '}
                              {a.reviewStatus === 'approved_published'
                                ? 'Published'
                                : 'Pending Admin Review'}
                            </div>
                            <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">{a.title}</div>
                          </div>
                          {a.reviewStatus === 'pending_review' && (
                            <button
                              type="button"
                              onClick={() => handleApproveAssignment(a.id)}
                              className="min-h-[38px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                            >
                              Approve & Publish Results
                            </button>
                          )}
                        </div>
                        <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                          {a.questions.map((q, idx) => (
                            <div key={q.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                              <div className="font-semibold text-slate-900 dark:text-slate-100">
                                {idx + 1}. {q.questionText}
                              </div>
                              <div>
                                Verified Key:{' '}
                                {typeof q.correctIndex === 'number'
                                  ? `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`
                                  : '—'}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* WEEKLY MOCK EXAM BANK, PAPERS & LEADERBOARD */}
          {tab === 'mocks' && (
            <div className="space-y-6">
              {mockScoringNotice && (
                <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                  {mockScoringNotice}
                </div>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <form
                    onSubmit={handleAddMockQuestion}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Add Mock Bank Question
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowBulkMockJson((v) => !v)}
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                      >
                        {showBulkMockJson ? 'Hide Bulk JSON' : 'Bulk JSON Import'}
                      </button>
                    </div>
                    <select
                      value={mqSubjectId}
                      onChange={(e) => {
                        setMqSubjectId(e.target.value);
                        setMqSyllabusTopicId('');
                      }}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      {catalogSubjects
                        .filter((s) => s.isEligibleUtme !== false)
                        .map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                    </select>
                    <select
                      value={mqSyllabusTopicId}
                      onChange={(e) => setMqSyllabusTopicId(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">Link IBASS Syllabus Topic (Optional)</option>
                      {syllabusTopics
                        .filter((t) => t.subjectId === mqSubjectId && t.verificationStatus !== 'rejected')
                        .map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.title}
                          </option>
                        ))}
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={mqTopic}
                        onChange={(e) => setMqTopic(e.target.value)}
                        placeholder="Subtopic label"
                        className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                      <select
                        value={mqDifficulty}
                        onChange={(e) =>
                          setMqDifficulty(e.target.value as 'easy' | 'medium' | 'hard')
                        }
                        className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={mqText}
                      onChange={(e) => setMqText(e.target.value)}
                      placeholder="Question text"
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={mqOptA}
                      onChange={(e) => setMqOptA(e.target.value)}
                      placeholder="Option A"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={mqOptB}
                      onChange={(e) => setMqOptB(e.target.value)}
                      placeholder="Option B"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={mqOptC}
                      onChange={(e) => setMqOptC(e.target.value)}
                      placeholder="Option C"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={mqOptD}
                      onChange={(e) => setMqOptD(e.target.value)}
                      placeholder="Option D"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <select
                      value={mqCorrectIndex}
                      onChange={(e) => setMqCorrectIndex(Number(e.target.value))}
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value={0}>Correct: Option A</option>
                      <option value={1}>Correct: Option B</option>
                      <option value={2}>Correct: Option C</option>
                      <option value={3}>Correct: Option D</option>
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={mqSourceLabel}
                        onChange={(e) => setMqSourceLabel(e.target.value as MockQuestionSourceLabel)}
                        className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      >
                        <option value="admin_authored">Admin Authored</option>
                        <option value="liftoff_original_practice">Original LiftOff Practice</option>
                        <option value="verified_past_question">Verified JAMB Past Q</option>
                      </select>
                      <select
                        value={mqVerificationStatus}
                        onChange={(e) =>
                          setMqVerificationStatus(e.target.value as MockQuestionVerificationStatus)
                        }
                        className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      >
                        <option value="approved">Status: Approved</option>
                        <option value="reviewed">Status: Reviewed</option>
                        <option value="awaiting_review">Status: Awaiting Review</option>
                        <option value="draft">Status: Draft</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={mqSourceDetail}
                      onChange={(e) => setMqSourceDetail(e.target.value)}
                      placeholder="Source citation (e.g. Verified 2023 UTME Q12 or Original LiftOff)"
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      value={mqExplanation}
                      onChange={(e) => setMqExplanation(e.target.value)}
                      placeholder="Concise answer explanation"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                    >
                      Save Question to Bank
                    </button>
                  </form>

                  {showBulkMockJson && (
                    <form
                      onSubmit={handleBulkImportMockQuestions}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
                    >
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        Bulk Import Questions (Selected Subject)
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={bulkMockSourceLabel}
                          onChange={(e) =>
                            setBulkMockSourceLabel(e.target.value as MockQuestionSourceLabel)
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="liftoff_original_practice">Original LiftOff Practice</option>
                          <option value="verified_past_question">Verified Past Questions</option>
                          <option value="admin_authored">Admin Authored</option>
                        </select>
                        <select
                          value={bulkMockStatus}
                          onChange={(e) =>
                            setBulkMockStatus(e.target.value as MockQuestionVerificationStatus)
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="awaiting_review">Awaiting Review</option>
                          <option value="generated">Generated (Needs Audit)</option>
                          <option value="draft">Draft</option>
                          <option value="reviewed">Reviewed (Unpublished)</option>
                          <option value="approved">Auto-Approve</option>
                        </select>
                      </div>
                      <textarea
                        required
                        rows={5}
                        value={bulkMockJson}
                        onChange={(e) => setBulkMockJson(e.target.value)}
                        placeholder='[{"questionText":"...","options":["A","B","C","D"],"correctIndex":0,"syllabusTopicId":"...","topic":"...","explanation":"..."}]'
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                      <button
                        type="submit"
                        className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                      >
                        Import Questions JSON
                      </button>
                    </form>
                  )}
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                          Weekly Papers & Leaderboard ({mockWeekKey})
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Review question counts (60 English + 40 × 3 = 180) and explicitly approve
                          papers before Saturday 8:00 AM WAT.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handlePublishLeaderboard}
                        className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Trophy className="w-4 h-4" />
                        <span>Publish Leaderboard Now</span>
                      </button>
                    </div>

                    {mockPapers.length === 0 ? (
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Combination mock papers are created automatically when students view Mock
                        Exam status for their 4-subject combination (starting unapproved until you
                        review).
                      </p>
                    ) : (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {mockPapers.map((p) => (
                          <div
                            key={p.id}
                            className="py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                {p.questionIds.length}
                                {p.expectedTotalQuestions ? ` / ${p.expectedTotalQuestions}` : ''}{' '}
                                questions · {p.durationMinutes} min ·{' '}
                                <span
                                  className={
                                    p.isApproved
                                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                      : 'text-amber-700 dark:text-amber-400 font-semibold'
                                  }
                                >
                                  {p.isApproved ? 'Approved' : 'Pending Review'}
                                </span>
                              </div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {p.subjectNames.join(' · ')}
                              </div>
                              {p.subjectCounts && (
                                <div className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                                  {p.subjectCounts
                                    .map((sc) => `${sc.subjectName}: ${sc.count}/${sc.target}`)
                                    .join(' · ')}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleRegenerateMockPaper(p.id)}
                                className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                              >
                                Rebuild Qs
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleMockPaperApprove(p.id, p.isApproved)}
                                className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold ${
                                  p.isApproved
                                    ? 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                                    : 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                              >
                                {p.isApproved ? 'Revoke Approval' : 'Approve Paper'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {mockCoverageReport && (
                    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                            UTME Question Coverage & Quality Audit
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Original LiftOff Practice items are clearly separated from Verified Official
                            JAMB Past Questions. Click any subject row to inspect syllabus topic gaps.
                          </p>
                        </div>
                        <div className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                          {mockCoverageReport.humanReviewedQuestions} / {mockCoverageReport.totalQuestions}{' '}
                          human-audited
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-center">
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Qs</div>
                          <div className="font-mono text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                            {mockCoverageReport.totalQuestions}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                          <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Approved</div>
                          <div className="font-mono text-base font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">
                            {mockCoverageReport.approvedQuestions}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                          <div className="text-[11px] text-amber-800 dark:text-amber-300">Pending Review</div>
                          <div className="font-mono text-base font-bold text-amber-900 dark:text-amber-200 tabular-nums">
                            {mockCoverageReport.pendingReviewQuestions}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">Rejected</div>
                          <div className="font-mono text-base font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            {mockCoverageReport.rejectedQuestions}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">Unlinked</div>
                          <div className="font-mono text-base font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            {mockCoverageReport.unlinkedQuestionsCount}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">Duplicates</div>
                          <div
                            className={`font-mono text-base font-bold tabular-nums ${
                              mockCoverageReport.duplicateCount > 0
                                ? 'text-red-700 dark:text-red-400'
                                : 'text-emerald-700 dark:text-emerald-400'
                            }`}
                          >
                            {mockCoverageReport.duplicateCount}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/60 p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                        <div className="flex flex-wrap items-center gap-3 tabular-nums">
                          <span>Draft: <strong>{mockCoverageReport.draftQuestions ?? 0}</strong></span>
                          <span>Generated: <strong>{mockCoverageReport.generatedQuestions ?? 0}</strong></span>
                          <span>Awaiting Review: <strong>{mockCoverageReport.awaitingReviewQuestions ?? 0}</strong></span>
                          <span>Reviewed: <strong>{mockCoverageReport.reviewedQuestions ?? 0}</strong></span>
                        </div>
                        {mockCoverageReport.qualityAudit && (
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={
                                mockCoverageReport.qualityAudit.shortExplanationsCount > 0
                                  ? 'text-amber-700 dark:text-amber-400 font-semibold'
                                  : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              }
                            >
                              Short Explanations (&lt;25c): {mockCoverageReport.qualityAudit.shortExplanationsCount}
                            </span>
                            {mockCoverageReport.qualityAudit.skewedAnswerSubjects.length > 0 && (
                              <span className="text-amber-700 dark:text-amber-400 font-semibold">
                                · Answer Bias Alert:{' '}
                                {mockCoverageReport.qualityAudit.skewedAnswerSubjects
                                  .map((s) => `${s.subjectName} (${s.maxOptionShare}%)`)
                                  .join(', ')}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                            <tr>
                              <th className="px-3 py-2 font-semibold">Subject</th>
                              <th className="px-3 py-2 font-semibold">Approved / Target</th>
                              <th className="px-3 py-2 font-semibold">Rigor (Easy / Tough)</th>
                              <th className="px-3 py-2 font-semibold">Calc %</th>
                              <th className="px-3 py-2 font-semibold">Syllabus Topics</th>
                              <th className="px-3 py-2 font-semibold">Pending / Audited</th>
                              <th className="px-3 py-2 font-semibold text-right">Inspect</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {mockCoverageReport.bySubject.map((sub) => {
                              const meetsTarget = sub.approvedQuestions >= sub.targetMinimum;
                              const isSelected = coverageDrillSubjectId === sub.subjectId;
                              const denom = Math.max(1, sub.totalQuestions);
                              const easyPct = Math.round(((sub.easyCount ?? 0) / denom) * 100);
                              const toughPct = 100 - easyPct;
                              const calcPct = Math.round(((sub.calculationCount ?? 0) / denom) * 100);
                              return (
                                <tr
                                  key={sub.subjectId}
                                  className={isSelected ? 'bg-emerald-50/60 dark:bg-emerald-950/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'}
                                >
                                  <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">
                                    {sub.subjectName}
                                  </td>
                                  <td className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                                    <span
                                      className={
                                        meetsTarget
                                          ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                                          : 'text-amber-700 dark:text-amber-400 font-bold'
                                      }
                                    >
                                      {sub.approvedQuestions}
                                    </span>{' '}
                                    / {sub.targetMinimum}
                                  </td>
                                  <td className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                                    {easyPct}% / <span className="font-semibold text-slate-900 dark:text-slate-100">{toughPct}%</span>
                                  </td>
                                  <td className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                                    {calcPct}%
                                  </td>
                                  <td className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                                    {sub.coveredTopicsCount} / {sub.totalTopics}
                                    {sub.uncoveredTopicsCount > 0 && (
                                      <span className="ml-1 text-red-700 dark:text-red-400 font-semibold">
                                        ({sub.uncoveredTopicsCount} gap)
                                      </span>
                                    )}
                                  </td>
                                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400 tabular-nums">
                                    {sub.pendingReviewQuestions} pending · {sub.humanReviewedCount} audited
                                  </td>
                                  <td className="px-3 py-2 text-right">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCoverageDrillSubjectId(isSelected ? '' : sub.subjectId);
                                        setMqFilterSubject(sub.subjectId);
                                        setMqFilterTopic('all');
                                        setMqVisibleLimit(50);
                                      }}
                                      className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                                    >
                                      {isSelected ? 'Hide Topics' : 'Topic Breakdown'}
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {coverageDrillSubjectId && (() => {
                        const drill = mockCoverageReport.bySubject.find(
                          (s) => s.subjectId === coverageDrillSubjectId,
                        );
                        if (!drill) return null;
                        const displayedTopics = showOnlyGapTopics
                          ? drill.topics.filter((t) => t.totalQuestions === 0 || t.needsMore)
                          : drill.topics;
                        return (
                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                {drill.subjectName} Syllabus Topic Distribution ({drill.topics.length} topics)
                              </div>
                              <label className="flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={showOnlyGapTopics}
                                  onChange={(e) => setShowOnlyGapTopics(e.target.checked)}
                                />
                                <span>Show only topics needing questions</span>
                              </label>
                            </div>
                            <div className="max-h-48 overflow-y-auto divide-y divide-slate-200/70 dark:divide-slate-700">
                              {displayedTopics.map((tp) => (
                                <div
                                  key={tp.topicId}
                                  className="py-1.5 flex items-center justify-between gap-2 text-xs"
                                >
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMqFilterSubject(drill.subjectId);
                                      setMqFilterTopic(tp.topicId);
                                    }}
                                    className="text-left text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 truncate"
                                  >
                                    {tp.topicTitle}
                                  </button>
                                  <span
                                    className={`font-mono tabular-nums shrink-0 ${
                                      tp.totalQuestions === 0
                                        ? 'text-red-700 dark:text-red-400 font-bold'
                                        : tp.needsMore
                                          ? 'text-amber-700 dark:text-amber-400 font-semibold'
                                          : 'text-emerald-700 dark:text-emerald-400'
                                    }`}
                                  >
                                    {tp.approvedQuestions} ok / {tp.totalQuestions} total
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </section>
                  )}

                  {editingMockQuestion && (
                    <form
                      onSubmit={handleSaveEditedMockQuestion}
                      className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-2xl p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                          Review & Edit Question ({editingMockQuestion.id})
                        </h3>
                        <button
                          type="button"
                          onClick={() => setEditingMockQuestion(null)}
                          className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <select
                          value={editingMockQuestion.syllabusTopicId}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              syllabusTopicId: e.target.value,
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="">No Syllabus Topic Link</option>
                          {syllabusTopics
                            .filter(
                              (t) =>
                                t.subjectId === editingMockQuestion.subjectId &&
                                t.verificationStatus !== 'rejected',
                            )
                            .map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.title}
                              </option>
                            ))}
                        </select>
                        <input
                          type="text"
                          value={editingMockQuestion.topic}
                          onChange={(e) =>
                            setEditingMockQuestion({ ...editingMockQuestion, topic: e.target.value })
                          }
                          placeholder="Topic label"
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                        />
                      </div>
                      <textarea
                        rows={3}
                        required
                        value={editingMockQuestion.questionText}
                        onChange={(e) =>
                          setEditingMockQuestion({
                            ...editingMockQuestion,
                            questionText: e.target.value,
                          })
                        }
                        className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {editingMockQuestion.options.map((opt, idx) => (
                          <input
                            key={idx}
                            type="text"
                            required
                            value={opt}
                            onChange={(e) => {
                              const next: [string, string, string, string] = [
                                ...editingMockQuestion.options,
                              ] as [string, string, string, string];
                              next[idx] = e.target.value;
                              setEditingMockQuestion({ ...editingMockQuestion, options: next });
                            }}
                            placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <select
                          value={editingMockQuestion.correctIndex}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              correctIndex: Number(e.target.value),
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value={0}>Correct: Option A</option>
                          <option value={1}>Correct: Option B</option>
                          <option value={2}>Correct: Option C</option>
                          <option value={3}>Correct: Option D</option>
                        </select>
                        <select
                          value={editingMockQuestion.difficulty}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              difficulty: e.target.value as 'easy' | 'medium' | 'hard',
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="easy">Easy</option>
                          <option value="medium">Medium</option>
                          <option value="hard">Hard</option>
                        </select>
                        <select
                          value={editingMockQuestion.verificationStatus}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              verificationStatus: e.target.value as MockQuestionVerificationStatus,
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="approved">Approved</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="awaiting_review">Awaiting Review</option>
                          <option value="generated">Generated</option>
                          <option value="draft">Draft</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <select
                          value={editingMockQuestion.sourceLabel}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              sourceLabel: e.target.value as MockQuestionSourceLabel,
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          <option value="liftoff_original_practice">Original LiftOff Practice</option>
                          <option value="verified_past_question">Verified Official Past Question</option>
                          <option value="admin_authored">Admin Authored</option>
                          <option value="practice_bank">Legacy Practice Bank</option>
                        </select>
                        <input
                          type="text"
                          value={editingMockQuestion.sourceDetail}
                          onChange={(e) =>
                            setEditingMockQuestion({
                              ...editingMockQuestion,
                              sourceDetail: e.target.value,
                            })
                          }
                          placeholder="Source citation / verification note"
                          className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                        />
                      </div>
                      <input
                        type="text"
                        value={editingMockQuestion.explanation}
                        onChange={(e) =>
                          setEditingMockQuestion({
                            ...editingMockQuestion,
                            explanation: e.target.value,
                          })
                        }
                        placeholder="Explanation"
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="submit"
                          className="min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold"
                        >
                          Save Changes & Mark Audited
                        </button>
                      </div>
                    </form>
                  )}

                  {(() => {
                    const filteredQuestions = mockQuestions.filter((q) => {
                      if (mqFilterSubject !== 'all' && q.subjectId !== mqFilterSubject) return false;
                      if (mqFilterTopic !== 'all' && q.syllabusTopicId !== mqFilterTopic) return false;
                      if (mqFilterDifficulty !== 'all' && q.difficulty !== mqFilterDifficulty)
                        return false;
                      const st: MockQuestionVerificationStatus =
                        (q.verificationStatus as string) === 'pending_review'
                          ? 'awaiting_review'
                          : q.verificationStatus ?? (q.isApproved ? 'approved' : 'awaiting_review');
                      if (mqFilterStatus !== 'all' && st !== mqFilterStatus) return false;
                      if (mqFilterSource !== 'all' && q.sourceLabel !== mqFilterSource) return false;
                      if (mqFilterAudit === 'human_reviewed' && !q.humanReviewed) return false;
                      if (mqFilterAudit === 'needs_audit' && q.humanReviewed) return false;
                      if (mqSearch.trim()) {
                        const term = mqSearch.trim().toLowerCase();
                        const hit =
                          q.questionText.toLowerCase().includes(term) ||
                          (q.topic ?? '').toLowerCase().includes(term) ||
                          (q.syllabusTopicTitle ?? '').toLowerCase().includes(term) ||
                          q.id.toLowerCase().includes(term);
                        if (!hit) return false;
                      }
                      return true;
                    });
                    const visibleQuestions = filteredQuestions.slice(0, mqVisibleLimit);

                    return (
                      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                            Question Bank Review ({filteredQuestions.length} matching /{' '}
                            {mockQuestions.length} total)
                          </h3>
                          {selectedQuestionIds.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                {selectedQuestionIds.length} selected:
                              </span>
                              <button
                                type="button"
                                onClick={() => handleBulkQuestionStatus('approved')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBulkQuestionStatus('reviewed')}
                                className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold"
                              >
                                Reviewed
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBulkQuestionStatus('awaiting_review')}
                                className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-semibold"
                              >
                                Awaiting Review
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBulkQuestionStatus('rejected')}
                                className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <select
                            value={mqFilterSubject}
                            onChange={(e) => {
                              setMqFilterSubject(e.target.value);
                              setMqFilterTopic('all');
                              setMqVisibleLimit(50);
                            }}
                            className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">All 13 Subjects</option>
                            {catalogSubjects
                              .filter((s) => s.isEligibleUtme !== false)
                              .map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.name}
                                </option>
                              ))}
                          </select>
                          <select
                            value={mqFilterTopic}
                            onChange={(e) => {
                              setMqFilterTopic(e.target.value);
                              setMqVisibleLimit(50);
                            }}
                            className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">All Syllabus Topics</option>
                            {syllabusTopics
                              .filter(
                                (t) =>
                                  (mqFilterSubject === 'all' || t.subjectId === mqFilterSubject) &&
                                  t.verificationStatus !== 'rejected',
                              )
                              .map((t) => (
                                <option key={t.id} value={t.id}>
                                  {t.title}
                                </option>
                              ))}
                          </select>
                          <input
                            type="search"
                            value={mqSearch}
                            onChange={(e) => setMqSearch(e.target.value)}
                            placeholder="Search text, topic, or ID..."
                            className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                          />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          <select
                            value={mqFilterStatus}
                            onChange={(e) =>
                              setMqFilterStatus(
                                e.target.value as 'all' | MockQuestionVerificationStatus,
                              )
                            }
                            className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">All Review Statuses</option>
                            <option value="draft">Draft</option>
                            <option value="generated">Generated</option>
                            <option value="awaiting_review">Awaiting Review</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          <select
                            value={mqFilterDifficulty}
                            onChange={(e) =>
                              setMqFilterDifficulty(
                                e.target.value as 'all' | 'easy' | 'medium' | 'hard',
                              )
                            }
                            className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">All Difficulties</option>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                          </select>
                          <select
                            value={mqFilterSource}
                            onChange={(e) =>
                              setMqFilterSource(e.target.value as 'all' | MockQuestionSourceLabel)
                            }
                            className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">All Sources</option>
                            <option value="liftoff_original_practice">Original LiftOff Practice</option>
                            <option value="verified_past_question">Verified Past Question</option>
                            <option value="admin_authored">Admin Authored</option>
                          </select>
                          <select
                            value={mqFilterAudit}
                            onChange={(e) =>
                              setMqFilterAudit(
                                e.target.value as 'all' | 'human_reviewed' | 'needs_audit',
                              )
                            }
                            className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          >
                            <option value="all">Audit: All</option>
                            <option value="needs_audit">Awaiting Human Audit</option>
                            <option value="human_reviewed">Human Audited</option>
                          </select>
                        </div>

                        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[30rem] overflow-y-auto">
                          {visibleQuestions.map((q) => {
                            const status =
                              (q.verificationStatus as string) === 'pending_review'
                                ? 'awaiting_review'
                                : q.verificationStatus ?? (q.isApproved ? 'approved' : 'awaiting_review');
                            const checked = selectedQuestionIds.includes(q.id);
                            return (
                              <div key={q.id} className="py-3 flex items-start justify-between gap-3">
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedQuestionIds((prev) => [...prev, q.id]);
                                      } else {
                                        setSelectedQuestionIds((prev) =>
                                          prev.filter((id) => id !== q.id),
                                        );
                                      }
                                    }}
                                    className="mt-1 shrink-0"
                                  />
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-2">
                                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                                        {q.subjectName}
                                      </span>
                                      <span>· {q.syllabusTopicTitle ?? q.topic}</span>
                                      <span>· {q.difficulty}</span>
                                      <span
                                        className={
                                          status === 'approved'
                                            ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                            : status === 'rejected'
                                              ? 'text-red-700 dark:text-red-400 font-semibold'
                                              : 'text-amber-700 dark:text-amber-400 font-semibold'
                                        }
                                      >
                                        · {status.replace('_', ' ')}
                                      </span>
                                      <span>
                                        ·{' '}
                                        {q.sourceLabel === 'verified_past_question'
                                          ? 'Verified Past Q'
                                          : q.sourceLabel === 'liftoff_original_practice'
                                            ? 'Original LiftOff'
                                            : 'Admin Authored'}
                                      </span>
                                      <span>
                                        · {q.humanReviewed ? 'Audited' : 'Unreviewed'}
                                      </span>
                                    </div>
                                    <div className="text-sm text-slate-900 dark:text-slate-100">{q.questionText}</div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                      Key: {String.fromCharCode(65 + q.correctIndex)}.{' '}
                                      {q.options[q.correctIndex]}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingMockQuestion({
                                        id: q.id,
                                        subjectId: q.subjectId,
                                        syllabusTopicId: q.syllabusTopicId ?? '',
                                        topic: q.topic,
                                        difficulty: q.difficulty,
                                        questionText: q.questionText,
                                        options: [...q.options] as [
                                          string,
                                          string,
                                          string,
                                          string,
                                        ],
                                        correctIndex: q.correctIndex,
                                        explanation: q.explanation,
                                        sourceLabel: q.sourceLabel,
                                        sourceDetail: q.sourceDetail ?? '',
                                        verificationStatus: status,
                                      })
                                    }
                                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                                  >
                                    Edit
                                  </button>
                                  {status !== 'approved' && (
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateQuestionStatus(q.id, 'approved')}
                                      className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold"
                                    >
                                      Approve
                                    </button>
                                  )}
                                  {status !== 'rejected' && (
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateQuestionStatus(q.id, 'rejected')}
                                      className="px-2 py-1 rounded-lg border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-[11px] font-semibold hover:bg-red-50 dark:hover:bg-red-950/50"
                                    >
                                      Reject
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      await apiRequest(`/api/admin/mock-questions/${q.id}`, {
                                        method: 'DELETE',
                                      });
                                      setMockQuestions((prev) => prev.filter((mq) => mq.id !== q.id));
                                      void loadOverviewSlice(false).catch(() => undefined);
                                    }}
                                    aria-label="Delete mock question"
                                    className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {filteredQuestions.length > visibleQuestions.length && (
                          <button
                            type="button"
                            onClick={() => setMqVisibleLimit((v) => v + 50)}
                            className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            Show 50 More ({filteredQuestions.length - visibleQuestions.length}{' '}
                            remaining)
                          </button>
                        )}
                      </section>
                    );
                  })()}
                </div>
              </div>

              {leaderboard && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-6 space-y-3">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Live Rankings Preview ({leaderboard.entries.length})
                    </h3>
                    {leaderboard.entries.length === 0 ? (
                      <p className="text-xs text-slate-500 dark:text-slate-400">No submitted mock attempts for {mockWeekKey} yet.</p>
                    ) : (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {leaderboard.entries.map((entry) => (
                          <div key={entry.studentId} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                #{entry.rank} {entry.studentName}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{entry.combinationLabel}</div>
                              {entry.subjectScores && (
                                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                                  {entry.subjectScores
                                    .map((s) => `${s.subjectName.split(' ')[0]} ${s.scoreOver100}`)
                                    .join(' · ')}
                                </div>
                              )}
                            </div>
                            <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                              {entry.scoreOver400} / 400
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="lg:col-span-6">
                    <LeaderboardCardGenerator
                      examDateLabel={leaderboard.examDateLabel}
                      entries={leaderboard.entries}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SUNDAY BIBLE PASSAGES & BROADCAST NOTIFICATIONS */}
          {tab === 'sunday' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleCreateBiblePassage}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Publish Sunday Bible Passage
                    </h2>
                  </div>
                  <input
                    type="text"
                    required
                    value={bpRef}
                    onChange={(e) => setBpRef(e.target.value)}
                    placeholder="Reference (e.g. Isaiah 40:31)"
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                  />
                  <textarea
                    required
                    rows={3}
                    value={bpText}
                    onChange={(e) => setBpText(e.target.value)}
                    placeholder="Bible passage text"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={bpNote}
                    onChange={(e) => setBpNote(e.target.value)}
                    placeholder="Short Sunday reflection note"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                  />
                  <input
                    type="date"
                    value={bpDate}
                    onChange={(e) => setBpDate(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                  >
                    Save & Activate Sunday Passage
                  </button>
                </form>

                <form
                  onSubmit={handleBroadcastNotification}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Broadcast In-App Alert
                  </h3>
                  <input
                    type="text"
                    required
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="Alert title"
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={notifBody}
                    onChange={(e) => setNotifBody(e.target.value)}
                    placeholder="Reminder or alert body"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                  >
                    Send Notification to All Students
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Sunday Passages Library ({biblePassages.length})
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {biblePassages.map((bp) => (
                    <div key={bp.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {bp.reference} {bp.isActive ? '· Active' : ''}{' '}
                          {bp.scheduledDate ? `· ${bp.scheduledDate}` : ''}
                        </div>
                        <p className="text-sm text-slate-800 dark:text-slate-200">{bp.passageText}</p>
                        {bp.reflectionNote && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">{bp.reflectionNote}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/admin/bible-passages/${bp.id}`, {
                            method: 'DELETE',
                          });
                          setBiblePassages((prev) => prev.filter((item) => item.id !== bp.id));
                        }}
                        aria-label="Delete passage"
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* UTME ANNOUNCEMENTS & OFFICIAL UPDATES */}
          {tab === 'announcements' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handlePostAnnouncement}
                className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Post UTME News / Announcement
                  </h2>
                </div>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value as AnnouncementCategory)}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                >
                  <option value="jamb_news">JAMB / UTME News</option>
                  <option value="exam_update">Examination Update</option>
                  <option value="deadline">Deadlines &amp; Prescribed Texts</option>
                  <option value="academy">Academy Notice</option>
                </select>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="Announcement headline"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                />
                <input
                  type="text"
                  value={annSourceLabel}
                  onChange={(e) => setAnnSourceLabel(e.target.value)}
                  placeholder="Source label (e.g. JAMB Official IBASS)"
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                />
                <input
                  type="date"
                  value={annEffectiveDate}
                  onChange={(e) => setAnnEffectiveDate(e.target.value)}
                  aria-label="Effective or deadline date"
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  placeholder="Write update for all students..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                />
                <div className="flex flex-wrap gap-4 text-xs text-slate-700 dark:text-slate-300">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={annIsPinned}
                      onChange={(e) => setAnnIsPinned(e.target.checked)}
                      className="rounded border-slate-300 dark:border-slate-600"
                    />
                    <span>Pin to top of UTME Updates</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={annIsImportant}
                      onChange={(e) => setAnnIsImportant(e.target.checked)}
                      className="rounded border-slate-300 dark:border-slate-600"
                    />
                    <span>Send push notification alert</span>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
                >
                  Publish Announcement
                </button>
              </form>

              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Active Announcements ({announcements.length})
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {announcements.map((a) => (
                    <div key={a.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className="rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 text-emerald-800 dark:text-emerald-300 uppercase">
                            {(a.category ?? 'academy').replace('_', ' ')}
                          </span>
                          {a.isPinned && (
                            <span className="rounded bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2 py-0.5 text-amber-800 dark:text-amber-300">
                              Pinned
                            </span>
                          )}
                          {a.sourceLabel && <span className="text-slate-500 dark:text-slate-400">{a.sourceLabel}</span>}
                        </div>
                        <div className="font-medium text-sm text-slate-900 dark:text-slate-100">{a.title}</div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{a.body}</p>
                        <div className="text-xs text-slate-400 dark:text-slate-500">
                          {new Date(a.createdAt).toLocaleString()}
                          {a.effectiveDate ? ` · Effective: ${a.effectiveDate}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteAnnouncement(a.id)}
                        aria-label="Delete announcement"
                        className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ANDROID IN-APP UPDATES */}
          {tab === 'updates' && <AdminAppUpdatesSection />}

          {/* WHATSAPP, EXAM DATE, AI TUTOR & MOCK SETTINGS */}
          {tab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5"
            >
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Exam Date, AI Controls & WhatsApp Configuration
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <CalendarClock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>2027 JAMB UTME Schedule (Africa/Lagos)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Countdown Target Date
                    </label>
                    <input
                      type="date"
                      value={jambExamDate}
                      onChange={(e) => setJambExamDate(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Official Window Start
                    </label>
                    <input
                      type="date"
                      value={jambExamWindowStart}
                      onChange={(e) => setJambExamWindowStart(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Official Window End
                    </label>
                    <input
                      type="date"
                      value={jambExamWindowEnd}
                      onChange={(e) => setJambExamWindowEnd(e.target.value)}
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Schedule Label
                  </label>
                  <input
                    type="text"
                    value={jambExamLabel}
                    onChange={(e) => setJambExamLabel(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Default reflects JAMB’s November 30, 2026 bulletin (15 March – 25 March 2027).
                  Updating these dates recalculates every student’s countdown and study targets.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  Weekly Mock Exam Structure & Scoring Formula
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      English Qs
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={120}
                      value={mockScoringConfig.englishQuestionCount}
                      onChange={(e) =>
                        setMockScoringConfig((c) => ({
                          ...c,
                          englishQuestionCount: Number(e.target.value),
                        }))
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Other Subject Qs
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={mockScoringConfig.subjectQuestionCount}
                      onChange={(e) =>
                        setMockScoringConfig((c) => ({
                          ...c,
                          subjectQuestionCount: Number(e.target.value),
                        }))
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Max / Subject
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={200}
                      value={mockScoringConfig.subjectMaxScore}
                      onChange={(e) =>
                        setMockScoringConfig((c) => ({
                          ...c,
                          subjectMaxScore: Number(e.target.value),
                        }))
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Duration (min)
                    </label>
                    <input
                      type="number"
                      min={15}
                      max={240}
                      value={mockScoringConfig.durationMinutes}
                      onChange={(e) =>
                        setMockScoringConfig((c) => ({
                          ...c,
                          durationMinutes: Number(e.target.value),
                        }))
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm tabular-nums"
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  Current blueprint: {mockScoringConfig.englishQuestionCount} English + 3 ×{' '}
                  {mockScoringConfig.subjectQuestionCount} ={' '}
                  {mockScoringConfig.englishQuestionCount + 3 * mockScoringConfig.subjectQuestionCount}{' '}
                  questions in {mockScoringConfig.durationMinutes} min · No negative marking ·{' '}
                  {4 * mockScoringConfig.subjectMaxScore} max score.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  AI Tutor & Cooperative Tutorial Controls
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Server API Key Status:{' '}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {integrations?.aiApiKeyConfigured
                      ? 'GEMINI_API_KEY configured on server'
                      : 'GEMINI_API_KEY missing in .env (set it in server environment variables before enabling)'}
                  </strong>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-emerald-800 dark:text-emerald-300 font-medium">
                  <input
                    type="checkbox"
                    checked={true}
                    readOnly
                    className="accent-emerald-600"
                  />
                  <span>Personal AI Tutor + AI Cooperative Moderator (Always Active)</span>
                </div>

                <label className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={cooperativeTutorialsEnabled}
                    onChange={(e) => setCooperativeTutorialsEnabled(e.target.checked)}
                  />
                  <span>Run Automatic 8:00 PM WAT Mon–Sat Cooperative Tutorials</span>
                </label>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Saturday 6:00 PM Mock Exam Closing Policy
                  </label>
                  <select
                    value={mockClosingPolicy}
                    onChange={(e) => setMockClosingPolicy(e.target.value as MockClosingPolicy)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm"
                  >
                    <option value="auto_submit_saved">
                      Auto-submit saved answers when 6:00 PM window closes
                    </option>
                    <option value="exclude_incomplete">
                      Exclude incomplete unsubmitted attempts at 6:00 PM
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="wa-group" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Official LiftOff Academy WhatsApp Group Invite Link
                </label>
                <input
                  id="wa-group"
                  type="url"
                  required
                  value={waGroupLink}
                  onChange={(e) => setWaGroupLink(e.target.value)}
                  placeholder="https://chat.whatsapp.com/..."
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm font-mono"
                />
              </div>

              <div>
                <label htmlFor="wa-number" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Administrator WhatsApp Number (with country code, e.g. 2348012345678)
                </label>
                <input
                  id="wa-number"
                  type="text"
                  required
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  placeholder="2348000000000"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm font-mono"
                />
              </div>

              <div>
                <label htmlFor="wa-tagline" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Welcome Screen Introduction Quote
                </label>
                <input
                  id="wa-tagline"
                  type="text"
                  required
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
              >
                Save All Settings
              </button>
            </form>
          )}

          {/* 2027 PRESCRIBED NOVEL (WOUNDS TO WINGS) */}
          {tab === 'novel' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold">
                    Official 2027 UTME Novel: Wounds to Wings by Adekoya Samuel Ebunoluwa
                  </div>
                  <p>
                    Copyright compliance: LiftOff Academy never pre-fabricates copyrighted novel chapters. Paste or upload an authorized copy here so students can read offline, listen with audio/TTS, and practice Use of English questions (10/60 mock slots reserved automatically).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <form
                    onSubmit={handleImportNovelText}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Bulk Import Authorized Text
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Include headings like <code>Chapter 1</code>, <code>Chapter 2</code> to auto-split into chapters, or upload a <code>.txt</code> file.
                    </p>
                    <input
                      type="file"
                      accept=".txt,.md,text/plain"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            setNovelBulkText(reader.result);
                          }
                        };
                        reader.readAsText(file);
                      }}
                      className="block w-full text-xs text-slate-600 dark:text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 dark:file:bg-slate-800 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-800 dark:file:text-slate-200 hover:file:bg-slate-200 dark:hover:file:bg-slate-700"
                    />
                    <textarea
                      required
                      rows={6}
                      value={novelBulkText}
                      onChange={(e) => setNovelBulkText(e.target.value)}
                      placeholder="Paste authorized chapter text here..."
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                    />
                    <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={novelReplaceExisting}
                        onChange={(e) => setNovelReplaceExisting(e.target.checked)}
                      />
                      <span>Replace existing imported chapters</span>
                    </label>
                    <button
                      type="submit"
                      disabled={novelBusy || novelBulkText.trim().length < 40}
                      className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
                    >
                      {novelBusy ? 'Importing...' : 'Auto-Split & Import Chapters'}
                    </button>
                  </form>

                  <form
                    onSubmit={handleAddNovelChapter}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Add Single Chapter Manually
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        min={1}
                        value={novelChNumber}
                        onChange={(e) => setNovelChNumber(Number(e.target.value))}
                        placeholder="Ch #"
                        className="min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm tabular-nums"
                      />
                      <input
                        type="text"
                        required
                        value={novelChTitle}
                        onChange={(e) => setNovelChTitle(e.target.value)}
                        placeholder="Chapter title"
                        className="col-span-2 min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      value={novelChSummary}
                      onChange={(e) => setNovelChSummary(e.target.value)}
                      placeholder="Short study summary (optional)"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm"
                    />
                    <input
                      type="url"
                      value={novelChAudioUrl}
                      onChange={(e) => setNovelChAudioUrl(e.target.value)}
                      placeholder="Optional MP3 audio URL (https://...)"
                      className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                    />
                    <textarea
                      required
                      rows={4}
                      value={novelChContent}
                      onChange={(e) => setNovelChContent(e.target.value)}
                      placeholder="Chapter prose content..."
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={novelBusy}
                      className="w-full min-h-[42px] rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold"
                    >
                      Save Chapter
                    </button>
                  </form>

                  <form
                    onSubmit={handleSaveNovelMetadata}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      Novel Metadata & Source Notice
                    </h3>
                    <input
                      type="text"
                      value={novelTitle}
                      onChange={(e) => setNovelTitle(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                    />
                    <input
                      type="text"
                      value={novelAuthor}
                      onChange={(e) => setNovelAuthor(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={novelSummary}
                      onChange={(e) => setNovelSummary(e.target.value)}
                      placeholder="Official UTME overview"
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={novelNotice}
                      onChange={(e) => setNovelNotice(e.target.value)}
                      placeholder="Source / copyright notice"
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={novelBusy}
                      className="w-full min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Update Metadata
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Imported Chapters ({novel?.chapters.length ?? 0})
                    </h2>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {novel?.hasAuthorizedFullText ? 'Full Text Active' : 'Guide / Overview Only'}
                    </span>
                  </div>

                  {!novel || novel.chapters.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      No chapters imported yet. Use the form on the left to paste or upload an authorized copy of <em>Wounds to Wings</em>.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {novel.chapters.map((ch) => (
                        <div key={ch.id} className="py-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                Chapter {ch.chapterNumber} ·{' '}
                                <span
                                  className={
                                    ch.verificationStatus === 'verified'
                                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                      : 'text-amber-700 dark:text-amber-400 font-semibold'
                                  }
                                >
                                  {ch.verificationStatus === 'verified'
                                    ? 'Verified'
                                    : 'Needs Review'}
                                </span>
                              </div>
                              <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{ch.title}</div>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleChapterVerification(ch.id, ch.verificationStatus)
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                              >
                                {ch.verificationStatus === 'verified'
                                  ? 'Mark Unreviewed'
                                  : 'Verify Chapter'}
                              </button>
                              <button
                                type="button"
                                disabled={novelBusy}
                                onClick={() => handleAiExtractChapter(ch.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>AI Study Guide & Draft Qs</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNovelChapter(ch.id)}
                                aria-label="Delete chapter"
                                className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          {ch.summary && (
                            <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                              {ch.summary}
                            </p>
                          )}
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{ch.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SYSTEM HEALTH, BACKUP & RESTORE */}
          {tab === 'health' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Storage Mode & DB Size</span>
                  </div>
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                    {systemHealth?.storageMode === 'supabase' ? 'Supabase' : 'Local JSON'} ·{' '}
                    {systemHealth
                      ? `${(systemHealth.dbFileSizeBytes / (1024 * 1024)).toFixed(2)} MB`
                      : '—'}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Last Auto / Manual Backup</div>
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                    {systemHealth?.lastBackupAt
                      ? new Date(systemHealth.lastBackupAt).toLocaleString()
                      : 'Not recorded yet'}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Pending Content Reviews</div>
                  <div className="font-display text-xl font-bold text-amber-700 dark:text-amber-400 mt-1 tabular-nums">
                    {systemHealth
                      ? `${systemHealth.pendingQuestionsCount} Qs · ${systemHealth.pendingAssignmentsCount} Assign.`
                      : '—'}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Subject Change Requests</div>
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                    {systemHealth?.pendingSubjectRequestsCount ?? 0}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Backup & Portable Restore
                    </h2>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Automatic backups run every 6 hours into the server backup folder. Export a full portable JSON snapshot anytime or restore an earlier backup safely.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={backupBusy}
                      onClick={handleCreateSnapshotNow}
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Create Snapshot Now</span>
                    </button>
                    <button
                      type="button"
                      disabled={backupBusy}
                      onClick={handleDownloadBackupJson}
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download JSON</span>
                    </button>
                  </div>

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                      <Upload className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span>Restore From Backup JSON</span>
                    </div>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          if (typeof reader.result === 'string') {
                            setRestoreJsonText(reader.result);
                            setConfirmRestoreArmed(false);
                          }
                        };
                        reader.readAsText(file);
                      }}
                      className="block w-full text-xs text-slate-600 dark:text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 dark:file:bg-slate-800 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-800 dark:file:text-slate-200 hover:file:bg-slate-200 dark:hover:file:bg-slate-700"
                    />
                    {restoreJsonText && (
                      <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 space-y-2 text-xs text-amber-950 dark:text-amber-200">
                        <p className="font-semibold">
                          Loaded {(restoreJsonText.length / 1024).toFixed(1)} KB backup snapshot.
                          Restoring overwrites current database state.
                        </p>
                        {!confirmRestoreArmed ? (
                          <button
                            type="button"
                            onClick={() => setConfirmRestoreArmed(true)}
                            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold"
                          >
                            Arm Restore
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={backupBusy}
                              onClick={handleRestoreFromJson}
                              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
                            >
                              {backupBusy ? 'Restoring...' : 'Confirm Overwrite & Restore'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmRestoreArmed(false)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Automated Scheduler Runs (Zero-Idle)
                      </h2>
                    </div>
                    {!systemHealth || systemHealth.schedulerRuns.length === 0 ? (
                      <p className="text-xs text-slate-500 dark:text-slate-400">No background scheduler runs logged yet.</p>
                    ) : (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto text-xs">
                        {systemHealth.schedulerRuns.map((run) => (
                          <div key={run.id} className="py-2.5 flex items-start justify-between gap-3">
                            <div>
                              <span className="font-bold text-slate-900 dark:text-slate-100">{run.taskName}</span>
                              <span className="text-slate-600 dark:text-slate-400"> — {run.message}</span>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                              {new Date(run.ranAt).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Recent Server Errors ({systemHealth?.recentErrors.length ?? 0})
                      </h2>
                    </div>
                    {!systemHealth || systemHealth.recentErrors.length === 0 ? (
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                        No recent unhandled server errors recorded.
                      </p>
                    ) : (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-56 overflow-y-auto text-xs">
                        {systemHealth.recentErrors.map((err) => (
                          <div key={err.id} className="py-2.5 space-y-0.5">
                            <div className="flex items-center justify-between text-rose-800 dark:text-rose-400 font-semibold">
                              <span>{err.context}</span>
                              <span className="font-mono text-[11px]">
                                {new Date(err.occurredAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300">{err.message}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
