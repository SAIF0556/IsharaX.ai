import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v3: remember each book's page shape (height / width).
 *
 * The reader lays pages out before their images have loaded. With the real ratio known up
 * front, a page does not change height when it loads, so the list does not re-measure while the
 * learner scrolls. 1.414 (A4) is the default until the first pages have been rendered.
 */
export const m003BookPageRatio: Migration = {
  version: 3,
  name: 'book_page_ratio',
  up: `ALTER TABLE books ADD COLUMN page_ratio REAL NOT NULL DEFAULT 1.414 CHECK(page_ratio > 0.2 AND page_ratio < 5);`,
};
