import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import zlib from 'node:zlib';
import express, { type NextFunction, type Request, type RequestHandler, type Response } from 'express';
import {
  extractNovelStudyGuideFromText,
  generateCooperativeAssignmentQuestions,
  generateCooperativeTutorialReply,
  generateGeneralClassAiReply,
  generatePersonalTutorReply,
  generateStepByStepBreakdown,
  getAiAvailability,
} from './server/ai.ts';
import {
  addDaysToDateKey,
  buildAdminStudentAnalyticsReport,
  buildCombinationKey,
  buildDailyBrainstormingMcqSession,
  buildLearningAnalytics,
  buildMockCoverageReport,
  buildStudentLearningActivities,
  buildStudyPlan,
  computeReadingStats,
  ensureMockPaperForCombination,
  finalizeStaleReadingSessions,
  formatStepByStepExplanation,
  getActiveSessionElapsedSeconds,
  getLagosClock,
  getPaperSubjectCounts,
  getSaturdayWeekKey,
  getTimetableForDay,
  gradeAndPublishBrainstormingSession,
  gradeMockAttempt,
  isProactiveStudyReminder,
  isStudentAccessExpired,
  MOCK_SCORING_NOTICE,
  orderSubjectIdsEnglishFirst,
  publishSundayBiblePassageToGeneralClass,
  pushNotification,
  rebuildMockPaperQuestions,
  recordPeerActivityEvent,
  recordQuestionOutcomesForUser,
  sanitizeBrainstormingSessionForUser,
  selectAdaptivePracticeQuestions,
  selectSundayBiblePassage,
  validateUtmeCombination,
  WEEKLY_GENERAL_TIMETABLE,
} from './server/logic.ts';
import { getPreviousStudySubjectSlot } from './server/revision-seed.ts';
import { getEmailDeliveryStatus, sendPasswordResetEmail } from './server/mailer.ts';
import { startBackendScheduler, triggerTutorialNow } from './server/scheduler.ts';
import {
  buildClearSessionCookieHeader,
  buildSessionCookieHeader,
  generateReadableAccessCode,
  generateRecoveryCode,
  hashAccessCode,
  hashPassword,
  isRequestHttps,
  parseCookies,
  sanitizeHttpUrl,
  sanitizeWhatsappNumber,
  signToken,
  timingSafeEqualString,
  verifyPassword,
  verifyToken,
} from './server/security.ts';
import type { StoredUser } from './server/seed.ts';
import {
  LiftOffStore,
  normalizeEmail,
  StoreError,
  syncChannelMemberships,
} from './server/store.ts';
import type {
  AdaptivePracticeMode,
  AnnouncementCategory,
  AppReleaseRecord,
  FlashcardMasteryStatus,
  MockQuestionSourceLabel,
  MockQuestionVerificationStatus,
  OfflineSyncAction,
  RevisionItemType,
  UserProfile,
} from './src/types/app.ts';

interface AuthenticatedRequest extends Request {
  authUser?: {
    id: string;
    role: 'student' | 'admin';
    jti: string;
  };
}

export const app = express();
app.set('trust proxy', 1);

function buildStaticAllowedOrigins(): Set<string> {
  const allowed = new Set<string>([
    'https://localhost',
    'http://localhost',
    'capacitor://localhost',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
  ]);
  const rawList = [process.env.APP_URL, ...(process.env.CORS_ALLOWED_ORIGINS || '').split(',')];
  for (const item of rawList) {
    const trimmed = typeof item === 'string' ? item.trim() : '';
    if (!trimmed) continue;
    try {
      allowed.add(new URL(trimmed).origin);
    } catch {
      if (/^[a-zA-Z]+:\/\/[^/\s]+$/.test(trimmed)) {
        allowed.add(trimmed);
      }
    }
  }
  return allowed;
}

const staticAllowedOrigins = buildStaticAllowedOrigins();

function isOriginAllowed(origin: string, req: Request): boolean {
  if (staticAllowedOrigins.has(origin)) return true;
  try {
    const originHost = new URL(origin).host;
    const forwardedHosts = String(req.headers['x-forwarded-host'] || '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean);
    const candidateHosts = new Set([req.headers.host, ...forwardedHosts].filter(Boolean));
    return candidateHosts.has(originHost);
  } catch {
    return false;
  }
}

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && isOriginAllowed(origin, req)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-Requested-With,If-None-Match');
    res.setHeader('Access-Control-Expose-Headers', 'ETag');
  }
  if (req.method === 'OPTIONS') {
    if (origin && !isOriginAllowed(origin, req)) {
      res.status(403).json({ error: 'Origin not permitted.' });
      return;
    }
    res.status(204).end();
    return;
  }
  next();
});

app.use(express.json({ limit: '3mb' }));

// Non-blocking fast gzip/deflate compression for the Node.js host.
// Cloudflare Workers owns HTTP response encoding; bypass custom zlib/buffer responses there.
app.use((req, res, next) => {
  if (process.env.LIFTOFF_RUNTIME === 'cloudflare' || req.path.endsWith('/download')) {
    next();
    return;
  }
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const useGzip = /\bgzip\b/i.test(acceptEncoding);
  const useDeflate = !useGzip && /\bdeflate\b/i.test(acceptEncoding);
  if (!useGzip && !useDeflate) {
    next();
    return;
  }

  res.json = ((body: unknown) => {
    if (res.headersSent) return res;
    const jsonStr = JSON.stringify(body) ?? 'null';
    const rawBytes = Buffer.byteLength(jsonStr, 'utf8');
    if (rawBytes < 1024) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.send(jsonStr);
    }
    const buf = Buffer.from(jsonStr, 'utf8');
    const sendCompressed = (err: Error | null, compressed: Buffer) => {
      if (res.headersSent) return;
      if (err) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.send(buf);
        return;
      }
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Encoding', useGzip ? 'gzip' : 'deflate');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Content-Length', String(compressed.length));
      res.send(compressed);
    };

    // Compress large payloads asynchronously to keep the event loop responsive during parallel loads
    if (rawBytes >= 64 * 1024) {
      if (useGzip) {
        zlib.gzip(buf, { level: 1 }, sendCompressed);
      } else {
        zlib.deflate(buf, { level: 1 }, sendCompressed);
      }
      return res;
    }

    const compressed = useGzip
      ? zlib.gzipSync(buf, { level: 1 })
      : zlib.deflateSync(buf, { level: 1 });
    sendCompressed(null, compressed);
    return res;
  }) as typeof res.json;

  next();
});

export const store = new LiftOffStore();
const largeJsonParser = express.json({ limit: '10mb' });

interface CachedResponseEntry {
  version: string;
  etag: string;
  raw: Buffer;
  gzip: Buffer | null;
  deflate: Buffer | null;
}

const responseCache = new Map<string, CachedResponseEntry>();
let cachedCoverageVersion = -1;
let cachedCoverageReport: ReturnType<typeof buildMockCoverageReport> | null = null;

function getCachedMockCoverageReport(state: Awaited<ReturnType<LiftOffStore['loadState']>>) {
  const cv = store.getContentVersion();
  if (cachedCoverageReport && cachedCoverageVersion === cv) {
    return cachedCoverageReport;
  }
  const report = buildMockCoverageReport(state);
  cachedCoverageReport = report;
  cachedCoverageVersion = cv;
  return report;
}

function compressBufferAsync(buf: Buffer, encoding: 'gzip' | 'deflate', level: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const cb = (err: Error | null, out: Buffer) => (err ? reject(err) : resolve(out));
    if (encoding === 'gzip') {
      zlib.gzip(buf, { level }, cb);
    } else {
      zlib.deflate(buf, { level }, cb);
    }
  });
}

async function sendCachedJson(
  req: Request,
  res: Response,
  cacheKey: string,
  version: string | number,
  buildPayload: () => unknown | Promise<unknown>,
  cacheControl = 'private, no-cache',
): Promise<void> {
  const versionStr = String(version);
  const etag = `W/"${cacheKey}-v${versionStr}"`;

  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('ETag', etag);

  // Always return the JSON body. Native Android WebViews can surface a revalidated
  // 304 response without its cached body, which apiRequest then parses as an empty object.
  // The in-memory response cache below still avoids rebuilding expensive payloads.

  let entry = responseCache.get(cacheKey);
  if (!entry || entry.version !== versionStr) {
    const payload = await buildPayload();
    const raw = Buffer.from(JSON.stringify(payload) ?? 'null', 'utf8');
    entry = {
      version: versionStr,
      etag,
      raw,
      gzip: null,
      deflate: null,
    };
    responseCache.set(cacheKey, entry);
  }

  // On Workers, send a normal Express JSON response. Avoid manually setting
  // Content-Encoding/Length or passing a Buffer through the Node HTTP bridge;
  // the platform handles transport encoding and response framing.
  if (process.env.LIFTOFF_RUNTIME === 'cloudflare') {
    res.json(JSON.parse(entry.raw.toString('utf8')));
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const useGzip = /\bgzip\b/i.test(acceptEncoding);
  const useDeflate = !useGzip && /\bdeflate\b/i.test(acceptEncoding);

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (entry.raw.length >= 1024 && (useGzip || useDeflate)) {
    if (useGzip) {
      if (!entry.gzip) {
        const level = entry.raw.length >= 100 * 1024 ? 4 : 1;
        entry.gzip = await compressBufferAsync(entry.raw, 'gzip', level);
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Content-Length', String(entry.gzip.length));
      res.send(entry.gzip);
      return;
    }
    if (!entry.deflate) {
      const level = entry.raw.length >= 100 * 1024 ? 4 : 1;
      entry.deflate = await compressBufferAsync(entry.raw, 'deflate', level);
    }
    res.setHeader('Content-Encoding', 'deflate');
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('Content-Length', String(entry.deflate.length));
    res.send(entry.deflate);
    return;
  }

  res.setHeader('Content-Length', String(entry.raw.length));
  res.send(entry.raw);
}

let cachedNovelBaseVersion = -1;
let cachedNovelBaseJson: { novel: unknown; novelQuestionCount: number } | null = null;

function getCachedNovelBase(state: Awaited<ReturnType<LiftOffStore['loadState']>>) {
  const cv = store.getContentVersion();
  if (cachedNovelBaseJson && cachedNovelBaseVersion === cv) {
    return cachedNovelBaseJson;
  }
  const novelQuestionCount = state.mockQuestions.filter(
    (q) =>
      q.isApproved &&
      (Boolean(q.isPrescribedNovel) || /wounds\s+to\s+wings/i.test(q.topic || '')),
  ).length;
  cachedNovelBaseJson = {
    novel: state.prescribedNovel,
    novelQuestionCount,
  };
  cachedNovelBaseVersion = cv;
  return cachedNovelBaseJson;
}

// Sliding-window rate limiter
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) return false;
  bucket.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function normalizePhoneForms(raw: string): Set<string> {
  const digits = raw.replace(/\D/g, '');
  const forms = new Set<string>();
  if (digits.length < 7) return forms;
  forms.add(digits);
  if (digits.startsWith('2340') && digits.length === 14) {
    forms.add(digits.slice(3));
    forms.add(digits.slice(4));
  } else if (digits.startsWith('234') && digits.length === 13) {
    forms.add(`0${digits.slice(3)}`);
    forms.add(digits.slice(3));
  } else if (digits.startsWith('0') && digits.length === 11) {
    forms.add(digits.slice(1));
    forms.add(`234${digits.slice(1)}`);
  } else if (digits.length === 10 && /^[789]/.test(digits)) {
    forms.add(`0${digits}`);
    forms.add(`234${digits}`);
  }
  return forms;
}

function phonesMatch(a: string, b: string): boolean {
  const formsA = normalizePhoneForms(a);
  const formsB = normalizePhoneForms(b);
  if (formsA.size === 0 || formsB.size === 0) return false;
  for (const form of formsA) {
    if (formsB.has(form)) return true;
  }
  return false;
}

function maskEmail(email: string): string {
  const at = email.indexOf('@');
  if (at <= 0) return '***';
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return `${local[0]}***@${domain}`;
}

function setAuthCookie(res: Response, req: Request, token: string) {
  res.setHeader('Set-Cookie', buildSessionCookieHeader(token, isRequestHttps(req), 7 * 24 * 60 * 60));
}

async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies.liftoff_session || null;
  const token = bearerToken || cookieToken;

  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  // CSRF defense for cookie-only state-changing requests
  if (!bearerToken && cookieToken && req.method !== 'GET' && req.method !== 'HEAD') {
    const requestedWith = req.headers['x-requested-with'];
    const origin = req.headers.origin;
    const forwardedHosts = String(req.headers['x-forwarded-host'] || '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean);
    const candidateHosts = new Set([req.headers.host, ...forwardedHosts].filter(Boolean));
    if (process.env.APP_URL) {
      try {
        candidateHosts.add(new URL(process.env.APP_URL).host);
      } catch {
        // Ignore malformed APP_URL
      }
    }
    const originHost = origin
      ? (() => {
          try {
            return new URL(origin).host;
          } catch {
            return '';
          }
        })()
      : '';
    const sameOrigin = Boolean(originHost && candidateHosts.has(originHost));
    if (!sameOrigin && requestedWith !== 'LiftOff') {
      res.status(403).json({ error: 'Cross-site request blocked.' });
      return;
    }
  }

  const payload = verifyToken(token);
  if (!payload || payload.purpose !== 'session' || !payload.role) {
    res.status(401).json({ error: 'Session is invalid or has expired.' });
    return;
  }
  if (await store.isTokenRevoked(payload.jti)) {
    res.status(401).json({ error: 'Session has been logged out.' });
    return;
  }
  if (payload.role === 'student') {
    try {
      const state = await store.loadState();
      const student = await store.findUserById(payload.sub);
      if (!student || student.role !== 'student') {
        res.status(401).json({ error: 'Account not found.' });
        return;
      }
      const allowWhileExpired =
        req.path === '/api/auth/me' ||
        req.path === '/api/auth/logout' ||
        req.path === '/api/auth/renew-access';
      if (!allowWhileExpired && isStudentAccessExpired(student, state)) {
        res.status(403).json({
          error:
            'Your 1-month student access has expired. Enter a new access code from the administrator to continue.',
          code: 'ACCESS_EXPIRED',
        });
        return;
      }
    } catch (err) {
      if (err instanceof StoreError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Unable to verify account access.' });
      return;
    }
  }

  req.authUser = {
    id: payload.sub,
    role: payload.role,
    jti: payload.jti,
  };
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.authUser || req.authUser.role !== 'admin') {
    res.status(403).json({ error: 'Administrator privileges required.' });
    return;
  }
  next();
}

function toPublicProfile(user: StoredUser, accessExpired = false): UserProfile {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    selectedSubjectIds: user.selectedSubjectIds ?? [],
    subjectsLocked: Boolean(user.subjectsLocked),
    pendingSubjectChangeRequest: user.pendingSubjectChangeRequest ?? null,
    availableReadingMinutes: user.availableReadingMinutes ?? 180,
    preferredReadingTimes: user.preferredReadingTimes ?? ['16:00', '20:30'],
    notificationsEnabled: Boolean(user.notificationsEnabled),
    showOnLeaderboard: user.showOnLeaderboard ?? true,
    communityDisplayMode: user.communityDisplayMode === 'first_name_only' ? 'first_name_only' : 'full_name',
    accessActivatedAt: user.accessActivatedAt ?? null,
    accessExpiresAt: user.accessExpiresAt ?? null,
    accessExpired: user.role === 'student' ? accessExpired : false,
    createdAt: user.createdAt,
  };
}

function formatBackendStorageError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : '';
  const errObj = err && typeof err === 'object' ? (err as Record<string, unknown>) : {};
  const code = String(errObj.code || '');
  const details = String(errObj.details || '');
  const hint = String(errObj.hint || '');

  if (/<!doctype html>|<html/i.test(raw) || /unexpected token '<'/i.test(raw)) {
    return 'Supabase URL is pointing to Supabase Studio dashboard instead of the REST API. In your environment variables, ensure SUPABASE_URL uses your project API base URL (e.g. https://your-project.supabase.co) and not the dashboard URL (app.supabase.com).';
  }

  // PostgreSQL error code 42P01: undefined_table
  if (code === '42P01' || /app_documents.*does not exist|relation "public\.app_documents" does not exist/i.test(raw)) {
    return 'Supabase table "app_documents" is missing. Open Supabase SQL Editor, run supabase/schema.sql, and try again.';
  }

  // PostgreSQL error code 42501: insufficient_privilege (RLS or missing grants)
  if (code === '42501' || /row-level security|permission denied|policy/i.test(raw)) {
    return `Supabase permission denied (Code ${code || '42501'}: ${details || hint || raw}). Ensure SUPABASE_SERVICE_ROLE_KEY on your backend host is the service_role secret key (not the anon key) and RLS policies allow access.`;
  }

  if (/invalid api key|jwt|fetch failed|enotfound|econnrefused|timed out/i.test(raw)) {
    return `Backend cannot connect to Supabase (Code: ${code || 'network'}). Verify SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on your backend host.`;
  }

  if (/EROFS|EACCES|EPERM|read-only/i.test(raw)) {
    return 'Backend storage directory is read-only. Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on your backend host.';
  }

  if (err instanceof StoreError && raw) {
    return `${raw}${code ? ` (Postgres Code ${code})` : ''}`;
  }
  return fallback;
}

// ==========================================
// HEALTH, PUBLIC & ACCESS-CODE GATE ROUTES
// ==========================================

app.get('/api/health', async (_req, res) => {
  let databaseReady = true;
  let databaseIssue: string | null = null;
  try {
    await store.loadState();
  } catch (err) {
    databaseReady = false;
    databaseIssue = formatBackendStorageError(err, 'Backend storage could not be initialized.');
    console.error('[LiftOff Healthcheck] Storage check failed:', err);
  }
  res.status(databaseReady ? 200 : 503).json({
    ok: databaseReady,
    service: 'liftoff-academy-api',
    storageMode: store.isSupabaseMode() ? 'supabase' : 'local',
    databaseReady,
    databaseIssue,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/public/config', async (_req, res) => {
  try {
    const settings = await store.getSettings();
    const isWhatsappConfigured =
      !settings.whatsappGroupLink.includes('PLACEHOLDER') &&
      settings.adminWhatsappNumber !== 'PLACEHOLDER_ADMIN_NUMBER';
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json({
      whatsappGroupLink: settings.whatsappGroupLink,
      adminWhatsappNumber: settings.adminWhatsappNumber,
      academyTagline: settings.academyTagline,
      jambExamDate: settings.jambExamDate,
      jambExamWindowStart: settings.jambExamWindowStart ?? null,
      jambExamWindowEnd: settings.jambExamWindowEnd ?? null,
      jambExamLabel: settings.jambExamLabel || '2027 JAMB UTME Examination Window',
      mockScoringConfig: settings.mockScoringConfig,
      aiTutorEnabled: true,
      cooperativeTutorialsEnabled: settings.cooperativeTutorialsEnabled,
      mockClosingPolicy: settings.mockClosingPolicy,
      isWhatsappConfigured,
      supabaseConfigured: store.isSupabaseMode(),
      aiApiKeyConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  } catch (err) {
    console.error('[LiftOff API] /api/public/config failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Unable to load academy configuration.'),
    });
  }
});

app.post('/api/access/verify', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`verify:${ip}`, 15, 60_000)) {
    res.status(429).json({ error: 'Too many verification attempts. Please wait a minute and try again.' });
    return;
  }

  const rawCode = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  if (!rawCode || rawCode.length < 4 || rawCode.length > 48) {
    res.status(400).json({ error: 'Please enter a valid access code.' });
    return;
  }

  try {
    const codeHash = hashAccessCode(rawCode);
    const codeRecord = await store.findAccessCodeByHash(codeHash);

    if (!codeRecord || !codeRecord.isActive) {
      res.status(403).json({
        error: 'Access code is invalid or inactive. Contact the administrator on WhatsApp.',
      });
      return;
    }

    if (codeRecord.expiresAt && new Date(codeRecord.expiresAt).getTime() <= Date.now()) {
      res.status(403).json({
        error: 'This access code has expired. Request a new code from the administrator.',
      });
      return;
    }

    if (codeRecord.usesCount >= codeRecord.maxUses) {
      res.status(403).json({ error: 'This access code has already reached its usage limit.' });
      return;
    }

    const verificationToken = signToken(
      {
        sub: 'pending-registration',
        purpose: 'access_verification',
        codeId: codeRecord.id,
      },
      30 * 60,
    );

    res.json({
      valid: true,
      verificationToken,
      codeLabel: codeRecord.label,
      remainingUses: codeRecord.maxUses - codeRecord.usesCount,
    });
  } catch (err) {
    console.error('[LiftOff API] /api/access/verify failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Could not verify access code.'),
    });
  }
});

// ==========================================
// STUDENT AUTHENTICATION & RECOVERY
// ==========================================

app.post('/api/auth/register', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`reg:${ip}`, 10, 60_000)) {
    res.status(429).json({ error: 'Too many registration requests. Please wait shortly.' });
    return;
  }

  const verificationToken =
    typeof req.body?.verificationToken === 'string' ? req.body.verificationToken.trim() : '';
  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  const tokenPayload = verifyToken(verificationToken);
  if (!tokenPayload || tokenPayload.purpose !== 'access_verification' || !tokenPayload.codeId) {
    res.status(403).json({ error: 'Access code verification is required before creating an account.' });
    return;
  }

  if (fullName.length < 2 || fullName.length > 80) {
    res.status(400).json({ error: 'Please enter your full name (2–80 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (phone.length < 7 || phone.length > 20) {
    res.status(400).json({ error: 'Please enter a valid WhatsApp / phone number.' });
    return;
  }
  if (password.length < 8 || password.length > 128) {
    res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    return;
  }

  try {
    const passwordHash = hashPassword(password);
    const createdUser = await store.registerStudentWithCode({
      codeId: tokenPayload.codeId,
      fullName,
      email,
      phone,
      passwordHash,
    });

    const sessionToken = signToken(
      {
        sub: createdUser.id,
        role: 'student',
        purpose: 'session',
      },
      7 * 24 * 60 * 60,
    );

    setAuthCookie(res, req, sessionToken);
    res.status(201).json({
      token: sessionToken,
      user: toPublicProfile(createdUser),
    });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Registration failed.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`login:${ip}`, 15, 60_000)) {
    res.status(429).json({ error: 'Too many login attempts. Please wait a minute.' });
    return;
  }

  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  try {
    let candidates = await store.findUsersByEmail(email);
    let user = candidates.find((candidate) => verifyPassword(password, candidate.passwordHash)) ?? null;

    // Self-heal once from remote auth overrides / runtime users if RAM cache is stale
    if (!user && store.isSupabaseMode()) {
      candidates = await store.refreshUsersAuthFromRemote(email);
      user = candidates.find((candidate) => verifyPassword(password, candidate.passwordHash)) ?? null;
    }

    if (!user) {
      console.warn('[LiftOff Auth] Login failed:', {
        email: maskEmail(email),
        reason: candidates.length === 0 ? 'no_user' : 'hash_mismatch',
        matches: candidates.length,
      });
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    if (user.role === 'student') {
      // Lightweight in-memory login timestamp & peer event update (never triggers a full Supabase load)
      store.recordLoginIfLoaded(user.id);
    }

    const sessionToken = signToken(
      {
        sub: user.id,
        role: user.role,
        purpose: 'session',
      },
      7 * 24 * 60 * 60,
    );

    const expiryMs = user.accessExpiresAt ? Date.parse(user.accessExpiresAt) : NaN;
    const accessExpired =
      user.role === 'student' && Number.isFinite(expiryMs) && expiryMs <= Date.now();
    setAuthCookie(res, req, sessionToken);
    res.json({
      token: sessionToken,
      user: toPublicProfile(user, accessExpired),
    });
  } catch (err) {
    console.error('[LiftOff API] /api/auth/login failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Unable to sign in.'),
    });
  }
});

app.post('/api/auth/recover/request', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`rec:${ip}`, 15, 60_000)) {
    res.status(429).json({ error: 'Too many recovery requests. Please wait shortly.' });
    return;
  }

  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';

  if (!email || !email.includes('@')) {
    res.status(400).json({ error: 'Enter your registered student email address.' });
    return;
  }
  if (!checkRateLimit(`rec-email:${email}`, 5, 60_000)) {
    res.status(429).json({ error: 'Too many reset code requests for this email. Please wait a minute.' });
    return;
  }

  try {
    let candidates = await store.findUsersByEmail(email);
    let studentMatches = candidates.filter((u) => u.role === 'student');
    if (studentMatches.length === 0 && store.isSupabaseMode()) {
      candidates = await store.refreshUsersAuthFromRemote(email);
      studentMatches = candidates.filter((u) => u.role === 'student');
    }

    const emailStatus = getEmailDeliveryStatus();
    if (emailStatus.configured) {
      if (studentMatches.length > 0) {
        const recoveryCode = generateRecoveryCode();
        const nowIso = new Date().toISOString();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
        const codeHash = hashAccessCode(recoveryCode);
        const targetStudent = studentMatches[studentMatches.length - 1];

        for (const st of studentMatches) {
          await store.updateUserRecovery(st.id, {
            recoveryCodeHash: codeHash,
            recoveryExpiresAt: expiresAt,
            recoveryRequestedAt: nowIso,
          });
        }

        const mailRes = await sendPasswordResetEmail({
          toEmail: targetStudent.email,
          studentName: targetStudent.fullName,
          recoveryCode,
          expiresMinutes: 60,
        });
        if (!mailRes.sent) {
          console.error('[LiftOff API] Password reset email failed:', {
            email: maskEmail(email),
            reason: mailRes.reason,
          });
          res.status(503).json({
            error:
              'Could not deliver the reset email right now. Please try again in a moment or message the administrator.',
          });
          return;
        }
      }

      res.json({
        requested: true,
        deliveryMethod: 'email',
        emailSent: true,
        message:
          'If a student account matches that email, a 6-digit password reset code has been sent to your email inbox. Check your inbox (and spam folder) and enter the code below within 60 minutes.',
      });
      return;
    }

    // Fallback when automated email delivery is not yet configured on server:
    // keep WhatsApp admin ticket request intact.
    const fallbackUser = phone
      ? studentMatches.find((u) => phonesMatch(u.phone, phone)) ?? studentMatches[0]
      : studentMatches[0];
    if (fallbackUser) {
      await store.updateUserRecovery(fallbackUser.id, {
        recoveryRequestedAt: new Date().toISOString(),
      });
    }
    res.json({
      requested: true,
      deliveryMethod: 'admin_fallback',
      emailSent: false,
      message:
        'Automated email sending is not configured on the server yet. If your email matches a student account, your request was logged — message the administrator on WhatsApp to receive your 6-digit code.',
    });
  } catch (err) {
    console.error('[LiftOff API] /api/auth/recover/request failed:', err);
    res.status(500).json({ error: 'Could not process recovery request.' });
  }
});

app.post('/api/auth/recover/confirm', async (req, res) => {
  const ip = getClientIp(req);
  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  if (
    !checkRateLimit(`recconf:${ip}:${email || 'unknown'}`, 10, 60_000) ||
    !checkRateLimit(`recconf-ip:${ip}`, 40, 60_000)
  ) {
    res.status(429).json({ error: 'Too many attempts. Please wait a minute.' });
    return;
  }

  const rawCodeInput =
    typeof req.body?.recoveryCode === 'string'
      ? req.body.recoveryCode
      : typeof req.body?.pin === 'string'
        ? req.body.pin
        : typeof req.body?.code === 'string'
          ? req.body.code
          : '';
  const rawRecoveryCode = rawCodeInput.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  const digitRecoveryCode = rawRecoveryCode.replace(/\D/g, '');
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

  if (!email || (!rawRecoveryCode && !digitRecoveryCode) || newPassword.length < 8) {
    res.status(400).json({
      error: 'Email, 6-digit recovery code, and a new password (8+ characters) are required.',
    });
    return;
  }

  const matchStudentRecovery = (list: StoredUser[]) => {
    const rawHash = rawRecoveryCode.length > 0 ? hashAccessCode(rawRecoveryCode) : null;
    const digitHash = digitRecoveryCode.length > 0 ? hashAccessCode(digitRecoveryCode) : null;
    let expiredMatch: StoredUser | null = null;
    let hasAnyStudent = false;
    let hasAnyHash = false;

    for (const candidate of list) {
      if (candidate.role !== 'student') continue;
      hasAnyStudent = true;
      if (!candidate.recoveryCodeHash) continue;
      hasAnyHash = true;
      const rawMatches = rawHash ? timingSafeEqualString(rawHash, candidate.recoveryCodeHash) : false;
      const digitMatches = digitHash ? timingSafeEqualString(digitHash, candidate.recoveryCodeHash) : false;
      if (!rawMatches && !digitMatches) continue;
      const expMs = candidate.recoveryExpiresAt ? Date.parse(candidate.recoveryExpiresAt) : NaN;
      if (Number.isFinite(expMs) && expMs > Date.now()) {
        return { matched: candidate, expiredMatch: null, hasAnyStudent, hasAnyHash };
      }
      expiredMatch = candidate;
    }
    return { matched: null, expiredMatch, hasAnyStudent, hasAnyHash };
  };

  try {
    let candidates = await store.findUsersByEmail(email);
    let check = matchStudentRecovery(candidates);

    // Self-heal once from remote auth overrides / runtime users if PIN was issued on another instance
    if (!check.matched && store.isSupabaseMode()) {
      candidates = await store.refreshUsersAuthFromRemote(email);
      check = matchStudentRecovery(candidates);
    }

    if (check.matched) {
      await store.updateUserRecovery(check.matched.id, {
        passwordHash: hashPassword(newPassword),
        recoveryCodeHash: null,
        recoveryExpiresAt: null,
        recoveryRequestedAt: null,
      });
      res.json({ recovered: true, message: 'Password updated. You may now sign in.' });
      return;
    }

    if (check.expiredMatch) {
      console.warn('[LiftOff Auth] Recovery confirm failed:', {
        email: maskEmail(email),
        reason: 'pin_expired',
      });
      res.status(400).json({
        error: 'This recovery code has expired. Ask the administrator for a new 6-digit code.',
      });
      return;
    }

    console.warn('[LiftOff Auth] Recovery confirm failed:', {
      email: maskEmail(email),
      reason: !check.hasAnyStudent
        ? 'no_student'
        : !check.hasAnyHash
          ? 'no_recovery_code'
          : 'pin_mismatch',
    });
    res.status(400).json({ error: 'Recovery code is invalid or expired.' });
    return;
  } catch (err) {
    console.error('[LiftOff API] /api/auth/recover/confirm failed:', err);
    res.status(500).json({ error: 'Could not reset password.' });
  }
});

