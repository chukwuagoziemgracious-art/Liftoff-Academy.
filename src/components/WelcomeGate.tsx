import React, { useEffect, useState } from 'react';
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

type GateView =
  | 'welcome'
  | 'register'
  | 'login'
  | 'recover'
  | 'admin-auth';

interface WelcomeGateProps {
  settings: PublicSettings;
  sessionNotice?: string | null;
  onDismissSessionNotice?: () => void;
  onAuthenticated: (token: string, user: UserProfile) => void;
}

export function WelcomeGate({
  settings,
  sessionNotice,
  onDismissSessionNotice,
  onAuthenticated,
}: WelcomeGateProps) {
  const [view, setView] = useState<GateView>(sessionNotice ? 'login' : 'welcome');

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

  // Admin Login / First-run Setup state
  const [adminStatus, setAdminStatus] = useState<{
    envPasscodeConfigured: boolean;
    adminClaimed: boolean;
    requiresInitialSetup: boolean;
  } | null>(null);
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);

  useEffect(() => {
    if (view === 'admin-auth' && !adminStatus) {
      apiRequest<{
        envPasscodeConfigured: boolean;
        adminClaimed: boolean;
        requiresInitialSetup: boolean;
      }>('/api/admin/status')
        .then(setAdminStatus)
        .catch(() => setAdminStatus(null));
    }
  }, [view, adminStatus]);

  const cleanWhatsappNumber = settings.adminWhatsappNumber.replace(/[^\d]/g, '');
  const adminChatUrl =
    settings.adminWhatsappNumber === 'PLACEHOLDER_ADMIN_NUMBER' || !cleanWhatsappNumber
      ? 'https://wa.me/0000000000?text=Hello%20Admin%2C%20I%20just%20joined%20the%20LiftOff%20Academy%20WhatsApp%20group%20and%20would%20like%20an%20access%20code.'
      : `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
          'Hello Admin, I have joined the LiftOff Academy WhatsApp group and would like to request my access code.',
        )}`;

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    setCodeError(null);
    setVerifyingCode(true);
    try {
      const res = await apiRequest<{
        valid: boolean;
        verificationToken: string;
        codeLabel: string;
      }>('/api/access/verify', {
        method: 'POST',
        body: { code: accessCode },
      });
      setVerificationToken(res.verificationToken);
      setVerifiedLabel(res.codeLabel);
      setView('register');
    } catch (err) {
      setCodeError(err instanceof ApiError ? err.message : 'Unable to verify code.');
    } finally {
      setVerifyingCode(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!verificationToken) {
      setView('welcome');
      return;
    }
    setRegError(null);
    setRegLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: {
          verificationToken,
          fullName: regName,
          email: regEmail,
          phone: regPhone,
          password: regPassword,
        },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setRegError(err instanceof ApiError ? err.message : 'Registration failed.');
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

  async function handleAdminBootstrap(e: React.FormEvent) {
    e.preventDefault();
    setAdminError(null);
    setAdminLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/bootstrap', {
        method: 'POST',
        body: {
          fullName: adminName,
          email: adminEmail,
          phone: adminPhone,
          password: adminPassword,
        },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setAdminError(err instanceof ApiError ? err.message : 'Admin setup failed.');
    } finally {
      setAdminLoading(false);
    }
  }

  async function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    setAdminError(null);
    setAdminLoading(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/login', {
        method: 'POST',
        body: adminStatus?.envPasscodeConfigured
          ? { passcode: adminPasscode }
          : { email: adminEmail, password: adminPassword },
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setAdminError(err instanceof ApiError ? err.message : 'Administrator sign-in failed.');
    } finally {
      setAdminLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Clean 3-zone header */}
      <header className="w-full border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            <BrandMark size={32} />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900">
              LiftOff Academy
            </span>
          </button>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setView('login')}
              className={`min-h-[40px] px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                view === 'login'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Sign In
            </button>
            <button
              type="button"
              onClick={() => setView('admin-auth')}
              className={`min-h-[40px] px-3.5 py-1.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                view === 'admin-auth'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Admin Portal
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {sessionNotice && (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-900 flex items-center justify-between gap-3">
            <span>{sessionNotice} Please sign in again to continue.</span>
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
        {view === 'welcome' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left / Top Editorial Hero & Study Preview */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="text-xs font-medium tracking-wide text-emerald-700">
                  Powered by The Abbason Hub · UTME / JAMB Preparation
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                  You don’t have to be great to start, but you have to start to be great.
                </h1>

                <p className="text-slate-600 text-base leading-relaxed max-w-xl">
                  Prepare confidently for JAMB with structured lessons across Use of English,
                  Mathematics, Physics, Chemistry, and Biology—alongside timed CBT practice tests
                  and focused subject study groups.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 tabular-nums">5</div>
                    <div className="text-xs text-slate-500">Core UTME Subjects</div>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 tabular-nums">CBT</div>
                    <div className="text-xs text-slate-500">Timed Mock Drills</div>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900 tabular-nums">6</div>
                    <div className="text-xs text-slate-500">Study Community Rooms</div>
                  </div>
                </div>
              </div>

              <div className="relative h-56 sm:h-72 lg:h-80 w-full bg-slate-100 border-t border-slate-200">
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
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    Student Access & Verification
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Complete the two steps below on WhatsApp, then enter your personal access code
                    to unlock registration.
                  </p>
                </div>

                {/* Step 1: Join Official WhatsApp Group */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      1
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900">
                        Join the Official LiftOff Academy WhatsApp Group
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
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
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      2
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-sm sm:text-base text-slate-900">
                        Request Your Access Code from the Administrator
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        After joining the group, send me a private WhatsApp message to request your
                        unique student access code.
                      </p>
                    </div>
                  </div>

                  <a
                    href={adminChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Chat with Admin on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </a>

                  {!settings.isWhatsappConfigured && (
                    <p className="text-xs text-amber-700">
                      Note: Placeholder WhatsApp links are currently active. The administrator can
                      set the live group invite link and WhatsApp number in the Admin Portal.
                    </p>
                  )}
                </div>

                {/* Step 3: Enter & Verify Access Code */}
                <form onSubmit={handleVerifyCode} className="space-y-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      3
                    </span>
                    <label
                      htmlFor="access-code-input"
                      className="font-display font-semibold text-sm sm:text-base text-slate-900"
                    >
                      Enter Access Code to Unlock Registration
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="access-code-input"
                        type="text"
                        required
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                        placeholder="e.g. LOA-XXXX-XXXX"
                        autoComplete="off"
                        className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-slate-300 bg-white font-mono text-sm tracking-wider text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={verifyingCode || !accessCode.trim()}
                      className="min-h-[48px] px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{verifyingCode ? 'Verifying...' : 'Verify Code'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {codeError && (
                    <div
                      role="alert"
                      className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                    >
                      {codeError}
                    </div>
                  )}
                </form>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-slate-600">Already registered your student account?</span>
                <button
                  type="button"
                  onClick={() => setView('login')}
                  className="font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
                >
                  Sign in to continue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATION VIEW (STRICTLY AFTER ACCESS CODE VERIFICATION) */}
        {view === 'register' && (
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Access code verified · {verifiedLabel || 'Student Access'}</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900">
                Create Your Student Account
              </h1>
              <p className="text-sm text-slate-600">
                Complete your profile to enter the LiftOff Academy learning portal.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700 mb-1.5">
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
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {regError && (
                <div
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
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

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="text-slate-600 hover:text-slate-900"
              >
                Back to Welcome Screen
              </button>
              <button
                type="button"
                onClick={() => setView('login')}
                className="font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Already registered? Sign in
              </button>
            </div>
          </div>
        )}

        {/* STUDENT SIGN IN VIEW */}
        {view === 'login' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold text-slate-900">Student Sign In</h1>
              <p className="text-sm text-slate-600">
                Sign in with the email and password you registered at LiftOff Academy.
              </p>
            </div>

            {recMessage && (
              <div className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                {recMessage}
              </div>
            )}

            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="login-pass" className="text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRecError(null);
                      setRecMessage(null);
                      setView('recover');
                    }}
                    className="text-xs font-medium text-emerald-700 hover:text-emerald-800"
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
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>{loginLoading ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-sm">
              <span className="text-slate-600">New student?</span>
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Verify Access Code
              </button>
            </div>
          </div>
        )}

        {/* ACCOUNT RECOVERY VIEW */}
        {view === 'recover' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-bold text-slate-900">Account Recovery</h1>
              <p className="text-sm text-slate-600">
                Request a recovery ticket, then enter the 6-digit recovery code issued by your
                administrator.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setRecStep('request')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'request' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                1. Request Code
              </button>
              <button
                type="button"
                onClick={() => setRecStep('confirm')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  recStep === 'confirm' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                2. Enter Recovery Code
              </button>
            </div>

            {recStep === 'request' ? (
              <form onSubmit={handleRecoveryRequest} className="space-y-4">
                <div>
                  <label htmlFor="rec-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Registered Email
                  </label>
                  <input
                    id="rec-email"
                    type="email"
                    required
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="rec-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Registered Phone / WhatsApp Number
                  </label>
                  <input
                    id="rec-phone"
                    type="tel"
                    required
                    value={recPhone}
                    onChange={(e) => setRecPhone(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {recError && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    {recError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={recLoading}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                >
                  {recLoading ? 'Submitting...' : 'Submit Recovery Request'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRecoveryConfirm} className="space-y-4">
                {recMessage && (
                  <div className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                    {recMessage}
                  </div>
                )}
                <div>
                  <label htmlFor="recc-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Registered Email
                  </label>
                  <input
                    id="recc-email"
                    type="email"
                    required
                    value={recEmail}
                    onChange={(e) => setRecEmail(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="recc-code" className="block text-sm font-medium text-slate-700 mb-1.5">
                    6-Digit Recovery Code
                  </label>
                  <input
                    id="recc-code"
                    type="text"
                    required
                    value={recCode}
                    onChange={(e) => setRecCode(e.target.value)}
                    placeholder="123456"
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 font-mono text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="recc-pass" className="block text-sm font-medium text-slate-700 mb-1.5">
                    New Password
                  </label>
                  <input
                    id="recc-pass"
                    type="password"
                    required
                    minLength={8}
                    value={recNewPassword}
                    onChange={(e) => setRecNewPassword(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {recError && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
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

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => setView('login')}
                className="text-slate-600 hover:text-slate-900"
              >
                Back to Sign In
              </button>
              <a
                href={adminChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-700 hover:text-emerald-800"
              >
                Message Admin on WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* ADMINISTRATOR LOGIN / FIRST-RUN SETUP */}
        {view === 'admin-auth' && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Restricted Area · LiftOff Academy</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900">
                {adminStatus?.requiresInitialSetup
                  ? 'First-Run Administrator Setup'
                  : 'Administrator Sign In'}
              </h1>
              <p className="text-sm text-slate-600">
                {adminStatus?.requiresInitialSetup
                  ? 'Claim the single administrator account for LiftOff Academy. You can also set ADMIN_PASSCODE in your server environment.'
                  : 'Sign in to manage access codes, WhatsApp settings, subjects, quizzes, and community discussions.'}
              </p>
            </div>

            {adminStatus?.requiresInitialSetup ? (
              <form onSubmit={handleAdminBootstrap} className="space-y-4">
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
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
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
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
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
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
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
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {adminError && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    {adminError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={adminLoading}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
                >
                  {adminLoading ? 'Creating Administrator...' : 'Claim Administrator Account'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4">
                {adminStatus?.envPasscodeConfigured ? (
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
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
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
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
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
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </>
                )}

                {adminError && (
                  <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    {adminError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={adminLoading}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
                >
                  {adminLoading ? 'Signing In...' : 'Enter Admin Dashboard'}
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-200 text-sm">
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="text-slate-600 hover:text-slate-900"
              >
                Return to Student Welcome Screen
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 text-center text-xs text-slate-500">
        LiftOff Academy · Powered by The Abbason Hub
      </footer>
    </div>
  );
}
