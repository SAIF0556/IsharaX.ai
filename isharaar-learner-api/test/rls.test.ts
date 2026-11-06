import { describe, expect, it } from 'vitest';
import { createHarness } from './support/harness.ts';

const h = await createHarness();

describe('the hosted Data API stays shut', () => {
  it('has row-level security on every table in public, so a new migration cannot forget it', async () => {
    const { rows } = await h.pool.query("select tablename, rowsecurity from pg_tables where schemaname = 'public' order by 1");
    expect(rows.length).toBeGreaterThan(5);
    expect(rows.filter(r => !r.rowsecurity).map(r => r.tablename)).toEqual([]);
  });

  it('still lets the service itself (the table owner) read and write', async () => {
    const s = await h.signIn('rls-1');
    expect(s.userId).toBeTruthy();
    const { rows } = await h.pool.query('select count(*)::int as n from users');
    expect(rows[0].n).toBeGreaterThan(0);
  });
});

describe('the Supabase API roles get nothing', () => {
  it('cannot read, write or run anything after the migration, even if Supabase had granted it', async () => {
    const roles = (await h.pool.query("select rolname from pg_roles where rolname in ('anon', 'authenticated')")).rows.map(r => r.rolname as string);
    if (roles.length === 0) {
      return; // plain Postgres: the roles do not exist and the migration skips this part
    }
    const { readFile } = await import('node:fs/promises');
    const sql = await readFile(new URL('../db/migrations/0004_lock_down_data_api.sql', import.meta.url), 'utf8');
    // Put back what Supabase grants by default, to show the migration is what removes it.
    for (const role of roles) {
      await h.pool.query(`grant usage on schema public to ${role}; grant all on all tables in schema public to ${role}; grant all on all sequences in schema public to ${role}; grant execute on all functions in schema public to ${role}`);
    }
    await h.pool.query(sql);
    for (const role of roles) {
      const { rows } = await h.pool.query(
        // CASE guards the order: Postgres may otherwise test a privilege on an object of the wrong kind.
        `select (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
                   where n.nspname = 'public' and c.relkind in ('r', 'p')
                     and case when c.relkind in ('r', 'p') then
                       has_table_privilege($1, c.oid, 'select') or has_table_privilege($1, c.oid, 'insert')
                       or has_table_privilege($1, c.oid, 'update') or has_table_privilege($1, c.oid, 'delete') end) as tables_open,
                (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
                   where n.nspname = 'public' and c.relkind = 'S'
                     and case when c.relkind = 'S' then has_sequence_privilege($1, c.oid, 'usage') end) as sequences_open,
                has_function_privilege($1, 'public.audit_log_immutable()', 'execute') as can_run_function`,
        [role],
      );
      expect(rows[0]).toEqual({ tables_open: 0, sequences_open: 0, can_run_function: false });
    }
  });

  it('keeps the audit log append-only after the lock-down', async () => {
    const s = await h.signIn('rls-2');
    await expect(h.pool.query('delete from audit_log where actor_user_id = $1', [s.userId])).rejects.toThrow(/append-only/);
  });
});
