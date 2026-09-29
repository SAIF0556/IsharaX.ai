import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createJournalRepo } from '@/data/repositories/journalRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { openTestDb } from '../../test/sqlite';

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  await createProfilesRepo(db).create({
    id: 'p',
    avatar: 'sun',
    grade: 6,
    ageBand: 'u18',
    consentBy: 'parent',
    consentAt: 1,
    consentNotice: 'local-core-v1',
    pin: { hash: 'h', salt: 's', iterations: 1 },
    now: 1,
  });
  return createJournalRepo(db);
}

describe('journalRepo', () => {
  it('upserts on every open: counts views and keeps the first source', async () => {
    const journal = await setup();
    await journal.recordView('p', 'w_cat', 'scan', 100);
    await journal.recordView('p', 'w_cat', 'browse', 200);
    await journal.recordView('p', 'w_cat', 'browse', 300);
    expect(await journal.get('p', 'w_cat')).toEqual({
      wordId: 'w_cat',
      firstSeen: 100,
      lastSeen: 300,
      source: 'scan',
      isDifficult: false,
      timesViewed: 3,
    });
  });

  it('persists the difficult star', async () => {
    const journal = await setup();
    await journal.recordView('p', 'w_cat', 'scan', 100);
    await journal.setDifficult('p', 'w_cat', true);
    expect((await journal.get('p', 'w_cat'))?.isDifficult).toBe(true);
  });

  it('filters by source, star and date, newest first', async () => {
    const journal = await setup();
    await journal.recordView('p', 'a', 'scan', 100);
    await journal.recordView('p', 'b', 'browse', 200);
    await journal.recordView('p', 'c', 'scan', 300);
    await journal.setDifficult('p', 'b', true);

    const ids = async (filter: Parameters<typeof journal.list>[1]) => (await journal.list('p', filter)).map(e => e.wordId);
    expect(await ids({})).toEqual(['c', 'b', 'a']);
    expect(await ids({ source: 'scan' })).toEqual(['c', 'a']);
    expect(await ids({ difficultOnly: true })).toEqual(['b']);
    expect(await ids({ since: 200 })).toEqual(['c', 'b']);
  });

  it('keeps journals of different profiles apart', async () => {
    const journal = await setup();
    await journal.recordView('p', 'a', 'scan', 100);
    expect(await journal.list('someone-else')).toEqual([]);
  });
});
