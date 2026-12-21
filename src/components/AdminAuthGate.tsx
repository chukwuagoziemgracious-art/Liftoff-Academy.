import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';

interface AdminStatusResponse {
  envPasscodeConfigured: boolean;
  adminSetupTokenConfigured: boolean;
  adminClaimed: boolean;
  requiresInitialSetup: boolean;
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

  // 'auto' determines mode from server status; user can also explicitly toggle
  const [viewMode, setViewMode] = useState<'auto' | 'setup' | 'signin' | 'recover'>('auto');
  const [usePasscodeMode, setUsePasscodeMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminSetupToken, setAdminSetupToken] = useState('');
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
        adminSetupTokenConfigured: false,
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
          fullName: adminName,
          email: adminEmail,
          phone: adminPhone,
          password: adminPassword,
          setupToken: adminSetupToken,
        },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Administrator setup failed.');
      if (err instanceof ApiError && err.status === 409) {
        await loadStatus();
        setViewMode('signin');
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
      const msg = err instanceof ApiError ? err.message : 'Administrator sign-in failed.';
      setError(msg);
      if (msg.toLowerCase().includes('not been claimed')) {
        setViewMode('setup');
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleAdminReset(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile; message: string }>(
        '/api/admin/recover/reset',
        {
          method: 'POST',
          token: null,
          skipExpiredHandler: true,
          body: {
            email: adminEmail,
            phone: adminPhone,
            newPassword: adminPassword,
            setupToken: adminSetupToken,
          },
        },
      );
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Administrator password reset failed.');
    } finally {
      setLoading(false);
    }
  }

  const isSetupMode =
    viewMode === 'setup' ||
    (viewMode === 'auto' &&
      !statusLoading &&
      adminStatus?.requiresInitialSetup === true &&
      adminStatus.adminClaimed === false &&
      adminStatus.envPasscodeConfigured === false);

  const isRecoverMode = viewMode === 'recover';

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
            onClick={onExitAdminRoute}
            className="min-h-[40px] px-3.5 py-1.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            Student Portal
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          {sessionNotice && (
            <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-3 text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
              <span>{sessionNotice}</span>
              {onDismissSessionNotice && (
                <button
                  type="button"
                  onClick={onDismissSessionNotice}
                  className="text-xs font-semibold text-amber-900 dark:text-amber-200 underline shrink-0"
                >
                  Dismiss
                </button>
              )}
            </div>
          )}

          {statusLoading ? (
            <div className="py-8 flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              <p className="text-sm font-medium">Verifying administrator access status...</p>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Restricted Administration Route</span>
                </div>
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {isSetupMode
                    ? 'Claim Administrator Account'
                    : isRecoverMode
                      ? 'Reset Administrator Password'
                      : 'Administrator Sign In'}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {isSetupMode
                    ? 'Enter your details below to claim the primary administrator account. Once claimed, these credentials are saved permanently.'
                    : isRecoverMode
                      ? 'Enter your registered administrator email and phone number to set a new password.'
                      : 'Sign in with your administrator credentials to open the LiftOff Academy Admin Console.'}
                </p>
              </div>

              {statusError && (
                <div className="text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-3">
                  <span>{statusError}</span>
                  <button
                    type="button"
                    onClick={() => void loadStatus()}
                    className="font-semibold text-amber-900 dark:text-amber-200 underline shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {isSetupMode ? (
                <form onSubmit={handleAdminBootstrap} className="space-y-4">
                  <div>
                    <label htmlFor="adm-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                      Administrator Full Name
                    </label>
                    <input
                      id="adm-name"
                      type="text"
                      required
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      placeholder="e.g. Chukwuagoziem Gracious"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                      Administrator Email
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@example.com"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      value={adminPhone}
                      onChange={(e) => setAdminPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-setup-token" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                      Server Administrator Setup Token
                    </label>
                    <input
                      id="adm-setup-token"
                      type="password"
                      required
                      value={adminSetupToken}
                      onChange={(e) => setAdminSetupToken(e.target.value)}
                      autoComplete="off"
                      placeholder="Enter the token configured on Render"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                      Administrator Password (8+ characters)
                    </label>
                    <div className="relative">
                      <input
                        id="adm-pass"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Choose a secure password"
                        className="w-full min-h-[46px] pl-3.5 pr-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>{loading ? 'Claiming Administrator...' : 'Claim Administrator Account'}</span>
                  </button>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setViewMode('signin');
                      }}
                      className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline font-medium"
                    >
                      Already claimed? Sign in with existing credentials
                    </button>
                  </div>
                </form>
              ) : isRecoverMode ? (
                <form onSubmit={handleAdminReset} className="space-y-4">
                  <div>
                    <label
                      htmlFor="adm-rec-email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Registered Administrator Email
                    </label>
                    <input
                      id="adm-rec-email"
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@example.com"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-rec-phone"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Registered Phone / WhatsApp Number
                    </label>
                    <input
                      id="adm-rec-phone"
                      type="tel"
                      required
                      value={adminPhone}
                      onChange={(e) => setAdminPhone(e.target.value)}
                      placeholder="e.g. 09022201727"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-rec-token"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Server Administrator Recovery Token
                    </label>
                    <input
                      id="adm-rec-token"
                      type="password"
                      required
                      value={adminSetupToken}
                      onChange={(e) => setAdminSetupToken(e.target.value)}
                      autoComplete="off"
                      placeholder="Enter the token configured on Render"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-rec-newpass"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      New Administrator Password (8+ characters)
                    </label>
                    <div className="relative">
                      <input
                        id="adm-rec-newpass"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Choose a new secure password"
                        className="w-full min-h-[46px] pl-3.5 pr-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{loading ? 'Resetting Password...' : 'Reset Password & Enter Console'}</span>
                  </button>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setViewMode('signin');
                      }}
                      className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline font-medium"
                    >
                      Back to Administrator Sign In
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  {usePasscodeMode ? (
                    <div>
                      <label
                        htmlFor="adm-passcode"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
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
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  ) : (
                    <>
                      <div>
                        <label
                          htmlFor="adm-login-email"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                        >
                          Administrator Email
                        </label>
                        <input
                          id="adm-login-email"
                          type="email"
                          required
                          value={adminEmail}
                          onChange={(e) => setAdminEmail(e.target.value)}
                          placeholder="admin@example.com"
                          className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="adm-login-pass"
                            className="text-sm font-medium text-slate-700 dark:text-slate-200"
                          >
                            Password
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setError(null);
                              setViewMode('recover');
                            }}
                            className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <input
                            id="adm-login-pass"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={adminPassword}
                            onChange={(e) => setAdminPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full min-h-[46px] pl-3.5 pr-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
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
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                    >
                      {usePasscodeMode
                        ? 'Sign in with administrator email & password instead'
                        : 'Sign in with server passcode instead'}
                    </button>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{loading ? 'Signing In...' : 'Enter Admin Console'}</span>
                  </button>

                  {(!adminStatus?.adminClaimed || adminStatus?.requiresInitialSetup) && (
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setViewMode('setup');
                        }}
                        className="text-xs text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 underline font-semibold"
                      >
                        First-time setup? Click here to claim administrator account
                      </button>
                    </div>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-4 pb-safe px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        LiftOff Academy · Powered by The Abbason Hub
      </footer>
    </div>
  );
}
