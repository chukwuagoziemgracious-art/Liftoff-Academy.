import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  KeyRound,
  Lock,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api';
import type {
  AdminAnalyticsCohortSummary,
  AdminPerformanceSegment,
  AdminStudentPerformanceReport,
  Subject,
} from '../types/app';

interface AdminAnalyticsSectionProps {
  catalogSubjects: Subject[];
  initialReport?: AdminAnalyticsCohortSummary | null;
  onReportUpdated?: (report: AdminAnalyticsCohortSummary) => void;
  onRefreshParentStudents?: () => Promise<void> | void;
  onIssueRecovery: (studentId: string) => Promise<void>;
  issuedRecovery: { studentName: string; recoveryCode: string; emailedTo?: string | null } | null;
  onSaveStudentSubjects: (studentId: string, subjectIds: string[]) => Promise<boolean>;
}

type SegmentFilter =
  | 'all'
  | AdminPerformanceSegment
  | 'subject_requests';

type SortOption =
  | 'attention_first'
  | 'performance_desc'
  | 'study_time_desc'
  | 'inactivity_desc'
  | 'test_score_desc'
  | 'name_asc';

const SEGMENT_META: Record<
  AdminPerformanceSegment,
  { label: string; textClass: string; borderClass: string; bgClass: string }
> = {
  high_performing: {
    label: 'High Performing',
    textClass: 'text-emerald-800 dark:text-emerald-300',
    borderClass: 'border-emerald-200 dark:border-emerald-800',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/40',
  },
  on_track: {
    label: 'On Track',
    textClass: 'text-sky-800 dark:text-sky-300',
    borderClass: 'border-sky-200 dark:border-sky-800',
    bgClass: 'bg-sky-50 dark:bg-sky-950/40',
  },
  falling_behind: {
    label: 'Falling Behind',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-200 dark:border-amber-800',
    bgClass: 'bg-amber-50 dark:bg-amber-950/40',
  },
  struggling: {
    label: 'Struggling',
    textClass: 'text-rose-800 dark:text-rose-300',
    borderClass: 'border-rose-200 dark:border-rose-800',
    bgClass: 'bg-rose-50 dark:bg-rose-950/40',
  },
  inactive: {
    label: 'Inactive',
    textClass: 'text-slate-700 dark:text-slate-300',
    borderClass: 'border-slate-300 dark:border-slate-700',
    bgClass: 'bg-slate-100 dark:bg-slate-800/70',
  },
};

const SEGMENT_PRIORITY: Record<AdminPerformanceSegment, number> = {
  struggling: 0,
  falling_behind: 1,
  inactive: 2,
  on_track: 3,
  high_performing: 4,
};

function formatDateTimeShort(iso: string | null): string {
  if (!iso) return 'Never';
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return 'Never';
  const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60_000));
  if (diffMin < 2) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(ms).toLocaleDateString();
}

