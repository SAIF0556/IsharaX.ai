import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type pg from 'pg';

export const MIGRATIONS_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../db/migrations',
);

const MIGRATION_FILE = /^(\d{4})_[a-z0-9_]+\.sql$/;
const LOCK_KEY = 7_302_412; // constant: serialises concurrent migrate runs

/** Applies pending migrations in order, each in its own transaction. Edited applied files are refused. */
export async function migrate(client: pg.Client, dir: string = MIGRATIONS_DIR): Promise<string[]> {
  const files = (await readdir(dir)).filter(f => f.endsWith('.sql')).sort();
  await client.query('select pg_advisory_lock($1)', [LOCK_KEY]);
  const applied: string[] = [];
  try {
    await client.query(`create table if not exists schema_migrations (
      version text primary key, checksum text not null, applied_at timestamptz not null default now())`);
    const done = new Map<string, string>(
      (await client.query<{ version: string; checksum: string }>('select version, checksum from schema_migrations')).rows.map(
        r => [r.version, r.checksum],
      ),
    );
    for (const file of files) {
      const version = MIGRATION_FILE.exec(file)?.[1];
      if (!version) {
        throw new Error(`Migration file name ${file} does not match NNNN_snake_name.sql`);
      }
      const sql = await readFile(path.join(dir, file), 'utf8');
      const checksum = createHash('sha256').update(sql).digest('hex');
      const previous = done.get(version);
      if (previous !== undefined) {
        if (previous !== checksum) {
          throw new Error(`Migration ${file} was edited after it was applied`);
        }
        continue;
      }
      await client.query('begin');
      try {
        await client.query(sql);
        await client.query('insert into schema_migrations (version, checksum) values ($1, $2)', [version, checksum]);
        await client.query('commit');
      } catch (error) {
        await client.query('rollback').catch(() => undefined);
        throw error;
      }
      applied.push(file);
    }
  } finally {
    await client.query('select pg_advisory_unlock($1)', [LOCK_KEY]).catch(() => undefined);
  }
  return applied;
}
