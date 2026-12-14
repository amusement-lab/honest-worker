import type { D1Database, ExecutionContext } from '@cloudflare/workers-types';

import app from './modules/app.module.ts';
import { initDb } from './db/connection.ts';

/**
 * Cloudflare Worker entry point.
 *
 * `wrangler` bundles this module directly. The D1 binding is handed to the
 * services through `initDb` before each app fetch.
 */
export default {
  fetch(
    request: Request,
    env: { DB: D1Database },
    ctx: ExecutionContext,
  ): Response | Promise<Response> {
    initDb(env.DB);
    return app.fetch(request, env, ctx);
  },
};
