/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Suspense, lazy, useEffect, useRef, useState, type ComponentType } from 'react';
import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  Bot,
  CalendarRange,
  ClipboardCheck,
  Flame,
  HardDrive,
  Home,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Newspaper,
  ShieldCheck,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AccessExpiredGate } from './components/AccessExpiredGate';
import { AdminAuthGate } from './components/AdminAuthGate';
import { AppUpdatePrompt } from './components/AppUpdatePrompt';
import { BrandMark } from './components/BrandMark';
import { ErrorBoundary } from './components/ErrorBoundary';
import { NotificationPermissionModal } from './components/NotificationPermissionModal';
import { OfflineBanner } from './components/OfflineBanner';
import { OfflineManagerModal } from './components/OfflineManagerModal';
import { SubjectSetupGate } from './components/SubjectSetupGate';
import { WelcomeGate } from './components/WelcomeGate';
import {
  apiRequest,
  ApiError,
  cachedApiRequest,
  getApiBaseUrl,
  getSessionToken,
  invalidateApiCache,
  loadCachedUserProfile,
  loadPersistedSessionToken,
  saveCachedUserProfile,
  setOnAccessExpiredHandler,
  setOnSessionExpiredHandler,
  setSessionToken,
} from './lib/api';
import {
  checkForAndroidUpdate,
  isAndroidNativeApp,
  snoozeOptionalAppUpdate,
  type AvailableAppUpdateState,
} from './lib/appUpdater';
import {
  clearBackgroundNotificationConfig,
  dispatchUnreadNotificationsToDevice,
  getAppNotificationStatus,
  hasSeenFirstLaunchNotificationPrompt,
  markFirstLaunchNotificationPromptSeen,
  requestAppNotificationPermission,
  showAppLocalNotification,
  syncBackgroundNotificationConfig,
  syncSundayReminderSchedule,
} from './lib/notifications';
import {
  getPendingSyncCount,
  saveCachedSundayPassage,
  syncPendingOfflineActions,
} from './lib/offlineDb';
import type {
  AdaptivePracticeMode,
  AppNotification,
  BiblePassage,
  PracticeLaunchTarget,
  PublicSettings,
  Subject,
  UserProfile,
} from './types/app';

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (firstErr) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      try {
        return await factory();
      } catch {
        throw firstErr;
      }
    }
  });
}

const AdminDashboard = lazyWithRetry(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);
const AiTutorSection = lazyWithRetry(() =>
  import('./components/AiTutorSection').then((m) => ({ default: m.AiTutorSection })),
);
const CommunitySection = lazyWithRetry(() =>
  import('./components/CommunitySection').then((m) => ({ default: m.CommunitySection })),
);
const LessonsSection = lazyWithRetry(() =>
  import('./components/LessonsSection').then((m) => ({ default: m.LessonsSection })),
);
const MockExamSection = lazyWithRetry(() =>
  import('./components/MockExamSection').then((m) => ({ default: m.MockExamSection })),
);
const NotificationCenter = lazyWithRetry(() =>
  import('./components/NotificationCenter').then((m) => ({ default: m.NotificationCenter })),
);
const NovelStudySection = lazyWithRetry(() =>
  import('./components/NovelStudySection').then((m) => ({ default: m.NovelStudySection })),
);
const QuickRevisionSection = lazyWithRetry(() =>
  import('./components/QuickRevisionSection').then((m) => ({ default: m.QuickRevisionSection })),
);
const QuizzesSection = lazyWithRetry(() =>
  import('./components/QuizzesSection').then((m) => ({ default: m.QuizzesSection })),
);
const StudentDashboard = lazyWithRetry(() =>
  import('./components/StudentDashboard').then((m) => ({ default: m.StudentDashboard })),
);
const StudyPlannerSection = lazyWithRetry(() =>
  import('./components/StudyPlannerSection').then((m) => ({ default: m.StudyPlannerSection })),
);
const SundayReflectionView = lazyWithRetry(() =>
  import('./components/SundayReflectionView').then((m) => ({ default: m.SundayReflectionView })),
);
const TutorialsSection = lazyWithRetry(() =>
  import('./components/TutorialsSection').then((m) => ({ default: m.TutorialsSection })),
);
const UtmeAnnouncementsSection = lazyWithRetry(() =>
  import('./components/UtmeAnnouncementsSection').then((m) => ({
    default: m.UtmeAnnouncementsSection,
  })),
);

export type AppTab =
  | 'home'
  | 'planner'
  | 'lessons'
  | 'revision'
  | 'novel'
  | 'tutor'
  | 'tutorials'
  | 'quizzes'
  | 'mock'
  | 'community'
  | 'announcements'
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
  aiTutorEnabled: true,
  cooperativeTutorialsEnabled: true,
  mockClosingPolicy: 'auto_submit_saved',
  isWhatsappConfigured: false,
  supabaseConfigured: false,
  aiApiKeyConfigured: false,
};

interface NavItemConfig {
  id: AppTab;
  label: string;
  subtitle: string;
  icon: typeof Home;
  group: 'core' | 'learning' | 'practice' | 'admin';
  isAcademic?: boolean;
}

