/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  Bot,
  CalendarRange,
  ClipboardCheck,
  HardDrive,
  Home,
  LogOut,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { OfflineBanner } from './components/OfflineBanner';
import { OfflineManagerModal } from './components/OfflineManagerModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SubjectSetupGate } from './components/SubjectSetupGate';
import { WelcomeGate } from './components/WelcomeGate';
import { apiRequest, setOnSessionExpiredHandler, setSessionToken } from './lib/api';
import { getPendingSyncCount, syncPendingOfflineActions } from './lib/offlineDb';
import type { AdaptivePracticeMode, PublicSettings, Subject, UserProfile } from './types/app';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);
const AiTutorSection = lazy(() =>
  import('./components/AiTutorSection').then((m) => ({ default: m.AiTutorSection })),
);
const CommunitySection = lazy(() =>
  import('./components/CommunitySection').then((m) => ({ default: m.CommunitySection })),
);
const LessonsSection = lazy(() =>
  import('./components/LessonsSection').then((m) => ({ default: m.LessonsSection })),
);
const MockExamSection = lazy(() =>
  import('./components/MockExamSection').then((m) => ({ default: m.MockExamSection })),
);
const NotificationCenter = lazy(() =>
  import('./components/NotificationCenter').then((m) => ({ default: m.NotificationCenter })),
);
const NovelStudySection = lazy(() =>
  import('./components/NovelStudySection').then((m) => ({ default: m.NovelStudySection })),
);
const QuizzesSection = lazy(() =>
  import('./components/QuizzesSection').then((m) => ({ default: m.QuizzesSection })),
);
const StudentDashboard = lazy(() =>
  import('./components/StudentDashboard').then((m) => ({ default: m.StudentDashboard })),
);
const StudyPlannerSection = lazy(() =>
  import('./components/StudyPlannerSection').then((m) => ({ default: m.StudyPlannerSection })),
);
const SundayReflectionView = lazy(() =>
  import('./components/SundayReflectionView').then((m) => ({ default: m.SundayReflectionView })),
);
const TutorialsSection = lazy(() =>
  import('./components/TutorialsSection').then((m) => ({ default: m.TutorialsSection })),
);

type AppTab =
  | 'home'
  | 'planner'
  | 'lessons'
  | 'novel'
  | 'tutor'
  | 'tutorials'
  | 'quizzes'
  | 'mock'
  | 'community'
  | 'notifications'
  | 'admin';

const DEFAULT_SETTINGS: PublicSettings = {
  whatsappGroupLink: 'https://chat.whatsapp.com/PLACEHOLDER-GROUP-LINK',
  adminWhatsappNumber: 'PLACEHOLDER_ADMIN_NUMBER',
  academyTagline: 'You don’t have to be great to start, but you have to start to be great.',
  jambExamDate: '2027-03-15',
  jambExamWindowStart: '2027-03-15',
  jambExamWindowEnd: '2027-03-25',
  jambExamLabel: '2027 UTME Examination Period (JAMB Official Schedule)',
  mockScoringConfig: {
    englishQuestionCount: 60,
    subjectQuestionCount: 40,
    subjectMaxScore: 100,
    durationMinutes: 120,
    negativeMarking: false,
  },
  aiTutorEnabled: false,
  cooperativeTutorialsEnabled: true,
  mockClosingPolicy: 'auto_submit_saved',
  isWhatsappConfigured: false,
  supabaseConfigured: false,
  aiApiKeyConfigured: false,
};

function WorkspaceLoader() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 animate-pulse space-y-4">
      <div className="h-6 w-48 bg-slate-200 rounded-lg" />
      <div className="h-28 bg-slate-100 rounded-xl" />
    </div>
  );
}

