import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  RefreshCw,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  canInstallAndroidPackages,
  downloadAndInstallAndroidUpdate,
  installAlreadyVerifiedAndroidUpdate,
  listenUpdateDownloadProgress,
  openAndroidInstallSettings,
  type AvailableAppUpdateState,
  type UpdateDownloadProgressEvent,
} from '../lib/appUpdater';

interface AppUpdatePromptProps {
  update: AvailableAppUpdateState;
  onRemindLater: () => void;
}

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AppUpdatePrompt({ update, onRemindLater }: AppUpdatePromptProps) {
  const [stage, setStage] = useState<
    'idle' | 'downloading' | 'verifying' | 'permission_required' | 'installing' | 'error'
  >('idle');
  const [progress, setProgress] = useState<UpdateDownloadProgressEvent | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    void listenUpdateDownloadProgress((evt) => {
      setProgress(evt);
      if (evt.stage === 'downloading') setStage('downloading');
      else if (evt.stage === 'verifying') setStage('verifying');
      else if (evt.stage === 'installing') setStage('installing');
    }).then((fn) => {
      cleanup = fn;
    });
    return () => {
      cleanup?.();
    };
  }, []);

  async function handleStartUpdate() {
    setErrorMessage(null);
    setStage('downloading');
    setProgress({ stage: 'downloading', progress: 0, downloadedBytes: 0, totalBytes: 0 });
    try {
      const res = await downloadAndInstallAndroidUpdate(update);
      if (res.status === 'permission_required') {
        setStage('permission_required');
      } else {
        setStage('installing');
      }
    } catch (err) {
      setStage('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to download or verify the update.',
      );
    }
  }

  async function handleOpenSettings() {
    setErrorMessage(null);
    try {
      await openAndroidInstallSettings();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not open Android install permission settings.',
      );
    }
  }

  async function handleContinueInstall() {
    setErrorMessage(null);
    try {
      const granted = await canInstallAndroidPackages();
      if (!granted) {
        setErrorMessage(
          'Please enable "Allow from this source" in Android Settings first, then tap Continue Install.',
        );
        return;
      }
      setStage('installing');
      const res = await installAlreadyVerifiedAndroidUpdate(update);
      if (res.status === 'permission_required') {
        setStage('permission_required');
      }
    } catch (err) {
      setStage('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to start the update installer.',
      );
    }
  }

  const sizeLabel = formatBytes(update.release.fileSizeBytes);
  const busy = stage === 'downloading' || stage === 'verifying';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-update-title"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <BrandMark size={40} />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  {update.mandatory ? (
                    <span className="text-rose-700 dark:text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Critical Release Required</span>
                    </span>
                  ) : (
                    <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      <span>App Update Available</span>
                    </span>
                  )}
                </div>
                <h2 id="app-update-title" className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  LiftOff Academy v{update.release.versionName}
                </h2>
              </div>
            </div>
            <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg shrink-0">
              v{update.installedVersionName} → v{update.release.versionName}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>What&apos;s New</span>
              {sizeLabel && <span className="font-mono text-slate-500 dark:text-slate-400">{sizeLabel}</span>}
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-snug">
              <li className="flex gap-2"><span className="text-emerald-600">•</span><span>More reliable in-app updates</span></li>
              <li className="flex gap-2"><span className="text-emerald-600">•</span><span>Improved novel read-aloud with Android voice support</span></li>
              <li className="flex gap-2"><span className="text-emerald-600">•</span><span>Secure update verification before installation</span></li>
            </ul>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Downloads over HTTPS, verified by SHA-256 checksum &amp; signing certificate. All
              study progress, offline packs, and login sessions remain saved.
            </span>
          </div>

          {(stage === 'downloading' || stage === 'verifying') && (
            <div className="space-y-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                <span>
                  {stage === 'verifying'
                    ? 'Verifying security signature & checksum...'
                    : 'Downloading verified APK update...'}
                </span>
                <span className="font-mono tabular-nums">{progress?.progress ?? 0}%</span>
              </div>
              <div className="h-2 rounded-full bg-emerald-100 dark:bg-emerald-900 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-150"
                  style={{ width: `${Math.max(4, progress?.progress ?? 0)}%` }}
                />
              </div>
            </div>
          )}

          {stage === 'permission_required' && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 p-4 space-y-3">
              <div className="text-xs font-semibold text-amber-950 dark:text-amber-200">
                One-time Android permission needed to install updates
              </div>
              <p className="text-xs text-amber-900 dark:text-amber-100 leading-relaxed">
                Your update is downloaded and verified. Tap <strong>Open Android Settings</strong>,
                turn on <strong>Allow from this source</strong>, then return and tap{' '}
                <strong>Continue Install</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleOpenSettings}
                  className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Settings className="w-4 h-4" />
                  <span>Open Android Settings</span>
                </button>
                <button
                  type="button"
                  onClick={handleContinueInstall}
                  className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Continue Install</span>
                </button>
              </div>
            </div>
          )}

          {stage === 'installing' && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                Verified installer opened. Confirm <strong>Update</strong> in Android to finish.
              </span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-xs text-red-800 dark:text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            {stage !== 'permission_required' && (
              <button
                type="button"
                disabled={busy}
                onClick={handleStartUpdate}
                className="flex-1 min-h-[46px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                {stage === 'error' ? (
                  <RefreshCw className="w-4 h-4" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>
                  {busy
                    ? 'Preparing Update...'
                    : stage === 'installing'
                      ? 'Re-open Installer'
                      : stage === 'error'
                        ? 'Try Again'
                        : 'Update Now'}
                </span>
              </button>
            )}

            {!update.mandatory && !busy && (
              <button
                type="button"
                onClick={onRemindLater}
                className="min-h-[46px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold"
              >
                Remind Me Later
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
