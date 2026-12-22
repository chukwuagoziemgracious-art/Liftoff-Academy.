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
    <div className="min-h-screen flex flex-col bg-[#f6f8fa] dark:bg-[#070c17] text-slate-900 dark:text-slate-100">
      <header className="w-full pt-safe border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark size={28} />
            <span className="font-display font-bold text-[15px] tracking-tight text-slate-900 dark:text-white">
              LiftOff Academy
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[38px] px-3 text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1.5 press-feedback"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12 animate-view-enter">
        <div className="w-full max-w-md surface-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Access expired
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Hi {user.fullName.split(' ')[0]}, your access ended on{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatExpiryDate(user.accessExpiresAt)}
              </span>
              . Your progress and notes are safely saved.
            </p>
          </div>

          <a
            href={adminChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 press-feedback"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Request renewal code</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </a>

          <form onSubmit={handleRenew} className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <label
              htmlFor="renewal-access-code"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Renewal access code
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
                  placeholder="LOA-XXXX-XXXX"
                  autoComplete="off"
                  className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/70 font-mono text-sm tracking-wider text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !renewalCode.trim()}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 press-feedback whitespace-nowrap shrink-0"
              >
                <span>{submitting ? 'Activating…' : 'Activate'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </div>
            )}
          </form>
        </div>
      </main>

      <footer className="border-t border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-slate-900 pt-4 pb-safe px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        LiftOff Academy · The Abbason Hub
      </footer>
    </div>
  );
}