app.get('/api/auth/me', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const authUser = req.authUser!;
    const cookies = parseCookies(req.headers.cookie);
    const authHeader = req.headers.authorization;
    const activeToken =
      (authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null) ||
      cookies.liftoff_session ||
      undefined;
    if (authUser.id === 'env-admin' && authUser.role === 'admin') {
      res.json({
        token: activeToken,
        user: {
          id: 'env-admin',
          fullName: 'LiftOff Administrator',
          email: 'admin@liftoff.local',
          phone: '',
          role: 'admin',
          selectedSubjectIds: [],
          subjectsLocked: false,
          availableReadingMinutes: 180,
          preferredReadingTimes: ['16:00', '20:30'],
          notificationsEnabled: false,
          createdAt: new Date().toISOString(),
        },
      });
      return;
    }
    const state = await store.loadState();
    let user = state.users.find((u) => u.id === authUser.id);
    if (!user && store.isSupabaseMode()) {
      await store.refreshUsersAuthFromRemote();
      user = state.users.find((u) => u.id === authUser.id);
    }
    if (!user) {
      res.status(401).json({ error: 'Account not found.' });
      return;
    }
    const accessExpired = isStudentAccessExpired(user, state);
    res.json({ token: activeToken, user: toPublicProfile(user, accessExpired) });
  } catch {
    res.status(500).json({ error: 'Unable to fetch user profile.' });
  }
});

app.post('/api/auth/renew-access', requireAuth, async (req: AuthenticatedRequest, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`renew:${ip}`, 15, 60_000)) {
    res.status(429).json({ error: 'Too many renewal attempts. Please wait a minute.' });
    return;
  }

  if (req.authUser!.role !== 'student') {
    res.status(403).json({ error: 'Only student accounts require access code renewal.' });
    return;
  }

  const rawCode = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  if (!rawCode || rawCode.length < 4 || rawCode.length > 48) {
    res.status(400).json({ error: 'Please enter a valid access code.' });
    return;
  }

  try {
    const codeHash = hashAccessCode(rawCode);
    const codeRecord = await store.findAccessCodeByHash(codeHash);

    if (!codeRecord || !codeRecord.isActive) {
      res.status(403).json({
        error: 'Access code is invalid or inactive. Contact the administrator on WhatsApp.',
      });
      return;
    }

    if (codeRecord.expiresAt && new Date(codeRecord.expiresAt).getTime() <= Date.now()) {
      res.status(403).json({
        error: 'This access code has expired. Request a new code from the administrator.',
      });
      return;
    }

    if (codeRecord.usesCount >= codeRecord.maxUses) {
      res.status(403).json({ error: 'This access code has already reached its usage limit.' });
      return;
    }

    const updatedUser = await store.renewStudentWithCode({
      userId: req.authUser!.id,
      codeId: codeRecord.id,
    });

    res.json({ user: toPublicProfile(updatedUser, false) });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not renew student access.' });
  }
});

app.post('/api/auth/logout', requireAuth, async (req: AuthenticatedRequest, res) => {
  await store.revokeToken(req.authUser!.jti);
  res.setHeader('Set-Cookie', buildClearSessionCookieHeader(isRequestHttps(req)));
  res.json({ ok: true });
});

// ==========================================
// STAGE 1: SUBJECT CATALOG & ACADEMIC SETUP
// ==========================================

app.get('/api/subjects/catalog', requireAuth, async (req, res) => {
  try {
    await sendCachedJson(
      req,
      res,
      'subjects-catalog',
      store.getContentVersion(),
      async () => ({ subjects: await store.listSubjects() }),
      'private, max-age=120, stale-while-revalidate=300',
    );
  } catch {
    res.status(500).json({ error: 'Unable to load JAMB subject catalog.' });
  }
});

app.post('/api/student/academic-setup', requireAuth, async (req: AuthenticatedRequest, res) => {
  const subjectIdsRaw = Array.isArray(req.body?.subjectIds) ? req.body.subjectIds : [];
  const availableReadingMinutes = Number(req.body?.availableReadingMinutes ?? 180);
  const preferredReadingTimesRaw = Array.isArray(req.body?.preferredReadingTimes)
    ? req.body.preferredReadingTimes
    : ['16:00', '20:30'];

  try {
    const updatedUser = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      if (user.subjectsLocked && user.selectedSubjectIds.length === 4) {
        throw new StoreError(
          'Your 4-subject combination is locked. Request an administrator correction if needed.',
          403,
        );
      }

      const validation = validateUtmeCombination(state.subjects, subjectIdsRaw);
      if (!validation.ok) {
        throw new StoreError(validation.error, 400);
      }

      user.selectedSubjectIds = validation.subjectIds;
      user.subjectsLocked = true;
      user.availableReadingMinutes = Math.max(
        180,
        Number.isFinite(availableReadingMinutes) ? Math.round(availableReadingMinutes) : 180,
      );
      user.preferredReadingTimes = preferredReadingTimesRaw
        .filter((t: unknown): t is string => typeof t === 'string' && /^\d{2}:\d{2}$/.test(t))
        .slice(0, 4);
      if (user.preferredReadingTimes.length === 0) {
        user.preferredReadingTimes = ['16:00', '20:30'];
      }
      syncChannelMemberships(state);
      return user;
    });

    res.json({ user: toPublicProfile(updatedUser) });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to save academic setup.' });
  }
});

app.post('/api/student/subject-change-request', requireAuth, async (req: AuthenticatedRequest, res) => {
  const requestedIds = Array.isArray(req.body?.subjectIds) ? req.body.subjectIds : [];

  try {
    const updated = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      const validation = validateUtmeCombination(state.subjects, requestedIds);
      if (!validation.ok) {
        throw new StoreError(validation.error, 400);
      }
      user.pendingSubjectChangeRequest = validation.subjectIds;
      return user;
    });
    res.json({ user: toPublicProfile(updated) });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to submit correction request.' });
  }
});

app.patch('/api/student/preferences', requireAuth, async (req: AuthenticatedRequest, res) => {
  const preferredReadingTimesRaw = Array.isArray(req.body?.preferredReadingTimes)
    ? req.body.preferredReadingTimes
    : undefined;
  const notificationsEnabled =
    typeof req.body?.notificationsEnabled === 'boolean' ? req.body.notificationsEnabled : undefined;
  const availableReadingMinutes =
    req.body?.availableReadingMinutes !== undefined ? Number(req.body.availableReadingMinutes) : undefined;
  const showOnLeaderboard =
    typeof req.body?.showOnLeaderboard === 'boolean' ? req.body.showOnLeaderboard : undefined;
  const communityDisplayMode =
    req.body?.communityDisplayMode === 'first_name_only' || req.body?.communityDisplayMode === 'full_name'
      ? req.body.communityDisplayMode
      : undefined;

  try {
    const updated = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      if (preferredReadingTimesRaw) {
        const clean = preferredReadingTimesRaw.filter(
          (t: unknown): t is string => typeof t === 'string' && /^\d{2}:\d{2}$/.test(t),
        );
        if (clean.length > 0) user.preferredReadingTimes = clean.slice(0, 4);
      }
      if (notificationsEnabled !== undefined) {
        user.notificationsEnabled = notificationsEnabled;
      }
      if (availableReadingMinutes !== undefined && Number.isFinite(availableReadingMinutes)) {
        user.availableReadingMinutes = Math.max(180, Math.round(availableReadingMinutes));
      }
      if (showOnLeaderboard !== undefined) {
        user.showOnLeaderboard = showOnLeaderboard;
      }
      if (communityDisplayMode !== undefined) {
        user.communityDisplayMode = communityDisplayMode;
      }
      if (user.notificationsEnabled) {
        const clock = getLagosClock();
        if (clock.dayOfWeekIndex === 0) {
          publishSundayBiblePassageToGeneralClass(state, clock);
        }
      }
      return user;
    });
    res.json({ user: toPublicProfile(updated) });
  } catch {
    res.status(500).json({ error: 'Unable to update preferences.' });
  }
});

// ==========================================
// STUDENT DASHBOARD, LESSONS & STAGE 2 PLANNER / READING TIMER
// ==========================================

app.get('/api/student/dashboard', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const user = state.users.find((u) => u.id === userId);
    const clock = getLagosClock();
    const isSunday = clock.dayOfWeekIndex === 0;

    const selectedIds = user && user.role === 'student' && user.selectedSubjectIds.length === 4
      ? new Set(user.selectedSubjectIds)
      : null;

    const filteredSubjects = selectedIds
      ? state.subjects.filter((s) => selectedIds.has(s.id))
      : state.subjects;

    const completedSet = new Set<string>();
    for (const p of state.lessonProgress) {
      if (p.userId === userId) completedSet.add(p.lessonId);
    }

    const lessonCountBySubject = new Map<string, number>();
    const completedCountBySubject = new Map<string, number>();
    for (const l of state.lessons) {
      lessonCountBySubject.set(l.subjectId, (lessonCountBySubject.get(l.subjectId) ?? 0) + 1);
      if (completedSet.has(l.id)) {
        completedCountBySubject.set(l.subjectId, (completedCountBySubject.get(l.subjectId) ?? 0) + 1);
      }
    }

    const enrichedSubjects = [...filteredSubjects]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((subj) => ({
        ...subj,
        lessonCount: lessonCountBySubject.get(subj.id) ?? 0,
        completedCount: completedCountBySubject.get(subj.id) ?? 0,
      }));

    const filteredLessons = selectedIds
      ? state.lessons.filter((l) => selectedIds.has(l.subjectId))
      : state.lessons;

    const recentLessons = filteredLessons.slice(0, 4).map((l) => ({
      id: l.id,
      subjectId: l.subjectId,
      syllabusTopicId: l.syllabusTopicId ?? null,
      syllabusTopicTitle: l.syllabusTopicTitle,
      topic: l.topic,
      title: l.title,
      summary: l.summary,
      content: '',
      conceptCheckCount: Array.isArray(l.conceptChecks) ? l.conceptChecks.length : 0,
      materialTitle: l.materialTitle,
      materialUrl: l.materialUrl,
      durationMinutes: l.durationMinutes,
      sortOrder: l.sortOrder,
      createdAt: l.createdAt,
      completed: completedSet.has(l.id),
    }));

    const attempts = state.quizAttempts
      .filter((a) => a.userId === userId)
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
    const averageQuizScore =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + (a.score / a.totalQuestions) * 100, 0) /
              attempts.length,
          )
        : null;

    const subjectNameMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const quizMap = new Map(state.quizzes.map((q) => [q.id, q]));
    const recentQuizAttempts = attempts.slice(0, 6).map((a) => {
      const quiz = quizMap.get(a.quizId);
      const subjectId = quiz?.subjectId ?? '';
      return {
        id: a.id,
        quizId: a.quizId,
        quizTitle: quiz?.title ?? 'CBT Practice Drill',
        subjectId,
        subjectName: subjectNameMap.get(subjectId) ?? 'UTME Drill',
        score: a.score,
        totalQuestions: a.totalQuestions,
        percentage: a.totalQuestions > 0 ? Math.round((a.score / a.totalQuestions) * 100) : 0,
        completedAt: a.completedAt,
      };
    });

    const recentMockAttempts = state.mockAttempts
      .filter((m) => m.userId === userId && m.status === 'submitted' && m.submittedAt)
      .sort((a, b) => (b.submittedAt ?? '').localeCompare(a.submittedAt ?? ''))
      .slice(0, 5)
      .map((m) => ({
        id: m.id,
        weekKey: m.weekKey,
        scoreOver400: m.scoreOver400,
        rawCorrect: m.rawCorrect,
        totalQuestions: m.totalQuestions,
        submittedAt: m.submittedAt!,
      }));

    const userNotifications = state.notifications
      .filter((n) => n.userId === 'all' || n.userId === userId)
      .map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        isRead: n.readByUserIds.includes(userId),
        createdAt: n.createdAt,
      }));
    const unreadNotificationsCount = userNotifications.filter((n) => !n.isRead).length;
    const recentNotifications = userNotifications.slice(0, 5);

    const learningActivities = user ? buildStudentLearningActivities(state, user, 8) : [];

    const studyPlan = user && user.role === 'student' ? buildStudyPlan(state, user) : null;
    const readingStats = user && user.role === 'student' ? computeReadingStats(state, user) : null;
    if (isSunday) {
      const needsSundayPublish =
        !state.messages.some((m) => m.dedupeKey === `sunday-bible-msg:${clock.dateKey}`) ||
        state.users.some(
          (u) =>
            u.notificationsEnabled === true &&
            !state.notifications.some((n) => n.dedupeKey === `sunday-bible:${u.id}:${clock.dateKey}`),
        );
      if (needsSundayPublish) {
        await store.mutate((draft) => {
          publishSundayBiblePassageToGeneralClass(draft, clock);
        });
      }
    }
    const activeBible = selectSundayBiblePassage(state, clock.dateKey);

    res.setHeader('Cache-Control', 'private, max-age=15');
    res.json({
      isSunday,
      sundayPassage: isSunday ? activeBible : null,
      todayTimetable: getTimetableForDay(clock.dayOfWeekIndex),
      jambExamDate: state.settings.jambExamDate,
      jambExamWindowStart: state.settings.jambExamWindowStart ?? null,
      jambExamWindowEnd: state.settings.jambExamWindowEnd ?? null,
      jambExamLabel: state.settings.jambExamLabel || '2027 JAMB UTME Examination Window',
      subjects: enrichedSubjects,
      recentLessons,
      quizzesCount: state.quizzes.length,
      attemptsCount: attempts.length,
      averageQuizScore,
      recentQuizAttempts,
      recentMockAttempts,
      recentNotifications,
      unreadNotificationsCount,
      learningActivities,
      totalLessons: filteredLessons.length,
      completedLessons: filteredLessons.filter((l) => completedSet.has(l.id)).length,
      announcements: [...state.announcements]
        .sort((a, b) => {
          const pinDiff = (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
          return pinDiff !== 0 ? pinDiff : b.createdAt.localeCompare(a.createdAt);
        })
        .slice(0, 6),
      studyPlan,
      readingStats,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load dashboard.' });
  }
});

app.get('/api/subjects', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const user = state.users.find((u) => u.id === userId);
    const selectedIds =
      user && user.role === 'student' && user.selectedSubjectIds.length === 4
        ? new Set(user.selectedSubjectIds)
        : null;

    const completedSet = new Set(
      state.lessonProgress.filter((p) => p.userId === userId).map((p) => p.lessonId),
    );

    const visibleSubjects = selectedIds
      ? state.subjects.filter((s) => selectedIds.has(s.id))
      : state.subjects;

    const visibleLessons = selectedIds
      ? state.lessons.filter((l) => selectedIds.has(l.subjectId))
      : state.lessons;

    const completedTopicsSet = new Set(
      state.syllabusProgress.filter((p) => p.userId === userId).map((p) => p.topicId),
    );

    const visibleTopics = state.syllabusTopics.filter(
      (t) =>
        t.verificationStatus !== 'rejected' &&
        (selectedIds ? selectedIds.has(t.subjectId) : t.subjectId !== 'subj-further-math'),
    );

    const rawMastery = state.topicMasteryByUser[userId] ?? {};
    const topicMastery: Record<string, { attempts: number; correct: number; accuracy: number }> = {};
    for (const [tid, m] of Object.entries(rawMastery)) {
      if (m && m.attempts > 0) {
        topicMastery[tid] = {
          attempts: m.attempts,
          correct: m.correct,
          accuracy: Math.round((m.correct / m.attempts) * 100),
        };
      }
    }

    const lessonCountBySubject = new Map<string, number>();
    const completedCountBySubject = new Map<string, number>();
    for (const l of visibleLessons) {
      lessonCountBySubject.set(l.subjectId, (lessonCountBySubject.get(l.subjectId) ?? 0) + 1);
      if (completedSet.has(l.id)) {
        completedCountBySubject.set(l.subjectId, (completedCountBySubject.get(l.subjectId) ?? 0) + 1);
      }
    }

    const summaryOnly = req.query.summary === '1' || req.query.summary === 'true';

    if (summaryOnly && !selectedIds && completedSet.size === 0 && completedTopicsSet.size === 0 && Object.keys(topicMastery).length === 0) {
      await sendCachedJson(
        req,
        res,
        'subjects-summary-all',
        store.getContentVersion(),
        () => ({
          subjects: [...visibleSubjects]
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((s) => ({
              ...s,
              lessonCount: lessonCountBySubject.get(s.id) ?? 0,
              completedCount: 0,
            })),
          lessons: [...visibleLessons]
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((l) => ({
              id: l.id,
              subjectId: l.subjectId,
              syllabusTopicId: l.syllabusTopicId ?? null,
              syllabusTopicTitle: l.syllabusTopicTitle,
              topic: l.topic,
              title: l.title,
              summary: l.summary,
              content: '',
              conceptCheckCount: Array.isArray(l.conceptChecks) ? l.conceptChecks.length : 0,
              materialTitle: l.materialTitle,
              materialUrl: l.materialUrl,
              videoEmbed: l.videoEmbed,
              durationMinutes: l.durationMinutes,
              sortOrder: l.sortOrder,
              createdAt: l.createdAt,
              completed: false,
            })),
          syllabusTopics: [...visibleTopics]
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((t) => ({
              ...t,
              completed: false,
            })),
          topicMastery: {},
        }),
        'private, max-age=30, stale-while-revalidate=120',
      );
      return;
    }

    res.setHeader('Cache-Control', 'private, max-age=30, stale-while-revalidate=120');
    res.json({
      subjects: [...visibleSubjects]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((s) => ({
          ...s,
          lessonCount: lessonCountBySubject.get(s.id) ?? 0,
          completedCount: completedCountBySubject.get(s.id) ?? 0,
        })),
      lessons: [...visibleLessons]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((l) =>
          summaryOnly
            ? {
                id: l.id,
                subjectId: l.subjectId,
                syllabusTopicId: l.syllabusTopicId ?? null,
                syllabusTopicTitle: l.syllabusTopicTitle,
                topic: l.topic,
                title: l.title,
                summary: l.summary,
                content: '',
                conceptCheckCount: Array.isArray(l.conceptChecks) ? l.conceptChecks.length : 0,
                materialTitle: l.materialTitle,
                materialUrl: l.materialUrl,
                videoEmbed: l.videoEmbed,
                durationMinutes: l.durationMinutes,
                sortOrder: l.sortOrder,
                createdAt: l.createdAt,
                completed: completedSet.has(l.id),
              }
            : {
                ...l,
                conceptCheckCount: Array.isArray(l.conceptChecks) ? l.conceptChecks.length : 0,
                completed: completedSet.has(l.id),
              },
        ),
      syllabusTopics: [...visibleTopics]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((t) => ({
          ...t,
          completed: completedTopicsSet.has(t.id),
        })),
      topicMastery,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load lessons.' });
  }
});

app.get('/api/lessons/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const lesson = state.lessons.find((l) => l.id === req.params.id);
    if (!lesson) {
      res.status(404).json({ error: 'Lesson not found.' });
      return;
    }
    const completed = state.lessonProgress.some(
      (p) => p.userId === userId && p.lessonId === lesson.id,
    );
    res.setHeader('Cache-Control', 'private, max-age=60');
    res.json({
      lesson: {
        ...lesson,
        conceptCheckCount: Array.isArray(lesson.conceptChecks) ? lesson.conceptChecks.length : 0,
        completed,
      },
    });
  } catch {
    res.status(500).json({ error: 'Unable to load lesson.' });
  }
});

app.post('/api/lessons/:id/complete', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'Sunday is a rest day. Resume academic lessons on Monday.' });
    return;
  }
  try {
    const desiredCompleted =
      typeof req.body?.completed === 'boolean' ? req.body.completed : undefined;
    const completed = await store.toggleLessonComplete(
      req.authUser!.id,
      req.params.id,
      desiredCompleted,
    );
    res.json({ lessonId: req.params.id, completed });
  } catch {
    res.status(500).json({ error: 'Unable to update lesson progress.' });
  }
});

// Syllabus Planner
app.get('/api/student/planner', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      res.status(404).json({ error: 'Student account not found.' });
      return;
    }
    const clock = getLagosClock();
    const plan = buildStudyPlan(state, user);
    const completedTopicIds = new Set(
      state.syllabusProgress.filter((p) => p.userId === user.id).map((p) => p.topicId),
    );
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const registeredTopics = state.syllabusTopics
      .filter((t) => user.selectedSubjectIds.includes(t.subjectId) && t.verificationStatus !== 'rejected')
      .map((t) => ({
        ...t,
        subjectName: subjectMap.get(t.subjectId) ?? 'Subject',
        completed: completedTopicIds.has(t.id),
      }));

    res.json({
      isSunday: clock.dayOfWeekIndex === 0,
      plan,
      topics: registeredTopics,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load personalised syllabus planner.' });
  }
});

app.post('/api/student/syllabus/:topicId/complete', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0) {
    res.status(403).json({ error: 'Sunday is a rest day. No academic tracking runs on Sundays.' });
    return;
  }
  try {
    const completed = await store.mutate((state) => {
      const topic = state.syllabusTopics.find((t) => t.id === req.params.topicId);
      if (!topic) {
        throw new StoreError('Syllabus topic not found.', 404);
      }
      const idx = state.syllabusProgress.findIndex(
        (p) => p.userId === req.authUser!.id && p.topicId === req.params.topicId,
      );
      if (idx >= 0) {
        state.syllabusProgress.splice(idx, 1);
        return false;
      }
      state.syllabusProgress.push({
        userId: req.authUser!.id,
        topicId: req.params.topicId,
        completedAt: new Date().toISOString(),
      });
      return true;
    });
    res.json({ topicId: req.params.topicId, completed });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to update syllabus topic.' });
  }
});

// Server-Verified Daily Reading Timer (3-hour daily target)
app.get('/api/student/reading', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const clock = getLagosClock();
    const state = await store.loadState();
    const hasStale = state.readingSessions.some(
      (s) => s.userId === req.authUser!.id && !s.isCompleted && s.dateKey !== clock.dateKey,
    );
    const activeState = hasStale
      ? await store.mutate((draft) => {
          finalizeStaleReadingSessions(draft, req.authUser!.id, clock.dateKey);
          return draft;
        })
      : state;
    const user = activeState.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      res.status(404).json({ error: 'Student account not found.' });
      return;
    }
    res.json({
      isSunday: clock.dayOfWeekIndex === 0,
      stats: computeReadingStats(activeState, user),
    });
  } catch {
    res.status(500).json({ error: 'Unable to load reading timer.' });
  }
});

app.post('/api/student/reading/start', requireAuth, async (req: AuthenticatedRequest, res) => {
  const clock = getLagosClock();
  if (clock.dayOfWeekIndex === 0) {
    res.status(403).json({ error: 'No reading sessions are scheduled on Sundays. Enjoy your rest day!' });
    return;
  }
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';

  try {
    const stats = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      if (!user.selectedSubjectIds.includes(subjectId)) {
        throw new StoreError('Select one of your four registered JAMB subjects.', 400);
      }
      finalizeStaleReadingSessions(state, user.id, clock.dateKey);
      const existing = state.readingSessions.find(
        (s) => s.userId === user.id && !s.isCompleted,
      );
      if (existing) {
        throw new StoreError('You already have an active reading session.', 409);
      }
      state.readingSessions.push({
        id: crypto.randomUUID(),
        userId: user.id,
        subjectId,
        startedAt: new Date().toISOString(),
        pausedAt: null,
        accumulatedSeconds: 0,
        isCompleted: false,
        endedAt: null,
        dateKey: clock.dateKey,
      });
      const subjName = state.subjects.find((s) => s.id === subjectId)?.name;
      recordPeerActivityEvent(state, {
        userId: user.id,
        kind: 'reading_start',
        subjectId,
        subjectName: subjName,
      });
      const computed = computeReadingStats(state, user);
      if (computed.todaySeconds >= computed.dailyTargetMinutes * 60 && clock.dayOfWeekIndex !== 0) {
        pushNotification(state, {
          userId: user.id,
          type: 'reading_target',
          title: 'Daily 3-Hour Reading Target Achieved',
          body: `Well done! You completed ${Math.floor(computed.todaySeconds / 60)} minutes of focused JAMB study today.`,
          dedupeKey: `read-target:${user.id}:${clock.dateKey}`,
        });
      }
      return computed;
    }, { scope: 'dynamic' });
    res.json({ stats });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not start reading timer.' });
  }
});

app.post('/api/student/reading/pause', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const stats = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      const session = state.readingSessions.find(
        (s) => s.userId === user.id && !s.isCompleted,
      );
      if (!session) throw new StoreError('No active reading session.', 404);
      if (!session.pausedAt) {
        session.accumulatedSeconds = getActiveSessionElapsedSeconds(session);
        session.pausedAt = new Date().toISOString();
      }
      return computeReadingStats(state, user);
    }, { scope: 'dynamic' });
    res.json({ stats });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not pause reading timer.' });
  }
});

app.post('/api/student/reading/resume', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0) {
    res.status(403).json({ error: 'No reading sessions run on Sundays.' });
    return;
  }
  try {
    const stats = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      const session = state.readingSessions.find(
        (s) => s.userId === user.id && !s.isCompleted,
      );
      if (!session) throw new StoreError('No active reading session.', 404);
      if (session.pausedAt) {
        session.startedAt = new Date().toISOString();
        session.pausedAt = null;
      }
      return computeReadingStats(state, user);
    }, { scope: 'dynamic' });
    res.json({ stats });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not resume reading timer.' });
  }
});

app.post('/api/student/reading/stop', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const stats = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Account not found.', 404);
      const idx = state.readingSessions.findIndex(
        (s) => s.userId === user.id && !s.isCompleted,
      );
      if (idx < 0) throw new StoreError('No active reading session.', 404);
      const session = state.readingSessions[idx];
      const finalSeconds = getActiveSessionElapsedSeconds(session);

      if (finalSeconds < 5) {
        // Ignore accidental instant taps
        state.readingSessions.splice(idx, 1);
      } else {
        session.accumulatedSeconds = finalSeconds;
        session.pausedAt = null;
        session.isCompleted = true;
        session.endedAt = new Date().toISOString();
      }
      return computeReadingStats(state, user);
    });
    res.json({ stats });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not save reading session.' });
  }
});

// ==========================================
// STAGE 3: PERSONAL AI TUTOR ROUTES
// ==========================================

app.get('/api/ai-tutor/status', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const status = getAiAvailability(true);
    const history = state.aiTutorMessages
      .filter((m) => m.userId === req.authUser!.id)
      .slice(-120);
    res.json({ status, history });
  } catch {
    res.status(500).json({ error: 'Unable to check AI Tutor status.' });
  }
});

app.post('/api/ai-tutor/chat', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'Sunday is a rest day. Resume AI tutoring on Monday.' });
    return;
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const requestedSubjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : undefined;
  if (!message || message.length > 2000) {
    res.status(400).json({ error: 'Enter a question or prompt (1–2000 characters).' });
    return;
  }

  try {
    const state = await store.loadState();
    const foundUser = state.users.find((u) => u.id === req.authUser!.id);
    if (!foundUser && !(req.authUser!.id === 'env-admin' && req.authUser!.role === 'admin')) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    const user: StoredUser = foundUser ?? {
      id: 'env-admin',
      fullName: 'LiftOff Administrator',
      email: 'admin@liftoff.local',
      phone: '',
      passwordHash: '',
      role: 'admin',
      accessCodeId: null,
      selectedSubjectIds: [],
      subjectsLocked: false,
      pendingSubjectChangeRequest: null,
      availableReadingMinutes: 180,
      preferredReadingTimes: ['16:00', '20:30'],
      notificationsEnabled: false,
      recoveryCodeHash: null,
      recoveryExpiresAt: null,
      recoveryRequestedAt: null,
      createdAt: new Date().toISOString(),
    };

    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const registeredSubjectNames = user.selectedSubjectIds.map(
      (id) => subjectMap.get(id) ?? id,
    );

    const plan = buildStudyPlan(state, user);
    const todayTopics = plan.schedule[0]?.topics ?? [];
    const currentTopic =
      (requestedSubjectId
        ? todayTopics.find((t) => t.subjectId === requestedSubjectId)
        : todayTopics[0]) ?? todayTopics[0];

    const attempts = state.quizAttempts.filter((a) => a.userId === user.id);
    const avgScore =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((s, a) => s + (a.score / a.totalQuestions) * 100, 0) /
              attempts.length,
          )
        : null;
    const quizSummary =
      avgScore !== null
        ? `${attempts.length} CBT attempts completed with ${avgScore}% average score`
        : 'No CBT attempts recorded yet';

    const history = state.aiTutorMessages
      .filter((m) => m.userId === user.id)
      .slice(-30)
      .map((m) => ({ role: m.role, content: m.content }));

    const analytics = buildLearningAnalytics(state, user);
    const weakTopics = analytics.weakTopics.map(
      (t) => `${t.subjectName}: ${t.topicTitle} (${t.accuracy}%)`,
    );
    const recentMistakes = (state.mistakeNotebookByUser[user.id] ?? [])
      .filter((m) => !m.mastered)
      .slice(0, 4)
      .map((m) => `${m.topic}: "${m.questionText.slice(0, 90)}"`);
    const novelChars = state.prescribedNovel.characters
      .slice(0, 8)
      .map((c) => `${c.name} (${c.role})`)
      .join(', ');
    const novelThemes = state.prescribedNovel.coreThemes.map((t) => t.title).join(', ');
    const novelContext = state.prescribedNovel.hasAuthorizedFullText
      ? `${state.prescribedNovel.title} by ${state.prescribedNovel.author} (${state.prescribedNovel.chapters.length} chapters available). Summary: ${state.prescribedNovel.officialSummary || ''}. Key characters: ${novelChars}. Core themes: ${novelThemes}.`
      : `${state.prescribedNovel.title} by ${state.prescribedNovel.author} (${state.prescribedNovel.officialSummary})`;

    const result = await generatePersonalTutorReply({
      aiTutorEnabled: true,
      studentName: user.fullName,
      registeredSubjects: registeredSubjectNames,
      currentTopic: currentTopic
        ? {
            subjectName: currentTopic.subjectName,
            title: currentTopic.title,
            subtopics: currentTopic.subtopics,
            objectives: currentTopic.objectives,
          }
        : undefined,
      completedTopicsCount: plan.completedTopicsCount,
      totalTopicsCount: plan.totalRequiredTopics,
      recentQuizPerformance: quizSummary,
      weakTopics,
      recentMistakes,
      novelContext,
      history,
      userMessage: message,
    });

    if (!result.ok) {
      res.status(503).json({
        error: result.status.message,
        status: result.status,
      });
      return;
    }

    const saved = await store.mutate((draft) => {
      const now = new Date().toISOString();
      const userMsg = {
        id: crypto.randomUUID(),
        userId: user.id,
        role: 'user' as const,
        content: message,
        subjectName: requestedSubjectId ? subjectMap.get(requestedSubjectId) : currentTopic?.subjectName,
        topicTitle: currentTopic?.title,
        createdAt: now,
      };
      const aiMsg = {
        id: crypto.randomUUID(),
        userId: user.id,
        role: 'assistant' as const,
        content: result.text,
        subjectName: requestedSubjectId ? subjectMap.get(requestedSubjectId) : currentTopic?.subjectName,
        topicTitle: currentTopic?.title,
        createdAt: new Date(Date.now() + 1).toISOString(),
      };
      draft.aiTutorMessages.push(userMsg, aiMsg);
      return [userMsg, aiMsg];
    });
    // Confirm durable storage before reporting the assistant reply as saved.
    await store.flushPersist({ strict: true });

    res.json({ messages: saved });
  } catch {
    res.status(500).json({ error: 'Unable to reach AI Tutor.' });
  }
});

