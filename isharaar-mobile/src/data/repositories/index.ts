/**
 * Repository singletons bound to the single open connection per database.
 * Screens use these; they never write SQL themselves (Frontend Tech Doc §4).
 */
import { contentDb, learnerDb } from '@/data/db/connection';
import { createFlagsRepo, type FlagsRepo } from '@/data/repositories/flagsRepo';
import { createJournalRepo, type JournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo, type ProfilesRepo } from '@/data/repositories/profilesRepo';
import { createWordsRepo, type WordsRepo } from '@/data/repositories/wordsRepo';

let cache: { profiles: ProfilesRepo; journal: JournalRepo; flags: FlagsRepo; words: WordsRepo } | undefined;

/** Call after openDatabases(). Throws if the databases are not open yet. */
export function repos() {
  cache ??= {
    profiles: createProfilesRepo(learnerDb()),
    journal: createJournalRepo(learnerDb()),
    flags: createFlagsRepo(learnerDb()),
    words: createWordsRepo(contentDb()),
  };
  return cache;
}

/** Drops cached repositories, e.g. after a learner.db fresh start re-opens the connection. */
export function resetRepos(): void {
  cache = undefined;
}
