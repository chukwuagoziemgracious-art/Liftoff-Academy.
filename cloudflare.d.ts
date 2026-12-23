declare module 'cloudflare:node' {
  import type { Server } from 'node:http';

  export function httpServerHandler(server: Server): {
    fetch(request: Request): Promise<Response>;
  };

  export function httpServerHandler(options: { port: number }): {
    fetch(request: Request): Promise<Response>;
  };
}
