import { migrate } from '@/data/db/migrate';
import { learnerMigrations } from '@/data/db/migrations/learner';
import { createBooksRepo } from '@/data/repositories/booksRepo';
import { createProfilesRepo } from '@/data/repositories/profilesRepo';
import {
  importBook,
  samplePageIndexes,
  titleFromFileName,
  type ImportDeps,
} from '@/features/books/importBook';
import { openTestDb } from '../../test/sqlite';

const ENGLISH =
  'Rama was the son of a king and he was in the forest with his brother and they said that it is good'.split(
    ' ',
  );

async function setup(words: string[], pageCount = 10) {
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
  const repo = createBooksRepo(db);
  const native = {
    pickAndImportPdf: jest.fn(async () => ({
      path: 'books/x.pdf',
      pageCount,
      sizeBytes: 5,
      displayName: 'fepr101.pdf',
    })),
    deleteBook: jest.fn(async (_path: string) => {}),
    renderPage: jest.fn(
      async (_path: string, _page: number, _width: number) => ({
        imagePath: '/c/p.jpg',
        width: 1200,
        height: 1600,
      }),
    ),
    recognizeWords: jest.fn(async (_imagePath: string) =>
      words.map((text, i) => ({ text, x: i, y: 0, width: 5, height: 5 })),
    ),
  };
  const deps: ImportDeps = { native, repo, newId: () => 'id1', now: () => 500 };
  return { db, repo, native, deps };
}

describe('importBook', () => {
  it('adds an English book and marks it English', async () => {
    const { deps, repo } = await setup(ENGLISH);
    const book = await importBook('p', deps);
    expect(book).toMatchObject({
      id: 'id1',
      fileName: 'fepr101',
      filePath: 'books/x.pdf',
      pageCount: 10,
      lang: 'en',
    });
    expect(await repo.get('p', 'id1')).not.toBeNull();
  });

  it('records the page shape from the first sampled page', async () => {
    const { deps } = await setup(ENGLISH);
    expect((await importBook('p', deps)).pageRatio).toBeCloseTo(1600 / 1200);
  });

  it('caches the pages it recognised while judging the language', async () => {
    const { deps, repo } = await setup(ENGLISH);
    await importBook('p', deps);
    expect(await repo.getPageWords('id1', 1)).not.toBeNull();
    expect(await repo.getPageWords('id1', 4)).toBeNull();
  });

  it('marks a book with no English text as other, still readable', async () => {
    const { deps } = await setup('जिज्ञासा विज्ञान की पाठ्यपुस्तक'.split(' '));
    expect((await importBook('p', deps)).lang).toBe('other');
  });

  it('keeps the book (as other) when OCR fails during detection', async () => {
    const { deps, native } = await setup(ENGLISH);
    native.recognizeWords.mockRejectedValue(new Error('ocr down'));
    const warn = jest.fn();
    const book = await importBook('p', { ...deps, onWarning: warn });
    expect(book.lang).toBe('other');
    expect(warn).toHaveBeenCalledWith('books.language_detection_failed');
  });

  it('removes the private copy if the database write fails', async () => {
    const { deps, native, repo } = await setup(ENGLISH);
    jest.spyOn(repo, 'create').mockRejectedValue(new Error('db full'));
    await expect(importBook('p', deps)).rejects.toThrow('db full');
    expect(native.deleteBook).toHaveBeenCalledWith('books/x.pdf');
  });

  it('propagates a cancelled picker without touching the database', async () => {
    const { deps, native, repo } = await setup(ENGLISH);
    native.pickAndImportPdf.mockRejectedValueOnce(
      Object.assign(new Error('cancelled'), { code: 'cancelled' }),
    );
    await expect(importBook('p', deps)).rejects.toThrow('cancelled');
    expect(await repo.list('p')).toEqual([]);
  });
});

describe('helpers', () => {
  it('samples pages after the cover for long books and all pages for short ones', () => {
    expect(samplePageIndexes(38)).toEqual([1, 2, 3]);
    expect(samplePageIndexes(3)).toEqual([0, 1, 2]);
    expect(samplePageIndexes(1)).toEqual([0]);
  });
  it('derives a label from the file name', () => {
    expect(titleFromFileName('fepr101.PDF')).toBe('fepr101');
    expect(titleFromFileName('.pdf')).toBe('Book');
  });
});

describe('importBook: Hindi books', () => {
  const HINDI =
    'राम राजा का बेटा था और वह जंगल में अपने भाई के साथ रहता था और सब लोग उसे बहुत प्यार करते थे'.split(' ');

  it('marks a book Hindi when the Devanagari recogniser reads Devanagari words', async () => {
    const { deps, repo, native } = await setup(ENGLISH);
    // The Latin recogniser sees nothing useful on a Hindi page; the Devanagari one reads it.
    native.recognizeWords.mockImplementation(async (_path: string, script?: 'latin' | 'devanagari') =>
      (script === 'devanagari' ? HINDI : ['x']).map((text, i) => ({ text, x: i, y: 0, width: 5, height: 5 })),
    );
    const book = await importBook('p', deps);
    expect(book.lang).toBe('hi');
    // Latin readings cached while probing are dropped, so the reader recognises pages again.
    expect(await repo.getPageWords('id1', 1)).toBeNull();
  });

  it('leaves a book that neither recogniser can read as other', async () => {
    const { deps } = await setup(['x']);
    expect((await importBook('p', deps)).lang).toBe('other');
  });
});
