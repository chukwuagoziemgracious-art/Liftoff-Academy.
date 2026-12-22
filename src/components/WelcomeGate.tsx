import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  MessageCircle,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { PublicSettings, UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';
import { BTN_DARK, BTN_PRIMARY, BTN_SECONDARY, INPUT_CLASS, PasswordInput } from './FormControls';

type GateView = 'welcome' | 'register' | 'login' | 'recover';

interface WelcomeGateProps {
  settings: PublicSettings;
  sessionNotice?: string | null;
  onDismissSessionNotice?: () => void;
  onAuthenticated: (token: string, user: UserProfile) => void;
  onOpenPrivateAdmin?: () => void;
}

export function WelcomeGate({
  settings,
  sessionNotice,
  onDismissSessionNotice,
  onAuthenticated,
  onOpenPrivateAdmin,
}: WelcomeGateProps) {
  const [view, setView] = useState<GateView>(sessionNotice ? 'login' : 'welcome');
  const privateTapRef = useRef<{ count: number; windowStartedAt: number }>({
    count: 0,
    windowStartedAt: 0,
  });
  const accessCodeSectionRef = useRef<HTMLDivElement | null>(null);
  const accessCodeInputRef = useRef<HTMLInputElement | null>(null);

  // Access code verification state
  const [accessCode, setAccessCode] = useState('');
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [verificationToken, setVerificationToken] = useState<string | null>(null);
  const [verifiedLabel, setVerifiedLabel] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);

  // Registration state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  // Student Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Account Recovery state
  const [recStep, setRecStep] = useState<'request' | 'confirm'>('request');
  const [recEmail, setRecEmail] = useState('');
  const [recPhone, setRecPhone] = useState('');
  const [recCode, setRecCode] = useState('');
  const [recNewPassword, setRecNewPassword] = useState('');
  const [showRecPassword, setShowRecPassword] = useState(false);
  const [recMessage, setRecMessage] = useState<string | null>(null);
  const [recError, setRecError] = useState<string | null>(null);
  const [recLoading, setRecLoading] = useState(false);

  const openNewStudentRegistration = () => {
    setCodeError(null);
    setRegError(null);
    setLoginError(null);
    if (verificationToken) {
      setView('register');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setView('welcome');
    setTimeout(() => {
      accessCodeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      accessCodeInputRef.current?.focus({ preventScroll: true });
    }, 80);
  };

  const adminWhatsappNumberStr =
    typeof settings?.adminWhatsappNumber === 'string'
      ? settings.adminWhatsappNumber
      : 'PLACEHOLDER_ADMIN_NUMBER';
  const cleanWhatsappNumber = adminWhatsappNumberStr.replace(/[^\d]/g, '');
  const adminChatUrl =
    adminWhatsappNumberStr === 'PLACEHOLDER_ADMIN_NUMBER' || !cleanWhatsappNumber
      ? 'https://wa.me/0000000000?text=Hello%20Admin%2C%20I%20just%20joined%20the%20LiftOff%20Academy%20WhatsApp%20group%20and%20would%20like%20an%20access%20code.'
      : `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
          'Hello Admin, I have joined the LiftOff Academy WhatsApp group and would like to request my access code.',
        )}`;

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = accessCode.trim().toUpperCase().replace(/\s+/g, '');
    if (!cleaned) {
      setCodeError('Enter your access code (e.g. LOA-XXXX-XXXX).');
      accessCodeInputRef.current?.focus();
      return;
    }
    setCodeError(null);
    setVerifyingCode(true);
    try {
      const res = await apiRequest<{
        valid: boolean;
        verificationToken: string;
        codeLabel: string;
      }>('/api/access/verify', {
        method: 'POST',
        body: { code: cleaned },
        timeoutMs: 25_000,
      });
      setVerificationToken(res.verificationToken);
      setVerifiedLabel(res.codeLabel);
      setView('register');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setCodeError(
        err instanceof ApiError ? err.message : 'Unable to verify code. Check your connection.',
      );
    } finally {
      setVerifyingCode(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!verificationToken) {
      setCodeError('Verification session expired. Re-enter your access code.');
      setView('welcome');
      return;
    }
    if (regName.trim().length < 2) {
      setRegError('Enter your full name.');
      return;
    }
    if (!regEmail.includes('@')) {
      setRegError('Enter a valid email address.');
      return;
    }
    if (regPhone.trim().length < 7) {
      setRegError('Enter a valid phone or WhatsApp number.');
      return;
    }
    if (regPassword.length < 8) {
      setRegError('Password must be at least 8 characters.');
      return;
    }
    setRegError(null);
    setRegLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: {
          verificationToken,
          fullName: regName.trim(),
          email: regEmail.trim(),
          phone: regPhone.trim(),
          password: regPassword,
        },
        timeoutMs: 25_000,
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setRegError(err instanceof ApiError ? err.message : 'Registration failed. Try again.');
    } finally {
      setRegLoading(false);
    }
  }

  async function handleStudentLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: { email: loginEmail, password: loginPassword },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setLoginError(err instanceof ApiError ? err.message : 'Sign-in failed.');
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleRecoveryRequest(e: React.FormEvent) {
    e.preventDefault();
    setRecError(null);
    setRecMessage(null);
    setRecLoading(true);
    try {
      const res = await apiRequest<{
        requested: boolean;
        deliveryMethod?: 'email' | 'admin_fallback';
        emailSent?: boolean;
        message: string;
      }>('/api/auth/recover/request', {
        method: 'POST',
        body: { email: recEmail, phone: recPhone.trim() || undefined },
      });
      setRecMessage(res.message);
      setRecStep('confirm');
    } catch (err) {
      setRecError(err instanceof ApiError ? err.message : 'Recovery request failed.');
    } finally {
      setRecLoading(false);
    }
  }

  async function handleRecoveryConfirm(e: React.FormEvent) {
    e.preventDefault();
    setRecError(null);
    setRecMessage(null);
    setRecLoading(true);
    try {
      const res = await apiRequest<{ recovered: boolean; message: string }>(
        '/api/auth/recover/confirm',
        {
          method: 'POST',
          body: {
            email: recEmail,
            recoveryCode: recCode,
            newPassword: recNewPassword,
          },
        },
      );
      setRecMessage(res.message);
      setLoginEmail(recEmail);
      setView('login');
    } catch (err) {
      setRecError(err instanceof ApiError ? err.message : 'Could not reset password.');
    } finally {
      setRecLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8fa] dark:bg-[#070c17] text-slate-900 dark:text-slate-100">
      {/* Clean Minimal Header */}
      <header className="w-full pt-safe border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg"
          >
            <BrandMark size={28} />
            <span className="font-display font-bold text-[15px] sm:text-base tracking-tight text-slate-900 dark:text-white">
              LiftOff Academy
            </span>
          </button>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 shrink-0">
            <button
              type="button"
              onClick={() => {
                setLoginError(null);
                setView('login');
              }}
              className={`min-h-[34px] px-3 sm:px-3.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                view === 'login' || view === 'recover'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={openNewStudentRegistration}
              className={`min-h-[34px] px-3 sm:px-3.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                view === 'welcome' || view === 'register'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 lg:py-12 scroll-pb-keyboard">
        {sessionNotice && (
          <div
            role="status"
            className="mb-5 max-w-md mx-auto bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3"
          >
            <span>{sessionNotice}</span>
            {onDismissSessionNotice && (
              <button
                type="button"
                onClick={onDismissSessionNotice}
                className="text-xs font-semibold underline shrink-0"
              >
                Dismiss
              </button>
            )}
          </div>
        )}

        {/* WELCOME / ACCESS CODE GATE */}
        {view === 'welcome' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch animate-view-enter">
            {/* Editorial Visual Panel */}
            <div className="lg:col-span-6 surface-card rounded-3xl overflow-hidden flex flex-col justify-between">
              <div className="p-6 sm:p-8 lg:p-10 space-y-5">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  The Abbason Hub · 2027 UTME
                </div>

                <h1 className="font-display text-3xl sm:text-[2.25rem] lg:text-[2.55rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
                  Built for focused JAMB mastery.
                </h1>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                  Structured textbook chapters, timed CBT mock exams, offline study packs, and live
                  cohort tutorials in one calm workspace.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError(null);
                      setView('login');
                    }}
                    className={BTN_DARK}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={openNewStudentRegistration}
                    className={BTN_SECONDARY}
                  >
                    Enter Access Code
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                      13
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Subjects</div>
                  </div>
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      CBT
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Mock Exams</div>
                  </div>
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      Offline
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Lessons &amp; Novel</div>
                  </div>
                </div>
              </div>

              <div className="relative h-52 sm:h-64 lg:h-72 w-full bg-slate-100 dark:bg-slate-800">
                <img
                  src="/src/assets/images/liftoff_welcome_study_1796839626072.jpg"
                  alt="Students studying with textbooks at LiftOff Academy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white/95 text-xs sm:text-sm font-medium">
                  {settings.academyTagline}
                </div>
              </div>
            </div>

            {/* Clean Access Code Onboarding Card */}
            <div className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    New Student Access
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Join the cohort, request your code, and unlock your account.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        1
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                          Join WhatsApp Group
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          Official schedules &amp; cohort updates
                        </div>
                      </div>
                    </div>
                    <a
                      href={settings.whatsappGroupLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 press-feedback"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Join</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        2
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                          Request Access Code
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          Message admin privately on WhatsApp
                        </div>
                      </div>
                    </div>
                    <a
                      href={adminChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 press-feedback"
                    >
                      <span>Message</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </div>
                </div>

                <div ref={accessCodeSectionRef} id="access-code-step" className="pt-2">
                  <form onSubmit={handleVerifyCode} noValidate className="space-y-3">
                    <label
                      htmlFor="access-code-input"
                      className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white"
                    >
                      <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        3
                      </span>
                      <span>Enter Access Code</span>
                    </label>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          ref={accessCodeInputRef}
                          id="access-code-input"
                          type="text"
                          value={accessCode}
                          onChange={(e) => {
                            setAccessCode(e.target.value.toUpperCase());
                            if (codeError) setCodeError(null);
                          }}
                          placeholder="LOA-XXXX-XXXX"
                          autoComplete="off"
                          autoCapitalize="characters"
                          enterKeyHint="go"
                          className={`${INPUT_CLASS} pl-10 font-mono tracking-wider uppercase`}
                        />
                      </div>

                      <button type="submit" disabled={verifyingCode} className={BTN_PRIMARY}>
                        <span>{verifyingCode ? 'Checking…' : 'Continue'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {codeError && (
                      <div
                        role="alert"
                        className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
                      >
                        {codeError}
                      </div>
                    )}
                  </form>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="text-slate-500 dark:text-slate-400">Already have an account?</span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginError(null);
                    setView('login');
                  }}
                  className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
                >
                  Sign in
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATION VIEW */}
        {view === 'register' && (
          <div className="max-w-md mx-auto surface-card rounded-3xl p-6 sm:p-8 space-y-6 animate-view-enter">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Code verified{verifiedLabel ? ` · ${verifiedLabel}` : ''}</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Create account
              </h1>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  enterKeyHint="next"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  enterKeyHint="next"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="0801 234 5678"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="reg-pass"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Password
                </label>
                <PasswordInput
                  id="reg-pass"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  enterKeyHint="done"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  showPassword={showRegPassword}
                  onToggleVisibility={() => setShowRegPassword((v) => !v)}
                />
              </div>

              {regError && (
                <div
                  role="alert"
                  className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
                >
                  {regError}
                </div>
              )}

              <button type="submit" disabled={regLoading} className={`${BTN_PRIMARY} w-full`}>
                {regLoading ? 'Creating account…' : 'Create account'}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setView('login')}
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
              >
                Sign in instead
              </button>
            </div>
          </div>
        )}

        {/* SIGN IN VIEW */}
        {view === 'login' && (
          <div className="max-w-md mx-auto surface-card rounded-3xl p-6 sm:p-8 space-y-6 animate-view-enter">
            <div className="space-y-1">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Welcome back
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Sign in to continue studying.
              </p>
            </div>

            {recMessage && (
              <div className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 rounded-xl px-3.5 py-2.5">
                {recMessage}
              </div>
            )}

            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  enterKeyHint="next"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-pass"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecError(null);
                      setRecMessage(null);
                      setRecEmail((prev) => prev || loginEmail);
                      setRecStep('request');
                      setView('recover');
                    }}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
                  >
                    Forgot password?
                  </button>
                </div>
                <PasswordInput
                  id="login-pass"
                  required
                  autoComplete="current-password"
                  enterKeyHint="go"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  showPassword={showLoginPassword}
                  onToggleVisibility={() => setShowLoginPassword((v) => !v)}
                />
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
                >
                  {loginError}
                </div>
              )}

              <button type="submit" disabled={loginLoading} className={`${BTN_DARK} w-full`}>
                {loginLoading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-500 dark:text-slate-400">New student?</span>
              <button
                type="button"
                onClick={openNewStudentRegistration}
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
              >
                Use access code
              </button>
            </div>
          </div>
        )}

        {/* ACCOUNT RECOVERY VIEW */}
        {view === 'recover' && (
          <div className="max-w-md mx-auto surface-card rounded-3xl p-6 sm:p-8 space-y-6 animate-view-enter">
            <div className="space-y-1">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Reset password
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {recStep === 'request'
                  ? 'We will send a 6-digit code to your registered email.'
                  : 'Enter the 6-digit code and choose a new password.'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setRecStep('request')}
                className={`flex-1 min-h-[38px] text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'request'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                1. Send code
              </button>
              <button
                type="button"
                onClick={() => setRecStep('confirm')}
                className={`flex-1 min-h-[38px] text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'confirm'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                2. New password
              </button>
            </div>

            {recStep === 'request' ? (
              <form onSubmit={handleRecoveryRequest} className="space-y-4">
                <div>
                  <label
                    htmlFor="rec-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Registered email
                  </label>
                  <input
                    id="rec-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="rec-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Phone number (optional)
                  </label>
                  <input
                    id="rec-phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="0801 234 5678"
                    value={recPhone}
                    onChange={(e) => setRecPhone(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                {recError && (
                  <div
                    role="alert"
                    className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
                  >
                    {recError}
                  </div>
                )}

                <button type="submit" disabled={recLoading} className={`${BTN_DARK} w-full`}>
                  {recLoading ? 'Sending…' : 'Send reset code'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRecoveryConfirm} className="space-y-4">
                {recMessage && (
                  <div className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 rounded-xl px-3.5 py-2.5">
                    {recMessage}
                  </div>
                )}
                <div>
                  <label
                    htmlFor="recc-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="recc-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="recc-code"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    6-digit code
                  </label>
                  <input
                    id="recc-code"
                    type="text"
                    required
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={recCode}
                    onChange={(e) => setRecCode(e.target.value)}
                    placeholder="123456"
                    className={`${INPUT_CLASS} font-mono tracking-[0.25em]`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="recc-pass"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    New password
                  </label>
                  <PasswordInput
                    id="recc-pass"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={recNewPassword}
                    onChange={(e) => setRecNewPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    showPassword={showRecPassword}
                    onToggleVisibility={() => setShowRecPassword((v) => !v)}
                  />
                </div>

                {recError && (
                  <div
                    role="alert"
                    className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/70 rounded-xl px-3.5 py-2.5"
                  >
                    {recError}
                  </div>
                )}

                <button type="submit" disabled={recLoading} className={`${BTN_PRIMARY} w-full`}>
                  {recLoading ? 'Updating…' : 'Update password'}
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => setView('login')}
                className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Sign in
              </button>
              <a
                href={adminChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
              >
                Need help?
              </a>
            </div>
          </div>
        )}
      </main>

      <footer
        className="border-t border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-slate-900 pt-4 pb-safe px-4 text-center text-xs text-slate-500 dark:text-slate-400 select-none touch-manipulation"
        onClick={() => {
          if (!onOpenPrivateAdmin) return;
          const now = Date.now();
          if (
            privateTapRef.current.count === 0 ||
            now - privateTapRef.current.windowStartedAt > 2500
          ) {
            privateTapRef.current = { count: 1, windowStartedAt: now };
          } else {
            privateTapRef.current = {
              count: privateTapRef.current.count + 1,
              windowStartedAt: privateTapRef.current.windowStartedAt,
            };
          }
          if (privateTapRef.current.count >= 7) {
            privateTapRef.current = { count: 0, windowStartedAt: 0 };
            onOpenPrivateAdmin();
          }
        }}
      >
        LiftOff Academy · The Abbason Hub
      </footer>
    </div>
  );
}
