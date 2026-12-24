import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import type { UserProfile } from '../types/app';

const NATIVE_SESSION_KEY = 'liftoff_native_session_token';
const CACHED_USER_KEY = 'liftoff_cached_user_profile_v1';
const API_CACHE_PREFIX = 'liftoff_api_cache_v1:';
const DEFAULT_REQUEST_TIMEOUT_MS = 20_000;

let memorySessionToken: string | null = null;
let onSessionExpiredHandler: ((message: string) => void) | null = null;
let onAccessExpiredHandler: ((message: string) => void) | null = null;

interface CacheEntry<T> {
  data: T;
  ts: number;
}

const memoryApiCache = new Map<string, CacheEntry<unknown>>();
const inFlightGets = new Map<string, Promise<unknown>>();

function normalizeApiBaseUrl(raw: string | undefined): string {
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return '';
  }
}

const API_BASE_URL =
  normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL) ||
  (Capacitor.isNativePlatform() ? 'https://liftoff-academy-api.liftoffacademysupport.workers.dev' : '');

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}

export function resolveApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalizedPath}` : normalizedPath;
}

export function setSessionToken(token: string | null) {
  memorySessionToken = token;
  if (!token) {
    memoryApiCache.clear();
  }
  if (Capacitor.isNativePlatform()) {
    if (token) {
      void Preferences.set({ key: NATIVE_SESSION_KEY, value: token }).catch(() => undefined);
    } else {
      void Preferences.remove({ key: NATIVE_SESSION_KEY }).catch(() => undefined);
    }
  }
}

export async function loadPersistedSessionToken(): Promise<string | null> {
  if (!Capacitor.isNativePlatform()) {
    return memorySessionToken;
  }
  try {
    const { value } = await Preferences.get({ key: NATIVE_SESSION_KEY });
    if (value) {
      memorySessionToken = value;
      return value;
    }
  } catch {
    // Ignore native storage read failure
  }
  return memorySessionToken;
}

export function getSessionToken(): string | null {
  return memorySessionToken;
}

export async function saveCachedUserProfile(user: UserProfile | null): Promise<void> {
  try {
    if (user) {
      const serialized = JSON.stringify(user);
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(CACHED_USER_KEY, serialized);
      }
      if (Capacitor.isNativePlatform()) {
        await Preferences.set({ key: CACHED_USER_KEY, value: serialized });
      }
    } else {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(CACHED_USER_KEY);
      }
      if (Capacitor.isNativePlatform()) {
        await Preferences.remove({ key: CACHED_USER_KEY });
      }
    }
  } catch {
    // Ignore storage failure cleanly
  }
}

export async function loadCachedUserProfile(): Promise<UserProfile | null> {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(CACHED_USER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UserProfile;
        if (parsed && typeof parsed.id === 'string' && typeof parsed.role === 'string') {
          return parsed;
        }
      }
    }
    if (Capacitor.isNativePlatform()) {
      const { value } = await Preferences.get({ key: CACHED_USER_KEY });
      if (value) {
        const parsed = JSON.parse(value) as UserProfile;
        if (parsed && typeof parsed.id === 'string' && typeof parsed.role === 'string') {
          return parsed;
        }
      }
    }
  } catch {
    // Ignore corrupt cached profile
  }
  return null;
}

export function setOnSessionExpiredHandler(handler: ((message: string) => void) | null) {
  onSessionExpiredHandler = handler;
}

export function setOnAccessExpiredHandler(handler: ((message: string) => void) | null) {
  onAccessExpiredHandler = handler;
}

export class ApiError extends Error {
  status: number;
  isOffline: boolean;
  constructor(message: string, status: number, isOffline = false) {
    super(message);
    this.status = status;
    this.isOffline = isOffline;
  }
}

export function getCachedApiData<T>(path: string, maxAgeMs = 5 * 60_000): T | null {
  const mem = memoryApiCache.get(path);
  if (mem && Date.now() - mem.ts <= maxAgeMs) {
    return mem.data as T;
  }
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(`${API_CACHE_PREFIX}${path}`);
      if (raw) {
        const parsed = JSON.parse(raw) as CacheEntry<T>;
        if (parsed && typeof parsed.ts === 'number' && Date.now() - parsed.ts <= maxAgeMs) {
          memoryApiCache.set(path, parsed);
          return parsed.data;
        }
      }
    } catch {
      // Ignore storage error
    }
  }
  return null;
}

export function setCachedApiData<T>(path: string, data: T, persistToStorage = true): void {
  const entry: CacheEntry<T> = { data, ts: Date.now() };
  memoryApiCache.set(path, entry);
  if (persistToStorage && typeof localStorage !== 'undefined') {
    try {
      const serialized = JSON.stringify(entry);
      if (serialized.length <= 450_000) {
        localStorage.setItem(`${API_CACHE_PREFIX}${path}`, serialized);
      }
    } catch {
      // Ignore quota exceeded on mobile WebView
    }
  }
}

export function invalidateApiCache(pathPrefix?: string): void {
  if (!pathPrefix) {
    memoryApiCache.clear();
    if (typeof localStorage !== 'undefined') {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(API_CACHE_PREFIX)) keysToRemove.push(k);
        }
        keysToRemove.forEach((k) => localStorage.removeItem(k));
      } catch {
        // Ignore
      }
    }
    return;
  }

  for (const key of memoryApiCache.keys()) {
    if (key.startsWith(pathPrefix)) memoryApiCache.delete(key);
  }
  if (typeof localStorage !== 'undefined') {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(`${API_CACHE_PREFIX}${pathPrefix}`)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore
    }
  }
}

export async function apiRequest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    token?: string | null;
    skipExpiredHandler?: boolean;
    timeoutMs?: number;
    dedupe?: boolean;
    maxAttempts?: number;
  } = {},
): Promise<T> {
  const method = options.method ?? 'GET';
  const authToken = options.token !== undefined ? options.token : memorySessionToken;
  const dedupeKey =
    method === 'GET' && options.dedupe !== false
      ? `${path}::${authToken ? authToken.slice(-12) : 'anon'}`
      : null;

  if (dedupeKey && inFlightGets.has(dedupeKey)) {
    return inFlightGets.get(dedupeKey) as Promise<T>;
  }

  const execute = async (): Promise<T> => {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'X-Requested-With': 'LiftOff',
    };
    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    if (authToken) {
      headers.Authorization = `Bearer ${authToken}`;
    }

    const executeOnce = async (): Promise<T> => {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutMs = options.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
      const timeoutId =
        controller && timeoutMs > 0
          ? setTimeout(() => {
              controller.abort();
            }, timeoutMs)
          : null;

      let res: Response;
      try {
        res = await fetch(resolveApiUrl(path), {
          method,
          headers,
          credentials: Capacitor.isNativePlatform() ? 'omit' : 'include',
          body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
          signal: controller?.signal,
        });
      } catch (err) {
        const isAbort = err instanceof Error && err.name === 'AbortError';
        throw new ApiError(
          isAbort
            ? 'The server is taking too long to respond. Please check your connection and try again.'
            : 'LiftOff could not reach its server just now. Your phone may still have internet; please retry in a moment.',
          0,
          true,
        );
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const message =
          typeof data?.error === 'string' ? data.error : 'Request failed. Please try again.';
        if (
          res.status === 401 &&
          !options.skipExpiredHandler &&
          authToken &&
          authToken === memorySessionToken
        ) {
          setSessionToken(null);
          void saveCachedUserProfile(null);
          onSessionExpiredHandler?.(message);
        }
        if (res.status === 403 && data?.code === 'ACCESS_EXPIRED' && !options.skipExpiredHandler) {
          onAccessExpiredHandler?.(message);
        }
        throw new ApiError(message, res.status, false);
      }
      return data as T;
    };

    const defaultAttempts = method === 'GET' ? 3 : 1;
    const maxAttempts = Math.max(1, Math.min(method === 'GET' ? 3 : 1, Math.floor(options.maxAttempts ?? defaultAttempts)));
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        return await executeOnce();
      } catch (err) {
        lastError = err;
        const retryable =
          err instanceof ApiError &&
          (err.isOffline || err.status === 408 || err.status === 425 ||
            err.status === 429 || err.status === 500 || err.status === 502 ||
            err.status === 503 || err.status === 504);
        if (!retryable || attempt === maxAttempts) throw err;
        // navigator.onLine is unreliable in Android WebViews; let the real request decide.
        await new Promise((resolve) => setTimeout(resolve, attempt * 650));
      }
    }
    throw lastError;
  };

  if (!dedupeKey) {
    return execute();
  }

  const promise = execute().finally(() => {
    inFlightGets.delete(dedupeKey);
  });
  inFlightGets.set(dedupeKey, promise);
  return promise;
}

export async function cachedApiRequest<T>(
  path: string,
  options: {
    ttlMs?: number;
    forceRefresh?: boolean;
    persistToStorage?: boolean;
    timeoutMs?: number;
  } = {},
): Promise<T> {
  const ttlMs = options.ttlMs ?? 60_000;
  if (!options.forceRefresh) {
    const cached = getCachedApiData<T>(path, ttlMs);
    if (cached !== null) {
      return cached;
    }
  }
  const fresh = await apiRequest<T>(path, { timeoutMs: options.timeoutMs });
  setCachedApiData(path, fresh, options.persistToStorage !== false);
  return fresh;
}
