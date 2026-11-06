-- Richer profile data for understanding the user base and reaching adults who opted in.
-- Additive only. Child health-related fields are gated by a per-student 'sensitive_data' consent (see routes/students.ts).

alter table parent_profiles
  add column alt_phone                  text,
  add column whatsapp_opt_in            boolean not null default false,
  add column pincode                    text,
  add column preferred_contact          text check (preferred_contact in ('email', 'phone', 'whatsapp')),
  add column preferred_contact_time     text check (preferred_contact_time in ('morning', 'afternoon', 'evening', 'any')),
  add column age_range                  text check (age_range in ('under_25', '25_34', '35_44', '45_54', '55_plus')),
  add column occupation                 text,
  add column family_signing_experience  text check (family_signing_experience in ('none', 'basic', 'fluent')),
  add column acquisition_source         text check (acquisition_source in ('friend', 'school', 'social_media', 'search', 'ngo', 'event', 'other')),
  add column referral_code              text,
  add column goal                       text;

alter table students
  add column gender               text check (gender in ('girl', 'boy', 'other', 'prefer_not')),
  add column birth_year           smallint check (birth_year between 2000 and 2100),
  add column school_type          text check (school_type in ('government', 'private', 'special_school', 'home', 'other')),
  add column isl_level            text check (isl_level in ('none', 'beginner', 'intermediate', 'fluent')),
  add column interests            text[] not null default '{}',
  add column learning_goal        text,
  add column device_access        text check (device_access in ('own', 'shared', 'none')),
  -- Sensitive (health-related): only stored while a 'sensitive_data' consent for this student is in force.
  add column hearing_aid          text check (hearing_aid in ('none', 'hearing_aid', 'cochlear', 'other')),
  add column communication_modes  text[];

alter table teacher_profiles
  add column gender             text check (gender in ('woman', 'man', 'other', 'prefer_not')),
  add column languages          text[] not null default '{}',
  add column qualification      text,
  add column isl_certification  text,
  add column affiliation        text,
  add column whatsapp_opt_in    boolean not null default false,
  add column acquisition_source text check (acquisition_source in ('friend', 'school', 'social_media', 'search', 'ngo', 'event', 'other'));

alter table consents drop constraint consents_type_check;
alter table consents add constraint consents_type_check check (type in
  ('terms', 'child_data', 'analytics', 'teacher_share', 'marketing_contact', 'research', 'sensitive_data'));

-- Technical facts about the app install (not behaviour): which platform and version, for support and trends.
create table devices (
  user_id     uuid not null references users(id) on delete cascade,
  device_id   text not null,
  platform    text check (platform in ('ios', 'android', 'web')),
  app_version text,
  os_version  text,
  locale      text,
  first_seen  timestamptz not null default now(),
  last_seen   timestamptz not null default now(),
  primary key (user_id, device_id)
);
