import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v5: Phase 3 "Chapter Packs & Story Signs" (PRD Phase 3 local data design;
 * Frontend Tech Doc FE-3.1, FE-3.2, FE-3.6, FE-3.7).
 *
 * - packs: the registry of installed chapter packs. The pack files themselves live under the
 *   app's private /packs directory; this table is what the pack manager evicts from
 *   (least recently used first, never a `protected` pack).
 * - chapter_words / stories: read from the installed pack.db at install time so the chapter
 *   screen needs no attached database.
 * - assignments: word lists received by QR. They hold word IDs only, never names.
 * - teacher_profile: a hashed PIN and a class label. The label is chosen by the teacher from
 *   a fixed list in the UI ("Class 6A" style), not free text about children.
 * - school_default_region: the regional sign shown first (FE-3.7), set in Teacher Mode.
 */
export const m005PacksTeacher: Migration = {
  version: 5,
  name: 'packs_teacher',
  up: `
CREATE TABLE packs(
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('starter','chapter')),
  subject TEXT,
  chapter INTEGER,
  version INTEGER NOT NULL,
  size_bytes INTEGER NOT NULL,
  manifest_sha256 TEXT NOT NULL,
  installed_at INTEGER NOT NULL,
  last_used_at INTEGER NOT NULL,
  protected INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_packs_lru ON packs(last_used_at);

CREATE TABLE chapter_words(
  pack_id TEXT NOT NULL REFERENCES packs(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  ord INTEGER NOT NULL,
  PRIMARY KEY(pack_id, word_id)
);
CREATE INDEX idx_chapter_words_order ON chapter_words(pack_id, ord);

CREATE TABLE stories(
  pack_id TEXT PRIMARY KEY REFERENCES packs(id) ON DELETE CASCADE,
  video TEXT NOT NULL,
  duration_ms INTEGER NOT NULL,
  signer_id TEXT
);

CREATE TABLE assignments(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  pack_id TEXT NOT NULL,
  source TEXT NOT NULL CHECK(source IN ('qr')),
  word_ids_json TEXT NOT NULL,
  received_at INTEGER NOT NULL,
  UNIQUE(profile_id, pack_id, word_ids_json)
);
CREATE INDEX idx_assignments_profile ON assignments(profile_id, received_at DESC);

CREATE TABLE teacher_profile(
  profile_id TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  pin_hash TEXT NOT NULL,
  pin_salt TEXT NOT NULL,
  pin_iterations INTEGER NOT NULL,
  pin_failures INTEGER NOT NULL DEFAULT 0,
  pin_locked_until INTEGER NOT NULL DEFAULT 0,
  class_label TEXT NOT NULL,
  school_default_region TEXT NOT NULL DEFAULT 'standard'
);
`,
};
