import { useEffect, useState } from 'react';
import { Bell, BellRing, Check, Clock, Smartphone } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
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
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [timeSlot1, setTimeSlot1] = useState(user.preferredReadingTimes[0] ?? '16:00');
  const [timeSlot2, setTimeSlot2] = useState(user.preferredReadingTimes[1] ?? '20:30');
  const [browserPermission, setBrowserPermission] = useState<string>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? window.Notification.permission
      : 'unsupported',
  );
  const [savingPrefs, setSavingPrefs] = useState(false);

  async function loadNotifications() {
    setLoading(true);
    try {
      const res = await apiRequest<{ notifications: AppNotification[]; unreadCount: number }>(
        '/api/notifications',
      );
      setNotifications(res.notifications);
      onUnreadCountChange(res.unreadCount);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  async function handleMarkRead(id: string) {
    await apiRequest(`/api/notifications/${id}/read`, { method: 'POST' });
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, isRead: true } : n));
      onUnreadCountChange(next.filter((n) => !n.isRead).length);
      return next;
    });
  }

  async function handleMarkAllRead() {
    await apiRequest('/api/notifications/read-all', { method: 'POST' });
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    onUnreadCountChange(0);
  }

  async function handleEnableBrowserNotifications() {
    setError(null);
    setFeedback(null);
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      setError('This browser does not support standard Web Notifications. In-app alerts remain active.');
      return;
    }

    try {
      const perm = await window.Notification.requestPermission();
      setBrowserPermission(perm);
      if (perm === 'granted') {
        const res = await apiRequest<{ user: UserProfile }>('/api/student/preferences', {
          method: 'PATCH',
          body: { notificationsEnabled: true },
        });
        onUserUpdated(res.user);
        setFeedback('Browser alerts enabled while LiftOff Academy is open.');
        new window.Notification('LiftOff Academy Reminders Active', {
          body: 'You will receive browser reminders for reading targets, 8:00 PM tutorials, and Saturday mock exams while this tab is open.',
        });
      } else {
        setError(
          'Notification permission was not granted. You can still read every alert inside this Notification Centre.',
        );
      }
    } catch {
      setError('Unable to request notification permission.');
    }
  }

  async function handleSaveReadingTimes(e: React.FormEvent) {
    e.preventDefault();
    setSavingPrefs(true);
    setError(null);
    setFeedback(null);
    try {
      const times = [timeSlot1, timeSlot2].filter((t) => /^\d{2}:\d{2}$/.test(t));
      const res = await apiRequest<{ user: UserProfile }>('/api/student/preferences', {
        method: 'PATCH',
        body: { preferredReadingTimes: times },
      });
      onUserUpdated(res.user);
      setFeedback('Preferred reading reminder times saved (WAT).');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to save reading times.');
    } finally {
      setSavingPrefs(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Reminder & Browser Alert Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveReadingTimes}
          className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Preferred Daily Reading Times (WAT)
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Choose two preferred daily study windows (Monday–Saturday). LiftOff Academy sends
            gentle reminders to help you complete your 3-hour daily reading goal.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="pref-t1" className="block text-xs font-medium text-slate-700 mb-1">
                First Session
              </label>
              <input
                id="pref-t1"
                type="time"
                value={timeSlot1}
                onChange={(e) => setTimeSlot1(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>
            <div>
              <label htmlFor="pref-t2" className="block text-xs font-medium text-slate-700 mb-1">
                Second Session
              </label>
              <input
                id="pref-t2"
                type="time"
                value={timeSlot2}
                onChange={(e) => setTimeSlot2(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingPrefs}
            className="min-h-[44px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
          >
            {savingPrefs ? 'Saving...' : 'Save Reminder Times'}
          </button>
        </form>

        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Device Alert Status & Android Guidance
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            In-app reminders always appear below. You can also opt in to Browser Notifications while
            the app is open. Full background push when the browser is closed requires a Web Push
            VAPID service on the deployed server.
          </p>
          <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
            <div>
              Browser Notification Status:{' '}
              <strong className="uppercase">{browserPermission}</strong>
            </div>
            <div>
              Android Chrome tip: tap the browser menu (⋮) and choose{' '}
              <strong>Add to Home screen</strong> for fast daily access.
            </div>
          </div>
          <button
            type="button"
            onClick={handleEnableBrowserNotifications}
            disabled={browserPermission === 'unsupported'}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-sm font-semibold text-slate-900 flex items-center gap-2"
          >
            <BellRing className="w-4 h-4 text-emerald-600" />
            <span>
              {browserPermission === 'granted'
                ? 'Browser Alerts Granted'
                : 'Enable Browser Notifications'}
            </span>
          </button>
        </section>
      </div>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-900">
          {feedback}
        </div>
      )}
      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-900">
          {error}
        </div>
      )}

      {/* In-App Notifications Feed */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">Notification Centre</h2>
          </div>
          {notifications.some((n) => !n.isRead) && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="min-h-[38px] px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              Mark All Read
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Loading alerts...</p>
        ) : notifications.length === 0 ? (
          <p className="text-sm text-slate-500">No notifications yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`py-3.5 flex items-start justify-between gap-4 ${
                  n.isRead ? 'opacity-75' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-emerald-700 uppercase">
                      {n.type.replace('_', ' ')}
                    </span>
                    <span>·</span>
                    <span>{new Date(n.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="font-semibold text-sm text-slate-900">{n.title}</div>
                  <p className="text-sm text-slate-600">{n.body}</p>
                </div>

                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(n.id)}
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1 shrink-0"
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
