import { defineConfig } from 'drizzle-kit';

// Only used to generate the SQL files in `drizzle/` from `schema.ts`.
// Applying them is a separate, runtime-specific step:
//   - Cloudflare D1: `pnpm db:migrate:d1` / `pnpm db:migrate:d1:local`
// `dbCredentials` is intentionally omitted; `drizzle-kit generate` never
// connects to a database.
export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'sqlite',
});
