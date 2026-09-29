/**
 * Content pack schema contract, v1.
 *
 * The pack builder (Backend Tech Doc BE-2.6 / BE-2.7) produces starter.db and chapter pack
 * DBs with exactly this shape. The app opens them read-only and never writes learner data
 * into them. Media paths are relative to the pack's media root (for example "m/w123_sign.mp4").
 *
 * Changing this is a cross-team contract change: bump CONTENT_SCHEMA_VERSION, and have the
 * app accept both versions for at least one release.
 */
export const CONTENT_SCHEMA_VERSION = 1;

export const CONTENT_SCHEMA_SQL = `
CREATE TABLE meta(key TEXT PRIMARY KEY, value TEXT NOT NULL);

CREATE TABLE categories(
  id TEXT PRIMARY KEY,
  label_en TEXT NOT NULL,
  label_hi TEXT NOT NULL,
  picture TEXT,
  sort INTEGER NOT NULL
);

CREATE TABLE words(
  id TEXT PRIMARY KEY,
  lemma_en TEXT NOT NULL,
  lemma_hi TEXT,
  category_id TEXT REFERENCES categories(id),
  pack_id TEXT NOT NULL,
  sign_video TEXT,
  sign_webp TEXT,
  sign_duration_ms INTEGER,
  picture TEXT,
  region_tag TEXT NOT NULL DEFAULT 'standard',
  version INTEGER NOT NULL
);
CREATE INDEX idx_words_category ON words(category_id, lemma_en);

-- Deaf Content Review Board approvals stamped into the pack (BE-2.4). Every word has >= 3.
CREATE TABLE word_reviews(word_id TEXT NOT NULL, reviewer_id TEXT NOT NULL, PRIMARY KEY(word_id, reviewer_id));

-- PRIMARY KEY order gives the (lang, surface_form) lookup index for free.
CREATE TABLE lemma_map(
  surface_form TEXT NOT NULL,
  lang TEXT NOT NULL CHECK(lang IN ('en','hi')),
  word_id TEXT NOT NULL,
  PRIMARY KEY(lang, surface_form, word_id)
);

-- Fingerspelling is composed at runtime from these clips (FE-1.8), never stored per word.
CREATE TABLE fs_clips(
  symbol TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('letter','digit')),
  video TEXT NOT NULL,
  webp TEXT,
  duration_ms INTEGER NOT NULL
);

CREATE TABLE credits(word_id TEXT, role TEXT NOT NULL, name TEXT NOT NULL, licence TEXT NOT NULL);
`;