app.delete('/api/ai-tutor/history', requireAuth, async (req: AuthenticatedRequest, res) => {
  await store.mutate((state) => {
    state.aiTutorMessages = state.aiTutorMessages.filter((m) => m.userId !== req.authUser!.id);
  });
  res.json({ ok: true });
});

// ==========================================
// QUIZZES & CBT PRACTICE ROUTES (PRESERVED)
// ==========================================

app.get('/api/quizzes', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const quizMap = new Map(state.quizzes.map((q) => [q.id, q]));
    const questionCountByQuiz = new Map<string, number>();
    for (const qq of state.quizQuestions) {
      questionCountByQuiz.set(qq.quizId, (questionCountByQuiz.get(qq.quizId) ?? 0) + 1);
    }

    const attempts = state.quizAttempts.filter((a) => a.userId === userId);
    const bestScoreByQuiz = new Map<string, number>();
    for (const a of attempts) {
      const pct = Math.round((a.score / a.totalQuestions) * 100);
      const prev = bestScoreByQuiz.get(a.quizId);
      if (prev === undefined || pct > prev) bestScoreByQuiz.set(a.quizId, pct);
    }

    const summaries = state.quizzes.map((q) => ({
      ...q,
      subjectName: subjectMap.get(q.subjectId) ?? 'General',
      questionCount: questionCountByQuiz.get(q.id) ?? 0,
      bestScore: bestScoreByQuiz.get(q.id) ?? null,
    }));

    const history = attempts.map((a) => {
      const quiz = quizMap.get(a.quizId);
      return {
        id: a.id,
        quizId: a.quizId,
        quizTitle: quiz?.title ?? 'Practice Quiz',
        score: a.score,
        totalQuestions: a.totalQuestions,
        percentage: Math.round((a.score / a.totalQuestions) * 100),
        completedAt: a.completedAt,
      };
    });

    res.json({ quizzes: summaries, history });
  } catch {
    res.status(500).json({ error: 'Unable to load quizzes.' });
  }
});

app.get('/api/quizzes/:id', requireAuth, async (req, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && (req as AuthenticatedRequest).authUser?.role === 'student') {
    res.status(403).json({ error: 'No quizzes or exams run on Sundays.' });
    return;
  }
  try {
    const quizzes = await store.listQuizzes();
    const quiz = quizzes.find((q) => q.id === req.params.id);
    if (!quiz) {
      res.status(404).json({ error: 'Quiz not found.' });
      return;
    }
    const questions = await store.listQuizQuestions(quiz.id);
    res.json({
      quiz,
      questions: questions.map((qq) => ({
        id: qq.id,
        quizId: qq.quizId,
        questionText: qq.questionText,
        options: qq.options,
        sortOrder: qq.sortOrder,
      })),
    });
  } catch {
    res.status(500).json({ error: 'Unable to load quiz questions.' });
  }
});

app.post('/api/quizzes/:id/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'No quizzes or exams run on Sundays.' });
    return;
  }
  try {
    const quizzes = await store.listQuizzes();
    const quiz = quizzes.find((q) => q.id === req.params.id);
    if (!quiz) {
      res.status(404).json({ error: 'Quiz not found.' });
      return;
    }
    const questions = await store.listQuizQuestions(quiz.id);
    if (questions.length === 0) {
      res.status(400).json({ error: 'This quiz has no questions yet.' });
      return;
    }

    const answersMap = (req.body?.answers && typeof req.body.answers === 'object'
      ? req.body.answers
      : {}) as Record<string, unknown>;

    let score = 0;
    const answerRecords: Array<{
      questionId: string;
      selectedIndex: number | null;
      correctIndex: number;
      isCorrect: boolean;
    }> = [];

    const breakdown = questions.map((qq) => {
      const rawChoice = answersMap[qq.id];
      const selectedIndex =
        typeof rawChoice === 'number' && Number.isInteger(rawChoice) && rawChoice >= 0 && rawChoice <= 3
          ? rawChoice
          : null;
      const isCorrect = selectedIndex === qq.correctIndex;
      if (isCorrect) score += 1;

      answerRecords.push({
        questionId: qq.id,
        selectedIndex,
        correctIndex: qq.correctIndex,
        isCorrect,
      });

      const structured = formatStepByStepExplanation({
        explanation: qq.explanation,
        questionText: qq.questionText,
        topic: quiz.title,
        correctOptionLabel: `${String.fromCharCode(65 + qq.correctIndex)}. ${qq.options[qq.correctIndex]}`,
      });

      return {
        questionId: qq.id,
        questionText: qq.questionText,
        options: qq.options,
        selectedIndex,
        correctIndex: qq.correctIndex,
        isCorrect,
        explanation: qq.explanation,
        stepByStepSteps: structured.steps,
        conceptTip: structured.conceptTip,
      };
    });

    const saved = await store.saveQuizAttempt({
      userId: req.authUser!.id,
      quizId: quiz.id,
      score,
      totalQuestions: questions.length,
      answers: answerRecords,
    });

    await store.mutate((draft) => {
      recordQuestionOutcomesForUser(
        draft,
        req.authUser!.id,
        answerRecords.map((ar) => ({
          questionId: ar.questionId,
          selectedIndex: ar.selectedIndex,
          isCorrect: ar.isCorrect,
        })),
      );
      const subjName = draft.subjects.find((s) => s.id === quiz.subjectId)?.name ?? quiz.title;
      recordPeerActivityEvent(draft, {
        userId: req.authUser!.id,
        kind: 'quiz_drill',
        subjectId: quiz.subjectId,
        subjectName: subjName,
        percentage: Math.round((score / questions.length) * 100),
      });
    });

    res.json({
      result: {
        id: saved.id,
        quizId: quiz.id,
        quizTitle: quiz.title,
        score,
        totalQuestions: questions.length,
        percentage: Math.round((score / questions.length) * 100),
        completedAt: saved.completedAt,
        breakdown,
      },
    });
  } catch {
    res.status(500).json({ error: 'Unable to submit quiz.' });
  }
});

// ==========================================
// COMMUNITY CHAT + STAGE 4 COOPERATIVE TUTORIALS & ASSIGNMENTS
// ==========================================

app.get('/api/community/channels', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    const isStudentWithSubjects =
      user && user.role === 'student' && user.selectedSubjectIds.length === 4;
    const allowedSubjectIds = new Set(user?.selectedSubjectIds ?? []);

    const filtered = isStudentWithSubjects
      ? state.channels.filter((c) => c.isGeneral || (c.subjectId && allowedSubjectIds.has(c.subjectId)))
      : state.channels;

    const channels = filtered.map((c) => {
      const todayTutorial =
        !c.isGeneral && c.subjectId
          ? state.tutorialSessions.find(
              (t) => t.dateKey === clock.dateKey && t.subjectId === c.subjectId,
            ) ?? null
          : null;
      return {
        ...c,
        activeTutorial: todayTutorial
          ? {
              id: todayTutorial.id,
              topicTitle: todayTutorial.topicTitle,
              status: todayTutorial.status,
              dateKey: todayTutorial.dateKey,
            }
          : null,
      };
    });

    res.json({ channels });
  } catch {
    res.status(500).json({ error: 'Unable to load community groups.' });
  }
});

app.get('/api/community/channels/:channelId/messages', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const channel = state.channels.find((c) => c.id === req.params.channelId);
    if (!channel) {
      res.status(404).json({ error: 'Study group channel not found.' });
      return;
    }
    const user = state.users.find((u) => u.id === req.authUser!.id);
    if (
      user &&
      user.role === 'student' &&
      user.selectedSubjectIds.length === 4 &&
      !channel.isGeneral &&
      channel.subjectId &&
      !user.selectedSubjectIds.includes(channel.subjectId)
    ) {
      res.status(403).json({ error: 'You only have access to General and your 4 registered subject groups.' });
      return;
    }
    if (channel.isGeneral) {
      const clock = getLagosClock();
      if (
        clock.dayOfWeekIndex === 0 &&
        !state.messages.some((m) => m.dedupeKey === `sunday-bible-msg:${clock.dateKey}`)
      ) {
        await store.mutate((draft) => {
          publishSundayBiblePassageToGeneralClass(draft, clock);
        });
      }
    }
    const messages = await store.listMessages(req.params.channelId);
    res.json({ messages });
  } catch {
    res.status(500).json({ error: 'Unable to load messages.' });
  }
});

app.get('/api/community/channels/:channelId/members', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const channel = state.channels.find((c) => c.id === req.params.channelId);
    if (!channel) {
      res.status(404).json({ error: 'Study group channel not found.' });
      return;
    }

    const requester = state.users.find((u) => u.id === req.authUser!.id);
    if (
      requester &&
      requester.role === 'student' &&
      requester.selectedSubjectIds.length === 4 &&
      !channel.isGeneral &&
      channel.subjectId &&
      !requester.selectedSubjectIds.includes(channel.subjectId)
    ) {
      res.status(403).json({ error: 'You only have access to General and your 4 registered subject groups.' });
      return;
    }

    const members: Array<{
      id: string;
      name: string;
      handle: string;
      role: 'ai' | 'admin' | 'student';
      subtitle?: string;
    }> = [
      {
        id: 'liftoff-tutor',
        name: 'LiftOff Tutor',
        handle: 'liftoff tutor',
        role: 'ai',
        subtitle: channel.isGeneral
          ? 'AI Study Assistant — answers questions & images'
          : `AI Subject Tutor — ${channel.name} & 8 PM live class`,
      },
    ];

    for (const u of state.users) {
      if (u.role === 'student' && !channel.isGeneral && channel.subjectId) {
        if (!u.selectedSubjectIds.includes(channel.subjectId)) continue;
      }
      const displayName =
        u.role === 'student' && u.communityDisplayMode === 'first_name_only' && u.id !== req.authUser!.id
          ? u.fullName.split(/\s+/)[0]
          : u.fullName;
      members.push({
        id: u.id,
        name: displayName,
        handle: displayName,
        role: u.role,
        subtitle: u.role === 'admin' ? 'Administrator' : 'Candidate',
      });
    }

    res.json({ members });
  } catch {
    res.status(500).json({ error: 'Unable to load group members.' });
  }
});

app.post('/api/community/channels/:channelId/messages', requireAuth, async (req: AuthenticatedRequest, res) => {
  const rawContent = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  const rawAttachment = typeof req.body?.attachmentDataUrl === 'string' ? req.body.attachmentDataUrl.trim() : '';
  const requestedAttachmentType = req.body?.attachmentType === 'audio' ? 'audio' : rawAttachment.startsWith('data:audio/') ? 'audio' : rawAttachment ? 'image' : undefined;
  const rawDurationSec = Number(req.body?.attachmentDurationSec);
  const attachmentDurationSec =
    requestedAttachmentType === 'audio' && Number.isFinite(rawDurationSec)
      ? Math.max(1, Math.min(300, Math.round(rawDurationSec)))
      : undefined;
  const replyToId = typeof req.body?.replyToId === 'string' ? req.body.replyToId.trim() : '';
  const rawMentions: string[] = Array.isArray(req.body?.mentions)
    ? req.body.mentions.map((m: unknown) => String(m).trim()).filter(Boolean).slice(0, 12)
    : [];

  if (!rawContent && !rawAttachment) {
    res.status(400).json({ error: 'Enter a message, attach a photo, or record a voice note.' });
    return;
  }
  if (rawContent.length > 1500) {
    res.status(400).json({ error: 'Message cannot exceed 1500 characters.' });
    return;
  }

  let verifiedAttachmentMime: string | undefined;
  if (rawAttachment) {
    if (requestedAttachmentType === 'audio') {
      const audioMatch = rawAttachment.match(
        /^data:(audio\/(?:webm|ogg|mp4|mpeg|mp3|wav|aac|x-m4a|3gpp)(?:;\s*codecs=[a-z0-9.,_"-]+)?);base64,[A-Za-z0-9+/=]+$/i,
      );
      if (!audioMatch || rawAttachment.length > 1_600_000) {
        res.status(400).json({ error: 'Voice note must be a supported audio recording under ~1.1 MB.' });
        return;
      }
      verifiedAttachmentMime = audioMatch[1].toLowerCase();
    } else {
      const imageMatch = rawAttachment.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,[A-Za-z0-9+/=]+$/i);
      if (!imageMatch || rawAttachment.length > 1_200_000) {
        res.status(400).json({ error: 'Attached image must be JPG/PNG/WebP under ~850 KB.' });
        return;
      }
      verifiedAttachmentMime = imageMatch[1].toLowerCase();
    }
  }

  try {
    const authUser = req.authUser!;
    const state = await store.loadState();
    const channel = state.channels.find((c) => c.id === req.params.channelId);
    if (!channel) {
      res.status(404).json({ error: 'Study group channel not found.' });
      return;
    }

    let authorName = 'LiftOff Administrator';
    if (authUser.id !== 'env-admin') {
      const profile = state.users.find((u) => u.id === authUser.id);
      if (!profile) {
        res.status(401).json({ error: 'Account not found.' });
        return;
      }
      if (
        profile.role === 'student' &&
        profile.selectedSubjectIds.length === 4 &&
        !channel.isGeneral &&
        channel.subjectId &&
        !profile.selectedSubjectIds.includes(channel.subjectId)
      ) {
        res.status(403).json({ error: 'You only have access to General and your 4 registered subject groups.' });
        return;
      }
      authorName =
        profile.communityDisplayMode === 'first_name_only'
          ? `${profile.fullName.split(/\s+/)[0]} (Candidate)`
          : profile.fullName;
    }

    const replyTarget = replyToId
      ? state.messages.find((m) => m.id === replyToId && m.channelId === channel.id)
      : undefined;

    const clock = getLagosClock();
    const liveTutorial =
      !channel.isGeneral && channel.subjectId
        ? state.tutorialSessions.find(
            (t) =>
              t.dateKey === clock.dateKey &&
              t.subjectId === channel.subjectId &&
              t.status === 'live',
          ) ?? null
        : null;

    const defaultAttachmentText =
      requestedAttachmentType === 'audio'
        ? `Voice note${attachmentDurationSec ? ` (${Math.floor(attachmentDurationSec / 60)}:${String(attachmentDurationSec % 60).padStart(2, '0')})` : ''}`
        : 'Shared a study photo';

    const message = await store.createMessage({
      channelId: req.params.channelId,
      userId: authUser.id,
      authorName,
      authorRole: authUser.role,
      content: rawContent || defaultAttachmentText,
      attachmentType: requestedAttachmentType,
      attachmentDataUrl: rawAttachment || undefined,
      attachmentDurationSec,
      attachmentMimeType: verifiedAttachmentMime,
      tutorialSessionId: liveTutorial?.id,
      replyToId: replyTarget?.id,
      replyToAuthor: replyTarget?.authorName,
      replyToExcerpt: replyTarget ? replyTarget.content.slice(0, 90) : undefined,
      mentions: rawMentions,
    });

    // Mirror student message into active live 8 PM tutorial session so analytics remain accurate
    if (liveTutorial) {
      await store.mutate((draft) => {
        const target = draft.tutorialSessions.find((t) => t.id === liveTutorial.id);
        if (!target) return;
        target.messages.push({
          id: message.id,
          authorName,
          authorRole: authUser.role,
          content: message.content,
          createdAt: message.createdAt,
        });
      });
    }

    // AI Tutor reply: in General Class OR any Subject Class when tagged @liftoff tutor, OR during a live 8 PM class
    let aiReply = null;
    if (rawContent) {
      const taggedAiTutor =
        /@liftoff\s*tutor\b/i.test(rawContent) ||
        rawMentions.some((m) => m.toLowerCase().includes('liftoff tutor'));

      const otherAtMatches = (rawContent.match(/@[A-Za-z0-9_.\-]+/g) ?? []).filter(
        (tok: string) => !/^@liftoff\b/i.test(tok),
      );
      const otherMentions = rawMentions.filter(
        (m) => !m.toLowerCase().includes('liftoff tutor'),
      );
      const hasOtherTag = otherAtMatches.length > 0 || otherMentions.length > 0;
      const mentionsAiWord = /\bai\b/i.test(rawContent);

      const shouldAutoReplyLiveTutorial =
        Boolean(liveTutorial) && authUser.role === 'student' && !hasOtherTag;

      if (taggedAiTutor || (!hasOtherTag && mentionsAiWord) || shouldAutoReplyLiveTutorial) {
        const recentHistory = (await store.listMessages(channel.id)).slice(-12).map((m) => ({
          authorName: m.authorName,
          authorRole: m.authorRole,
          content: m.content,
        }));
        const todaySlot = getTimetableForDay(clock.dayOfWeekIndex);
        const imageDataUrl = requestedAttachmentType === 'image' ? rawAttachment : undefined;
        const subjectName =
          !channel.isGeneral && channel.subjectId
            ? state.subjects.find((s) => s.id === channel.subjectId)?.name ?? channel.name
            : todaySlot.subjectName;

        const aiRes =
          liveTutorial && !imageDataUrl
            ? await generateCooperativeTutorialReply({
                aiTutorEnabled: state.settings.aiTutorEnabled,
                subjectName,
                topicTitle: liveTutorial.topicTitle,
                recentMessages: recentHistory,
                studentName: authorName,
                studentMessage: rawContent,
              })
            : await generateGeneralClassAiReply({
                aiTutorEnabled: state.settings.aiTutorEnabled,
                studentName: authorName,
                studentMessage: rawContent,
                imageDataUrl,
                recentMessages: recentHistory,
                todaySubjectName: subjectName,
                channelName: channel.name,
                tutorialTopicTitle: liveTutorial?.topicTitle,
              });

        const replyContent = aiRes.ok
          ? aiRes.text
          : `LiftOff Tutor note: ${aiRes.status.message}`;

        aiReply = await store.createMessage({
          channelId: channel.id,
          userId: 'liftoff-tutor-ai',
          authorName: 'LiftOff Tutor',
          authorRole: 'admin',
          messageType: 'ai_tutor',
          content: replyContent,
          tutorialSessionId: liveTutorial?.id,
          replyToId: message.id,
          replyToAuthor: authorName,
          replyToExcerpt: message.content.slice(0, 90),
          mentions: [authorName],
        });

        if (liveTutorial) {
          await store.mutate((draft) => {
            const target = draft.tutorialSessions.find((t) => t.id === liveTutorial.id);
            if (!target) return;
            target.messages.push({
              id: aiReply!.id,
              authorName: 'LiftOff AI Tutor',
              authorRole: 'ai',
              stageTag: 'Interactive Q&A',
              content: replyContent,
              createdAt: aiReply!.createdAt,
            });
          });
        }
      }
    }

    res.status(201).json({ message, aiReply });
  } catch {
    res.status(500).json({ error: 'Unable to post message.' });
  }
});

app.get('/api/tutorials', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    const isAdmin = req.authUser!.role === 'admin';
    const userId = req.authUser!.id;
    const isSunday = clock.dayOfWeekIndex === 0;

    const userMap = new Map(state.users.map((u) => [u.id, u]));
    const assignments = state.assignments.map((a) => {
      const mySub = a.submissions.find((s) => s.userId === userId) ?? null;
      const showKeys = isAdmin || (a.reviewStatus === 'approved_published' && Boolean(mySub));
      const rankings =
        a.reviewStatus === 'approved_published'
          ? [...a.submissions]
              .sort((x, y) => y.score - x.score)
              .map((s) => {
                const owner = userMap.get(s.userId);
                const hideName = !isAdmin && s.userId !== userId && owner?.showOnLeaderboard === false;
                const displayName = hideName
                  ? 'Anonymous Candidate'
                  : owner?.communityDisplayMode === 'first_name_only' && !isAdmin && s.userId !== userId
                    ? `${s.studentName.split(/\s+/)[0]} (Candidate)`
                    : s.studentName;
                return {
                  studentName: displayName,
                  score: s.score,
                  totalQuestions: s.totalQuestions,
                };
              })
          : undefined;

      return {
        id: a.id,
        tutorialId: a.tutorialId,
        subjectId: a.subjectId,
        subjectName: a.subjectName,
        title: a.title,
        dueAt: a.dueAt,
        reviewStatus: a.reviewStatus,
        questions: a.questions.map((q) => ({
          id: q.id,
          questionText: q.questionText,
          options: q.options,
          ...(showKeys ? { correctIndex: q.correctIndex, explanation: q.explanation } : {}),
        })),
        mySubmission: mySub
          ? {
              score: mySub.score,
              totalQuestions: mySub.totalQuestions,
              submittedAt: mySub.submittedAt,
              answers: mySub.answers,
            }
          : null,
        rankings,
      };
    });

    const todayMcq = (state.brainstormingSessions ?? []).find(
      (b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed',
    );

    const resolveSubjectChannelId = (subjectId: string | null) =>
      subjectId
        ? state.channels.find((c) => !c.isGeneral && c.subjectId === subjectId)?.id ?? null
        : 'chan-general';
    const rawTodaySlot = getTimetableForDay(clock.dayOfWeekIndex);

    res.json({
      isSunday,
      currentClock: clock,
      todaySlot: {
        ...rawTodaySlot,
        channelId: resolveSubjectChannelId(rawTodaySlot.subjectId),
      },
      timetable: WEEKLY_GENERAL_TIMETABLE.map((slot) => ({
        ...slot,
        channelId: resolveSubjectChannelId(slot.subjectId),
      })),
      aiStatus: getAiAvailability(state.settings.aiTutorEnabled),
      sessions: isSunday && !isAdmin
        ? []
        : state.tutorialSessions.slice(0, 10).map((s) => ({
            ...s,
            channelId:
              s.channelId ??
              state.channels.find((c) => !c.isGeneral && c.subjectId === s.subjectId)?.id ??
              null,
          })),
      assignments: isSunday && !isAdmin ? [] : assignments.slice(0, 10),
      brainstormingSummary: todayMcq
        ? {
            id: todayMcq.id,
            title: todayMcq.title,
            subjectName: todayMcq.subjectName,
            questionCount: todayMcq.questions?.length ?? todayMcq.questionCount ?? 50,
            status: todayMcq.status,
            durationMinutes: todayMcq.durationMinutes ?? 60,
          }
        : !isSunday
          ? {
              id: null,
              title: `${getPreviousStudySubjectSlot(clock.dayOfWeekIndex).subjectName} — Morning Brainstorming`,
              subjectName: getPreviousStudySubjectSlot(clock.dayOfWeekIndex).subjectName,
              questionCount: 50,
              status: 'scheduled_8am',
              durationMinutes: 60,
            }
          : null,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load cooperative tutorials.' });
  }
});

app.post('/api/tutorials/:id/reply', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'No academic tutorials run on Sundays.' });
    return;
  }

  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  if (!content || content.length > 1000) {
    res.status(400).json({ error: 'Enter a message (1–1000 characters).' });
    return;
  }

  try {
    const state = await store.loadState();
    const session = state.tutorialSessions.find((s) => s.id === req.params.id);
    if (!session) {
      res.status(404).json({ error: 'Tutorial session not found.' });
      return;
    }

    const user =
      req.authUser!.id === 'env-admin'
        ? null
        : state.users.find((u) => u.id === req.authUser!.id);
    const authorName = user?.fullName ?? 'LiftOff Administrator';

    await store.mutate((draft) => {
      const target = draft.tutorialSessions.find((s) => s.id === req.params.id);
      if (!target) return;
      target.messages.push({
        id: crypto.randomUUID(),
        authorName,
        authorRole: req.authUser!.role,
        content,
        createdAt: new Date().toISOString(),
      });
    });

    // Trigger AI interactive moderator reply when student posts
    if (req.authUser!.role === 'student') {
      const aiReply = await generateCooperativeTutorialReply({
        aiTutorEnabled: state.settings.aiTutorEnabled,
        subjectName: session.subjectName,
        topicTitle: session.topicTitle,
        recentMessages: session.messages,
        studentName: authorName,
        studentMessage: content,
      });

      await store.mutate((draft) => {
        const target = draft.tutorialSessions.find((s) => s.id === req.params.id);
        if (!target) return;
        if (aiReply.ok) {
          target.messages.push({
            id: crypto.randomUUID(),
            authorName: 'LiftOff AI Tutor',
            authorRole: 'ai',
            stageTag: 'Interactive Q&A',
            content: aiReply.text,
            createdAt: new Date().toISOString(),
          });
        } else {
          target.status = 'ai_unavailable';
          target.statusNote = aiReply.status.message;
          target.messages.push({
            id: crypto.randomUUID(),
            authorName: 'LiftOff System Notice',
            authorRole: 'admin',
            stageTag: 'AI Offline',
            content: `AI moderator unavailable: ${aiReply.status.message}`,
            createdAt: new Date().toISOString(),
          });
        }
      });
    }

    const latest = (await store.loadState()).tutorialSessions.find((s) => s.id === req.params.id);
    res.json({ session: latest });
  } catch {
    res.status(500).json({ error: 'Unable to send tutorial reply.' });
  }
});

app.post('/api/assignments/:id/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
  const clock = getLagosClock();
  if (clock.dayOfWeekIndex === 0) {
    res.status(403).json({ error: 'Assignments cannot be submitted on Sundays.' });
    return;
  }

  const answers = Array.isArray(req.body?.answers) ? req.body.answers : [];
  try {
    const submission = await store.mutate((state) => {
      const assignment = state.assignments.find((a) => a.id === req.params.id);
      if (!assignment) throw new StoreError('Assignment not found.', 404);
      if (Date.now() > Date.parse(assignment.dueAt)) {
        throw new StoreError('Submission deadline (12:00 PM) has passed for this assignment.', 403);
      }
      if (assignment.submissions.some((s) => s.userId === req.authUser!.id)) {
        throw new StoreError('You have already submitted this assignment.', 409);
      }
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user) throw new StoreError('Student account not found.', 404);

      const cleanAnswers = assignment.questions.map((_, i) => {
        const val = Number(answers[i]);
        return Number.isInteger(val) && val >= 0 && val <= 3 ? val : -1;
      });
      let score = 0;
      assignment.questions.forEach((q, i) => {
        if (cleanAnswers[i] === q.correctIndex) score += 1;
      });

      const sub = {
        id: crypto.randomUUID(),
        userId: user.id,
        studentName: user.fullName,
        answers: cleanAnswers,
        score,
        totalQuestions: assignment.questions.length,
        submittedAt: new Date().toISOString(),
      };
      assignment.submissions.push(sub);
      return {
        submission: sub,
        reviewStatus: assignment.reviewStatus,
      };
    });

    res.status(201).json(submission);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to submit assignment.' });
  }
});

// ==========================================
// STAGE 5: WEEKLY MOCK EXAM & LEADERBOARD
// ==========================================

