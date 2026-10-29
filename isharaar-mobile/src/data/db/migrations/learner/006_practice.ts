import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v6: Phase 4 "Practice Mirror" (PRD Phase 4 local data design).
 *
 * - practice_attempts: the outcome of one Mirror Mode try. Outcomes only, never media or
 *   landmarks. Without AI the outcome is the learner's own judgement ('self_good' or
 *   'self_retry'); AI hints, when they ship, add new values.
 * - practice_clips: an optional clip the learner chose to record. App-private, deletable, and
 *   expired after 30 days by the housekeeping job (`expires_at`).
 */
export const m006Practice: Migration = {
  version: 6,
  name: 'practice',
  up: `
CREATE TABLE practice_attempts(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  hint_result TEXT NOT NULL CHECK(hint_result IN ('self_good','self_retry')),
  ts INTEGER NOT NULL
);
CREATE INDEX idx_practice_attempts ON practice_attempts(profile_id, word_id, ts);

CREATE TABLE practice_clips(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  file_path TEXT NOT NULL,
  ts INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX idx_practice_clips_expiry ON practice_clips(expires_at);
`,
};
