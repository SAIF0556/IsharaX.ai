/**
 * Repository singletons bound to the single open connection per database.
 * Screens use these; they never write SQL themselves (Frontend Tech Doc §4).
 */
import { contentDb, learnerDb } from '@/data/db/connection';
import { createBooksRepo, type BooksRepo } from '@/data/repositories/booksRepo';
import { createFamilyRepo, type FamilyRepo } from '@/data/repositories/familyRepo';
import { createFlagsRepo, type FlagsRepo } from '@/data/repositories/flagsRepo';
import { createJournalRepo, type JournalRepo } from '@/data/repositories/journalRepo';
import { createReviewRepo, type ReviewRepo } from '@/data/repositories/reviewRepo';
import { createRewardsRepo, type RewardsRepo } from '@/data/repositories/rewardsRepo';
import { createPacksRepo, type PacksRepo } from '@/data/repositories/packsRepo';
import { createProfilesRepo, type ProfilesRepo } from '@/data/repositories/profilesRepo';
import { createTeacherRepo, type TeacherRepo } from '@/data/repositories/teacherRepo';
import { createWordsRepo, type WordsRepo } from '@/data/repositories/wordsRepo';

let cache:
  | {
      profiles: ProfilesRepo;
      journal: JournalRepo;
      flags: FlagsRepo;
      words: WordsRepo;
      books: BooksRepo;
      review: ReviewRepo;
      rewards: RewardsRepo;
      family: FamilyRepo;
      packs: PacksRepo;
      teacher: TeacherRepo;
    }
  | undefined;

/** Call after openDatabases(). Throws if the databases are not open yet. */
export function repos() {
  cache ??= {
    profiles: createProfilesRepo(learnerDb()),
    journal: createJournalRepo(learnerDb()),
    flags: createFlagsRepo(learnerDb()),
    books: createBooksRepo(learnerDb()),
    review: createReviewRepo(learnerDb()),
    rewards: createRewardsRepo(learnerDb()),
    family: createFamilyRepo(learnerDb()),
    packs: createPacksRepo(learnerDb()),
    teacher: createTeacherRepo(learnerDb()),
    words: createWordsRepo(contentDb()),
  };
  return cache;
}

/** Drops cached repositories, e.g. after a learner.db fresh start re-opens the connection. */
export function resetRepos(): void {
  cache = undefined;
}
