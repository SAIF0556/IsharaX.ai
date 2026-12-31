import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v11: scans the learner saves from the scanner ("My scans" in Books).
 *
 * - kind 'camera': a held camera picture. Only the recognised words and their boxes are kept
 *   (`words_json`, in the preview's dp); the picture itself is never stored. `image_path` is NULL.
 * - kind 'photo': a gallery photo the learner already owns. A private copy is kept at `image_path`,
 *   relative to the app's private files directory (`scans/<uuid>.jpg`), with its words in the
 *   photo's pixels, so reopening it never needs OCR again.
 * - `title` is free text the learner can change. Like `books.file_name` it stays on the device in
 *   this encrypted database and is never sent anywhere.
 * - Deleting a profile deletes its scans (profilesRepo.deleteProfileData), and the caller deletes
 *   the photo files it returns.
 */
export const m011SavedScans: Migration = {
  version: 11,
  name: 'saved_scans',
  up: `
CREATE TABLE saved_scans(
  id TEXT PRIMARY KEY,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK(kind IN ('photo','camera')),
  image_path TEXT,
  width REAL NOT NULL CHECK(width > 0),
  height REAL NOT NULL CHECK(height > 0),
  script TEXT NOT NULL CHECK(script IN ('latin','devanagari')),
  words_json TEXT NOT NULL,
  title TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  last_opened_at INTEGER NOT NULL,
  CHECK((kind = 'photo') = (image_path IS NOT NULL))
);
CREATE INDEX idx_saved_scans_profile ON saved_scans(profile_id, last_opened_at DESC);
`,
};
