-- Hosted Postgres from Supabase exposes every table in the `public` schema through its REST "Data API", using a
-- public key (`anon`) that ships in every client. This service never uses that API: it connects directly as the
-- database owner, which is not subject to row-level security. So switch the Data API off for good:
--   1. row-level security on every table, with no policy (nothing is readable or writable through the API);
--   2. no privileges for the API roles on tables, sequences or functions, now or for anything created later
--      (functions are executable by PUBLIC by default, so that is revoked too; a trigger function only needs
--      EXECUTE when the trigger is created, so the audit-log trigger keeps working).
-- On a plain Postgres (tests, local) the API roles do not exist and only step 1 applies.
-- A test (`test/rls.test.ts`) fails if any later migration adds a table without enabling row-level security.

do $$
declare
  t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;

  revoke all on all functions in schema public from public;
  alter default privileges revoke execute on functions from public;

  for t in select rolname from pg_roles where rolname in ('anon', 'authenticated') loop
    execute format('revoke all on all tables in schema public from %I', t.rolname);
    execute format('revoke all on all sequences in schema public from %I', t.rolname);
    execute format('revoke all on all functions in schema public from %I', t.rolname);
    execute format('revoke usage on schema public from %I', t.rolname);
    execute format('alter default privileges in schema public revoke all on tables from %I', t.rolname);
    execute format('alter default privileges in schema public revoke all on sequences from %I', t.rolname);
    execute format('alter default privileges in schema public revoke all on functions from %I', t.rolname);
  end loop;
end $$;
