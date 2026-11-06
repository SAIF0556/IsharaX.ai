-- Learner plane: accounts, roles, parent / student / teacher profiles, consent ledger, audit log.
-- India only (ADR-0001). No content-plane data lives here.

create table users (
  id                    uuid primary key default gen_random_uuid(),
  google_sub            text not null unique,
  email                 text not null,
  email_verified        boolean not null default false,
  pin_hash              text,
  pin_failed_attempts   integer not null default 0,
  pin_locked_until      timestamptz,
  status                text not null default 'active' check (status in ('active', 'deletion_pending')),
  deletion_requested_at timestamptz,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- 'student' is deliberately not a role: a student is a profile owned by a guardian, not an account.
-- 'admin' can only be inserted by an operator with database access; no API endpoint grants it.
create table user_roles (
  user_id    uuid not null references users(id) on delete cascade,
  role       text not null check (role in ('parent', 'teacher', 'admin')),
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table refresh_tokens (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references users(id) on delete cascade,
  family_id   uuid not null,
  token_hash  text not null unique,
  device_id   text not null,
  expires_at  timestamptz not null,
  revoked_at  timestamptz,
  created_at  timestamptz not null default now()
);
create index refresh_tokens_user_idx on refresh_tokens (user_id);
create index refresh_tokens_family_idx on refresh_tokens (family_id);

create table parent_profiles (
  user_id      uuid primary key references users(id) on delete cascade,
  full_name    text not null,
  relationship text not null check (relationship in ('mother', 'father', 'guardian', 'other')),
  phone        text,
  city         text,
  state        text,
  language     text not null default 'en' check (language in ('en', 'hi')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table students (
  id                  uuid primary key default gen_random_uuid(),
  nickname            text not null,
  real_name           text,
  age_band            text not null check (age_band in ('under_10', '10_12', '13_15', '16_17', '18_plus')),
  study_class         smallint not null check (study_class between 1 and 12),
  medium              text not null check (medium in ('en', 'hi')),
  avatar_id           text not null,
  hearing_profile     text check (hearing_profile in ('deaf', 'hard_of_hearing', 'hearing', 'other')),
  board               text,
  school_name         text,
  deleted_at          timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create table student_guardians (
  student_id uuid not null references students(id) on delete cascade,
  user_id    uuid not null references users(id) on delete cascade,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (student_id, user_id)
);
create unique index student_one_primary_idx on student_guardians (student_id) where is_primary;
create index student_guardians_user_idx on student_guardians (user_id);

create table teacher_profiles (
  user_id          uuid primary key references users(id) on delete cascade,
  full_name        text not null,
  bio              text not null default '',
  phone            text,
  city             text,
  subjects         text[] not null default '{}',
  classes          smallint[] not null default '{}',
  teaching_mode    text check (teaching_mode in ('online', 'in_person', 'both')),
  fee_text         text not null default '',
  years_experience smallint check (years_experience between 0 and 60),
  taking_students  boolean not null default true,
  status           text not null default 'draft' check (status in ('draft', 'pending', 'verified', 'suspended')),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Append-only: a withdrawal is a new row with accepted = false. The current state is the latest row.
create table consents (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references users(id) on delete cascade,
  student_id uuid references students(id) on delete cascade,
  type       text not null check (type in ('terms', 'child_data', 'analytics', 'teacher_share')),
  version    text not null,
  accepted   boolean not null,
  ip         text,
  created_at timestamptz not null default clock_timestamp()
);
create index consents_lookup_idx on consents (user_id, type, student_id, created_at desc);

create table audit_log (
  id            bigserial primary key,
  actor_user_id uuid,
  action        text not null,
  target_type   text,
  target_id     text,
  meta          jsonb not null default '{}',
  ip            text,
  created_at    timestamptz not null default now()
);

create function audit_log_immutable() returns trigger language plpgsql as $$
begin
  raise exception 'audit_log is append-only';
end $$;
create trigger audit_log_no_update before update or delete on audit_log
  for each row execute function audit_log_immutable();
create trigger audit_log_no_truncate before truncate on audit_log
  for each statement execute function audit_log_immutable();
