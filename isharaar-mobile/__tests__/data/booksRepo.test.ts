import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createBooksRepo, type NewBook } from '@/data/repositories/booksRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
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
  return { db, books: createBooksRepo(db) };
}

const book = (over: Partial<NewBook> = {}): NewBook => ({
  id: 'b1',
  profileId: 'p1',
  fileName: 'fepr101.pdf',
  filePath: 'books/b1.pdf',
  pageCount: 38,
  sizeBytes: 1000,
  lang: 'en',
  now: 100,
  ...over,
});

describe('booksRepo', () => {
  it('stores and lists books newest first, per profile', async () => {
    const { books } = await setup();
    await books.create(book({ id: 'a', now: 100 }));
    await books.create(book({ id: 'b', now: 200 }));
    await books.create(book({ id: 'c', profileId: 'p2', now: 300 }));
    expect((await books.list('p1')).map(b => b.id)).toEqual(['b', 'a']);
    expect((await books.list('p2')).map(b => b.id)).toEqual(['c']);
  });

  it('never returns or deletes another learner’s book', async () => {
    const { books } = await setup();
    await books.create(book());
    expect(await books.get('p2', 'b1')).toBeNull();
    expect(await books.remove('p2', 'b1')).toBeNull();
    expect(await books.get('p1', 'b1')).not.toBeNull();
  });

  it('remembers the last page and truncates very long file names', async () => {
    const { books } = await setup();
    await books.create(book({ fileName: 'x'.repeat(200) }));
    await books.setLastPage('p1', 'b1', 7);
    const b = await books.get('p1', 'b1');
    expect(b?.lastPage).toBe(7);
    expect(b?.fileName).toHaveLength(80);
  });

  it('caches page words, replaces them on re-recognition, and survives a corrupt entry', async () => {
    const { books, db } = await setup();
    await books.create(book());
    expect(await books.getPageWords('b1', 0)).toBeNull();
    const w = { text: 'Rama', x: 1, y: 2, width: 30, height: 10 };
    await books.savePageWords('b1', 0, {
      width: 800,
      height: 1100,
      words: [w],
    });
    expect(await books.getPageWords('b1', 0)).toEqual({
      width: 800,
      height: 1100,
      words: [w],
    });
    await books.savePageWords('b1', 0, { width: 900, height: 1200, words: [] });
    expect(await books.getPageWords('b1', 0)).toEqual({
      width: 900,
      height: 1200,
      words: [],
    });
    await db.execute("UPDATE book_pages SET words_json = '{not json'");
    expect(await books.getPageWords('b1', 0)).toBeNull();
  });

  it('removing a book returns its file path and deletes its cached pages', async () => {
    const { books, db } = await setup();
    await books.create(book());
    await books.savePageWords('b1', 0, { width: 1, height: 1, words: [] });
    expect(await books.remove('p1', 'b1')).toBe('books/b1.pdf');
    expect(await db.count('book_pages')).toBe(0);
    expect(await db.count('books')).toBe(0);
  });

  it('deleting a profile deletes its books and pages', async () => {
    const { books, db } = await setup();
    await books.create(book());
    await books.savePageWords('b1', 0, { width: 1, height: 1, words: [] });
    await db.execute("DELETE FROM profiles WHERE id = 'p1'");
    expect(await db.count('books')).toBe(0);
    expect(await db.count('book_pages')).toBe(0);
  });

  it('updates the detected language for the right learner only', async () => {
    const { books } = await setup();
    await books.create(book({ lang: 'other' }));
    await books.setLang('p2', 'b1', 'en');
    expect((await books.get('p1', 'b1'))?.lang).toBe('other');
    await books.setLang('p1', 'b1', 'en');
    expect((await books.get('p1', 'b1'))?.lang).toBe('en');
  });

  it('stores the page ratio and ignores nonsense values', async () => {
    const { books } = await setup();
    await books.create(book());
    expect((await books.get('p1', 'b1'))?.pageRatio).toBeCloseTo(1.414);
    await books.setPageRatio('p1', 'b1', 1.25);
    expect((await books.get('p1', 'b1'))?.pageRatio).toBe(1.25);
    await books.setPageRatio('p1', 'b1', 0);
    await books.setPageRatio('p1', 'b1', Number.NaN);
    await books.setPageRatio('p1', 'b1', 99);
    expect((await books.get('p1', 'b1'))?.pageRatio).toBe(1.25);
  });

  it('rejects an empty book', async () => {
    const { books } = await setup();
    await expect(books.create(book({ pageCount: 0 }))).rejects.toThrow();
  });

  it('keeps a Hindi book as Hindi and switches it back to English', async () => {
    const { books } = await setup();
    await books.create(book({ lang: 'other' }));
    await books.setLang('p1', 'b1', 'hi');
    expect((await books.get('p1', 'b1'))?.lang).toBe('hi');
    await books.setLang('p1', 'b1', 'en');
    expect((await books.get('p1', 'b1'))?.lang).toBe('en');
  });

  it('forgets cached page words on request', async () => {
    const { books } = await setup();
    await books.create(book());
    await books.savePageWords('b1', 2, { width: 10, height: 10, words: [] });
    await books.clearPageWords('b1');
    expect(await books.getPageWords('b1', 2)).toBeNull();
  });

  it('counts the books that use one file across profiles, so a shared PDF is only deleted when unused', async () => {
    const { books } = await setup();
    const path = 'books/bundled-fhgp101.pdf';
    expect(await books.countByPath(path)).toBe(0);
    await books.create(book({ id: 'a', profileId: 'p1', filePath: path }));
    await books.create(book({ id: 'b', profileId: 'p2', filePath: path }));
    expect(await books.countByPath(path)).toBe(2);
    await books.remove('p1', 'a');
    expect(await books.countByPath(path)).toBe(1);
  });

  it('keeps a book in its subject folder, and a book with no folder has an empty one', async () => {
    const { books } = await setup();
    await books.create(book({ id: 'a', filePath: 'books/a.pdf', folder: 'Maths' }));
    await books.create(book({ id: 'b', filePath: 'books/b.pdf' }));
    const list = await books.list('p1');
    expect(list.find(b => b.id === 'a')?.folder).toBe('Maths');
    expect(list.find(b => b.id === 'b')?.folder).toBe('');
  });
});