function WorkspaceLoader() {
  return (
    <div className="space-y-4 animate-view-enter" aria-label="Loading view">
      <div className="surface-card rounded-2xl p-6 space-y-4">
        <div className="h-5 w-44 rounded-lg bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
        <div className="h-4 w-72 max-w-full rounded-md bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function isAdminPath(pathname: string): boolean {
  return false;
}

function isUserAccessExpired(currentUser: UserProfile | null): boolean {
  if (!currentUser || currentUser.role !== 'student') return false;
  if (currentUser.accessExpired) return true;
  if (currentUser.accessExpiresAt) {
    const expMs = Date.parse(currentUser.accessExpiresAt);
    if (Number.isFinite(expMs) && expMs <= Date.now()) {
      return true;
    }
  }
  return false;
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() =>
    false,
  );
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_SETTINGS);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [restoringSession, setRestoringSession] = useState(true);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isSunday, setIsSunday] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [pendingPracticeTarget, setPendingPracticeTarget] = useState<PracticeLaunchTarget | null>(
    null,
  );
  const [lessonTarget, setLessonTarget] = useState<{
    subjectId: string | null;
    lessonId: string | null;
  }>({ subjectId: null, lessonId: null });
  const [availableUpdate, setAvailableUpdate] = useState<AvailableAppUpdateState | null>(null);
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('liftoff_theme') === 'dark' ? 'dark' : 'light';
  });
  const [streakInfo, setStreakInfo] = useState<{ days: number; active: boolean; studiedToday: boolean }>({
    days: 0,
    active: false,
    studiedToday: false,
  });
  const [targetCommunityChannelId, setTargetCommunityChannelId] = useState<string | null>(null);
  const [groupToast, setGroupToast] = useState<{
    id: string;
    channelId: string;
    channelName: string;
    authorName: string;
    preview: string;
  } | null>(null);
  const activeCommunityChannelRef = useRef<string | null>(null);
  const bgFeedSinceRef = useRef<string>(new Date().toISOString());
  const seenGroupToastIdsRef = useRef<Set<string>>(new Set());
  const lastUpdateCheckRef = useRef(0);
  const pendingPreAuthNotifOptInRef = useRef(false);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('liftoff_theme', theme);
    } catch {
      // Ignore private browsing quota
    }
    if (Capacitor.isNativePlatform()) {
      void StatusBar.setStyle({ style: isDark ? Style.Light : Style.Dark }).catch(() => undefined);
      void StatusBar.setBackgroundColor({ color: isDark ? '#070C17' : '#FFFFFF' }).catch(() => undefined);
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function updateUserState(next: UserProfile | null) {
    setUser(next);
    void saveCachedUserProfile(next);
  }

  async function runAndroidUpdateCheck(force = false) {
    if (!isAndroidNativeApp()) return;
    const now = Date.now();
    if (!force && now - lastUpdateCheckRef.current < 60_000) return;
    lastUpdateCheckRef.current = now;
    try {
      const found = await checkForAndroidUpdate();
      if (found) {
        setAvailableUpdate(found);
      }
    } catch {
      // Non-blocking background update check
    }
  }

  async function refreshConfig() {
    try {
      const cfg = await apiRequest<PublicSettings>('/api/public/config', {
        token: null,
        skipExpiredHandler: true,
        timeoutMs: 8_000,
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

  function resolveSyncBaseUrl(): string {
    const configured = getApiBaseUrl();
    if (configured) return configured;
    if (typeof window !== 'undefined' && window.location.origin.startsWith('https://')) {
      return window.location.origin;
    }
    return '';
  }

  async function refreshStudentContext(targetUser?: UserProfile) {
    const currentUser = targetUser ?? user;
    if (!currentUser || isUserAccessExpired(currentUser)) return;
    const enabled = Boolean(currentUser.notificationsEnabled);
    void syncSundayReminderSchedule(enabled);
    const activeToken = getSessionToken() ?? (await loadPersistedSessionToken());
    const baseUrl = resolveSyncBaseUrl();
    if (activeToken && baseUrl) {
      void syncBackgroundNotificationConfig({ baseUrl, token: activeToken, enabled });
    }
    try {
      const [catalog, sundayRes, notifRes, readingRes] = await Promise.all([
        cachedApiRequest<{ subjects: Subject[] }>('/api/subjects/catalog', { ttlMs: 120_000 }),
        cachedApiRequest<{ isSunday: boolean; passage: BiblePassage | null }>(
          '/api/sunday/passage',
          { ttlMs: 60_000 },
        ),
        cachedApiRequest<{ unreadCount: number; notifications?: AppNotification[] }>(
          '/api/notifications',
          { ttlMs: 25_000 },
        ),
        currentUser.role === 'student'
          ? cachedApiRequest<{
              stats?: { streakDays: number; todaySeconds: number };
              activeSession?: unknown;
            }>('/api/student/reading', { ttlMs: 20_000 }).catch(() => null)
          : Promise.resolve(null),
      ]);
      setSubjects(catalog.subjects);
      setIsSunday(sundayRes.isSunday);
      if (sundayRes.passage) {
        void saveCachedSundayPassage(sundayRes.passage);
      }
      setUnreadNotifications(notifRes.unreadCount);
      if (readingRes?.stats) {
        const days = readingRes.stats.streakDays ?? 0;
        const studiedToday =
          (readingRes.stats.todaySeconds ?? 0) > 0 || Boolean(readingRes.activeSession);
        setStreakInfo({
          days: studiedToday && days === 0 ? 1 : days,
          active: days > 0 || studiedToday,
          studiedToday,
        });
      }
      if (Array.isArray(notifRes.notifications) && notifRes.notifications.length > 0) {
        void dispatchUnreadNotificationsToDevice(
          notifRes.notifications,
          Boolean(currentUser.notificationsEnabled),
        );
      }
    } catch {
      // Non-blocking background sync
    }
  }

  useEffect(() => {
    let active = true;

    if (Capacitor.isNativePlatform()) {
      void StatusBar.setOverlaysWebView({ overlay: false }).catch(() => undefined);
    }

    const splashSafetyTimer = Capacitor.isNativePlatform()
      ? setTimeout(() => {
          void SplashScreen.hide().catch(() => undefined);
        }, 1200)
      : null;

    refreshConfig();
    void refreshSyncCount();
    void runAndroidUpdateCheck(true);

    setOnSessionExpiredHandler((message) => {
      setSessionToken(null);
      void clearBackgroundNotificationConfig();
      void saveCachedUserProfile(null);
      invalidateApiCache();
      setUser(null);
      setSubjects([]);
      setUnreadNotifications(0);
      setActiveTab('home');
      setMobileMenuOpen(false);
      setSessionNotice(message || 'Your session expired. Please sign in again.');
    });

    setOnAccessExpiredHandler(() => {
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, accessExpired: true };
        void saveCachedUserProfile(updated);
        return updated;
      });
    });

    (async () => {
      const [persistedToken, cachedUser] = await Promise.all([
        loadPersistedSessionToken(),
        loadCachedUserProfile(),
      ]);
      if (!active) return;

      const canHydrateImmediately =
        Boolean(cachedUser) && (!Capacitor.isNativePlatform() || Boolean(persistedToken));

      if (canHydrateImmediately && cachedUser) {
        setUser(cachedUser);
        setActiveTab(cachedUser.role === 'admin' ? 'admin' : 'home');
        setRestoringSession(false);
        if (Capacitor.isNativePlatform()) {
          void SplashScreen.hide().catch(() => undefined);
        }
      }

      if (Capacitor.isNativePlatform() && !persistedToken) {
        if (active) setRestoringSession(false);
        void SplashScreen.hide().catch(() => undefined);
        return;
      }

      try {
        const res = await apiRequest<{ user: UserProfile; token?: string }>('/api/auth/me', {
          skipExpiredHandler: true,
          timeoutMs: 8_000,
        });
        if (!active) return;
        if (res.token) {
          setSessionToken(res.token);
        }
        if (res.user) {
          updateUserState(res.user);
          if (!canHydrateImmediately) {
            setActiveTab(res.user.role === 'admin' ? 'admin' : 'home');
          }
        }
      } catch (err) {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          setSessionToken(null);
          void saveCachedUserProfile(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setRestoringSession(false);
        }
        if (Capacitor.isNativePlatform()) {
          void SplashScreen.hide().catch(() => undefined);
        }
      }
    })();

    return () => {
      active = false;
      if (splashSafetyTimer) clearTimeout(splashSafetyTimer);
      setOnSessionExpiredHandler(null);
      setOnAccessExpiredHandler(null);
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let removeStateListener: (() => Promise<void>) | undefined;
    void CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        void runAndroidUpdateCheck();
      }
    })
      .then((handle) => {
        removeStateListener = () => handle.remove();
      })
      .catch(() => undefined);

    return () => {
      if (removeStateListener) {
        void removeStateListener();
      }
    };
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let removeListener: (() => Promise<void>) | undefined;
    void CapacitorApp.addListener('backButton', () => {
      if (availableUpdate && !isAdminRoute && user?.role !== 'admin') {
        if (availableUpdate.mandatory) {
          void CapacitorApp.minimizeApp().catch(() => undefined);
          return;
        }
        void snoozeOptionalAppUpdate(availableUpdate.release.versionCode);
        setAvailableUpdate(null);
        return;
      }
      if (showOfflineModal) {
        setShowOfflineModal(false);
        return;
      }
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if (!user && isAdminRoute) {
        exitAdminRoute();
        return;
      }
      if (user && activeTab !== (user.role === 'admin' ? 'admin' : 'home')) {
        setActiveTab(user.role === 'admin' ? 'admin' : 'home');
        return;
      }
      void CapacitorApp.minimizeApp().catch(() => undefined);
    })
      .then((handle) => {
        removeListener = () => handle.remove();
      })
      .catch(() => undefined);

    return () => {
      if (removeListener) {
        void removeListener();
      }
    };
  }, [activeTab, availableUpdate, isAdminRoute, mobileMenuOpen, showOfflineModal, user]);

  useEffect(() => {
    if (!user || isUserAccessExpired(user)) return;
    refreshStudentContext();
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      void handleSyncNow();
    }
    const onOnline = () => {
      void handleSyncNow();
      void refreshStudentContext();
    };
    window.addEventListener('online', onOnline);

    let removeNetworkListener: (() => Promise<void>) | undefined;
    if (Capacitor.isNativePlatform()) {
      void Network.addListener('networkStatusChange', (status) => {
        if (status.connected) {
          onOnline();
        }
      })
        .then((handle) => {
          removeNetworkListener = () => handle.remove();
        })
        .catch(() => undefined);
    }

    const onReadingUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ streakDays?: number; todaySeconds?: number; hasActiveSession?: boolean }>).detail;
      if (detail) {
        const studiedToday = (detail.todaySeconds ?? 0) > 0 || Boolean(detail.hasActiveSession);
        const rawDays = detail.streakDays ?? 0;
        setStreakInfo({
          days: studiedToday && rawDays === 0 ? 1 : rawDays,
          active: rawDays > 0 || studiedToday,
          studiedToday,
        });
      } else {
        invalidateApiCache('/api/student/reading');
        void refreshStudentContext();
      }
    };
    window.addEventListener('liftoff:reading-updated', onReadingUpdated);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('liftoff:reading-updated', onReadingUpdated);
      if (removeNetworkListener) {
        void removeNetworkListener();
      }
    };
  }, [user?.id, user?.selectedSubjectIds.join(','), user?.accessExpired]);

  useEffect(() => {
    if (!user || isUserAccessExpired(user)) return;
    const notificationsEnabled = Boolean(user.notificationsEnabled);
    bgFeedSinceRef.current = new Date().toISOString();
    let cancelled = false;

    async function pollGroupActivity() {
      if (cancelled) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      try {
        const res = await apiRequest<{
          serverNow?: string;
          unreadNotifications?: Array<{
            id: string;
            type: string;
            title: string;
            body: string;
          }>;
          recentGroupMessages?: Array<{
            id: string;
            channelId: string;
            channelName: string;
            authorName: string;
            messageType?: string;
            content: string;
            hasAttachment?: boolean;
            createdAt: string;
          }>;
        }>(`/api/notifications/background-feed?since=${encodeURIComponent(bgFeedSinceRef.current)}`, {
          timeoutMs: 8_000,
        });
        if (cancelled) return;
        if (res.serverNow) {
          bgFeedSinceRef.current = res.serverNow;
        }
        const incoming = res.recentGroupMessages ?? [];
        const freshMessages = incoming.filter((m) => {
          if (seenGroupToastIdsRef.current.has(m.id)) return false;
          if (activeTab === 'community' && activeCommunityChannelRef.current === m.channelId) {
            seenGroupToastIdsRef.current.add(m.id);
            return false;
          }
          return true;
        });

        if (freshMessages.length > 0) {
          const latest = freshMessages[freshMessages.length - 1];
          for (const msg of freshMessages) {
            seenGroupToastIdsRef.current.add(msg.id);
          }
          if (seenGroupToastIdsRef.current.size > 150) {
            seenGroupToastIdsRef.current = new Set(Array.from(seenGroupToastIdsRef.current).slice(-80));
          }
          const preview = latest.content.trim()
            ? latest.content.trim()
            : latest.hasAttachment
              ? '📷 Photo'
              : 'New message';
          setGroupToast({
            id: latest.id,
            channelId: latest.channelId,
            channelName: latest.channelName || 'General Class',
            authorName: latest.authorName,
            preview,
          });
          if (notificationsEnabled) {
            void showAppLocalNotification({
              title:
                latest.messageType === 'sunday_bible'
                  ? 'Sunday Bible Passage in General Class'
                  : `${latest.channelName || 'General Class'} · ${latest.authorName}`,
              body: preview,
              channelId:
                latest.messageType === 'sunday_bible' ? 'liftoff_sunday_bible' : 'liftoff_general',
            });
          }
        }
      } catch {
        // Silent background check when offline or weak network
      }
    }

    const timer = window.setInterval(() => {
      void pollGroupActivity();
    }, 9_000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [user?.id, user?.accessExpired, user?.notificationsEnabled, activeTab]);

  useEffect(() => {
    if (!groupToast) return;
    const timeout = window.setTimeout(() => {
      setGroupToast(null);
    }, 5500);
    return () => window.clearTimeout(timeout);
  }, [groupToast?.id]);

  useEffect(() => {
    if (restoringSession || isAdminRoute) return;
    let active = true;
    (async () => {
      const seen = await hasSeenFirstLaunchNotificationPrompt();
      if (!active || seen) return;
      const status = await getAppNotificationStatus();
      if (!active) return;
      if (status === 'prompt' || status === 'prompt-with-rationale') {
        setShowNotificationPrompt(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [restoringSession, isAdminRoute]);

  async function handleAllowNotificationsFromPrompt() {
    await markFirstLaunchNotificationPromptSeen();
    const res = await requestAppNotificationPermission();
    setShowNotificationPrompt(false);
    if (res.granted) {
      if (user) {
        try {
          const prefRes = await apiRequest<{ user: UserProfile }>('/api/student/preferences', {
            method: 'PATCH',
            body: { notificationsEnabled: true },
          });
          updateUserState(prefRes.user);
          invalidateApiCache('/api/notifications');
          void syncSundayReminderSchedule(true);
          const activeToken = getSessionToken() ?? (await loadPersistedSessionToken());
          const baseUrl = resolveSyncBaseUrl();
          if (activeToken && baseUrl) {
            void syncBackgroundNotificationConfig({ baseUrl, token: activeToken, enabled: true });
          }
          void refreshStudentContext(prefRes.user);
        } catch {
          void syncSundayReminderSchedule(true);
        }
      } else {
        pendingPreAuthNotifOptInRef.current = true;
        void syncSundayReminderSchedule(true);
      }
    }
  }

  function handleDismissNotificationPrompt() {
    void markFirstLaunchNotificationPromptSeen();
    setShowNotificationPrompt(false);
  }

  function handleAuthenticated(token: string, authenticatedUser: UserProfile) {
    setSessionToken(token);
    invalidateApiCache();
    setSessionNotice(null);
    updateUserState(authenticatedUser);
    setActiveTab(authenticatedUser.role === 'admin' ? 'admin' : 'home');
    setMobileMenuOpen(false);

    if (pendingPreAuthNotifOptInRef.current && !authenticatedUser.notificationsEnabled) {
      pendingPreAuthNotifOptInRef.current = false;
      void apiRequest<{ user: UserProfile }>('/api/student/preferences', {
        method: 'PATCH',
        body: { notificationsEnabled: true },
      })
        .then((res) => {
          updateUserState(res.user);
          void syncSundayReminderSchedule(true);
          void refreshStudentContext(res.user);
        })
        .catch(() => undefined);
    }
  }

  async function handleLogout() {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear local session regardless
    }
    setSessionToken(null);
    void clearBackgroundNotificationConfig();
    void saveCachedUserProfile(null);
    invalidateApiCache();
    setSessionNotice(null);
    setUser(null);
    setSubjects([]);
    setUnreadNotifications(0);
    setActiveTab('home');
    setMobileMenuOpen(false);
  }

  function openPrivateAdminRoute() {
    if (!Capacitor.isNativePlatform() && typeof window !== 'undefined') {
      window.history.pushState({}, '', '/admin');
    }
    setIsAdminRoute(true);
  }

  function exitAdminRoute() {
    if (typeof window !== 'undefined' && isAdminPath(window.location.pathname)) {
      window.history.pushState({}, '', '/');
    }
    setIsAdminRoute(false);
    setActiveTab('home');
  }

  function navigateTo(tab: AppTab) {
    if (tab === 'admin' && user?.role !== 'admin') {
      return;
    }
    setActiveTab(tab);
    setMobileMenuOpen(false);
  }

  if (restoringSession) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f6f8fa] dark:bg-[#070c17] p-6 text-slate-700 dark:text-slate-200 gap-4">
        <BrandMark size={48} className="shadow-sm" />
        <div className="text-center space-y-1">
          <div className="font-display font-bold text-base text-slate-900 dark:text-white tracking-tight">
            LiftOff Academy
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Restoring your study workspace…
          </div>
        </div>
      </div>
    );
  }

  const updatePromptNode =
    availableUpdate && !isAdminRoute && user?.role !== 'admin' ? (
      <AppUpdatePrompt
        update={availableUpdate}
        onRemindLater={() => {
          void snoozeOptionalAppUpdate(availableUpdate.release.versionCode);
          setAvailableUpdate(null);
        }}
      />
    ) : null;

  const notificationPromptNode = !isAdminRoute ? (
    <NotificationPermissionModal
      isOpen={showNotificationPrompt}
      onAllow={handleAllowNotificationsFromPrompt}
      onLater={handleDismissNotificationPrompt}
    />
  ) : null;

  if (!user) {
    if (isAdminRoute) {
      return (
        <AdminAuthGate
          sessionNotice={sessionNotice}
          onDismissSessionNotice={() => setSessionNotice(null)}
          onAuthenticated={handleAuthenticated}
          onExitAdminRoute={exitAdminRoute}
        />
      );
    }

    return (
      <div className="min-h-screen flex flex-col bg-[#f6f8fa] dark:bg-[#070c17]">
        {notificationPromptNode}
        {updatePromptNode}
        <OfflineBanner pendingSyncCount={pendingSyncCount} onSyncNow={handleSyncNow} />
        <div className="flex-1">
          <WelcomeGate
            settings={settings}
            sessionNotice={sessionNotice}
            onDismissSessionNotice={() => setSessionNotice(null)}
            onAuthenticated={handleAuthenticated}
            onOpenPrivateAdmin={openPrivateAdminRoute}
          />
        </div>
      </div>
    );
  }

  if (isAdminRoute && user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-center text-slate-900 dark:text-slate-100">
        {notificationPromptNode}
        {updatePromptNode}
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Administrator Access Required
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            This route is restricted to LiftOff Academy administrators.
          </p>
          <button
            type="button"
            onClick={exitAdminRoute}
            className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
          >
            Return to Student Workspace
          </button>
        </div>
      </div>
    );
  }

  if (isUserAccessExpired(user)) {
    return (
      <>
        {notificationPromptNode}
        {updatePromptNode}
        <AccessExpiredGate
          user={user}
          settings={settings}
          onRenewed={(updated) => updateUserState(updated)}
          onLogout={handleLogout}
        />
      </>
    );
  }

  if (user.role === 'student' && user.selectedSubjectIds.length !== 4) {
    return (
      <>
        {notificationPromptNode}
        {updatePromptNode}
        <SubjectSetupGate
          user={user}
          onCompleted={(updated) => updateUserState(updated)}
          onLogout={handleLogout}
        />
      </>
    );
  }

  const academicLockedForSunday = isSunday && user.role === 'student';

  const navItems: NavItemConfig[] = [
    {
      id: 'home',
      label: 'Dashboard',
      subtitle: 'Progress, study time, scores & alerts',
      icon: Home,
      group: 'core',
    },
    {
      id: 'planner',
      label: 'Study Planner',
      subtitle: 'Daily schedule & 3-hour reading timer',
      icon: CalendarRange,
      group: 'core',
      isAcademic: true,
    },
    {
      id: 'announcements',
      label: 'UTME News',
      subtitle: 'JAMB exam updates, deadlines & news',
      icon: Newspaper,
      group: 'core',
    },
    {
      id: 'notifications',
      label: 'Notifications',
      subtitle: 'Reminders & study updates',
      icon: Bell,
      group: 'core',
    },
    {
      id: 'lessons',
      label: 'Lessons',
      subtitle: 'Step-by-step UTME study notes',
      icon: BookOpen,
      group: 'learning',
      isAcademic: true,
    },
    {
      id: 'revision',
      label: 'Sticky Notes',
      subtitle: 'Visual sticky note stacks & flashcards',
      icon: Layers,
      group: 'learning',
      isAcademic: true,
    },
    {
      id: 'novel',
      label: '2027 Novel',
      subtitle: 'Wounds to Wings reader & guide',
      icon: BookMarked,
      group: 'learning',
      isAcademic: true,
    },
    {
      id: 'tutor',
      label: 'AI Tutor',
      subtitle: 'Guided explanations & problem solving',
      icon: Bot,
      group: 'learning',
      isAcademic: true,
    },
    {
      id: 'quizzes',
      label: 'CBT Drills',
      subtitle: 'Adaptive drills & subject practice',
      icon: ClipboardCheck,
      group: 'practice',
      isAcademic: true,
    },
    {
      id: 'mock',
      label: 'Mock Exam',
      subtitle: 'Weekly 4-subject UTME simulation',
      icon: Award,
      group: 'practice',
      isAcademic: true,
    },
    {
      id: 'tutorials',
      label: 'Class Schedule',
      subtitle: 'Weekly 8 PM subject timetable',
      icon: MessageSquare,
      group: 'practice',
      isAcademic: true,
    },
    {
      id: 'community',
      label: 'Classes & Chat',
      subtitle: 'Subject classes, live 8 PM, voice notes & Q&A',
      icon: Users,
      group: 'practice',
    },
  ];

  if (user.role === 'admin') {
    navItems.push({
      id: 'admin',
      label: 'Admin Console',
      subtitle: 'Real-time student analytics & management',
      icon: ShieldCheck,
      group: 'admin',
    });
  }

  const navGroups: Array<{ id: NavItemConfig['group']; title: string }> = [
    ...(user.role === 'admin' ? [{ id: 'admin' as const, title: 'Administration' }] : []),
    { id: 'core', title: 'Workspace' },
    { id: 'learning', title: 'Study Library' },
    { id: 'practice', title: 'Practice & Community' },
  ];

  const activeNavMeta = navItems.find((n) => n.id === activeTab) ?? navItems[0];
  const isAcademicTab = activeNavMeta?.isAcademic === true;

  // Compact 5-anchor mobile thumb bar (4 core targets + full Menu trigger)
  const mobilePrimaryItems: Array<{ id: AppTab; label: string; icon: typeof Home }> =
    user.role === 'admin'
      ? [
          { id: 'admin', label: 'Admin', icon: ShieldCheck },
          { id: 'home', label: 'Student View', icon: Home },
          { id: 'lessons', label: 'Lessons', icon: BookOpen },
          { id: 'quizzes', label: 'CBT', icon: ClipboardCheck },
        ]
      : [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'lessons', label: 'Lessons', icon: BookOpen },
          { id: 'revision', label: 'Stickies', icon: Layers },
          { id: 'quizzes', label: 'CBT', icon: ClipboardCheck },
        ];

  return (
    <div className="min-h-screen flex bg-[#f6f8fa] dark:bg-[#070c17] text-slate-900 dark:text-slate-100">
      {/* Desktop Categorized Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 sticky top-0 h-screen">
        <div className="h-16 px-5 border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-3 shrink-0">
          <BrandMark size={30} />
          <div className="min-w-0">
            <div className="font-display font-bold text-[15px] tracking-tight text-slate-900 dark:text-slate-100 truncate">
              LiftOff Academy
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {user.role === 'admin' ? 'Administrator Portal' : '2027 UTME'}
            </div>
          </div>
        </div>

        <nav aria-label="Primary Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => {
            const items = navItems.filter((item) => item.group === group.id);
            if (items.length === 0) return null;
            return (
              <div key={group.id} className="space-y-1">
                <div className="px-3 pb-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  {group.title}
                </div>
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-left text-sm flex items-center justify-between gap-2 press-feedback whitespace-nowrap ${
                          isActive
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white font-medium'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-[18px] h-[18px] shrink-0 ${
                              isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                            }`}
                            strokeWidth={isActive ? 2.2 : 1.85}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.id === 'notifications' && unreadNotifications > 0 && (
                          <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                            {unreadNotifications}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2 shrink-0">
          <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">{user.fullName}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => setShowOfflineModal(true)}
            className="w-full min-h-[40px] px-3 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2 whitespace-nowrap press-feedback"
          >
            <span className="flex items-center gap-2">
              <HardDrive className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Offline &amp; Data</span>
            </span>
            {pendingSyncCount > 0 && (
              <span className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                {pendingSyncCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full min-h-[40px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-2 whitespace-nowrap press-feedback"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
        <OfflineBanner pendingSyncCount={pendingSyncCount} onSyncNow={handleSyncNow} />

        {/* Clean Top App Bar */}
        <header className="sticky top-0 z-30 pt-safe bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 press-feedback"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => navigateTo(user.role === 'admin' ? 'admin' : 'home')}
                className="lg:hidden flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <BrandMark size={26} />
                <span className="font-display font-bold text-[15px] tracking-tight text-slate-900 dark:text-slate-100">
                  {activeTab === 'home' ? 'LiftOff' : activeNavMeta.label}
                </span>
              </button>

              <div className="hidden lg:flex items-center gap-2 min-w-0">
                <span className="font-display font-bold text-[15px] text-slate-900 dark:text-slate-100 truncate">
                  {activeNavMeta.label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {user.role === 'student' && (
                <button
                  type="button"
                  onClick={() => navigateTo('planner')}
                  title={
                    streakInfo.active
                      ? `${streakInfo.days}-day reading streak active`
                      : 'Start reading today to light your streak'
                  }
                  aria-label={`Study streak: ${streakInfo.days} days`}
                  className={`min-h-[38px] px-2.5 rounded-xl text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 press-feedback ${
                    streakInfo.active
                      ? 'bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  }`}
                >
                  <Flame
                    className={`w-4 h-4 shrink-0 ${
                      streakInfo.active
                        ? streakInfo.studiedToday
                          ? 'text-orange-500 fill-orange-500'
                          : 'text-amber-500 fill-amber-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className="font-mono tabular-nums">{streakInfo.days}</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                className="min-h-[38px] min-w-[38px] px-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 press-feedback"
              >
                {theme === 'dark' ? (
                  <Sun className="w-[18px] h-[18px] text-amber-400" />
                ) : (
                  <Moon className="w-[18px] h-[18px]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => navigateTo('notifications')}
                aria-label="Notifications"
                className={`relative min-h-[38px] min-w-[38px] px-2 rounded-xl flex items-center justify-center gap-1 shrink-0 press-feedback ${
                  activeTab === 'notifications'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadNotifications > 0 && (
                  <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {unreadNotifications > 99 ? '99+' : unreadNotifications}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 scroll-pb-keyboard">
          <ErrorBoundary onReset={() => navigateTo(user.role === 'admin' ? 'admin' : 'home')}>
            <Suspense fallback={<WorkspaceLoader />}>
              <div key={activeTab} className="animate-view-enter">
              {academicLockedForSunday && isAcademicTab ? (
                <SundayReflectionView onOpenGeneralClass={() => navigateTo('community')} />
              ) : (
                <>
                  {activeTab === 'home' && (
                    <StudentDashboard
                      user={user}
                      onUserUpdated={(updated) => updateUserState(updated)}
                      onOpenSubject={(subjectId) => {
                        setLessonTarget({ subjectId, lessonId: null });
                        navigateTo('lessons');
                      }}
                      onOpenLesson={(subjectId, lessonId) => {
                        setLessonTarget({ subjectId, lessonId });
                        navigateTo('lessons');
                      }}
                      onStartAdaptiveDrill={(
                        modeOrTarget: AdaptivePracticeMode | PracticeLaunchTarget,
                      ) => {
                        setPendingPracticeTarget(
                          typeof modeOrTarget === 'string' ? { mode: modeOrTarget } : modeOrTarget,
                        );
                        navigateTo('quizzes');
                      }}
                      onNavigateTab={(tab) => navigateTo(tab)}
                      onUnreadCountChange={(count) => setUnreadNotifications(count)}
                    />
                  )}

                  {activeTab === 'planner' && (
                    <StudyPlannerSection
                      user={user}
                      subjects={subjects}
                      onStartQuiz={() => navigateTo('quizzes')}
                      onOpenLesson={(subjectId, lessonId) => {
                        setLessonTarget({ subjectId, lessonId });
                        navigateTo('lessons');
                      }}
                      onPracticeTopic={(subjectId, syllabusTopicId, topicTitle) => {
                        setPendingPracticeTarget({
                          mode: 'topic',
                          subjectId,
                          syllabusTopicId,
                          topicTitle,
                        });
                        navigateTo('quizzes');
                      }}
                      onQueuedOfflineAction={refreshSyncCount}
                    />
                  )}

                  {activeTab === 'lessons' && (
                    <LessonsSection
                      initialSubjectId={lessonTarget.subjectId}
                      initialLessonId={lessonTarget.lessonId}
                      onPracticeTopic={(subjectId, syllabusTopicId, topicTitle) => {
                        setPendingPracticeTarget({
                          mode: 'topic',
                          subjectId,
                          syllabusTopicId,
                          topicTitle,
                        });
                        navigateTo('quizzes');
                      }}
                      onQueuedOfflineAction={refreshSyncCount}
                    />
                  )}

                  {activeTab === 'revision' && (
                    <QuickRevisionSection
                      isSunday={isSunday}
                      onNavigate={(tab) => navigateTo(tab)}
                    />
                  )}

                  {activeTab === 'novel' && (
                    <NovelStudySection
                      selectedSubjectIds={user.selectedSubjectIds}
                      onLaunchNovelDrill={() => {
                        setPendingPracticeTarget({ mode: 'novel' });
                        navigateTo('quizzes');
                      }}
                      onQueuedOfflineAction={refreshSyncCount}
                    />
                  )}

                  {activeTab === 'tutor' && <AiTutorSection user={user} />}

                  {activeTab === 'tutorials' && (
                    <TutorialsSection
                      user={user}
                      onOpenBrainstorming={() => navigateTo('community')}
                      onOpenSubjectClass={(channelId) => {
                        setTargetCommunityChannelId(channelId);
                        navigateTo('community');
                      }}
                    />
                  )}

                  {activeTab === 'quizzes' && (
                    <QuizzesSection
                      initialPracticeTarget={pendingPracticeTarget}
                      onConsumedInitialTarget={() => setPendingPracticeTarget(null)}
                      onQueuedOfflineAction={refreshSyncCount}
                    />
                  )}

                  {activeTab === 'mock' && <MockExamSection />}

                  {activeTab === 'community' && (
                    <CommunitySection
                      user={user}
                      initialChannelId={targetCommunityChannelId}
                      onConsumedInitialChannel={() => setTargetCommunityChannelId(null)}
                      onActiveChannelChange={(chId) => {
                        activeCommunityChannelRef.current = chId;
                      }}
                    />
                  )}

                  {activeTab === 'announcements' && (
                    <UtmeAnnouncementsSection
                      jambExamDate={settings.jambExamDate}
                      jambExamLabel={settings.jambExamLabel}
                    />
                  )}

                  {activeTab === 'notifications' && (
                    <NotificationCenter
                      user={user}
                      onUserUpdated={(updated) => updateUserState(updated)}
                      onUnreadCountChange={(count) => setUnreadNotifications(count)}
                    />
                  )}

                  {activeTab === 'admin' && user.role === 'admin' && (
                    <AdminDashboard
                      onSettingsUpdated={() => {
                        invalidateApiCache('/api/public/config');
                        invalidateApiCache('/api/subjects');
                        invalidateApiCache('/api/sunday/passage');
                        refreshConfig();
                        refreshStudentContext();
                      }}
                      onOpenCommunity={() => navigateTo('community')}
                    />
                  )}
                </>
              )}
              </div>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      {/* Mobile Slide-Over Categorized Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Full Navigation Menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[304px] max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col pt-safe pb-safe">
            <div className="h-16 px-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandMark size={30} />
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-slate-900 dark:text-slate-100 truncate">
                    {user.fullName}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 press-feedback"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto touch-scroll px-3 py-4 space-y-5">
              {navGroups.map((group) => {
                const items = navItems.filter((item) => item.group === group.id);
                if (items.length === 0) return null;
                return (
                  <div key={group.id} className="space-y-1">
                    <div className="px-3 pb-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {group.title}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo(item.id)}
                            className={`w-full min-h-[46px] px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 press-feedback ${
                              isActive
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 font-semibold'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800 font-medium'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Icon
                                className={`w-[18px] h-[18px] shrink-0 ${
                                  isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                                }`}
                                strokeWidth={isActive ? 2.2 : 1.85}
                              />
                              <span className="text-sm truncate">{item.label}</span>
                            </span>
                            {item.id === 'notifications' && unreadNotifications > 0 && (
                              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                                {unreadNotifications}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowOfflineModal(true);
                }}
                className="w-full min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2 press-feedback"
              >
                <span className="flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Offline &amp; Data</span>
                </span>
                {pendingSyncCount > 0 && (
                  <span className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                    {pendingSyncCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full min-h-[44px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2 press-feedback"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <OfflineManagerModal
        isOpen={showOfflineModal}
        onClose={() => setShowOfflineModal(false)}
        selectedSubjectIds={user.selectedSubjectIds}
        pendingSyncCount={pendingSyncCount}
        onRefreshSyncCount={refreshSyncCount}
      />

      {/* Mobile Fixed Bottom Thumb Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 dark:bg-slate-900/92 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {mobilePrimaryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl press-feedback ${
                  isActive ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-500 dark:text-slate-400 font-medium'
                }`}
              >
                <span
                  className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                    isActive ? 'bg-emerald-50 dark:bg-emerald-950/70' : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.3 : 1.85} />
                </span>
                <span className="text-[11px] leading-none tracking-tight truncate max-w-full px-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl press-feedback ${
              mobileMenuOpen || !mobilePrimaryItems.some((m) => m.id === activeTab)
                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400 font-medium'
            }`}
          >
            <span
              className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                mobileMenuOpen || !mobilePrimaryItems.some((m) => m.id === activeTab)
                  ? 'bg-emerald-50 dark:bg-emerald-950/70'
                  : 'bg-transparent'
              }`}
            >
              <LayoutGrid className="w-5 h-5" strokeWidth={mobileMenuOpen ? 2.3 : 1.85} />
            </span>
            <span className="text-[11px] leading-none tracking-tight">More</span>
          </button>
        </div>
      </nav>

      {/* Clean WhatsApp-Style Floating Group Message Notification */}
      {groupToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 left-4 sm:left-auto sm:w-[360px] z-50 pt-safe"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                const chId = groupToast.channelId;
                setGroupToast(null);
                setTargetCommunityChannelId(chId);
                navigateTo('community');
              }}
              className="flex-1 min-w-0 flex items-center gap-3 text-left"
            >
              <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {groupToast.channelName}
                  </span>
                  <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 shrink-0">
                    now
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {groupToast.authorName}:
                  </span>{' '}
                  {groupToast.preview}
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setGroupToast(null)}
              aria-label="Dismiss message notification"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {notificationPromptNode}
      {updatePromptNode}
    </div>
  );
}
