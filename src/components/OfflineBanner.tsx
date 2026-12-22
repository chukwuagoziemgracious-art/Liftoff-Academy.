import { Capacitor } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { CloudOff, RefreshCw, Wifi } from 'lucide-react';
import { useEffect, useState } from 'react';

export function OfflineBanner({
  pendingSyncCount,
  onSyncNow,
}: {
  pendingSyncCount: number;
  onSyncNow: () => Promise<void>;
}) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    let active = true;
    let removeNetworkListener: (() => Promise<void>) | undefined;

    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    if (Capacitor.isNativePlatform()) {
      void Network.getStatus()
        .then((status) => {
          if (active) setIsOnline(status.connected);
        })
        .catch(() => undefined);

      void Network.addListener('networkStatusChange', (status) => {
        if (active) setIsOnline(status.connected);
      })
        .then((handle) => {
          removeNetworkListener = () => handle.remove();
        })
        .catch(() => undefined);
    }

    return () => {
      active = false;
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
      if (removeNetworkListener) {
        void removeNetworkListener();
      }
    };
  }, []);

  if (isOnline && pendingSyncCount === 0) {
    return null;
  }

  return (
    <div role="status" aria-live="polite">
      {!isOnline && (
        <div className="flex items-center justify-between gap-2 bg-amber-900 dark:bg-amber-950 border-b border-amber-800/60 px-4 py-1.5 text-[11px] sm:text-xs font-medium text-amber-50">
          <div className="flex items-center gap-2 min-w-0">
            <CloudOff className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="truncate">
              Offline · Saved lessons, novel &amp; drills available
            </span>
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
              try {
                await onSyncNow();
              } finally {
                setSyncing(false);
              }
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
