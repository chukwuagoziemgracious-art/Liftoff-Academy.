import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  createDefaultPrescribedNovel,
  createInitialDatabaseState,
  DEFAULT_MOCK_SCORING_CONFIG,
  getDefaultSundayBiblePassages,
  getInitialChannels,
  getInitialMockQuestions,
  getInitialSyllabusTopics,
  getRecognisedJambSubjects,
  type DatabaseState,
  type StoredAccessCode,
  type StoredAiTutorMessage,
  type StoredAnnouncement,
  type StoredAssignment,
  type StoredBiblePassage,
  type StoredChannel,
  type StoredLesson,
  type StoredMessage,
  type StoredMockAttempt,
  type StoredMockPaper,
  type StoredMockQuestion,
  type StoredNotification,
  type StoredQuiz,
  type StoredQuizAttempt,
  type StoredQuizQuestion,
  type StoredReadingSession,
  type StoredSettings,
  type StoredSubject,
  type StoredSyllabusTopic,
  type StoredTutorialSession,
  type StoredUser,
  type StoredWeeklyLeaderboard,
} from './seed.ts';
import {
  buildCompleteSyllabusLessons,
  upgradeMockQuestionExplanation,
} from './syllabus-lessons.ts';
import {
  cleanOptionsList,
  cleanPlainQuestionText,
  stripUnrenderedMarkdownStars,
} from './lessons/index.ts';
import {
  createBrainstormingSessionForDate,
  getDefaultRevisionItems,
  getDefaultUtmeAnnouncements,
} from './revision-seed.ts';
import { attachLessonVideoEmbeds } from './lesson-videos.ts';
import type {
  AnnouncementCategory,
  AppReleaseRecord,
  MockQuestionVerificationStatus,
} from '../src/types/app.ts';

export class StoreError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export function addOneMonthIso(fromDate: Date): string {
  const d = new Date(fromDate.getTime());
  const targetMonth = d.getUTCMonth() + 1;
  const originalDay = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(targetMonth);
  const lastDayOfTargetMonth = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0),
  ).getUTCDate();
  d.setUTCDate(Math.min(originalDay, lastDayOfTargetMonth));
  return d.toISOString();
}

const DYNAMIC_STATE_KEYS = [
  'settings',
  'accessCodes',
  'users',
  'lessonProgress',
  'syllabusProgress',
  'readingSessions',
  'aiTutorMessages',
  'quizAttempts',
  'messages',
  'tutorialSessions',
  'assignments',
  'mockPapers',
  'mockAttempts',
  'weeklyLeaderboards',
  'notifications',
  'announcements',
  'flashcardProgressByUser',
  'brainstormingSessions',
  'classQuestions',
  'revokedTokens',
  'novelProgressByUser',
  'mistakeNotebookByUser',
  'bookmarkedQuestionsByUser',
  'spacedRepetitionByUser',
  'topicMasteryByUser',
  'processedSyncIds',
  'recentPeerEvents',
  'schedulerRuns',
  'systemErrors',
  'lastBackupAt',
  'appReleases',
] as const;

type DynamicStateSnapshot = Partial<DatabaseState> & { _updatedAt: string };

interface AuthOverrideEntry {
  email?: string;
  passwordHash?: string;
  passwordUpdatedAt?: string | null;
  recoveryCodeHash?: string | null;
  recoveryExpiresAt?: string | null;
  recoveryRequestedAt?: string | null;
  recoveryUpdatedAt?: string | null;
  userSnapshot?: StoredUser;
  updatedAt: string;
}

export function normalizeEmail(raw: string): string {
  return raw.replace(/[\u200B-\u200D\uFEFF]/g, '').trim().toLowerCase();
}

export function syncChannelMemberships(state: {
  users: StoredUser[];
  channels: StoredChannel[];
}): void {
  const allUserIds = state.users.map((u) => u.id);
  const adminIds = state.users.filter((u) => u.role === 'admin').map((u) => u.id);

  for (const channel of state.channels) {
    if (channel.isGeneral || channel.id === 'chan-general') {
      channel.memberIds = Array.from(new Set(allUserIds));
    } else if (channel.subjectId) {
      const subjectStudentIds = state.users
        .filter(
          (u) =>
            u.role === 'student' &&
            Array.isArray(u.selectedSubjectIds) &&
            u.selectedSubjectIds.includes(channel.subjectId!),
        )
        .map((u) => u.id);
      channel.memberIds = Array.from(new Set([...adminIds, ...subjectStudentIds]));
    }
  }
}

export class LiftOffStore {
  private supabase: SupabaseClient | null = null;
  private filePath: string;
  private runtimeFilePath: string;
  private backupFilePath: string;
  private releasesDir: string;
  private state: DatabaseState | null = null;
  private loadPromise: Promise<DatabaseState> | null = null;
  private writeQueue: Promise<void> = Promise.resolve();
  private authOverrideQueue: Promise<void> = Promise.resolve();
  private isPersisting = false;
  private hasPendingRuntimePersist = false;
  private hasPendingFullPersist = false;
  private lastFullPersistAtMs = 0;
  private lastKnownRuntimeUpdatedAt: string | null = null;
  private lastRemoteRuntimeCheckAtMs = 0;
  private retryPersistTimer: NodeJS.Timeout | null = null;
  private fullPersistTimer: NodeJS.Timeout | null = null;
  private persistDebounceTimer: NodeJS.Timeout | null = null;
  private pendingFlushes: Array<{
    resolve: () => void;
    reject: (err: unknown) => void;
    strict: boolean;
  }> = [];
  private stateVersion = 1;
  private contentVersion = 1;
  private revokedTokenSet = new Set<string>();
  private userByIdMap = new Map<string, StoredUser>();
  private userByEmailMap = new Map<string, StoredUser>();
  private usersByEmailMap = new Map<string, StoredUser[]>();
  private usersRefForIndex: StoredUser[] | null = null;
  private usersLenForIndex = -1;
  private revokedRefForIndex: string[] | null = null;
  private revokedLenForIndex = -1;

  constructor() {
    const dataDir = path.resolve(process.cwd(), process.env.DATA_DIR || 'data');
    this.filePath = path.join(dataDir, 'liftoff-db.json');
    this.runtimeFilePath = path.join(dataDir, 'liftoff-runtime.json');
    this.backupFilePath = path.join(dataDir, 'liftoff-db.backup.json');
    this.releasesDir = path.join(dataDir, 'releases');

    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    if (supabaseUrl && supabaseServiceKey) {
      this.supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
    if (process.env.LIFTOFF_RUNTIME === 'cloudflare' && !this.supabase) {
      throw new Error(
        'Cloudflare runtime requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Local-file storage is disabled.',
      );
    }
  }

  isSupabaseMode(): boolean {
    return this.supabase !== null;
  }

  getStateVersion(): number {
    return this.stateVersion;
  }

  getContentVersion(): number {
    return this.contentVersion;
  }

  private rebuildIndexes(state: DatabaseState): void {
    this.userByIdMap.clear();
    this.userByEmailMap.clear();
    this.usersByEmailMap.clear();
    for (const u of state.users) {
      this.userByIdMap.set(u.id, u);
      const email = u.email ? normalizeEmail(u.email) : '';
      if (email) {
        const list = this.usersByEmailMap.get(email);
        if (list) {
          list.push(u);
        } else {
          this.usersByEmailMap.set(email, [u]);
        }
        // Keep first match consistently with Array.prototype.find (avoid warm vs cold divergence)
        if (!this.userByEmailMap.has(email)) {
          this.userByEmailMap.set(email, u);
        }
      }
    }
    this.usersRefForIndex = state.users;
    this.usersLenForIndex = state.users.length;

    this.revokedTokenSet.clear();
    for (const jti of state.revokedTokens) {
      this.revokedTokenSet.add(jti);
    }
    this.revokedRefForIndex = state.revokedTokens;
    this.revokedLenForIndex = state.revokedTokens.length;
  }

  private ensureIndexesFresh(state: DatabaseState): void {
    if (
      this.usersRefForIndex !== state.users ||
      this.usersLenForIndex !== state.users.length ||
      this.revokedRefForIndex !== state.revokedTokens ||
      this.revokedLenForIndex !== state.revokedTokens.length
    ) {
      this.rebuildIndexes(state);
    }
  }

  private isCompressedStatePayload(payload: unknown): boolean {
    return Boolean(
      payload &&
      typeof payload === 'object' &&
      !Array.isArray(payload) &&
      (payload as Record<string, unknown>)._format === 'gzip-base64-v1' &&
      typeof (payload as Record<string, unknown>).data === 'string',
    );
  }

  private decodeStatePayload(payload: unknown): Partial<DatabaseState> {
    if (this.isCompressedStatePayload(payload)) {
      try {
        const encoded = (payload as { data: string }).data;
        const decoded = gunzipSync(Buffer.from(encoded, 'base64')).toString('utf8');
        const parsed = JSON.parse(decoded);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Decoded state is not an object.');
        }
        return parsed as Partial<DatabaseState>;
      } catch {
        throw new StoreError(
          'Academy database snapshot could not be decoded. Existing records were left untouched.',
          503,
        );
      }
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new StoreError(
        'Academy database snapshot is missing or invalid. Refusing to initialize over existing records.',
        503,
      );
    }
    return payload as Partial<DatabaseState>;
  }

  private encodeStatePayload(state: DatabaseState): {
    _format: 'gzip-base64-v1';
    data: string;
  } {
    const serialized = JSON.stringify(state);
    const compressed = gzipSync(Buffer.from(serialized, 'utf8'), { level: 9 }).toString('base64');
    return { _format: 'gzip-base64-v1', data: compressed };
  }

  // Cloudflare Cache API is an optional acceleration layer for the large, mostly-static
  // academy snapshot. Supabase remains the source of truth; cache failures always fall
  // back to a direct Supabase read and can never block a student request.
  private getEdgeCache(): Cache | null {
    const cacheApi = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
    return cacheApi?.default ?? null;
  }

  private documentCacheKey(documentKey: string): Request {
    return new Request(
      `https://liftoff-academy-api.liftoffacademysupport.workers.dev/__liftoff_edge_cache/${encodeURIComponent(documentKey)}-v1`,
    );
  }

  private async readCachedDocument(
    documentKey: string,
    expectedUpdatedAt: string,
  ): Promise<unknown | null> {
    const cache = this.getEdgeCache();
    if (!cache) return null;
    try {
      const response = await cache.match(this.documentCacheKey(documentKey));
      if (!response) return null;
      const cached = (await response.json()) as {
        updatedAt?: unknown;
        payload?: unknown;
      };
      if (
        cached.updatedAt !== expectedUpdatedAt ||
        !cached.payload ||
        typeof cached.payload !== 'object'
      ) {
        return null;
      }
      return cached.payload;
    } catch {
      return null;
    }
  }

