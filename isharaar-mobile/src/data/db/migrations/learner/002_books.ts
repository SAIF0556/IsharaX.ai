import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v2: imported textbooks (PDF) for the Books reader.
 *
 * - `books.file_name` is the first free-text column in this schema. It is the picked file's
 *   name, stays on the device in this encrypted database, and is never sent anywhere. It is
 *   stored only so the learner can tell their books apart.
 * - `file_path` is relative to the app's private files directory, so a restored or moved app
 *   directory still resolves it. The PDF itself is never stored in the database.
 * - `book_pages` caches OCR word boxes per rendered page (coordinates in that render's pixels),
 *   so each page is recognised once. Deleting a book deletes its cache with it (ON DELETE CASCADE).
 * - Word taps in a book are recorded in `journal` with source 'scan' (printed textbook words).
 *   A new 'book' source would need a journal rebuild, which the DROP TABLE rule forbids.
 */
export const m002Books: Migration = {
  version: 2,
  name: 'books',
  up: `
CREATE TABLE books(
  id TEXT PRIMARY KEY,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  page_count INTEGER NOT NULL CHECK(page_count > 0),
  size_bytes INTEGER NOT NULL,
  lang TEXT NOT NULL CHECK(lang IN ('en','other')),
  added_at INTEGER NOT NULL,
  last_page INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_books_profile ON books(profile_id, added_at DESC);

CREATE TABLE book_pages(
  book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  page INTEGER NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  words_json TEXT NOT NULL,
  PRIMARY KEY(book_id, page)
);
`,
};
