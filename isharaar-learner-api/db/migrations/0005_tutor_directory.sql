-- Tutor directory: the server side of the mobile app's local tutor_profiles / tutor_requests (see
-- isharaar-mobile/docs/tutors-and-roles.md). Mirrors that model: review status, fees 0-50000, bio 500, message 300.
-- The profile has its own public id so the owner's user id is never exposed in the directory.

create table tutor_profiles (
  id                uuid primary key default gen_random_uuid(),
  owner_user_id     uuid not null unique references users(id) on delete cascade,
  display_name      text not null check (char_length(display_name) between 2 and 40),
  bio               text not null default '' check (char_length(bio) <= 500),
  subjects          text[] not null default '{}' check (cardinality(subjects) between 1 and 8),
  classes           smallint[] not null default '{}' check (cardinality(classes) between 1 and 8),
  mode              text not null check (mode in ('online', 'in_person', 'both')),
  city              text not null default '' check (char_length(city) <= 40),
  monthly_fee_inr   integer not null check (monthly_fee_inr between 0 and 50000),
  experience_years  smallint not null check (experience_years between 0 and 60),
  availability      jsonb not null default '[]',
  accepting         boolean not null default true,
  contact_method    text not null default 'none' check (contact_method in ('none', 'phone', 'whatsapp')),
  contact_value     text not null default '',
  adult_confirmed_at timestamptz not null default now(),
  status            text not null default 'draft' check (status in ('draft', 'pending', 'verified', 'suspended')),
  reviewed_by       uuid references users(id) on delete set null,
  reviewed_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index tutor_profiles_status_idx on tutor_profiles (status);

create table tutor_requests (
  id              uuid primary key default gen_random_uuid(),
  tutor_id        uuid not null references tutor_profiles(id) on delete cascade,
  student_id      uuid not null references students(id) on delete cascade,
  requested_by    uuid not null references users(id) on delete cascade,
  child_class     smallint not null check (child_class between 1 and 12),
  message         text not null default '' check (char_length(message) <= 300),
  status          text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'withdrawn')),
  created_at      timestamptz not null default now(),
  responded_at    timestamptz
);
-- No duplicate open request from one learner to one teacher.
create unique index tutor_requests_one_open_idx on tutor_requests (student_id, tutor_id) where status in ('pending', 'accepted');
create index tutor_requests_tutor_idx on tutor_requests (tutor_id, status);
create index tutor_requests_student_idx on tutor_requests (student_id);

-- Row-level security with no policy, like every other table (0004 only covered tables that existed then).
alter table tutor_profiles enable row level security;
alter table tutor_requests enable row level security;
