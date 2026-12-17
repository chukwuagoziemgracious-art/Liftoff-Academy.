import React, { useState } from 'react';
import { ArrowRight, ExternalLink, KeyRound, Lock, LogOut, MessageCircle } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { PublicSettings, UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';

interface AccessExpiredGateProps {
  user: UserProfile;
  settings: PublicSettings;
  onRenewed: (user: UserProfile) => void;
  onLogout: () => void;
}

function formatExpiryDate(iso?: string | null): string {
  if (!iso) return 'previously';
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return 'previously';
  return new Date(ms).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function AccessExpiredGate({
  user,
  settings,
  onRenewed,
  onLogout,
}: AccessExpiredGateProps) {
  const [renewalCode, setRenewalCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cleanWhatsappNumber = settings.adminWhatsappNumber.replace(/[^\d]/g, '');
  const adminChatUrl =
    settings.adminWhatsappNumber === 'PLACEHOLDER_ADMIN_NUMBER' || !cleanWhatsappNumber
      ? 'https://wa.me/0000000000?text=Hello%20Admin%2C%20my%201-month%20LiftOff%20Academy%20access%20has%20expired%20and%20I%20would%20like%20a%20renewal%20access%20code.'
      : `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
          `Hello Admin, my 1-month LiftOff Academy access (${user.email}) has expired and I would like a renewal access code.`,
        )}`;

  async function handleRenew(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiRequest<{ user: UserProfile }>('/api/auth/renew-access', {
        method: 'POST',
        body: { code: renewalCode },
        skipExpiredHandler: true,
      });
      onRenewed(res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to activate renewal code.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="w-full pt-safe border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-slate-100">
              LiftOff Academy
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[40px] px-3.5 py-1.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              1-Month Student Access Expired
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Hello {user.fullName}, your 1-month student access expired on{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatExpiryDate(user.accessExpiresAt)}
              </span>
              . All of your completed lessons, study hours, mock scores, and notes remain safely
              saved.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              Request a new access code from the LiftOff Academy administrator to unlock another
              full month of study access.
            </p>
            <a
              href={adminChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Request Renewal Code on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </a>
          </div>

          <form onSubmit={handleRenew} className="space-y-3">
            <label
              htmlFor="renewal-access-code"
              className="block font-display font-semibold text-sm text-slate-900 dark:text-slate-100"
            >
              Enter New Access Code to Restore Access
            </label>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="renewal-access-code"
                  type="text"
                  required
                  value={renewalCode}
                  onChange={(e) => setRenewalCode(e.target.value.toUpperCase())}
                  placeholder="e.g. LOA-XXXX-XXXX"
                  autoComplete="off"
                  className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-sm tracking-wider text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !renewalCode.trim()}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{submitting ? 'Activating...' : 'Renew Access'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </div>
            )}
          </form>
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-5 pb-safe px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        LiftOff Academy · Powered by The Abbason Hub
      </footer>
    </div>
  );
}