app.get('/api/mock-exam/status', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    const weekKey = getSaturdayWeekKey(clock);
    const user = state.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }

    if (user.role === 'student' && user.selectedSubjectIds.length !== 4) {
      res.status(400).json({ error: 'Complete your 4-subject JAMB setup first.' });
      return;
    }

    const subjectIds = orderSubjectIdsEnglishFirst(
      user.role === 'admin'
        ? ['subj-english', 'subj-math', 'subj-physics', 'subj-chemistry']
        : user.selectedSubjectIds,
    );
    const combinationKey = buildCombinationKey(subjectIds);
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const subjectNames = subjectIds.map((id) => subjectMap.get(id) ?? id);

    const paper = await store.mutate((draft) =>
      ensureMockPaperForCombination(draft, weekKey, subjectIds),
    );
    const { subjectCounts, expectedTotalQuestions } = getPaperSubjectCounts(state, paper);

    const isSaturday = clock.dayOfWeekIndex === 6;
    const isWindowOpen = isSaturday && clock.hour >= 8 && clock.hour < 18;
    const windowMessage =
      clock.dayOfWeekIndex === 0
        ? 'Sunday is a rest day. Weekly Mock Exams run every Saturday from 8:00 AM to 6:00 PM WAT.'
        : isWindowOpen
          ? `Examination window is OPEN until 6:00 PM WAT today. Once started, you have ${paper.durationMinutes} minutes.`
          : isSaturday && clock.hour >= 18
            ? 'This week’s Saturday examination window closed at 6:00 PM WAT.'
            : isSaturday && clock.hour < 8
              ? 'Today’s Saturday Mock Exam opens at 8:00 AM WAT.'
              : `Next Weekly Mock Exam opens Saturday (${weekKey}) from 8:00 AM to 6:00 PM WAT.`;

    const existingAttempt = state.mockAttempts.find(
      (a) => a.weekKey === weekKey && a.userId === user.id,
    );

    // Auto-submit if an active attempt passed its server mustEndAt deadline
    let finalizedAttempt = existingAttempt ?? null;
    if (existingAttempt && existingAttempt.status === 'in_progress') {
      const remMs = Date.parse(existingAttempt.mustEndAt) - Date.now();
      if (remMs <= 0) {
        finalizedAttempt = await store.mutate((draft) => {
          const att = draft.mockAttempts.find((a) => a.id === existingAttempt.id);
          if (!att) return null;
          const graded = gradeMockAttempt(draft, att, subjectIds);
          att.status = 'submitted';
          att.submittedAt = new Date().toISOString();
          att.rawCorrect = graded.rawCorrect;
          att.totalQuestions = graded.totalQuestions;
          att.scoreOver400 = graded.scoreOver400;
          att.subjectBreakdown = graded.subjectBreakdown;
          const qLookup = new Map(draft.mockQuestions.map((q) => [q.id, q]));
          recordQuestionOutcomesForUser(
            draft,
            att.userId,
            att.questionIds.map((qId) => {
              const q = qLookup.get(qId);
              const sel = typeof att.answers[qId] === 'number' ? att.answers[qId] : null;
              return {
                questionId: qId,
                selectedIndex: sel,
                isCorrect: Boolean(q && sel === q.correctIndex),
              };
            }),
          );
          return att;
        });
      }
    }

    const questionMap = new Map(state.mockQuestions.map((q) => [q.id, q]));
    const lbMeta = state.weeklyLeaderboards.find((l) => l.weekKey === weekKey);
    const resultsReleased =
      user.role === 'admin' ||
      Boolean(lbMeta?.isPublished) ||
      (isSaturday && clock.hour >= 18);

    const reviewQuestions =
      finalizedAttempt && finalizedAttempt.status === 'submitted' && resultsReleased
        ? finalizedAttempt.questionIds
            .map((id) => questionMap.get(id))
            .filter((q): q is NonNullable<typeof q> => Boolean(q))
            .map((q) => {
              const structured = formatStepByStepExplanation({
                explanation: q.explanation,
                questionText: q.questionText,
                topic: q.syllabusTopicTitle ?? q.topic,
                correctOptionLabel: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`,
              });
              return {
                id: q.id,
                subjectId: q.subjectId,
                subjectName: subjectMap.get(q.subjectId) ?? 'Subject',
                questionText: q.questionText,
                options: q.options,
                selectedIndex:
                  typeof finalizedAttempt.answers[q.id] === 'number'
                    ? finalizedAttempt.answers[q.id]
                    : null,
                correctIndex: q.correctIndex,
                explanation: q.explanation,
                stepByStepSteps: structured.steps,
                conceptTip: structured.conceptTip,
              };
            })
        : undefined;

    res.json({
      weekKey,
      examDateLabel: weekKey,
      isSaturdayWindowOpen: isWindowOpen,
      windowMessage,
      combinationKey,
      subjectNames,
      paperApproved: paper.isApproved,
      questionCount: paper.questionIds.length,
      expectedTotalQuestions,
      subjectCounts,
      durationMinutes: paper.durationMinutes,
      resultsReleased,
      scoringNotice: MOCK_SCORING_NOTICE,
      activeAttempt:
        finalizedAttempt && finalizedAttempt.status === 'in_progress'
          ? {
              id: finalizedAttempt.id,
              startedAt: finalizedAttempt.startedAt,
              mustEndAt: finalizedAttempt.mustEndAt,
              remainingSeconds: Math.max(
                0,
                Math.floor((Date.parse(finalizedAttempt.mustEndAt) - Date.now()) / 1000),
              ),
              savedAnswers: finalizedAttempt.answers,
              questions: finalizedAttempt.questionIds
                .map((id) => questionMap.get(id))
                .filter((q): q is NonNullable<typeof q> => Boolean(q))
                .map((q) => ({
                  id: q.id,
                  subjectId: q.subjectId,
                  subjectName: subjectMap.get(q.subjectId) ?? 'Subject',
                  questionText: q.questionText,
                  options: q.options,
                })),
            }
          : null,
      completedAttempt:
        finalizedAttempt && finalizedAttempt.status === 'submitted'
          ? {
              id: finalizedAttempt.id,
              scoreOver400: finalizedAttempt.scoreOver400,
              rawCorrect: finalizedAttempt.rawCorrect,
              totalQuestions: finalizedAttempt.totalQuestions,
              subjectBreakdown: finalizedAttempt.subjectBreakdown,
              submittedAt: finalizedAttempt.submittedAt!,
            }
          : null,
      reviewQuestions,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load Weekly Mock Exam status.' });
  }
});

app.post('/api/mock-exam/start', requireAuth, async (req: AuthenticatedRequest, res) => {
  const clock = getLagosClock();
  const isWindowOpen = clock.dayOfWeekIndex === 6 && clock.hour >= 8 && clock.hour < 18;
  if (!isWindowOpen) {
    res.status(403).json({
      error: 'Weekly Mock Exam can only be started on Saturday between 8:00 AM and 6:00 PM WAT.',
    });
    return;
  }

  try {
    const weekKey = getSaturdayWeekKey(clock);
    const attempt = await store.mutate((state) => {
      const user = state.users.find((u) => u.id === req.authUser!.id);
      if (!user || user.selectedSubjectIds.length !== 4) {
        throw new StoreError('Register your four JAMB subjects before starting the mock exam.', 400);
      }
      if (state.mockAttempts.some((a) => a.weekKey === weekKey && a.userId === user.id)) {
        throw new StoreError('You have already started or completed this week’s mock exam.', 409);
      }
      const paper = ensureMockPaperForCombination(state, weekKey, user.selectedSubjectIds);
      if (!paper.isApproved || paper.questionIds.length === 0) {
        throw new StoreError(
          'Your subject combination mock paper is awaiting administrator approval.',
          403,
        );
      }

      const nowMs = Date.now();
      const closingMs = Date.parse(`${clock.dateKey}T18:00:00+01:00`);
      const mustEndMs = Math.min(nowMs + paper.durationMinutes * 60 * 1000, closingMs);

      const created = {
        id: crypto.randomUUID(),
        weekKey,
        combinationKey: paper.combinationKey,
        userId: user.id,
        studentName: user.fullName,
        questionIds: [...paper.questionIds],
        answers: {},
        startedAt: new Date(nowMs).toISOString(),
        mustEndAt: new Date(mustEndMs).toISOString(),
        submittedAt: null,
        status: 'in_progress' as const,
        rawCorrect: 0,
        totalQuestions: paper.questionIds.length,
        scoreOver400: 0,
        subjectBreakdown: [],
      };
      state.mockAttempts.push(created);
      return created;
    });

    res.status(201).json({ attemptId: attempt.id });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to start Weekly Mock Exam.' });
  }
});

app.post('/api/mock-exam/save', requireAuth, async (req: AuthenticatedRequest, res) => {
  const answers = (req.body?.answers && typeof req.body.answers === 'object'
    ? req.body.answers
    : {}) as Record<string, unknown>;

  try {
    const clock = getLagosClock();
    const weekKey = getSaturdayWeekKey(clock);
    const result = await store.mutate((state) => {
      const att = state.mockAttempts.find(
        (a) => a.weekKey === weekKey && a.userId === req.authUser!.id && a.status === 'in_progress',
      );
      if (!att) throw new StoreError('No active mock exam attempt found.', 404);

      for (const [qId, choice] of Object.entries(answers)) {
        if (typeof choice === 'number' && Number.isInteger(choice) && choice >= 0 && choice <= 3) {
          att.answers[qId] = choice;
        }
      }

      if (Date.now() > Date.parse(att.mustEndAt) + 15_000) {
        const user = state.users.find((u) => u.id === att.userId);
        const graded = gradeMockAttempt(state, att, user?.selectedSubjectIds ?? []);
        att.status = 'submitted';
        att.submittedAt = new Date().toISOString();
        att.rawCorrect = graded.rawCorrect;
        att.totalQuestions = graded.totalQuestions;
        att.scoreOver400 = graded.scoreOver400;
        att.subjectBreakdown = graded.subjectBreakdown;
        const qLookup = new Map(state.mockQuestions.map((q) => [q.id, q]));
        recordQuestionOutcomesForUser(
          state,
          att.userId,
          att.questionIds.map((qId) => {
            const q = qLookup.get(qId);
            const sel = typeof att.answers[qId] === 'number' ? att.answers[qId] : null;
            return {
              questionId: qId,
              selectedIndex: sel,
              isCorrect: Boolean(q && sel === q.correctIndex),
            };
          }),
        );
        return { expiredAutoSubmitted: true };
      }
      return { saved: true };
    });
    res.json(result);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to save mock answers.' });
  }
});

app.post('/api/mock-exam/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
  const answers = (req.body?.answers && typeof req.body.answers === 'object'
    ? req.body.answers
    : {}) as Record<string, unknown>;

  try {
    const clock = getLagosClock();
    const weekKey = getSaturdayWeekKey(clock);
    const completed = await store.mutate((state) => {
      const att = state.mockAttempts.find(
        (a) => a.weekKey === weekKey && a.userId === req.authUser!.id,
      );
      if (!att) throw new StoreError('Mock exam attempt not found.', 404);
      if (att.status === 'submitted') {
        return att;
      }

      for (const [qId, choice] of Object.entries(answers)) {
        if (typeof choice === 'number' && Number.isInteger(choice) && choice >= 0 && choice <= 3) {
          att.answers[qId] = choice;
        }
      }

      const user = state.users.find((u) => u.id === att.userId);
      const graded = gradeMockAttempt(state, att, user?.selectedSubjectIds ?? []);
      att.status = 'submitted';
      att.submittedAt = new Date().toISOString();
      att.rawCorrect = graded.rawCorrect;
      att.totalQuestions = graded.totalQuestions;
      att.scoreOver400 = graded.scoreOver400;
      att.subjectBreakdown = graded.subjectBreakdown;

      const qLookup = new Map(state.mockQuestions.map((q) => [q.id, q]));
      recordQuestionOutcomesForUser(
        state,
        att.userId,
        att.questionIds.map((qId) => {
          const q = qLookup.get(qId);
          const sel = typeof att.answers[qId] === 'number' ? att.answers[qId] : null;
          return {
            questionId: qId,
            selectedIndex: sel,
            isCorrect: Boolean(q && sel === q.correctIndex),
          };
        }),
      );
      recordPeerActivityEvent(state, {
        userId: att.userId,
        kind: 'mock_submit',
        scoreOver400: graded.scoreOver400,
      });
      return att;
    });

    const latestState = await store.loadState();
    const lbMeta = latestState.weeklyLeaderboards.find((l) => l.weekKey === weekKey);
    const isSaturday = clock.dayOfWeekIndex === 6;
    const resultsReleased =
      req.authUser!.role === 'admin' ||
      Boolean(lbMeta?.isPublished) ||
      (isSaturday && clock.hour >= 18);

    const subjectMap = new Map(latestState.subjects.map((s) => [s.id, s.name]));
    const questionMap = new Map(latestState.mockQuestions.map((q) => [q.id, q]));
    const reviewQuestions = resultsReleased
      ? completed.questionIds
          .map((id) => questionMap.get(id))
          .filter((q): q is NonNullable<typeof q> => Boolean(q))
          .map((q) => {
            const structured = formatStepByStepExplanation({
              explanation: q.explanation,
              questionText: q.questionText,
              topic: q.syllabusTopicTitle ?? q.topic,
              correctOptionLabel: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`,
            });
            return {
              id: q.id,
              subjectId: q.subjectId,
              subjectName: subjectMap.get(q.subjectId) ?? 'Subject',
              questionText: q.questionText,
              options: q.options,
              selectedIndex:
                typeof completed.answers[q.id] === 'number' ? completed.answers[q.id] : null,
              correctIndex: q.correctIndex,
              explanation: q.explanation,
              stepByStepSteps: structured.steps,
              conceptTip: structured.conceptTip,
            };
          })
      : undefined;

    res.json({
      resultsReleased,
      scoringNotice: MOCK_SCORING_NOTICE,
      completedAttempt: {
        id: completed.id,
        scoreOver400: completed.scoreOver400,
        rawCorrect: completed.rawCorrect,
        totalQuestions: completed.totalQuestions,
        subjectBreakdown: completed.subjectBreakdown,
        submittedAt: completed.submittedAt,
      },
      reviewQuestions,
    });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to submit mock exam.' });
  }
});

app.get('/api/mock-exam/leaderboard', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    const weekKey =
      typeof req.query.weekKey === 'string' && req.query.weekKey
        ? req.query.weekKey
        : getSaturdayWeekKey(clock);

    const lbMeta = state.weeklyLeaderboards.find((l) => l.weekKey === weekKey);
    const isAdmin = req.authUser!.role === 'admin';
    const isPublished = Boolean(lbMeta?.isPublished);

    if (!isPublished && !isAdmin) {
      res.json({
        weekKey,
        examDateLabel: weekKey,
        isPublished: false,
        scoringNotice: MOCK_SCORING_NOTICE,
        entries: [],
        myPosition: null,
      });
      return;
    }

    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const validAttempts = state.mockAttempts
      .filter((a) => a.weekKey === weekKey && a.status === 'submitted')
      .sort((a, b) => {
        if (b.scoreOver400 !== a.scoreOver400) return b.scoreOver400 - a.scoreOver400;
        return (a.submittedAt ?? '').localeCompare(b.submittedAt ?? '');
      });

    const userMap = new Map(state.users.map((u) => [u.id, u]));
    const viewerId = req.authUser!.id;
    const entries = validAttempts.map((a, idx) => {
      const owner = userMap.get(a.userId);
      const isSelf = a.userId === viewerId;
      const hidden = !isAdmin && !isSelf && owner?.showOnLeaderboard === false;
      const studentName = hidden
        ? 'Anonymous Candidate'
        : !isAdmin && !isSelf && owner?.communityDisplayMode === 'first_name_only'
          ? `${a.studentName.split(/\s+/)[0]} (Candidate)`
          : a.studentName;
      return {
        rank: idx + 1,
        studentId: hidden ? `anon-${idx + 1}` : a.userId,
        studentName,
        combinationLabel: orderSubjectIdsEnglishFirst(a.combinationKey.split('+'))
          .map((id) => subjectMap.get(id)?.split(' ')[0] ?? id)
          .join(' · '),
        subjectScores: a.subjectBreakdown.map((sb) => ({
          subjectId: sb.subjectId,
          subjectName: sb.subjectName,
          scoreOver100: sb.scoreOver100,
        })),
        scoreOver400: a.scoreOver400,
        submittedAt: a.submittedAt!,
      };
    });

    const myAttemptIdx = validAttempts.findIndex((a) => a.userId === viewerId);
    const myPosition = myAttemptIdx >= 0 ? entries[myAttemptIdx] : null;

    res.json({
      weekKey,
      examDateLabel: weekKey,
      isPublished,
      scoringNotice: MOCK_SCORING_NOTICE,
      entries,
      myPosition,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load leaderboard.' });
  }
});

// ==========================================
// STAGE 6: SUNDAY BIBLE PASSAGES & NOTIFICATIONS
// ==========================================

app.get('/api/sunday/passage', requireAuth, async (_req, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    const isSunday = clock.dayOfWeekIndex === 0;
    if (isSunday) {
      const existingNotifKeys = new Set(state.notifications.map((n) => n.dedupeKey).filter(Boolean));
      const needsPublish =
        !state.messages.some((m) => m.dedupeKey === `sunday-bible-msg:${clock.dateKey}`) ||
        state.users.some(
          (u) =>
            u.notificationsEnabled === true &&
            !existingNotifKeys.has(`sunday-bible:${u.id}:${clock.dateKey}`),
        );
      if (needsPublish) {
        await store.mutate(
          (draft) => {
            publishSundayBiblePassageToGeneralClass(draft, clock);
          },
          { scope: 'dynamic' },
        );
      }
    }
    const passage = selectSundayBiblePassage(state, clock.dateKey);
    res.json({
      isSunday,
      dateKey: clock.dateKey,
      passage,
      generalChannelId: 'chan-general',
    });
  } catch {
    res.status(500).json({ error: 'Unable to load Bible passage.' });
  }
});

app.get('/api/notifications', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const list = state.notifications
      .filter((n) => n.userId === 'all' || n.userId === userId)
      .slice(0, 50)
      .map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        isRead: n.readByUserIds.includes(userId),
        createdAt: n.createdAt,
      }));
    res.json({
      notifications: list,
      unreadCount: list.filter((n) => !n.isRead).length,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load notifications.' });
  }
});

// Lightweight background sync feed polled by Android BackgroundNotificationJobService
// so General Class messages, UTME announcements, and Sunday Bible passages notify even when closed
app.get('/api/notifications/background-feed', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const clock = getLagosClock();
    if (clock.dayOfWeekIndex === 0) {
      const existingNotifKeys = new Set(state.notifications.map((n) => n.dedupeKey).filter(Boolean));
      const needsPublish =
        !state.messages.some((m) => m.dedupeKey === `sunday-bible-msg:${clock.dateKey}`) ||
        state.users.some(
          (u) =>
            u.notificationsEnabled === true &&
            !existingNotifKeys.has(`sunday-bible:${u.id}:${clock.dateKey}`),
        );
      if (needsPublish) {
        await store.mutate(
          (draft) => {
            publishSundayBiblePassageToGeneralClass(draft, clock);
          },
          { scope: 'dynamic' },
        );
      }
    }

    const latest = await store.loadState();
    const userId = req.authUser!.id;
    const sinceParam = typeof req.query.since === 'string' ? Date.parse(req.query.since) : 0;
    const sinceMs = Number.isFinite(sinceParam) && sinceParam > 0 ? sinceParam : 0;

    const suppressedAutoPrefixes = [
      'brainstorm:',
      'brainstorm-grade:',
      'tut:',
      'tut-rem:',
      'mock-open:',
      'read-target:',
    ];
    let proactiveCountToday = 0;

    const unreadNotifications = latest.notifications
      .filter((n) => {
        if (n.userId !== 'all' && n.userId !== userId) return false;
        if (n.readByUserIds.includes(userId)) return false;
        const createdMs = Date.parse(n.createdAt);
        if (!Number.isFinite(createdMs) || createdMs < sinceMs) return false;

        // Always allow Sunday Bible passage notifications (on Sundays) and explicit admin/leaderboard updates
        if (n.dedupeKey?.startsWith('sunday-bible:')) {
          return clock.dayOfWeekIndex === 0;
        }
        if (n.dedupeKey?.startsWith('sunday:')) {
          return clock.dayOfWeekIndex === 0;
        }
        if (n.slot === 'admin' || n.dedupeKey?.startsWith('mock-lb:')) {
          return true;
        }
        // Filter out legacy redundant automated broadcast spam so installed APKs stay quiet immediately
        if (
          n.type === 'reading_target' ||
          (n.dedupeKey && suppressedAutoPrefixes.some((prefix) => n.dedupeKey!.startsWith(prefix)))
        ) {
          return false;
        }
        // Hard cap proactive study notifications returned to phone OS at max 2 per WAT day
        if (isProactiveStudyReminder(n)) {
          const nDateKey = getLagosClock(new Date(createdMs)).dateKey;
          if (nDateKey === clock.dateKey) {
            if (proactiveCountToday >= 2) return false;
            proactiveCountToday += 1;
          }
        }
        return true;
      })
      .slice(0, 6)
      .map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        createdAt: n.createdAt,
      }));

    const authUser = req.authUser!;
    const userRecord = latest.users.find((u) => u.id === userId);
    const userSubjectIds = userRecord?.selectedSubjectIds ?? [];
    const accessibleChannels = latest.channels.filter(
      (c) =>
        c.isGeneral ||
        c.id === 'chan-general' ||
        authUser.role === 'admin' ||
        (c.subjectId ? userSubjectIds.includes(c.subjectId) : false) ||
        Boolean(c.memberIds?.includes(userId)),
    );
    const channelMap = new Map(accessibleChannels.map((c) => [c.id, c]));
    const lookbackCutoff = Math.max(sinceMs, Date.now() - 24 * 60 * 60 * 1000);
    const userFullLower = (userRecord?.fullName ?? '').trim().toLowerCase();
    const userFirstLower = userFullLower.split(/\s+/)[0] ?? '';
    const myMessageIds = new Set(
      latest.messages.filter((m) => m.userId === userId).map((m) => m.id),
    );

    const eligibleMessages = latest.messages.filter((m) => {
      if (!channelMap.has(m.channelId)) return false;
      if (m.userId === userId) return false;
      if (m.messageType === 'system' || m.messageType === 'brainstorm_results') return false;
      return Date.parse(m.createdAt) >= lookbackCutoff;
    });

    const priorityGroupMsgs = eligibleMessages.filter((m) => {
      if (m.messageType === 'sunday_bible' && clock.dayOfWeekIndex === 0) return true;
      if (m.replyToId && myMessageIds.has(m.replyToId)) return true;
      if (Array.isArray(m.mentions) && m.mentions.includes(userId)) return true;
      if (userFirstLower.length >= 2) {
        const lowerContent = m.content.toLowerCase();
        if (
          lowerContent.includes(`@${userFirstLower}`) ||
          (userFullLower && lowerContent.includes(`@${userFullLower}`))
        ) {
          return true;
        }
      }
      return false;
    });

    const priorityIds = new Set(priorityGroupMsgs.map((m) => m.id));
    const regularChatter = eligibleMessages.filter((m) => !priorityIds.has(m.id));
    // Throttle ordinary group chatter to at most 1 latest message per poll window to prevent Android notification floods
    const selectedMessages = [
      ...priorityGroupMsgs.slice(-3),
      ...(regularChatter.length > 0 ? [regularChatter[regularChatter.length - 1]] : []),
    ].sort((a, b) => (Date.parse(a.createdAt) || 0) - (Date.parse(b.createdAt) || 0));

    const recentGroupMessages = selectedMessages.map((m) => {
      const ch = channelMap.get(m.channelId);
      return {
        id: m.id,
        channelId: m.channelId,
        channelName: ch?.name ?? 'General Class',
        authorName: m.authorName,
        messageType: m.messageType ?? 'chat',
        content: m.content.slice(0, 200),
        hasAttachment: Boolean(m.attachmentDataUrl),
        createdAt: m.createdAt,
      };
    });

    const generalChannel =
      latest.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? latest.channels[0];
    const recentGeneralMessages = generalChannel
      ? recentGroupMessages.filter((m) => m.channelId === generalChannel.id).slice(-2)
      : [];

    const sundayPassage =
      clock.dayOfWeekIndex === 0 ? selectSundayBiblePassage(latest, clock.dateKey) : null;

    res.json({
      serverNow: new Date().toISOString(),
      isSunday: clock.dayOfWeekIndex === 0,
      unreadNotifications,
      recentGeneralMessages,
      recentGroupMessages,
      sundayPassage: sundayPassage
        ? {
            id: sundayPassage.id,
            reference: sundayPassage.reference,
            passageText: sundayPassage.passageText.slice(0, 180),
          }
        : null,
    });
  } catch {
    res.status(500).json({ error: 'Unable to check background notifications.' });
  }
});

app.get('/api/announcements', requireAuth, async (req, res) => {
  try {
    const categoryFilter =
      typeof req.query.category === 'string' && req.query.category !== 'all'
        ? req.query.category
        : null;
    const announcements = await store.listAnnouncements();
    const filtered = categoryFilter
      ? announcements.filter((a) => (a.category ?? 'academy') === categoryFilter)
      : announcements;
    res.json({ announcements: filtered });
  } catch {
    res.status(500).json({ error: 'Unable to load announcements.' });
  }
});

app.post('/api/notifications/read-all', requireAuth, async (req: AuthenticatedRequest, res) => {
  const userId = req.authUser!.id;
  await store.mutate((state) => {
    for (const n of state.notifications) {
      if ((n.userId === 'all' || n.userId === userId) && !n.readByUserIds.includes(userId)) {
        n.readByUserIds.push(userId);
      }
    }
  });
  res.json({ ok: true });
});

app.post('/api/notifications/:id/read', requireAuth, async (req: AuthenticatedRequest, res) => {
  const userId = req.authUser!.id;
  await store.mutate((state) => {
    const n = state.notifications.find((item) => item.id === req.params.id);
    if (n && !n.readByUserIds.includes(userId)) {
      n.readByUserIds.push(userId);
    }
  });
  res.json({ ok: true });
});

// ==========================================
// ADMINISTRATOR PORTAL & EXPANDED CONTROLS
// ==========================================

app.get('/api/admin/status', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`adminstatus:${ip}`, 30, 60_000)) {
    res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
    return;
  }
  try {
    const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim());
    const adminAccount = await store.findAdminAccount();

    res.json({
      envPasscodeConfigured: envPasscodeSet,
      adminSetupTokenConfigured: Boolean(process.env.ADMIN_SETUP_TOKEN?.trim()),
      adminClaimed: Boolean(adminAccount),
      requiresInitialSetup: !envPasscodeSet && !adminAccount,
    });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/status failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Unable to check administrator status.'),
    });
  }
});

app.post('/api/admin/bootstrap', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`adminbootstrap:${ip}`, 20, 60_000)) {
    res.status(429).json({ error: 'Too many setup attempts. Please wait a minute.' });
    return;
  }

  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    res.status(403).json({
      error: 'Administrator passcode is configured via environment variables. Sign in using the passcode.',
    });
    return;
  }

  const existingAdmin = await store.findAdminAccount().catch(() => null);
  if (existingAdmin) {
    res.status(409).json({
      error: 'Administrator account has already been claimed. Please sign in normally.',
    });
    return;
  }

  const configuredSetupToken = process.env.ADMIN_SETUP_TOKEN?.trim();
  const setupToken = typeof req.body?.setupToken === 'string' ? req.body.setupToken.trim() : '';
  if (!configuredSetupToken) {
    res.status(503).json({
      error: 'Administrator setup is disabled because the server setup token is not configured.',
    });
    return;
  }
  if (!timingSafeEqualString(setupToken, configuredSetupToken)) {
    res.status(403).json({ error: 'A valid server administrator setup token is required.' });
    return;
  }

  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    res.status(400).json({
      error: 'Enter administrator name, valid email, and a strong password (8+ characters).',
    });
    return;
  }

  try {
    const admin = await store.createAdminOnce({
      fullName,
      email,
      phone,
      passwordHash: hashPassword(password),
    });

    const token = signToken(
      {
        sub: admin.id,
        role: 'admin',
        purpose: 'session',
      },
      7 * 24 * 60 * 60,
    );

    setAuthCookie(res, req, token);
    res.status(201).json({ token, user: toPublicProfile(admin) });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/bootstrap failed:', err);
    if (err instanceof StoreError) {
      res.status(err.status).json({
        error: formatBackendStorageError(err, err.message),
      });
      return;
    }
    res.status(500).json({
      error: formatBackendStorageError(err, 'Could not complete administrator setup.'),
    });
  }
});

app.post('/api/admin/login', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`adminlogin:${ip}`, 10, 60_000)) {
    res.status(429).json({ error: 'Too many login attempts. Please wait a minute.' });
    return;
  }

  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  try {
    let admin = await store.findAdminAccount();

    if (admin && email && password) {
      let emailMatches = normalizeEmail(admin.email || '') === email;
      let passwordMatches = emailMatches && verifyPassword(password, admin.passwordHash);

      if ((!emailMatches || !passwordMatches) && store.isSupabaseMode()) {
        const refreshed = await store.refreshUsersAuthFromRemote();
        const refreshedAdmin = refreshed.find((u) => u.role === 'admin') ?? admin;
        admin = refreshedAdmin;
        emailMatches = normalizeEmail(admin.email || '') === email;
        passwordMatches = emailMatches && verifyPassword(password, admin.passwordHash);
      }

      if (!emailMatches) {
        res.status(401).json({ error: 'Administrator email not found. Please verify the admin email address.' });
        return;
      }
      if (!passwordMatches) {
        res.status(401).json({ error: 'Incorrect administrator password. Please check your password and try again.' });
        return;
      }
      const token = signToken(
        {
          sub: admin.id,
          role: 'admin',
          purpose: 'session',
        },
        7 * 24 * 60 * 60,
      );
      setAuthCookie(res, req, token);
      res.json({ token, user: toPublicProfile(admin) });
      return;
    }

    if (envPasscode && passcode) {
      if (!timingSafeEqualString(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid administrator passcode.' });
        return;
      }
      const token = signToken(
        {
          sub: 'env-admin',
          role: 'admin',
          purpose: 'session',
        },
        7 * 24 * 60 * 60,
      );
      setAuthCookie(res, req, token);
      res.json({
        token,
        user: {
          id: 'env-admin',
          fullName: 'LiftOff Administrator',
          email: 'admin@liftoff.local',
          phone: '',
          role: 'admin',
          selectedSubjectIds: [],
          subjectsLocked: false,
          availableReadingMinutes: 180,
          preferredReadingTimes: ['16:00', '20:30'],
          notificationsEnabled: false,
          createdAt: new Date().toISOString(),
        },
      });
      return;
    }

    if (envPasscode && !passcode) {
      res.status(400).json({ error: 'Enter your administrator credentials or server passcode.' });
      return;
    }

    if (!admin) {
      res.status(400).json({ error: 'Administrator account has not been claimed yet. Complete first-run setup.' });
      return;
    }

    res.status(401).json({ error: 'Administrator email and password are required.' });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/login failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Administrator login failed.'),
    });
  }
});

app.post('/api/admin/recover/reset', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`adminrec:${ip}`, 6, 60_000)) {
    res.status(429).json({ error: 'Too many reset attempts. Please wait a minute.' });
    return;
  }

  const email = typeof req.body?.email === 'string' ? normalizeEmail(req.body.email) : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
  const configuredSetupToken = process.env.ADMIN_SETUP_TOKEN?.trim();
  const setupToken = typeof req.body?.setupToken === 'string' ? req.body.setupToken.trim() : '';

  if (!configuredSetupToken || !timingSafeEqualString(setupToken, configuredSetupToken)) {
    res.status(403).json({
      error: 'A valid server administrator recovery token is required.',
    });
    return;
  }

  if (!email || !phone || newPassword.length < 8) {
    res.status(400).json({
      error: 'Enter your registered administrator email, registered phone number, and a new password (8+ characters).',
    });
    return;
  }

  try {
    const state = await store.loadState();
    const admin = state.users.find(
      (u) =>
        u.role === 'admin' &&
        normalizeEmail(u.email || '') === email &&
        phonesMatch(u.phone, phone),
    );

    if (!admin) {
      res.status(401).json({
        error: 'Administrator record matching that email and registered phone number was not found.',
      });
      return;
    }

    await store.updateUserRecovery(admin.id, {
      passwordHash: hashPassword(newPassword),
      recoveryCodeHash: null,
      recoveryExpiresAt: null,
      recoveryRequestedAt: null,
    });

    const token = signToken(
      {
        sub: admin.id,
        role: 'admin',
        purpose: 'session',
      },
      7 * 24 * 60 * 60,
    );
    setAuthCookie(res, req, token);
    const updated = await store.findUserById(admin.id);
    res.json({
      token,
      user: toPublicProfile(updated || admin),
      message: 'Administrator password reset successfully.',
    });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/recover/reset failed:', err);
    res.status(500).json({ error: 'Could not reset administrator password.' });
  }
});

app.get('/api/admin/overview', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    await store.syncRemoteRuntimeIfChanged();
    await sendCachedJson(
      req,
      res,
      'admin-overview',
      store.getStateVersion(),
      () => {
        const students = state.users.filter((u) => u.role === 'student');
        const nowMs = Date.now();
        const activeCodes = state.accessCodes.filter(
          (c) =>
            c.isActive &&
            c.usesCount < c.maxUses &&
            (!c.expiresAt || Date.parse(c.expiresAt) > nowMs),
        ).length;
        const adminAccount = state.users.find((u) => u.role === 'admin');
        return {
          stats: {
            totalStudents: students.length,
            activeAccessCodes: activeCodes,
            totalSubjects: state.subjects.length,
            totalLessons: state.lessons.length,
            totalQuizzes: state.quizzes.length,
            totalAnnouncements: state.announcements.length,
            totalSyllabusTopics: state.syllabusTopics.length,
            totalMockQuestions: state.mockQuestions.length,
          },
          settings: { ...state.settings, aiTutorEnabled: true },
          integrations: {
            storageMode: store.isSupabaseMode() ? 'supabase' : 'local',
            supabaseBackendConfigured: store.isSupabaseMode(),
            supabaseRealtimeConfigured: Boolean(
              process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY,
            ),
            adminPasscodeEnvConfigured: Boolean(process.env.ADMIN_PASSCODE?.trim()),
            adminAccountClaimed: Boolean(adminAccount),
            whatsappGroupConfigured: !state.settings.whatsappGroupLink.includes('PLACEHOLDER'),
            whatsappNumberConfigured:
              state.settings.adminWhatsappNumber !== 'PLACEHOLDER_ADMIN_NUMBER',
            aiApiKeyConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
            aiTutorEnabled: true,
            jambExamDateConfigured: Boolean(state.settings.jambExamDate),
            emailConfigured: getEmailDeliveryStatus().configured,
            emailProvider: getEmailDeliveryStatus().provider,
          },
        };
      },
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to load admin overview.' });
  }
});

