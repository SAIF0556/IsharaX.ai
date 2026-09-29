// pack.db format v1: one SQLite file per pack, opened read-only (or ATTACHed) by the app.
// All media paths are relative to the pack root and are content-addressed: m/<sha256>.<ext>.
//
// Compatibility rule: adding tables or nullable columns is a minor change (same format number);
// anything else bumps PACK_DB_FORMAT and the manifest's "format", and needs a min_app bump.

export const PACK_DB_FORMAT = 1;

/** SQLite application_id for IsharaAR packs: ASCII "ISHR". */
export const PACK_DB_APPLICATION_ID = 0x49534852;

export const PACK_DB_SCHEMA: readonly string[] = [
  `CREATE TABLE pack_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  ) WITHOUT ROWID`,
  `CREATE TABLE licences (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    spdx TEXT,
    attribution TEXT NOT NULL,
    source_url TEXT
  ) WITHOUT ROWID`,
  // Only signers who consented to on-screen credit appear here (BE-2.3).
  `CREATE TABLE signers (
    id TEXT PRIMARY KEY,
    display_name TEXT NOT NULL
  ) WITHOUT ROWID`,
  `CREATE TABLE media (
    path TEXT PRIMARY KEY,
    sha256 TEXT NOT NULL,
    bytes INTEGER NOT NULL,
    mime TEXT NOT NULL,
    licence_id TEXT NOT NULL REFERENCES licences (id),
    signer_id TEXT REFERENCES signers (id)
  ) WITHOUT ROWID`,
  `CREATE TABLE categories (
    id TEXT PRIMARY KEY,
    label_en TEXT NOT NULL,
    label_hi TEXT NOT NULL,
    picture TEXT REFERENCES media (path),
    sort_order INTEGER NOT NULL
  ) WITHOUT ROWID`,
  `CREATE TABLE words (
    id TEXT PRIMARY KEY,
    lemma_en TEXT,
    lemma_hi TEXT,
    category TEXT NOT NULL REFERENCES categories (id),
    region_tag TEXT NOT NULL,
    version INTEGER NOT NULL,
    sign_video TEXT NOT NULL REFERENCES media (path),
    sign_webp TEXT REFERENCES media (path),
    thumb TEXT REFERENCES media (path),
    picture TEXT REFERENCES media (path),
    approved_at TEXT NOT NULL
  ) WITHOUT ROWID`,
  // Fingerspelling letter/digit clips; the app composes fingerspelling for any word from these.
  `CREATE TABLE fs_clips (
    glyph TEXT PRIMARY KEY,
    word_id TEXT NOT NULL,
    version INTEGER NOT NULL,
    video TEXT NOT NULL REFERENCES media (path),
    webp TEXT REFERENCES media (path)
  ) WITHOUT ROWID`,
  // Approving Board members for every shipped item (words and fs_clips). Pseudonymous ids.
  `CREATE TABLE word_reviewers (
    word_id TEXT NOT NULL,
    reviewer_id TEXT NOT NULL,
    PRIMARY KEY (word_id, reviewer_id)
  ) WITHOUT ROWID`,
  // surface_form is normalised with normaliseToken(). On several matches, lowest rank wins.
  `CREATE TABLE lemma_map (
    lang TEXT NOT NULL CHECK (lang IN ('en', 'hi')),
    surface_form TEXT NOT NULL,
    word_id TEXT NOT NULL REFERENCES words (id),
    rank INTEGER NOT NULL,
    PRIMARY KEY (lang, surface_form, word_id)
  ) WITHOUT ROWID`,
  `CREATE TABLE variants (
    word_id TEXT NOT NULL REFERENCES words (id),
    variant_word_id TEXT NOT NULL REFERENCES words (id),
    region TEXT NOT NULL,
    PRIMARY KEY (word_id, variant_word_id)
  ) WITHOUT ROWID`,
  `CREATE INDEX words_category_idx ON words (category, id)`,
];
