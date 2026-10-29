import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createLibraryWordsRepo, driveIdOf, libraryWordId } from '@/data/repositories/libraryWordsRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { createReviewRepo } from '@/data/repositories/reviewRepo';
import { openTestDb } from '../../test/sqlite';

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const id of ['kid', 'other']) {
    await profiles.create({
      id, avatar: 'sun', grade: 6, ageBand: 'u18', consentBy: 'parent', consentAt: 1,
      consentNotice: 'local-core-v1', pin: { hash: 'h', salt: 's', iterations: 1 }, now: 1,
    });
  }
  return { db, words: createLibraryWordsRepo(db), review: createReviewRepo(db) };
}

describe('libraryWordsRepo', () => {
  it('keeps a sign the learner opened, counts views and keeps the first time', async () => {
    const { words } = await setup();
    await words.recordView('kid', { driveId: 'abc', title: 'Tamarind', gloss: '' }, 100);
    await words.recordView('kid', { driveId: 'abc', title: 'Tamarind', gloss: '' }, 200);
    expect(await words.get('kid', 'abc')).toMatchObject({ firstSeen: 100, lastSeen: 200, timesViewed: 2, isDifficult: false });
  });

  it('stars a sign and lists only the learner\'s own, newest first, with filters', async () => {
    const { words } = await setup();
    await words.recordView('kid', { driveId: 'old', title: 'Old', gloss: '' }, 100);
    await words.recordView('kid', { driveId: 'new', title: 'New', gloss: 'new' }, 900);
    await words.recordView('other', { driveId: 'x', title: 'X', gloss: '' }, 500);
    await words.setDifficult('kid', 'old', true);
    expect((await words.list('kid')).map(e => e.driveId)).toEqual(['new', 'old']);
    expect((await words.list('kid', { difficultOnly: true })).map(e => e.driveId)).toEqual(['old']);
    expect((await words.list('kid', { since: 500 })).map(e => e.driveId)).toEqual(['new']);
  });

  it('maps between a Drive id and the word id the scheduler uses', () => {
    expect(libraryWordId('abc')).toBe('lib:abc');
    expect(driveIdOf('lib:abc')).toBe('abc');
    expect(driveIdOf('w_cat')).toBeNull();
  });

  it('removes a learner\'s signs with their profile', async () => {
    const { db, words } = await setup();
    await words.recordView('kid', { driveId: 'abc', title: 'A', gloss: '' }, 1);
    await db.execute('PRAGMA foreign_keys = ON');
    await db.execute("DELETE FROM profiles WHERE id = 'kid'");
    expect(await words.list('kid')).toEqual([]);
  });

  it('logs "remember this sign" answers in their own table and leaves quiz history alone', async () => {
    const { db, review } = await setup();
    await review.logAnswer({ profileId: 'kid', wordId: 'lib:abc', mode: 'library_card', correct: true, hinted: false, responseMs: 10, ts: 6 });
    await review.logAnswer({ profileId: 'kid', wordId: 'w_cat', mode: 'sign_picture', correct: true, hinted: false, responseMs: 10, ts: 7 });
    expect(await db.count('library_reviews')).toBe(1);
    expect(await db.count('quiz_history')).toBe(1);
  });

  it('logs a Build the word answer as a fingerspelling answer in quiz history', async () => {
    const { db, review } = await setup();
    await review.logAnswer({ profileId: 'kid', wordId: 'w_cat', mode: 'build_word', correct: true, hinted: false, responseMs: 5, ts: 9 });
    expect(await db.count('quiz_history', "mode = 'fingerspell_catch'")).toBe(1);
  });

  it('summarises old library review answers like quiz history (180-day retention)', async () => {
    const { db, review } = await setup();
    const now = 400 * 24 * 60 * 60 * 1000;
    await review.logAnswer({ profileId: 'kid', wordId: 'lib:abc', mode: 'library_card', correct: true, hinted: false, responseMs: 10, ts: 1000 });
    await review.logAnswer({ profileId: 'kid', wordId: 'lib:abc', mode: 'library_card', correct: false, hinted: false, responseMs: 10, ts: now - 1000 });
    expect(await review.summariseOldHistory(now)).toBe(1);
    expect(await db.count('library_reviews')).toBe(1);
    expect(await db.count('quiz_agg', "word_id = 'lib:abc' AND attempts = 1 AND correct = 1")).toBe(1);
  });
});
