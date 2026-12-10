import { Download, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { canPrompt, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showInstructions, setShowInstructions] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (canPrompt) {
      await promptInstall();
      return;
    }
    setShowInstructions((v) => !v);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
        title="Install LiftOff Academy on your phone or desktop"
      >
        <Download className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Install App</span>
      </button>

      {showInstructions && !canPrompt && (
        <div className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-emerald-700" />
              <p className="text-xs font-bold text-slate-900">Install LiftOff Academy</p>
            </div>
            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {isIOS ? (
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              In Safari, tap the <strong>Share</strong> icon and select{' '}
              <strong>Add to Home Screen</strong> for app-like full-screen access.
            </p>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Open your browser menu (<strong>⋮</strong> in Android Chrome or Edge) and tap{' '}
              <strong>Install app</strong> or <strong>Add to Home screen</strong>.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
