let memorySessionToken: string | null = null;
let onSessionExpiredHandler: ((message: string) => void) | null = null;

export function setSessionToken(token: string | null) {
  memorySessionToken = token;
}

export function getSessionToken(): string | null {
  return memorySessionToken;
}

export function setOnSessionExpiredHandler(handler: ((message: string) => void) | null) {
  onSessionExpiredHandler = handler;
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
    res = await fetch(path, {
      method: options.method ?? 'GET',
      headers,
      credentials: 'include',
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
      memorySessionToken = null;
      onSessionExpiredHandler?.(message);
    }
    throw new ApiError(message, res.status, false);
  }
  return data as T;
}
