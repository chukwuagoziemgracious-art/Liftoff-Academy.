import { createServer } from 'node:http';
import { httpServerHandler } from 'cloudflare:node';
import { app, store } from './server.ts';
import { runScheduledTick } from './server/scheduler.ts';

// Cloudflare's Node HTTP adapter accepts a real Node server instance.
const nodeServer = createServer(app);
const expressHandler = httpServerHandler(nodeServer);

interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      const response = await expressHandler.fetch(request);
      // Persist mutations before the isolate is allowed to become idle.
      ctx.waitUntil(store.flushPersist({ strict: true }));
      return response;
    } catch (error) {
      console.error('[LiftOff Worker] API request failed:', error);
      return Response.json(
        { error: 'LiftOff could not complete this request. Please try again.' },
        { status: 503 },
      );
    }
  },

  scheduled(_controller: unknown, _env: WorkerEnv, ctx: WorkerExecutionContext): void {
    ctx.waitUntil(
      (async () => {
        await runScheduledTick(store);
        await store.flushPersist({ strict: true });
      })(),
    );
  },
};
