import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

/**
 * Tests run inside the real Workers runtime (`workerd`) with a local D1
 * database. The Vitest plugin reads the Worker config from `wrangler.jsonc`
 * and the D1 migrations from `drizzle/`.
 */
export default defineConfig({
  plugins: [
    cloudflareTest(async () => ({
      wrangler: { configPath: './wrangler.jsonc' },
      miniflare: {
        bindings: {
          // Deterministic, self-contained test values (no `.env.test` needed).
          NODE_ENV: 'test',
          PORT: '3000',
          DATABASE_URL: 'd1',
          JWT_SECRET: 'test-only-secret',
          JWT_EXPIRES_IN: '7d',
          PEPPER: 'test-only-pepper',
          // Low cost keeps the suite fast; production uses the real value.
          PBKDF2_ITERATIONS: '1000',
          TEST_MIGRATIONS: await readD1Migrations({
            projectPath: process.cwd(),
            migrationsDir: 'drizzle',
            migrationsPattern: 'drizzle/*/migration.sql',
          }),
        },
      },
    })),
  ],
  test: {
    // Tests live next to their module; shared helpers live in src/utils.
    include: ['src/**/*.test.ts'],
    // Runs inside workerd, applies migrations to this file's isolated D1.
    setupFiles: ['./src/utils/test-setup.worker.ts'],
  },
});