app.patch('/api/admin/settings', requireAuth, requireAdmin, async (req, res) => {
  const patch: Record<string, unknown> = {};

  if (typeof req.body?.whatsappGroupLink === 'string') {
    const sanitizedLink = sanitizeHttpUrl(req.body.whatsappGroupLink);
    if (!sanitizedLink) {
      res.status(400).json({ error: 'WhatsApp group link must be a valid https:// or http:// URL.' });
      return;
    }
    patch.whatsappGroupLink = sanitizedLink;
  }

  if (typeof req.body?.adminWhatsappNumber === 'string') {
    const sanitizedNumber = sanitizeWhatsappNumber(req.body.adminWhatsappNumber);
    if (!sanitizedNumber) {
      res.status(400).json({ error: 'Enter a valid WhatsApp phone number (with country code).' });
      return;
    }
    patch.adminWhatsappNumber = sanitizedNumber;
  }

  if (typeof req.body?.academyTagline === 'string' && req.body.academyTagline.trim()) {
    patch.academyTagline = req.body.academyTagline.trim();
  }

  if (req.body?.jambExamDate !== undefined) {
    if (req.body.jambExamDate === null || req.body.jambExamDate === '') {
      patch.jambExamDate = null;
    } else if (typeof req.body.jambExamDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.body.jambExamDate)) {
      patch.jambExamDate = req.body.jambExamDate;
    } else {
      res.status(400).json({ error: 'JAMB exam date must be formatted as YYYY-MM-DD.' });
      return;
    }
  }

  if (req.body?.jambExamWindowStart !== undefined) {
    if (req.body.jambExamWindowStart === null || req.body.jambExamWindowStart === '') {
      patch.jambExamWindowStart = null;
    } else if (
      typeof req.body.jambExamWindowStart === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(req.body.jambExamWindowStart)
    ) {
      patch.jambExamWindowStart = req.body.jambExamWindowStart;
    } else {
      res.status(400).json({ error: 'Window start date must be formatted as YYYY-MM-DD.' });
      return;
    }
  }

  if (req.body?.jambExamWindowEnd !== undefined) {
    if (req.body.jambExamWindowEnd === null || req.body.jambExamWindowEnd === '') {
      patch.jambExamWindowEnd = null;
    } else if (
      typeof req.body.jambExamWindowEnd === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(req.body.jambExamWindowEnd)
    ) {
      patch.jambExamWindowEnd = req.body.jambExamWindowEnd;
    } else {
      res.status(400).json({ error: 'Window end date must be formatted as YYYY-MM-DD.' });
      return;
    }
  }

  if (typeof req.body?.jambExamLabel === 'string' && req.body.jambExamLabel.trim()) {
    patch.jambExamLabel = req.body.jambExamLabel.trim();
  }

  if (req.body?.mockScoringConfig && typeof req.body.mockScoringConfig === 'object') {
    const currentSettings = await store.getSettings();
    const cfg = req.body.mockScoringConfig as Record<string, unknown>;
    const engCount = Number(cfg.englishQuestionCount ?? currentSettings.mockScoringConfig.englishQuestionCount);
    const subjCount = Number(cfg.subjectQuestionCount ?? currentSettings.mockScoringConfig.subjectQuestionCount);
    const maxScore = Number(cfg.subjectMaxScore ?? currentSettings.mockScoringConfig.subjectMaxScore);
    const durMin = Number(cfg.durationMinutes ?? currentSettings.mockScoringConfig.durationMinutes);
    patch.mockScoringConfig = {
      englishQuestionCount:
        Number.isInteger(engCount) && engCount >= 1 && engCount <= 120 ? engCount : 60,
      subjectQuestionCount:
        Number.isInteger(subjCount) && subjCount >= 1 && subjCount <= 100 ? subjCount : 40,
      subjectMaxScore: Number.isFinite(maxScore) && maxScore >= 10 && maxScore <= 200 ? maxScore : 100,
      durationMinutes: Number.isInteger(durMin) && durMin >= 15 && durMin <= 240 ? durMin : 120,
      negativeMarking: Boolean(cfg.negativeMarking),
    };
  }

  patch.aiTutorEnabled = true;

  if (typeof req.body?.cooperativeTutorialsEnabled === 'boolean') {
    patch.cooperativeTutorialsEnabled = req.body.cooperativeTutorialsEnabled;
  }

  if (
    req.body?.mockClosingPolicy === 'auto_submit_saved' ||
    req.body?.mockClosingPolicy === 'exclude_incomplete'
  ) {
    patch.mockClosingPolicy = req.body.mockClosingPolicy;
  }

  try {
    const updated = await store.updateSettings(patch);
    res.json({ settings: updated });
  } catch {
    res.status(500).json({ error: 'Unable to update settings.' });
  }
});

// Access Code Management
app.get('/api/admin/codes', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.loadState();
    await sendCachedJson(
      req,
      res,
      'admin-codes',
      store.getStateVersion(),
      async () => {
        const codes = await store.listAccessCodes();
        return {
          codes: codes.map((c) => ({
            id: c.id,
            codePreview: c.codePreview,
            label: c.label,
            maxUses: c.maxUses,
            usesCount: c.usesCount,
            activatedAt: c.activatedAt ?? null,
            expiresAt: c.expiresAt,
            isActive: c.isActive,
            createdAt: c.createdAt,
          })),
        };
      },
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to list access codes.' });
  }
});

app.post('/api/admin/codes', requireAuth, requireAdmin, async (req, res) => {
  const label = typeof req.body?.label === 'string' ? req.body.label.trim() : 'Student Access';
  const maxUsesRaw = Number(req.body?.maxUses ?? 1);
  const expiresInHoursRaw = req.body?.expiresInHours ? Number(req.body.expiresInHours) : null;

  const maxUses = Number.isInteger(maxUsesRaw) && maxUsesRaw >= 1 && maxUsesRaw <= 500 ? maxUsesRaw : 1;
  const expiresAt =
    expiresInHoursRaw && Number.isFinite(expiresInHoursRaw) && expiresInHoursRaw > 0
      ? new Date(Date.now() + expiresInHoursRaw * 3600 * 1000).toISOString()
      : null;

  try {
    const plaintextCode = generateReadableAccessCode();
    const codeHash = hashAccessCode(plaintextCode);
    const codePreview = `${plaintextCode.slice(0, 6)}••••${plaintextCode.slice(-2)}`;

    const created = await store.createAccessCode({
      codeHash,
      codePreview,
      label: label || 'Student Access',
      maxUses,
      expiresAt,
    });

    res.status(201).json({
      code: {
        id: created.id,
        codePreview: created.codePreview,
        codePlaintext: plaintextCode,
        label: created.label,
        maxUses: created.maxUses,
        usesCount: created.usesCount,
        activatedAt: created.activatedAt ?? null,
        expiresAt: created.expiresAt,
        isActive: created.isActive,
        createdAt: created.createdAt,
      },
    });
  } catch {
    res.status(500).json({ error: 'Unable to generate access code.' });
  }
});

app.patch('/api/admin/codes/:id', requireAuth, requireAdmin, async (req, res) => {
  const isActive = Boolean(req.body?.isActive);
  try {
    const updated = await store.toggleAccessCodeActive(req.params.id, isActive);
    if (!updated) {
      res.status(404).json({ error: 'Access code not found.' });
      return;
    }
    res.json({ code: updated });
  } catch {
    res.status(500).json({ error: 'Unable to update access code.' });
  }
});

app.delete('/api/admin/codes/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.deleteAccessCode(req.params.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete access code.' });
  }
});

// Student Directory, Subject Correction & Reading Accountability Monitor
app.get('/api/admin/students', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    await store.syncRemoteRuntimeIfChanged();
    await sendCachedJson(
      req,
      res,
      'admin-students',
      store.getStateVersion(),
      () => {
        const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
        const lessonCountByUser = new Map<string, number>();
        for (const p of state.lessonProgress) {
          lessonCountByUser.set(p.userId, (lessonCountByUser.get(p.userId) ?? 0) + 1);
        }
        const topicCountByUser = new Map<string, number>();
        for (const p of state.syllabusProgress) {
          topicCountByUser.set(p.userId, (topicCountByUser.get(p.userId) ?? 0) + 1);
        }
        const attemptsByUser = new Map<string, { count: number; pctSum: number }>();
        for (const a of state.quizAttempts) {
          const entry = attemptsByUser.get(a.userId) ?? { count: 0, pctSum: 0 };
          entry.count += 1;
          entry.pctSum += (a.score / a.totalQuestions) * 100;
          attemptsByUser.set(a.userId, entry);
        }
        const students = state.users
          .filter((u) => u.role === 'student')
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

        const rows = students.map((s) => {
          const attemptAgg = attemptsByUser.get(s.id);
          const averageScore =
            attemptAgg && attemptAgg.count > 0
              ? Math.round(attemptAgg.pctSum / attemptAgg.count)
              : null;
          const readingStats = computeReadingStats(state, s);

          return {
            id: s.id,
            fullName: s.fullName,
            email: s.email,
            phone: s.phone,
            createdAt: s.createdAt,
            accessActivatedAt: s.accessActivatedAt ?? null,
            accessExpiresAt: s.accessExpiresAt ?? null,
            accessExpired: isStudentAccessExpired(s, state),
            selectedSubjectIds: s.selectedSubjectIds,
            selectedSubjectNames: s.selectedSubjectIds.map((id) => subjectMap.get(id) ?? id),
            subjectsLocked: s.subjectsLocked,
            pendingSubjectChangeRequest: s.pendingSubjectChangeRequest,
            completedLessons: lessonCountByUser.get(s.id) ?? 0,
            completedTopics: topicCountByUser.get(s.id) ?? 0,
            totalReadingHours: readingStats.totalHours,
            consistencyPercentage: readingStats.consistencyPercentage,
            quizzesTaken: attemptAgg?.count ?? 0,
            averageScore,
            hasPendingRecovery: Boolean(s.recoveryRequestedAt),
          };
        });

        return { students: rows };
      },
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to load students.' });
  }
});

// Real-Time Student Analytics & Performance Intelligence Report
app.get('/api/admin/analytics', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    await store.syncRemoteRuntimeIfChanged();
    await sendCachedJson(
      req,
      res,
      'admin-analytics',
      store.getStateVersion(),
      () => buildAdminStudentAnalyticsReport(state),
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to compute real-time student analytics.' });
  }
});

// Send targeted study nudge or feedback notification to a specific student
app.post('/api/admin/students/:id/notify', requireAuth, requireAdmin, async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (title.length < 3 || body.length < 5) {
    res.status(400).json({ error: 'Notification title and message are required.' });
    return;
  }

  try {
    await store.mutate((state) => {
      const student = state.users.find((u) => u.id === req.params.id && u.role === 'student');
      if (!student) throw new StoreError('Student not found.', 404);
      pushNotification(state, {
        userId: student.id,
        type: 'reading_reminder',
        slot: 'admin',
        title,
        body,
      });
    }, { scope: 'dynamic' });
    res.status(201).json({ ok: true });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to send student notification.' });
  }
});

app.patch('/api/admin/students/:id/subjects', requireAuth, requireAdmin, async (req, res) => {
  const subjectIdsRaw = Array.isArray(req.body?.subjectIds) ? req.body.subjectIds : [];
  try {
    await store.mutate((state) => {
      const student = state.users.find((u) => u.id === req.params.id && u.role === 'student');
      if (!student) throw new StoreError('Student not found.', 404);
      const validation = validateUtmeCombination(state.subjects, subjectIdsRaw);
      if (!validation.ok) {
        throw new StoreError(validation.error, 400);
      }
      student.selectedSubjectIds = validation.subjectIds;
      student.subjectsLocked = true;
      student.pendingSubjectChangeRequest = null;
      syncChannelMemberships(state);
      pushNotification(state, {
        userId: student.id,
        type: 'system',
        title: 'JAMB Subject Combination Updated',
        body: 'An administrator has updated your four registered JAMB subjects and recalculated your syllabus plan.',
      });
    }, { scope: 'dynamic' });
    res.json({ ok: true });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to update student subject combination.' });
  }
});

app.post('/api/admin/students/:id/reset-code', requireAuth, requireAdmin, async (req, res) => {
  try {
    let student = await store.findUserById(req.params.id);
    if (!student && store.isSupabaseMode()) {
      await store.syncRemoteRuntimeIfChanged(true);
      student = await store.findUserById(req.params.id);
    }
    if (!student || student.role !== 'student') {
      res.status(404).json({ error: 'Student not found.' });
      return;
    }
    const recoveryCode = generateRecoveryCode();
    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    await store.updateUserRecovery(student.id, {
      recoveryCodeHash: hashAccessCode(recoveryCode),
      recoveryExpiresAt: expiresAt,
    });
    let emailedTo: string | null = null;
    if (getEmailDeliveryStatus().configured) {
      const mailRes = await sendPasswordResetEmail({
        toEmail: student.email,
        studentName: student.fullName,
        recoveryCode,
        expiresMinutes: 120,
      });
      if (mailRes.sent) {
        emailedTo = student.email;
      }
    }
    res.json({
      studentName: student.fullName,
      recoveryCode,
      expiresAt,
      emailedTo,
    });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/students/:id/reset-code failed:', err);
    res.status(500).json({ error: 'Unable to generate recovery code.' });
  }
});

// Admin Syllabus Management
app.get('/api/admin/syllabus', requireAuth, requireAdmin, async (req, res) => {
  const state = await store.loadState();
  await sendCachedJson(
    req,
    res,
    'admin-syllabus',
    store.getContentVersion(),
    () => {
      const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
      return {
        topics: state.syllabusTopics.map((t) => ({
          ...t,
          subjectName: subjectMap.get(t.subjectId) ?? t.subjectId,
        })),
      };
    },
    'private, no-cache',
  );
});

app.post('/api/admin/syllabus', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const section = typeof req.body?.section === 'string' ? req.body.section.trim() : '';
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const subtopicsRaw = Array.isArray(req.body?.subtopics) ? req.body.subtopics : [];
  const objectivesRaw = Array.isArray(req.body?.objectives) ? req.body.objectives : [];
  const recommendedMinutes = Number(req.body?.recommendedMinutes ?? 45);
  const examYear =
    typeof req.body?.examYear === 'string' && req.body.examYear.trim()
      ? req.body.examYear.trim()
      : '2027 (Admin Entry)';
  const source =
    typeof req.body?.source === 'string' && req.body.source.trim()
      ? req.body.source.trim()
      : 'LiftOff Admin / IBASS';
  const sourceUrl =
    typeof req.body?.sourceUrl === 'string' && req.body.sourceUrl.trim()
      ? sanitizeHttpUrl(req.body.sourceUrl.trim()) || 'https://ibass.jamb.gov.ng/'
      : 'https://ibass.jamb.gov.ng/';
  const verificationStatus =
    req.body?.verificationStatus === 'verified' ||
    req.body?.verificationStatus === 'rejected' ||
    req.body?.verificationStatus === 'reference_unverified'
      ? req.body.verificationStatus
      : req.body?.isOfficialVerified
        ? 'verified'
        : 'reference_unverified';

  if (!subjectId || !section || !title) {
    res.status(400).json({ error: 'Subject, section, and topic title are required.' });
    return;
  }

  const topic = await store.mutate((state) => {
    const item = {
      id: `syl-${crypto.randomBytes(4).toString('hex')}`,
      subjectId,
      examYear,
      section,
      title,
      subtopics: subtopicsRaw.map((x: unknown) => String(x).trim()).filter(Boolean),
      objectives: objectivesRaw.map((x: unknown) => String(x).trim()).filter(Boolean),
      recommendedMinutes: Number.isFinite(recommendedMinutes) ? Math.max(15, recommendedMinutes) : 45,
      sortOrder: state.syllabusTopics.filter((t) => t.subjectId === subjectId).length + 1,
      source,
      sourceUrl,
      verificationStatus,
      isOfficialVerified: verificationStatus === 'verified',
    };
    state.syllabusTopics.push(item);
    return item;
  });

  res.status(201).json({ topic });
});

app.patch('/api/admin/syllabus/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    const t = state.syllabusTopics.find((item) => item.id === req.params.id);
    if (!t) throw new StoreError('Syllabus topic not found.', 404);
    if (
      req.body?.verificationStatus === 'verified' ||
      req.body?.verificationStatus === 'reference_unverified' ||
      req.body?.verificationStatus === 'rejected'
    ) {
      t.verificationStatus = req.body.verificationStatus;
      t.isOfficialVerified = req.body.verificationStatus === 'verified';
    } else if (typeof req.body?.isOfficialVerified === 'boolean') {
      t.isOfficialVerified = req.body.isOfficialVerified;
      t.verificationStatus = req.body.isOfficialVerified ? 'verified' : 'reference_unverified';
    }
    if (typeof req.body?.title === 'string' && req.body.title.trim()) {
      t.title = req.body.title.trim();
    }
    if (typeof req.body?.section === 'string' && req.body.section.trim()) {
      t.section = req.body.section.trim();
    }
    if (typeof req.body?.examYear === 'string' && req.body.examYear.trim()) {
      t.examYear = req.body.examYear.trim();
    }
    if (typeof req.body?.source === 'string' && req.body.source.trim()) {
      t.source = req.body.source.trim();
    }
    if (typeof req.body?.sourceUrl === 'string' && req.body.sourceUrl.trim()) {
      const safe = sanitizeHttpUrl(req.body.sourceUrl.trim());
      if (safe) t.sourceUrl = safe;
    }
    if (Array.isArray(req.body?.subtopics)) {
      t.subtopics = req.body.subtopics.map((x: unknown) => String(x).trim()).filter(Boolean);
    }
    if (Array.isArray(req.body?.objectives)) {
      t.objectives = req.body.objectives.map((x: unknown) => String(x).trim()).filter(Boolean);
    }
    if (req.body?.recommendedMinutes !== undefined && Number.isFinite(Number(req.body.recommendedMinutes))) {
      t.recommendedMinutes = Math.max(15, Number(req.body.recommendedMinutes));
    }
  });
  res.json({ ok: true });
});

app.post('/api/admin/syllabus/bulk-verify', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const verificationStatus =
    req.body?.verificationStatus === 'verified' ? 'verified' : 'reference_unverified';
  const examYear =
    typeof req.body?.examYear === 'string' && req.body.examYear.trim()
      ? req.body.examYear.trim()
      : undefined;

  if (!subjectId) {
    res.status(400).json({ error: 'Select a subject first.' });
    return;
  }

  const updatedCount = await store.mutate((state) => {
    let count = 0;
    for (const t of state.syllabusTopics) {
      if (t.subjectId === subjectId && t.verificationStatus !== 'rejected') {
        t.verificationStatus = verificationStatus;
        t.isOfficialVerified = verificationStatus === 'verified';
        if (examYear) t.examYear = examYear;
        count += 1;
      }
    }
    return count;
  });

  res.json({ ok: true, updatedCount });
});

app.post('/api/admin/syllabus/replace-subject', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const examYear =
    typeof req.body?.examYear === 'string' && req.body.examYear.trim()
      ? req.body.examYear.trim()
      : '2027';
  const source =
    typeof req.body?.source === 'string' && req.body.source.trim()
      ? req.body.source.trim()
      : 'JAMB Official IBASS';
  const rawSourceUrl =
    typeof req.body?.sourceUrl === 'string' ? req.body.sourceUrl.trim() : 'https://ibass.jamb.gov.ng/';
  const sourceUrl = sanitizeHttpUrl(rawSourceUrl) || 'https://ibass.jamb.gov.ng/';
  const markVerified = Boolean(req.body?.markVerified);
  const topicsRaw = Array.isArray(req.body?.topics) ? req.body.topics : [];

  if (!subjectId || topicsRaw.length === 0) {
    res.status(400).json({ error: 'Subject ID and at least one syllabus topic are required.' });
    return;
  }

  try {
    const insertedCount = await store.mutate((state) => {
      const removedIds = new Set(
        state.syllabusTopics.filter((t) => t.subjectId === subjectId).map((t) => t.id),
      );
      state.syllabusTopics = state.syllabusTopics.filter((t) => t.subjectId !== subjectId);
      state.syllabusProgress = state.syllabusProgress.filter((p) => !removedIds.has(p.topicId));

      let count = 0;
      topicsRaw.forEach((rawItem: unknown, idx: number) => {
        if (!rawItem || typeof rawItem !== 'object') return;
        const item = rawItem as Record<string, unknown>;
        const title = typeof item.title === 'string' ? item.title.trim() : '';
        const section =
          typeof item.section === 'string' && item.section.trim()
            ? item.section.trim()
            : 'Core Syllabus';
        if (!title) return;
        const subtopics = Array.isArray(item.subtopics)
          ? item.subtopics.map((x) => String(x).trim()).filter(Boolean)
          : [];
        const objectives = Array.isArray(item.objectives)
          ? item.objectives.map((x) => String(x).trim()).filter(Boolean)
          : [];
        const mins = Number(item.recommendedMinutes ?? 45);
        state.syllabusTopics.push({
          id: `syl-rep-${crypto.randomBytes(4).toString('hex')}`,
          subjectId,
          examYear,
          section,
          title,
          subtopics,
          objectives,
          recommendedMinutes: Number.isFinite(mins) ? Math.max(15, mins) : 45,
          sortOrder: idx + 1,
          source,
          sourceUrl,
          verificationStatus: markVerified ? 'verified' : 'reference_unverified',
          isOfficialVerified: markVerified,
        });
        count += 1;
      });
      if (count === 0) {
        throw new StoreError('No valid syllabus topic entries found in upload.', 400);
      }
      return count;
    });
    res.json({ ok: true, insertedCount });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to replace syllabus for this subject.' });
  }
});

app.delete('/api/admin/syllabus/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    state.syllabusTopics = state.syllabusTopics.filter((t) => t.id !== req.params.id);
    state.syllabusProgress = state.syllabusProgress.filter((p) => p.topicId !== req.params.id);
  });
  res.json({ ok: true });
});

// Admin Tutorial & Assignment Controls
app.post('/api/admin/tutorials/trigger', requireAuth, requireAdmin, async (req, res) => {
  try {
    const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : undefined;
    const topicTitle = typeof req.body?.topicTitle === 'string' ? req.body.topicTitle : undefined;
    const session = await triggerTutorialNow(store, subjectId, topicTitle);
    res.json({ session });
  } catch {
    res.status(500).json({ error: 'Unable to trigger cooperative tutorial.' });
  }
});

app.post('/api/admin/tutorials/:id/generate-assignment', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    const session = state.tutorialSessions.find((t) => t.id === req.params.id);
    if (!session) {
      res.status(404).json({ error: 'Tutorial session not found.' });
      return;
    }

    const gen = await generateCooperativeAssignmentQuestions({
      aiTutorEnabled: state.settings.aiTutorEnabled,
      subjectName: session.subjectName,
      topicTitle: session.topicTitle,
    });
    if (!gen.ok) {
      res.status(503).json({ error: gen.status.message });
      return;
    }

    const clock = getLagosClock();
    const dueDaysOffset = clock.dayOfWeekIndex === 6 ? 2 : 1;
    const dueDateKey = addDaysToDateKey(clock.dateKey, dueDaysOffset);

    const created = await store.mutate((draft) => {
      const target = draft.tutorialSessions.find((t) => t.id === req.params.id);
      const id = crypto.randomUUID();
      if (target) target.assignmentId = id;
      const assignment = {
        id,
        tutorialId: session.id,
        subjectId: session.subjectId,
        subjectName: session.subjectName,
        title: `${session.subjectName}: ${session.topicTitle} — Daily Assignment`,
        dueAt: `${dueDateKey}T12:00:00+01:00`,
        reviewStatus: 'pending_review' as const,
        questions: gen.questions.map((q) => ({ id: crypto.randomUUID(), ...q })),
        submissions: [],
        createdAt: new Date().toISOString(),
      };
      draft.assignments.unshift(assignment);
      pushNotification(draft, {
        userId: 'all',
        type: 'assignment',
        title: `New Daily Assignment Ready: ${session.subjectName}`,
        body: `Complete "${assignment.title}" before 12:00 PM on the next study day. Verified answers and rankings publish after admin key review.`,
      });
      return assignment;
    });

    res.status(201).json({ assignment: created });
  } catch {
    res.status(500).json({ error: 'Unable to generate assignment.' });
  }
});

app.patch('/api/admin/assignments/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const updated = await store.mutate((state) => {
      const a = state.assignments.find((item) => item.id === req.params.id);
      if (!a) throw new StoreError('Assignment not found.', 404);
      if (req.body?.reviewStatus === 'approved_published' || req.body?.reviewStatus === 'pending_review') {
        a.reviewStatus = req.body.reviewStatus;
        if (a.reviewStatus === 'approved_published') {
          pushNotification(state, {
            userId: 'all',
            type: 'assignment',
            title: `Assignment Results Published: ${a.subjectName}`,
            body: `Check your graded score, explanations, and rankings for "${a.title}".`,
          });
        }
      }
      if (Array.isArray(req.body?.questions)) {
        // Re-grade submissions if admin updates answer keys
        a.questions = req.body.questions;
        for (const sub of a.submissions) {
          let score = 0;
          a.questions.forEach((q, idx) => {
            if (sub.answers[idx] === q.correctIndex) score += 1;
          });
          sub.score = score;
          sub.totalQuestions = a.questions.length;
        }
      }
      return a;
    });
    res.json({ assignment: updated });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to update assignment.' });
  }
});

// Admin Mock Question Bank, Coverage Audit & Paper Approval
function normalizeSourceLabel(val: unknown): MockQuestionSourceLabel {
  if (
    val === 'verified_past_question' ||
    val === 'liftoff_original_practice' ||
    val === 'admin_authored' ||
    val === 'practice_bank'
  ) {
    return val;
  }
  return 'admin_authored';
}

function normalizeVerificationStatus(
  rawStatus: unknown,
  rawIsApproved: unknown,
): MockQuestionVerificationStatus {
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
  if (rawStatus === 'pending_review') {
    return 'awaiting_review';
  }
  if (typeof rawIsApproved === 'boolean') {
    return rawIsApproved ? 'approved' : 'awaiting_review';
  }
  return 'awaiting_review';
}

app.get('/api/admin/mock-coverage', requireAuth, requireAdmin, async (req, res) => {
  const state = await store.loadState();
  await sendCachedJson(
    req,
    res,
    'admin-mock-coverage',
    store.getContentVersion(),
    () => ({ coverageReport: getCachedMockCoverageReport(state) }),
    'private, no-cache',
  );
});

app.get('/api/admin/mock-bank', requireAuth, requireAdmin, async (req, res) => {
  const state = await store.loadState();
  const clock = getLagosClock();
  const weekKey = getSaturdayWeekKey(clock);
  await sendCachedJson(
    req,
    res,
    `admin-mock-bank:${weekKey}`,
    store.getStateVersion(),
    () => {
      const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
      const topicTitleMap = new Map(state.syllabusTopics.map((t) => [t.id, t.title]));
      return {
        weekKey,
        scoringConfig: state.settings.mockScoringConfig,
        scoringNotice: MOCK_SCORING_NOTICE,
        coverageReport: getCachedMockCoverageReport(state),
        questions: state.mockQuestions.map((q) => {
          const rawStatus = q.verificationStatus as string | undefined;
          const status =
            rawStatus === 'pending_review'
              ? 'awaiting_review'
              : rawStatus ?? (q.isApproved ? 'approved' : 'awaiting_review');
          return {
            ...q,
            subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
            syllabusTopicTitle:
              q.syllabusTopicTitle ??
              (q.syllabusTopicId ? topicTitleMap.get(q.syllabusTopicId) : undefined),
            verificationStatus: status,
            humanReviewed: Boolean(q.humanReviewed),
          };
        }),
        papers: state.mockPapers
          .filter((p) => p.weekKey === weekKey)
          .map((p) => {
            const counts = getPaperSubjectCounts(state, p);
            return {
              ...p,
              subjectNames: orderSubjectIdsEnglishFirst(p.subjectIds).map(
                (id) => subjectMap.get(id) ?? id,
              ),
              subjectCounts: counts.subjectCounts,
              expectedTotalQuestions: counts.expectedTotalQuestions,
            };
          }),
      };
    },
    'private, no-cache',
  );
});

app.post('/api/admin/mock-questions', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const syllabusTopicId =
    typeof req.body?.syllabusTopicId === 'string' && req.body.syllabusTopicId.trim()
      ? req.body.syllabusTopicId.trim()
      : null;
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : 'General';
  const difficulty =
    req.body?.difficulty === 'easy' || req.body?.difficulty === 'hard'
      ? req.body.difficulty
      : 'medium';
  const questionText = typeof req.body?.questionText === 'string' ? req.body.questionText.trim() : '';
  const optionsRaw = Array.isArray(req.body?.options) ? req.body.options : [];
  const correctIndex = Number(req.body?.correctIndex ?? 0);
  const explanation = typeof req.body?.explanation === 'string' ? req.body.explanation.trim() : '';
  const sourceLabel = normalizeSourceLabel(req.body?.sourceLabel);
  const sourceDetail =
    typeof req.body?.sourceDetail === 'string' && req.body.sourceDetail.trim()
      ? req.body.sourceDetail.trim()
      : sourceLabel === 'verified_past_question'
        ? 'Verified Official JAMB Past Question'
        : 'Administrator Authored Question (IBASS Aligned)';
  const verificationStatus = normalizeVerificationStatus(
    req.body?.verificationStatus,
    req.body?.isApproved ?? true,
  );
  const humanReviewed =
    typeof req.body?.humanReviewed === 'boolean' ? req.body.humanReviewed : true;

  if (
    !subjectId ||
    !questionText ||
    optionsRaw.length !== 4 ||
    optionsRaw.some((o: unknown) => typeof o !== 'string' || !o.trim()) ||
    !Number.isInteger(correctIndex) ||
    correctIndex < 0 ||
    correctIndex > 3
  ) {
    res.status(400).json({ error: 'Subject, question, 4 options, and valid answer index are required.' });
    return;
  }

  try {
    const created = await store.mutate((state) => {
      const normalized = questionText.toLowerCase();
      const duplicate = state.mockQuestions.find(
        (existing) =>
          existing.subjectId === subjectId && existing.questionText.trim().toLowerCase() === normalized,
      );
      if (duplicate) {
        throw new StoreError('A question with identical text already exists in this subject.', 409);
      }

      const matchedTopic = syllabusTopicId
        ? state.syllabusTopics.find((t) => t.id === syllabusTopicId && t.subjectId === subjectId)
        : undefined;
      const q = {
        id: `mq-${crypto.randomBytes(4).toString('hex')}`,
        subjectId,
        syllabusTopicId: matchedTopic?.id ?? null,
        syllabusTopicTitle: matchedTopic?.title ?? undefined,
        topic: topic || matchedTopic?.title || 'General',
        difficulty: difficulty as 'easy' | 'medium' | 'hard',
        questionText,
        options: [
          optionsRaw[0].trim(),
          optionsRaw[1].trim(),
          optionsRaw[2].trim(),
          optionsRaw[3].trim(),
        ] as [string, string, string, string],
        correctIndex,
        explanation: explanation || 'Review the corresponding syllabus topic.',
        sourceLabel,
        sourceDetail,
        verificationStatus,
        humanReviewed,
        isApproved: verificationStatus === 'approved',
        createdAt: new Date().toISOString(),
      };
      state.mockQuestions.unshift(q);
      return q;
    });
    res.status(201).json({ question: created });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to add mock question.' });
  }
});

