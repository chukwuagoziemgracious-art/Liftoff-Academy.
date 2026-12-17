import { useState } from 'react';
import { BellRing, BookOpen, CalendarClock, Clock, ShieldCheck } from 'lucide-react';
import { isAndroidNativeNotifications } from '../lib/notifications';

interface NotificationPermissionModalProps {
  isOpen: boolean;
  onAllow: () => Promise<void>;
  onLater: () => void;
}

export function NotificationPermissionModal({
  isOpen,
  onAllow,
  onLater,
}: NotificationPermissionModalProps) {
  const [requesting, setRequesting] = useState(false);

  if (!isOpen) return null;

  const isAndroid = isAndroidNativeNotifications();

  async function handleAllowClick() {
    setRequesting(true);
    try {
      await onAllow();
    } finally {
      setRequesting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-slate-950/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-perm-title"
    >
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <BellRing className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 id="notif-perm-title" className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Stay on Track with Study &amp; Sunday Alerts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Allow LiftOff Academy notifications{isAndroid ? ' on your Android device' : ''} so you
              never miss key learning milestones:
            </p>
          </div>
        </div>

        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <li className="flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Sunday Bible Passage (WAT):</strong> Receive a Sunday morning alert whenever
              the weekly scripture is shared in General Class.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Daily Streak Reminders (Mon–Sat · WAT):</strong> One adaptive daily nudge
              at your chosen WAT time to keep your reading flame alive (Sundays are rest days).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CalendarClock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Class Messages, 8:00 PM Tutorials &amp; Mock:</strong> Instant WhatsApp-style
              group alerts and exam window prompts.
            </span>
          </li>
        </ul>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
          <span>You can change or pause notifications anytime inside Notification Centre.</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            disabled={requesting}
            onClick={onLater}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Enable Later
          </button>
          <button
            type="button"
            disabled={requesting}
            onClick={handleAllowClick}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold"
          >
            {requesting ? 'Requesting Permission...' : 'Allow Notifications'}
          </button>
        </div>
      </div>
    </div>
  );
}
