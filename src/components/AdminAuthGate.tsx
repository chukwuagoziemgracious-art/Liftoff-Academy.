import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';

interface AdminStatusResponse {
  envPasscodeConfigured: boolean;
  adminClaimed: boolean;
  requiresInitialSetup: boolean;
  setupTokenConfigured?: boolean;
  setupTokenPreview?: string;
}

interface AdminAuthGateProps {
  sessionNotice?: string | null;
  onDismissSessionNotice?: () => void;
  onAuthenticated: (token: string, user: UserProfile) => void;
  onExitAdminRoute: () => void;
}

export function AdminAuthGate({
  sessionNotice,
  onDismissSessionNotice,
  onAuthenticated,
  onExitAdminRoute,
}: AdminAuthGateProps) {
  const [adminStatus, setAdminStatus] = useState<AdminStatusResponse | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [usePasscodeMode, setUsePasscodeMode] = useState(false);
  const [showSetupToken, setShowSetupToken] = useState(false);

  const [setupToken, setSetupToken] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadStatus() {
    setStatusLoading(true);
    setStatusError(null);
    try {
      const status = await apiRequest<AdminStatusResponse>('/api/admin/status', {
        token: null,
        skipExpiredHandler: true,
      });
      setAdminStatus(status);
      setUsePasscodeMode(status.envPasscodeConfigured && !status.adminClaimed);
    } catch (err) {
      setStatusError(
        err instanceof ApiError ? err.message : 'Unable to reach the LiftOff server.',
      );
      setAdminStatus({
        envPasscodeConfigured: false,
        adminClaimed: true,
        requiresInitialSetup: false,
      });
      setUsePasscodeMode(false);
    } finally {
      setStatusLoading(false);
    }
  }

  useEffect(() => {
    void loadStatus();
  }, []);

  async function handleAdminBootstrap(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/bootstrap', {
        method: 'POST',
        token: null,
        skipExpiredHandler: true,
        body: {
          setupToken,
          fullName: adminName,
          email: adminEmail,
          phone: adminPhone,
          password: adminPassword,
        },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Administrator setup failed.');
      if (err instanceof ApiError && err.status === 409) {
        await loadStatus();
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/login', {
        method: 'POST',
        token: null,
        skipExpiredHandler: true,
        body: usePasscodeMode
          ? { passcode: adminPasscode }
          : { email: adminEmail, password: adminPassword },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Administrator sign-in failed.');
    } finally {
      setLoading(false);
    }
  }

  const showFirstRunSetup =
    !statusLoading &&
    adminStatus?.requiresInitialSetup === true &&
    adminStatus.adminClaimed === false &&
    adminStatus.envPasscodeConfigured === false;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="w-full pt-safe border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900">
              LiftOff Academy
            </span>
          </div>
          <button
            type="button"
            onClick={onExitAdminRoute}
            className="min-h-[40px] px-3.5 py-1.5 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            Student Portal
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          {sessionNotice && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-900 flex items-center justify-between gap-3">
              <span>{sessionNotice}</span>
              {onDismissSessionNotice && (
                <button
                  type="button"
                  onClick={onDismissSessionNotice}
                  className="text-xs font-semibold text-amber-900 underline shrink-0"
                >
                  Dismiss
                </button>
              )}
            </div>
          )}

          {statusLoading ? (
            <div className="py-8 flex flex-col items-center justify-center gap-3 text-slate-600">
              <ShieldCheck className="w-6 h-6 text-emerald-600 animate-pulse" />
              <p className="text-sm font-medium">Verifying administrator access status...</p>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Restricted Administration Route</span>
                </div>
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  {showFirstRunSetup ? 'Authorised Administrator Setup' : 'Administrator Sign In'}
                </h1>
                <p className="text-sm text-slate-600">
                  {showFirstRunSetup
                    ? 'Enter your server setup authorisation token to claim the initial administrator account.'
                    : 'Sign in with your administrator credentials to open the LiftOff Academy Admin Console.'}
                </p>
              </div>

              {statusError && (
                <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-3">
                  <span>{statusError}</span>
                  <button
                    type="button"
                    onClick={() => void loadStatus()}
                    className="font-semibold text-amber-900 underline shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {showFirstRunSetup ? (
                <form onSubmit={handleAdminBootstrap} className="space-y-4">
                  <div>
                    <label
                      htmlFor="adm-setup-token"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Server Setup Authorisation Token
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="adm-setup-token"
                        type={showSetupToken ? 'text' : 'password'}
                        required
                        autoComplete="off"
                        value={setupToken}
                        onChange={(e) => setSetupToken(e.target.value)}
                        placeholder={
                          adminStatus?.setupTokenConfigured
                            ? 'Enter ADMIN_SETUP_TOKEN'
                            : 'Enter server startup setup token'
                        }
                        className="w-full min-h-[46px] pl-10 pr-11 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSetupToken((v) => !v)}
                        aria-label={showSetupToken ? 'Hide token' : 'Show token'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                      >
                        {showSetupToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {adminStatus?.setupTokenConfigured ? (
                      <p className="mt-1 text-xs text-emerald-700 flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Server has ADMIN_SETUP_TOKEN configured
                          {adminStatus.setupTokenPreview
                            ? ` (hint: starts with ${adminStatus.setupTokenPreview.slice(0, 4)}...)`
                            : ''}
                          .
                        </span>
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-amber-700 leading-relaxed">
                        Server has not loaded ADMIN_SETUP_TOKEN yet. If you added it in Render, click
                        <strong> Manual Deploy</strong> &gt; <strong>Deploy latest commit</strong> in Render.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="adm-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Administrator Full Name
                    </label>
                    <input
                      id="adm-name"
                      type="text"
                      required
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      placeholder="Abbason Hub Director"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Administrator Email
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@theabbasonhub.com"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      value={adminPhone}
                      onChange={(e) => setAdminPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-pass" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Administrator Password (8+ characters)
                    </label>
                    <input
                      id="adm-pass"
                      type="password"
                      required
                      minLength={8}
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold"
                  >
                    {loading ? 'Creating Administrator...' : 'Claim Administrator Account'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  {usePasscodeMode ? (
                    <div>
                      <label
                        htmlFor="adm-passcode"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Server Administrator Passcode
                      </label>
                      <input
                        id="adm-passcode"
                        type="password"
                        required
                        value={adminPasscode}
                        onChange={(e) => setAdminPasscode(e.target.value)}
                        placeholder="Enter ADMIN_PASSCODE"
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  ) : (
                    <>
                      <div>
                        <label
                          htmlFor="adm-login-email"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Administrator Email
                        </label>
                        <input
                          id="adm-login-email"
                          type="email"
                          required
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                          placeholder="admin@theabbasonhub.com"
                          className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="adm-login-pass"
                          className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                          Password
                        </label>
                        <input
                          id="adm-login-pass"
                          type="password"
                          required
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                    </>
                  )}

                  {adminStatus?.envPasscodeConfigured && adminStatus?.adminClaimed && (
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setUsePasscodeMode((prev) => !prev);
                      }}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      {usePasscodeMode
                        ? 'Sign in with administrator email & password instead'
                        : 'Sign in with server passcode instead'}
                    </button>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{loading ? 'Signing In...' : 'Enter Admin Console'}</span>
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white pt-4 pb-safe px-4 text-center text-xs text-slate-500">
        LiftOff Academy · Powered by The Abbason Hub
      </footer>
    </div>
  );
}
