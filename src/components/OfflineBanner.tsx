import { Capacitor } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { CloudOff, RefreshCw, Wifi } from 'lucide-react';
import { useEffect, useState } from 'react';
import { resolveApiUrl } from '../lib/api';

export function OfflineBanner({
  pendingSyncCount,
  onSyncNow,
}: {
  pendingSyncCount: number;
  onSyncNow: () => Promise<void>;
}) {
  // A connected Wi-Fi/mobile interface is not proof that the API is reachable.
  // Conversely, Android WebView's navigator.onLine can be false while data works.
  const [isOnline, setIsOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    let active = true;
    let probeSequence = 0;
    let consecutiveFailures = 0;
    let removeNetworkListener: (() => Promise<void>) | undefined;

    const probeServer = async () => {
      const sequence = ++probeSequence;
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 6_000);
      try {
        const response = await fetch(resolveApiUrl('/api/health'), {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        const payload = await response.json().catch(() => null);
        if (active && sequence === probeSequence) {
          const reachable = response.ok && payload?.ok !== false;
          if (reachable) {
            consecutiveFailures = 0;
            setIsOnline(true);
          } else {
            consecutiveFailures += 1;
            // A single failed health probe can be a transient edge/network blip.
            if (consecutiveFailures >= 2) setIsOnline(false);
          }
        }
      } catch {
        if (active && sequence === probeSequence) {
          consecutiveFailures += 1;
          if (consecutiveFailures >= 2) setIsOnline(false);
        }
      } finally {
        window.clearTimeout(timeout);
      }
    };

    const onNetworkHint = () => { void probeServer(); };
    void probeServer();
    window.addEventListener('online', onNetworkHint);
    window.addEventListener('offline', onNetworkHint);
    document.addEventListener('visibilitychange', onNetworkHint);

    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') void probeServer();
    }, 45_000);

    if (Capacitor.isNativePlatform()) {
      void Network.addListener('networkStatusChange', () => {
        // Native connectivity events are only hints; verify against the actual API.
        void probeServer();
      })
        .then((handle) => {
          removeNetworkListener = () => handle.remove();
        })
        .catch(() => undefined);
    }

    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('online', onNetworkHint);
      window.removeEventListener('offline', onNetworkHint);
      document.removeEventListener('visibilitychange', onNetworkHint);
      if (removeNetworkListener) void removeNetworkListener();
    };
  }, []);

  if (isOnline && pendingSyncCount === 0) return null;

  return (
    <div role="status" aria-live="polite">
      {!isOnline && (
        <div className="flex items-center justify-between gap-2 bg-amber-900 dark:bg-amber-950 border-b border-amber-800/60 px-4 py-1.5 text-[11px] sm:text-xs font-medium text-amber-50">
          <div className="flex items-center gap-2 min-w-0">
            <CloudOff className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="truncate">Cannot reach LiftOff server · Your phone may still have internet</span>
          </div>
          {pendingSyncCount > 0 && (
            <span className="shrink-0 font-mono text-[11px] text-amber-200 tabular-nums">
              {pendingSyncCount} queued
            </span>
          )}
        </div>
      )}

      {isOnline && pendingSyncCount > 0 && (
        <div className="flex items-center justify-between gap-2 bg-emerald-800 dark:bg-emerald-950 border-b border-emerald-700/60 px-4 py-1.5 text-[11px] sm:text-xs font-medium text-white">
          <div className="flex items-center gap-2 min-w-0">
            <Wifi className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
            <span className="truncate tabular-nums">
              {pendingSyncCount} offline update{pendingSyncCount === 1 ? '' : 's'} ready to sync
            </span>
          </div>
          <button
            type="button"
            disabled={syncing}
            onClick={async () => {
              setSyncing(true);
              try { await onSyncNow(); } finally { setSyncing(false); }
            }}
            className="inline-flex min-h-[28px] shrink-0 items-center gap-1 rounded-lg bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900 hover:bg-white disabled:opacity-60 transition-colors"
          >
            <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Syncing' : 'Sync'}
          </button>
        </div>
      )}
    </div>
  );
}
