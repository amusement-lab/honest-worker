import { applyD1Migrations } from 'cloudflare:test';
import { env } from 'cloudflare:workers';

import { initDb } from '../db/connection.ts';

// Bindings provided by `vitest.config.ts` / `wrangler.jsonc` for tests.
declare global {
  namespace Cloudflare {
    interface Env {
      DB: D1Database;
      TEST_MIGRATIONS: { name: string; queries: string[] }[];
    }
  }
}

// Point the application's shared `db` export at this test file's local D1.
initDb(env.DB);

// The plugin gives every test file isolated storage, so apply the real
// migrations once before the file's tests run.
await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
