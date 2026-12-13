import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

const NATIVE_SESSION_KEY = 'liftoff_native_session_token';

let memorySessionToken: string | null = null;
let onSessionExpiredHandler: ((message: string) => void) | null = null;
let onAccessExpiredHandler: ((message: string) => void) | null = null;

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

const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL);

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

export async function apiRequest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    token?: string | null;
    skipExpiredHandler?: boolean;
  } = {},
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Requested-With': 'LiftOff',
  };
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const authToken = options.token !== undefined ? options.token : memorySessionToken;
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  let res: Response;
  try {
    res = await fetch(resolveApiUrl(path), {
      method: options.method ?? 'GET',
      headers,
      credentials: Capacitor.isNativePlatform() ? 'omit' : 'include',
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError('You appear to be offline or unable to reach the LiftOff server.', 0, true);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof data?.error === 'string' ? data.error : 'Request failed. Please try again.';
    if (res.status === 401 && !options.skipExpiredHandler && authToken) {
      setSessionToken(null);
      onSessionExpiredHandler?.(message);
    }
    if (res.status === 403 && data?.code === 'ACCESS_EXPIRED' && !options.skipExpiredHandler) {
      onAccessExpiredHandler?.(message);
    }
    throw new ApiError(message, res.status, false);
  }
  return data as T;
}
