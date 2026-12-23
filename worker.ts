import { httpServerHandler } from 'cloudflare:node';

interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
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
  if (env.SUPABASE_SERVICE_ROLE_KEY) {
    process.env.SUPABASE_SERVICE_ROLE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
  }

  if (!env.SUPABASE_URL?.trim() || !env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    throw new Error('Cloudflare Worker is missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.');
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
        expressHandler: (httpServerHandler as unknown as (options: { port: number }) => ReturnType<typeof httpServerHandler>)({ port: 3000 }),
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
