import { createLibraryRepo } from '@/data/repositories/libraryRepo';
import { findLibrarySigns, resolveLibrarySign } from '@/features/library/librarySigns';
import { openTestDb } from '../../test/sqlite';

let mockLibrary: ReturnType<typeof createLibraryRepo> | null = null;
jest.mock('@/data/repositories', () => ({ repos: () => ({ library: mockLibrary }) }));

const SCHEMA = `
CREATE TABLE lib_topics (id TEXT PRIMARY KEY, parent_id TEXT, name_en TEXT NOT NULL, name_hi TEXT NOT NULL, depth INTEGER NOT NULL, sort INTEGER NOT NULL, video_count INTEGER NOT NULL);
CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL, drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT '');
CREATE TABLE lib_video_topics (topic_id TEXT NOT NULL, video_id INTEGER NOT NULL, score REAL NOT NULL, PRIMARY KEY (topic_id, video_id)) WITHOUT ROWID;
CREATE TABLE lib_hi_en (hindi TEXT NOT NULL, english TEXT NOT NULL, rank INTEGER NOT NULL, source TEXT NOT NULL, PRIMARY KEY (hindi, english)) WITHOUT ROWID;
`;

beforeAll(async () => {
  const db = openTestDb();
  await db.execute(SCHEMA);
  const rows: [number, string, string, number][] = [
    [1, 'Tree', 'en', 1],
    [2, 'Tree', 'en', 2],
    [3, 'Child', 'en', 1],
    [4, 'पौधा', 'hi', 1],
    [5, 'खेलना', 'hi', 1],
  ];
  for (const [id, title, lang, variant] of rows) {
    await db.execute('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?, 1, 1, ?)', [id, title, lang, variant, `drive${id}_${variant}`, '']);
  }
  await db.execute("INSERT INTO lib_hi_en VALUES ('वृक्ष', 'tree', 0, 'wiktionary-first-sense'), ('पेड़', 'plant', 0, 'wiktionary-first-sense')");
  mockLibrary = createLibraryRepo(db);
});

describe('resolveLibrarySign', () => {
  it('resolves exact and inflected English words with alternates', async () => {
    const exact = await resolveLibrarySign('Trees,');
    expect(exact?.viaEnglish).toBeUndefined();
    expect(exact?.videos.map(v => v.id)).toEqual([1, 2]);

    const irregular = await resolveLibrarySign('Children');
    expect(irregular?.videos[0]?.title).toBe('Child');
  });

  it('resolves direct and lemmatised Hindi library titles', async () => {
    const direct = await resolveLibrarySign('पौधा।');
    expect(direct?.viaEnglish).toBeUndefined();
    expect(direct?.videos[0]?.title).toBe('पौधा');

    const inflected = await resolveLibrarySign('खेलती');
    expect(inflected?.viaEnglish).toBeUndefined();
    expect(inflected?.videos[0]?.title).toBe('खेलना');
  });

  it('falls back to the English sign via curated overrides and lib_hi_en for Hindi words', async () => {
    const curated = await resolveLibrarySign('पेड़ों');
    expect(curated?.viaEnglish).toBe('tree');
    expect(curated?.videos[0]?.title).toBe('Tree');

    const imported = await resolveLibrarySign('वृक्ष');
    expect(imported?.viaEnglish).toBe('tree');
    expect(imported?.videos[0]?.title).toBe('Tree');
  });

  it('returns null when neither direct nor fallback signs exist', async () => {
    await expect(resolveLibrarySign('unknownwordxyz')).resolves.toBeNull();
    await expect(resolveLibrarySign('...')).resolves.toBeNull();
  });

  it('keeps findLibrarySigns returning matching videos or []', async () => {
    expect((await findLibrarySigns('Tree')).length).toBe(2);
    expect(await findLibrarySigns('unknownwordxyz')).toEqual([]);
  });
});
