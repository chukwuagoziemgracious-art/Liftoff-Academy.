import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { apiRequest, resolveApiUrl } from './api';
import type { AppUpdateCheckResponse } from '../types/app';

export interface InstalledAppInfo {
  packageName: string;
  versionCode: number;
  versionName: string;
  canRequestPackageInstalls: boolean;
  signingCertSha256: string;
}

export interface UpdateDownloadProgressEvent {
  stage: 'downloading' | 'verifying' | 'installing';
  progress: number;
  downloadedBytes: number;
  totalBytes: number;
}

interface AppUpdaterPlugin {
  getAppInfo(): Promise<InstalledAppInfo>;
  canRequestPackageInstalls(): Promise<{ granted: boolean }>;
  openInstallPermissionSettings(): Promise<void>;
  downloadAndInstallApk(options: {
    url: string;
    expectedSha256: string;
  }): Promise<{ status: 'installing' | 'permission_required'; verifiedSha256?: string }>;
  installVerifiedApk(options: {
    expectedSha256: string;
  }): Promise<{ status: 'installing' | 'permission_required' }>;
  clearCachedApk(): Promise<void>;
  addListener(
    eventName: 'updateDownloadProgress',
    listenerFunc: (event: UpdateDownloadProgressEvent) => void,
  ): Promise<PluginListenerHandle>;
}

const AppUpdater = registerPlugin<AppUpdaterPlugin>('AppUpdater');

const SNOOZE_KEY = 'liftoff_apk_update_snooze';
const SNOOZE_DURATION_MS = 12 * 60 * 60 * 1000; // 12 hours for optional updates

export function isAndroidNativeApp(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export async function getInstalledAndroidAppInfo(): Promise<InstalledAppInfo | null> {
  if (!isAndroidNativeApp()) return null;
  try {
    return await AppUpdater.getAppInfo();
  } catch {
    return null;
  }
}

export async function canInstallAndroidPackages(): Promise<boolean> {
  if (!isAndroidNativeApp()) return false;
  try {
    const res = await AppUpdater.canRequestPackageInstalls();
    return Boolean(res.granted);
  } catch {
    return false;
  }
}

export async function openAndroidInstallSettings(): Promise<void> {
  if (!isAndroidNativeApp()) return;
  await AppUpdater.openInstallPermissionSettings();
}

export async function snoozeOptionalAppUpdate(versionCode: number): Promise<void> {
  try {
    await Preferences.set({
      key: SNOOZE_KEY,
      value: JSON.stringify({
        versionCode,
        snoozedUntil: Date.now() + SNOOZE_DURATION_MS,
      }),
    });
  } catch {
    // Non-blocking preference error
  }
}

async function isVersionSnoozed(versionCode: number): Promise<boolean> {
  try {
    const { value } = await Preferences.get({ key: SNOOZE_KEY });
    if (!value) return false;
    const parsed = JSON.parse(value) as { versionCode?: number; snoozedUntil?: number };
    return (
      parsed.versionCode === versionCode &&
      typeof parsed.snoozedUntil === 'number' &&
      Date.now() < parsed.snoozedUntil
    );
  } catch {
    return false;
  }
}

export interface AvailableAppUpdateState {
  installedVersionCode: number;
  installedVersionName: string;
  mandatory: boolean;
  release: NonNullable<AppUpdateCheckResponse['latestRelease']> & {
    resolvedDownloadUrl: string;
  };
}

export async function checkForAndroidUpdate(options?: {
  ignoreSnooze?: boolean;
}): Promise<AvailableAppUpdateState | null> {
  if (!isAndroidNativeApp()) return null;

  const info = await getInstalledAndroidAppInfo();
  if (!info) return null;

  const res = await apiRequest<AppUpdateCheckResponse>(
    `/api/app/update-check?platform=android&versionCode=${encodeURIComponent(info.versionCode)}`,
    {
      token: null,
      skipExpiredHandler: true,
    },
  );

  if (!res.updateAvailable || !res.latestRelease) {
    return null;
  }

  if (!res.mandatory && !options?.ignoreSnooze) {
    const snoozed = await isVersionSnoozed(res.latestRelease.versionCode);
    if (snoozed) return null;
  }

  return {
    installedVersionCode: info.versionCode,
    installedVersionName: info.versionName,
    mandatory: res.mandatory,
    release: {
      ...res.latestRelease,
      resolvedDownloadUrl: resolveApiUrl(res.latestRelease.downloadUrl),
    },
  };
}

export async function downloadAndInstallAndroidUpdate(
  update: AvailableAppUpdateState,
): Promise<{ status: 'installing' | 'permission_required' }> {
  return AppUpdater.downloadAndInstallApk({
    url: update.release.resolvedDownloadUrl,
    expectedSha256: update.release.sha256,
  });
}

export async function installAlreadyVerifiedAndroidUpdate(
  update: AvailableAppUpdateState,
): Promise<{ status: 'installing' | 'permission_required' }> {
  return AppUpdater.installVerifiedApk({
    expectedSha256: update.release.sha256,
  });
}

export async function listenUpdateDownloadProgress(
  onProgress: (event: UpdateDownloadProgressEvent) => void,
): Promise<() => void> {
  if (!isAndroidNativeApp()) return () => undefined;
  const handle = await AppUpdater.addListener('updateDownloadProgress', onProgress);
  return () => {
    void handle.remove();
  };
}
