import 'dotenv/config';
import { startServer } from './server.ts';

startServer().catch((err) => {
  console.error('Failed to start LiftOff Academy server:', err);
  process.exit(1);
});
