import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v8: library signs join the learner's own words.
 *
 * - library_words: a sign the learner opened in the Signs Library, kept like a My Words entry.
 *   It keys on the Drive file id (stable across library rebuilds) and keeps the title as a
 *   snapshot, so My Words still shows it if the library index changes.
 * - library_reviews: answers to the "do you remember this sign?" review card. It sits beside
 *   quiz_history (whose mode list is a CHECK constraint, and released migrations never drop or
 *   rebuild a table), and the 180-day retention job summarises it the same way.
 */
export const m008LibraryWords: Migration = {
  version: 8,
  name: 'library_words',
  up: `
CREATE TABLE library_words(
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  drive_id TEXT NOT NULL,
  title TEXT NOT NULL,
  gloss TEXT NOT NULL DEFAULT '',
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  is_difficult INTEGER NOT NULL DEFAULT 0,
  times_viewed INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY(profile_id, drive_id)
);
CREATE INDEX idx_library_words_seen ON library_words(profile_id, first_seen DESC);

CREATE TABLE library_reviews(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  correct INTEGER NOT NULL,
  hinted INTEGER NOT NULL DEFAULT 0,
  response_ms INTEGER NOT NULL,
  ts INTEGER NOT NULL
);
CREATE INDEX idx_library_reviews_ts ON library_reviews(profile_id, ts);
`,
};
