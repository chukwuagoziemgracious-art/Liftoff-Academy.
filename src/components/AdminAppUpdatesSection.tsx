import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCheck2,
  Link2,
  ShieldCheck,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { apiRequest, ApiError, getSessionToken, resolveApiUrl } from '../lib/api';
import type { AppReleaseRecord, AppReleaseStorageType } from '../types/app';

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return 'Unknown size';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdminAppUpdatesSection() {
  const [releases, setReleases] = useState<AppReleaseRecord[]>([]);
  const [storageBackend, setStorageBackend] = useState<'supabase_storage' | 'server_local'>(
    'server_local',
  );
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [versionCode, setVersionCode] = useState('2');
  const [versionName, setVersionName] = useState('1.1.0');
  const [releaseNotes, setReleaseNotes] = useState('');
  const [mandatory, setMandatory] = useState(false);
  const [minSupportedVersionCode, setMinSupportedVersionCode] = useState('1');
  const [notifyStudents, setNotifyStudents] = useState(true);

  // Upload state
  const [uploadingApk, setUploadingApk] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [uploadedArtifact, setUploadedArtifact] = useState<{
    storageType: AppReleaseStorageType;
    storagePath: string;
    sha256: string;
    fileSizeBytes: number;
    fileName: string;
  } | null>(null);

  // External URL state
  const [externalUrl, setExternalUrl] = useState('');
  const [externalSha256, setExternalSha256] = useState('');
  const [externalSizeBytes, setExternalSizeBytes] = useState<number | null>(null);
  const [inspectingUrl, setInspectingUrl] = useState(false);

  const [publishing, setPublishing] = useState(false);

  async function loadReleases() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await apiRequest<{
        releases: AppReleaseRecord[];
        storageBackend: 'supabase_storage' | 'server_local';
      }>('/api/admin/app-releases');
      setReleases(res.releases);
      setStorageBackend(res.storageBackend);
      const maxCode = res.releases.reduce((max, r) => Math.max(max, r.versionCode), 1);
      setVersionCode(String(maxCode + 1));
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load app releases.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadReleases();
  }, []);

  async function handleApkFileSelected(file: File | null) {
    if (!file) return;
    setErrorMsg(null);
    setFeedback(null);
    if (!file.name.toLowerCase().endsWith('.apk')) {
      setErrorMsg('Please select a signed Android .apk file.');
      return;
    }
    if (file.size > 160 * 1024 * 1024) {
      setErrorMsg('APK file exceeds the 160 MB upload limit.');
      return;
    }

    setUploadingApk(true);
    setUploadPct(0);

    try {
      const result = await new Promise<{
        storageType: AppReleaseStorageType;
        storagePath: string;
        sha256: string;
        fileSizeBytes: number;
      }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', resolveApiUrl('/api/admin/app-releases/upload-apk'));
        xhr.setRequestHeader('Content-Type', 'application/octet-stream');
        xhr.setRequestHeader('X-Requested-With', 'LiftOff');
        const token = getSessionToken();
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        } else {
          xhr.withCredentials = true;
        }
        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable && evt.total > 0) {
            setUploadPct(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
          }
        };
        xhr.onload = () => {
          let data: Record<string, unknown> = {};
          try {
            data = JSON.parse(xhr.responseText || '{}') as Record<string, unknown>;
          } catch {
            // Ignore malformed JSON
          }
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve({
              storageType: data.storageType as AppReleaseStorageType,
              storagePath: String(data.storagePath ?? ''),
              sha256: String(data.sha256 ?? ''),
              fileSizeBytes: Number(data.fileSizeBytes ?? file.size),
            });
          } else {
            reject(
              new Error(typeof data.error === 'string' ? data.error : 'APK upload failed.'),
            );
          }
        };
        xhr.onerror = () => reject(new Error('Network error while uploading APK.'));
        xhr.send(file);
      });

      setUploadPct(100);
      setUploadedArtifact({
        ...result,
        fileName: file.name,
      });
      setFeedback(`Uploaded & checksummed ${file.name} (${formatBytes(result.fileSizeBytes)}).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to upload APK.');
    } finally {
      setUploadingApk(false);
    }
  }

  async function handleInspectUrl() {
    setErrorMsg(null);
    setFeedback(null);
    setInspectingUrl(true);
    try {
      const res = await apiRequest<{
        finalUrl: string;
        sha256: string;
        fileSizeBytes: number;
      }>('/api/admin/app-releases/inspect-url', {
        method: 'POST',
        body: { url: externalUrl },
      });
      setExternalUrl(res.finalUrl);
      setExternalSha256(res.sha256);
      setExternalSizeBytes(res.fileSizeBytes);
      setFeedback(
        `Verified APK URL (${formatBytes(res.fileSizeBytes)}) and computed SHA-256 checksum.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Could not inspect APK URL.');
    } finally {
      setInspectingUrl(false);
    }
  }

  async function handlePublishRelease(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setFeedback(null);

    const parsedCode = Number(versionCode);
    const parsedMinSupported = Number(minSupportedVersionCode || '1');

    if (!Number.isInteger(parsedCode) || parsedCode < 1) {
      setErrorMsg('Enter a valid integer Android versionCode (must be higher than previous builds).');
      return;
    }

    if (sourceMode === 'upload' && !uploadedArtifact) {
      setErrorMsg('Please upload the signed .apk file first.');
      return;
    }

    if (sourceMode === 'url' && (!externalUrl.trim() || !/^[a-f0-9]{64}$/i.test(externalSha256.trim()))) {
      setErrorMsg(
        'Enter the https:// APK URL and verify/enter its 64-character SHA-256 checksum.',
      );
      return;
    }

    setPublishing(true);
    try {
      const body =
        sourceMode === 'upload' && uploadedArtifact
          ? {
              versionCode: parsedCode,
              versionName: versionName.trim(),
              releaseNotes: releaseNotes.trim(),
              mandatory,
              minSupportedVersionCode: parsedMinSupported,
              storageType: uploadedArtifact.storageType,
              storagePath: uploadedArtifact.storagePath,
              sha256: uploadedArtifact.sha256,
              fileSizeBytes: uploadedArtifact.fileSizeBytes,
              notifyStudents,
            }
          : {
              versionCode: parsedCode,
              versionName: versionName.trim(),
              releaseNotes: releaseNotes.trim(),
              mandatory,
              minSupportedVersionCode: parsedMinSupported,
              storageType: 'external_url',
              downloadUrl: externalUrl.trim(),
              sha256: externalSha256.trim().toLowerCase(),
              fileSizeBytes: externalSizeBytes,
              notifyStudents,
            };

      const res = await apiRequest<{ release: AppReleaseRecord }>('/api/admin/app-releases', {
        method: 'POST',
        body,
      });

      setUploadedArtifact(null);
      setExternalUrl('');
      setExternalSha256('');
      setExternalSizeBytes(null);
      setReleaseNotes('');
      setMandatory(false);
      await loadReleases();
      setFeedback(
        `Published LiftOff Academy v${res.release.versionName} (Code ${res.release.versionCode}). Students will be prompted automatically when they open the app.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to publish release.');
    } finally {
      setPublishing(false);
    }
  }

  async function handleToggleActive(release: AppReleaseRecord) {
    setErrorMsg(null);
    try {
      await apiRequest(`/api/admin/app-releases/${release.id}`, {
        method: 'PATCH',
        body: { isActive: !release.isActive },
      });
      await loadReleases();
      setFeedback(
        !release.isActive
          ? `Activated release v${release.versionName}.`
          : `Paused release v${release.versionName}.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update release status.');
    }
  }

  async function handleToggleMandatory(release: AppReleaseRecord) {
    setErrorMsg(null);
    try {
      await apiRequest(`/api/admin/app-releases/${release.id}`, {
        method: 'PATCH',
        body: { mandatory: !release.mandatory },
      });
      await loadReleases();
      setFeedback(
        `Updated v${release.versionName} to ${!release.mandatory ? 'Mandatory Critical Update' : 'Optional Update'}.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to update release priority.');
    }
  }

  async function handleDeleteRelease(release: AppReleaseRecord) {
    setErrorMsg(null);
    try {
      await apiRequest(`/api/admin/app-releases/${release.id}`, { method: 'DELETE' });
      await loadReleases();
      setFeedback(`Deleted release v${release.versionName}.`);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to delete release.');
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Publish New Android Release */}
      <form
        onSubmit={handlePublishRelease}
        className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Publish Android App Update
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Storage backend: {storageBackend === 'supabase_storage' ? 'Supabase Cloud Storage' : 'Server Local Storage'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setSourceMode('upload')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              sourceMode === 'upload'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload APK File</span>
          </button>
          <button
            type="button"
            onClick={() => setSourceMode('url')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              sourceMode === 'url'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>External HTTPS URL</span>
          </button>
        </div>

        {sourceMode === 'upload' ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
            <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
              Select Signed Android APK (.apk)
            </label>
            <input
              type="file"
              accept=".apk,application/vnd.android.package-archive"
              disabled={uploadingApk}
              onChange={(e) => void handleApkFileSelected(e.target.files?.[0] ?? null)}
              className="block w-full text-xs text-slate-600 dark:text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 dark:file:bg-emerald-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {uploadingApk && (
              <div className="space-y-1">
                <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Uploading &amp; computing SHA-256... {uploadPct}%
                </div>
                <div className="h-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-all"
                    style={{ width: `${Math.max(5, uploadPct)}%` }}
                  />
                </div>
              </div>
            )}
            {uploadedArtifact && (
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-2.5 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                <div className="font-semibold flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{uploadedArtifact.fileName}</span>
                </div>
                <div className="font-mono text-[11px] break-all text-emerald-800 dark:text-emerald-300">
                  SHA-256: {uploadedArtifact.sha256}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Direct HTTPS APK Download URL
              </label>
              <input
                type="url"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://cdn.example.com/liftoff-academy-v1.1.0.apk"
                className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs"
              />
            </div>
            <button
              type="button"
              disabled={inspectingUrl || !externalUrl.trim()}
              onClick={handleInspectUrl}
              className="w-full min-h-[38px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              {inspectingUrl ? 'Inspecting APK & Computing SHA-256...' : 'Fetch & Compute SHA-256 on Server'}
            </button>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                APK SHA-256 Checksum (64-char hex)
              </label>
              <input
                type="text"
                value={externalSha256}
                onChange={(e) => setExternalSha256(e.target.value)}
                placeholder="Auto-filled above or paste sha256sum"
                className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-xs"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Android versionCode
            </label>
            <input
              type="number"
              min={2}
              required
              value={versionCode}
              onChange={(e) => setVersionCode(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-mono tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Version Name
            </label>
            <input
              type="text"
              required
              value={versionName}
              onChange={(e) => setVersionName(e.target.value)}
              placeholder="1.1.0"
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            Release Notes (Shown to Students)
          </label>
          <textarea
            rows={3}
            required
            value={releaseNotes}
            onChange={(e) => setReleaseNotes(e.target.value)}
            placeholder="• Improved CBT speed and offline study downloads&#10;• Added updated 2027 JAMB mock questions"
            className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
          />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={mandatory}
              onChange={(e) => setMandatory(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 dark:border-slate-600 text-rose-600 focus:ring-rose-600"
            />
            <span className="text-xs text-slate-800 dark:text-slate-200">
              <strong className="block text-slate-900 dark:text-slate-100">Mandatory Critical Update</strong>
              Hides &ldquo;Remind Me Later&rdquo; and requires students to install before continuing.
            </span>
          </label>

          <div className="pt-1">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Force Update Below versionCode (Optional)
            </label>
            <input
              type="number"
              min={1}
              value={minSupportedVersionCode}
              onChange={(e) => setMinSupportedVersionCode(e.target.value)}
              className="w-full min-h-[38px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs font-mono"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={notifyStudents}
              onChange={(e) => setNotifyStudents(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-600"
            />
            <span className="text-xs text-slate-700 dark:text-slate-300">
              Also send an in-app notification alert to all students
            </span>
          </label>
        </div>

        {feedback && (
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{feedback}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/50 px-3.5 py-2.5 text-xs text-red-800 dark:text-red-300"
          >
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={publishing || uploadingApk}
          className="w-full min-h-[46px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>{publishing ? 'Publishing Update...' : 'Publish App Update'}</span>
        </button>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed flex items-start gap-2 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <span>
            Each new APK must be signed with the same Android keystore and have a higher{' '}
            <code className="font-mono">versionCode</code> in{' '}
            <code className="font-mono">android/app/build.gradle</code> so student sessions and
            offline study data stay preserved.
          </span>
        </div>
      </form>

      {/* Published Releases History */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Published Android Releases ({releases.length})
          </h2>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading published releases...</p>
        ) : releases.length === 0 ? (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">No app updates published yet</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Upload your signed release APK on the left whenever you build a new version. Students
              will receive an automatic in-app update prompt the next time they open LiftOff Academy.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {releases.map((rel, idx) => (
              <div key={rel.id} className="py-4 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        v{rel.versionName}
                      </span>
                      <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md">
                        Code {rel.versionCode}
                      </span>
                      {idx === 0 && rel.isActive && (
                        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                          Latest Active
                        </span>
                      )}
                      {!rel.isActive && (
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                          Paused
                        </span>
                      )}
                      {rel.mandatory && (
                        <span className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Mandatory</span>
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Published {new Date(rel.publishedAt).toLocaleString()} ·{' '}
                      {formatBytes(rel.fileSizeBytes)} ·{' '}
                      {rel.storageType === 'supabase_storage'
                        ? 'Supabase Storage'
                        : rel.storageType === 'server_local'
                          ? 'Server Hosted'
                          : 'External HTTPS'}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleMandatory(rel)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {rel.mandatory ? 'Make Optional' : 'Make Mandatory'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleActive(rel)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {rel.isActive ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteRelease(rel)}
                      aria-label="Delete release"
                      className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 whitespace-pre-line">
                  {rel.releaseNotes}
                </p>

                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 break-all">
                  SHA-256: {rel.sha256}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
