import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v7: which script a book is printed in, so Hindi textbooks use the Devanagari
 * recogniser. `lang` keeps its meaning ('en' = readable English; 'other' = not supported yet),
 * and a Hindi book is `lang = 'other'` with `script = 'devanagari'`; the repository maps that
 * pair to the app-level language 'hi'. Existing books stay Latin.
 */
export const m007BookScript: Migration = {
  version: 7,
  name: 'book_script',
  up: `ALTER TABLE books ADD COLUMN script TEXT NOT NULL DEFAULT 'latin' CHECK(script IN ('latin','devanagari'));`,
};
