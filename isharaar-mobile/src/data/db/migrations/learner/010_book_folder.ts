import type { Migration } from '@/data/db/migrate';

/**
 * learner.db v10: books can sit in a folder.
 *
 * `folder` is the subject a textbook belongs to ("Maths", "Science"), so My Books can show the books of
 * the learner's class folder by folder. A book the learner added from their own files has no folder (''),
 * and is shown with the other loose books.
 */
export const m010BookFolder: Migration = {
  version: 10,
  name: 'book_folder',
  up: `ALTER TABLE books ADD COLUMN folder TEXT NOT NULL DEFAULT '';`,
};
