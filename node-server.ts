import 'dotenv/config';
import { createServer as createViteServer } from 'vite';
import { startServer } from './server.ts';

async function main() {
  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      hmr: false,
      watch: null,
      allowedHosts: true,
    },
    appType: 'spa',
  });
  await startServer(vite.middlewares);
}

main().catch((err) => {
  console.error('Failed to start LiftOff Academy server:', err);
  process.exit(1);
});
