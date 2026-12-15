import { Capacitor, registerPlugin } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import type { AppNotification } from '../types/app';

export type NotificationPermissionStatus =
  | 'granted'
  | 'denied'
  | 'prompt'
  | 'prompt-with-rationale'
  | 'unsupported';

interface LiftoffNotificationsPlugin {
  getPermissionStatus(): Promise<{
    status: NotificationPermissionStatus;
    platform: string;
    sdkInt?: number;
  }>;
  requestPermission(): Promise<{
    granted: boolean;
    status: NotificationPermissionStatus;
    platform: string;
  }>;
  openNotificationSettings(): Promise<void>;
  showLocalNotification(options: {
    id?: number;
    title: string;
    body: string;
    channelId?: string;
  }): Promise<{ shown: boolean }>;
  syncSundayBibleReminder(options: { enabled: boolean }): Promise<{ enabled: boolean }>;
  configureBackgroundSync(options: {
    baseUrl: string;
    token: string;
    enabled: boolean;
  }): Promise<{ configured: boolean }>;
  clearBackgroundSync(): Promise<void>;
}

const LiftoffNotifications = registerPlugin<LiftoffNotificationsPlugin>('LiftoffNotifications');

const FIRST_LAUNCH_PROMPT_KEY = 'liftoff_notif_prompt_seen_v1';
const SHOWN_OS_NOTIF_IDS_KEY = 'liftoff_shown_os_notif_ids_v1';

export function isAndroidNativeNotifications(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export async function hasSeenFirstLaunchNotificationPrompt(): Promise<boolean> {
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem(FIRST_LAUNCH_PROMPT_KEY) === '1') {
      return true;
    }
    if (Capacitor.isNativePlatform()) {
      const { value } = await Preferences.get({ key: FIRST_LAUNCH_PROMPT_KEY });
      if (value === '1') {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(FIRST_LAUNCH_PROMPT_KEY, '1');
        }
        return true;
      }
    }
  } catch {
    // Ignore storage read failure
  }
  return false;
}

export async function markFirstLaunchNotificationPromptSeen(): Promise<void> {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(FIRST_LAUNCH_PROMPT_KEY, '1');
    }
    if (Capacitor.isNativePlatform()) {
      await Preferences.set({ key: FIRST_LAUNCH_PROMPT_KEY, value: '1' });
    }
  } catch {
    // Ignore storage write failure
  }
}

export async function getAppNotificationStatus(): Promise<NotificationPermissionStatus> {
  if (isAndroidNativeNotifications()) {
    try {
      const res = await LiftoffNotifications.getPermissionStatus();
      return res.status;
    } catch {
      return 'prompt';
    }
  }
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  const perm = window.Notification.permission;
  if (perm === 'granted') return 'granted';
  if (perm === 'denied') return 'denied';
  return 'prompt';
}

export async function requestAppNotificationPermission(): Promise<{
  granted: boolean;
  status: NotificationPermissionStatus;
}> {
  if (isAndroidNativeNotifications()) {
    try {
      const res = await LiftoffNotifications.requestPermission();
      return { granted: Boolean(res.granted), status: res.status };
    } catch {
      return { granted: false, status: 'denied' };
    }
  }

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { granted: false, status: 'unsupported' };
  }

  try {
    const perm = await window.Notification.requestPermission();
    const status: NotificationPermissionStatus =
      perm === 'granted' ? 'granted' : perm === 'denied' ? 'denied' : 'prompt';
    return { granted: perm === 'granted', status };
  } catch {
    return { granted: false, status: 'denied' };
  }
}

export async function openAndroidNotificationSettings(): Promise<void> {
  if (!isAndroidNativeNotifications()) return;
  await LiftoffNotifications.openNotificationSettings();
}

export async function showAppLocalNotification(params: {
  id?: number;
  title: string;
  body: string;
  channelId?: 'liftoff_general' | 'liftoff_announcements' | 'liftoff_sunday_bible';
}): Promise<boolean> {
  if (isAndroidNativeNotifications()) {
    try {
      const res = await LiftoffNotifications.showLocalNotification(params);
      return Boolean(res.shown);
    } catch {
      return false;
    }
  }

  if (
    typeof window !== 'undefined' &&
    'Notification' in window &&
    window.Notification.permission === 'granted'
  ) {
    try {
      new window.Notification(params.title, { body: params.body });
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export async function syncSundayReminderSchedule(enabled: boolean): Promise<void> {
  if (!isAndroidNativeNotifications()) return;
  try {
    await LiftoffNotifications.syncSundayBibleReminder({ enabled });
  } catch {
    // Non-blocking native sync
  }
}

export async function syncBackgroundNotificationConfig(params: {
  baseUrl: string;
  token: string;
  enabled: boolean;
}): Promise<void> {
  if (!isAndroidNativeNotifications()) return;
  try {
    await LiftoffNotifications.configureBackgroundSync(params);
  } catch {
    // Non-blocking native sync
  }
}

export async function clearBackgroundNotificationConfig(): Promise<void> {
  if (!isAndroidNativeNotifications()) return;
  try {
    await LiftoffNotifications.clearBackgroundSync();
  } catch {
    // Non-blocking native sync
  }
}

function getShownNotificationIds(): string[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SHOWN_OS_NOTIF_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function rememberShownNotificationIds(ids: string[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const existing = getShownNotificationIds();
    const merged = Array.from(new Set([...ids, ...existing])).slice(0, 80);
    localStorage.setItem(SHOWN_OS_NOTIF_IDS_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage error
  }
}

export async function dispatchUnreadNotificationsToDevice(
  notifications: AppNotification[],
  userEnabled: boolean,
): Promise<void> {
  if (!userEnabled || notifications.length === 0) return;
  const status = await getAppNotificationStatus();
  if (status !== 'granted') return;

  const alreadyShown = new Set(getShownNotificationIds());
  const newlyShown: string[] = [];

  for (const notif of notifications.slice(0, 5)) {
    if (notif.isRead || alreadyShown.has(notif.id)) continue;
    const isSundayBible = /Sunday Bible Passage/i.test(notif.title);
    const channelId = isSundayBible
      ? 'liftoff_sunday_bible'
      : notif.type === 'announcement'
        ? 'liftoff_announcements'
        : 'liftoff_general';
    const shown = await showAppLocalNotification({
      title: notif.title,
      body: notif.body,
      channelId,
    });
    if (shown) {
      newlyShown.push(notif.id);
    }
  }

  if (newlyShown.length > 0) {
    rememberShownNotificationIds(newlyShown);
  }
}
