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

async function getGitHubLatestAndroidRelease(
  installedVersionCode: number,
): Promise<AppUpdateCheckResponse | null> {
  const releaseResponse = await fetch(
    'https://api.github.com/repos/chukwuagoziemgracious-art/Liftoff-Academy./releases/latest',
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      cache: 'no-store',
    },
  );
  if (!releaseResponse.ok) return null;

  const githubRelease = (await releaseResponse.json()) as {
    tag_name?: string;
    target_commitish?: string;
    body?: string | null;
    published_at?: string;
    assets?: Array<{
      name?: string;
      browser_download_url?: string;
      size?: number;
      digest?: string | null;
    }>;
  };

  const apk = githubRelease.assets?.find((asset) => asset.name === 'app-release.apk');
  if (!apk?.browser_download_url || !/^sha256:[a-f0-9]{64}$/i.test(apk.digest ?? '')) {
    return null;
  }

  const ref = githubRelease.target_commitish?.trim();
  if (!ref) return null;

  const gradleResponse = await fetch(
    `https://raw.githubusercontent.com/chukwuagoziemgracious-art/Liftoff-Academy./${encodeURIComponent(ref)}/android/app/build.gradle`,
    { cache: 'no-store' },
  );
  if (!gradleResponse.ok) return null;
  const gradle = await gradleResponse.text();
  const versionCodeMatch = gradle.match(/\bversionCode\s+(\d+)\b/);
  const versionNameMatch = gradle.match(/\bversionName\s+"([^"]+)"/);
  if (!versionCodeMatch || !versionNameMatch) return null;

  const versionCode = Number(versionCodeMatch[1]);
  const versionName = versionNameMatch[1];
  if (!Number.isSafeInteger(versionCode) || versionCode <= installedVersionCode) return null;

  return {
    updateAvailable: true,
    mandatory: false,
    currentVersionCode: installedVersionCode,
    latestRelease: {
      id: githubRelease.tag_name ?? versionName,
      versionCode,
      versionName,
      releaseNotes: '• More reliable in-app updates\\n• Improved novel read-aloud with Android voice support\\n• Secure update verification before installation',
      mandatory: false,
      minSupportedVersionCode: 1,
      downloadUrl: apk.browser_download_url,
      storageType: 'external_url',
      sha256: (apk.digest as string).replace(/^sha256:/i, '').toLowerCase(),
      fileSizeBytes: typeof apk.size === 'number' ? apk.size : null,
      publishedAt: githubRelease.published_at ?? new Date().toISOString(),
    },
  };
}

export async function checkForAndroidUpdate(options?: {
  ignoreSnooze?: boolean;
}): Promise<AvailableAppUpdateState | null> {
  if (!isAndroidNativeApp()) return null;

  const info = await getInstalledAndroidAppInfo();
  if (!info) return null;

  // The signed GitHub release is the source of truth for public APK updates.
  // The admin API may still contain an older manually registered release, so it
  // must never override a newer APK published by the build workflow.
  let res: AppUpdateCheckResponse | null = null;
  try {
    res = await getGitHubLatestAndroidRelease(info.versionCode);
  } catch {
    res = null;
  }

  // Keep the admin-managed API as a fallback only when GitHub cannot be reached
  // or does not expose a valid signed APK release.
  if (!res?.updateAvailable || !res.latestRelease) {
    try {
      res = await apiRequest<AppUpdateCheckResponse>(
        `/api/app/update-check?platform=android&versionCode=${encodeURIComponent(info.versionCode)}`,
        {
          token: null,
          skipExpiredHandler: true,
          timeoutMs: 8_000,
        },
      );
    } catch {
      res = null;
    }
  }

  if (!res?.updateAvailable || !res.latestRelease) return null;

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
