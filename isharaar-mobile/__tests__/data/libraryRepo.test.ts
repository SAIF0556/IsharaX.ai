import { createLibraryRepo, likePattern } from '@/data/repositories/libraryRepo';
import { openTestDb } from '../../test/sqlite';

// Same shape as the library.db the content pipeline exports (src/topics/build.ts).
const SCHEMA = `
CREATE TABLE lib_topics (id TEXT PRIMARY KEY, parent_id TEXT, name_en TEXT NOT NULL, name_hi TEXT NOT NULL, depth INTEGER NOT NULL, sort INTEGER NOT NULL, video_count INTEGER NOT NULL);
CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL, drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT '');
CREATE TABLE lib_video_topics (topic_id TEXT NOT NULL, video_id INTEGER NOT NULL, score REAL NOT NULL, PRIMARY KEY (topic_id, video_id)) WITHOUT ROWID;
`;

async function setup() {
  const db = openTestDb();
  await db.execute(SCHEMA);
  const topics: [string, string | null, string, number][] = [
    ['science', null, 'Science', 1],
    ['science.biology', 'science', 'Biology', 2],
    ['science.biology.plants', 'science.biology', 'Plants', 3],
    ['daily', null, 'Daily life', 4],
  ];
  for (const [id, parent, name, sort] of topics) {
    await db.execute('INSERT INTO lib_topics VALUES (?, ?, ?, ?, 0, ?, 0)', [id, parent, name, `${name} hi`, sort]);
  }
  const videos: [number, string, string, number, number, number][] = [
    [1, 'Leaf', 'en', 1, 5_000_000, 1],
    [2, 'Root', 'en', 1, 7_000_000, 0],
    [3, 'Leaf', 'en', 2, 4_000_000, 0],
    [4, '100% Pure', 'en', 1, 1_000_000, 0],
    [5, 'पत्ती', 'hi', 1, 2_000_000, 0],
  ];
  for (const [id, title, lang, variant, bytes, inBooks] of videos) {
    await db.execute('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [
      id, title, lang, variant, `drive${id}`, bytes, inBooks, lang === 'hi' ? 'leaf' : '',
    ]);
  }
  const links: [string, number, number][] = [
    ['science.biology.plants', 1, 3],
    ['science.biology.plants', 2, 1],
    ['science.biology.plants', 3, 3],
    ['daily', 4, 1],
  ];
  for (const [topic, video, score] of links) {
    await db.execute('INSERT INTO lib_video_topics VALUES (?, ?, ?)', [topic, video, score]);
  }
  return createLibraryRepo(db);
}

describe('libraryRepo', () => {
  it('lists the top level and a topic\'s children, with whether they have more below', async () => {
    const lib = await setup();
    expect((await lib.topics(null)).map(t => [t.id, t.hasChildren])).toEqual([
      ['science', true],
      ['daily', false],
    ]);
    expect((await lib.topics('science')).map(t => t.id)).toEqual(['science.biology']);
  });

  it('lists a topic\'s videos including every sub-topic, textbook words first', async () => {
    const lib = await setup();
    const titles = (await lib.videos('science')).map(v => `${v.title}#${v.variant}`);
    expect(titles).toEqual(['Leaf#1', 'Leaf#2', 'Root#1']);
    expect((await lib.videos('science'))[0]).toMatchObject({ driveId: 'drive1', inBooks: true });
  });

  it('pages through a topic', async () => {
    const lib = await setup();
    expect((await lib.videos('science', 1, 1)).map(v => v.id)).toEqual([3]);
  });

  it('adds up the size of a topic for the offline-save confirmation', async () => {
    const lib = await setup();
    expect(await lib.topicBytes('science')).toEqual({ videos: 3, bytes: 16_000_000 });
  });

  it('lists the Drive ids of a whole topic, textbook words first', async () => {
    const lib = await setup();
    expect(await lib.topicDriveIds('science')).toEqual(['drive1', 'drive3', 'drive2']);
  });

  it('searches titles, best matches first, and treats % as a plain character', async () => {
    const lib = await setup();
    expect((await lib.search('lea')).map(v => v.id)).toEqual([1, 3, 5]);
    expect((await lib.search('100%')).map(v => v.title)).toEqual(['100% Pure']);
    expect(await lib.search('   ')).toEqual([]);
    expect(likePattern('50%_off')).toBe('%50\\%\\_off%');
  });

  it('finds a Hindi sign by its English meaning', async () => {
    const lib = await setup();
    expect((await lib.search('leaf')).map(v => v.id)).toEqual([1, 3, 5]);
    expect((await lib.video(5))?.gloss).toBe('leaf');
  });

  it('finds signs by exact title in any case, first sign of each word only', async () => {
    const lib = await setup();
    expect((await lib.byTitles(['leaf', 'ROOT'])).map(v => v.id)).toEqual([1, 2]);
    expect((await lib.byLowerTitles(['leaf', 'root'])).get('leaf')?.map(v => v.id)).toEqual([1, 3]);
    expect((await lib.variantsOf(1)).map(v => v.id)).toEqual([3]);
    expect(await lib.byTitles([])).toEqual([]);
    expect(await lib.byTitles(['nothing'])).toEqual([]);
  });

  it('browses A–Z and groups non-Latin titles under #', async () => {
    const lib = await setup();
    expect((await lib.byLetter('r')).map(v => v.title)).toEqual(['Root']);
    expect((await lib.byLetter('#')).map(v => v.title)).toEqual(['100% Pure', 'पत्ती']);
  });

  it('finds the other signs for the same word', async () => {
    const lib = await setup();
    expect((await lib.variantsOf(1)).map(v => v.id)).toEqual([3]);
    expect((await lib.video(99))).toBeNull();
  });
});