export function AdminAnalyticsSection({
  catalogSubjects,
  initialReport = null,
  onReportUpdated,
  onRefreshParentStudents,
  onIssueRecovery,
  issuedRecovery,
  onSaveStudentSubjects,
}: AdminAnalyticsSectionProps) {
  const [report, setReport] = useState<AdminAnalyticsCohortSummary | null>(initialReport);
  const [loading, setLoading] = useState(!initialReport);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('attention_first');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [editingSubjectsStudentId, setEditingSubjectsStudentId] = useState<string | null>(null);
  const [editSubjectIds, setEditSubjectIds] = useState<string[]>([]);
  const [savingSubjects, setSavingSubjects] = useState(false);

  // Direct targeted student notification state inside Individual Report
  const [nudgeTitle, setNudgeTitle] = useState('');
  const [nudgeBody, setNudgeBody] = useState('');
  const [sendingNudge, setSendingNudge] = useState(false);
  const [nudgeFeedback, setNudgeFeedback] = useState<string | null>(null);

  async function loadAnalytics(silent = false) {
    if (silent) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const res = await apiRequest<AdminAnalyticsCohortSummary>('/api/admin/analytics');
      setReport(res);
      onReportUpdated?.(res);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to load real-time student analytics.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    if (initialReport && !report) {
      setReport(initialReport);
      setLoading(false);
    }
  }, [initialReport, report]);

  useEffect(() => {
    void loadAnalytics(Boolean(initialReport));
    // Silent background refresh every 60 seconds while tab is visible
    const interval = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      void loadAnalytics(true);
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const selectedStudent = useMemo(
    () => report?.students.find((s) => s.id === selectedStudentId) ?? null,
    [report, selectedStudentId],
  );

  useEffect(() => {
    if (!selectedStudent) return;
    setNudgeFeedback(null);
    if (selectedStudent.performanceSegment === 'inactive') {
      setNudgeTitle('Let’s resume your 2027 JAMB study plan');
      setNudgeBody(
        selectedStudent.lastActiveAt
          ? `We noticed ${selectedStudent.daysInactive} days without logged study activity. Open one 15-minute CBT drill or start your reading timer today to stay on track.`
          : 'Welcome to LiftOff Academy! Open your first lesson and start a focused study session today so we can track your JAMB readiness.',
      );
    } else if (
      selectedStudent.performanceSegment === 'struggling' ||
      selectedStudent.performanceSegment === 'falling_behind'
    ) {
      const weak = selectedStudent.weakTopics[0];
      setNudgeTitle('Personalised Study Focus Check-In');
      setNudgeBody(
        weak
          ? `Your recent drills show "${weak.topicTitle}" (${weak.subjectName}) at ${weak.accuracy}%. Review the lesson examples, ask the AI Tutor for step-by-step help, and retake a short drill today.`
          : 'Try completing one CBT practice drill and logging today’s study timer blocks to build steady momentum toward your JAMB target.',
      );
    } else {
      setNudgeTitle('Strong momentum — keep pushing toward 300+');
      setNudgeBody(
        'Great consistency in your recent study sessions. Keep attending the 8:00 PM tutorial and challenge yourself with the weekly Saturday Mock Exam.',
      );
    }
  }, [selectedStudentId]);

  const filteredStudents = useMemo(() => {
    if (!report) return [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = report.students.filter((st) => {
      if (segmentFilter === 'subject_requests') {
        if (!st.pendingSubjectChangeRequest) return false;
      } else if (segmentFilter !== 'all') {
        if (st.performanceSegment !== segmentFilter) return false;
      }

      if (!q) return true;
      return (
        st.fullName.toLowerCase().includes(q) ||
        st.email.toLowerCase().includes(q) ||
        st.phone.toLowerCase().includes(q) ||
        st.selectedSubjectNames.some((n) => n.toLowerCase().includes(q))
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'attention_first') {
        const pDiff = SEGMENT_PRIORITY[a.performanceSegment] - SEGMENT_PRIORITY[b.performanceSegment];
        if (pDiff !== 0) return pDiff;
        return b.daysInactive - a.daysInactive || a.performanceScore - b.performanceScore;
      }
      if (sortBy === 'performance_desc') {
        return b.performanceScore - a.performanceScore || (b.averageQuizScore ?? -1) - (a.averageQuizScore ?? -1);
      }
      if (sortBy === 'study_time_desc') {
        return b.totalReadingHours - a.totalReadingHours || b.consistencyPercentage - a.consistencyPercentage;
      }
      if (sortBy === 'inactivity_desc') {
        return b.daysInactive - a.daysInactive || a.fullName.localeCompare(b.fullName);
      }
      if (sortBy === 'test_score_desc') {
        return (b.averageQuizScore ?? -1) - (a.averageQuizScore ?? -1);
      }
      return a.fullName.localeCompare(b.fullName);
    });
  }, [report, segmentFilter, sortBy, searchQuery]);

  const highPerformers = useMemo(
    () =>
      (report?.students ?? [])
        .filter((s) => s.performanceSegment === 'high_performing')
        .sort((a, b) => b.performanceScore - a.performanceScore),
    [report],
  );

  const attentionStudents = useMemo(
    () =>
      (report?.students ?? [])
        .filter(
          (s) =>
            s.performanceSegment === 'struggling' ||
            s.performanceSegment === 'falling_behind' ||
            s.performanceSegment === 'inactive',
        )
        .sort(
          (a, b) =>
            SEGMENT_PRIORITY[a.performanceSegment] - SEGMENT_PRIORITY[b.performanceSegment] ||
            b.daysInactive - a.daysInactive,
        ),
    [report],
  );

  async function handleSendNudge(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudent) return;
    setSendingNudge(true);
    setNudgeFeedback(null);
    setError(null);
    try {
      await apiRequest(`/api/admin/students/${selectedStudent.id}/notify`, {
        method: 'POST',
        body: { title: nudgeTitle, body: nudgeBody },
      });
      setNudgeFeedback(`Notification sent to ${selectedStudent.fullName}.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Unable to send notification.');
    } finally {
      setSendingNudge(false);
    }
  }

  async function handleConfirmSubjects(studentId: string) {
    setSavingSubjects(true);
    const ok = await onSaveStudentSubjects(studentId, editSubjectIds);
    setSavingSubjects(false);
    if (ok) {
      setEditingSubjectsStudentId(null);
      await loadAnalytics(true);
      await onRefreshParentStudents?.();
    }
  }

  if (loading && !report) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-sm text-slate-500 dark:text-slate-400 animate-pulse">
        Computing real-time student analytics from recorded activity, test scores, and study sessions...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-2xl p-6 text-sm text-red-700 dark:text-red-300">
        {error || 'Unable to load analytics.'}
      </div>
    );
  }

  const filterTabs: Array<{ id: SegmentFilter; label: string; count: number }> = [
    { id: 'all', label: 'All Students', count: report.totalStudents },
    { id: 'high_performing', label: 'High Performing', count: report.highPerformingCount },
    { id: 'on_track', label: 'On Track', count: report.onTrackCount },
    { id: 'struggling', label: 'Struggling', count: report.strugglingCount },
    { id: 'falling_behind', label: 'Falling Behind', count: report.fallingBehindCount },
    { id: 'inactive', label: 'Inactive', count: report.inactiveCount },
    { id: 'subject_requests', label: 'Subject Requests', count: report.pendingSubjectRequestsCount },
  ];

  return (
    <div className="space-y-6">
      {/* Real-Time Control Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Activity className="w-4 h-4" />
            <span>Live Real-Time Cohort Telemetry · Updated {formatDateTimeShort(report.generatedAt)}</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            Student Performance, Attendance & Mastery Analytics
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            All metrics compute strictly from real study timers, lessons, syllabus progress, CBT
            drills, 8PM class participation, assignments, and Saturday mocks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            void loadAnalytics(true);
            void onRefreshParentStudents?.();
          }}
          disabled={refreshing}
          className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Syncing...' : 'Refresh Live Data'}</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      {issuedRecovery && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-sm space-y-1">
          <div className="font-semibold text-amber-900 dark:text-amber-200">
            One-time recovery code for {issuedRecovery.studentName}:
          </div>
          <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {issuedRecovery.recoveryCode}
          </div>
          <div className="text-xs text-amber-800 dark:text-amber-300">
            {issuedRecovery.emailedTo
              ? `Sent directly to ${issuedRecovery.emailedTo} (valid for 2 hours). You can also copy this backup code if needed.`
              : 'Share this 6-digit code with the student (valid for 2 hours).'}
          </div>
        </div>
      )}

      {/* Cohort KPI Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 tabular-nums">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Students</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">{report.totalStudents}</div>
          <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
            {report.activeTodayCount} active today
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">High Performing</div>
          <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {report.highPerformingCount}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {report.onTrackCount} on track
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Need Support</div>
          <div className="font-display text-2xl font-bold text-rose-700 dark:text-rose-400">
            {report.strugglingCount + report.fallingBehindCount}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {report.strugglingCount} struggling · {report.fallingBehindCount} behind
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Inactive (5d+ / New)</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {report.inactiveCount}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Require outreach</div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Avg Study Time</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {report.avgStudyHours}h
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">{report.avgConsistencyPct}% avg consistency</div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Avg Assessment</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {report.avgTestScorePct !== null ? `${report.avgTestScorePct}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {report.avgMockScoreOver400 !== null
              ? `Mock ${report.avgMockScoreOver400}/400`
              : `${report.totalQuizAttempts} CBT attempts`}
          </div>
        </div>
      </div>

      {/* High-Performing vs Struggling/Falling Behind Spotlights + Cohort Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                High-Performing Students
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {highPerformers.length}
            </span>
          </div>

          {highPerformers.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No students have met the high-performing threshold yet (&gt;=75% test mastery and
              consistent study habit).
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {highPerformers.slice(0, 5).map((st) => (
                <div key={st.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{st.fullName}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      CBT {st.averageQuizScore !== null ? `${st.averageQuizScore}%` : '—'} ·{' '}
                      {st.totalReadingHours}h · {st.streakDays}d streak
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedStudentId(st.id)}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    Report →
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Struggling or Falling Behind
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400 tabular-nums">
              {attentionStudents.length}
            </span>
          </div>

          {attentionStudents.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No students are currently flagged as struggling, falling behind, or inactive.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {attentionStudents.slice(0, 5).map((st) => {
                const meta = SEGMENT_META[st.performanceSegment];
                return (
                  <div key={st.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {st.fullName}
                        </span>
                        <span className={`text-[11px] font-semibold ${meta.textClass} shrink-0`}>
                          · {meta.label}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {st.segmentReasons[0] ?? 'Needs check-in'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedStudentId(st.id)}
                      className="text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Inspect →
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Cohort Actionable Insights
            </h3>
          </div>

          <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {report.cohortInsights.map((insight, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">•</span>
                <span>{insight}</span>
              </li>
            ))}
          </ul>

          {report.cohortWeakTopics.length > 0 && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Cohort Weak Topics
              </div>
              {report.cohortWeakTopics.slice(0, 3).map((wt) => (
                <div
                  key={wt.topicId}
                  className="flex items-center justify-between gap-2 text-xs tabular-nums"
                >
                  <span className="text-slate-700 dark:text-slate-300 truncate">
                    {wt.subjectName}: {wt.topicTitle}
                  </span>
                  <span className="font-mono font-bold text-rose-700 dark:text-rose-400 shrink-0">
                    {wt.avgAccuracy}% ({wt.studentCount})
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Filter & Search Bar + Real-Time Student Analytics Monitor */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {filterTabs.map((ft) => {
              const active = segmentFilter === ft.id;
              return (
                <button
                  key={ft.id}
                  type="button"
                  onClick={() => setSegmentFilter(ft.id)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {ft.label} <span className="font-mono tabular-nums">({ft.count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student or subject..."
                className="w-full sm:w-56 min-h-[40px] pl-9 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <select
              aria-label="Sort students"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <option value="attention_first">Sort: Attention First</option>
              <option value="performance_desc">Sort: Highest Performance</option>
              <option value="study_time_desc">Sort: Most Study Hours</option>
              <option value="inactivity_desc">Sort: Most Inactive</option>
              <option value="test_score_desc">Sort: Highest Test Score</option>
              <option value="name_asc">Sort: Name (A–Z)</option>
            </select>
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {report.totalStudents === 0
              ? 'No students have registered yet.'
              : 'No students match the selected filter or search query.'}
          </div>
        ) : (
          <>
            {/* Desktop Data Table */}
            <div className="hidden lg:block overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4 font-semibold">Student & Subjects</th>
                    <th className="py-3 px-3 font-semibold">Status & Inactivity</th>
                    <th className="py-3 px-3 font-semibold">Attendance</th>
                    <th className="py-3 px-3 font-semibold">Study Time</th>
                    <th className="py-3 px-3 font-semibold">Progress & Mastery</th>
                    <th className="py-3 px-3 font-semibold">Test Scores</th>
                    <th className="py-3 px-3 font-semibold">Strengths / Weaknesses</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                  {filteredStudents.map((st) => {
                    const segMeta = SEGMENT_META[st.performanceSegment];
                    return (
                      <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 align-top">
                        <td className="py-3.5 px-4 max-w-[230px]">
                          <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                            {st.fullName}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {st.email} · {st.phone}
                          </div>
                          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-1 truncate">
                            {st.selectedSubjectNames.length > 0
                              ? st.selectedSubjectNames.join(' · ')
                              : 'Subjects pending'}
                          </div>
                          {st.pendingSubjectChangeRequest && (
                            <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 mt-0.5">
                              Subject change requested
                            </div>
                          )}
                          {st.accessExpired ? (
                            <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-400 mt-0.5">
                              Access expired ({st.accessExpiresAt ? new Date(st.accessExpiresAt).toLocaleDateString() : 'Renewal needed'})
                            </div>
                          ) : st.accessExpiresAt ? (
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              Access until {new Date(st.accessExpiresAt).toLocaleDateString()}
                            </div>
                          ) : null}
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className={`font-semibold ${segMeta.textClass}`}>
                            {segMeta.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            Last active: {formatDateTimeShort(st.lastActiveAt)}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {st.isActiveToday
                              ? 'Active today'
                              : st.lastActiveAt
                                ? `${st.daysInactive}d inactive`
                                : 'No activity yet'}
                          </div>
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            {st.activeStudyDays} study day{st.activeStudyDays === 1 ? '' : 's'}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            8PM Class: {st.tutorialsParticipated} · Tasks: {st.assignmentsSubmitted}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Mocks: {st.mocksAttended}
                          </div>
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            {st.totalReadingHours}h total
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {st.todayReadingMinutes}m today · {st.streakDays}d streak
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {st.consistencyPercentage}% consistency
                          </div>
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            Lessons {st.lessonCompletionPct}% · Syl {st.syllabusCompletionPct}%
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {st.completedLessons}/{st.totalRegisteredLessons} notes ·{' '}
                            {st.completedTopics}/{st.totalRegisteredTopics} topics
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                            Mastery:{' '}
                            {st.overallTopicMasteryPct !== null
                              ? `${st.overallTopicMasteryPct}%`
                              : 'Not tested'}
                          </div>
                        </td>

                        <td className="py-3.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            CBT: {st.averageQuizScore !== null ? `${st.averageQuizScore}%` : '—'}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {st.quizzesTaken} drill{st.quizzesTaken === 1 ? '' : 's'}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Mock:{' '}
                            {st.latestMockScoreOver400 !== null
                              ? `${st.latestMockScoreOver400}/400`
                              : '—'}
                          </div>
                        </td>

                        <td className="py-3.5 px-3 max-w-[220px]">
                          <div className="text-[11px] text-emerald-800 dark:text-emerald-300 truncate">
                            +{' '}
                            {st.strengthsSummary[0] ??
                              (st.strongTopics[0]
                                ? `${st.strongTopics[0].topicTitle} (${st.strongTopics[0].accuracy}%)`
                                : 'Building baseline')}
                          </div>
                          <div className="text-[11px] text-rose-800 dark:text-rose-300 truncate mt-0.5">
                            −{' '}
                            {st.weaknessesSummary[0] ??
                              (st.weakTopics[0]
                                ? `${st.weakTopics[0].topicTitle} (${st.weakTopics[0].accuracy}%)`
                                : 'No flags recorded')}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedStudentId(st.id)}
                              className="min-h-[34px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold"
                            >
                              Report
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (editingSubjectsStudentId === st.id) {
                                  setEditingSubjectsStudentId(null);
                                } else {
                                  setEditingSubjectsStudentId(st.id);
                                  setEditSubjectIds(
                                    st.pendingSubjectChangeRequest ?? st.selectedSubjectIds,
                                  );
                                }
                              }}
                              className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                            >
                              Subjects
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Structured Cards */}
            <div className="lg:hidden space-y-3">
              {filteredStudents.map((st) => {
                const segMeta = SEGMENT_META[st.performanceSegment];
                return (
                  <div
                    key={st.id}
                    className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl p-4 space-y-3 tabular-nums"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                          {st.fullName}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {st.email} · {st.phone}
                        </div>
                      </div>
                      <span className={`text-xs font-semibold ${segMeta.textClass} shrink-0`}>
                        {segMeta.label}
                      </span>
                    </div>

                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                      {st.selectedSubjectNames.length > 0
                        ? st.selectedSubjectNames.join(' · ')
                        : 'Subjects not registered'}
                    </div>
                    {st.accessExpired ? (
                      <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                        Access expired ({st.accessExpiresAt ? new Date(st.accessExpiresAt).toLocaleDateString() : 'Renewal needed'})
                      </div>
                    ) : st.accessExpiresAt ? (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Access valid until {new Date(st.accessExpiresAt).toLocaleDateString()}
                      </div>
                    ) : null}

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Study Time</div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {st.totalReadingHours}h ({st.consistencyPercentage}%)
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">CBT / Mock</div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {st.averageQuizScore !== null ? `${st.averageQuizScore}%` : '—'} ·{' '}
                          {st.latestMockScoreOver400 !== null
                            ? `${st.latestMockScoreOver400}/400`
                            : '—'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Progress</div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {st.lessonCompletionPct}% notes · {st.syllabusCompletionPct}% syl
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Last Active</div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {formatDateTimeShort(st.lastActiveAt)}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-400">{st.segmentReasons[0]}</div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedStudentId(st.id)}
                        className="min-h-[40px] px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-semibold"
                      >
                        Performance Report
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSubjectsStudentId(st.id);
                          setEditSubjectIds(
                            st.pendingSubjectChangeRequest ?? st.selectedSubjectIds,
                          );
                        }}
                        className="min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        Correct Subjects
                      </button>
                      <button
                        type="button"
                        onClick={() => onIssueRecovery(st.id)}
                        className="min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        Reset Code
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Inline Subject Correction Modal */}
      {editingSubjectsStudentId && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            {(() => {
              const target = report.students.find((s) => s.id === editingSubjectsStudentId);
              if (!target) return null;
              return (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        Update UTME Subjects · {target.fullName}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Use of English is compulsory. Select 3 additional subjects (
                        {editSubjectIds.length}/4).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingSubjectsStudentId(null)}
                      aria-label="Close subject editor"
                      className="min-h-[38px] min-w-[38px] rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {target.pendingSubjectChangeRequest && (
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-900 dark:text-amber-200">
                      Student requested:{' '}
                      {target.pendingSubjectChangeRequest
                        .map((id) => catalogSubjects.find((s) => s.id === id)?.name ?? id)
                        .join(' · ')}
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {catalogSubjects
                      .filter((s) => s.isEligibleUtme !== false)
                      .map((s) => {
                        const isCompulsory = s.id === 'subj-english' || s.isCoreCompulsory;
                        const picked = isCompulsory || editSubjectIds.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              if (isCompulsory) return;
                              setEditSubjectIds((prev) => {
                                const withEnglish = prev.includes('subj-english')
                                  ? prev
                                  : ['subj-english', ...prev.slice(0, 3)];
                                return withEnglish.includes(s.id)
                                  ? withEnglish.filter((id) => id !== s.id)
                                  : withEnglish.length < 4
                                    ? [...withEnglish, s.id]
                                    : withEnglish;
                              });
                            }}
                            className={`min-h-[40px] px-2.5 py-1.5 rounded-lg border text-left text-xs flex items-center justify-between gap-1 ${
                              picked
                                ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 font-semibold text-emerald-950 dark:text-emerald-200'
                                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="truncate">{s.name}</span>
                            {isCompulsory && <Lock className="w-3 h-3 text-emerald-700 dark:text-emerald-400 shrink-0" />}
                          </button>
                        );
                      })}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingSubjectsStudentId(null)}
                      className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={savingSubjects || editSubjectIds.length !== 4}
                      onClick={() => handleConfirmSubjects(target.id)}
                      className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
                    >
                      {savingSubjects ? 'Saving...' : 'Save Corrected 4 Subjects'}
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Individual Student Performance Report Drawer / Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 dark:bg-slate-950/75 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Performance Report for ${selectedStudent.fullName}`}
        >
          <div
            className="fixed inset-0"
            onClick={() => setSelectedStudentId(null)}
          />
          <div className="relative z-10 w-full max-w-3xl bg-white dark:bg-slate-900 h-full overflow-y-auto shadow-2xl flex flex-col">
            {/* Report Header */}
            <div className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 sm:px-6 py-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-bold uppercase tracking-wide ${
                      SEGMENT_META[selectedStudent.performanceSegment].textClass
                    }`}
                  >
                    {SEGMENT_META[selectedStudent.performanceSegment].label}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500">·</span>
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    Performance Index: {selectedStudent.performanceScore}/100
                  </span>
                  <span className="text-slate-400 dark:text-slate-500">·</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    Last Active: {formatDateTimeShort(selectedStudent.lastActiveAt)}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                  {selectedStudent.fullName}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {selectedStudent.email} · {selectedStudent.phone} ·{' '}
                  {selectedStudent.selectedSubjectNames.join(' · ') || 'No 4 subjects set'}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStudentId(null)}
                aria-label="Close report"
                className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Quick Actions Bar */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingSubjectsStudentId(selectedStudent.id);
                    setEditSubjectIds(
                      selectedStudent.pendingSubjectChangeRequest ??
                        selectedStudent.selectedSubjectIds,
                    );
                  }}
                  className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  Edit 4 UTME Subjects
                </button>
                <button
                  type="button"
                  onClick={() => onIssueRecovery(selectedStudent.id)}
                  className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>
                    {selectedStudent.hasPendingRecovery
                      ? 'Issue Requested Reset Code'
                      : 'Generate Password Reset Code'}
                  </span>
                </button>
              </div>

              {/* Segment Diagnosis & Actionable Insights */}
              <section
                className={`rounded-2xl border p-4 space-y-3 ${
                  SEGMENT_META[selectedStudent.performanceSegment].borderClass
                } ${SEGMENT_META[selectedStudent.performanceSegment].bgClass}`}
              >
                <div className="text-xs font-bold uppercase tracking-wide text-slate-800 dark:text-slate-200">
                  Status Rationale & Actionable Tutor Insights
                </div>
                <div className="space-y-1 text-xs text-slate-800 dark:text-slate-200">
                  {selectedStudent.segmentReasons.map((r, i) => (
                    <div key={i}>• {r}</div>
                  ))}
                </div>
                <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Recommended Actions:</div>
                  {selectedStudent.actionableInsights.map((ins, i) => (
                    <div key={i} className="text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2">
                      <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>{ins}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Key Metrics Grid: Study Time, Attendance, Progress, Scores */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Study Time</div>
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedStudent.totalReadingHours}h
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedStudent.todayReadingMinutes}m today · {selectedStudent.weeklyReadingHours}h wk
                  </div>
                </div>

                <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Consistency & Streak</div>
                  <div className="font-display text-lg font-bold text-emerald-700 dark:text-emerald-400">
                    {selectedStudent.consistencyPercentage}%
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedStudent.streakDays}d streak · {selectedStudent.missedDays} missed
                  </div>
                </div>

                <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Lessons & Syllabus</div>
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedStudent.lessonCompletionPct}% / {selectedStudent.syllabusCompletionPct}%
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedStudent.completedLessons}/{selectedStudent.totalRegisteredLessons} notes ·{' '}
                    {selectedStudent.completedTopics}/{selectedStudent.totalRegisteredTopics} topics
                  </div>
                </div>

                <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-3.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">CBT & Mock Scores</div>
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedStudent.averageQuizScore !== null
                      ? `${selectedStudent.averageQuizScore}%`
                      : '—'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Mock:{' '}
                    {selectedStudent.bestMockScoreOver400 !== null
                      ? `${selectedStudent.bestMockScoreOver400}/400 best`
                      : 'Not taken'}
                  </div>
                </div>
              </div>

              {/* Attendance Breakdown */}
              <section className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3 tabular-nums">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Attendance & Engagement Breakdown</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">Active Study Days</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.activeStudyDays} total ({selectedStudent.weeklyActiveDays}/7d)
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">3h Daily Goal Met</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.daysMeetingGoal} day(s)
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">8PM Class Participation</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.tutorialsParticipated} / {selectedStudent.tutorialsHeldTotal} held
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">Assignments Submitted</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.assignmentsSubmitted} / {selectedStudent.assignmentsTotal} published
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">Saturday Mocks</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.mocksAttended} submitted
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-lg p-2.5">
                    <div className="text-slate-500 dark:text-slate-400">AI Tutor & Community</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {selectedStudent.aiTutorQuestionsCount} AI Qs ·{' '}
                      {selectedStudent.communityMessagesCount} posts
                    </div>
                  </div>
                </div>
              </section>

              {/* Topic Mastery per Registered Subject */}
              <section className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Subject & Topic Mastery</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
                    Readiness Est: {selectedStudent.readinessEstimate.minScore}–
                    {selectedStudent.readinessEstimate.maxScore}/400 (
                    {selectedStudent.readinessEstimate.confidence})
                  </span>
                </div>

                <div className="space-y-2.5 tabular-nums">
                  {selectedStudent.subjectMastery.map((sm) => {
                    const acc = sm.accuracy ?? 0;
                    const sylPct =
                      sm.syllabusTotal > 0
                        ? Math.round((sm.syllabusCompleted / sm.syllabusTotal) * 100)
                        : 0;
                    return (
                      <div key={sm.subjectId} className="space-y-1 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">{sm.subjectName}</span>
                          <span className="text-slate-600 dark:text-slate-400">
                            Accuracy:{' '}
                            <strong className="text-slate-900 dark:text-slate-200">{sm.accuracy !== null ? `${sm.accuracy}%` : 'No drills'}</strong>{' '}
                            ({sm.questionsAttempted} Qs) · Syllabus {sm.syllabusCompleted}/
                            {sm.syllabusTotal} ({sylPct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              acc >= 75
                                ? 'bg-emerald-600'
                                : acc >= 50
                                  ? 'bg-amber-500'
                                  : acc > 0
                                    ? 'bg-rose-500'
                                    : 'bg-slate-300 dark:bg-slate-600'
                            }`}
                            style={{ width: `${Math.max(4, acc)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <section className="border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Observed Strengths</span>
                  </div>
                  {selectedStudent.strengthsSummary.length === 0 ? (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Not enough completed drills or logged hours yet to confirm strengths.
                    </p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-emerald-950 dark:text-emerald-200">
                      {selectedStudent.strengthsSummary.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="border border-rose-200 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/30 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 dark:text-rose-200">
                    <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>Observed Weaknesses & Gaps</span>
                  </div>
                  {selectedStudent.weaknessesSummary.length === 0 ? (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      No critical weaknesses flagged from current data.
                    </p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-rose-950 dark:text-rose-200">
                      {selectedStudent.weaknessesSummary.map((w, i) => (
                        <li key={i}>• {w}</li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>

              {/* Recent Test Scores & Recent Activity Feed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <section className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Recorded Test Scores</span>
                  </div>
                  {selectedStudent.recentTestScores.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">No CBT drills, assignments, or mocks taken yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs tabular-nums">
                      {selectedStudent.recentTestScores.map((t) => (
                        <div key={t.id} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 dark:text-slate-100 truncate">{t.title}</div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500">
                              {formatDateTimeShort(t.completedAt)}
                            </div>
                          </div>
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 shrink-0">
                            {t.scoreLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Recent Activity Timeline</span>
                  </div>
                  {selectedStudent.recentActivities.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">No recorded platform activity yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {selectedStudent.recentActivities.slice(0, 8).map((ev) => (
                        <div key={ev.id} className="py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-medium text-slate-900 dark:text-slate-100 truncate">{ev.title}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{ev.detail}</div>
                          </div>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                            {formatDateTimeShort(ev.timestamp)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* Send Direct Reminder / Feedback Action */}
              <form
                onSubmit={handleSendNudge}
                className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3 bg-slate-50/70 dark:bg-slate-800/50"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <Send className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Send Direct Study Feedback to {selectedStudent.fullName.split(' ')[0]}</span>
                </div>

                {nudgeFeedback && (
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                    {nudgeFeedback}
                  </div>
                )}

                <input
                  type="text"
                  required
                  value={nudgeTitle}
                  onChange={(e) => setNudgeTitle(e.target.value)}
                  placeholder="Notification title"
                  className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <textarea
                  rows={2}
                  required
                  value={nudgeBody}
                  onChange={(e) => setNudgeBody(e.target.value)}
                  placeholder="Write personalised guidance or encouragement..."
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={sendingNudge}
                    className="min-h-[40px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingNudge ? 'Sending...' : 'Send Notification'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
