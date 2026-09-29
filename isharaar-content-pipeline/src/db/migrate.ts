import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const MIGRATIONS_DIR = path.join(REPO_ROOT, 'db/migrations');
export const SUPABASE_SHIM = path.join(REPO_ROOT, 'db/test-support/supabase_shim.sql');

const MIGRATION_FILE = /^(\d{4})_[a-z0-9_]+\.sql$/;
const LOCK_KEY = 7_302_411; // arbitrary, constant: serialises concurrent migrate runs

export interface MigrateOptions {
  dir?: string;
  /** Load the Supabase stand-in first. Only for dev/test databases. */
  includeSupabaseShim?: boolean;
}

interface Migration {
  version: string;
  file: string;
  sql: string;
  checksum: string;
}

async function loadMigrations(dir: string): Promise<Migration[]> {
  const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();
  const migrations: Migration[] = [];
  for (const file of files) {
    const match = MIGRATION_FILE.exec(file);
    if (!match?.[1]) {
      throw new Error(`Migration file name ${file} does not match NNNN_snake_name.sql`);
    }
    const sql = await readFile(path.join(dir, file), 'utf8');
    migrations.push({
      version: match[1],
      file,
      sql,
      checksum: createHash('sha256').update(sql).digest('hex'),
    });
  }
  const versions = migrations.map((m) => m.version);
  if (new Set(versions).size !== versions.length) {
    throw new Error('Duplicate migration version numbers');
  }
  return migrations;
}

/**
 * Forward-only migrations, each in its own transaction. Applied files are checksummed; editing a
 * migration after it has run is an error (write a new one instead).
 */
export async function migrate(client: pg.ClientBase, options: MigrateOptions = {}): Promise<string[]> {
  const migrations = await loadMigrations(options.dir ?? MIGRATIONS_DIR);
  await client.query('select pg_advisory_lock($1)', [LOCK_KEY]);
  try {
    if (options.includeSupabaseShim) {
      await client.query(await readFile(SUPABASE_SHIM, 'utf8'));
    }
    await client.query(`
      create schema if not exists content_migrations;
      create table if not exists content_migrations.applied (
        version text primary key,
        file text not null,
        checksum text not null,
        applied_at timestamptz not null default now()
      );`);
    const { rows } = await client.query<{ version: string; checksum: string }>(
      'select version, checksum from content_migrations.applied',
    );
    const applied = new Map(rows.map((r) => [r.version, r.checksum]));

    const ran: string[] = [];
    for (const migration of migrations) {
      const previous = applied.get(migration.version);
      if (previous !== undefined) {
        if (previous !== migration.checksum) {
          throw new Error(`Migration ${migration.file} was modified after it was applied`);
        }
        continue;
      }
      await client.query('begin');
      try {
        await client.query(migration.sql);
        await client.query(
          'insert into content_migrations.applied (version, file, checksum) values ($1, $2, $3)',
          [migration.version, migration.file, migration.checksum],
        );
        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw new Error(`Migration ${migration.file} failed: ${(error as Error).message}`, { cause: error });
      }
      ran.push(migration.file);
    }
    return ran;
  } finally {
    await client.query('select pg_advisory_unlock($1)', [LOCK_KEY]);
  }
}
