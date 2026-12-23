import { httpServerHandler } from 'cloudflare:node';

interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SESSION_SECRET?: string;
  GEMINI_API_KEY?: string;
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;
  EMAIL_FROM?: string;
  ADMIN_PASSCODE?: string;
  ADMIN_SETUP_TOKEN?: string;
  APP_URL?: string;
  CORS_ALLOWED_ORIGINS?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

type Runtime = {
  expressHandler: ReturnType<typeof httpServerHandler>;
  store: (typeof import('./server.ts'))['store'];
  runScheduledTick: typeof import('./server/scheduler.ts')['runScheduledTick'];
};

let runtimePromise: Promise<Runtime> | null = null;

async function getRuntime(env: WorkerEnv): Promise<Runtime> {
  // Worker secrets are request bindings, not reliably available during module evaluation.
  // Populate the Node compatibility environment before importing server.ts, because
  // that module constructs LiftOffStore as part of its initialization.
  if (env.SUPABASE_URL) process.env.SUPABASE_URL = env.SUPABASE_URL;
  if (env.SUPABASE_SERVICE_ROLE_KEY) process.env.SUPABASE_SERVICE_ROLE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
  if (env.SESSION_SECRET) process.env.SESSION_SECRET = env.SESSION_SECRET;
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  if (env.BREVO_API_KEY) process.env.BREVO_API_KEY = env.BREVO_API_KEY;
  if (env.RESEND_API_KEY) process.env.RESEND_API_KEY = env.RESEND_API_KEY;
  if (env.EMAIL_FROM) process.env.EMAIL_FROM = env.EMAIL_FROM;
  if (env.ADMIN_PASSCODE) process.env.ADMIN_PASSCODE = env.ADMIN_PASSCODE;
  if (env.ADMIN_SETUP_TOKEN) process.env.ADMIN_SETUP_TOKEN = env.ADMIN_SETUP_TOKEN;
  if (env.APP_URL) process.env.APP_URL = env.APP_URL;
  if (env.CORS_ALLOWED_ORIGINS) process.env.CORS_ALLOWED_ORIGINS = env.CORS_ALLOWED_ORIGINS;
  if (env.SMTP_USER) process.env.SMTP_USER = env.SMTP_USER;
  if (env.SMTP_PASS) process.env.SMTP_PASS = env.SMTP_PASS;

  if (!env.SUPABASE_URL?.trim() || !env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    throw new Error('Cloudflare Worker is missing Supabase configuration.');
  }
  if (!env.SESSION_SECRET?.trim() || env.SESSION_SECRET.trim().length < 32) {
    throw new Error('Cloudflare Worker requires a stable SESSION_SECRET of at least 32 characters.');
  }

  if (!runtimePromise) {
    runtimePromise = (async () => {
      const [{ app, store }, { runScheduledTick }] = await Promise.all([
        import('./server.ts'),
        import('./server/scheduler.ts'),
      ]);
      // Use Cloudflare's documented Express integration instead of calling
      // node:http.createServer directly (which was being resolved to an unenv stub).
      app.listen(3000);
      return {
        // Cloudflare's runtime supports the port-based overload, although the
        // currently installed cloudflare:node type declaration omits that overload.
        expressHandler: httpServerHandler({ port: 3000 }),
        store,
        runScheduledTick,
      };
    })();
  }
  return runtimePromise;
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      const runtime = await getRuntime(env);
      const response = await runtime.expressHandler.fetch(request);
      // Persist mutations before the isolate is allowed to become idle.
      ctx.waitUntil(runtime.store.flushPersist({ strict: true }));
      return response;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      const errorStack = error instanceof Error ? error.stack : undefined;
      console.error('[LiftOff Worker] API request failed:', errorMessage, errorStack);
      return Response.json(
        { error: 'LiftOff could not complete this request. Please try again.' },
        { status: 503 },
      );
    }
  },

  async scheduled(_controller: unknown, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<void> {
    ctx.waitUntil(
      (async () => {
        const runtime = await getRuntime(env);
        await runtime.runScheduledTick(runtime.store);
        await runtime.store.flushPersist({ strict: true });
      })(),
    );
  },
};
