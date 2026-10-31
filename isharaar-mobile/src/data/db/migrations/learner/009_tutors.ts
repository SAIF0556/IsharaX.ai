import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v9: sign-language tutors (foundation; no server yet).
 *
 * - tutor_profiles: a teacher's public profile. `owner_profile_id` is the adult profile that manages it
 *   (NULL for the sample teachers used to demo the directory). A profile appears to parents only when
 *   `status` is 'verified'; any change to a verified profile sends it back to 'pending'.
 * - tutor_requests: a parent's request to contact a teacher, about one learner. The teacher's contact
 *   details are shown to the parent only after the teacher accepts.
 * Availability, subjects and classes are small JSON lists. Fees are whole rupees per month.
 */
export const m009Tutors: Migration = {
  version: 9,
  name: 'tutors',
  up: `
CREATE TABLE tutor_profiles(
  id TEXT PRIMARY KEY,
  owner_profile_id TEXT REFERENCES profiles(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  subjects_json TEXT NOT NULL DEFAULT '[]',
  classes_json TEXT NOT NULL DEFAULT '[]',
  mode TEXT NOT NULL DEFAULT 'online' CHECK(mode IN ('online','in_person','both')),
  city TEXT NOT NULL DEFAULT '',
  monthly_fee_inr INTEGER NOT NULL DEFAULT 0 CHECK(monthly_fee_inr >= 0 AND monthly_fee_inr <= 50000),
  experience_years INTEGER NOT NULL DEFAULT 0 CHECK(experience_years >= 0 AND experience_years <= 60),
  availability_json TEXT NOT NULL DEFAULT '[]',
  accepting INTEGER NOT NULL DEFAULT 1,
  contact_method TEXT NOT NULL DEFAULT 'none' CHECK(contact_method IN ('none','phone','whatsapp')),
  contact_value TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','pending','verified','suspended')),
  is_demo INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
CREATE INDEX idx_tutor_profiles_status ON tutor_profiles(status, accepting);
CREATE UNIQUE INDEX idx_tutor_profiles_owner ON tutor_profiles(owner_profile_id) WHERE owner_profile_id IS NOT NULL;

CREATE TABLE tutor_requests(
  id TEXT PRIMARY KEY,
  tutor_id TEXT NOT NULL REFERENCES tutor_profiles(id) ON DELETE CASCADE,
  from_profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  child_class INTEGER NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','accepted','declined','withdrawn')),
  created_at INTEGER NOT NULL,
  responded_at INTEGER
);
CREATE INDEX idx_tutor_requests_tutor ON tutor_requests(tutor_id, status);
CREATE INDEX idx_tutor_requests_from ON tutor_requests(from_profile_id, created_at DESC);
`,
};
