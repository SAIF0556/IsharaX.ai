import {
  loadPage,
  PAGE_RENDER_WIDTH,
  type BooksNativeApi,
} from '@/features/books/pageWords';

const book = { id: 'b', filePath: 'books/b.pdf', lang: 'en' as const };

function setup(
  cached: { width: number; height: number; words: never[] } | null = null,
) {
  const native: jest.Mocked<BooksNativeApi> = {
    renderPage: jest.fn(
      async (_path: string, _page: number, _width: number) => ({
        imagePath: '/cache/p.jpg',
        width: 1200,
        height: 1600,
      }),
    ),
    recognizeWords: jest.fn(async (_imagePath: string) => [
      { text: 'Rama', x: 1, y: 2, width: 3, height: 4 },
    ]),
  };
  const repo = {
    getPageWords: jest.fn(async () => cached),
    savePageWords: jest.fn(async () => {}),
  };
  return { native, repo };
}

describe('loadPage', () => {
  it('renders at the fixed width, recognises once and caches', async () => {
    const d = setup();
    const page = await loadPage(book, 3, d);
    expect(d.native.renderPage).toHaveBeenCalledWith(
      'books/b.pdf',
      3,
      PAGE_RENDER_WIDTH,
    );
    expect(page.words).toEqual([
      { text: 'Rama', x: 1, y: 2, width: 3, height: 4 },
    ]);
    expect(d.repo.savePageWords).toHaveBeenCalledWith('b', 3, {
      width: 1200,
      height: 1600,
      words: page.words,
    });
  });

  it('uses the cache and skips OCR when the render size matches', async () => {
    const d = setup({ width: 1200, height: 1600, words: [] });
    await loadPage(book, 0, d);
    expect(d.native.recognizeWords).not.toHaveBeenCalled();
    expect(d.repo.savePageWords).not.toHaveBeenCalled();
  });

  it('ignores a cache entry made at a different render size', async () => {
    const d = setup({ width: 900, height: 1200, words: [] });
    await loadPage(book, 0, d);
    expect(d.native.recognizeWords).toHaveBeenCalledTimes(1);
  });

  it('does not run OCR for non-English books', async () => {
    const d = setup();
    const page = await loadPage({ ...book, lang: 'other' }, 0, d);
    expect(page.words).toEqual([]);
    expect(d.native.recognizeWords).not.toHaveBeenCalled();
    expect(d.repo.getPageWords).not.toHaveBeenCalled();
  });

  it('surfaces a render failure instead of swallowing it', async () => {
    const d = setup();
    d.native.renderPage.mockRejectedValueOnce(new Error('boom'));
    await expect(loadPage(book, 0, d)).rejects.toThrow('boom');
  });
});

describe('loadPage for Hindi books', () => {
  it('recognises with the Devanagari recogniser', async () => {
    const d = setup();
    await loadPage({ id: 'b', filePath: 'books/b.pdf', lang: 'hi' }, 0, d);
    expect(d.native.recognizeWords).toHaveBeenCalledWith(expect.any(String), 'devanagari');
  });
});
