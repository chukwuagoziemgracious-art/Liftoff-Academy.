import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, GraduationCap, Lock } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type { Subject, UserProfile } from '../types/app';
import { BrandMark } from './BrandMark';

interface SubjectSetupGateProps {
  user: UserProfile;
  onCompleted: (updatedUser: UserProfile) => void;
  onLogout: () => void;
}

export function SubjectSetupGate({ user, onCompleted, onLogout }: SubjectSetupGateProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>(['subj-english']);
  const [dailyMinutes, setDailyMinutes] = useState(180);
  const [timeSlot1, setTimeSlot1] = useState('16:00');
  const [timeSlot2, setTimeSlot2] = useState('20:30');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<{ subjects: Subject[] }>('/api/subjects/catalog')
      .then((res) => setSubjects(res.subjects))
      .catch(() => setError('Unable to load JAMB subjects.'))
      .finally(() => setLoading(false));
  }, []);

  function toggleSubject(subj: Subject) {
    setError(null);
    if (subj.id === 'subj-english' || subj.isCoreCompulsory) {
      return;
    }
    setSelectedIds((prev) => {
      if (prev.includes(subj.id)) {
        return prev.filter((item) => item !== subj.id);
      }
      if (prev.length >= 4) {
        setError('You have already selected 4 subjects. Tap an active subject to unselect it first.');
        return prev;
      }
      return [...prev, subj.id];
    });
  }

  const eligibleSubjects = subjects.filter((s) => s.isEligibleUtme !== false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedIds.length !== 4) {
      setError('Please select exactly four (4) JAMB subjects.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await apiRequest<{ user: UserProfile }>('/api/student/academic-setup', {
        method: 'POST',
        body: {
          subjectIds: selectedIds,
          availableReadingMinutes: Math.max(180, dailyMinutes),
          preferredReadingTimes: [timeSlot1, timeSlot2].filter(Boolean),
        },
      });
      onCompleted(res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to save subject registration.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <header className="pt-safe bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <span className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100">
              LiftOff Academy
            </span>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-8"
        >
          <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <GraduationCap className="w-4 h-4" />
              <span>Personal Academic Setup · Step 1 of 1</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Welcome, {user.fullName.split(' ')[0]}. Select Your 4 JAMB Subjects
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Your personalised syllabus plan, study groups, and Saturday mock exams are built
              around these four subjects. Once saved, subject combinations are locked and can only
              be corrected by an administrator.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                Official UTME Subjects ({selectedIds.length} / 4 selected)
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Use of English is compulsory · Choose 3 additional subjects
              </span>
            </div>

            {loading ? (
              <div className="py-8 text-sm text-slate-500 dark:text-slate-400">Loading JAMB subject catalog...</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {eligibleSubjects.map((subj) => {
                  const isCompulsory = subj.id === 'subj-english' || subj.isCoreCompulsory;
                  const isSelected = isCompulsory || selectedIds.includes(subj.id);
                  const isDisabled = !isSelected && selectedIds.length >= 4;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => toggleSubject(subj)}
                      className={`min-h-[76px] p-4 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/60 border-emerald-600 text-slate-900 dark:text-slate-100'
                          : isDisabled
                            ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                            : 'bg-white dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="font-display text-sm font-bold leading-snug">
                          {subj.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {isCompulsory ? 'Compulsory UTME Subject' : subj.description}
                        </div>
                      </div>
                      {isCompulsory ? (
                        <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            isSelected ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-200 dark:text-slate-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Daily Reading Commitment & Reminder Times */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label
                htmlFor="setup-mins"
                className="flex items-center gap-1.5 text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Daily Reading Goal (min 180m)</span>
              </label>
              <select
                id="setup-mins"
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(Number(e.target.value))}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm tabular-nums"
              >
                <option value={180}>180 mins (3 hours / day minimum)</option>
                <option value={240}>240 mins (4 hours / day)</option>
                <option value={300}>300 mins (5 hours / day)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="setup-t1"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Daily Reminder Time (Mon–Sat · WAT)
              </label>
              <input
                id="setup-t1"
                type="time"
                value={timeSlot1}
                onChange={(e) => setTimeSlot1(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-mono"
              />
            </div>

            <div>
              <label
                htmlFor="setup-t2"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
              >
                Evening Study Slot (WAT)
              </label>
              <input
                id="setup-t2"
                type="time"
                value={timeSlot2}
                onChange={(e) => setTimeSlot2(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-mono"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Your 4-subject combination locks after saving for mock exam grouping.</span>
            </div>

            <button
              type="submit"
              disabled={saving}
              className={`min-h-[48px] px-6 py-2.5 rounded-xl text-white text-sm font-semibold whitespace-nowrap shrink-0 ${
                selectedIds.length === 4
                  ? 'bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500'
                  : 'bg-slate-500 hover:bg-slate-600'
              } disabled:opacity-50`}
            >
              {saving ? 'Saving Setup...' : 'Confirm Subjects & Enter Dashboard'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
