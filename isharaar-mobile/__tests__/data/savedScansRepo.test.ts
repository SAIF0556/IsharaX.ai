import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import { cleanScanTitle, createSavedScansRepo, MAX_SCAN_TITLE, type NewSavedScan } from '@/data/repositories/savedScansRepo';
import { openTestDb } from '../../test/sqlite';

async function setup() {
  const db = openTestDb();
  await migrate(db, learnerMigrations);
  const profiles = createProfilesRepo(db);
  for (const id of ['p1', 'p2']) {
    await profiles.create({
      id,
      avatar: 'sun',
      grade: 6,
      ageBand: 'u18',
      consentBy: 'parent',
      consentAt: 1,
      consentNotice: 'local-core-v1',
      pin: { hash: 'h', salt: 's', iterations: 1 },
      now: 1,
    });
  }
  return { db, scans: createSavedScansRepo(db) };
}

const WORDS = [
  { text: 'Plants', x: 10, y: 10, width: 60, height: 20 },
  { text: 'grow.', x: 80, y: 10, width: 50, height: 20 },
];

const scan = (over: Partial<NewSavedScan> = {}): NewSavedScan => ({
  id: 's1',
  profileId: 'p1',
  kind: 'camera',
  imagePath: null,
  width: 360,
  height: 480,
  script: 'latin',
  words: WORDS,
  title: 'Plants grow',
  now: 100,
  ...over,
});

describe('savedScansRepo', () => {
  it('keeps a camera scan as words and boxes only, and reads it back', async () => {
    const { scans } = await setup();
    await scans.create(scan());
    expect(await scans.get('p1', 's1')).toEqual({
      id: 's1',
      profileId: 'p1',
      kind: 'camera',
      imagePath: null,
      title: 'Plants grow',
      createdAt: 100,
      lastOpenedAt: 100,
      width: 360,
      height: 480,
      script: 'latin',
      words: WORDS,
    });
  });

  it('never stores a picture path for a camera scan, and stores only word fields', async () => {
    const { db, scans } = await setup();
    const extra = WORDS.map(w => ({ ...w, id: 7, missed: 0 }));
    await scans.create(scan({ imagePath: 'scans/should-not-be-kept.jpg', words: extra }));
    const { rows } = await db.execute("SELECT image_path, words_json FROM saved_scans WHERE id = 's1'");
    expect(rows[0]?.image_path).toBeNull();
    expect(JSON.parse(String(rows[0]?.words_json))).toEqual(WORDS);
  });

  it('keeps a photo scan with its private copy', async () => {
    const { scans } = await setup();
    await scans.create(scan({ id: 'ph', kind: 'photo', imagePath: 'scans/a.jpg', width: 1500, height: 2000, script: 'devanagari' }));
    expect(await scans.get('p1', 'ph')).toMatchObject({ kind: 'photo', imagePath: 'scans/a.jpg', script: 'devanagari', width: 1500 });
  });

  it('lists the most recently opened first, per profile, without the words', async () => {
    const { scans } = await setup();
    await scans.create(scan({ id: 'a', now: 100 }));
    await scans.create(scan({ id: 'b', now: 200 }));
    await scans.create(scan({ id: 'c', profileId: 'p2', now: 300 }));
    expect((await scans.list('p1')).map(s => s.id)).toEqual(['b', 'a']);
    await scans.markOpened('p1', 'a', 500);
    const list = await scans.list('p1');
    expect(list.map(s => s.id)).toEqual(['a', 'b']);
    expect(list[0]).not.toHaveProperty('words');
    expect((await scans.list('p2')).map(s => s.id)).toEqual(['c']);
  });

  it('renames with a clean title and refuses an empty one', async () => {
    const { scans } = await setup();
    await scans.create(scan());
    expect(await scans.rename('p1', 's1', '  My   science\npage ')).toBe(true);
    expect((await scans.get('p1', 's1'))?.title).toBe('My science page');
    expect(await scans.rename('p1', 's1', '   ')).toBe(false);
    expect((await scans.get('p1', 's1'))?.title).toBe('My science page');
    await scans.rename('p1', 's1', 'x'.repeat(200));
    expect((await scans.get('p1', 's1'))?.title).toHaveLength(MAX_SCAN_TITLE);
    expect(cleanScanTitle('\n\t')).toBeNull();
  });

  it('updates the words when a photo is read again', async () => {
    const { scans } = await setup();
    await scans.create(scan({ kind: 'photo', imagePath: 'scans/a.jpg' }));
    await scans.setWords('p1', 's1', { width: 1000, height: 800, script: 'devanagari', words: [{ text: 'पौधा', x: 1, y: 2, width: 3, height: 4 }] });
    expect(await scans.get('p1', 's1')).toMatchObject({ width: 1000, height: 800, script: 'devanagari', words: [{ text: 'पौधा' }] });
  });

  it('reports unreadable saved words as null instead of failing', async () => {
    const { db, scans } = await setup();
    await scans.create(scan());
    await db.execute("UPDATE saved_scans SET words_json = '{oops' WHERE id = 's1'");
    expect((await scans.get('p1', 's1'))?.words).toBeNull();
    await db.execute(`UPDATE saved_scans SET words_json = '[{"text":1}]' WHERE id = 's1'`);
    expect((await scans.get('p1', 's1'))?.words).toBeNull();
  });

  it('never returns, changes or deletes another learner’s scan, and returns the photo to delete', async () => {
    const { scans } = await setup();
    await scans.create(scan({ kind: 'photo', imagePath: 'scans/a.jpg' }));
    expect(await scans.get('p2', 's1')).toBeNull();
    expect(await scans.remove('p2', 's1')).toBeNull();
    await scans.rename('p2', 's1', 'Taken');
    expect((await scans.get('p1', 's1'))?.title).toBe('Plants grow');

    expect(await scans.remove('p1', 's1')).toEqual({ imagePath: 'scans/a.jpg' });
    expect(await scans.get('p1', 's1')).toBeNull();
  });
});
