/**
 * One page of a book, ready to show and tap: the rendered image plus its word boxes.
 *
 * Order of work: cached words first (no OCR, no render needed to tap), then render, then
 * recognise and cache. Every page is recognised at most once per book. All pages are rendered
 * at PAGE_RENDER_WIDTH so cached coordinates always match the image the reader shows.
 */
import type { BooksRepo, PageWords } from '@/data/repositories/booksRepo';
import type { RenderedPage } from '@/features/books/booksNative';

/** Render width in pixels: sharp on a 1080-wide phone, and fixed so OCR boxes stay valid. */
export const PAGE_RENDER_WIDTH = 1200;

export interface BooksNativeApi {
  renderPage(
    path: string,
    pageIndex: number,
    widthPx: number,
  ): Promise<RenderedPage>;
  recognizeWords(imagePath: string, script?: 'latin' | 'devanagari'): Promise<
    ReadonlyArray<{
      text: string;
      x: number;
      y: number;
      width: number;
      height: number;
    }>
  >;
}

export interface LoadedPage {
  imagePath: string;
  width: number;
  height: number;
  /** Empty when the book's language is unsupported (no OCR is run) or the page has no text. */
  words: PageWords['words'];
}

export async function loadPage(
  book: { id: string; filePath: string; lang: 'en' | 'hi' | 'other' },
  pageIndex: number,
  deps: {
    native: BooksNativeApi;
    repo: Pick<BooksRepo, 'getPageWords' | 'savePageWords'>;
  },
): Promise<LoadedPage> {
  const rendered = await deps.native.renderPage(
    book.filePath,
    pageIndex,
    PAGE_RENDER_WIDTH,
  );
  if (book.lang === 'other') {
    return {
      imagePath: rendered.imagePath,
      width: rendered.width,
      height: rendered.height,
      words: [],
    };
  }
  const cached = await deps.repo.getPageWords(book.id, pageIndex);
  // A cache entry made at another render size is useless: its boxes would not line up.
  if (
    cached &&
    cached.width === rendered.width &&
    cached.height === rendered.height
  ) {
    return {
      imagePath: rendered.imagePath,
      width: rendered.width,
      height: rendered.height,
      words: cached.words,
    };
  }
  const words = (await deps.native.recognizeWords(
    rendered.imagePath,
    book.lang === 'hi' ? 'devanagari' : 'latin',
  )).map(
    w => ({
      text: w.text,
      x: w.x,
      y: w.y,
      width: w.width,
      height: w.height,
    }),
  );
  await deps.repo.savePageWords(book.id, pageIndex, {
    width: rendered.width,
    height: rendered.height,
    words,
  });
  return {
    imagePath: rendered.imagePath,
    width: rendered.width,
    height: rendered.height,
    words,
  };
}
