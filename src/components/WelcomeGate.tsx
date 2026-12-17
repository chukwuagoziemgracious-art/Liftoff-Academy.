import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Lock,
  MessageCircle,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { PublicSettings, UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';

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
  const privateTapRef = useRef<{ count: number; lastTapAt: number }>({ count: 0, lastTapAt: 0 });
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
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  // Student Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Account Recovery state
  const [recStep, setRecStep] = useState<'request' | 'confirm'>('request');
  const [recEmail, setRecEmail] = useState('');
  const [recPhone, setRecPhone] = useState('');
  const [recCode, setRecCode] = useState('');
  const [recNewPassword, setRecNewPassword] = useState('');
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
      setCodeError('Please enter your personal access code (e.g. LOA-XXXX-XXXX) before clicking Verify Code.');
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
      setCodeError(err instanceof ApiError ? err.message : 'Unable to verify code. Please check your internet connection.');
    } finally {
      setVerifyingCode(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!verificationToken) {
      setCodeError('Your access code verification session expired. Please re-verify your code.');
      setView('welcome');
      return;
    }
    if (regName.trim().length < 2) {
      setRegError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!regEmail.includes('@')) {
      setRegError('Please enter a valid email address.');
      return;
    }
    if (regPhone.trim().length < 7) {
      setRegError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (regPassword.length < 8) {
      setRegError('Password must be at least 8 characters long.');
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
      setRegError(err instanceof ApiError ? err.message : 'Registration failed. Please try again.');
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
      const res = await apiRequest<{ requested: boolean; message: string }>(
        '/api/auth/recover/request',
        {
          method: 'POST',
          body: { email: recEmail, phone: recPhone },
        },
      );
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
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Clean 3-zone header (solid surface for Android WebView tap reliability) */}
      <header className="w-full pt-safe border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            <BrandMark size={32} />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-slate-100">
              LiftOff Academy
            </span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenPrivateAdmin && (
              <button
                type="button"
                onClick={onOpenPrivateAdmin}
                className="min-h-[42px] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
                title="Open Administrator Console"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Admin</span>
              </button>
            )}
            <button
              type="button"
              onClick={openNewStudentRegistration}
              className={`min-h-[42px] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                view === 'welcome' || view === 'register'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
              }`}
            >
              New Student
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginError(null);
                setView('login');
              }}
              className={`min-h-[42px] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                view === 'login'
                  ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {sessionNotice && (
          <div className="mb-6 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-3 text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>{sessionNotice} Please sign in again to continue.</span>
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
        {view === 'welcome' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left / Top Editorial Hero & Study Preview */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
                  Powered by The Abbason Hub · UTME / JAMB Preparation
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.12] [text-wrap:balance]">
                  You don’t have to be great to start, but you have to start to be great.
                </h1>

                <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-xl">
                  Prepare confidently for JAMB with structured lessons across Use of English,
                  Mathematics, Physics, Chemistry, and Biology—alongside timed CBT practice tests
                  and focused subject study groups.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">13</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">UTME Subjects</div>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">CBT</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Timed Mock Drills</div>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">Offline</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Study &amp; Flashcards</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={openNewStudentRegistration}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>New Student Registration</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError(null);
                      setView('login');
                    }}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Existing Student Sign In</span>
                  </button>
                </div>
              </div>

              <div className="relative h-56 sm:h-72 lg:h-80 w-full bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-800">
                <img
                  src="/src/assets/images/liftoff_welcome_study_1796839626072.jpg"
                  alt="Students preparing together with textbooks and notes at LiftOff Academy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white text-sm font-medium">
                  Structured daily lessons, past-question breakdowns, and peer accountability.
                </div>
              </div>
            </div>

            {/* Right / Bottom Onboarding & Access Code Gate */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Student Access & Verification
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Complete the two steps below on WhatsApp, then enter your personal access code
                    to unlock registration.
                  </p>
                </div>

                {/* Step 1: Join Official WhatsApp Group */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      1
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                        Join the Official LiftOff Academy WhatsApp Group
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        Join our official student community on WhatsApp for daily study schedules,
                        cohort updates, and orientation instructions.
                      </p>
                    </div>
                  </div>

                  <a
                    href={settings.whatsappGroupLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Join WhatsApp Group</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                  </a>
                </div>

                {/* Step 2: Message Admin Privately for Access Code */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      2
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                        Request Your Access Code from the Administrator
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        After joining the group, send me a private WhatsApp message to request your
                        unique student access code.
                      </p>
                    </div>
                  </div>

                  <a
                    href={adminChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Chat with Admin on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </a>

                  {!settings.isWhatsappConfigured && (
                    <p className="text-xs text-amber-700 dark:text-amber-400">
                      Note: Placeholder WhatsApp links are currently active until the academy
                      updates its live group invite link and WhatsApp number.
                    </p>
                  )}
                </div>

                {/* Step 3: Enter & Verify Access Code */}
                <div ref={accessCodeSectionRef} id="access-code-step">
                  <form onSubmit={handleVerifyCode} noValidate className="space-y-3 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        3
                      </span>
                      <label
                        htmlFor="access-code-input"
                        className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100"
                      >
                        Enter Access Code to Unlock Registration
                      </label>
                    </div>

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
                          placeholder="e.g. LOA-XXXX-XXXX"
                          autoComplete="off"
                          autoCapitalize="characters"
                          className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-sm tracking-wider text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={verifyingCode}
                        className="min-h-[48px] px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{verifyingCode ? 'Verifying...' : 'Verify & Register'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {codeError && (
                      <div
                        role="alert"
                        className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                      >
                        {codeError}
                      </div>
                    )}
                  </form>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-slate-600 dark:text-slate-400">Already registered your student account?</span>
                <button
                  type="button"
                  onClick={() => setView('login')}
                  className="font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 underline underline-offset-4"
                >
                  Sign in to continue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATION VIEW (STRICTLY AFTER ACCESS CODE VERIFICATION) */}
        {view === 'register' && (
          <div className="max-w-lg mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Access code verified · {verifiedLabel || 'Student Access'}</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                Create Your Student Account
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Complete your profile to enter the LiftOff Academy learning portal.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                  Password (minimum 8 characters)
                </label>
                <input
                  id="reg-pass"
                  type="password"
                  required
                  minLength={8}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Create a secure password"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {regError && (
                <div
                  role="alert"
                  className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                >
                  {regError}
                </div>
              )}

              <button
                type="submit"
                disabled={regLoading}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                <span>{regLoading ? 'Creating Account...' : 'Complete Registration'}</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                Back to Welcome Screen
              </button>
              <button
                type="button"
                onClick={() => setView('login')}
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
              >
                Already registered? Sign in
              </button>
            </div>
          </div>
        )}

        {/* SIGN IN VIEW */}
        {view === 'login' && (
          <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Sign In</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Sign in with your email and password (student or administrator account).
              </p>
            </div>

            {recMessage && (
              <div className="text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl px-3.5 py-2.5">
                {recMessage}
              </div>
            )}

            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-pass" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecError(null);
                      setRecMessage(null);
                      setView('recover');
                    }}
                    className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="login-pass"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>{loginLoading ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm">
              <button
                type="button"
                onClick={openNewStudentRegistration}
                className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                New student registration →
              </button>
              {onOpenPrivateAdmin && (
                <button
                  type="button"
                  onClick={onOpenPrivateAdmin}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Console</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* ACCOUNT RECOVERY VIEW */}
        {view === 'recover' && (
          <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Account Recovery</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Request a recovery ticket, then enter the 6-digit recovery code issued by your
                administrator.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setRecStep('request')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'request' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                1. Request Code
              </button>
              <button
                type="button"
                onClick={() => setRecStep('confirm')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'confirm' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                2. Enter Recovery Code
              </button>
            </div>

            {recStep === 'request' ? (
              <form onSubmit={handleRecoveryRequest} className="space-y-4">
                <div>
                  <label htmlFor="rec-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Registered Email
                  </label>
                  <input
                    id="rec-email"
                    type="email"
                    required
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="rec-phone" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Registered Phone / WhatsApp Number
                  </label>
                  <input
                    id="rec-phone"
                    type="tel"
                    required
                    value={recPhone}
                    onChange={(e) => setRecPhone(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>

                {recError && (
                  <div className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5">
                    {recError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={recLoading}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-semibold"
                >
                  {recLoading ? 'Submitting...' : 'Submit Recovery Request'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRecoveryConfirm} className="space-y-4">
                {recMessage && (
                  <div className="text-sm text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl px-3.5 py-2.5">
                    {recMessage}
                  </div>
                )}
                <div>
                  <label htmlFor="recc-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    Registered Email
                  </label>
                  <input
                    id="recc-email"
                    type="email"
                    required
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="recc-code" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    6-Digit Recovery Code
                  </label>
                  <input
                    id="recc-code"
                    type="text"
                    required
                    value={recCode}
                    onChange={(e) => setRecCode(e.target.value)}
                    placeholder="123456"
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="recc-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
                    New Password
                  </label>
                  <input
                    id="recc-pass"
                    type="password"
                    required
                    minLength={8}
                    value={recNewPassword}
                    onChange={(e) => setRecNewPassword(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                  />
                </div>

                {recError && (
                  <div className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-3.5 py-2.5">
                    {recError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={recLoading}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
                >
                  {recLoading ? 'Updating...' : 'Reset Password'}
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => setView('login')}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                Back to Sign In
              </button>
              <a
                href={adminChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300"
              >
                Message Admin on WhatsApp
              </a>
            </div>
          </div>
        )}

      </main>

      <footer
        className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-5 pb-safe px-4 text-center text-xs text-slate-500 dark:text-slate-400 select-none touch-manipulation"
        onClick={() => {
          if (!onOpenPrivateAdmin) return;
          const now = Date.now();
          if (now - privateTapRef.current.lastTapAt > 2000) {
            privateTapRef.current = { count: 1, lastTapAt: now };
          } else {
            privateTapRef.current = {
              count: privateTapRef.current.count + 1,
              lastTapAt: now,
            };
          }
          if (privateTapRef.current.count >= 7) {
            privateTapRef.current = { count: 0, lastTapAt: 0 };
            onOpenPrivateAdmin();
          }
        }}
      >
        LiftOff Academy · Powered by The Abbason Hub
      </footer>
    </div>
  );
}