app.post('/api/admin/mock-questions/bulk', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const itemsRaw = Array.isArray(req.body?.questions) ? req.body.questions : [];
  const defaultSourceLabel = normalizeSourceLabel(req.body?.sourceLabel);
  const defaultVerificationStatus =
    req.body?.verificationStatus !== undefined || req.body?.isApproved !== undefined
      ? normalizeVerificationStatus(req.body?.verificationStatus, req.body?.isApproved)
      : defaultSourceLabel === 'liftoff_original_practice'
        ? 'generated'
        : 'awaiting_review';
  const defaultHumanReviewed =
    typeof req.body?.humanReviewed === 'boolean' ? req.body.humanReviewed : false;

  if (!subjectId || itemsRaw.length === 0) {
    res.status(400).json({ error: 'Subject ID and a non-empty questions array are required.' });
    return;
  }

  try {
    const result = await store.mutate((state) => {
      const subjectTopics = state.syllabusTopics.filter((t) => t.subjectId === subjectId);
      const topicById = new Map(subjectTopics.map((t) => [t.id, t]));
      const topicByTitle = new Map(subjectTopics.map((t) => [t.title.trim().toLowerCase(), t]));

      const existingTexts = new Set(
        state.mockQuestions
          .filter((q) => q.subjectId === subjectId)
          .map((q) => q.questionText.trim().toLowerCase()),
      );
      let addedCount = 0;
      let skippedDuplicates = 0;

      for (const rawItem of itemsRaw) {
        if (!rawItem || typeof rawItem !== 'object') continue;
        const item = rawItem as Record<string, unknown>;
        const qText = typeof item.questionText === 'string' ? item.questionText.trim() : '';
        const opts = Array.isArray(item.options) ? item.options : [];
        const cIdx = Number(item.correctIndex);
        if (
          !qText ||
          opts.length !== 4 ||
          opts.some((o) => typeof o !== 'string' || !o.trim()) ||
          !Number.isInteger(cIdx) ||
          cIdx < 0 ||
          cIdx > 3
        ) {
          continue;
        }
        const norm = qText.toLowerCase();
        if (existingTexts.has(norm)) {
          skippedDuplicates += 1;
          continue;
        }
        existingTexts.add(norm);

        const matchedTopic =
          (typeof item.syllabusTopicId === 'string' ? topicById.get(item.syllabusTopicId) : undefined) ??
          (typeof item.syllabusTopicTitle === 'string'
            ? topicByTitle.get(item.syllabusTopicTitle.trim().toLowerCase())
            : undefined);

        const diff = item.difficulty === 'easy' || item.difficulty === 'hard' ? item.difficulty : 'medium';
        const topicStr = typeof item.topic === 'string' && item.topic.trim() ? item.topic.trim() : 'General';
        const expStr =
          typeof item.explanation === 'string' && item.explanation.trim()
            ? item.explanation.trim()
            : 'Review the corresponding syllabus topic.';
        const itemSource = item.sourceLabel
          ? normalizeSourceLabel(item.sourceLabel)
          : defaultSourceLabel;
        const itemStatus =
          item.verificationStatus !== undefined || item.isApproved !== undefined
            ? normalizeVerificationStatus(item.verificationStatus, item.isApproved)
            : defaultVerificationStatus;

        state.mockQuestions.unshift({
          id: `mq-${crypto.randomBytes(4).toString('hex')}`,
          subjectId,
          syllabusTopicId: matchedTopic?.id ?? null,
          syllabusTopicTitle:
            matchedTopic?.title ??
            (typeof item.syllabusTopicTitle === 'string' ? item.syllabusTopicTitle : undefined),
          topic: topicStr,
          difficulty: diff,
          questionText: qText,
          options: [opts[0].trim(), opts[1].trim(), opts[2].trim(), opts[3].trim()],
          correctIndex: cIdx,
          explanation: expStr,
          sourceLabel: itemSource,
          sourceDetail:
            typeof item.sourceDetail === 'string' && item.sourceDetail.trim()
              ? item.sourceDetail.trim()
              : itemSource === 'verified_past_question'
                ? 'Verified Official JAMB Past Question (Bulk Import)'
                : itemSource === 'liftoff_original_practice'
                  ? 'Original LiftOff UTME Practice Question (Bulk Import)'
                  : 'Administrator Bulk Import',
          verificationStatus: itemStatus,
          humanReviewed:
            typeof item.humanReviewed === 'boolean' ? item.humanReviewed : defaultHumanReviewed,
          isApproved: itemStatus === 'approved',
          createdAt: new Date().toISOString(),
        });
        addedCount += 1;
      }

      if (addedCount === 0 && skippedDuplicates === 0) {
        throw new StoreError('No valid 4-option questions found in JSON payload.', 400);
      }

      return { addedCount, skippedDuplicates };
    });

    res.status(201).json(result);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to import mock questions.' });
  }
});

app.post('/api/admin/mock-questions/bulk-status', requireAuth, requireAdmin, async (req, res) => {
  const ids = Array.isArray(req.body?.questionIds)
    ? (req.body.questionIds as unknown[]).filter((id): id is string => typeof id === 'string')
    : [];
  const status = normalizeVerificationStatus(req.body?.verificationStatus, req.body?.isApproved);
  const humanReviewed = typeof req.body?.humanReviewed === 'boolean' ? req.body.humanReviewed : true;

  if (ids.length === 0) {
    res.status(400).json({ error: 'Select at least one question to update.' });
    return;
  }

  const idSet = new Set(ids);
  const updatedCount = await store.mutate((state) => {
    let count = 0;
    for (const q of state.mockQuestions) {
      if (!idSet.has(q.id)) continue;
      q.verificationStatus = status;
      q.isApproved = status === 'approved';
      q.humanReviewed = humanReviewed;
      count += 1;
    }
    return count;
  });

  res.json({ ok: true, updatedCount });
});

app.patch('/api/admin/mock-questions/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const updated = await store.mutate((state) => {
      const q = state.mockQuestions.find((item) => item.id === req.params.id);
      if (!q) throw new StoreError('Question not found.', 404);

      if (typeof req.body?.subjectId === 'string' && req.body.subjectId.trim()) {
        const nextSubjectId = req.body.subjectId.trim();
        if (nextSubjectId !== q.subjectId && req.body?.syllabusTopicId === undefined) {
          q.syllabusTopicId = null;
          q.syllabusTopicTitle = undefined;
        }
        q.subjectId = nextSubjectId;
      }
      if (req.body?.syllabusTopicId !== undefined) {
        const sid = typeof req.body.syllabusTopicId === 'string' ? req.body.syllabusTopicId.trim() : '';
        if (!sid) {
          q.syllabusTopicId = null;
          q.syllabusTopicTitle = undefined;
        } else {
          const matched = state.syllabusTopics.find((t) => t.id === sid && t.subjectId === q.subjectId);
          if (!matched) {
            throw new StoreError('Selected syllabus topic does not belong to this subject.', 400);
          }
          q.syllabusTopicId = matched.id;
          q.syllabusTopicTitle = matched.title;
        }
      }
      if (typeof req.body?.topic === 'string' && req.body.topic.trim()) {
        q.topic = req.body.topic.trim();
      }
      if (req.body?.difficulty === 'easy' || req.body?.difficulty === 'medium' || req.body?.difficulty === 'hard') {
        q.difficulty = req.body.difficulty;
      }
      if (typeof req.body?.questionText === 'string' && req.body.questionText.trim()) {
        q.questionText = req.body.questionText.trim();
      }
      if (Array.isArray(req.body?.options)) {
        const opts = req.body.options as unknown[];
        if (opts.length !== 4 || opts.some((o) => typeof o !== 'string' || !o.trim())) {
          throw new StoreError('Exactly four non-empty answer options are required.', 400);
        }
        const cleaned = (opts as string[]).map((o) => o.trim());
        q.options = [cleaned[0], cleaned[1], cleaned[2], cleaned[3]];
      }
      if (req.body?.correctIndex !== undefined) {
        const idx = Number(req.body.correctIndex);
        if (!Number.isInteger(idx) || idx < 0 || idx > 3) {
          throw new StoreError('Correct answer index must be between 0 and 3.', 400);
        }
        q.correctIndex = idx;
      }
      if (typeof req.body?.explanation === 'string') {
        q.explanation = req.body.explanation.trim() || q.explanation;
      }
      if (req.body?.sourceLabel !== undefined) {
        q.sourceLabel = normalizeSourceLabel(req.body.sourceLabel);
      }
      if (typeof req.body?.sourceDetail === 'string') {
        q.sourceDetail = req.body.sourceDetail.trim() || undefined;
      }
      if (req.body?.verificationStatus !== undefined || typeof req.body?.isApproved === 'boolean') {
        const nextStatus = normalizeVerificationStatus(
          req.body?.verificationStatus,
          req.body?.isApproved,
        );
        q.verificationStatus = nextStatus;
        q.isApproved = nextStatus === 'approved';
      }
      if (typeof req.body?.humanReviewed === 'boolean') {
        q.humanReviewed = req.body.humanReviewed;
      } else {
        q.humanReviewed = true;
      }
      return q;
    });
    res.json({ ok: true, question: updated });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to update mock question.' });
  }
});

app.delete('/api/admin/mock-questions/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    state.mockQuestions = state.mockQuestions.filter((q) => q.id !== req.params.id);
  });
  res.json({ ok: true });
});

app.post('/api/admin/mock-papers/:id/approve', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate(
    (state) => {
      const p = state.mockPapers.find((item) => item.id === req.params.id);
      if (!p) throw new StoreError('Mock paper not found.', 404);
      p.isApproved = Boolean(req.body?.isApproved ?? true);
    },
    { scope: 'dynamic' },
  );
  res.json({ ok: true });
});

app.post('/api/admin/mock-papers/:id/regenerate', requireAuth, requireAdmin, async (req, res) => {
  try {
    const paper = await store.mutate((state) => {
      const p = state.mockPapers.find((item) => item.id === req.params.id);
      if (!p) throw new StoreError('Mock paper not found.', 404);
      const hasAttempts = state.mockAttempts.some(
        (a) => a.weekKey === p.weekKey && a.combinationKey === p.combinationKey,
      );
      if (hasAttempts && !req.body?.force) {
        throw new StoreError(
          'Students have already started or submitted attempts for this combination paper this week.',
          409,
        );
      }
      return rebuildMockPaperQuestions(state, p);
    }, { scope: 'dynamic' });
    res.json({ ok: true, questionCount: paper.questionIds.length });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to regenerate mock paper.' });
  }
});

app.post('/api/admin/leaderboard/publish', requireAuth, requireAdmin, async (req, res) => {
  const clock = getLagosClock();
  const weekKey =
    typeof req.body?.weekKey === 'string' && req.body.weekKey
      ? req.body.weekKey
      : getSaturdayWeekKey(clock);

  await store.mutate((state) => {
    const nowIso = new Date().toISOString();
    const existing = state.weeklyLeaderboards.find((l) => l.weekKey === weekKey);
    if (existing) {
      existing.isPublished = true;
      existing.publishedAt = nowIso;
    } else {
      state.weeklyLeaderboards.unshift({
        weekKey,
        examDateLabel: weekKey,
        isPublished: true,
        publishedAt: nowIso,
      });
    }
    pushNotification(state, {
      userId: 'all',
      type: 'mock_exam',
      title: 'Weekly Mock Exam Leaderboard Published',
      body: 'View the latest Saturday Mock Exam rankings and scores over 400.',
    });
  }, { scope: 'dynamic' });

  res.json({ ok: true, weekKey });
});

// Admin Bible Passages & Broadcast Notifications
app.get('/api/admin/bible-passages', requireAuth, requireAdmin, async (req, res) => {
  const state = await store.loadState();
  await sendCachedJson(
    req,
    res,
    'admin-bible-passages',
    store.getContentVersion(),
    () => ({ passages: state.biblePassages }),
    'private, no-cache',
  );
});

app.post('/api/admin/bible-passages', requireAuth, requireAdmin, async (req, res) => {
  const reference = typeof req.body?.reference === 'string' ? req.body.reference.trim() : '';
  const passageText = typeof req.body?.passageText === 'string' ? req.body.passageText.trim() : '';
  const reflectionNote =
    typeof req.body?.reflectionNote === 'string' ? req.body.reflectionNote.trim() : '';
  const scheduledDate =
    typeof req.body?.scheduledDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.body.scheduledDate)
      ? req.body.scheduledDate
      : null;
  const isActive = Boolean(req.body?.isActive ?? true);

  if (!reference || !passageText) {
    res.status(400).json({ error: 'Bible reference and passage text are required.' });
    return;
  }

  const created = await store.mutate((state) => {
    if (isActive) {
      for (const p of state.biblePassages) p.isActive = false;
    }
    const item = {
      id: crypto.randomUUID(),
      reference,
      passageText,
      reflectionNote,
      scheduledDate,
      isActive,
      createdAt: new Date().toISOString(),
    };
    state.biblePassages.unshift(item);
    return item;
  });
  res.status(201).json({ passage: created });
});

app.patch('/api/admin/bible-passages/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    const p = state.biblePassages.find((item) => item.id === req.params.id);
    if (!p) throw new StoreError('Bible passage not found.', 404);
    if (req.body?.isActive) {
      for (const other of state.biblePassages) other.isActive = false;
      p.isActive = true;
    }
  });
  res.json({ ok: true });
});

app.delete('/api/admin/bible-passages/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    state.biblePassages = state.biblePassages.filter((p) => p.id !== req.params.id);
  });
  res.json({ ok: true });
});

app.post('/api/admin/notifications/broadcast', requireAuth, requireAdmin, async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!title || !body) {
    res.status(400).json({ error: 'Notification title and message are required.' });
    return;
  }
  await store.mutate(
    (state) => {
      pushNotification(state, {
        userId: 'all',
        type: 'system',
        title,
        body,
      });
    },
    { scope: 'dynamic' },
  );
  res.status(201).json({ ok: true });
});

// Subjects & Lessons Management (Preserved)
app.post('/api/admin/subjects', requireAuth, requireAdmin, async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
  const accentColor = typeof req.body?.accentColor === 'string' ? req.body.accentColor : 'emerald';

  if (name.length < 2 || description.length < 4) {
    res.status(400).json({ error: 'Subject name and description are required.' });
    return;
  }
  try {
    const subject = await store.createSubject({ name, description, accentColor });
    res.status(201).json({ subject });
  } catch {
    res.status(500).json({ error: 'Unable to create subject.' });
  }
});

app.post('/api/admin/lessons', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const summary = typeof req.body?.summary === 'string' ? req.body.summary.trim() : '';
  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  const materialTitle =
    typeof req.body?.materialTitle === 'string' ? req.body.materialTitle.trim() : '';
  const rawMaterialUrl =
    typeof req.body?.materialUrl === 'string' ? req.body.materialUrl.trim() : '';
  const durationMinutes = Number(req.body?.durationMinutes ?? 20);

  if (!subjectId || !topic || !title || !content) {
    res.status(400).json({ error: 'Subject, topic, title, and lesson notes are required.' });
    return;
  }

  let materialUrl: string | undefined;
  if (rawMaterialUrl) {
    const safe = sanitizeHttpUrl(rawMaterialUrl);
    if (!safe) {
      res.status(400).json({ error: 'Material link must be a valid https:// or http:// URL.' });
      return;
    }
    materialUrl = safe;
  }

  try {
    const lesson = await store.createLesson({
      subjectId,
      topic,
      title,
      summary: summary || title,
      content,
      materialTitle: materialTitle || undefined,
      materialUrl,
      durationMinutes: Number.isFinite(durationMinutes) && durationMinutes > 0 ? durationMinutes : 20,
    });
    res.status(201).json({ lesson });
  } catch {
    res.status(500).json({ error: 'Unable to save lesson.' });
  }
});

app.delete('/api/admin/lessons/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.deleteLesson(req.params.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete lesson.' });
  }
});

// Quiz Management (Preserved)
app.post('/api/admin/quizzes', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId : '';
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
  const durationMinutes = Number(req.body?.durationMinutes ?? 15);
  const isCbt = req.body?.isCbt !== false;

  if (!subjectId || !title) {
    res.status(400).json({ error: 'Subject and quiz title are required.' });
    return;
  }

  try {
    const quiz = await store.createQuiz({
      subjectId,
      title,
      description: description || 'UTME practice quiz',
      durationMinutes: Number.isFinite(durationMinutes) && durationMinutes > 0 ? durationMinutes : 15,
      isCbt,
    });
    res.status(201).json({ quiz });
  } catch {
    res.status(500).json({ error: 'Unable to create quiz.' });
  }
});

app.post('/api/admin/quizzes/:id/questions', requireAuth, requireAdmin, async (req, res) => {
  const questionText = typeof req.body?.questionText === 'string' ? req.body.questionText.trim() : '';
  const optionsRaw = Array.isArray(req.body?.options) ? req.body.options : [];
  const correctIndex = Number(req.body?.correctIndex ?? 0);
  const explanation = typeof req.body?.explanation === 'string' ? req.body.explanation.trim() : '';

  if (
    !questionText ||
    optionsRaw.length !== 4 ||
    optionsRaw.some((o: unknown) => typeof o !== 'string' || !o.trim()) ||
    !Number.isInteger(correctIndex) ||
    correctIndex < 0 ||
    correctIndex > 3
  ) {
    res.status(400).json({ error: 'Question text, 4 non-empty options, and a valid answer (0–3) are required.' });
    return;
  }

  try {
    const question = await store.addQuizQuestion({
      quizId: req.params.id,
      questionText,
      options: [
        optionsRaw[0].trim(),
        optionsRaw[1].trim(),
        optionsRaw[2].trim(),
        optionsRaw[3].trim(),
      ],
      correctIndex,
      explanation: explanation || 'Review the corresponding lesson note for the rule.',
    });
    res.status(201).json({ question });
  } catch {
    res.status(500).json({ error: 'Unable to add quiz question.' });
  }
});

app.delete('/api/admin/quizzes/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.deleteQuiz(req.params.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete quiz.' });
  }
});

// Community Moderation & Announcements (Preserved + UTME News Extensions)
app.post('/api/admin/announcements', requireAuth, requireAdmin, async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!title || !body) {
    res.status(400).json({ error: 'Announcement title and message are required.' });
    return;
  }
  const rawCat = String(req.body?.category ?? 'academy');
  const category: AnnouncementCategory = ['jamb_news', 'exam_update', 'deadline', 'academy'].includes(
    rawCat,
  )
    ? (rawCat as AnnouncementCategory)
    : 'academy';
  const isPinned = Boolean(req.body?.isPinned);
  const isImportant = req.body?.isImportant === undefined ? true : Boolean(req.body.isImportant);
  const sourceLabel =
    typeof req.body?.sourceLabel === 'string' && req.body.sourceLabel.trim()
      ? req.body.sourceLabel.trim()
      : 'LiftOff Academy';
  const effectiveDate =
    typeof req.body?.effectiveDate === 'string' && req.body.effectiveDate.trim()
      ? req.body.effectiveDate.trim()
      : null;

  try {
    const announcement = await store.createAnnouncement({
      title,
      body,
      authorName: 'Administrator',
      category,
      isPinned,
      isImportant,
      sourceLabel,
      effectiveDate,
    });
    res.status(201).json({ announcement });
  } catch {
    res.status(500).json({ error: 'Unable to post announcement.' });
  }
});

app.delete('/api/admin/announcements/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.deleteAnnouncement(req.params.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete announcement.' });
  }
});

app.delete('/api/admin/community/messages/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.deleteMessage(req.params.id);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete message.' });
  }
});

app.patch('/api/admin/community/messages/:id/pin', requireAuth, requireAdmin, async (req, res) => {
  try {
    const updated = await store.togglePinMessage(req.params.id);
    if (!updated) {
      res.status(404).json({ error: 'Message not found.' });
      return;
    }
    res.json({ message: updated });
  } catch {
    res.status(500).json({ error: 'Unable to update pin state.' });
  }
});

// ==========================================
// OFFLINE SYNC & LOW-DATA BUNDLE ENDPOINTS
// ==========================================

app.get('/api/offline/bundle', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    const selectedIds =
      user && user.role === 'student' && user.selectedSubjectIds.length === 4
        ? user.selectedSubjectIds
        : state.subjects.slice(0, 4).map((s) => s.id);
    const subjectSet = new Set(selectedIds);

    const requestedSubjectsParam =
      typeof req.query.subjectIds === 'string' && req.query.subjectIds.trim()
        ? req.query.subjectIds.split(',').map((s) => s.trim()).filter(Boolean)
        : null;
    const isRestrictedStudent = Boolean(
      user && user.role === 'student' && user.selectedSubjectIds.length === 4,
    );
    const filteredRequested = requestedSubjectsParam
      ? isRestrictedStudent
        ? requestedSubjectsParam.filter((id) => subjectSet.has(id))
        : requestedSubjectsParam
      : null;
    const downloadSet =
      filteredRequested && filteredRequested.length > 0 ? new Set(filteredRequested) : subjectSet;

    const lessons = state.lessons
      .filter((l) => downloadSet.has(l.subjectId))
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const syllabusTopics = state.syllabusTopics.filter(
      (t) => downloadSet.has(t.subjectId) && t.verificationStatus !== 'rejected',
    );

    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const quizQuestionsByQuiz = new Map<string, typeof state.quizQuestions>();
    for (const qq of state.quizQuestions) {
      let bucket = quizQuestionsByQuiz.get(qq.quizId);
      if (!bucket) {
        bucket = [];
        quizQuestionsByQuiz.set(qq.quizId, bucket);
      }
      bucket.push(qq);
    }
    const quizzes = state.quizzes
      .filter((q) => downloadSet.has(q.subjectId))
      .map((q) => ({
        ...q,
        subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
        questions: quizQuestionsByQuiz.get(q.id) ?? [],
      }));

    // Compact offline practice pack: up to 40 approved questions per downloaded subject
    const offlinePracticeQuestions = Array.from(downloadSet).flatMap((sid) =>
      state.mockQuestions
        .filter((q) => q.subjectId === sid && q.isApproved && q.verificationStatus !== 'rejected')
        .slice(0, 40)
        .map((q) => ({
          id: q.id,
          subjectId: q.subjectId,
          subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
          syllabusTopicId: q.syllabusTopicId ?? null,
          topic: q.syllabusTopicTitle ?? q.topic,
          difficulty: q.difficulty,
          questionText: q.questionText,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        })),
    );

    const rawMastery = state.topicMasteryByUser[req.authUser!.id] ?? {};
    const topicMastery: Record<string, { attempts: number; correct: number; accuracy: number }> = {};
    for (const [tid, m] of Object.entries(rawMastery)) {
      if (m && m.attempts > 0) {
        topicMastery[tid] = {
          attempts: m.attempts,
          correct: m.correct,
          accuracy: Math.round((m.correct / m.attempts) * 100),
        };
      }
    }

    const revisionItems = (state.revisionItems ?? [])
      .filter((r) => downloadSet.has(r.subjectId))
      .map((r) => ({
        ...r,
        subjectName: subjectMap.get(r.subjectId) ?? r.subjectId,
      }));
    const announcements = [...state.announcements]
      .sort((a, b) => {
        const pinDiff = (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
        return pinDiff !== 0 ? pinDiff : b.createdAt.localeCompare(a.createdAt);
      })
      .slice(0, 30);
    const clock = getLagosClock();
    const sundayPassage = selectSundayBiblePassage(state, clock.dateKey);

    res.json({
      downloadedAt: new Date().toISOString(),
      subjects: state.subjects.filter((s) => downloadSet.has(s.id)),
      lessons,
      syllabusTopics,
      quizzes,
      offlinePracticeQuestions,
      topicMastery,
      revisionItems,
      flashcardProgress: state.flashcardProgressByUser?.[req.authUser!.id] ?? {},
      announcements,
      sundayPassage,
      prescribedNovel: state.prescribedNovel,
      novelProgress: state.novelProgressByUser[req.authUser!.id] ?? null,
      studyPlan: user && user.role === 'student' ? buildStudyPlan(state, user) : null,
    });
  } catch {
    res.status(500).json({ error: 'Unable to prepare offline download bundle.' });
  }
});

app.post('/api/student/offline-sync', requireAuth, async (req: AuthenticatedRequest, res) => {
  const actionsRaw = Array.isArray(req.body?.actions) ? (req.body.actions as OfflineSyncAction[]) : [];
  if (actionsRaw.length === 0) {
    res.json({ processedCount: 0, skippedDuplicates: 0 });
    return;
  }

  try {
    const result = await store.mutate((state) => {
      const userId = req.authUser!.id;
      const user = state.users.find((u) => u.id === userId);
      if (!user) throw new StoreError('Account not found.', 404);

      const processedSet = new Set(state.processedSyncIds);
      let processedCount = 0;
      let skippedDuplicates = 0;

      const parseTs = (iso?: string | null): number => {
        if (!iso) return 0;
        const parsed = Date.parse(iso);
        return Number.isFinite(parsed) ? parsed : 0;
      };

      for (const action of actionsRaw.slice(0, 100)) {
        if (!action || typeof action.syncId !== 'string' || !action.syncId) continue;
        if (processedSet.has(action.syncId)) {
          skippedDuplicates += 1;
          continue;
        }
        processedSet.add(action.syncId);
        state.processedSyncIds.push(action.syncId);

        const actionTsIso =
          action.timestamp && Number.isFinite(Date.parse(action.timestamp))
            ? action.timestamp
            : new Date().toISOString();
        const actionTsMs = parseTs(actionTsIso);

        if (action.type === 'lesson_complete' && action.lessonId) {
          const existing = state.lessonProgress.find(
            (p) => p.userId === userId && p.lessonId === action.lessonId,
          );
          const serverTsMs = existing ? parseTs(existing.completedAt) : 0;
          if (action.completed && !existing) {
            state.lessonProgress.push({
              userId,
              lessonId: action.lessonId,
              completedAt: actionTsIso,
            });
          } else if (!action.completed && existing && actionTsMs >= serverTsMs) {
            state.lessonProgress = state.lessonProgress.filter(
              (p) => !(p.userId === userId && p.lessonId === action.lessonId),
            );
          }
          processedCount += 1;
        } else if (action.type === 'syllabus_complete' && action.topicId) {
          const existsTopic = state.syllabusTopics.some((t) => t.id === action.topicId);
          if (existsTopic) {
            const existing = state.syllabusProgress.find(
              (p) => p.userId === userId && p.topicId === action.topicId,
            );
            const serverTsMs = existing ? parseTs(existing.completedAt) : 0;
            if (action.completed && !existing) {
              state.syllabusProgress.push({
                userId,
                topicId: action.topicId,
                completedAt: actionTsIso,
              });
            } else if (!action.completed && existing && actionTsMs >= serverTsMs) {
              state.syllabusProgress = state.syllabusProgress.filter(
                (p) => !(p.userId === userId && p.topicId === action.topicId),
              );
            }
          }
          processedCount += 1;
        } else if (action.type === 'reading_log') {
          const secs = Math.min(4 * 3600, Math.max(5, Math.round(Number(action.durationSeconds || 0))));
          const dateKey = /^\d{4}-\d{2}-\d{2}$/.test(action.dateKey)
            ? action.dateKey
            : getLagosClock().dateKey;
          if (user.selectedSubjectIds.includes(action.subjectId)) {
            state.readingSessions.push({
              id: crypto.randomUUID(),
              userId,
              subjectId: action.subjectId,
              startedAt: actionTsIso,
              pausedAt: null,
              accumulatedSeconds: secs,
              isCompleted: true,
              endedAt: actionTsIso,
              dateKey,
            });
            const statsAfter = computeReadingStats(state, user);
            if (
              dateKey === getLagosClock().dateKey &&
              statsAfter.todaySeconds >= statsAfter.dailyTargetMinutes * 60 &&
              getLagosClock().dayOfWeekIndex !== 0
            ) {
              pushNotification(state, {
                userId: user.id,
                type: 'reading_target',
                title: 'Daily 3-Hour Reading Target Achieved',
                body: `Well done! Your synced offline reading brings today's total to ${Math.floor(statsAfter.todaySeconds / 60)} minutes.`,
                dedupeKey: `read-target:${user.id}:${dateKey}`,
              });
            }
          }
          processedCount += 1;
        } else if (action.type === 'practice_result' && Array.isArray(action.outcomes)) {
          recordQuestionOutcomesForUser(
            state,
            userId,
            action.outcomes.map((o) => ({
              questionId: o.questionId,
              selectedIndex: o.selectedIndex,
              isCorrect: Boolean(o.isCorrect),
            })),
            actionTsIso,
          );
          processedCount += 1;
        } else if (action.type === 'novel_progress') {
          const prev = state.novelProgressByUser[userId] ?? {
            lastChapterId: null,
            scrollPercent: 0,
            bookmarkedChapterIds: [],
            notesByChapter: {},
            updatedAt: new Date(0).toISOString(),
          };
          const prevTsMs = parseTs(prev.updatedAt);
          if (actionTsMs >= prevTsMs) {
            state.novelProgressByUser[userId] = {
              lastChapterId: action.lastChapterId ?? prev.lastChapterId,
              scrollPercent:
                typeof action.scrollPercent === 'number'
                  ? Math.min(100, Math.max(0, Math.round(action.scrollPercent)))
                  : prev.scrollPercent,
              bookmarkedChapterIds: Array.isArray(action.bookmarkedChapterIds)
                ? action.bookmarkedChapterIds
                : prev.bookmarkedChapterIds,
              notesByChapter: action.notesByChapter
                ? { ...prev.notesByChapter, ...action.notesByChapter }
                : prev.notesByChapter,
              updatedAt: actionTsIso,
            };
          } else if (action.notesByChapter) {
            // Preserve newer server navigation state while filling only missing chapter notes
            const mergedNotes = { ...action.notesByChapter, ...prev.notesByChapter };
            state.novelProgressByUser[userId] = {
              ...prev,
              notesByChapter: mergedNotes,
            };
          }
          processedCount += 1;
        }
      }

      if (state.processedSyncIds.length > 1000) {
        state.processedSyncIds = state.processedSyncIds.slice(-1000);
      }

      return { processedCount, skippedDuplicates };
    });

    res.json(result);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Offline sync failed.' });
  }
});

