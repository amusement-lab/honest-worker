import { drizzle } from 'drizzle-orm/d1';

type Db = ReturnType<typeof drizzle>;

/**
 * Cloudflare D1 connection.
 *
 * D1 bindings are only available per request/isolate, so the client cannot be
 * created at module load. `initDb` is called once from the Worker entry point
 * with `env.DB`; the binding itself is stable for the lifetime of the isolate,
 * so caching it here is safe and lets every service keep importing `db`.
 */
export let db!: Db;

export function initDb(d1: Parameters<typeof drizzle>[0]): void {
  db ??= drizzle(d1);
}
