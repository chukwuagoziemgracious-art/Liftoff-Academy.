import { httpServerHandler } from 'cloudflare:node';
import { app, store } from './server.ts';
import { runScheduledTick } from './server/scheduler.ts';

// Express runs behind Cloudflare's supported Node HTTP server adapter.
app.listen(8787);
const expressHandler = httpServerHandler({ port: 8787 });

interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      const response = await expressHandler.fetch(request);
      // The existing store coalesces writes with timers on Node. Workers may stop
      // an isolate after a response, so complete any pending Supabase writes first.
      await store.flushPersist({ strict: true });
      return response;
    } catch (error) {
      console.error('[LiftOff Worker] API request or persistence failed:', error);
      return Response.json(
        { error: 'LiftOff could not safely complete this request. Please try again.' },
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
