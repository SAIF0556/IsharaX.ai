import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['test/unit/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'db',
          include: ['test/db/**/*.test.ts'],
          globalSetup: ['test/db/global-setup.ts'],
          // Each file gets its own database cloned from a migrated template, so files may run in
          // parallel; tests inside a file share that database and run sequentially.
          testTimeout: 30_000,
          hookTimeout: 60_000,
        },
      },
    ],
  },
});
