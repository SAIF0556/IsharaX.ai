/**
 * Forward-only migration runner (Frontend Tech Doc FE-1.6).
 *
 * - Numbered migrations, contiguous from 1, never edited once released.
 * - Each migration and its version bump run in ONE transaction, so a failure leaves the
 *   database exactly at the previous version (SQLite DDL is transactional).
 * - A database newer than the app (downgrade) is refused rather than guessed at.
 */
import type { SqlDb } from '@/data/db/types';

export interface Migration {
  version: number;
  name: string;
  /** One or more SQL statements. Never `DROP TABLE` without first copying the data. */
  up: string;
}

export class SchemaTooNewError extends Error {
  constructor(readonly found: number, readonly supported: number) {
    super(`Database schema v${found} is newer than this app supports (v${supported}).`);
    this.name = 'SchemaTooNewError';
  }
}

export interface MigrationReport {
  from: number;
  to: number;
  applied: string[];
}

export function assertValidMigrations(migrations: readonly Migration[]): void {
  migrations.forEach((m, index) => {
    if (m.version !== index + 1) {
      throw new Error(`Migrations must be contiguous from 1; found v${m.version} at position ${index + 1}`);
    }
    if (m.up.trim().length === 0) {
      throw new Error(`Migration v${m.version} (${m.name}) is empty`);
    }
  });
}

export async function getSchemaVersion(db: SqlDb): Promise<number> {
  await db.execute('CREATE TABLE IF NOT EXISTS schema_version(v INTEGER NOT NULL)');
  const { rows } = await db.execute('SELECT MAX(v) AS v FROM schema_version');
  const v = rows[0]?.v;
  return typeof v === 'number' ? v : 0;
}

export interface MigrateOptions {
  /** Called once, before the first pending migration runs, with the version the database is at. */
  beforeApply?: (from: number) => Promise<void>;
}

export async function migrate(
  db: SqlDb,
  migrations: readonly Migration[],
  options: MigrateOptions = {},
): Promise<MigrationReport> {
  assertValidMigrations(migrations);
  const latest = migrations.length;
  const from = await getSchemaVersion(db);

  if (from > latest) {
    throw new SchemaTooNewError(from, latest);
  }
  if (from < latest) {
    await options.beforeApply?.(from);
  }

  const applied: string[] = [];
  for (const migration of migrations.slice(from)) {
    await db.transaction(async tx => {
      await tx.execute(migration.up);
      await tx.execute('DELETE FROM schema_version');
      await tx.execute('INSERT INTO schema_version(v) VALUES (?)', [migration.version]);
    });
    applied.push(`${migration.version}_${migration.name}`);
  }

  return { from, to: latest, applied };
}
