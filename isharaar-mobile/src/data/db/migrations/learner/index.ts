import type { Migration } from '@/data/db/migrate';
import { m001Init } from './001_init';
import { m002Books } from './002_books';
import { m003BookPageRatio } from './003_book_page_ratio';
import { m004RememberPlay } from './004_remember_play';
import { m005PacksTeacher } from './005_packs_teacher';
import { m006Practice } from './006_practice';
import { m007BookScript } from './007_book_script';
import { m008LibraryWords } from './008_library_words';
import { m009Tutors } from './009_tutors';
import { m010BookFolder } from './010_book_folder';
import { m011SavedScans } from './011_saved_scans';

/**
 * Append only. Every released migration is permanent; CI tests the upgrade path from
 * every previous version (see __tests__/data/migrations.test.ts).
 */
export const learnerMigrations: readonly Migration[] = [
  m001Init,
  m002Books,
  m003BookPageRatio,
  m004RememberPlay,
  m005PacksTeacher,
  m006Practice,
  m007BookScript,
  m008LibraryWords,
  m009Tutors,
  m010BookFolder,
  m011SavedScans,
];

export const LEARNER_SCHEMA_VERSION = learnerMigrations.length;
