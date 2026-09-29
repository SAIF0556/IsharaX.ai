import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v1 (Frontend Tech Doc FE-1.6), SQLCipher-encrypted.
 *
 * Additions to the doc schema, all needed by FE-1.5:
 * - pin_iterations: lets us raise the KDF cost later without invalidating old PINs.
 * - pin_failures / pin_locked_until: back-off survives an app restart, so a child cannot
 *   reset it by killing the app.
 * - consent_notice: which version of the consent notice was agreed to.
 * - last_used_at: orders the profile picker.
 *
 * There is deliberately no name, phone, photo or free-text column anywhere.
 */
export const m001Init: Migration = {
  version: 1,
  name: 'init',
  up: `
CREATE TABLE profiles(
  id TEXT PRIMARY KEY,
  avatar TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  last_used_at INTEGER NOT NULL,
  grade INTEGER,
  age_band TEXT NOT NULL CHECK(age_band IN ('u18','18plus')),
  consent_by TEXT NOT NULL CHECK(consent_by IN ('parent','self')),
  consent_at INTEGER NOT NULL,
  consent_notice TEXT NOT NULL,
  pin_hash TEXT,
  pin_salt TEXT,
  pin_iterations INTEGER,
  pin_failures INTEGER NOT NULL DEFAULT 0,
  pin_locked_until INTEGER NOT NULL DEFAULT 0,
  telemetry_opt_in INTEGER NOT NULL DEFAULT 0,
  CHECK((age_band = 'u18' AND consent_by = 'parent') OR (age_band = '18plus' AND consent_by = 'self')),
  CHECK(age_band = '18plus' OR pin_hash IS NOT NULL)
);

CREATE TABLE journal(
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  source TEXT NOT NULL CHECK(source IN ('scan','browse','assignment')),
  is_difficult INTEGER NOT NULL DEFAULT 0,
  times_viewed INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY(profile_id, word_id)
);
CREATE INDEX idx_journal_profile ON journal(profile_id, first_seen DESC);

CREATE TABLE flags(
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  surface_form TEXT NOT NULL,
  lang TEXT NOT NULL CHECK(lang IN ('en','hi')),
  created_at INTEGER NOT NULL
);
CREATE INDEX idx_flags_profile ON flags(profile_id, created_at DESC);
`,
};