  private async cacheDocument(
    documentKey: string,
    updatedAt: string,
    payload: unknown,
  ): Promise<void> {
    const cache = this.getEdgeCache();
    if (!cache) return;
    try {
      await cache.put(
        this.documentCacheKey(documentKey),
        new Response(JSON.stringify({ updatedAt, payload }), {
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            // Version metadata is checked against Supabase on every cold load, so a longer
            // edge TTL avoids hourly full-snapshot downloads without serving stale versions.
            'Cache-Control': 'public, max-age=604800',
          },
        }),
      );
    } catch (error) {
      // Keep cache failures visible in Worker logs while preserving the Supabase fallback.
      console.warn('[LiftOff Store] Edge snapshot cache write failed:', error instanceof Error ? error.message : String(error));
    }
  }

  private pickDynamicState(state: DatabaseState): DynamicStateSnapshot {
    const out: Record<string, unknown> = {
      _updatedAt: new Date().toISOString(),
    };
    for (const key of DYNAMIC_STATE_KEYS) {
      out[key] = state[key];
    }
    return out as DynamicStateSnapshot;
  }

  private mergeSingleUserPair(primary: StoredUser, secondary: StoredUser): StoredUser {
    const pPwMs = Date.parse(primary.passwordUpdatedAt || '') || 0;
    const sPwMs = Date.parse(secondary.passwordUpdatedAt || '') || 0;
    const useSecondaryPw = sPwMs > pPwMs && Boolean(secondary.passwordHash);

    const pRecMs = Date.parse(primary.recoveryUpdatedAt || '') || 0;
    const sRecMs = Date.parse(secondary.recoveryUpdatedAt || '') || 0;
    const useSecondaryRec = sRecMs > pRecMs;

    const pActiveMs = Date.parse(primary.lastActiveAt || primary.lastLoginAt || '') || 0;
    const sActiveMs = Date.parse(secondary.lastActiveAt || secondary.lastLoginAt || '') || 0;

    const pSubjects = Array.isArray(primary.selectedSubjectIds) ? primary.selectedSubjectIds : [];
    const sSubjects = Array.isArray(secondary.selectedSubjectIds) ? secondary.selectedSubjectIds : [];
    const keepSecondarySubjects =
      (secondary.subjectsLocked && !primary.subjectsLocked) ||
      (sSubjects.length === 4 && pSubjects.length !== 4);

    return {
      ...primary,
      ...(useSecondaryPw
        ? {
            passwordHash: secondary.passwordHash,
            passwordUpdatedAt: secondary.passwordUpdatedAt ?? null,
          }
        : {}),
      ...(useSecondaryRec
        ? {
            recoveryCodeHash: secondary.recoveryCodeHash,
            recoveryExpiresAt: secondary.recoveryExpiresAt,
            recoveryRequestedAt: secondary.recoveryRequestedAt,
            recoveryUpdatedAt: secondary.recoveryUpdatedAt ?? null,
          }
        : {}),
      ...(sActiveMs > pActiveMs
        ? {
            lastLoginAt: secondary.lastLoginAt ?? primary.lastLoginAt ?? null,
            lastActiveAt: secondary.lastActiveAt ?? primary.lastActiveAt ?? null,
          }
        : {}),
      ...(keepSecondarySubjects
        ? {
            selectedSubjectIds: sSubjects,
            subjectsLocked: secondary.subjectsLocked,
          }
        : {}),
      pendingSubjectChangeRequest:
        primary.pendingSubjectChangeRequest ?? secondary.pendingSubjectChangeRequest ?? null,
      accessCodeId: primary.accessCodeId ?? secondary.accessCodeId ?? null,
      accessActivatedAt: primary.accessActivatedAt ?? secondary.accessActivatedAt ?? null,
      accessExpiresAt: primary.accessExpiresAt ?? secondary.accessExpiresAt ?? null,
    };
  }

  private mergeUsersUnion(primaryUsers: StoredUser[], secondaryUsers: StoredUser[]): StoredUser[] {
    if (!Array.isArray(secondaryUsers) || secondaryUsers.length === 0) {
      return Array.isArray(primaryUsers) ? [...primaryUsers] : [];
    }
    if (!Array.isArray(primaryUsers) || primaryUsers.length === 0) {
      return [...secondaryUsers];
    }

    const byId = new Map<string, number>();
    const result: StoredUser[] = [];
    for (const u of primaryUsers) {
      if (!u || typeof u.id !== 'string') continue;
      byId.set(u.id, result.length);
      result.push(u);
    }
    for (const u of secondaryUsers) {
      if (!u || typeof u.id !== 'string') continue;
      const existingIdx = byId.get(u.id);
      if (existingIdx !== undefined) {
        result[existingIdx] = this.mergeSingleUserPair(result[existingIdx], u);
      } else {
        byId.set(u.id, result.length);
        result.push(u);
      }
    }
    return result;
  }

  private mergeByKeyUnion<T>(primary: T[], secondary: T[], keyFn: (item: T) => string): T[] {
    if (!Array.isArray(secondary) || secondary.length === 0) {
      return Array.isArray(primary) ? [...primary] : [];
    }
    if (!Array.isArray(primary) || primary.length === 0) {
      return [...secondary];
    }
    const seen = new Set<string>();
    const out: T[] = [];
    for (const item of primary) {
      const k = keyFn(item);
      if (k && !seen.has(k)) {
        seen.add(k);
        out.push(item);
      }
    }
    for (const item of secondary) {
      const k = keyFn(item);
      if (k && !seen.has(k)) {
        seen.add(k);
        out.push(item);
      }
    }
    return out;
  }

  private mergeUserMapsUnion<T>(
    primary: Record<string, T> | undefined,
    secondary: Record<string, T> | undefined,
  ): Record<string, T> {
    return {
      ...(secondary && typeof secondary === 'object' ? secondary : {}),
      ...(primary && typeof primary === 'object' ? primary : {}),
    };
  }

  private applyRuntimeOverlay(
    baseRaw: Partial<DatabaseState>,
    runtime: Record<string, unknown> | null | undefined,
    rtIsNewer = true,
  ): Partial<DatabaseState> {
    if (!runtime || typeof runtime !== 'object') return baseRaw;
    const merged: Record<string, unknown> = { ...baseRaw };
    const rt = runtime as Partial<DatabaseState>;

    // Apply scalar/deletable dynamic keys strictly from the newer source
    for (const key of DYNAMIC_STATE_KEYS) {
      if (rtIsNewer && runtime[key] !== undefined) {
        merged[key] = runtime[key];
      }
    }

    // Non-destructive union for accounts so NO registered student can EVER be wiped
    // even if liftoff_state and liftoff_runtime have skewed timestamps.
    const baseUsers = Array.isArray(baseRaw.users) ? baseRaw.users : [];
    const rtUsers = Array.isArray(rt.users) ? rt.users : [];
    merged.users = rtIsNewer
      ? this.mergeUsersUnion(rtUsers, baseUsers)
      : this.mergeUsersUnion(baseUsers, rtUsers);

    // Non-destructive union for access code redemption state
    const baseCodes = Array.isArray(baseRaw.accessCodes) ? baseRaw.accessCodes : [];
    const rtCodes = Array.isArray(rt.accessCodes) ? rt.accessCodes : [];
    if (rtIsNewer && rt.accessCodes !== undefined) {
      merged.accessCodes = rtCodes;
    } else if (!rtIsNewer && rtCodes.length > 0 && baseCodes.length > 0) {
      const rtCodeById = new Map(rtCodes.map((c) => [c.id, c]));
      merged.accessCodes = baseCodes.map((bc) => {
        const rc = rtCodeById.get(bc.id);
        if (!rc) return bc;
        return {
          ...bc,
          usesCount: Math.max(bc.usesCount ?? 0, rc.usesCount ?? 0),
          activatedAt: bc.activatedAt ?? rc.activatedAt ?? null,
          expiresAt: bc.expiresAt ?? rc.expiresAt ?? null,
        };
      });
    }

    // Non-destructive union for append-only student progress collections
    const pickOrder = <T>(b: T[] | undefined, r: T[] | undefined): [T[], T[]] =>
      rtIsNewer ? [Array.isArray(r) ? r : [], Array.isArray(b) ? b : []] : [Array.isArray(b) ? b : [], Array.isArray(r) ? r : []];

    const [lp1, lp2] = pickOrder(baseRaw.lessonProgress, rt.lessonProgress);
    merged.lessonProgress = this.mergeByKeyUnion(lp1, lp2, (p) => `${p.userId}::${p.lessonId}`);

    const [sp1, sp2] = pickOrder(baseRaw.syllabusProgress, rt.syllabusProgress);
    merged.syllabusProgress = this.mergeByKeyUnion(sp1, sp2, (p) => `${p.userId}::${p.topicId}`);

    const [rs1, rs2] = pickOrder(baseRaw.readingSessions, rt.readingSessions);
    merged.readingSessions = this.mergeByKeyUnion(rs1, rs2, (s) => s.id);

    const [qa1, qa2] = pickOrder(baseRaw.quizAttempts, rt.quizAttempts);
    merged.quizAttempts = this.mergeByKeyUnion(qa1, qa2, (a) => a.id);

    const [ma1, ma2] = pickOrder(baseRaw.mockAttempts, rt.mockAttempts);
    merged.mockAttempts = this.mergeByKeyUnion(ma1, ma2, (a) => a.id);

    const [mp1, mp2] = pickOrder(baseRaw.mockPapers, rt.mockPapers);
    merged.mockPapers = this.mergeByKeyUnion(mp1, mp2, (p) => p.id);

    const [ai1, ai2] = pickOrder(baseRaw.aiTutorMessages, rt.aiTutorMessages);
    merged.aiTutorMessages = this.mergeByKeyUnion(ai1, ai2, (m) => m.id);

    const [as1, as2] = pickOrder(baseRaw.assignments, rt.assignments);
    merged.assignments = this.mergeByKeyUnion(as1, as2, (a) => a.id);

    // Union user-keyed study maps
    merged.flashcardProgressByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.flashcardProgressByUser, baseRaw.flashcardProgressByUser)
      : this.mergeUserMapsUnion(baseRaw.flashcardProgressByUser, rt.flashcardProgressByUser);
    merged.novelProgressByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.novelProgressByUser, baseRaw.novelProgressByUser)
      : this.mergeUserMapsUnion(baseRaw.novelProgressByUser, rt.novelProgressByUser);
    merged.mistakeNotebookByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.mistakeNotebookByUser, baseRaw.mistakeNotebookByUser)
      : this.mergeUserMapsUnion(baseRaw.mistakeNotebookByUser, rt.mistakeNotebookByUser);
    merged.bookmarkedQuestionsByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.bookmarkedQuestionsByUser, baseRaw.bookmarkedQuestionsByUser)
      : this.mergeUserMapsUnion(baseRaw.bookmarkedQuestionsByUser, rt.bookmarkedQuestionsByUser);
    merged.spacedRepetitionByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.spacedRepetitionByUser, baseRaw.spacedRepetitionByUser)
      : this.mergeUserMapsUnion(baseRaw.spacedRepetitionByUser, rt.spacedRepetitionByUser);
    merged.topicMasteryByUser = rtIsNewer
      ? this.mergeUserMapsUnion(rt.topicMasteryByUser, baseRaw.topicMasteryByUser)
      : this.mergeUserMapsUnion(baseRaw.topicMasteryByUser, rt.topicMasteryByUser);

    return merged as Partial<DatabaseState>;
  }

  private normalizeState(raw: Partial<DatabaseState>): DatabaseState {
    const defaults = createInitialDatabaseState();

    // Preserve existing users while enriching new fields cleanly
    const users: StoredUser[] = (raw.users ?? []).map((u) => ({
      ...u,
      selectedSubjectIds: Array.isArray(u.selectedSubjectIds) ? u.selectedSubjectIds : [],
      subjectsLocked: Boolean(u.subjectsLocked),
      pendingSubjectChangeRequest: Array.isArray(u.pendingSubjectChangeRequest)
        ? u.pendingSubjectChangeRequest
        : null,
      availableReadingMinutes:
        typeof u.availableReadingMinutes === 'number' && u.availableReadingMinutes >= 180
          ? u.availableReadingMinutes
          : 180,
      preferredReadingTimes:
        Array.isArray(u.preferredReadingTimes) && u.preferredReadingTimes.length > 0
          ? u.preferredReadingTimes
          : ['16:00', '20:30'],
      notificationsEnabled: Boolean(u.notificationsEnabled),
      showOnLeaderboard: u.showOnLeaderboard ?? true,
      communityDisplayMode: u.communityDisplayMode === 'first_name_only' ? 'first_name_only' : 'full_name',
      lastLoginAt: typeof u.lastLoginAt === 'string' ? u.lastLoginAt : null,
      lastActiveAt: typeof u.lastActiveAt === 'string' ? u.lastActiveAt : null,
      accessActivatedAt: u.accessActivatedAt ?? null,
      accessExpiresAt: u.accessExpiresAt ?? null,
    }));

    // Ensure all recognised JAMB subjects exist alongside any custom admin-added subjects
    const existingSubjects = raw.subjects ?? [];
    const existingSubjectIds = new Set(existingSubjects.map((s) => s.id));
    const mergedSubjects: StoredSubject[] = [
      ...existingSubjects.map((s) => ({
        ...s,
        isCoreCompulsory: s.id === 'subj-english' || Boolean(s.isCoreCompulsory),
        isEligibleUtme: s.id === 'subj-further-math' ? false : s.isEligibleUtme ?? true,
      })),
      ...getRecognisedJambSubjects().filter((s) => !existingSubjectIds.has(s.id)),
    ];

    // Ensure all subject community channels exist alongside existing channels/messages
    const existingChannels = raw.channels ?? [];
    const existingChannelIds = new Set(existingChannels.map((c) => c.id));
    const mergedChannels: StoredChannel[] = [
      ...existingChannels.map((c) => {
        if (c.isGeneral || c.id === 'chan-general') {
          return {
            ...c,
            name: c.id === 'chan-general' ? 'General Class' : c.name,
            isGeneral: true,
          };
        }
        return c;
      }),
      ...getInitialChannels().filter((c) => !existingChannelIds.has(c.id)),
    ];
    syncChannelMemberships({ users, channels: mergedChannels });

    // Upgrade legacy starter syllabus topics to official IBASS reference topics while preserving custom UUID topics
    const ibassTopics = getInitialSyllabusTopics();
    const rawTopics = Array.isArray(raw.syllabusTopics)
      ? raw.syllabusTopics.map((topic) => ({
          ...topic,
          // Older saved syllabus records may predate these optional list fields.
          // Keep their content and IDs, but guarantee arrays for every consumer.
          subtopics: Array.isArray(topic.subtopics) ? topic.subtopics : [],
          objectives: Array.isArray(topic.objectives) ? topic.objectives : [],
        }))
      : [];
    const hasIbassOrSourcedTopics = rawTopics.some(
      (t) => t.id.startsWith('syl-ibass-') || Boolean(t.sourceUrl),
    );
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const normalizedSyllabusTopics: StoredSyllabusTopic[] =
      rawTopics.length === 0
        ? ibassTopics
        : hasIbassOrSourcedTopics
          ? rawTopics.map((t) => ({
              ...t,
              examYear: t.examYear || 'IBASS Reference (Edition Unstamped)',
              source: t.source || 'JAMB Official IBASS',
              sourceUrl: t.sourceUrl || 'https://ibass.jamb.gov.ng/',
              verificationStatus:
                t.verificationStatus ?? (t.isOfficialVerified ? 'verified' : 'reference_unverified'),
              isOfficialVerified:
                t.verificationStatus === 'verified' ? true : Boolean(t.isOfficialVerified),
            }))
          : [
              ...ibassTopics,
              ...rawTopics
                .filter((t) => uuidPattern.test(t.id))
                .map((t) => ({
                  ...t,
                  examYear: t.examYear || 'Admin Custom',
                  source: t.source || 'LiftOff Admin',
                  sourceUrl: t.sourceUrl || 'https://ibass.jamb.gov.ng/',
                  verificationStatus:
                    t.verificationStatus ??
                    (t.isOfficialVerified ? 'verified' : 'reference_unverified'),
                  isOfficialVerified:
                    t.verificationStatus === 'verified' ? true : Boolean(t.isOfficialVerified),
                })),
            ];

    // Merge full expanded syllabus-linked practice bank cleanly without duplicating existing questions
    const seedBank = getInitialMockQuestions(normalizedSyllabusTopics);
    const seedById = new Map(seedBank.map((q) => [q.id, q]));
    const seedByKey = new Map(
      seedBank.map((q) => [`${q.subjectId}::${q.questionText.trim().toLowerCase()}`, q]),
    );
    const validTopicIds = new Set(normalizedSyllabusTopics.map((t) => t.id));

    const subjTopicsBySubject = new Map<string, StoredSyllabusTopic[]>();
    for (const t of normalizedSyllabusTopics) {
      let arr = subjTopicsBySubject.get(t.subjectId);
      if (!arr) {
        arr = [];
        subjTopicsBySubject.set(t.subjectId, arr);
      }
      arr.push(t);
    }

    const resolveLegacyTopic = (q: StoredMockQuestion): { id: string | null; title?: string } => {
      if (q.syllabusTopicId && validTopicIds.has(q.syllabusTopicId)) {
        return { id: q.syllabusTopicId, title: q.syllabusTopicTitle };
      }
      const fromSeed =
        seedById.get(q.id) ??
        seedByKey.get(`${q.subjectId}::${q.questionText.trim().toLowerCase()}`);
      if (fromSeed?.syllabusTopicId && validTopicIds.has(fromSeed.syllabusTopicId)) {
        return { id: fromSeed.syllabusTopicId, title: fromSeed.syllabusTopicTitle };
      }
      const subjTopics = subjTopicsBySubject.get(q.subjectId) ?? [];
      const needle = (q.syllabusTopicTitle || q.topic || '').trim().toLowerCase();
      const matched =
        (needle
          ? subjTopics.find(
              (t) =>
                t.title.toLowerCase().includes(needle) || needle.includes(t.title.toLowerCase()),
            )
          : undefined) ?? subjTopics[0];
      return { id: matched?.id ?? null, title: matched?.title ?? q.syllabusTopicTitle ?? q.topic };
    };

    const normalizeQuestionStatus = (
      rawStatus: unknown,
      isApprovedFlag: unknown,
    ): MockQuestionVerificationStatus => {
      if (
        rawStatus === 'draft' ||
        rawStatus === 'generated' ||
        rawStatus === 'awaiting_review' ||
        rawStatus === 'reviewed' ||
        rawStatus === 'approved' ||
        rawStatus === 'rejected'
      ) {
        return rawStatus;
      }
      if (rawStatus === 'pending_review') return 'awaiting_review';
      return isApprovedFlag ? 'approved' : 'awaiting_review';
    };

    const existingQuestions = Array.isArray(raw.mockQuestions) ? raw.mockQuestions : [];
    const existingQuestionIds = new Set(existingQuestions.map((q) => q.id));
    const existingQuestionKeys = new Set(
      existingQuestions.map((q) => `${q.subjectId}::${q.questionText.trim().toLowerCase()}`),
    );
    const mergedMockQuestions: StoredMockQuestion[] = [
      ...existingQuestions.map((q) => {
        const verificationStatus = normalizeQuestionStatus(q.verificationStatus, q.isApproved);
        const sourceLabel = q.sourceLabel ?? 'liftoff_original_practice';
        const resolvedTopic = resolveLegacyTopic(q);
        return upgradeMockQuestionExplanation({
          ...q,
          syllabusTopicId: resolvedTopic.id,
          syllabusTopicTitle: resolvedTopic.title ?? q.syllabusTopicTitle,
          sourceLabel,
          sourceDetail:
            q.sourceDetail ??
            (sourceLabel === 'verified_past_question'
              ? 'Verified JAMB UTME Past Question'
              : sourceLabel === 'admin_authored'
                ? 'Administrator Authored UTME Question'
                : 'Original LiftOff UTME Practice Question (IBASS Syllabus Aligned — Not Official Past Question)'),
          verificationStatus,
          humanReviewed:
            typeof q.humanReviewed === 'boolean'
              ? q.humanReviewed
              : sourceLabel === 'admin_authored' || sourceLabel === 'verified_past_question',
          isApproved: verificationStatus === 'approved',
        });
      }),
      ...seedBank
        .filter(
          (q) =>
            !existingQuestionIds.has(q.id) &&
            !existingQuestionKeys.has(`${q.subjectId}::${q.questionText.trim().toLowerCase()}`),
        )
        .map(upgradeMockQuestionExplanation),
    ];

    const rawSettings = raw.settings ?? ({} as Partial<StoredSettings>);
    const isFirstScheduleUpgrade = rawSettings.jambExamWindowStart === undefined;
    const upgradedSettings: StoredSettings = {
      ...defaults.settings,
      ...rawSettings,
      jambExamDate:
        isFirstScheduleUpgrade && !rawSettings.jambExamDate
          ? defaults.settings.jambExamDate
          : rawSettings.jambExamDate !== undefined
            ? rawSettings.jambExamDate
            : defaults.settings.jambExamDate,
      jambExamWindowStart:
        rawSettings.jambExamWindowStart !== undefined
          ? rawSettings.jambExamWindowStart
          : defaults.settings.jambExamWindowStart,
      jambExamWindowEnd:
        rawSettings.jambExamWindowEnd !== undefined
          ? rawSettings.jambExamWindowEnd
          : defaults.settings.jambExamWindowEnd,
      jambExamLabel: rawSettings.jambExamLabel || defaults.settings.jambExamLabel,
      mockScoringConfig: {
        ...DEFAULT_MOCK_SCORING_CONFIG,
        ...(rawSettings.mockScoringConfig ?? {}),
      },
      aiTutorEnabled: true,
    };

    const existingLessons = Array.isArray(raw.lessons) ? raw.lessons : [];
    const existingLessonIds = new Set(existingLessons.map((l) => l.id));
    const seedLessonMap = new Map(defaults.lessons.map((l) => [l.id, l]));
    const baseMergedLessons: StoredLesson[] = [
      ...existingLessons.map((l) => {
        const seedMatch = seedLessonMap.get(l.id);
        const isCustomAdminLesson = uuidPattern.test(l.id);
        const isAutoTopicLesson = l.id.startsWith('les-topic-');
        const hasOldBoilerplate =
          !l.content ||
          l.content.length < 300 ||
          l.content.includes('1. IBASS Topic Scope') ||
          l.content.includes('# CHAPTER STUDY:') ||
          l.content.includes('MATHEMATICS MASTERCLASS') ||
          l.content.includes('Under this critical subtopic, candidates must understand') ||
          l.content.includes('Identify the governing quantities, exact SI units or financial classifications') ||
          l.content.includes('Focus on the precise definition, distinguishing features, and functional significance of') ||
          l.content.includes('Examine how **') ||
          l.content.includes('Synthesize how **') ||
          l.content.includes('with contrasting categories in the syllabus');
        const shouldUseSeedContent =
          !isCustomAdminLesson &&
          Boolean(seedMatch?.content) &&
          (hasOldBoilerplate ||
            l.content.includes('JAMB prohibits') ||
            l.content.includes('forbids scientific calculators') ||
            l.content.includes('without a calculator'));
        return {
          ...l,
          title: isAutoTopicLesson && seedMatch?.title ? seedMatch.title : l.title,
          summary: !isCustomAdminLesson && seedMatch?.summary ? seedMatch.summary : l.summary,
          content: shouldUseSeedContent && seedMatch?.content ? seedMatch.content : l.content,
          conceptChecks:
            Array.isArray(l.conceptChecks) && l.conceptChecks.length >= 20
              ? l.conceptChecks
              : seedMatch?.conceptChecks ?? l.conceptChecks,
          syllabusTopicId: l.syllabusTopicId ?? seedMatch?.syllabusTopicId ?? null,
          syllabusTopicTitle: l.syllabusTopicTitle ?? seedMatch?.syllabusTopicTitle,
        };
      }),
      ...defaults.lessons.filter((l) => !existingLessonIds.has(l.id)),
    ];
    const subjectNameById = new Map(mergedSubjects.map((s) => [s.id, s.name]));
    const mergedLessons = attachLessonVideoEmbeds(
      buildCompleteSyllabusLessons(
        normalizedSyllabusTopics,
        baseMergedLessons,
        mergedMockQuestions,
        new Date().toISOString(),
        subjectNameById,
      ),
    );

    const existingQuizzes = Array.isArray(raw.quizzes) ? raw.quizzes : [];
    const existingQuizIds = new Set(existingQuizzes.map((q) => q.id));
    const mergedQuizzes: StoredQuiz[] = [
      ...existingQuizzes,
      ...defaults.quizzes.filter((q) => !existingQuizIds.has(q.id)),
    ];

    const existingQuizQuestions = Array.isArray(raw.quizQuestions) ? raw.quizQuestions : [];
    const existingQqIds = new Set(existingQuizQuestions.map((qq) => qq.id));
    const mergedQuizQuestions: StoredQuizQuestion[] = [
      ...existingQuizQuestions,
      ...defaults.quizQuestions.filter((qq) => !existingQqIds.has(qq.id)),
    ].map((qq) => ({
      ...qq,
      questionText: cleanPlainQuestionText(qq.questionText),
      options: cleanOptionsList(qq.options),
      explanation: cleanPlainQuestionText(qq.explanation),
    }));

    const defaultNovel = createDefaultPrescribedNovel();
    const rawNovel = raw.prescribedNovel;
    const rawChapters = Array.isArray(rawNovel?.chapters) ? rawNovel.chapters : [];
    const hasPlaceholderChapters =
      rawChapters.length > 0 &&
      rawChapters.every(
        (ch) =>
          typeof ch?.content !== 'string' ||
          ch.content.trim().length < 500 ||
          /^Full authorized text for Chapter \d+ of Wounds to Wings/i.test(ch.content.trim()),
      );
    const hasExistingFullNovel =
      Boolean(rawNovel?.hasAuthorizedFullText) &&
      rawChapters.length > 0 &&
      !hasPlaceholderChapters;
    const audioByChapterId = new Map(
      rawChapters
        .filter((ch) => typeof ch?.id === 'string' && typeof ch?.audioUrl === 'string' && ch.audioUrl)
        .map((ch) => [ch.id, ch.audioUrl]),
    );
    const prescribedNovel = hasExistingFullNovel
      ? {
          ...defaultNovel,
          ...rawNovel,
          chapters: rawChapters.map((ch) => ({
            ...ch,
            title: cleanPlainQuestionText(ch.title),
            summary: cleanPlainQuestionText(ch.summary),
            content: stripUnrenderedMarkdownStars(ch.content),
          })),
          characters:
            Array.isArray(rawNovel!.characters) && rawNovel!.characters.length > 0
              ? rawNovel!.characters
              : defaultNovel.characters,
          coreThemes:
            Array.isArray(rawNovel!.coreThemes) && rawNovel!.coreThemes.length > 0
              ? rawNovel!.coreThemes
              : defaultNovel.coreThemes,
          settingsList:
            Array.isArray(rawNovel!.settingsList) && rawNovel!.settingsList.length > 0
              ? rawNovel!.settingsList
              : defaultNovel.settingsList,
          vocabulary:
            Array.isArray(rawNovel!.vocabulary) && rawNovel!.vocabulary.length > 0
              ? rawNovel!.vocabulary
              : defaultNovel.vocabulary,
          revisionNotes:
            Array.isArray(rawNovel!.revisionNotes) && rawNovel!.revisionNotes.length > 0
              ? rawNovel!.revisionNotes
              : defaultNovel.revisionNotes,
        }
      : {
          ...defaultNovel,
          chapters: defaultNovel.chapters.map((ch) => {
            const audioUrl = audioByChapterId.get(ch.id);
            return audioUrl ? { ...ch, audioUrl } : ch;
          }),
        };

    return {
      settings: upgradedSettings,
      accessCodes: raw.accessCodes ?? [],
      users,
      subjects: mergedSubjects,
      lessons: mergedLessons,
      lessonProgress: raw.lessonProgress ?? [],
      syllabusTopics: normalizedSyllabusTopics,
      syllabusProgress: raw.syllabusProgress ?? [],
      readingSessions: raw.readingSessions ?? [],
      aiTutorMessages: raw.aiTutorMessages ?? [],
      quizzes: mergedQuizzes,
      quizQuestions: mergedQuizQuestions,
      quizAttempts: raw.quizAttempts ?? [],
      channels: mergedChannels,
      messages: raw.messages ?? defaults.messages,
      tutorialSessions: Array.isArray(raw.tutorialSessions)
        ? raw.tutorialSessions.map((session) => ({
            ...session,
            messages: Array.isArray(session.messages) ? session.messages : [],
          }))
        : [],
      assignments: Array.isArray(raw.assignments)
        ? raw.assignments.map((assignment) => ({
            ...assignment,
            questions: Array.isArray(assignment.questions) ? assignment.questions : [],
          }))
        : [],
      mockQuestions: mergedMockQuestions,
      mockPapers: Array.isArray(raw.mockPapers)
        ? raw.mockPapers.map((paper) => ({
            ...paper,
            questionIds: Array.isArray(paper.questionIds) ? paper.questionIds : [],
          }))
        : [],
      mockAttempts: raw.mockAttempts ?? [],
      weeklyLeaderboards: raw.weeklyLeaderboards ?? [],
      biblePassages: (() => {
        const existing = Array.isArray(raw.biblePassages) ? raw.biblePassages : [];
        if (existing.length === 0) return defaults.biblePassages;
        if (existing.length <= 2) {
          const existingIds = new Set(existing.map((p) => p.id));
          return [
            ...existing,
            ...getDefaultSundayBiblePassages().filter((p) => !existingIds.has(p.id)),
          ];
        }
        return existing;
      })(),
      notifications: raw.notifications ?? [],
      announcements: (() => {
        const existing = Array.isArray(raw.announcements) ? raw.announcements : [];
        const utmeDefaults = getDefaultUtmeAnnouncements();
        if (existing.length === 0) return utmeDefaults;
        const normalizedExisting = existing.map((a) => ({
          ...a,
          category: a.category ?? 'academy',
          isPinned: Boolean(a.isPinned),
          isImportant: a.isImportant ?? true,
          sourceLabel: a.sourceLabel || 'LiftOff Academy',
          effectiveDate: a.effectiveDate ?? null,
        }));
        const existingIds = new Set(normalizedExisting.map((a) => a.id));
        const missingUtme = utmeDefaults.filter(
          (a) => a.id !== 'ann-1' && !existingIds.has(a.id),
        );
        return existing.length <= 1 ? [...normalizedExisting, ...missingUtme] : normalizedExisting;
      })(),
      revisionItems: (() => {
        const seedRev = getDefaultRevisionItems();
        const seedRevById = new Map(seedRev.map((r) => [r.id, r]));
        const existing = Array.isArray(raw.revisionItems) ? raw.revisionItems : [];
        if (existing.length === 0) return seedRev;
        const enrichedExisting = existing
          .filter((item) => {
            // Retire legacy formula/verbose seed entries replaced by clean 25+ visual sticky notes
            if (
              (item.id.startsWith('rev-') && item.type !== 'flashcard') ||
              (item.id.startsWith('sticky-') && !seedRevById.has(item.id))
            ) {
              return false;
            }
            return true;
          })
          .map((item) => {
            const seedMatch = seedRevById.get(item.id);
            if (!seedMatch) return item;
            return {
              ...seedMatch,
              createdAt: item.createdAt || seedMatch.createdAt,
            };
          });
        const existingIds = new Set(enrichedExisting.map((r) => r.id));
        return [...enrichedExisting, ...seedRev.filter((r) => !existingIds.has(r.id))];
      })(),
      flashcardProgressByUser:
        raw.flashcardProgressByUser && typeof raw.flashcardProgressByUser === 'object'
          ? raw.flashcardProgressByUser
          : {},
      brainstormingSessions: (() => {
        const existing = Array.isArray(raw.brainstormingSessions) ? raw.brainstormingSessions : [];
        if (existing.length > 0) return existing;
        const todayKey = new Date().toISOString().slice(0, 10);
        return [createBrainstormingSessionForDate(todayKey, new Date().getDay())];
      })(),
      classQuestions: Array.isArray(raw.classQuestions) ? raw.classQuestions : [],
      revokedTokens: Array.isArray(raw.revokedTokens) ? raw.revokedTokens : [],
      prescribedNovel,
      novelProgressByUser:
        raw.novelProgressByUser && typeof raw.novelProgressByUser === 'object'
          ? raw.novelProgressByUser
          : {},
      mistakeNotebookByUser:
        raw.mistakeNotebookByUser && typeof raw.mistakeNotebookByUser === 'object'
          ? raw.mistakeNotebookByUser
          : {},
      bookmarkedQuestionsByUser:
        raw.bookmarkedQuestionsByUser && typeof raw.bookmarkedQuestionsByUser === 'object'
          ? raw.bookmarkedQuestionsByUser
          : {},
      spacedRepetitionByUser:
        raw.spacedRepetitionByUser && typeof raw.spacedRepetitionByUser === 'object'
          ? raw.spacedRepetitionByUser
          : {},
      topicMasteryByUser:
        raw.topicMasteryByUser && typeof raw.topicMasteryByUser === 'object'
          ? raw.topicMasteryByUser
          : {},
      processedSyncIds: Array.isArray(raw.processedSyncIds) ? raw.processedSyncIds : [],
      recentPeerEvents: Array.isArray(raw.recentPeerEvents) ? raw.recentPeerEvents.slice(0, 80) : [],
      schedulerRuns: Array.isArray(raw.schedulerRuns) ? raw.schedulerRuns : [],
      systemErrors: Array.isArray(raw.systemErrors) ? raw.systemErrors : [],
      lastBackupAt: typeof raw.lastBackupAt === 'string' ? raw.lastBackupAt : null,
      appReleases: Array.isArray(raw.appReleases) ? raw.appReleases : [],
    };
  }

  private async loadAuthOverridesMap(): Promise<Record<string, AuthOverrideEntry>> {
    if (!this.supabase) return {};
    try {
      const { data, error } = await this.supabase
        .from('app_documents')
        .select('payload')
        .eq('key', 'liftoff_auth_overrides')
        .maybeSingle();
      if (error || !data?.payload || typeof data.payload !== 'object') {
        if (error) {
          console.error('[LiftOff Store] Fast auth override read failed:', error.message);
        }
        return {};
      }
      return data.payload as Record<string, AuthOverrideEntry>;
    } catch (err) {
      console.error('[LiftOff Store] Fast auth override read exception:', err);
      return {};
    }
  }

  private applyAuthOverridesToUsers(
    users: StoredUser[],
    overrides: Record<string, AuthOverrideEntry>,
    docUpdatedAtMs: number,
  ): StoredUser[] {
    const entries = Object.entries(overrides);
    if (entries.length === 0) return users;
    const seenIds = new Set<string>();
    const nextUsers = users.map((u) => {
      seenIds.add(u.id);
      const ov = overrides[u.id];
      if (!ov) return u;

      let next = u;
      let changed = false;

      // Password field precedence: compare against THIS user's passwordUpdatedAt
      // so unrelated liftoff_runtime writes can NEVER discard a newer password hash.
      if (ov.passwordHash !== undefined) {
        const hasPerFieldTs = typeof ov.passwordUpdatedAt === 'string' && ov.passwordUpdatedAt.length > 0;
        const ovPwMs = Date.parse(hasPerFieldTs ? ov.passwordUpdatedAt! : ov.updatedAt);
        const userPwMs =
          typeof u.passwordUpdatedAt === 'string' && u.passwordUpdatedAt.length > 0
            ? Date.parse(u.passwordUpdatedAt)
            : hasPerFieldTs
              ? 0
              : docUpdatedAtMs;
        if (Number.isFinite(ovPwMs) && (!Number.isFinite(userPwMs) || ovPwMs > userPwMs)) {
          next = {
            ...next,
            passwordHash: ov.passwordHash,
            passwordUpdatedAt: hasPerFieldTs ? ov.passwordUpdatedAt! : ov.updatedAt,
          };
          changed = true;
        }
      }

      // Recovery fields precedence: compare against THIS user's recoveryUpdatedAt
      // so unrelated liftoff_runtime writes can NEVER discard an issued PIN or resurrect a consumed PIN.
      const hasRecoveryPatch =
        ov.recoveryCodeHash !== undefined ||
        ov.recoveryExpiresAt !== undefined ||
        ov.recoveryRequestedAt !== undefined;
      if (hasRecoveryPatch) {
        const hasPerFieldTs = typeof ov.recoveryUpdatedAt === 'string' && ov.recoveryUpdatedAt.length > 0;
        const ovRecMs = Date.parse(hasPerFieldTs ? ov.recoveryUpdatedAt! : ov.updatedAt);
        const userRecMs =
          typeof u.recoveryUpdatedAt === 'string' && u.recoveryUpdatedAt.length > 0
            ? Date.parse(u.recoveryUpdatedAt)
            : hasPerFieldTs
              ? 0
              : docUpdatedAtMs;
        if (Number.isFinite(ovRecMs) && (!Number.isFinite(userRecMs) || ovRecMs > userRecMs)) {
          next = {
            ...next,
            ...(ov.recoveryCodeHash !== undefined ? { recoveryCodeHash: ov.recoveryCodeHash } : {}),
            ...(ov.recoveryExpiresAt !== undefined ? { recoveryExpiresAt: ov.recoveryExpiresAt } : {}),
            ...(ov.recoveryRequestedAt !== undefined ? { recoveryRequestedAt: ov.recoveryRequestedAt } : {}),
            recoveryUpdatedAt: hasPerFieldTs ? ov.recoveryUpdatedAt! : ov.updatedAt,
          };
          changed = true;
        }
      }

      return changed ? next : u;
    });

    // Recover any user snapshot stored in liftoff_auth_overrides that is missing from users
    for (const [uid, ov] of entries) {
      if (seenIds.has(uid) || !ov?.userSnapshot || typeof ov.userSnapshot !== 'object') continue;
      const snap = { ...ov.userSnapshot };
      if (ov.passwordHash !== undefined) {
        snap.passwordHash = ov.passwordHash;
        snap.passwordUpdatedAt = ov.passwordUpdatedAt ?? ov.updatedAt;
      }
      if (ov.recoveryCodeHash !== undefined) snap.recoveryCodeHash = ov.recoveryCodeHash;
      if (ov.recoveryExpiresAt !== undefined) snap.recoveryExpiresAt = ov.recoveryExpiresAt;
      if (ov.recoveryRequestedAt !== undefined) snap.recoveryRequestedAt = ov.recoveryRequestedAt;
      if (ov.recoveryUpdatedAt !== undefined) snap.recoveryUpdatedAt = ov.recoveryUpdatedAt;
      seenIds.add(uid);
      nextUsers.push(snap);
    }

    return nextUsers;
  }

  private async saveAuthOverride(
    userId: string,
    patch: {
      email?: string;
      passwordHash?: string;
      passwordUpdatedAt?: string | null;
      recoveryCodeHash?: string | null;
      recoveryExpiresAt?: string | null;
      recoveryRequestedAt?: string | null;
      recoveryUpdatedAt?: string | null;
      userSnapshot?: StoredUser;
    },
  ): Promise<void> {
    if (!this.supabase) return;
    const task = this.authOverrideQueue.then(async () => {
      if (!this.supabase) return;
      const existing = await this.loadAuthOverridesMap();
      const prev = existing[userId];
      const nowIso = new Date().toISOString();
      const nextEntry: AuthOverrideEntry = {
        ...(prev ?? {}),
        ...(patch.email !== undefined ? { email: normalizeEmail(patch.email) } : {}),
        ...(patch.userSnapshot !== undefined ? { userSnapshot: patch.userSnapshot } : {}),
        ...(patch.passwordHash !== undefined
          ? {
              passwordHash: patch.passwordHash,
              passwordUpdatedAt: patch.passwordUpdatedAt ?? nowIso,
            }
          : {}),
        ...(patch.recoveryCodeHash !== undefined ? { recoveryCodeHash: patch.recoveryCodeHash } : {}),
        ...(patch.recoveryExpiresAt !== undefined ? { recoveryExpiresAt: patch.recoveryExpiresAt } : {}),
        ...(patch.recoveryRequestedAt !== undefined ? { recoveryRequestedAt: patch.recoveryRequestedAt } : {}),
        ...(patch.recoveryCodeHash !== undefined ||
        patch.recoveryExpiresAt !== undefined ||
        patch.recoveryRequestedAt !== undefined
          ? { recoveryUpdatedAt: patch.recoveryUpdatedAt ?? nowIso }
          : {}),
        updatedAt: nowIso,
      };
      existing[userId] = nextEntry;

      // Prune entries older than 30 days (unless holding a userSnapshot recovery record)
      const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
      for (const [uid, entry] of Object.entries(existing)) {
        const ts = Date.parse(entry.updatedAt);
        if (uid !== userId && !entry.userSnapshot && Number.isFinite(ts) && ts < cutoff) {
          delete existing[uid];
        }
      }

      const { error } = await this.supabase.from('app_documents').upsert({
        key: 'liftoff_auth_overrides',
        payload: existing,
        updated_at: nowIso,
      });
      if (error) {
        console.error('[LiftOff Store] Fast auth override write failed:', error.message);
        throw new StoreError(`Failed to sync account credentials: ${error.message}`, 500);
      }
    });
    this.authOverrideQueue = task.then(
      () => undefined,
      () => undefined,
    );
    try {
      await task;
    } catch (err) {
      // Log loudly so operators see any Supabase credential sync error
      console.error('[LiftOff Store] Auth override sync warning:', err);
    }
  }

  async loadState(): Promise<DatabaseState> {
    if (this.state) return this.state;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = (async () => {
      if (this.supabase) {
        const [mainRes, initialRuntimeRes, overrides] = await Promise.all([
          // Read only the tiny version marker first. The multi-megabyte snapshot is
          // fetched only when this colo's cache is missing or has an older version.
          this.supabase
            .from('app_documents')
            .select('updated_at')
            .eq('key', 'liftoff_state')
            .maybeSingle(),
          this.supabase
            .from('app_documents')
            .select('updated_at')
            .eq('key', 'liftoff_runtime')
            .maybeSingle(),
          this.loadAuthOverridesMap(),
        ]);

        let runtimeMetaRes = initialRuntimeRes;
        if (runtimeMetaRes.error) {
          await new Promise((r) => setTimeout(r, 250));
          runtimeMetaRes = await this.supabase
            .from('app_documents')
            .select('updated_at')
            .eq('key', 'liftoff_runtime')
            .maybeSingle();
        }

        let runtimeRes: {
          data: { payload: unknown; updated_at?: string | null } | null;
          error: { message: string } | null;
        } = { data: null, error: null };
        if (runtimeMetaRes.error) {
          runtimeRes.error = { message: runtimeMetaRes.error.message };
        } else if (runtimeMetaRes.data) {
          const runtimeUpdatedAt =
            typeof (runtimeMetaRes.data as { updated_at?: unknown }).updated_at === 'string'
              ? (runtimeMetaRes.data as { updated_at: string }).updated_at
              : null;
          const cachedRuntime = runtimeUpdatedAt
            ? await this.readCachedDocument('liftoff_runtime', runtimeUpdatedAt)
            : null;
          if (cachedRuntime && runtimeUpdatedAt) {
            runtimeRes.data = { payload: cachedRuntime, updated_at: runtimeUpdatedAt };
          } else {
            let runtimePayloadRes = await this.supabase
              .from('app_documents')
              .select('payload,updated_at')
              .eq('key', 'liftoff_runtime')
              .maybeSingle();
            if (runtimePayloadRes.error) {
              await new Promise((r) => setTimeout(r, 250));
              runtimePayloadRes = await this.supabase
                .from('app_documents')
                .select('payload,updated_at')
                .eq('key', 'liftoff_runtime')
                .maybeSingle();
            }
            if (runtimePayloadRes.error) {
              runtimeRes.error = { message: runtimePayloadRes.error.message };
            } else if (runtimePayloadRes.data?.payload) {
              const payloadUpdatedAt =
                typeof (runtimePayloadRes.data as { updated_at?: unknown }).updated_at === 'string'
                  ? (runtimePayloadRes.data as { updated_at: string }).updated_at
                  : null;
              runtimeRes.data = {
                payload: runtimePayloadRes.data.payload,
                updated_at: payloadUpdatedAt,
              };
              if (payloadUpdatedAt) {
                await this.cacheDocument(
                  'liftoff_runtime',
                  payloadUpdatedAt,
                  runtimePayloadRes.data.payload,
                );
              }
            }
          }
        }

        if (mainRes.error) {
          throw new StoreError(`Database read failed: ${mainRes.error.message}`, 500);
        }
        let data: { payload: unknown; updated_at?: string | null } | null = null;
        if (mainRes.data) {
          const metadataUpdatedAt =
            typeof (mainRes.data as { updated_at?: unknown }).updated_at === 'string'
              ? (mainRes.data as { updated_at: string }).updated_at
              : null;
          const cachedPayload = metadataUpdatedAt
            ? await this.readCachedDocument('liftoff_state', metadataUpdatedAt)
            : null;

          if (cachedPayload) {
            data = { payload: cachedPayload, updated_at: metadataUpdatedAt };
          } else {
            const payloadRes = await this.supabase
              .from('app_documents')
              .select('payload,updated_at')
              .eq('key', 'liftoff_state')
              .maybeSingle();
            if (payloadRes.error) {
              throw new StoreError(`Database snapshot read failed: ${payloadRes.error.message}`, 500);
            }
            if (payloadRes.data?.payload) {
              data = {
                payload: payloadRes.data.payload,
                updated_at:
                  typeof (payloadRes.data as { updated_at?: unknown }).updated_at === 'string'
                    ? (payloadRes.data as { updated_at: string }).updated_at
                    : null,
              };
              if (data.updated_at) {
                await this.cacheDocument('liftoff_state', data.updated_at, data.payload);
              }
            }
          }
        }
        if (data?.payload) {
          if (runtimeRes.error) {
            throw new StoreError(
              `Unable to read live student records safely (${runtimeRes.error.message}). Existing data was not overwritten.`,
              503,
            );
          }
          const docUpdatedMs =
            typeof (data as { updated_at?: unknown }).updated_at === 'string'
              ? Date.parse((data as { updated_at: string }).updated_at)
              : 0;
          const rtData = runtimeRes.data;
          const rtUpdatedIso =
            rtData && typeof (rtData as { updated_at?: unknown }).updated_at === 'string'
              ? (rtData as { updated_at: string }).updated_at
              : null;
          const rtUpdatedMs = rtUpdatedIso ? Date.parse(rtUpdatedIso) : 0;
          const rtIsNewer = Boolean(
            rtData?.payload && (!Number.isFinite(docUpdatedMs) || rtUpdatedMs >= docUpdatedMs),
          );
          if (rtUpdatedIso) {
            this.lastKnownRuntimeUpdatedAt = rtUpdatedIso;
            this.lastRemoteRuntimeCheckAtMs = Date.now();
          }

          // ALWAYS run applyRuntimeOverlay when runtime payload exists so students/progress
          // in liftoff_runtime are union-preserved even if docUpdatedMs > rtUpdatedMs!
          const mainPayload = this.decodeStatePayload(data.payload);
          const mergedRaw = rtData?.payload
            ? this.applyRuntimeOverlay(
                mainPayload,
                rtData.payload as Record<string, unknown>,
                rtIsNewer,
              )
            : mainPayload;

          const normalized = this.normalizeState(mergedRaw);
          const effectiveUpdatedMs = Number.isFinite(docUpdatedMs) ? docUpdatedMs : 0;
          normalized.users = this.applyAuthOverridesToUsers(
            normalized.users,
            overrides,
            effectiveUpdatedMs,
          );
          // One-time, lossless migration: compress the legacy 13MB+ JSON snapshot before
          // allowing normal writes. A failed migration aborts startup rather than risking
          // repeated oversized writes or silently falling back to an empty database.
          if (!this.isCompressedStatePayload(data.payload)) {
            await this.persistState(normalized);
          }
          this.state = normalized;
          this.rebuildIndexes(normalized);
          this.lastFullPersistAtMs = Date.now();
          return this.state;
        }
        if (runtimeRes.error) {
          throw new StoreError(
            `Unable to verify existing student records safely (${runtimeRes.error.message}). No new database state was created.`,
            503,
          );
        }
        if (runtimeRes.data?.payload || Object.keys(overrides).length > 0) {
          throw new StoreError(
            'The main academy snapshot is missing while runtime or account records still exist. Refusing to create an empty replacement; restore the existing snapshot first.',
            503,
          );
        }
        if (process.env.LIFTOFF_RUNTIME === 'cloudflare') {
          throw new StoreError(
            'The existing academy snapshot was not found in the configured Supabase project. Refusing to initialize a blank academy or risk separating existing student records.',
            503,
          );
        }
        const initial = createInitialDatabaseState();
        const nowIso = new Date().toISOString();
        const { error: upsertError } = await this.supabase.from('app_documents').upsert({
          key: 'liftoff_state',
          payload: this.encodeStatePayload(initial),
          updated_at: nowIso,
        });
        if (upsertError) {
          throw new StoreError(`Database init failed: ${upsertError.message}`, 500);
        }
        this.state = initial;
        this.rebuildIndexes(initial);
        this.lastFullPersistAtMs = Date.now();
        return this.state;
      }

      try {
        const [raw, dbStat, rtRaw] = await Promise.all([
          fs.readFile(this.filePath, 'utf8'),
          fs.stat(this.filePath).catch(() => null),
          fs.readFile(this.runtimeFilePath, 'utf8').catch(() => null),
        ]);
        let parsed = JSON.parse(raw) as Partial<DatabaseState>;
        if (rtRaw) {
          try {
            const rtParsed = JSON.parse(rtRaw) as DynamicStateSnapshot;
            const rtMs = typeof rtParsed._updatedAt === 'string' ? Date.parse(rtParsed._updatedAt) : 0;
            const dbMs = dbStat ? dbStat.mtimeMs : 0;
            parsed = this.applyRuntimeOverlay(
              parsed,
              rtParsed as Record<string, unknown>,
              Number.isFinite(rtMs) && rtMs >= dbMs,
            );
          } catch {
            // Ignore malformed runtime snapshot; main snapshot remains intact
          }
        }
        this.state = this.normalizeState(parsed);
        this.rebuildIndexes(this.state);
        this.lastFullPersistAtMs = Date.now();
        return this.state;
      } catch (err) {
        const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
        if (code && code !== 'ENOENT') {
          throw new StoreError(
            `Local storage read failed (${code}): ${err instanceof Error ? err.message : 'Unable to read data file.'}`,
            500,
          );
        }
        const initial = createInitialDatabaseState();
        try {
          await this.persistState(initial);
        } catch (persistErr) {
          throw new StoreError(
            `Local storage init failed: ${persistErr instanceof Error ? persistErr.message : 'Unable to write data file.'}`,
            500,
          );
        }
        this.state = initial;
        this.rebuildIndexes(initial);
        this.lastFullPersistAtMs = Date.now();
        return this.state;
      }
    })();

    try {
      return await this.loadPromise;
    } finally {
      this.loadPromise = null;
    }
  }

  private mergeRemoteRuntimeIntoLoadedState(
    state: DatabaseState,
    rtPayload: Record<string, unknown>,
    remoteUpdatedAt: string | null,
  ): boolean {
    const rt = rtPayload as Partial<DatabaseState>;
    const beforeUsersLen = state.users.length;
    const beforeLessonLen = state.lessonProgress.length;
    const beforeSylLen = state.syllabusProgress.length;
    const beforeReadLen = state.readingSessions.length;
    const beforeQuizLen = state.quizAttempts.length;
    const beforeMockLen = state.mockAttempts.length;

    const rtUsers = Array.isArray(rt.users) ? rt.users : [];
    const mergedUsers = this.mergeUsersUnion(state.users, rtUsers);

    // Check if any user auth/activity/selection changed or a new user arrived
    let changed = mergedUsers.length !== beforeUsersLen;
    if (!changed) {
      for (let i = 0; i < mergedUsers.length; i += 1) {
        if (mergedUsers[i] !== state.users[i]) {
          changed = true;
          break;
        }
      }
    }
    state.users = mergedUsers;

    if (Array.isArray(rt.accessCodes)) {
      const mergedCodes = this.mergeByKeyUnion(state.accessCodes, rt.accessCodes, (c) => c.id);
      const rtCodeMap = new Map(rt.accessCodes.map((c) => [c.id, c]));
      state.accessCodes = mergedCodes.map((c) => {
        const rc = rtCodeMap.get(c.id);
        if (!rc) return c;
        const maxUses = Math.max(c.usesCount ?? 0, rc.usesCount ?? 0);
        if (maxUses !== c.usesCount || (!c.activatedAt && rc.activatedAt)) {
          changed = true;
          return {
            ...c,
            usesCount: maxUses,
            activatedAt: c.activatedAt ?? rc.activatedAt ?? null,
            expiresAt: c.expiresAt ?? rc.expiresAt ?? null,
          };
        }
        return c;
      });
    }

    if (Array.isArray(rt.lessonProgress)) {
      state.lessonProgress = this.mergeByKeyUnion(
        state.lessonProgress,
        rt.lessonProgress,
        (p) => `${p.userId}::${p.lessonId}`,
      );
      if (state.lessonProgress.length !== beforeLessonLen) changed = true;
    }
    if (Array.isArray(rt.syllabusProgress)) {
      state.syllabusProgress = this.mergeByKeyUnion(
        state.syllabusProgress,
        rt.syllabusProgress,
        (p) => `${p.userId}::${p.topicId}`,
      );
      if (state.syllabusProgress.length !== beforeSylLen) changed = true;
    }
    if (Array.isArray(rt.readingSessions)) {
      state.readingSessions = this.mergeByKeyUnion(state.readingSessions, rt.readingSessions, (s) => s.id);
      if (state.readingSessions.length !== beforeReadLen) changed = true;
    }
    if (Array.isArray(rt.quizAttempts)) {
      state.quizAttempts = this.mergeByKeyUnion(state.quizAttempts, rt.quizAttempts, (a) => a.id);
      if (state.quizAttempts.length !== beforeQuizLen) changed = true;
    }
    if (Array.isArray(rt.mockAttempts)) {
      state.mockAttempts = this.mergeByKeyUnion(state.mockAttempts, rt.mockAttempts, (a) => a.id);
      if (state.mockAttempts.length !== beforeMockLen) changed = true;
    }
    if (Array.isArray(rt.mockPapers)) {
      state.mockPapers = this.mergeByKeyUnion(state.mockPapers, rt.mockPapers, (p) => p.id);
    }

    state.flashcardProgressByUser = this.mergeUserMapsUnion(
      state.flashcardProgressByUser,
      rt.flashcardProgressByUser,
    );
    state.novelProgressByUser = this.mergeUserMapsUnion(
      state.novelProgressByUser,
      rt.novelProgressByUser,
    );
    state.mistakeNotebookByUser = this.mergeUserMapsUnion(
      state.mistakeNotebookByUser,
      rt.mistakeNotebookByUser,
    );
    state.bookmarkedQuestionsByUser = this.mergeUserMapsUnion(
      state.bookmarkedQuestionsByUser,
      rt.bookmarkedQuestionsByUser,
    );
    state.spacedRepetitionByUser = this.mergeUserMapsUnion(
      state.spacedRepetitionByUser,
      rt.spacedRepetitionByUser,
    );
    state.topicMasteryByUser = this.mergeUserMapsUnion(
      state.topicMasteryByUser,
      rt.topicMasteryByUser,
    );

    if (remoteUpdatedAt) {
      this.lastKnownRuntimeUpdatedAt = remoteUpdatedAt;
    }
    if (changed) {
      this.stateVersion += 1;
      this.rebuildIndexes(state);
    }
    return changed;
  }

  async syncRemoteRuntimeIfChanged(force = false): Promise<boolean> {
    if (!this.supabase) return false;
    const nowMs = Date.now();
    if (!force && nowMs - this.lastRemoteRuntimeCheckAtMs < 5000) {
      return false;
    }
    this.lastRemoteRuntimeCheckAtMs = nowMs;

    if (!this.state) {
      await this.loadState();
      return true;
    }

    try {
      const { data: meta, error: metaErr } = await this.supabase
        .from('app_documents')
        .select('updated_at')
        .eq('key', 'liftoff_runtime')
        .maybeSingle();
      if (metaErr || !meta) return false;

      const remoteUpdatedAt =
        typeof (meta as { updated_at?: unknown }).updated_at === 'string'
          ? (meta as { updated_at: string }).updated_at
          : null;
      if (!remoteUpdatedAt || remoteUpdatedAt === this.lastKnownRuntimeUpdatedAt) {
        return false;
      }

      const [rtRes, overrides] = await Promise.all([
        this.supabase
          .from('app_documents')
          .select('payload,updated_at')
          .eq('key', 'liftoff_runtime')
          .maybeSingle(),
        this.loadAuthOverridesMap(),
      ]);
      if (rtRes.error || !rtRes.data?.payload || typeof rtRes.data.payload !== 'object') {
        return false;
      }

      const actualUpdatedAt =
        typeof (rtRes.data as { updated_at?: unknown }).updated_at === 'string'
          ? (rtRes.data as { updated_at: string }).updated_at
          : remoteUpdatedAt;
      let changed = this.mergeRemoteRuntimeIntoLoadedState(
        this.state,
        rtRes.data.payload as Record<string, unknown>,
        actualUpdatedAt,
      );
      const ovUsers = this.applyAuthOverridesToUsers(this.state.users, overrides, 0);
      if (ovUsers.length !== this.state.users.length) {
        changed = true;
      } else {
        for (let i = 0; i < ovUsers.length; i += 1) {
          if (ovUsers[i] !== this.state.users[i]) {
            changed = true;
            break;
          }
        }
      }
      this.state.users = ovUsers;
      if (changed) {
        this.stateVersion += 1;
        this.rebuildIndexes(this.state);
      }
      return changed;
    } catch {
      return false;
    }
  }

  private async persistRuntimeState(nextState: DatabaseState): Promise<void> {
    if (this.supabase) {
      // Before overwriting Supabase liftoff_runtime, check if another instance wrote a newer snapshot
      // so we never clobber newly registered students or progress from another process/deploy.
      try {
        const { data: meta } = await this.supabase
          .from('app_documents')
          .select('updated_at')
          .eq('key', 'liftoff_runtime')
          .maybeSingle();
        const remoteUpdatedAt =
          meta && typeof (meta as { updated_at?: unknown }).updated_at === 'string'
            ? (meta as { updated_at: string }).updated_at
            : null;
        if (remoteUpdatedAt && remoteUpdatedAt !== this.lastKnownRuntimeUpdatedAt) {
          const { data: rtFull } = await this.supabase
            .from('app_documents')
            .select('payload,updated_at')
            .eq('key', 'liftoff_runtime')
            .maybeSingle();
          if (rtFull?.payload && typeof rtFull.payload === 'object') {
            this.mergeRemoteRuntimeIntoLoadedState(
              nextState,
              rtFull.payload as Record<string, unknown>,
              remoteUpdatedAt,
            );
          }
        }
      } catch {
        // Proceed with upsert retry loop below
      }

      let lastErrMsg = 'Unknown Supabase write error';
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const runtimePayload = this.pickDynamicState(nextState);
        const { error } = await this.supabase.from('app_documents').upsert({
          key: 'liftoff_runtime',
          payload: runtimePayload,
          updated_at: runtimePayload._updatedAt,
        });
        if (!error) {
          this.lastKnownRuntimeUpdatedAt = runtimePayload._updatedAt;
          this.lastRemoteRuntimeCheckAtMs = Date.now();
          await this.cacheDocument('liftoff_runtime', runtimePayload._updatedAt, runtimePayload);
          return;
        }
        lastErrMsg = error.message;
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
        }
      }
      console.error('[LiftOff Store] Supabase runtime persistence error after retries:', lastErrMsg);
      throw new StoreError(lastErrMsg, 500);
    }

    const runtimePayload = this.pickDynamicState(nextState);
    const dir = path.dirname(this.runtimeFilePath);
    await fs.mkdir(dir, { recursive: true });
    const tmpPath = `${this.runtimeFilePath}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(runtimePayload), 'utf8');
    await fs.rename(tmpPath, this.runtimeFilePath);
  }

  private async persistState(nextState: DatabaseState): Promise<void> {
    const nowIso = new Date().toISOString();
    if (this.supabase) {
      const encodedPayload = this.encodeStatePayload(nextState);
      const { error } = await this.supabase.from('app_documents').upsert({
        key: 'liftoff_state',
        payload: encodedPayload,
        updated_at: nowIso,
      });
      if (error) {
        console.error('[LiftOff Store] Supabase state persistence error:', error.message);
        throw new StoreError(error.message, 500);
      }
      // Refresh the local colo cache only after Supabase confirms the write.
      await this.cacheDocument('liftoff_state', nowIso, encodedPayload);
      this.lastFullPersistAtMs = Date.now();
      return;
    }

    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
    const tmpPath = `${this.filePath}.${crypto.randomUUID()}.tmp`;
    // Compact JSON avoids multi-MB whitespace overhead on concurrent mock/study writes
    await fs.writeFile(tmpPath, JSON.stringify(nextState), 'utf8');
    await fs.rename(tmpPath, this.filePath);
    this.lastFullPersistAtMs = Date.now();
  }

  private scheduleRetryPersist(): void {
    if (this.retryPersistTimer) return;
    this.retryPersistTimer = setTimeout(() => {
      this.retryPersistTimer = null;
      if (this.state && (this.hasPendingRuntimePersist || this.hasPendingFullPersist)) {
        void this.flushPersist();
      }
    }, 2500);
    if (typeof this.retryPersistTimer.unref === 'function') {
      this.retryPersistTimer.unref();
    }
  }

  private scheduleCoalescedFullPersist(): void {
    if (this.fullPersistTimer) return;
    const intervalMs = this.supabase ? 5 * 60 * 1000 : 30 * 1000;
    const elapsed = Date.now() - this.lastFullPersistAtMs;
    const delay = Math.max(5_000, intervalMs - elapsed);
    this.fullPersistTimer = setTimeout(() => {
      this.fullPersistTimer = null;
      if (!this.state) return;
      this.hasPendingFullPersist = true;
      void this.flushPersist();
    }, delay);
    if (typeof this.fullPersistTimer.unref === 'function') {
      this.fullPersistTimer.unref();
    }
  }

  private triggerPersist(scope: 'dynamic' | 'full'): void {
    this.hasPendingRuntimePersist = true;
    if (scope === 'full') {
      this.hasPendingFullPersist = true;
    }
    // Dynamic student/account activity is persisted to liftoff_runtime only.
    // Do not schedule a 13MB+ content snapshot every five minutes when content
    // has not changed; full snapshots are written only for actual content changes.
    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
    }
    this.persistDebounceTimer = setTimeout(() => {
      void this.flushPersist();
    }, 120);
  }

  async flushPersist(options?: { strict?: boolean; runtimeOnly?: boolean }): Promise<void> {
    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
      this.persistDebounceTimer = null;
    }
    if (this.isPersisting) {
      await new Promise<void>((resolve, reject) => {
        this.pendingFlushes.push({ resolve, reject, strict: Boolean(options?.strict) });
      });
      if (!this.hasPendingRuntimePersist && !(!options?.runtimeOnly && this.hasPendingFullPersist)) {
        return;
      }
    }

    if (!this.state) return;
    const needRuntime = this.hasPendingRuntimePersist;
    const needFull = !options?.runtimeOnly && this.hasPendingFullPersist;
    if (!needRuntime && !needFull) return;

    this.isPersisting = true;
    let firstError: unknown = null;
    try {
      while (this.hasPendingRuntimePersist || (!options?.runtimeOnly && this.hasPendingFullPersist)) {
        const doRuntime = this.hasPendingRuntimePersist;
        const doFull = !options?.runtimeOnly && this.hasPendingFullPersist;

        // ALWAYS flush runtime (users & progress) FIRST because it is small and fast,
        // and only clear each flag AFTER its write completes successfully.
        if (doRuntime) {
          this.hasPendingRuntimePersist = false;
          try {
            await this.persistRuntimeState(this.state);
          } catch (err) {
            this.hasPendingRuntimePersist = true;
            this.scheduleRetryPersist();
            throw err;
          }
        }

        if (doFull) {
          this.hasPendingFullPersist = false;
          try {
            await this.persistState(this.state);
          } catch (err) {
            this.hasPendingFullPersist = true;
            this.scheduleRetryPersist();
            throw err;
          }
        }
      }
    } catch (err) {
      firstError = err;
      console.error('[LiftOff Store] Persist failed:', err);
      if (options?.strict) {
        throw err;
      }
    } finally {
      this.isPersisting = false;
      const flushes = [...this.pendingFlushes];
      this.pendingFlushes = [];
      for (const waiter of flushes) {
        if (firstError && waiter.strict) {
          waiter.reject(firstError);
        } else {
          waiter.resolve();
        }
      }
    }
  }

  async flushFullPersist(): Promise<void> {
    if (this.fullPersistTimer) {
      clearTimeout(this.fullPersistTimer);
      this.fullPersistTimer = null;
    }
    if (!this.state) return;
    this.hasPendingRuntimePersist = true;
    this.hasPendingFullPersist = true;
    await this.flushPersist();
  }

  async flushOnShutdown(): Promise<void> {
    if (!this.state) return;
    if (this.fullPersistTimer) {
      clearTimeout(this.fullPersistTimer);
      this.fullPersistTimer = null;
    }
    // Flush fast runtime state first so student signups/progress finish before process deadline
    if (this.hasPendingRuntimePersist) {
      await this.flushPersist({ runtimeOnly: true });
    }
    if (this.hasPendingFullPersist) {
      await this.flushPersist();
    }
  }

  async mutate<T>(
    fn: (state: DatabaseState) => Promise<T> | T,
    options?: { scope?: 'dynamic' | 'full' },
  ): Promise<T> {
    const scope = options?.scope ?? 'full';
    let result!: T;
    const task = this.writeQueue.then(async () => {
      const state = await this.loadState();
      result = await fn(state);
      this.stateVersion += 1;
      if (scope === 'full') {
        this.contentVersion += 1;
      }
      this.rebuildIndexes(state);
      this.triggerPersist(scope);
    });
    this.writeQueue = task.then(
      () => undefined,
      () => undefined,
    );
    await task;
    return result;
  }

  recordLoginIfLoaded(userId: string, nowIso?: string): void {
    if (!this.state) return;
    const user = this.state.users.find((u) => u.id === userId);
    if (!user || user.role !== 'student') return;

    const tsIso = nowIso ?? new Date().toISOString();
    const tsMs = Date.parse(tsIso) || Date.now();
    user.lastLoginAt = tsIso;
    user.lastActiveAt = tsIso;

    const events = Array.isArray(this.state.recentPeerEvents) ? this.state.recentPeerEvents : [];
    const twoHoursMs = 2 * 60 * 60 * 1000;
    const hasRecentLogin = events.some(
      (ev) =>
        ev.userId === userId &&
        ev.kind === 'login' &&
        Math.abs(tsMs - Date.parse(ev.createdAt)) < twoHoursMs,
    );
    if (!hasRecentLogin) {
      events.unshift({
        id: crypto.randomUUID(),
        userId,
        kind: 'login',
        createdAt: tsIso,
      });
      this.state.recentPeerEvents = events.slice(0, 80);
    }
    this.stateVersion += 1;
    this.triggerPersist('dynamic');
  }

  async getDbFileSizeBytes(): Promise<number> {
    if (this.supabase) return 0;
    try {
      const stat = await fs.stat(this.filePath);
      return stat.size;
    } catch {
      return 0;
    }
  }

  async createBackupSnapshot(): Promise<{ backupAt: string; sizeBytes: number; backupKey: string }> {
    await this.flushPersist();
    const state = await this.loadState();
    const backupAt = new Date().toISOString();
    const previousBackupAt = state.lastBackupAt;
    state.lastBackupAt = backupAt;
    const serialized = JSON.stringify(state);
    let backupKey = path.basename(this.backupFilePath);
    if (!this.supabase) {
      const dir = path.dirname(this.backupFilePath);
      await fs.mkdir(dir, { recursive: true });
      const tmp = `${this.backupFilePath}.${crypto.randomUUID()}.tmp`;
      await fs.writeFile(tmp, serialized, 'utf8');
      await fs.rename(tmp, this.backupFilePath);
    } else {
      // Supabase is the production store: a backup must be a separate immutable row,
      // not another write over liftoff_state. Store it compressed and keep a small
      // rolling history while preserving the pre-hardening recovery point.
      backupKey = `liftoff_backup_${backupAt.replace(/[^0-9]/g, '')}`;
      const { error } = await this.supabase.from('app_documents').insert({
        key: backupKey,
        payload: this.encodeStatePayload(state),
        updated_at: backupAt,
      });
      if (error) {
        state.lastBackupAt = previousBackupAt;
        throw new StoreError(`Supabase backup snapshot failed: ${error.message}`, 500);
      }

      const { data: backups, error: listError } = await this.supabase
        .from('app_documents')
        .select('key,updated_at')
        .like('key', 'liftoff_backup_%')
        .order('updated_at', { ascending: false });
      if (!listError && Array.isArray(backups)) {
        const removable = backups
          .filter((row) => row.key !== 'liftoff_backup_pre_hardening_20261221')
          .slice(7)
          .map((row) => row.key as string);
        if (removable.length > 0) {
          const { error: pruneError } = await this.supabase
            .from('app_documents')
            .delete()
            .in('key', removable);
          if (pruneError) {
            console.error('[LiftOff Store] Backup retention cleanup failed:', pruneError.message);
          }
        }
      } else if (listError) {
        console.error('[LiftOff Store] Backup retention listing failed:', listError.message);
      }
    }
    await this.persistState(state);
    return { backupAt, sizeBytes: Buffer.byteLength(serialized, 'utf8'), backupKey };
  }

  async restoreFromSnapshot(rawSnapshot: Partial<DatabaseState>): Promise<DatabaseState> {
    const current = await this.loadState();
    const incoming = rawSnapshot as Record<string, unknown>;
    const existing = current as unknown as Record<string, unknown>;

    // A partial/older upload must never silently erase student accounts, progress,
    // access codes, messages, or nested per-user study records.
    const idOf = (item: unknown): string | null => {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object' && 'id' in item) {
        const id = (item as { id?: unknown }).id;
        return typeof id === 'string' ? id : null;
      }
      return null;
    };
    const preservesExistingStructure = (currentValue: unknown, incomingValue: unknown): boolean => {
      if (Array.isArray(currentValue)) {
        if (!Array.isArray(incomingValue) || incomingValue.length < currentValue.length) return false;
        const incomingIds = new Set(
          (incomingValue as unknown[]).map(idOf).filter((id): id is string => id !== null),
        );
        for (let index = 0; index < currentValue.length; index += 1) {
          const currentItem = currentValue[index];
          const currentId = idOf(currentItem);
          if (currentId !== null) {
            if (!incomingIds.has(currentId)) return false;
            const matching = (incomingValue as unknown[]).find((item) => idOf(item) === currentId);
            if (!preservesExistingStructure(currentItem, matching)) return false;
          } else if (!preservesExistingStructure(currentItem, (incomingValue as unknown[])[index])) {
            return false;
          }
        }
        return true;
      }
      if (currentValue && typeof currentValue === 'object') {
        if (!incomingValue || typeof incomingValue !== 'object' || Array.isArray(incomingValue)) {
          return false;
        }
        const incomingObject = incomingValue as Record<string, unknown>;
        return Object.entries(currentValue as Record<string, unknown>).every(
          ([existingKey, existingChild]) =>
            Object.prototype.hasOwnProperty.call(incomingObject, existingKey) &&
            preservesExistingStructure(existingChild, incomingObject[existingKey]),
        );
      }
      return true;
    };

    for (const key of DYNAMIC_STATE_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(incoming, key)) {
        throw new StoreError(
          `Backup is incomplete (missing "${key}"). No existing academy data was changed.`,
          400,
        );
      }
      if (!preservesExistingStructure(existing[key], incoming[key])) {
        throw new StoreError(
          `Restore rejected because the backup would remove existing "${key}" data or records. No data was changed.`,
          409,
        );
      }
    }

    if (this.persistDebounceTimer) {
      clearTimeout(this.persistDebounceTimer);
      this.persistDebounceTimer = null;
    }
    const restored = this.normalizeState(rawSnapshot);
    this.state = restored;
    this.stateVersion += 1;
    this.contentVersion += 1;
    this.rebuildIndexes(restored);
    await this.persistState(restored);
    await this.persistRuntimeState(restored);
    return restored;
  }

  async recordSystemError(context: string, message: string): Promise<void> {
    try {
      await this.mutate(
        (state) => {
          state.systemErrors.unshift({
            id: crypto.randomUUID(),
            context,
            message: message.slice(0, 400),
            occurredAt: new Date().toISOString(),
          });
          if (state.systemErrors.length > 60) {
            state.systemErrors = state.systemErrors.slice(0, 60);
          }
        },
        { scope: 'dynamic' },
      );
    } catch {
      // Avoid cascading error loops
    }
  }

  // --- Settings ---
  async getSettings(): Promise<StoredSettings> {
    const settings = (await this.loadState()).settings;
    return { ...settings, aiTutorEnabled: true };
  }

  async updateSettings(patch: Partial<StoredSettings>): Promise<StoredSettings> {
    return this.mutate(
      (state) => {
        state.settings = { ...state.settings, ...patch, aiTutorEnabled: true };
        return state.settings;
      },
      { scope: 'dynamic' },
    );
  }

  // --- Revoked Tokens ---
  async isTokenRevoked(jti: string): Promise<boolean> {
    const state = await this.loadState();
    this.ensureIndexesFresh(state);
    return this.revokedTokenSet.has(jti);
  }

  async revokeToken(jti: string): Promise<void> {
    await this.mutate(
      (state) => {
        if (!this.revokedTokenSet.has(jti)) {
          state.revokedTokens.push(jti);
          if (state.revokedTokens.length > 500) {
            state.revokedTokens = state.revokedTokens.slice(-500);
          }
        }
      },
      { scope: 'dynamic' },
    );
  }

  // --- Access Codes ---
  async findAccessCodeByHash(codeHash: string): Promise<StoredAccessCode | null> {
    return (await this.loadState()).accessCodes.find((c) => c.codeHash === codeHash) ?? null;
  }

  async listAccessCodes(): Promise<StoredAccessCode[]> {
    return [...(await this.loadState()).accessCodes].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  async createAccessCode(input: {
    codeHash: string;
    codePreview: string;
    label: string;
    maxUses: number;
    expiresAt: string | null;
  }): Promise<StoredAccessCode> {
    const item: StoredAccessCode = {
      id: crypto.randomUUID(),
      codeHash: input.codeHash,
      codePreview: input.codePreview,
      label: input.label,
      maxUses: input.maxUses,
      usesCount: 0,
      expiresAt: input.expiresAt,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    return this.mutate(
      (state) => {
        state.accessCodes.unshift(item);
        return item;
      },
      { scope: 'dynamic' },
    );
  }

  async toggleAccessCodeActive(id: string, isActive: boolean): Promise<StoredAccessCode | null> {
    return this.mutate(
      (state) => {
        const found = state.accessCodes.find((c) => c.id === id);
        if (!found) return null;
        found.isActive = isActive;
        return found;
      },
      { scope: 'dynamic' },
    );
  }

  async deleteAccessCode(id: string): Promise<boolean> {
    return this.mutate(
      (state) => {
        const before = state.accessCodes.length;
        state.accessCodes = state.accessCodes.filter((c) => c.id !== id);
        return state.accessCodes.length < before;
      },
      { scope: 'dynamic' },
    );
  }

  // --- Users ---
  private async loadAuthUsers(): Promise<StoredUser[]> {
    // Always prefer the already-loaded in-memory state so recent recovery codes/password resets take effect immediately
    if (this.state) return this.state.users;
    if (!this.supabase) return (await this.loadState()).users;

    // Fetch only the users JSON path on cold boot. Never download or rewrite the full academy document
    // just to authenticate or verify a reset code, and overlay any fast auth overrides.
    const [mainRes, initialRtRes, overrides] = await Promise.all([
      this.supabase
        .from('app_documents')
        .select('users:payload->users,updated_at')
        .eq('key', 'liftoff_state')
        .maybeSingle(),
      this.supabase
        .from('app_documents')
        .select('users:payload->users,updated_at')
        .eq('key', 'liftoff_runtime')
        .maybeSingle(),
      this.loadAuthOverridesMap(),
    ]);

    let rtRes = initialRtRes;
    if (rtRes.error) {
      await new Promise((r) => setTimeout(r, 200));
      rtRes = await this.supabase
        .from('app_documents')
        .select('users:payload->users,updated_at')
        .eq('key', 'liftoff_runtime')
        .maybeSingle();
    }

    const { data, error } = mainRes;
    if (error) {
      console.error('[LiftOff Auth] User lookup query failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      throw new StoreError(`Account database lookup failed: ${error.message}`, 503);
    }
    if (!data && (rtRes.error || !rtRes.data)) {
      throw new StoreError('Academy database record was not found. Existing data was not changed.', 503);
    }
    if (!data && rtRes.data) {
      throw new StoreError(
        'The main academy snapshot is missing while runtime student records still exist. Refusing authentication against an incomplete database.',
        503,
      );
    }

    const extractUsers = (row: Record<string, unknown> | null | undefined): StoredUser[] | null => {
      if (!row) return null;
      const payload =
        row.payload && typeof row.payload === 'object'
          ? (row.payload as Record<string, unknown>)
          : null;
      const val = row.users ?? payload?.users;
      return Array.isArray(val) ? (val as StoredUser[]) : null;
    };

    const docUpdatedMs =
      data && typeof (data as Record<string, unknown>).updated_at === 'string'
        ? Date.parse(String((data as Record<string, unknown>).updated_at))
        : 0;
    const rtRow = !rtRes.error ? (rtRes.data as Record<string, unknown> | null) : null;
    const rtUpdatedMs =
      rtRow && typeof rtRow.updated_at === 'string' ? Date.parse(rtRow.updated_at) : 0;

    const rtUsers = rtRow ? extractUsers(rtRow) : null;
    let mainUsers = data ? extractUsers(data as Record<string, unknown>) : null;

    // Once the main snapshot is compressed, JSON-path projection cannot extract its
    // users array. Runtime normally contains the fast auth copy; if that row is absent,
    // decode the compressed main snapshot rather than falsely reporting "no user".
    const mainSnapshotIsNewerThanRuntime =
      Number.isFinite(docUpdatedMs) && Number.isFinite(rtUpdatedMs) && docUpdatedMs > rtUpdatedMs;
    if (
      !Array.isArray(mainUsers) &&
      data &&
      (!Array.isArray(rtUsers) || rtUsers.length === 0 || mainSnapshotIsNewerThanRuntime)
    ) {
      const fullMainRes = await this.supabase
        .from('app_documents')
        .select('payload,updated_at')
        .eq('key', 'liftoff_state')
        .maybeSingle();
      if (fullMainRes.error) {
        throw new StoreError(
          `Account database fallback lookup failed: ${fullMainRes.error.message}`,
          503,
        );
      }
      if (fullMainRes.data?.payload) {
        const decodedMain = this.decodeStatePayload(fullMainRes.data.payload);
        mainUsers = Array.isArray(decodedMain.users) ? decodedMain.users : null;
      }
    }

    if (!Array.isArray(mainUsers) && !Array.isArray(rtUsers)) {
      console.error(
        '[LiftOff Auth] User lookup returned an unexpected data shape:',
        data ? Object.keys(data as object) : [],
      );
      throw new StoreError('Account records could not be read from the academy database.', 503);
    }

    const rtIsNewer = Boolean(rtUsers && (!Number.isFinite(docUpdatedMs) || rtUpdatedMs >= docUpdatedMs));
    const usersValue = rtIsNewer
      ? this.mergeUsersUnion(rtUsers ?? [], mainUsers ?? [])
      : this.mergeUsersUnion(mainUsers ?? [], rtUsers ?? []);

    const effectiveUpdatedMs = Number.isFinite(docUpdatedMs) ? docUpdatedMs : 0;
    return this.applyAuthOverridesToUsers(usersValue, overrides, effectiveUpdatedMs);
  }

  /**
   * Self-healing remote auth refresh for Supabase mode.
   * Called only on login/recovery miss (unknown email, password mismatch, or missing/expired PIN)
   * so normal warm logins have zero extra DB latency while stale in-memory state across
   * deployments/restarts automatically heals on the very first attempt.
   */
  async refreshUsersAuthFromRemote(email?: string): Promise<StoredUser[]> {
    if (!this.supabase) {
      const users = (await this.loadState()).users;
      if (!email) return users;
      const normalized = normalizeEmail(email);
      return users.filter((u) => normalizeEmail(u.email || '') === normalized);
    }

    const [rtRes, overrides] = await Promise.all([
      this.supabase
        .from('app_documents')
        .select('users:payload->users,updated_at')
        .eq('key', 'liftoff_runtime')
        .maybeSingle(),
      this.loadAuthOverridesMap(),
    ]);

    const rtRow = !rtRes.error ? (rtRes.data as Record<string, unknown> | null) : null;
    const rtPayload =
      rtRow?.payload && typeof rtRow.payload === 'object'
        ? (rtRow.payload as Record<string, unknown>)
        : null;
    const rtUsersRaw = rtRow ? (rtRow.users ?? rtPayload?.users) : null;
    const rtUsers = Array.isArray(rtUsersRaw) ? (rtUsersRaw as StoredUser[]) : null;

    if (this.state) {
      const beforeLen = this.state.users.length;
      const beforeRef = this.state.users;
      const afterRt = rtUsers
        ? this.mergeUsersUnion(beforeRef, rtUsers)
        : [...beforeRef];
      const afterOv = this.applyAuthOverridesToUsers(afterRt, overrides, 0);

      let mutated = afterOv.length !== beforeLen;
      if (!mutated) {
        for (let i = 0; i < afterOv.length; i += 1) {
          if (afterOv[i] !== beforeRef[i]) {
            mutated = true;
            break;
          }
        }
      }
      if (mutated) {
        this.state.users = afterOv;
        this.stateVersion += 1;
        this.rebuildIndexes(this.state);
      }

      if (!email) return this.state.users;
      const normalized = normalizeEmail(email);
      return this.usersByEmailMap.get(normalized) ?? [];
    }

    const users = await this.loadAuthUsers();
    if (!email) return users;
    const normalized = normalizeEmail(email);
    return users.filter((u) => normalizeEmail(u.email || '') === normalized);
  }

  async findUsersByEmail(email: string): Promise<StoredUser[]> {
    const normalized = normalizeEmail(email);
    if (!normalized) return [];
    if (this.state) {
      this.ensureIndexesFresh(this.state);
      return this.usersByEmailMap.get(normalized) ?? [];
    }
    const users = await this.loadAuthUsers();
    return users.filter((u) => normalizeEmail(u.email || '') === normalized);
  }

  async findUserByEmail(email: string): Promise<StoredUser | null> {
    const matches = await this.findUsersByEmail(email);
    return matches[0] ?? null;
  }

  async findUserById(id: string): Promise<StoredUser | null> {
    const state = await this.loadState();
    this.ensureIndexesFresh(state);
    return this.userByIdMap.get(id) ?? null;
  }

  async findAdminAccount(): Promise<StoredUser | null> {
    const users = await this.loadAuthUsers();
    return users.find((u) => u.role === 'admin') ?? null;
  }

  async createAdminOnce(input: {
    fullName: string;
    email: string;
    phone: string;
    passwordHash: string;
  }): Promise<StoredUser> {
    const normalizedEmail = normalizeEmail(input.email);
    const nowIso = new Date().toISOString();
    const adminUser: StoredUser = {
      id: crypto.randomUUID(),
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      phone: input.phone.trim(),
      passwordHash: input.passwordHash,
      passwordUpdatedAt: nowIso,
      role: 'admin',
      accessCodeId: null,
      selectedSubjectIds: [],
      subjectsLocked: false,
      pendingSubjectChangeRequest: null,
      availableReadingMinutes: 180,
      preferredReadingTimes: ['16:00', '20:30'],
      notificationsEnabled: false,
      showOnLeaderboard: true,
      communityDisplayMode: 'full_name',
      recoveryCodeHash: null,
      recoveryExpiresAt: null,
      recoveryRequestedAt: null,
      recoveryUpdatedAt: nowIso,
      createdAt: nowIso,
    };
    const created = await this.mutate((state) => {
      if (state.users.some((u) => u.role === 'admin')) {
        throw new StoreError('Administrator account has already been claimed.', 409);
      }
      const existingUserIdx = state.users.findIndex((u) => normalizeEmail(u.email || '') === normalizedEmail);
      if (existingUserIdx >= 0) {
        state.users[existingUserIdx] = {
          ...state.users[existingUserIdx],
          fullName: input.fullName.trim(),
          email: normalizedEmail,
          phone: input.phone.trim(),
          passwordHash: input.passwordHash,
          passwordUpdatedAt: nowIso,
          role: 'admin',
        };
        return state.users[existingUserIdx];
      }
      state.users.push(adminUser);
      return adminUser;
    }, { scope: 'dynamic' });
    await this.saveAuthOverride(created.id, {
      email: created.email,
      passwordHash: created.passwordHash,
      passwordUpdatedAt: nowIso,
      userSnapshot: created,
    });
    await this.flushPersist({ strict: true, runtimeOnly: true });
    return created;
  }

  async registerStudentWithCode(input: {
    codeId: string;
    fullName: string;
    email: string;
    phone: string;
    passwordHash: string;
  }): Promise<StoredUser> {
    const normalizedEmail = normalizeEmail(input.email);
    const nowDate = new Date();
    const now = nowDate.toISOString();

    const created = await this.mutate((state) => {
      if (state.users.some((u) => normalizeEmail(u.email || '') === normalizedEmail)) {
        throw new StoreError('An account with this email already exists.', 409);
      }
      const code = state.accessCodes.find((c) => c.id === input.codeId);
      if (!code) throw new StoreError('Access code is no longer valid.', 403);
      if (!code.isActive) throw new StoreError('Access code has been deactivated.', 403);
      if (code.expiresAt && new Date(code.expiresAt).getTime() <= nowDate.getTime()) {
        throw new StoreError('Access code has expired.', 403);
      }
      if (code.usesCount >= code.maxUses) {
        throw new StoreError('Access code has reached its maximum usage limit.', 403);
      }

      const oneMonthExpiry = addOneMonthIso(nowDate);
      if (!code.activatedAt) {
        code.activatedAt = now;
        code.expiresAt = oneMonthExpiry;
      }
      code.usesCount += 1;

      const user: StoredUser = {
        id: crypto.randomUUID(),
        fullName: input.fullName.trim(),
        email: normalizedEmail,
        phone: input.phone.trim(),
        passwordHash: input.passwordHash,
        passwordUpdatedAt: now,
        role: 'student',
        accessCodeId: code.id,
        accessActivatedAt: now,
        accessExpiresAt: code.expiresAt ?? oneMonthExpiry,
        selectedSubjectIds: [],
        subjectsLocked: false,
        pendingSubjectChangeRequest: null,
        availableReadingMinutes: 180,
        preferredReadingTimes: ['16:00', '20:30'],
        notificationsEnabled: false,
        showOnLeaderboard: true,
        communityDisplayMode: 'full_name',
        recoveryCodeHash: null,
        recoveryExpiresAt: null,
        recoveryRequestedAt: null,
        recoveryUpdatedAt: now,
        createdAt: now,
      };
      state.users.push(user);

      // Automatically enroll user in General Class and any matching subject classes
      syncChannelMemberships(state);
      const generalChannel =
        state.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? state.channels[0];
      if (generalChannel) {
        state.messages.push({
          id: crypto.randomUUID(),
          channelId: generalChannel.id,
          userId: 'system',
          authorName: 'LiftOff System',
          authorRole: 'admin',
          content: `${user.fullName} joined the General Class.`,
          isPinned: false,
          messageType: 'system',
          createdAt: now,
        });
      }

      return user;
    }, { scope: 'dynamic' });
    await this.saveAuthOverride(created.id, {
      email: created.email,
      passwordHash: created.passwordHash,
      passwordUpdatedAt: now,
      userSnapshot: created,
    });
    await this.flushPersist({ strict: true, runtimeOnly: true });
    return created;
  }

  async renewStudentWithCode(input: {
    userId: string;
    codeId: string;
  }): Promise<StoredUser> {
    const nowDate = new Date();
    const now = nowDate.toISOString();

    const renewed = await this.mutate((state) => {
      const user = state.users.find((u) => u.id === input.userId && u.role === 'student');
      if (!user) throw new StoreError('Student account not found.', 404);

      const code = state.accessCodes.find((c) => c.id === input.codeId);
      if (!code) throw new StoreError('Access code is no longer valid.', 403);
      if (!code.isActive) throw new StoreError('Access code has been deactivated.', 403);
      if (code.expiresAt && new Date(code.expiresAt).getTime() <= nowDate.getTime()) {
        throw new StoreError('Access code has expired.', 403);
      }
      if (code.usesCount >= code.maxUses) {
        throw new StoreError('Access code has reached its maximum usage limit.', 403);
      }

      const oneMonthExpiry = addOneMonthIso(nowDate);
      if (!code.activatedAt) {
        code.activatedAt = now;
        code.expiresAt = oneMonthExpiry;
      }
      code.usesCount += 1;

      user.accessCodeId = code.id;
      user.accessActivatedAt = now;
      user.accessExpiresAt = code.expiresAt ?? oneMonthExpiry;
      return user;
    }, { scope: 'dynamic' });
    await this.flushPersist({ strict: true, runtimeOnly: true });
    return renewed;
  }

  async updateUserRecovery(
    userId: string,
    patch: {
      recoveryCodeHash?: string | null;
      recoveryExpiresAt?: string | null;
      recoveryRequestedAt?: string | null;
      passwordHash?: string;
    },
  ): Promise<void> {
    const nowIso = new Date().toISOString();
    const touchesPassword = patch.passwordHash !== undefined;
    const touchesRecovery =
      patch.recoveryCodeHash !== undefined ||
      patch.recoveryExpiresAt !== undefined ||
      patch.recoveryRequestedAt !== undefined;
    let foundEmail: string | null = null;
    await this.mutate((state) => {
      const user = state.users.find((u) => u.id === userId);
      if (!user) return;
      foundEmail = user.email;
      if (patch.recoveryCodeHash !== undefined) user.recoveryCodeHash = patch.recoveryCodeHash;
      if (patch.recoveryExpiresAt !== undefined) user.recoveryExpiresAt = patch.recoveryExpiresAt;
      if (patch.recoveryRequestedAt !== undefined) user.recoveryRequestedAt = patch.recoveryRequestedAt;
      if (patch.passwordHash !== undefined) user.passwordHash = patch.passwordHash;
      if (touchesPassword) user.passwordUpdatedAt = nowIso;
      if (touchesRecovery) user.recoveryUpdatedAt = nowIso;
    }, { scope: 'dynamic' });
    if (foundEmail !== null) {
      await this.saveAuthOverride(userId, {
        email: foundEmail,
        ...patch,
        ...(touchesPassword ? { passwordUpdatedAt: nowIso } : {}),
        ...(touchesRecovery ? { recoveryUpdatedAt: nowIso } : {}),
      });
      await this.flushPersist({ strict: true, runtimeOnly: true });
    }
  }

  async listStudents(): Promise<StoredUser[]> {
    return (await this.loadState()).users
      .filter((u) => u.role === 'student')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  // --- Subjects & Lessons ---
  async listSubjects(): Promise<StoredSubject[]> {
    return [...(await this.loadState()).subjects].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createSubject(input: {
    name: string;
    description: string;
    accentColor: string;
  }): Promise<StoredSubject> {
    const slug = input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const subject: StoredSubject = {
      id: `subj-${slug}-${crypto.randomBytes(2).toString('hex')}`,
      slug: `${slug}-${crypto.randomBytes(2).toString('hex')}`,
      name: input.name.trim(),
      description: input.description.trim(),
      accentColor: input.accentColor,
      isCoreCompulsory: false,
      isEligibleUtme: true,
      sortOrder: 99,
    };
    return this.mutate((state) => {
      subject.sortOrder = state.subjects.length + 1;
      state.subjects.push(subject);
      state.channels.push({
        id: `chan-${subject.slug}`,
        slug: subject.slug,
        name: `${subject.name} Group`,
        description: `Focused JAMB discussion for ${subject.name}.`,
        subjectId: subject.id,
        isGeneral: false,
      });
      return subject;
    });
  }

  async listLessons(): Promise<StoredLesson[]> {
    return [...(await this.loadState()).lessons].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createLesson(input: {
    subjectId: string;
    topic: string;
    title: string;
    summary: string;
    content: string;
    materialTitle?: string;
    materialUrl?: string;
    durationMinutes: number;
  }): Promise<StoredLesson> {
    const lesson: StoredLesson = {
      id: crypto.randomUUID(),
      subjectId: input.subjectId,
      topic: input.topic.trim(),
      title: input.title.trim(),
      summary: input.summary.trim(),
      content: input.content.trim(),
      materialTitle: input.materialTitle?.trim() || undefined,
      materialUrl: input.materialUrl?.trim() || undefined,
      durationMinutes: input.durationMinutes,
      sortOrder: 99,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      lesson.sortOrder = state.lessons.filter((l) => l.subjectId === input.subjectId).length + 1;
      state.lessons.push(lesson);
      return lesson;
    });
  }

  async deleteLesson(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.lessons.length;
      state.lessons = state.lessons.filter((l) => l.id !== id);
      state.lessonProgress = state.lessonProgress.filter((p) => p.lessonId !== id);
      return state.lessons.length < before;
    });
  }

  async getCompletedLessonIds(userId: string): Promise<string[]> {
    return (await this.loadState()).lessonProgress
      .filter((p) => p.userId === userId)
      .map((p) => p.lessonId);
  }

  async getAllLessonProgress(): Promise<Array<{ userId: string; lessonId: string }>> {
    return (await this.loadState()).lessonProgress.map((p) => ({
      userId: p.userId,
      lessonId: p.lessonId,
    }));
  }

  async toggleLessonComplete(
    userId: string,
    lessonId: string,
    desiredCompleted?: boolean,
  ): Promise<boolean> {
    return this.mutate((state) => {
      const idx = state.lessonProgress.findIndex(
        (p) => p.userId === userId && p.lessonId === lessonId,
      );
      if (desiredCompleted === true) {
        if (idx === -1) {
          state.lessonProgress.push({
            userId,
            lessonId,
            completedAt: new Date().toISOString(),
          });
        }
        return true;
      }
      if (desiredCompleted === false) {
        if (idx >= 0) {
          state.lessonProgress.splice(idx, 1);
        }
        return false;
      }
      if (idx >= 0) {
        state.lessonProgress.splice(idx, 1);
        return false;
      }
      state.lessonProgress.push({
        userId,
        lessonId,
        completedAt: new Date().toISOString(),
      });
      return true;
    }, { scope: 'dynamic' });
  }

  // --- Quizzes & CBT ---
  async listQuizzes(): Promise<StoredQuiz[]> {
    return (await this.loadState()).quizzes;
  }

  async listQuizQuestions(quizId?: string): Promise<StoredQuizQuestion[]> {
    const state = await this.loadState();
    const list = quizId
      ? state.quizQuestions.filter((q) => q.quizId === quizId)
      : state.quizQuestions;
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async createQuiz(input: {
    subjectId: string;
    title: string;
    description: string;
    durationMinutes: number;
    isCbt: boolean;
  }): Promise<StoredQuiz> {
    const quiz: StoredQuiz = {
      id: crypto.randomUUID(),
      subjectId: input.subjectId,
      title: input.title.trim(),
      description: input.description.trim(),
      durationMinutes: input.durationMinutes,
      isCbt: input.isCbt,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.quizzes.unshift(quiz);
      return quiz;
    });
  }

  async addQuizQuestion(input: {
    quizId: string;
    questionText: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }): Promise<StoredQuizQuestion> {
    const question: StoredQuizQuestion = {
      id: crypto.randomUUID(),
      quizId: input.quizId,
      questionText: input.questionText.trim(),
      options: input.options,
      correctIndex: input.correctIndex,
      explanation: input.explanation.trim(),
      sortOrder: 99,
    };
    return this.mutate((state) => {
      question.sortOrder = state.quizQuestions.filter((q) => q.quizId === input.quizId).length + 1;
      state.quizQuestions.push(question);
      return question;
    });
  }

  async deleteQuiz(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.quizzes.length;
      state.quizzes = state.quizzes.filter((q) => q.id !== id);
      state.quizQuestions = state.quizQuestions.filter((qq) => qq.quizId !== id);
      return state.quizzes.length < before;
    });
  }

  async saveQuizAttempt(
    attempt: Omit<StoredQuizAttempt, 'id' | 'completedAt'>,
  ): Promise<StoredQuizAttempt> {
    const record: StoredQuizAttempt = {
      ...attempt,
      id: crypto.randomUUID(),
      completedAt: new Date().toISOString(),
    };
    return this.mutate(
      (state) => {
        state.quizAttempts.unshift(record);
        return record;
      },
      { scope: 'dynamic' },
    );
  }

  async listQuizAttempts(userId?: string): Promise<StoredQuizAttempt[]> {
    const state = await this.loadState();
    const rows = userId
      ? state.quizAttempts.filter((a) => a.userId === userId)
      : state.quizAttempts;
    return [...rows].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  }

  // --- Community & Announcements ---
  async listChannels(): Promise<StoredChannel[]> {
    return (await this.loadState()).channels;
  }

  async listMessages(channelId: string): Promise<StoredMessage[]> {
    return (await this.loadState()).messages
      .filter((m) => m.channelId === channelId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .slice(-150);
  }

  async createMessage(input: {
    channelId: string;
    userId: string;
    authorName: string;
    authorRole: 'student' | 'admin';
    content: string;
    messageType?: 'chat' | 'system' | 'sunday_bible' | 'ai_tutor' | 'brainstorm_results';
    attachmentType?: 'image' | 'audio';
    attachmentDataUrl?: string;
    attachmentDurationSec?: number;
    attachmentMimeType?: string;
    tutorialSessionId?: string;
    replyToId?: string;
    replyToAuthor?: string;
    replyToExcerpt?: string;
    mentions?: string[];
  }): Promise<StoredMessage> {
    const msg: StoredMessage = {
      id: crypto.randomUUID(),
      channelId: input.channelId,
      userId: input.userId,
      authorName: input.authorName,
      authorRole: input.authorRole,
      content: input.content.trim(),
      isPinned: false,
      messageType: input.messageType ?? 'chat',
      ...(input.attachmentType ? { attachmentType: input.attachmentType } : {}),
      ...(input.attachmentDataUrl ? { attachmentDataUrl: input.attachmentDataUrl } : {}),
      ...(typeof input.attachmentDurationSec === 'number' && Number.isFinite(input.attachmentDurationSec)
        ? { attachmentDurationSec: Math.max(0, Math.min(300, Math.round(input.attachmentDurationSec))) }
        : {}),
      ...(input.attachmentMimeType ? { attachmentMimeType: input.attachmentMimeType } : {}),
      ...(input.tutorialSessionId ? { tutorialSessionId: input.tutorialSessionId } : {}),
      ...(input.replyToId ? { replyToId: input.replyToId } : {}),
      ...(input.replyToAuthor ? { replyToAuthor: input.replyToAuthor } : {}),
      ...(input.replyToExcerpt ? { replyToExcerpt: input.replyToExcerpt } : {}),
      ...(Array.isArray(input.mentions) && input.mentions.length > 0
        ? { mentions: input.mentions }
        : {}),
      createdAt: new Date().toISOString(),
    };
    return this.mutate(
      (state) => {
        state.messages.push(msg);
        return msg;
      },
      { scope: 'dynamic' },
    );
  }

  async deleteMessage(messageId: string): Promise<boolean> {
    return this.mutate(
      (state) => {
        const before = state.messages.length;
        state.messages = state.messages.filter((m) => m.id !== messageId);
        return state.messages.length < before;
      },
      { scope: 'dynamic' },
    );
  }

  async togglePinMessage(messageId: string): Promise<StoredMessage | null> {
    return this.mutate(
      (state) => {
        const msg = state.messages.find((m) => m.id === messageId);
        if (!msg) return null;
        msg.isPinned = !msg.isPinned;
        return msg;
      },
      { scope: 'dynamic' },
    );
  }

  async listAnnouncements(): Promise<StoredAnnouncement[]> {
    return [...(await this.loadState()).announcements].sort((a, b) => {
      const pinDiff = (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }

  async createAnnouncement(input: {
    title: string;
    body: string;
    authorName: string;
    category?: AnnouncementCategory;
    isPinned?: boolean;
    isImportant?: boolean;
    sourceLabel?: string;
    effectiveDate?: string | null;
  }): Promise<StoredAnnouncement> {
    const ann: StoredAnnouncement = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      body: input.body.trim(),
      authorName: input.authorName,
      category: input.category ?? 'academy',
      isPinned: Boolean(input.isPinned),
      isImportant: input.isImportant ?? true,
      sourceLabel: input.sourceLabel?.trim() || 'LiftOff Academy',
      effectiveDate: input.effectiveDate || null,
      createdAt: new Date().toISOString(),
    };
    return this.mutate((state) => {
      state.announcements.unshift(ann);
      if (ann.isImportant !== false) {
        state.notifications.unshift({
          id: crypto.randomUUID(),
          userId: 'all',
          type: 'announcement',
          title:
            ann.category === 'jamb_news' || ann.category === 'exam_update'
              ? `UTME Update: ${ann.title}`
              : ann.title,
          body: ann.body,
          readByUserIds: [],
          createdAt: ann.createdAt,
        });
      }
      return ann;
    }, { scope: 'dynamic' });
  }

  async deleteAnnouncement(id: string): Promise<boolean> {
    return this.mutate((state) => {
      const before = state.announcements.length;
      state.announcements = state.announcements.filter((a) => a.id !== id);
      return state.announcements.length < before;
    });
  }

  // --- Android In-App Releases ---
  getReleasesDir(): string {
    return this.releasesDir;
  }

  async storeApkArtifact(
    buffer: Buffer,
    artifactId: string,
  ): Promise<{ storageType: 'supabase_storage' | 'server_local'; storagePath: string }> {
    const safeFilename = `${path.basename(artifactId).replace(/[^a-zA-Z0-9_-]/g, '')}.apk`;
    if (this.supabase) {
      const bucket = 'app-releases';
      const { data: buckets } = await this.supabase.storage.listBuckets();
      if (!buckets?.some((b) => b.name === bucket)) {
        const { error: bucketErr } = await this.supabase.storage.createBucket(bucket, {
          public: false,
          fileSizeLimit: 160 * 1024 * 1024,
        });
        if (bucketErr && !/already exists/i.test(bucketErr.message)) {
          throw new StoreError(`Supabase Storage setup failed: ${bucketErr.message}`, 500);
        }
      }
      const objectPath = `android/${safeFilename}`;
      const { error: uploadErr } = await this.supabase.storage
        .from(bucket)
        .upload(objectPath, buffer, {
          contentType: 'application/vnd.android.package-archive',
          upsert: true,
        });
      if (uploadErr) {
        throw new StoreError(`APK upload to Supabase Storage failed: ${uploadErr.message}`, 500);
      }
      return { storageType: 'supabase_storage', storagePath: objectPath };
    }

    await fs.mkdir(this.releasesDir, { recursive: true });
    const targetPath = path.resolve(this.releasesDir, safeFilename);
    if (!targetPath.startsWith(this.releasesDir + path.sep)) {
      throw new StoreError('Invalid APK artifact path.', 400);
    }
    await fs.writeFile(targetPath, buffer);
    return { storageType: 'server_local', storagePath: safeFilename };
  }

  async getSupabaseApkSignedUrl(storagePath: string): Promise<string | null> {
    if (!this.supabase) return null;
    const { data, error } = await this.supabase.storage
      .from('app-releases')
      .createSignedUrl(storagePath, 10 * 60);
    if (error || !data?.signedUrl) {
      return null;
    }
    return data.signedUrl;
  }

  resolveLocalApkPath(storagePath: string): string {
    const safeName = path.basename(storagePath);
    const resolved = path.resolve(this.releasesDir, safeName);
    if (!resolved.startsWith(this.releasesDir + path.sep)) {
      throw new StoreError('Invalid APK storage path.', 400);
    }
    return resolved;
  }

  async deleteApkArtifact(
    storageType: AppReleaseRecord['storageType'],
    storagePath?: string | null,
  ): Promise<void> {
    if (!storagePath) return;
    if (storageType === 'supabase_storage' && this.supabase) {
      await this.supabase.storage.from('app-releases').remove([storagePath]).catch(() => undefined);
      return;
    }
    if (storageType === 'server_local') {
      try {
        const resolved = this.resolveLocalApkPath(storagePath);
        await fs.unlink(resolved);
      } catch {
        // Ignore missing local file
      }
    }
  }

  async listAppReleases(): Promise<AppReleaseRecord[]> {
    const releases = (await this.loadState()).appReleases ?? [];
    return [...releases].sort((a, b) => b.versionCode - a.versionCode);
  }

  async createAppRelease(release: AppReleaseRecord): Promise<AppReleaseRecord> {
    return this.mutate(
      (state) => {
        const list = Array.isArray(state.appReleases) ? state.appReleases : [];
        if (list.some((r) => r.versionCode === release.versionCode)) {
          throw new StoreError(
            `Release with Android versionCode ${release.versionCode} already exists. Increment versionCode for a new release.`,
            409,
          );
        }
        list.unshift(release);
        state.appReleases = list;
        return release;
      },
      { scope: 'dynamic' },
    );
  }

  async updateAppRelease(
    id: string,
    patch: Partial<Pick<AppReleaseRecord, 'isActive' | 'mandatory' | 'releaseNotes' | 'minSupportedVersionCode'>>,
  ): Promise<AppReleaseRecord | null> {
    return this.mutate(
      (state) => {
        const list = Array.isArray(state.appReleases) ? state.appReleases : [];
        const found = list.find((r) => r.id === id);
        if (!found) return null;
        if (patch.isActive !== undefined) found.isActive = patch.isActive;
        if (patch.mandatory !== undefined) found.mandatory = patch.mandatory;
        if (patch.releaseNotes !== undefined) found.releaseNotes = patch.releaseNotes;
        if (patch.minSupportedVersionCode !== undefined) {
          found.minSupportedVersionCode = patch.minSupportedVersionCode;
        }
        return found;
      },
      { scope: 'dynamic' },
    );
  }

  async deleteAppRelease(id: string): Promise<AppReleaseRecord | null> {
    const removed = await this.mutate(
      (state) => {
        const list = Array.isArray(state.appReleases) ? state.appReleases : [];
        const idx = list.findIndex((r) => r.id === id);
        if (idx === -1) return null;
        const [item] = list.splice(idx, 1);
        state.appReleases = list;
        return item;
      },
      { scope: 'dynamic' },
    );
    if (removed) {
      await this.deleteApkArtifact(removed.storageType, removed.storagePath);
    }
    return removed;
  }
}