export default function App() {
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_SETTINGS);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [restoringSession, setRestoringSession] = useState(true);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isSunday, setIsSunday] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [pendingPracticeMode, setPendingPracticeMode] = useState<AdaptivePracticeMode | null>(null);
  const [lessonTarget, setLessonTarget] = useState<{
    subjectId: string | null;
    lessonId: string | null;
  }>({ subjectId: null, lessonId: null });

  async function refreshConfig() {
    try {
      const cfg = await apiRequest<PublicSettings>('/api/public/config', {
        token: null,
        skipExpiredHandler: true,
      });
      setSettings(cfg);
    } catch {
      // Keep safe defaults
    }
  }

  async function refreshSyncCount() {
    const count = await getPendingSyncCount();
    setPendingSyncCount(count);
  }

  async function handleSyncNow() {
    try {
      await syncPendingOfflineActions();
    } catch {
      // Keep queued actions for retry when stable
    } finally {
      await refreshSyncCount();
    }
  }

  async function refreshStudentContext() {
    if (!user) return;
    try {
      const [catalog, sundayRes, notifRes] = await Promise.all([
        apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog'),
        apiRequest<{ isSunday: boolean }>('/api/sunday/passage'),
        apiRequest<{ unreadCount: number }>('/api/notifications'),
      ]);
      setSubjects(catalog.subjects);
      setIsSunday(sundayRes.isSunday);
      setUnreadNotifications(notifRes.unreadCount);
    } catch {
      // Non-blocking background sync
    }
  }

  useEffect(() => {
    refreshConfig();
    void refreshSyncCount();

    setOnSessionExpiredHandler((message) => {
      setSessionToken(null);
      setUser(null);
      setSubjects([]);
      setUnreadNotifications(0);
      setActiveTab('home');
      setSessionNotice(message || 'Your session expired. Please sign in again.');
    });

    // Silent session restoration via HttpOnly liftoff_session cookie (zero localStorage tokens)
    apiRequest<{ user: UserProfile }>('/api/auth/me', { skipExpiredHandler: true })
      .then((res) => {
        if (res.user) {
          setUser(res.user);
          setActiveTab(res.user.role === 'admin' ? 'admin' : 'home');
        }
      })
      .catch(() => {
        // Not signed in or offline before initial sign-in
      })
      .finally(() => {
        setRestoringSession(false);
      });

    return () => setOnSessionExpiredHandler(null);
  }, []);

  useEffect(() => {
    if (!user) return;
    refreshStudentContext();
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      void handleSyncNow();
    }
    const onOnline = () => {
      void handleSyncNow();
      void refreshStudentContext();
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [user?.id, user?.selectedSubjectIds.join(',')]);

  function handleAuthenticated(token: string, authenticatedUser: UserProfile) {
    setSessionToken(token);
    setSessionNotice(null);
    setUser(authenticatedUser);
    setActiveTab(authenticatedUser.role === 'admin' ? 'admin' : 'home');
  }

  async function handleLogout() {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear local session regardless
    }
    setSessionToken(null);
    setSessionNotice(null);
    setUser(null);
    setSubjects([]);
    setUnreadNotifications(0);
    setActiveTab('home');
  }

  if (restoringSession) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-slate-700 gap-3">
        <BrandMark size={40} />
        <p className="text-sm font-medium">Loading LiftOff Academy...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <OfflineBanner pendingSyncCount={pendingSyncCount} onSyncNow={handleSyncNow} />
        <div className="flex-1">
          <WelcomeGate
            settings={settings}
            sessionNotice={sessionNotice}
            onDismissSessionNotice={() => setSessionNotice(null)}
            onAuthenticated={handleAuthenticated}
          />
        </div>
      </div>
    );
  }

  // Personal 4-subject JAMB registration gate before student workspace
  if (user.role === 'student' && user.selectedSubjectIds.length !== 4) {
    return (
      <SubjectSetupGate
        user={user}
        onCompleted={(updated) => setUser(updated)}
        onLogout={handleLogout}
      />
    );
  }

  const academicLockedForSunday = isSunday && user.role === 'student';

  const navItems: Array<{ id: AppTab; label: string; icon: typeof Home; isAcademic?: boolean }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'planner', label: 'Planner', icon: CalendarRange, isAcademic: true },
    { id: 'lessons', label: 'Lessons', icon: BookOpen, isAcademic: true },
    { id: 'novel', label: 'Novel', icon: BookMarked, isAcademic: true },
    { id: 'tutor', label: 'AI Tutor', icon: Bot, isAcademic: true },
    { id: 'tutorials', label: '8PM Class', icon: MessageSquare, isAcademic: true },
    { id: 'quizzes', label: 'CBT', icon: ClipboardCheck, isAcademic: true },
    { id: 'mock', label: 'Mock Exam', icon: Award, isAcademic: true },
    { id: 'community', label: 'Community', icon: Users },
  ];
  if (user.role === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin', icon: ShieldCheck });
  }

  // Mobile bottom navigation stays compact (5 thumb-ready anchors)
  const mobileBottomItems: Array<{ id: AppTab; label: string; icon: typeof Home }> =
    user.role === 'admin'
      ? [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'planner', label: 'Planner', icon: CalendarRange },
          { id: 'tutorials', label: '8PM Class', icon: MessageSquare },
          { id: 'mock', label: 'Mock', icon: Award },
          { id: 'admin', label: 'Admin', icon: ShieldCheck },
        ]
      : [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'lessons', label: 'Lessons', icon: BookOpen },
          { id: 'quizzes', label: 'Drills', icon: ClipboardCheck },
          { id: 'novel', label: 'Novel', icon: BookMarked },
          { id: 'community', label: 'Groups', icon: Users },
        ];

  const isAcademicTab = navItems.find((n) => n.id === activeTab)?.isAcademic === true;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-20 md:pb-0">
      <OfflineBanner pendingSyncCount={pendingSyncCount} onSyncNow={handleSyncNow} />

      {/* Desktop & Mobile Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab(user.role === 'admin' ? 'admin' : 'home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            <BrandMark size={30} />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900">
              LiftOff Academy
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-4 text-xs xl:text-sm font-medium overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-slate-900 border-emerald-600 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <PWAInstallButton />

            <button
              type="button"
              onClick={() => setShowOfflineModal(true)}
              aria-label="Offline Study Manager"
              className="min-h-[38px] px-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              title="Manage Offline Study Pack"
            >
              <HardDrive className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">Offline</span>
              {pendingSyncCount > 0 && (
                <span className="font-mono text-[11px] font-bold text-amber-700 tabular-nums">
                  ({pendingSyncCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              aria-label="Notifications"
              className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 relative ${
                activeTab === 'notifications'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <span className="font-mono text-[11px] font-bold text-emerald-700 tabular-nums">
                  {unreadNotifications}
                </span>
              )}
            </button>

            <span className="hidden xl:inline text-xs text-slate-500 max-w-[120px] truncate">
              {user.fullName}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Quick Sub-Navigation Strip for Secondary Tabs */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto flex items-center gap-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Suspense fallback={<WorkspaceLoader />}>
          {academicLockedForSunday && isAcademicTab ? (
            <SundayReflectionView />
          ) : (
            <>
              {activeTab === 'home' && (
                <StudentDashboard
                  user={user}
                  onUserUpdated={(updated) => setUser(updated)}
                  onOpenSubject={(subjectId) => {
                    setLessonTarget({ subjectId, lessonId: null });
                    setActiveTab('lessons');
                  }}
                  onOpenLesson={(subjectId, lessonId) => {
                    setLessonTarget({ subjectId, lessonId });
                    setActiveTab('lessons');
                  }}
                  onStartAdaptiveDrill={(mode) => {
                    setPendingPracticeMode(mode);
                    setActiveTab('quizzes');
                  }}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === 'planner' && (
                <StudyPlannerSection
                  user={user}
                  subjects={subjects}
                  onStartQuiz={() => setActiveTab('quizzes')}
                  onQueuedOfflineAction={refreshSyncCount}
                />
              )}

              {activeTab === 'lessons' && (
                <LessonsSection
                  initialSubjectId={lessonTarget.subjectId}
                  initialLessonId={lessonTarget.lessonId}
                  onQueuedOfflineAction={refreshSyncCount}
                />
              )}

              {activeTab === 'novel' && (
                <NovelStudySection
                  selectedSubjectIds={user.selectedSubjectIds}
                  onLaunchNovelDrill={() => {
                    setPendingPracticeMode('novel');
                    setActiveTab('quizzes');
                  }}
                  onQueuedOfflineAction={refreshSyncCount}
                />
              )}

              {activeTab === 'tutor' && <AiTutorSection user={user} />}

              {activeTab === 'tutorials' && <TutorialsSection user={user} />}

              {activeTab === 'quizzes' && (
                <QuizzesSection
                  initialPracticeMode={pendingPracticeMode}
                  onConsumedInitialMode={() => setPendingPracticeMode(null)}
                  onQueuedOfflineAction={refreshSyncCount}
                />
              )}

              {activeTab === 'mock' && <MockExamSection />}

              {activeTab === 'community' && <CommunitySection user={user} />}

              {activeTab === 'notifications' && (
                <NotificationCenter
                  user={user}
                  onUserUpdated={(updated) => setUser(updated)}
                  onUnreadCountChange={(count) => setUnreadNotifications(count)}
                />
              )}

              {activeTab === 'admin' && user.role === 'admin' && (
                <AdminDashboard
                  onSettingsUpdated={() => {
                    refreshConfig();
                    refreshStudentContext();
                  }}
                  onOpenCommunity={() => setActiveTab('community')}
                />
              )}
            </>
          )}
        </Suspense>
      </main>

      <OfflineManagerModal
        isOpen={showOfflineModal}
        onClose={() => setShowOfflineModal(false)}
        selectedSubjectIds={user.selectedSubjectIds}
        pendingSyncCount={pendingSyncCount}
        onRefreshSyncCount={refreshSyncCount}
      />

      {/* Mobile Fixed Bottom Thumb Navigation Bar (Android-first) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.9} />
                <span className="text-[11px] tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
