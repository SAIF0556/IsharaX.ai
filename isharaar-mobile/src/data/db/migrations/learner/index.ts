import type { Migration } from '@/data/db/migrate';
import { m001Init } from './001_init';

/**
 * Append only. Every released migration is permanent; CI tests the upgrade path from
 * every previous version (see __tests__/data/migrations.test.ts).
 */
export const learnerMigrations: readonly Migration[] = [m001Init];

export const LEARNER_SCHEMA_VERSION = learnerMigrations.length;
