/**
 * Repository singletons bound to the single open connection per database.
 * Screens use these; they never write SQL themselves (Frontend Tech Doc §4).
 */
import { contentDb, learnerDb, libraryDbOrNull } from '@/data/db/connection';
import { createBooksRepo, type BooksRepo } from '@/data/repositories/booksRepo';
import { createFamilyRepo, type FamilyRepo } from '@/data/repositories/familyRepo';
import { createFlagsRepo, type FlagsRepo } from '@/data/repositories/flagsRepo';
import { createLibraryRepo, type LibraryRepo } from '@/data/repositories/libraryRepo';
import { createLibraryWordsRepo, type LibraryWordsRepo } from '@/data/repositories/libraryWordsRepo';
import { createJournalRepo, type JournalRepo } from '@/data/repositories/journalRepo';
import { createReviewRepo, type ReviewRepo } from '@/data/repositories/reviewRepo';
import { createRewardsRepo, type RewardsRepo } from '@/data/repositories/rewardsRepo';
import { createPracticeRepo, type PracticeRepo } from '@/data/repositories/practiceRepo';
import { createPacksRepo, type PacksRepo } from '@/data/repositories/packsRepo';
import { createProfilesRepo, type ProfilesRepo } from '@/data/repositories/profilesRepo';
import { createSavedScansRepo, type SavedScansRepo } from '@/data/repositories/savedScansRepo';
import { createTutorsRepo, type TutorsRepo } from '@/data/repositories/tutorsRepo';
import { newId } from '@/lib/id';
import { createTeacherRepo, type TeacherRepo } from '@/data/repositories/teacherRepo';
import { createWordsRepo, type WordsRepo } from '@/data/repositories/wordsRepo';

let cache:
  | {
      profiles: ProfilesRepo;
      journal: JournalRepo;
      flags: FlagsRepo;
      words: WordsRepo;
      books: BooksRepo;
      savedScans: SavedScansRepo;
      review: ReviewRepo;
      rewards: RewardsRepo;
      family: FamilyRepo;
      packs: PacksRepo;
      teacher: TeacherRepo;
      tutors: TutorsRepo;
      practice: PracticeRepo;
      library: LibraryRepo | null;
      libraryWords: LibraryWordsRepo;
    }
  | undefined;

/** Call after openDatabases(). Throws if the databases are not open yet. */
export function repos() {
  const libraryDb = libraryDbOrNull();
  cache ??= {
    profiles: createProfilesRepo(learnerDb()),
    journal: createJournalRepo(learnerDb()),
    flags: createFlagsRepo(learnerDb()),
    books: createBooksRepo(learnerDb()),
    savedScans: createSavedScansRepo(learnerDb()),
    review: createReviewRepo(learnerDb()),
    rewards: createRewardsRepo(learnerDb()),
    family: createFamilyRepo(learnerDb()),
    packs: createPacksRepo(learnerDb()),
    teacher: createTeacherRepo(learnerDb()),
    tutors: createTutorsRepo(learnerDb(), newId, Date.now),
    practice: createPracticeRepo(learnerDb()),
    library: libraryDb ? createLibraryRepo(libraryDb) : null,
    libraryWords: createLibraryWordsRepo(learnerDb()),
    words: createWordsRepo(contentDb()),
  };
  return cache;
}

/** Drops cached repositories, e.g. after a learner.db fresh start re-opens the connection. */
export function resetRepos(): void {
  cache = undefined;
}