// ==========================================
// LEARNING ANALYTICS, MISTAKE NOTEBOOK & ADAPTIVE PRACTICE
// ==========================================

app.get('/api/learning/analytics', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    const analytics = buildLearningAnalytics(state, user);
    res.json({
      analytics,
      bookmarkedQuestionIds: state.bookmarkedQuestionsByUser[user.id] ?? [],
    });
  } catch {
    res.status(500).json({ error: 'Unable to load learning analytics.' });
  }
});

app.get('/api/learning/mistakes', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const mistakes = state.mistakeNotebookByUser[userId] ?? [];
    const bookmarkIds = new Set(state.bookmarkedQuestionsByUser[userId] ?? []);
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));
    const bookmarkedQuestions = state.mockQuestions
      .filter((q) => bookmarkIds.has(q.id))
      .map((q) => ({
        id: q.id,
        subjectId: q.subjectId,
        subjectName: subjectMap.get(q.subjectId) ?? q.subjectId,
        topic: q.syllabusTopicTitle ?? q.topic,
        difficulty: q.difficulty,
        questionText: q.questionText,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      }));
    const srQueue = state.spacedRepetitionByUser[userId] ?? [];
    const nowMs = Date.now();
    const dueSrCount = srQueue.filter((s) => Date.parse(s.dueAt) <= nowMs).length;

    res.json({
      mistakes: mistakes.map((m) => ({
        ...m,
        subjectName: subjectMap.get(m.subjectId) ?? m.subjectId,
      })),
      bookmarkedQuestions,
      dueSpacedRepetitionCount: dueSrCount,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load mistake notebook.' });
  }
});

app.post('/api/learning/mistakes/:questionId/mastered', requireAuth, async (req: AuthenticatedRequest, res) => {
  const mastered = req.body?.mastered !== false;
  await store.mutate((state) => {
    const list = state.mistakeNotebookByUser[req.authUser!.id] ?? [];
    const item = list.find((m) => m.questionId === req.params.questionId);
    if (item) {
      item.mastered = mastered;
    }
  });
  res.json({ ok: true, mastered });
});

app.post('/api/learning/bookmarks/:questionId', requireAuth, async (req: AuthenticatedRequest, res) => {
  const bookmarked = await store.mutate((state) => {
    const userId = req.authUser!.id;
    if (!state.bookmarkedQuestionsByUser[userId]) {
      state.bookmarkedQuestionsByUser[userId] = [];
    }
    const list = state.bookmarkedQuestionsByUser[userId];
    const idx = list.indexOf(req.params.questionId);
    if (idx >= 0) {
      list.splice(idx, 1);
      return false;
    }
    list.unshift(req.params.questionId);
    return true;
  });
  res.json({ questionId: req.params.questionId, bookmarked });
});

app.post('/api/practice/generate', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'Sunday is a rest day. Resume practice drills on Monday.' });
    return;
  }
  const mode = (
    ['weak_areas', 'topic', 'spaced_repetition', 'mistakes', 'progressive', 'novel'].includes(
      String(req.body?.mode),
    )
      ? req.body.mode
      : 'progressive'
  ) as AdaptivePracticeMode;
  const subjectId = typeof req.body?.subjectId === 'string' && req.body.subjectId ? req.body.subjectId : undefined;
  const syllabusTopicId =
    typeof req.body?.syllabusTopicId === 'string' && req.body.syllabusTopicId
      ? req.body.syllabusTopicId
      : undefined;
  const count = Number(req.body?.count ?? 15);

  try {
    const state = await store.loadState();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    if (!user) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    const questions = selectAdaptivePracticeQuestions(state, user, {
      mode,
      subjectId,
      syllabusTopicId,
      count,
    });
    res.json({ mode, questions });
  } catch {
    res.status(500).json({ error: 'Unable to generate adaptive practice set.' });
  }
});

