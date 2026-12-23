import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

let cachedSecret: string | null = null;

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET?.trim()) {
    return process.env.SESSION_SECRET.trim();
  }
  if (process.env.LIFTOFF_RUNTIME === 'cloudflare') {
    throw new Error('SESSION_SECRET must be configured for the Cloudflare runtime.');
  }
  if (cachedSecret) {
    return cachedSecret;
  }

  const secretDir = path.resolve(process.env.DATA_DIR || './data');
  const secretFile = path.join(secretDir, '.session-secret');
  try {
    const existing = fs.readFileSync(secretFile, 'utf8').trim();
    if (existing.length >= 32) {
      cachedSecret = existing;
      return cachedSecret;
    }
  } catch {
    // Not created yet
  }

  const generated = crypto.randomBytes(32).toString('hex');
  try {
    fs.mkdirSync(secretDir, { recursive: true });
    fs.writeFileSync(secretFile, generated, { encoding: 'utf8', mode: 0o600 });
  } catch {
    // Fall back to in-memory secret if filesystem is read-only
  }
  cachedSecret = generated;
  return cachedSecret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function hashAccessCode(rawCode: string): string {
  const normalized = rawCode.trim().toUpperCase();
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

export function generateReadableAccessCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = (len: number) => {
    const bytes = crypto.randomBytes(len);
    let out = '';
    for (let i = 0; i < len; i += 1) {
      out += alphabet[bytes[i] % alphabet.length];
    }
    return out;
  };
  return `LOA-${pick(4)}-${pick(4)}`;
}

export function generateRecoveryCode(): string {
  const num = crypto.randomInt(100000, 999999);
  return String(num);
}

export function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export interface SignedTokenPayload {
  sub: string;
  role?: 'student' | 'admin';
  purpose: 'session' | 'access_verification';
  codeId?: string;
  jti: string;
  exp: number;
}

export function signToken(
  payload: Omit<SignedTokenPayload, 'jti' | 'exp'>,
  ttlSeconds: number,
): string {
  const fullPayload: SignedTokenPayload = {
    ...payload,
    jti: crypto.randomUUID(),
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifyToken(token: string): SignedTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  if (!timingSafeEqualString(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SignedTokenPayload;
    if (!parsed || typeof parsed.exp !== 'number') return null;
    if (Math.floor(Date.now() / 1000) > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function sanitizeHttpUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizeWhatsappNumber(input: string): string {
  const trimmed = input.trim();
  if (trimmed === 'PLACEHOLDER_ADMIN_NUMBER') return trimmed;
  return trimmed.replace(/[^\d+]/g, '').slice(0, 20);
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

export function buildSessionCookieHeader(
  token: string,
  isHttps: boolean,
  maxAgeSeconds = 7 * 24 * 60 * 60,
): string {
  const base = `liftoff_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Max-Age=${maxAgeSeconds}`;
  return isHttps ? `${base}; Secure; SameSite=None; Partitioned` : `${base}; SameSite=Lax`;
}

export function buildClearSessionCookieHeader(isHttps: boolean): string {
  const base = 'liftoff_session=; Path=/; HttpOnly; Max-Age=0';
  return isHttps ? `${base}; Secure; SameSite=None; Partitioned` : `${base}; SameSite=Lax`;
}

export function isRequestHttps(req: {
  secure?: boolean;
  headers: Record<string, string | string[] | undefined>;
}): boolean {
  if (req.secure) return true;
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string' && proto.split(',')[0].trim() === 'https') return true;
  return false;
}

