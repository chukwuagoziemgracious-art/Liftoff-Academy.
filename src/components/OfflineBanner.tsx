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
    <div className="space-y-1.5">
      {!isOnline && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-900 px-4 py-2 text-xs font-medium text-amber-50">
          <div className="flex items-center gap-2">
            <CloudOff className="h-4 w-4 shrink-0 text-amber-300" />
            <span>
              <strong>Offline Mode:</strong> Downloaded lessons, study plan, novel chapters, and offline practice drills work without data. AI Tutor, Live Tutorials, Chat, Auth, and Saturday Mock Exam require internet.
            </span>
          </div>
          {pendingSyncCount > 0 && (
            <span className="rounded-md bg-amber-800 px-2 py-0.5 font-mono text-[11px]">
              {pendingSyncCount} action{pendingSyncCount === 1 ? '' : 's'} queued
            </span>
          )}
        </div>
      )}

      {isOnline && pendingSyncCount > 0 && (
        <div className="flex items-center justify-between gap-2 bg-emerald-800 px-4 py-2 text-xs font-medium text-white">
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4 shrink-0 text-emerald-200" />
            <span>
              Back online — {pendingSyncCount} offline study update{pendingSyncCount === 1 ? '' : 's'} ready to sync.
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
            className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Syncing...' : 'Sync Now'}
          </button>
        </div>
      )}
    </div>
  );
}
