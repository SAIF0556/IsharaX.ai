-- 0001 Foundation for the content plane database (Supabase project "isharaar-content-<env>").
--
-- This database holds content only: signs, pictures, licences, signers, reviewer decisions and
-- pack build records. It must never hold learner data (BE-1.1). Anything about a learner belongs
-- in the learner-plane project, which has separate credentials and no network path to this one.
--
-- Roles: anon / authenticated / service_role are provided by Supabase (db/test-support has a shim
-- for plain Postgres). content_pipeline is ours: ingest/transcode workers and the pack builder
-- connect as a LOGIN user that is granted this role (created by infra, not here).

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'content_pipeline') then
    create role content_pipeline nologin;
  end if;
end $$;

-- Helpers used by RLS policies and triggers. Not exposed through the Data API (only `public` is).
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, content_pipeline;

-- pg-boss job queue schema, owned by the pipeline role so workers don't need CREATE on the database.
create schema if not exists pgboss authorization content_pipeline;

-- Portal staff (content editors and admins). Reviewers are a separate table: being staff never
-- grants review rights, and reviewing never grants edit rights.
create table public.staff (
  auth_user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('content_editor', 'content_admin')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.staff enable row level security;