app.post('/api/practice/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (getLagosClock().dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'Sunday is a rest day. Resume practice drills on Monday.' });
    return;
  }
  const answersMap = (req.body?.answers && typeof req.body.answers === 'object'
    ? req.body.answers
    : {}) as Record<string, unknown>;
  const questionIds: string[] = Array.isArray(req.body?.questionIds)
    ? req.body.questionIds.filter((x: unknown): x is string => typeof x === 'string')
    : Object.keys(answersMap);

  if (questionIds.length === 0) {
    res.status(400).json({ error: 'No practice questions submitted.' });
    return;
  }

  try {
    const result = await store.mutate((state) => {
      const qMap = new Map(state.mockQuestions.map((q) => [q.id, q]));
      let score = 0;
      const outcomes: Array<{ questionId: string; selectedIndex: number | null; isCorrect: boolean }> = [];
      const breakdown = questionIds
        .map((qId) => qMap.get(qId))
        .filter((q): q is NonNullable<typeof q> => Boolean(q))
        .map((q) => {
          const rawChoice = answersMap[q.id];
          const selectedIndex =
            typeof rawChoice === 'number' && Number.isInteger(rawChoice) && rawChoice >= 0 && rawChoice <= 3
              ? rawChoice
              : null;
          const isCorrect = selectedIndex === q.correctIndex;
          if (isCorrect) score += 1;
          outcomes.push({ questionId: q.id, selectedIndex, isCorrect });
          const structured = formatStepByStepExplanation({
            explanation: q.explanation,
            questionText: q.questionText,
            topic: q.syllabusTopicTitle ?? q.topic,
            correctOptionLabel: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`,
          });
          return {
            questionId: q.id,
            subjectId: q.subjectId,
            topic: q.syllabusTopicTitle ?? q.topic,
            questionText: q.questionText,
            options: q.options,
            selectedIndex,
            correctIndex: q.correctIndex,
            isCorrect,
            explanation: q.explanation,
            stepByStepSteps: structured.steps,
            conceptTip: structured.conceptTip,
          };
        });

      recordQuestionOutcomesForUser(state, req.authUser!.id, outcomes);
      const firstSubjId = breakdown[0]?.subjectId;
      const firstSubjName = firstSubjId
        ? state.subjects.find((s) => s.id === firstSubjId)?.name
        : undefined;
      recordPeerActivityEvent(state, {
        userId: req.authUser!.id,
        kind: 'practice_drill',
        subjectId: firstSubjId,
        subjectName: firstSubjName,
        percentage: breakdown.length > 0 ? Math.round((score / breakdown.length) * 100) : 0,
      });
      return {
        score,
        totalQuestions: breakdown.length,
        percentage: breakdown.length > 0 ? Math.round((score / breakdown.length) * 100) : 0,
        breakdown,
      };
    });
    res.json({ result });
  } catch {
    res.status(500).json({ error: 'Unable to grade practice session.' });
  }
});

// ==========================================
// STEP-BY-STEP EXPLANATION BUILDER (AI + DETERMINISTIC FALLBACK)
// ==========================================

app.post('/api/learning/explain-step-by-step', requireAuth, async (req: AuthenticatedRequest, res) => {
  const questionText = typeof req.body?.questionText === 'string' ? req.body.questionText.trim() : '';
  if (!questionText) {
    res.status(400).json({ error: 'Question text is required.' });
    return;
  }
  const subjectName =
    typeof req.body?.subjectName === 'string' && req.body.subjectName.trim()
      ? req.body.subjectName.trim()
      : 'UTME Subject';
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : undefined;
  const options = Array.isArray(req.body?.options)
    ? req.body.options.map((o: unknown) => String(o)).slice(0, 4)
    : undefined;
  const correctIndex =
    typeof req.body?.correctIndex === 'number' && Number.isInteger(req.body.correctIndex)
      ? req.body.correctIndex
      : undefined;
  const selectedIndex =
    typeof req.body?.selectedIndex === 'number' && Number.isInteger(req.body.selectedIndex)
      ? req.body.selectedIndex
      : null;
  const existingExplanation =
    typeof req.body?.explanation === 'string' ? req.body.explanation.trim() : '';

  try {
    const state = await store.loadState();
    const aiAllowed = state.settings.aiTutorEnabled;

    if (aiAllowed) {
      const aiRes = await generateStepByStepBreakdown({
        subjectName,
        topic,
        questionText,
        options,
        correctIndex,
        selectedIndex,
        existingExplanation,
      });
      if (aiRes.ok) {
        res.json({
          steps: aiRes.steps,
          keyConcept: aiRes.keyConcept,
          whyOtherOptionsFail: aiRes.whyOtherOptionsFail,
          examTip: aiRes.examTip,
          source: 'ai',
        });
        return;
      }
    }

    const correctOptionLabel =
      typeof correctIndex === 'number' && options?.[correctIndex]
        ? `${String.fromCharCode(65 + correctIndex)}. ${options[correctIndex]}`
        : undefined;
    const structured = formatStepByStepExplanation({
      explanation: existingExplanation,
      questionText,
      topic,
      correctOptionLabel,
    });
    res.json({
      steps: structured.steps,
      keyConcept: existingExplanation || structured.conceptTip,
      examTip: structured.conceptTip,
      source: 'structured',
    });
  } catch {
    res.status(500).json({ error: 'Unable to generate step-by-step explanation.' });
  }
});

// ==========================================
// QUICK REVISION CENTRE (FORMULAS, NOTES, FLASHCARDS)
// ==========================================

app.get('/api/revision', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const user = state.users.find((u) => u.id === req.authUser!.id);
    const isRestrictedStudent = Boolean(
      user && user.role === 'student' && user.selectedSubjectIds.length === 4,
    );
    const allowedSet = isRestrictedStudent ? new Set(user!.selectedSubjectIds) : null;
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s.name]));

    const items = (state.revisionItems ?? [])
      .filter((item) => !allowedSet || allowedSet.has(item.subjectId))
      .map((item) => ({
        ...item,
        subjectName: subjectMap.get(item.subjectId) ?? item.subjectId,
      }));

    const subjects = state.subjects.filter((s) => !allowedSet || allowedSet.has(s.id));
    const flashcardProgress = state.flashcardProgressByUser?.[req.authUser!.id] ?? {};

    res.setHeader('Cache-Control', 'private, max-age=20');
    res.json({
      items,
      subjects,
      flashcardProgress,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load Quick Revision Centre.' });
  }
});

app.post('/api/revision/flashcards/:id/status', requireAuth, async (req: AuthenticatedRequest, res) => {
  const status = String(req.body?.status ?? '');
  if (!['new', 'learning', 'mastered'].includes(status)) {
    res.status(400).json({ error: 'Status must be new, learning, or mastered.' });
    return;
  }
  try {
    const record = await store.mutate((state) => {
      const userId = req.authUser!.id;
      if (!state.flashcardProgressByUser) {
        state.flashcardProgressByUser = {};
      }
      if (!state.flashcardProgressByUser[userId]) {
        state.flashcardProgressByUser[userId] = {};
      }
      const prev = state.flashcardProgressByUser[userId][req.params.id];
      const next = {
        itemId: req.params.id,
        status: status as FlashcardMasteryStatus,
        reviewCount: (prev?.reviewCount ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      };
      state.flashcardProgressByUser[userId][req.params.id] = next;
      return next;
    }, { scope: 'dynamic' });
    res.json({ progress: record });
  } catch {
    res.status(500).json({ error: 'Unable to save flashcard progress.' });
  }
});

app.post('/api/admin/revision', requireAuth, requireAdmin, async (req, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId.trim() : '';
  const type = String(req.body?.type ?? 'note') as RevisionItemType;
  const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const summary = typeof req.body?.summary === 'string' ? req.body.summary.trim() : '';

  if (!subjectId || !['formula', 'note', 'flashcard'].includes(type) || !topic || !title || !summary) {
    res.status(400).json({ error: 'Subject, type, topic, title, and summary are required.' });
    return;
  }

  try {
    const created = await store.mutate((state) => {
      if (!state.revisionItems) state.revisionItems = [];
      const item = {
        id: crypto.randomUUID(),
        subjectId,
        type,
        topic,
        title,
        summary,
        formulaExpression:
          typeof req.body?.formulaExpression === 'string' ? req.body.formulaExpression.trim() : undefined,
        variablesNote:
          typeof req.body?.variablesNote === 'string' ? req.body.variablesNote.trim() : undefined,
        examTrap: typeof req.body?.examTrap === 'string' ? req.body.examTrap.trim() : undefined,
        flashcardFront:
          typeof req.body?.flashcardFront === 'string' ? req.body.flashcardFront.trim() : undefined,
        flashcardBack:
          typeof req.body?.flashcardBack === 'string' ? req.body.flashcardBack.trim() : undefined,
        memoryHook: typeof req.body?.memoryHook === 'string' ? req.body.memoryHook.trim() : undefined,
        difficulty: ['core', 'high_yield', 'tricky'].includes(String(req.body?.difficulty))
          ? (req.body.difficulty as 'core' | 'high_yield' | 'tricky')
          : 'high_yield',
        createdAt: new Date().toISOString(),
      };
      state.revisionItems.unshift(item);
      return item;
    });
    res.status(201).json({ item: created });
  } catch {
    res.status(500).json({ error: 'Unable to create revision item.' });
  }
});

app.delete('/api/admin/revision/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.mutate((state) => {
      if (!state.revisionItems) return;
      state.revisionItems = state.revisionItems.filter((r) => r.id !== req.params.id);
    });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete revision item.' });
  }
});

// ==========================================
// GENERAL CLASS ENGAGEMENT (BRAINSTORMING & Q&A BOARD)
// ==========================================

app.get('/api/community/engagement', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const clock = getLagosClock();
    let state = await store.loadState();

    // Ensure today's Mon–Sat 8:00 AM 50-MCQ Brainstorming challenge exists once >= 8:00 AM WAT (and auto-grade >= 6:00 PM WAT)
    if (clock.dayOfWeekIndex !== 0 && clock.hour >= 8) {
      const hasMcqToday = (state.brainstormingSessions ?? []).some(
        (b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed',
      );
      if (!hasMcqToday) {
        await store.mutate((draft) => {
          if (!draft.brainstormingSessions) draft.brainstormingSessions = [];
          if (!draft.brainstormingSessions.some((b) => b.dateKey === clock.dateKey && b.mode === 'mcq_timed')) {
            draft.brainstormingSessions = draft.brainstormingSessions.filter(
              (b) => !(b.dateKey === clock.dateKey && b.mode !== 'mcq_timed'),
            );
            draft.brainstormingSessions.unshift(buildDailyBrainstormingMcqSession(draft, clock));
            draft.brainstormingSessions = draft.brainstormingSessions.slice(0, 30);
          }
        });
        state = await store.loadState();
      }
    }

    const unclosedPastOrEvening = (state.brainstormingSessions ?? []).filter(
      (b) =>
        b.mode === 'mcq_timed' &&
        b.status === 'live' &&
        (b.dateKey < clock.dateKey ||
          (b.dateKey === clock.dateKey && clock.dayOfWeekIndex !== 0 && clock.hour >= 18)),
    );
    if (unclosedPastOrEvening.length > 0) {
      await store.mutate((draft) => {
        for (const item of unclosedPastOrEvening) {
          gradeAndPublishBrainstormingSession(draft, item.id, clock, item.dateKey < clock.dateKey);
        }
      });
      state = await store.loadState();
    }

    const user = state.users.find((u) => u.id === req.authUser!.id);
    const isAdmin = req.authUser!.role === 'admin';
    const allowedSubjects =
      user && user.role === 'student' && user.selectedSubjectIds.length === 4
        ? state.subjects.filter((s) => user.selectedSubjectIds.includes(s.id))
        : state.subjects.filter((s) => s.isEligibleUtme);

    const sanitizedSessions = (state.brainstormingSessions ?? [])
      .slice(0, 12)
      .map((s) => sanitizeBrainstormingSessionForUser(s, req.authUser!.id, isAdmin));

    res.json({
      dateKey: clock.dateKey,
      currentClock: clock,
      isSunday: clock.dayOfWeekIndex === 0,
      nextMorningSubject:
        clock.dayOfWeekIndex !== 0 ? getPreviousStudySubjectSlot(clock.dayOfWeekIndex) : null,
      brainstormingSessions: sanitizedSessions,
      classQuestions: [...(state.classQuestions ?? [])].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      ),
      subjects: allowedSubjects,
    });
  } catch {
    res.status(500).json({ error: 'Unable to load General Class discussions.' });
  }
});

app.post('/api/community/brainstorming/:id/start', requireAuth, async (req: AuthenticatedRequest, res) => {
  const clock = getLagosClock();
  if (clock.dayOfWeekIndex === 0 && req.authUser!.role === 'student') {
    res.status(403).json({ error: 'Sunday is a rest day. Brainstorming runs Monday–Saturday.' });
    return;
  }
  try {
    const isAdmin = req.authUser!.role === 'admin';
    const updated = await store.mutate((state) => {
      const session = (state.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
      if (!session) throw new StoreError('Brainstorming session not found.', 404);
      if (session.mode !== 'mcq_timed') {
        throw new StoreError('This brainstorming session does not use a timed MCQ format.', 400);
      }
      if (session.status === 'closed') {
        throw new StoreError('This brainstorming challenge closed at 6:00 PM WAT.', 403);
      }
      if (!session.attemptsByUser) session.attemptsByUser = {};
      const uid = req.authUser!.id;
      if (!session.attemptsByUser[uid]) {
        const user = state.users.find((u) => u.id === uid);
        const studentName = user?.fullName ?? 'LiftOff Administrator';
        const nowMs = Date.now();
        const durationMs = (session.durationMinutes ?? 60) * 60 * 1000;
        const closeMs = session.closesAt ? Date.parse(session.closesAt) : Number.POSITIVE_INFINITY;
        const mustEndMs = Number.isFinite(closeMs) ? Math.min(nowMs + durationMs, closeMs) : nowMs + durationMs;
        session.attemptsByUser[uid] = {
          userId: uid,
          studentName,
          startedAt: new Date(nowMs).toISOString(),
          mustEndAt: new Date(mustEndMs).toISOString(),
          answers: {},
          submittedAt: null,
          score: null,
          totalQuestions: session.questions?.length ?? 50,
        };
      }
      return sanitizeBrainstormingSessionForUser(session, uid, isAdmin);
    });
    res.json({ session: updated });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to start brainstorming challenge.' });
  }
});

app.post('/api/community/brainstorming/:id/answer', requireAuth, async (req: AuthenticatedRequest, res) => {
  const questionId = typeof req.body?.questionId === 'string' ? req.body.questionId.trim() : '';
  const selectedIndex = Number(req.body?.selectedIndex);
  if (!questionId || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 3) {
    res.status(400).json({ error: 'Provide a valid questionId and option index (0–3).' });
    return;
  }
  try {
    const result = await store.mutate((state) => {
      const session = (state.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
      if (!session) throw new StoreError('Brainstorming session not found.', 404);
      if (session.status === 'closed') {
        throw new StoreError('This brainstorming session closed at 6:00 PM WAT.', 403);
      }
      const attempt = session.attemptsByUser?.[req.authUser!.id];
      if (!attempt) throw new StoreError('Start the challenge before saving answers.', 400);
      if (attempt.submittedAt) throw new StoreError('Your answers have already been submitted.', 403);
      if (Date.now() > Date.parse(attempt.mustEndAt) + 5000) {
        attempt.submittedAt = new Date().toISOString();
        throw new StoreError('Your 1-hour brainstorming timer has expired.', 403);
      }
      attempt.answers[questionId] = selectedIndex;
      return attempt.answers;
    });
    res.json({ answers: result });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to save brainstorming option.' });
  }
});

app.post('/api/community/brainstorming/:id/submit', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const isAdmin = req.authUser!.role === 'admin';
    const submittedAnswers =
      req.body?.answers && typeof req.body.answers === 'object' ? (req.body.answers as Record<string, unknown>) : null;
    const updated = await store.mutate((state) => {
      const session = (state.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
      if (!session) throw new StoreError('Brainstorming session not found.', 404);
      const attempt = session.attemptsByUser?.[req.authUser!.id];
      if (!attempt) throw new StoreError('Start the challenge before submitting.', 400);

      if (submittedAnswers && !attempt.submittedAt) {
        for (const [qId, val] of Object.entries(submittedAnswers)) {
          const idx = Number(val);
          if (Number.isInteger(idx) && idx >= 0 && idx <= 3) {
            attempt.answers[qId] = idx;
          }
        }
      }

      if (!attempt.submittedAt) {
        const nowIso = new Date().toISOString();
        attempt.submittedAt = nowIso;
        const startMs = Date.parse(attempt.startedAt);
        attempt.durationSeconds = Number.isFinite(startMs)
          ? Math.max(1, Math.min(3600, Math.round((Date.now() - startMs) / 1000)))
          : undefined;
        recordPeerActivityEvent(state, {
          userId: req.authUser!.id,
          kind: 'brainstorm_submit',
          subjectId: session.subjectId,
          subjectName: session.subjectName,
        });
      }

      return sanitizeBrainstormingSessionForUser(session, req.authUser!.id, isAdmin);
    });
    res.json({ session: updated });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to submit brainstorming challenge.' });
  }
});

app.post('/api/admin/community/brainstorming/:id/grade', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const clock = getLagosClock();
    const result = await store.mutate((draft) => {
      const resGrade = gradeAndPublishBrainstormingSession(draft, req.params.id, clock, false);
      const session = (draft.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
      if (!session) throw new StoreError('Brainstorming session not found.', 404);
      return {
        ...resGrade,
        session: sanitizeBrainstormingSessionForUser(session, req.authUser!.id, true),
      };
    });
    res.json(result);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to grade brainstorming session.' });
  }
});

app.post('/api/community/brainstorming/:id/respond', requireAuth, async (req: AuthenticatedRequest, res) => {
  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  if (!content || content.length > 1500) {
    res.status(400).json({ error: 'Response must be between 1 and 1500 characters.' });
    return;
  }
  try {
    const responseItem = await store.mutate((state) => {
      const session = (state.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
      if (!session) throw new StoreError('Brainstorming session not found.', 404);
      if (session.status === 'closed') {
        throw new StoreError('This brainstorming session has been closed by the administrator.', 403);
      }

      const authUser = req.authUser!;
      let authorName = 'LiftOff Administrator';
      if (authUser.id !== 'env-admin') {
        const profile = state.users.find((u) => u.id === authUser.id);
        if (!profile) throw new StoreError('Account not found.', 404);
        authorName =
          profile.communityDisplayMode === 'first_name_only'
            ? `${profile.fullName.split(/\s+/)[0]} (Candidate)`
            : profile.fullName;
      }

      const entry = {
        id: crypto.randomUUID(),
        userId: authUser.id,
        authorName,
        authorRole: authUser.role,
        content,
        upvotes: [],
        createdAt: new Date().toISOString(),
      };
      session.responses.unshift(entry);
      return entry;
    });
    res.status(201).json({ response: responseItem });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to post brainstorming contribution.' });
  }
});

app.post(
  '/api/community/brainstorming/:id/upvote/:responseId',
  requireAuth,
  async (req: AuthenticatedRequest, res) => {
    try {
      const updated = await store.mutate((state) => {
        const session = (state.brainstormingSessions ?? []).find((b) => b.id === req.params.id);
        const resp = session?.responses.find((r) => r.id === req.params.responseId);
        if (!resp) throw new StoreError('Response not found.', 404);
        const uid = req.authUser!.id;
        const idx = resp.upvotes.indexOf(uid);
        if (idx >= 0) resp.upvotes.splice(idx, 1);
        else resp.upvotes.push(uid);
        return resp.upvotes;
      });
      res.json({ upvotes: updated });
    } catch (err) {
      if (err instanceof StoreError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Unable to update vote.' });
    }
  },
);

app.post('/api/admin/community/brainstorming', requireAuth, requireAdmin, async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId.trim() : 'subj-english';
  if (!title || !prompt) {
    res.status(400).json({ error: 'Session title and discussion prompt are required.' });
    return;
  }

  try {
    const clock = getLagosClock();
    const session = await store.mutate((state) => {
      if (!state.brainstormingSessions) state.brainstormingSessions = [];
      const subj = state.subjects.find((s) => s.id === subjectId);
      const subjectName = subj?.name ?? 'General UTME';
      const guidancePoints = Array.isArray(req.body?.guidancePoints)
        ? req.body.guidancePoints.map((x: unknown) => String(x).trim()).filter(Boolean)
        : ['Explain the principle clearly before giving your example.', 'Discuss common exam traps politely.'];
      const created = {
        id: crypto.randomUUID(),
        dateKey: clock.dateKey,
        subjectId,
        subjectName,
        title,
        prompt,
        guidancePoints,
        status: 'live' as const,
        responses: [],
        createdAt: new Date().toISOString(),
      };
      state.brainstormingSessions.unshift(created);
      state.brainstormingSessions = state.brainstormingSessions.slice(0, 30);

      const generalChannel =
        state.channels.find((c) => c.isGeneral || c.id === 'chan-general') ?? state.channels[0];
      if (generalChannel) {
        state.messages.push({
          id: crypto.randomUUID(),
          channelId: generalChannel.id,
          userId: 'system-brainstorm',
          authorName: 'General Class Brainstorming',
          authorRole: 'admin',
          content: `Live Brainstorming (${subjectName}): ${title}\n\n${prompt}`,
          isPinned: false,
          messageType: 'system',
          createdAt: created.createdAt,
        });
      }

      pushNotification(state, {
        userId: 'all',
        type: 'announcement',
        title: `Live Brainstorming: ${subjectName}`,
        body: `${title} — Join classmates in General Class now.`,
      });
      return created;
    });
    res.status(201).json({ session });
  } catch {
    res.status(500).json({ error: 'Unable to publish brainstorming session.' });
  }
});

app.post('/api/community/questions', requireAuth, async (req: AuthenticatedRequest, res) => {
  const subjectId = typeof req.body?.subjectId === 'string' ? req.body.subjectId.trim() : 'subj-english';
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!title || !body || title.length > 180 || body.length > 2000) {
    res.status(400).json({ error: 'Please provide a clear question title and details.' });
    return;
  }
  try {
    const question = await store.mutate((state) => {
      if (!state.classQuestions) state.classQuestions = [];
      const authUser = req.authUser!;
      let authorName = 'LiftOff Administrator';
      if (authUser.id !== 'env-admin') {
        const profile = state.users.find((u) => u.id === authUser.id);
        if (!profile) throw new StoreError('Account not found.', 404);
        authorName =
          profile.communityDisplayMode === 'first_name_only'
            ? `${profile.fullName.split(/\s+/)[0]} (Candidate)`
            : profile.fullName;
      }
      const subj = state.subjects.find((s) => s.id === subjectId);
      const item = {
        id: crypto.randomUUID(),
        subjectId,
        subjectName: subj?.name ?? 'General UTME',
        authorId: authUser.id,
        authorName,
        title,
        body,
        answers: [],
        isResolved: false,
        createdAt: new Date().toISOString(),
      };
      state.classQuestions.unshift(item);
      state.classQuestions = state.classQuestions.slice(0, 120);
      return item;
    });
    res.status(201).json({ question });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to post question.' });
  }
});

app.post('/api/community/questions/:id/answers', requireAuth, async (req: AuthenticatedRequest, res) => {
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!body || body.length > 2000) {
    res.status(400).json({ error: 'Answer must be between 1 and 2000 characters.' });
    return;
  }
  try {
    const answer = await store.mutate((state) => {
      const q = (state.classQuestions ?? []).find((item) => item.id === req.params.id);
      if (!q) throw new StoreError('Question not found.', 404);
      const authUser = req.authUser!;
      let authorName = 'LiftOff Administrator';
      if (authUser.id !== 'env-admin') {
        const profile = state.users.find((u) => u.id === authUser.id);
        if (!profile) throw new StoreError('Account not found.', 404);
        authorName =
          profile.communityDisplayMode === 'first_name_only'
            ? `${profile.fullName.split(/\s+/)[0]} (Candidate)`
            : profile.fullName;
      }
      const ans = {
        id: crypto.randomUUID(),
        userId: authUser.id,
        authorName,
        authorRole: authUser.role,
        body,
        upvotes: [],
        isAccepted: authUser.role === 'admin',
        createdAt: new Date().toISOString(),
      };
      q.answers.push(ans);
      if (authUser.role === 'admin') {
        q.isResolved = true;
      }
      if (q.authorId !== authUser.id && q.authorId !== 'env-admin') {
        pushNotification(state, {
          userId: q.authorId,
          type: 'announcement',
          title: `New Answer to "${q.title.slice(0, 48)}"`,
          body: `${authorName} replied in General Class Q&A.`,
        });
      }
      return ans;
    });
    res.status(201).json({ answer });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to submit answer.' });
  }
});

app.post(
  '/api/community/questions/:id/accept/:answerId',
  requireAuth,
  async (req: AuthenticatedRequest, res) => {
    try {
      const updated = await store.mutate((state) => {
        const q = (state.classQuestions ?? []).find((item) => item.id === req.params.id);
        if (!q) throw new StoreError('Question not found.', 404);
        if (q.authorId !== req.authUser!.id && req.authUser!.role !== 'admin') {
          throw new StoreError('Only the question author or administrator can accept an answer.', 403);
        }
        for (const a of q.answers) {
          a.isAccepted = a.id === req.params.answerId ? !a.isAccepted : false;
        }
        q.isResolved = q.answers.some((a) => a.isAccepted);
        return q;
      });
      res.json({ question: updated });
    } catch (err) {
      if (err instanceof StoreError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Unable to update accepted answer.' });
    }
  },
);

app.post(
  '/api/community/questions/:id/answers/:answerId/upvote',
  requireAuth,
  async (req: AuthenticatedRequest, res) => {
    try {
      const upvotes = await store.mutate((state) => {
        const q = (state.classQuestions ?? []).find((item) => item.id === req.params.id);
        const ans = q?.answers.find((a) => a.id === req.params.answerId);
        if (!ans) throw new StoreError('Answer not found.', 404);
        const uid = req.authUser!.id;
        const idx = ans.upvotes.indexOf(uid);
        if (idx >= 0) ans.upvotes.splice(idx, 1);
        else ans.upvotes.push(uid);
        return ans.upvotes;
      });
      res.json({ upvotes });
    } catch (err) {
      if (err instanceof StoreError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Unable to update vote.' });
    }
  },
);

// ==========================================
// 2027 PRESCRIBED NOVEL READER & ADMIN IMPORTER (WOUNDS TO WINGS)
// ==========================================

app.get('/api/novel', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const state = await store.loadState();
    const userId = req.authUser!.id;
    const progress = state.novelProgressByUser[userId] ?? {
      lastChapterId: state.prescribedNovel.chapters[0]?.id ?? null,
      scrollPercent: 0,
      bookmarkedChapterIds: [],
      notesByChapter: {},
      updatedAt: new Date().toISOString(),
    };
    const progressKey = `${store.getContentVersion()}:${progress.updatedAt}`;
    await sendCachedJson(
      req,
      res,
      `novel:${userId}`,
      progressKey,
      () => {
        const base = getCachedNovelBase(state);
        return {
          novel: base.novel,
          progress,
          novelQuestionCount: base.novelQuestionCount,
        };
      },
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to load prescribed novel guide.' });
  }
});

app.post('/api/novel/progress', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const updated = await store.mutate((state) => {
      const userId = req.authUser!.id;
      const prev = state.novelProgressByUser[userId] ?? {
        lastChapterId: null,
        scrollPercent: 0,
        bookmarkedChapterIds: [],
        notesByChapter: {},
        updatedAt: new Date().toISOString(),
      };
      const next = {
        lastChapterId:
          typeof req.body?.lastChapterId === 'string'
            ? req.body.lastChapterId
            : req.body?.lastChapterId === null
              ? null
              : prev.lastChapterId,
        scrollPercent:
          typeof req.body?.scrollPercent === 'number'
            ? Math.min(100, Math.max(0, Math.round(req.body.scrollPercent)))
            : prev.scrollPercent,
        completedChapterIds: Array.isArray(req.body?.completedChapterIds)
          ? req.body.completedChapterIds.filter((x: unknown): x is string => typeof x === 'string')
          : prev.completedChapterIds ?? [],
        bookmarkedChapterIds: Array.isArray(req.body?.bookmarkedChapterIds)
          ? req.body.bookmarkedChapterIds.filter((x: unknown): x is string => typeof x === 'string')
          : prev.bookmarkedChapterIds,
        notesByChapter:
          req.body?.notesByChapter && typeof req.body.notesByChapter === 'object'
            ? {
                ...prev.notesByChapter,
                ...Object.fromEntries(
                  Object.entries(req.body.notesByChapter as Record<string, unknown>)
                    .filter(([, v]) => typeof v === 'string')
                    .map(([k, v]) => [k, String(v).slice(0, 4000)]),
                ),
              }
            : prev.notesByChapter,
        updatedAt: new Date().toISOString(),
      };
      state.novelProgressByUser[userId] = next;
      return next;
    });
    res.json({ progress: updated });
  } catch {
    res.status(500).json({ error: 'Unable to save novel reading progress.' });
  }
});

app.patch('/api/admin/novel/metadata', requireAuth, requireAdmin, async (req, res) => {
  const novel = await store.mutate((state) => {
    const n = state.prescribedNovel;
    if (typeof req.body?.title === 'string' && req.body.title.trim()) n.title = req.body.title.trim();
    if (typeof req.body?.author === 'string' && req.body.author.trim()) n.author = req.body.author.trim();
    if (typeof req.body?.officialSummary === 'string') n.officialSummary = req.body.officialSummary.trim();
    if (typeof req.body?.sourceNotice === 'string') n.sourceNotice = req.body.sourceNotice.trim();
    if (typeof req.body?.hasAuthorizedFullText === 'boolean') {
      n.hasAuthorizedFullText = req.body.hasAuthorizedFullText;
    }
    if (Array.isArray(req.body?.characters)) n.characters = req.body.characters;
    if (Array.isArray(req.body?.coreThemes)) n.coreThemes = req.body.coreThemes;
    if (Array.isArray(req.body?.settingsList)) n.settingsList = req.body.settingsList;
    n.updatedAt = new Date().toISOString();
    return n;
  });
  res.json({ novel });
});

app.post('/api/admin/novel/import-text', largeJsonParser, requireAuth, requireAdmin, async (req, res) => {
  const rawText = typeof req.body?.rawText === 'string' ? req.body.rawText.trim() : '';
  const sourceNotice =
    typeof req.body?.sourceNotice === 'string' && req.body.sourceNotice.trim()
      ? req.body.sourceNotice.trim()
      : 'Authorized copy uploaded by administrator';
  const replaceExisting = Boolean(req.body?.replaceExisting);

  if (rawText.length < 40) {
    res.status(400).json({ error: 'Paste or upload authorized novel text (at least 40 characters).' });
    return;
  }

  // Split by explicit "Chapter N" headings or clean 3500-char segments
  const headingRegex = /(?:^|\n)\s*(chapter\s+(?:\d+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)[^\n]*)/gi;
  const matches: RegExpMatchArray[] = Array.from(rawText.matchAll(headingRegex));
  const parsedChapters: Array<{ title: string; content: string }> = [];

  if (matches.length > 0) {
    for (let i = 0; i < matches.length; i += 1) {
      const m = matches[i];
      const startIdx = (m.index ?? 0) + m[0].length;
      const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? rawText.length) : rawText.length;
      const heading = m[1].trim();
      const body = rawText.slice(startIdx, endIdx).trim();
      if (body.length > 20) {
        parsedChapters.push({ title: heading, content: body });
      }
    }
  } else {
    parsedChapters.push({ title: 'Imported Section 1', content: rawText });
  }

  const importedCount = await store.mutate((state) => {
    if (replaceExisting) {
      state.prescribedNovel.chapters = [];
    }
    const baseNum = state.prescribedNovel.chapters.length;
    parsedChapters.forEach((ch, idx) => {
      state.prescribedNovel.chapters.push({
        id: `novel-ch-${crypto.randomBytes(4).toString('hex')}`,
        chapterNumber: baseNum + idx + 1,
        title: ch.title,
        content: ch.content,
        summary: '',
        keyEvents: [],
        themes: [],
        charactersMentioned: [],
        examFocusNotes: '',
        verificationStatus: 'needs_review',
        sourceLabel: sourceNotice,
        updatedAt: new Date().toISOString(),
      });
    });
    state.prescribedNovel.hasAuthorizedFullText = true;
    state.prescribedNovel.sourceNotice = sourceNotice;
    state.prescribedNovel.updatedAt = new Date().toISOString();
    return parsedChapters.length;
  });

  res.status(201).json({ ok: true, importedCount });
});

app.post('/api/admin/novel/chapters', largeJsonParser, requireAuth, requireAdmin, async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  if (!title || content.length < 20) {
    res.status(400).json({ error: 'Chapter title and text content are required.' });
    return;
  }

  const audioUrl =
    typeof req.body?.audioUrl === 'string' && req.body.audioUrl.trim()
      ? sanitizeHttpUrl(req.body.audioUrl.trim()) || undefined
      : undefined;

  const created = await store.mutate((state) => {
    const ch = {
      id: `novel-ch-${crypto.randomBytes(4).toString('hex')}`,
      chapterNumber: Number(req.body?.chapterNumber) || state.prescribedNovel.chapters.length + 1,
      title,
      content,
      summary: typeof req.body?.summary === 'string' ? req.body.summary.trim() : '',
      keyEvents: Array.isArray(req.body?.keyEvents)
        ? req.body.keyEvents.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [],
      themes: Array.isArray(req.body?.themes)
        ? req.body.themes.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [],
      charactersMentioned: Array.isArray(req.body?.charactersMentioned)
        ? req.body.charactersMentioned.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [],
      examFocusNotes: typeof req.body?.examFocusNotes === 'string' ? req.body.examFocusNotes.trim() : '',
      audioUrl,
      verificationStatus:
        req.body?.verificationStatus === 'verified' ? ('verified' as const) : ('needs_review' as const),
      sourceLabel:
        typeof req.body?.sourceLabel === 'string' && req.body.sourceLabel.trim()
          ? req.body.sourceLabel.trim()
          : 'Administrator Authorized Entry',
      updatedAt: new Date().toISOString(),
    };
    state.prescribedNovel.chapters.push(ch);
    state.prescribedNovel.hasAuthorizedFullText = true;
    state.prescribedNovel.updatedAt = new Date().toISOString();
    return ch;
  });

  res.status(201).json({ chapter: created });
});

app.patch('/api/admin/novel/chapters/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const chapter = await store.mutate((state) => {
      const ch = state.prescribedNovel.chapters.find((c) => c.id === req.params.id);
      if (!ch) throw new StoreError('Chapter not found.', 404);
      if (typeof req.body?.title === 'string' && req.body.title.trim()) ch.title = req.body.title.trim();
      if (typeof req.body?.content === 'string' && req.body.content.trim()) ch.content = req.body.content.trim();
      if (typeof req.body?.summary === 'string') ch.summary = req.body.summary.trim();
      if (typeof req.body?.examFocusNotes === 'string') ch.examFocusNotes = req.body.examFocusNotes.trim();
      if (Array.isArray(req.body?.keyEvents)) ch.keyEvents = req.body.keyEvents;
      if (Array.isArray(req.body?.themes)) ch.themes = req.body.themes;
      if (Array.isArray(req.body?.charactersMentioned)) ch.charactersMentioned = req.body.charactersMentioned;
      if (req.body?.audioUrl !== undefined) {
        ch.audioUrl = req.body.audioUrl ? sanitizeHttpUrl(String(req.body.audioUrl)) || undefined : undefined;
      }
      if (req.body?.verificationStatus === 'verified' || req.body?.verificationStatus === 'needs_review') {
        ch.verificationStatus = req.body.verificationStatus;
      }
      ch.updatedAt = new Date().toISOString();
      state.prescribedNovel.updatedAt = ch.updatedAt;
      return ch;
    });
    res.json({ chapter });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to update chapter.' });
  }
});

app.delete('/api/admin/novel/chapters/:id', requireAuth, requireAdmin, async (req, res) => {
  await store.mutate((state) => {
    state.prescribedNovel.chapters = state.prescribedNovel.chapters.filter((c) => c.id !== req.params.id);
    if (state.prescribedNovel.chapters.length === 0) {
      state.prescribedNovel.hasAuthorizedFullText = false;
    }
    state.prescribedNovel.updatedAt = new Date().toISOString();
  });
  res.json({ ok: true });
});

app.post('/api/admin/novel/chapters/:id/ai-extract', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    const ch = state.prescribedNovel.chapters.find((c) => c.id === req.params.id);
    if (!ch) {
      res.status(404).json({ error: 'Chapter not found.' });
      return;
    }
    const extracted = await extractNovelStudyGuideFromText({
      aiTutorEnabled: state.settings.aiTutorEnabled,
      novelTitle: state.prescribedNovel.title,
      chapterNumber: ch.chapterNumber,
      chapterTitle: ch.title,
      chapterContent: ch.content,
    });
    if (!extracted.ok) {
      res.status(503).json({ error: extracted.status.message });
      return;
    }

    const updatedChapter = await store.mutate((draft) => {
      const target = draft.prescribedNovel.chapters.find((c) => c.id === req.params.id);
      if (!target) throw new StoreError('Chapter not found.', 404);
      target.summary = extracted.summary;
      target.keyEvents = extracted.keyEvents;
      target.themes = extracted.themes;
      target.charactersMentioned = extracted.charactersMentioned;
      target.examFocusNotes = extracted.examFocusNotes;
      target.updatedAt = new Date().toISOString();

      // Add generated questions strictly tagged as pending_review + isPrescribedNovel for admin confirmation
      const novelTopic = draft.syllabusTopics.find(
        (t) => t.subjectId === 'subj-english' && /reading\s+text|comprehension/i.test(t.title),
      );
      for (const q of extracted.questions) {
        const exists = draft.mockQuestions.some(
          (mq) => mq.subjectId === 'subj-english' && mq.questionText.trim().toLowerCase() === q.questionText.toLowerCase(),
        );
        if (!exists) {
          draft.mockQuestions.unshift({
            id: `mq-novel-${crypto.randomBytes(4).toString('hex')}`,
            subjectId: 'subj-english',
            syllabusTopicId: novelTopic?.id ?? null,
            syllabusTopicTitle: novelTopic?.title ?? 'Wounds to Wings (2027 Prescribed Text)',
            topic: `Wounds to Wings — ${target.title}`,
            difficulty: 'medium',
            questionText: q.questionText,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            sourceLabel: 'liftoff_original_practice',
            sourceDetail: `AI Draft from Authorized Text (${target.title}) — Needs Admin Review`,
            verificationStatus: 'generated',
            humanReviewed: false,
            isApproved: false,
            isPrescribedNovel: true,
            createdAt: new Date().toISOString(),
          });
        }
      }
      return target;
    });

    res.json({ chapter: updatedChapter, generatedQuestionsCount: extracted.questions.length });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to extract novel study guide.' });
  }
});

// ==========================================
// ADMIN SYSTEM HEALTH, BACKUP & RESTORE
// ==========================================

app.get('/api/admin/system/health', requireAuth, requireAdmin, async (req, res) => {
  try {
    const state = await store.loadState();
    await store.syncRemoteRuntimeIfChanged();
    await sendCachedJson(
      req,
      res,
      'admin-system-health',
      store.getStateVersion(),
      async () => {
        const dbFileSizeBytes = await store.getDbFileSizeBytes();
        const pendingQuestionsCount = state.mockQuestions.filter(
          (q) => !q.isApproved && q.verificationStatus !== 'rejected',
        ).length;
        const pendingAssignmentsCount = state.assignments.filter(
          (a) => a.reviewStatus === 'pending_review',
        ).length;
        const pendingSubjectRequestsCount = state.users.filter(
          (u) =>
            Array.isArray(u.pendingSubjectChangeRequest) &&
            u.pendingSubjectChangeRequest.length > 0,
        ).length;

        return {
          health: {
            storageMode: store.isSupabaseMode() ? 'supabase' : 'local',
            dbFileSizeBytes,
            lastBackupAt: state.lastBackupAt ?? null,
            pendingQuestionsCount,
            pendingAssignmentsCount,
            pendingSubjectRequestsCount,
            schedulerRuns: state.schedulerRuns.slice(0, 20),
            recentErrors: state.systemErrors.slice(0, 20),
          },
        };
      },
      'private, no-cache',
    );
  } catch {
    res.status(500).json({ error: 'Unable to load system health metrics.' });
  }
});

app.get('/api/admin/system/backup', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const state = await store.loadState();
    const filename = `liftoff-backup-${getLagosClock().dateKey}.json`;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(JSON.stringify(state));
  } catch {
    res.status(500).json({ error: 'Unable to export database backup.' });
  }
});

app.post('/api/admin/system/backup-now', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const snap = await store.createBackupSnapshot();
    // Keep the legacy response fields for already-installed Android builds.
    res.json({
      ...snap,
      createdAt: snap.backupAt,
      filename: snap.backupKey,
    });
  } catch {
    res.status(500).json({ error: 'Unable to create backup snapshot.' });
  }
});

app.post('/api/admin/system/restore', largeJsonParser, requireAuth, requireAdmin, async (req, res) => {
  const payload = req.body?.snapshot && typeof req.body.snapshot === 'object' ? req.body.snapshot : req.body;
  if (!payload || !Array.isArray(payload.subjects) || !Array.isArray(payload.syllabusTopics)) {
    res.status(400).json({ error: 'Invalid LiftOff Academy backup JSON structure.' });
    return;
  }
  try {
    const restored = await store.restoreFromSnapshot(payload);
    res.json({
      ok: true,
      restoredCounts: {
        students: restored.users.filter((u) => u.role === 'student').length,
        questions: restored.mockQuestions.length,
        syllabusTopics: restored.syllabusTopics.length,
      },
    });
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error('[LiftOff API] /api/admin/system/restore failed:', err);
    res.status(500).json({ error: 'Unable to restore backup snapshot.' });
  }
});

// ==========================================
// ANDROID IN-APP UPDATES & APK RELEASES
// ==========================================

const apkBinaryParser = express.raw({
  type: 'application/octet-stream',
  limit: '160mb',
});

function isPrivateOrDisallowedIp(ip: string): boolean {
  if (ip.startsWith('::ffff:')) {
    return isPrivateOrDisallowedIp(ip.slice(7));
  }
  const version = net.isIP(ip);
  if (version === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a >= 224) return true;
    return false;
  }
  if (version === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('ff')) return true;
    return false;
  }
  return true;
}

async function assertSafeExternalHttpsUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new StoreError('Enter a valid https:// APK download URL.', 400);
  }
  if (parsed.protocol !== 'https:') {
    throw new StoreError('APK download URLs must use https:// for Android security.', 400);
  }
  if (parsed.username || parsed.password) {
    throw new StoreError('APK download URL cannot contain embedded credentials.', 400);
  }
  const host = parsed.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new StoreError('Private or local network APK URLs are not permitted.', 400);
  }
  if (net.isIP(host)) {
    if (isPrivateOrDisallowedIp(host)) {
      throw new StoreError('Private or local IP addresses are not permitted.', 400);
    }
    return parsed;
  }
  const [ipv4, ipv6] = await Promise.all([
    dns.resolve4(host).catch(() => [] as string[]),
    dns.resolve6(host).catch(() => [] as string[]),
  ]);
  const addresses = [...ipv4, ...ipv6];
  if (addresses.length === 0 || addresses.some(isPrivateOrDisallowedIp)) {
    throw new StoreError('APK download host resolved to a disallowed or unreachable IP.', 400);
  }
  return parsed;
}

async function inspectRemoteApkUrl(
  rawUrl: string,
): Promise<{ finalUrl: string; sha256: string; fileSizeBytes: number }> {
  let currentUrl = (await assertSafeExternalHttpsUrl(rawUrl)).toString();
  let response: globalThis.Response | null = null;

  for (let hop = 0; hop < 5; hop++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const res = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) {
          throw new StoreError('APK download URL returned an invalid redirect.', 400);
        }
        const nextUrl = new URL(loc, currentUrl).toString();
        currentUrl = (await assertSafeExternalHttpsUrl(nextUrl)).toString();
        continue;
      }
      if (!res.ok) {
        throw new StoreError(`APK URL returned HTTP ${res.status}.`, 400);
      }
      response = res;
      break;
    } finally {
      clearTimeout(timeout);
    }
  }

  if (!response || !response.body) {
    throw new StoreError('Could not download APK from the provided URL.', 400);
  }

  const maxBytes = 160 * 1024 * 1024;
  const hash = crypto.createHash('sha256');
  let totalBytes = 0;
  const headerBytes: number[] = [];

  const reader = response.body.getReader();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value || value.byteLength === 0) continue;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel().catch(() => undefined);
      throw new StoreError('APK exceeds the 160 MB size limit.', 400);
    }
    if (headerBytes.length < 4) {
      for (let i = 0; i < value.byteLength && headerBytes.length < 4; i++) {
        headerBytes.push(value[i]);
      }
    }
    hash.update(value);
  }

  if (
    headerBytes.length < 4 ||
    headerBytes[0] !== 0x50 ||
    headerBytes[1] !== 0x4b ||
    headerBytes[2] !== 0x03 ||
    headerBytes[3] !== 0x04
  ) {
    throw new StoreError('The file at that URL is not a valid Android APK package.', 400);
  }

  return {
    finalUrl: currentUrl,
    sha256: hash.digest('hex').toLowerCase(),
    fileSizeBytes: totalBytes,
  };
}

app.get('/api/app/update-check', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`updatecheck:${ip}`, 60, 60_000)) {
    res.status(429).json({ error: 'Too many update checks. Please try again shortly.' });
    return;
  }

  const rawCode = Number(req.query.versionCode ?? 0);
  const currentVersionCode = Number.isInteger(rawCode) && rawCode >= 0 ? rawCode : 0;

  try {
    const releases = await store.listAppReleases();
    const latest = releases.find((r) => r.isActive) ?? null;

    if (!latest || latest.versionCode <= currentVersionCode) {
      res.json({
        updateAvailable: false,
        mandatory: false,
        currentVersionCode,
        latestRelease: null,
      });
      return;
    }

    const mandatory =
      Boolean(latest.mandatory) || currentVersionCode < (latest.minSupportedVersionCode || 1);
    const resolvedDownloadUrl =
      latest.storageType === 'external_url'
        ? latest.downloadUrl
        : `/api/app/releases/${latest.id}/download`;

    res.json({
      updateAvailable: true,
      mandatory,
      currentVersionCode,
      latestRelease: {
        id: latest.id,
        versionCode: latest.versionCode,
        versionName: latest.versionName,
        releaseNotes: latest.releaseNotes,
        mandatory,
        minSupportedVersionCode: latest.minSupportedVersionCode,
        downloadUrl: resolvedDownloadUrl,
        storageType: latest.storageType,
        sha256: latest.sha256,
        fileSizeBytes: latest.fileSizeBytes,
        publishedAt: latest.publishedAt,
      },
    });
  } catch (err) {
    console.error('[LiftOff API] /api/app/update-check failed:', err);
    res.status(500).json({
      error: formatBackendStorageError(err, 'Unable to check for app updates.'),
    });
  }
});

app.get('/api/app/releases/:id/download', async (req, res) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`apkdl:${ip}`, 20, 60_000)) {
    res.status(429).json({ error: 'Too many APK download requests. Please wait a minute.' });
    return;
  }

  try {
    const releases = await store.listAppReleases();
    const release = releases.find((r) => r.id === req.params.id && r.isActive);
    if (!release) {
      res.status(404).json({ error: 'App release not found or no longer active.' });
      return;
    }

    if (release.storageType === 'external_url') {
      const safe = await assertSafeExternalHttpsUrl(release.downloadUrl);
      res.redirect(302, safe.toString());
      return;
    }

    if (release.storageType === 'supabase_storage' && release.storagePath) {
      const signedUrl = await store.getSupabaseApkSignedUrl(release.storagePath);
      if (!signedUrl) {
        res.status(502).json({ error: 'Could not generate secure APK download link.' });
        return;
      }
      res.redirect(302, signedUrl);
      return;
    }

    if (release.storageType === 'server_local' && release.storagePath) {
      const localPath = store.resolveLocalApkPath(release.storagePath);
      const stat = await fs.promises.stat(localPath).catch(() => null);
      if (!stat || !stat.isFile()) {
        res.status(404).json({ error: 'APK file is missing from server storage.' });
        return;
      }
      const safeVersion = release.versionName.replace(/[^a-zA-Z0-9._-]/g, '');
      res.setHeader('Content-Type', 'application/vnd.android.package-archive');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="liftoff-academy-v${safeVersion || release.versionCode}.apk"`,
      );
      res.setHeader('Content-Length', String(stat.size));
      res.setHeader('Cache-Control', 'no-store');
      fs.createReadStream(localPath).pipe(res);
      return;
    }

    res.status(404).json({ error: 'Release download artifact is unavailable.' });
  } catch (err) {
    console.error('[LiftOff API] /api/app/releases/:id/download failed:', err);
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to download APK update.' });
  }
});

app.get('/api/admin/app-releases', requireAuth, requireAdmin, async (req, res) => {
  try {
    await store.loadState();
    await sendCachedJson(
      req,
      res,
      'admin-app-releases',
      store.getStateVersion(),
      async () => ({
        releases: await store.listAppReleases(),
        storageBackend: store.isSupabaseMode() ? 'supabase_storage' : 'server_local',
      }),
      'private, no-cache',
    );
  } catch (err) {
    res.status(500).json({
      error: formatBackendStorageError(err, 'Unable to load app releases.'),
    });
  }
});

app.post('/api/admin/app-releases/inspect-url', requireAuth, requireAdmin, async (req, res) => {
  const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
  if (!rawUrl) {
    res.status(400).json({ error: 'Enter an https:// APK URL to inspect.' });
    return;
  }
  try {
    const result = await inspectRemoteApkUrl(rawUrl);
    res.json(result);
  } catch (err) {
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Could not inspect the remote APK URL.' });
  }
});

app.post(
  '/api/admin/app-releases/upload-apk',
  requireAuth,
  requireAdmin,
  apkBinaryParser,
  async (req, res) => {
    const bodyBuffer = Buffer.isBuffer(req.body) ? req.body : null;
    if (!bodyBuffer || bodyBuffer.length < 4) {
      res.status(400).json({ error: 'Upload a valid Android .apk file.' });
      return;
    }
    if (
      bodyBuffer[0] !== 0x50 ||
      bodyBuffer[1] !== 0x4b ||
      bodyBuffer[2] !== 0x03 ||
      bodyBuffer[3] !== 0x04
    ) {
      res.status(400).json({ error: 'Uploaded file is not a valid Android APK archive.' });
      return;
    }

    try {
      const artifactId = `release-${crypto.randomUUID()}`;
      const sha256 = crypto.createHash('sha256').update(bodyBuffer).digest('hex').toLowerCase();
      const stored = await store.storeApkArtifact(bodyBuffer, artifactId);
      res.status(201).json({
        artifactId,
        storageType: stored.storageType,
        storagePath: stored.storagePath,
        sha256,
        fileSizeBytes: bodyBuffer.length,
      });
    } catch (err) {
      console.error('[LiftOff API] APK upload failed:', err);
      if (err instanceof StoreError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Unable to store APK file.' });
    }
  },
);

app.post('/api/admin/app-releases', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  const versionCode = Number(req.body?.versionCode);
  const versionName = typeof req.body?.versionName === 'string' ? req.body.versionName.trim() : '';
  const releaseNotes = typeof req.body?.releaseNotes === 'string' ? req.body.releaseNotes.trim() : '';
  const mandatory = Boolean(req.body?.mandatory);
  const rawMinSupported = Number(req.body?.minSupportedVersionCode ?? 1);
  const minSupportedVersionCode =
    Number.isInteger(rawMinSupported) && rawMinSupported >= 1 ? rawMinSupported : 1;
  const storageType =
    req.body?.storageType === 'supabase_storage' || req.body?.storageType === 'server_local'
      ? req.body.storageType
      : 'external_url';
  const storagePath = typeof req.body?.storagePath === 'string' ? req.body.storagePath.trim() : null;
  const rawDownloadUrl = typeof req.body?.downloadUrl === 'string' ? req.body.downloadUrl.trim() : '';
  const sha256 = typeof req.body?.sha256 === 'string' ? req.body.sha256.trim().toLowerCase() : '';
  const rawSize = Number(req.body?.fileSizeBytes);
  const fileSizeBytes = Number.isFinite(rawSize) && rawSize > 0 ? Math.round(rawSize) : null;
  const notifyStudents = req.body?.notifyStudents !== false;

  if (!Number.isInteger(versionCode) || versionCode < 1 || versionCode > 999999999) {
    res.status(400).json({ error: 'Version code must be a positive integer (e.g. 2, 3, 4).' });
    return;
  }
  if (!versionName || versionName.length > 40) {
    res.status(400).json({ error: 'Enter a valid version name (e.g. 1.1.0).' });
    return;
  }
  if (!/^[a-f0-9]{64}$/.test(sha256)) {
    res.status(400).json({
      error: 'A valid 64-character SHA-256 checksum is required to verify APK integrity on student devices.',
    });
    return;
  }

  try {
    let finalDownloadUrl = '';
    if (storageType === 'external_url') {
      const safeUrl = await assertSafeExternalHttpsUrl(rawDownloadUrl);
      finalDownloadUrl = safeUrl.toString();
    } else if (!storagePath) {
      res.status(400).json({ error: 'Uploaded APK artifact reference is missing.' });
      return;
    }

    const releaseId = crypto.randomUUID();
    if (storageType !== 'external_url') {
      finalDownloadUrl = `/api/app/releases/${releaseId}/download`;
    }

    const release: AppReleaseRecord = {
      id: releaseId,
      versionCode,
      versionName,
      releaseNotes: releaseNotes || `LiftOff Academy v${versionName} update with improvements and fixes.`,
      mandatory,
      minSupportedVersionCode,
      downloadUrl: finalDownloadUrl,
      storageType,
      storagePath,
      sha256,
      fileSizeBytes,
      isActive: true,
      publishedBy: req.authUser?.id ?? 'admin',
      publishedAt: new Date().toISOString(),
    };

    const created = await store.createAppRelease(release);

    if (notifyStudents) {
      await store.mutate((state) => {
        pushNotification(state, {
          userId: 'all',
          type: 'system',
          title: mandatory
            ? `Critical App Update Available (v${created.versionName})`
            : `App Update Available (v${created.versionName})`,
          body: created.releaseNotes,
          dedupeKey: `app-release:${created.id}`,
        });
      });
    }

    res.status(201).json({ release: created });
  } catch (err) {
    console.error('[LiftOff API] /api/admin/app-releases create failed:', err);
    if (err instanceof StoreError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: 'Unable to publish app release.' });
  }
});

app.patch('/api/admin/app-releases/:id', requireAuth, requireAdmin, async (req, res) => {
  const patch: Partial<
    Pick<AppReleaseRecord, 'isActive' | 'mandatory' | 'releaseNotes' | 'minSupportedVersionCode'>
  > = {};
  if (typeof req.body?.isActive === 'boolean') patch.isActive = req.body.isActive;
  if (typeof req.body?.mandatory === 'boolean') patch.mandatory = req.body.mandatory;
  if (typeof req.body?.releaseNotes === 'string') patch.releaseNotes = req.body.releaseNotes.trim();
  if (req.body?.minSupportedVersionCode !== undefined) {
    const val = Number(req.body.minSupportedVersionCode);
    if (Number.isInteger(val) && val >= 1) {
      patch.minSupportedVersionCode = val;
    }
  }

  try {
    const updated = await store.updateAppRelease(req.params.id, patch);
    if (!updated) {
      res.status(404).json({ error: 'App release not found.' });
      return;
    }
    res.json({ release: updated });
  } catch {
    res.status(500).json({ error: 'Unable to update app release.' });
  }
});

app.delete('/api/admin/app-releases/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const deleted = await store.deleteAppRelease(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'App release not found.' });
      return;
    }
    res.json({ deleted: true });
  } catch {
    res.status(500).json({ error: 'Unable to delete app release.' });
  }
});

// ==========================================
// VITE / STATIC SERVING & BACKEND SCHEDULER
// ==========================================

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const msg = err instanceof Error ? err.message : 'Unexpected server error';
  void store.recordSystemError('express', msg);
  if (!res.headersSent) {
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  }
});

export async function startServer(devMiddleware?: RequestHandler) {
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  startBackendScheduler(store);

  const httpServer = http.createServer(app);

  if (!isProd) {
    if (!devMiddleware) {
      throw new Error('Development mode requires Vite middleware from node-server.ts.');
    }
    app.use(devMiddleware);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    if (fs.existsSync(indexHtmlPath)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(indexHtmlPath);
      });
    } else {
      app.get('/', (_req, res) => {
        res.json({
          ok: true,
          service: 'liftoff-academy-api',
          storageMode: store.isSupabaseMode() ? 'supabase' : 'local',
        });
      });
      app.use((_req, res) => {
        res.status(404).json({ error: 'Not found.' });
      });
    }
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`LiftOff Academy server running on http://0.0.0.0:${port}`);
    void (async () => {
      try {
        // Pre-warm academy state in the background so the first Admin/Student request is instant
        await store.loadState();
        const adminAccount = await store.findAdminAccount();
        const hasEnvPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
        if (!adminAccount && !hasEnvPasscode) {
          console.log(
            '[LiftOff Admin] First-run setup pending on /admin. Navigate to /admin to claim the administrator account.',
          );
        }
      } catch (err) {
        // Keep the web process available for diagnostics, but never hide a failed
        // database pre-warm; /api/health will report 503 until storage is ready.
        console.error('[LiftOff Startup] Database pre-warm failed:', err);
      }
    })();
  });
  const shutdown = (signal: string) => {
    console.log(`[LiftOff Server] Received ${signal}, flushing pending writes...`);
    void store.flushOnShutdown().finally(() => {
      httpServer.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 8000).unref();
    });
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}


