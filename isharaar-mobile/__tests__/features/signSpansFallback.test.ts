import { createLibraryRepo } from '@/data/repositories/libraryRepo';
import { englishFor } from '@/features/books/hindiEnglish';
import { signSpans } from '@/features/books/signSpans';
import { openTestDb } from '../../test/sqlite';

let mockLibrary: ReturnType<typeof createLibraryRepo>;
jest.mock('@/data/repositories', () => ({ repos: () => ({ library: mockLibrary }) }));

const SCHEMA = `
CREATE TABLE lib_topics (id TEXT PRIMARY KEY, parent_id TEXT, name_en TEXT NOT NULL, name_hi TEXT NOT NULL, depth INTEGER NOT NULL, sort INTEGER NOT NULL, video_count INTEGER NOT NULL);
CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL, drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT '');
CREATE TABLE lib_video_topics (topic_id TEXT NOT NULL, video_id INTEGER NOT NULL, score REAL NOT NULL, PRIMARY KEY (topic_id, video_id)) WITHOUT ROWID;
CREATE TABLE lib_hi_en (hindi TEXT NOT NULL, english TEXT NOT NULL, rank INTEGER NOT NULL, source TEXT NOT NULL, PRIMARY KEY (hindi, english)) WITHOUT ROWID;
`;

const word = (text: string, i: number) => ({ text, x: i * 10, y: 0, width: 8, height: 8 }) as never;
const page = (s: string) => s.split(' ').map(word);

beforeAll(async () => {
  const db = openTestDb();
  await db.execute(SCHEMA);
  const rows: [number, string, string][] = [
    [1, 'Tree', 'en'],
    [2, 'Plant', 'en'],
    [3, 'पौधा', 'hi'],
  ];
  for (const [id, title, lang] of rows) {
    await db.execute('INSERT INTO lib_videos VALUES (?, ?, ?, 1, ?, 1, 1, ?)', [id, title, lang, `drive${id}`, lang === 'hi' ? 'plant' : '']);
  }
  await db.execute("INSERT INTO lib_hi_en VALUES ('वृक्ष', 'tree', 0, 'x'), ('पेड़', 'plant', 0, 'x'), ('हरा पौधा', 'plant', 3, 'generated'), ('हरा', 'tree', 3, 'generated'), ('बगीचा', 'tree', 3, 'generated'), ('बगीचा', 'plant', 0, 'x')");
  mockLibrary = createLibraryRepo(db);
});

describe('Hindi fallback step 3: English meaning', () => {
  it('shows the English word\'s sign for a Hindi word with no sign of its own', async () => {
    const spans = await signSpans(page('यह पेड़ है'), true);
    expect(spans).toHaveLength(1);
    expect(spans[0]).toMatchObject({ start: 1, end: 1, viaEnglish: 'tree' });
    expect(spans[0]?.videos[0]?.title).toBe('Tree');
  });

  it('reaches the English meaning through the dictionary form of an inflected word', async () => {
    const spans = await signSpans(page('पेड़ों में'), true);
    expect(spans[0]).toMatchObject({ start: 0, viaEnglish: 'tree' });
  });

  it('uses the library\'s imported meanings, and a curated one wins over them', async () => {
    const imported = await signSpans(page('वृक्ष'), true);
    expect(imported[0]).toMatchObject({ viaEnglish: 'tree' });
    // पेड़ is imported as "plant" here, but the curated table says tree.
    expect((await signSpans(page('पेड़'), true))[0]).toMatchObject({ viaEnglish: 'tree' });
  });

  it('matches a two-word Hindi phrase before its single words', async () => {
    const spans = await signSpans(page('हरा पौधा'), true);
    // पौधा has its own Hindi sign, so only the leftover word is translated.
    expect(spans.map(s => s.start)).toEqual([0, 1]);
    const phrase = await signSpans(page('यह हरा पेड़'), true);
    expect(phrase[0]).toMatchObject({ viaEnglish: 'tree' });
  });

  it('prefers the best-ranked meaning when a Hindi word has several', async () => {
    expect((await signSpans(page('बगीचा'), true))[0]).toMatchObject({ viaEnglish: 'plant' });
  });

  it('keeps a direct Hindi sign and does not replace it with the English one', async () => {
    const spans = await signSpans(page('पौधा'), true);
    expect(spans).toHaveLength(1);
    expect(spans[0]?.viaEnglish).toBeUndefined();
    expect(spans[0]?.videos[0]?.title).toBe('पौधा');
  });

  it('shows nothing when the English word has no sign either, or the word is unknown', async () => {
    expect(await signSpans(page('नदी'), true)).toEqual([]); // river: in the dictionary, no sign
    expect(await signSpans(page('अज्ञातशब्द'), true)).toEqual([]);
  });

  it('never translates an ambiguous spelling', () => {
    expect(englishFor(['सोना'])).toBeNull();
    expect(englishFor(['खाना'])).toBeNull();
  });
});
