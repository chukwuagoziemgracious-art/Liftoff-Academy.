import { useEffect, useState } from 'react';
import { Bell, BellRing, Check, Clock, Settings, Smartphone } from 'lucide-react';
import {
  apiRequest,
  ApiError,
  cachedApiRequest,
  getApiBaseUrl,
  getCachedApiData,
  getSessionToken,
  invalidateApiCache,
  loadPersistedSessionToken,
  saveCachedUserProfile,
} from '../lib/api';
import {
  dispatchUnreadNotificationsToDevice,
  getAppNotificationStatus,
  isAndroidNativeNotifications,
  markFirstLaunchNotificationPromptSeen,
  openAndroidNotificationSettings,
  requestAppNotificationPermission,
  showAppLocalNotification,
  syncBackgroundNotificationConfig,
  syncSundayReminderSchedule,
  type NotificationPermissionStatus,
} from '../lib/notifications';
import type { AppNotification, UserProfile } from '../types/app';

interface NotificationCenterProps {
  user: UserProfile;
  onUserUpdated: (user: UserProfile) => void;
  onUnreadCountChange: (count: number) => void;
}

export function NotificationCenter({
  user,
  onUserUpdated,
  onUnreadCountChange,
}: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<AppNotification[]>(
    () =>
      getCachedApiData<{ notifications: AppNotification[]; unreadCount: number }>(
        '/api/notifications',
      )?.notifications ?? [],
  );
  const [loading, setLoading] = useState(() => notifications.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [timeSlot1, setTimeSlot1] = useState(user.preferredReadingTimes[0] ?? '16:00');
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermissionStatus>('prompt');
  const [savingPrefs, setSavingPrefs] = useState(false);

  const isAndroid = isAndroidNativeNotifications();

  async function loadNotifications(forceRefresh = false) {
    if (notifications.length === 0) setLoading(true);
    try {
      const res = await cachedApiRequest<{ notifications: AppNotification[]; unreadCount: number }>(
        '/api/notifications',
        { ttlMs: 15_000, forceRefresh },
      );
      setNotifications(res.notifications);
      onUnreadCountChange(res.unreadCount);
      if (user.notificationsEnabled) {
        void dispatchUnreadNotificationsToDevice(res.notifications, true);
      }
    } catch (err) {
      if (notifications.length === 0) {
        setError(err instanceof ApiError ? err.message : 'Unable to load notifications.');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNotifications(notifications.length > 0);
    void getAppNotificationStatus().then(setPermissionStatus);
  }, []);

  async function handleMarkRead(id: string) {
    await apiRequest(`/api/notifications/${id}/read`, { method: 'POST' });
    invalidateApiCache('/api/notifications');
    invalidateApiCache('/api/student/dashboard');
    const next = notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    setNotifications(next);
    onUnreadCountChange(next.filter((n) => !n.isRead).length);
  }

  async function handleMarkAllRead() {
    await apiRequest('/api/notifications/read-all', { method: 'POST' });
    invalidateApiCache('/api/notifications');
    invalidateApiCache('/api/student/dashboard');
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    onUnreadCountChange(0);
  }

  async function handleEnableDeviceNotifications() {
    setError(null);
    setFeedback(null);
    await markFirstLaunchNotificationPromptSeen();

    const result = await requestAppNotificationPermission();
    setPermissionStatus(result.status);

    if (result.status === 'unsupported') {
      setError(
        'This browser does not support standard Web Notifications. In-app alerts remain active.',
      );
      return;
    }

    if (result.granted) {
      try {
        const res = await apiRequest<{ user: UserProfile }>('/api/student/preferences', {
          method: 'PATCH',
          body: { notificationsEnabled: true },
        });
        onUserUpdated(res.user);
        void saveCachedUserProfile(res.user);
        await syncSundayReminderSchedule(true);
        const token = getSessionToken() ?? (await loadPersistedSessionToken());
        const baseUrl =
          getApiBaseUrl() ||
          (typeof window !== 'undefined' && window.location.origin.startsWith('https://')
            ? window.location.origin
            : '');
        if (token && baseUrl) {
          await syncBackgroundNotificationConfig({ baseUrl, token, enabled: true });
        }
        setFeedback(
          isAndroid
            ? 'Android notifications and Sunday Bible alerts (Africa/Lagos) are active.'
            : 'Browser alerts and Sunday Bible notifications are active.',
        );
        await showAppLocalNotification({
          title: 'LiftOff Academy Reminders Active',
          body: 'You will receive alerts for General Class & study group messages, once-daily Duolingo-style streak reminders (Mon–Sat), Sunday Bible passages, 8:00 PM tutorials, and Saturday mock exams.',
          channelId: 'liftoff_general',
        });
        void loadNotifications(true);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Unable to save notification preference.');
      }
    } else {
      setError(
        isAndroid
          ? 'Android notification permission was not granted. Tap "Open Android Settings" below to enable notifications anytime.'
          : 'Notification permission was not granted. You can still read every alert inside this Notification Centre.',
      );
    }
  }

  async function handleSaveReadingTimes(e: React.FormEvent) {
    e.preventDefault();
    setSavingPrefs(true);
    setError(null);
    setFeedback(null);
    try {
      const times = [timeSlot1].filter((t) => /^\d{2}:\d{2}$/.test(t));
      const res = await apiRequest<{ user: UserProfile }>('/api/student/preferences', {
        method: 'PATCH',
        body: { preferredReadingTimes: times },
      });
      onUserUpdated(res.user);
      void saveCachedUserProfile(res.user);
      setFeedback('Daily study reminder time saved (Mon–Sat · Africa/Lagos).');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to save reminder time.');
    } finally {
      setSavingPrefs(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Reminder & Device Alert Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveReadingTimes}
          className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Daily Duolingo-Style Reminders (Mon–Sat · WAT)
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            LiftOff Academy sends one adaptive, streak-saving reminder per study day—every{' '}
            <strong className="text-slate-800 dark:text-slate-100">Monday to Saturday</strong> (Africa/Lagos)
            —adjusting to your study progress, late-evening streak rescue, and Saturday Mock prep. Sundays remain rest days.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {['Once Daily (Mon–Sat)', 'Evening Streak Rescue', 'Sunday Rest Day'].map((label) => (
              <span
                key={label}
                className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-medium"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="max-w-xs">
            <label htmlFor="pref-t1" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Preferred Reminder Time (WAT)
            </label>
            <input
              id="pref-t1"
              type="time"
              value={timeSlot1}
              onChange={(e) => setTimeSlot1(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={savingPrefs}
            className="min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold"
          >
            {savingPrefs ? 'Saving...' : 'Save Reminder Time'}
          </button>
        </form>

        <section className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Device Notification Status &amp; Sunday Alerts
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            In-app reminders always appear below. When device notifications are allowed, you also
            receive alerts for weekly Sunday Bible passages (Africa/Lagos), 8:00 PM tutorials, and
            mock exam schedules.
          </p>
          <div className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1">
            <div>
              {isAndroid ? 'Android Permission Status:' : 'Browser Notification Status:'}{' '}
              <strong className="uppercase">{permissionStatus}</strong>
            </div>
            <div>
              Sunday Bible Notifications:{' '}
              <strong className={user.notificationsEnabled ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}>
                {user.notificationsEnabled ? 'Enabled (Africa/Lagos)' : 'Not enabled yet'}
              </strong>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleEnableDeviceNotifications}
              disabled={permissionStatus === 'unsupported'}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2"
            >
              <BellRing className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {permissionStatus === 'granted' && user.notificationsEnabled
                  ? 'Notifications Active'
                  : isAndroid
                    ? 'Enable Android Notifications'
                    : 'Enable Browser Notifications'}
              </span>
            </button>

            {isAndroid && permissionStatus !== 'granted' && (
              <button
                type="button"
                onClick={() => void openAndroidNotificationSettings()}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
              >
                <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>Open Android Settings</span>
              </button>
            )}
          </div>
        </section>
      </div>

      {feedback && (
        <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200">
          {feedback}
        </div>
      )}
      {error && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
          {error}
        </div>
      )}

      {/* In-App Notifications Feed */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Notification Centre</h2>
          </div>
          {notifications.some((n) => !n.isRead) && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Mark All Read
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading alerts...</p>
        ) : notifications.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No notifications yet.</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`py-3.5 flex items-start justify-between gap-4 ${
                  n.isRead ? 'opacity-75' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
                      {n.type.replace('_', ' ')}
                    </span>
                    <span>·</span>
                    <span>{new Date(n.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">{n.title}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{n.body}</p>
                </div>

                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(n.id)}
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1 shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Read</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
