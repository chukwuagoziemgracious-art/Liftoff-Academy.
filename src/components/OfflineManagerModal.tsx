import {
  CheckCircle2,
  CloudOff,
  Download,
  HardDrive,
  RefreshCw,
  Trash2,
  Wifi,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  clearOfflineBundle,
  downloadOfflineBundle,
  getOfflineStorageEstimate,
  syncPendingOfflineActions,
} from '../lib/offlineDb';

export function OfflineManagerModal({
  isOpen,
  onClose,
  selectedSubjectIds,
  pendingSyncCount,
  onRefreshSyncCount,
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedSubjectIds: string[];
  pendingSyncCount: number;
  onRefreshSyncCount: () => Promise<void>;
}) {
  const [estimate, setEstimate] = useState<{
    usageBytes: number;
    quotaBytes: number;
    lessonCount: number;
    questionCount: number;
    novelChaptersCount: number;
    downloadedAt: string | null;
    downloadedSubjectNames: string[];
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const refreshEstimate = async () => {
    const est = await getOfflineStorageEstimate();
    setEstimate(est);
  };

  useEffect(() => {
    if (isOpen) {
      void refreshEstimate();
      setStatusMessage('');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDownloadPack = async () => {
    setBusy(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const pack = await downloadOfflineBundle(
        selectedSubjectIds.length > 0 ? selectedSubjectIds : undefined,
      );
      await refreshEstimate();
      setStatusMessage(
        `Saved ${pack.lessons.length} lessons, ${pack.offlinePracticeQuestions.length} practice questions, and ${pack.prescribedNovel.chapters.length} novel chapters for offline study.`,
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to download offline study pack.',
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSync = async () => {
    setBusy(true);
    setErrorMessage('');
    try {
      const res = await syncPendingOfflineActions();
      await onRefreshSyncCount();
      setStatusMessage(`Synced ${res.processedCount} offline record(s) with the server.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleClear = async () => {
    setBusy(true);
    await clearOfflineBundle();
    await refreshEstimate();
    setStatusMessage('Offline study cache cleared.');
    setBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900">Offline Study & Data Saver</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Downloaded Offline Pack</span>
              <span className="font-mono text-slate-600">
                {estimate ? formatSize(estimate.usageBytes) : 'Checking...'}
              </span>
            </div>
            {estimate?.downloadedAt ? (
              <div className="mt-2 space-y-1 text-slate-600">
                <p>
                  <strong>{estimate.lessonCount}</strong> lessons ·{' '}
                  <strong>{estimate.questionCount}</strong> practice & quiz questions ·{' '}
                  <strong>{estimate.novelChaptersCount}</strong> novel chapters
                </p>
                <p className="text-[11px] text-slate-500">
                  Subjects: {estimate.downloadedSubjectNames.join(', ') || 'Registered 4 subjects'} ·
                  Updated {new Date(estimate.downloadedAt).toLocaleString()}
                </p>
              </div>
            ) : (
              <p className="mt-1.5 text-slate-500">
                No study pack downloaded yet. Download once on Wi-Fi or low data to study offline.
              </p>
            )}
          </div>

          {statusMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800">
              {errorMessage}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handleDownloadPack}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {estimate?.downloadedAt ? 'Refresh Offline Pack' : 'Download Study Pack'}
            </button>

            {pendingSyncCount > 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSync}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin' : ''}`} />
                Sync ({pendingSyncCount})
              </button>
            )}

            {estimate?.downloadedAt && (
              <button
                type="button"
                disabled={busy}
                onClick={handleClear}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Trash2 className="h-4 w-4 text-rose-600" />
                Clear
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs">
              <p className="flex items-center gap-1.5 font-bold text-emerald-900">
                <CloudOff className="h-3.5 w-3.5" />
                Works Offline (After Download)
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                <li>Lessons & Worked Examples</li>
                <li>Personal IBASS Syllabus Planner</li>
                <li>Offline CBT Practice Drills</li>
                <li>Wounds to Wings Novel & Notes</li>
                <li>Saved Progress Queue (Auto-Syncs)</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
              <p className="flex items-center gap-1.5 font-bold text-slate-900">
                <Wifi className="h-3.5 w-3.5 text-slate-600" />
                Requires Internet Connection
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-600">
                <li>Live Personal AI Tutor</li>
                <li>8:00 PM Live Cooperative Tutorials</li>
                <li>Community Study Group Chat</li>
                <li>Saturday Timed Weekly Mock Exam</li>
                <li>Live Leaderboard & Sign-in/Verify</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
