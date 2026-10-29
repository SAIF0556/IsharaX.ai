/**
 * Add a book: pick a PDF, keep a private copy, record it, and work out whether it is English or Hindi.
 *
 * Language comes from OCR on a few early pages (see detectBookLanguage). If that step fails the
 * book is still added, as 'other': readable, just without word taps. The pages recognised on
 * the way are cached, so the first pages open instantly.
 */
import type { Book, BooksRepo } from '@/data/repositories/booksRepo';
import { detectBookLanguage, detectHindiBook } from '@/features/books/detectLanguage';
import { loadPage, PAGE_RENDER_WIDTH, type BooksNativeApi } from '@/features/books/pageWords';
import type { ImportedPdf } from '@/features/books/booksNative';

export interface ImportDeps {
  native: BooksNativeApi & {
    pickAndImportPdf(): Promise<ImportedPdf>;
    deleteBook(path: string): Promise<void>;
  };
  repo: BooksRepo;
  newId(): string;
  now(): number;
  /** Receives non-fatal problems (for the local log). */
  onWarning?(event: string): void;
}

const SAMPLE_PAGES = 3;

/** Pages used to judge the language: skip the cover when the book is long enough. */
export function samplePageIndexes(pageCount: number): number[] {
  if (pageCount > SAMPLE_PAGES) {
    return Array.from({ length: SAMPLE_PAGES }, (_, i) => i + 1);
  }
  return Array.from({ length: pageCount }, (_, i) => i);
}

/** "fepr101.pdf" → "fepr101". The name is only a label for the learner. */
export function titleFromFileName(fileName: string): string {
  return fileName.replace(/\.pdf$/i, '').trim() || 'Book';
}

export async function importBook(
  profileId: string,
  deps: ImportDeps,
): Promise<Book> {
  const imported = await deps.native.pickAndImportPdf();
  const id = deps.newId();
  try {
    await deps.repo.create({
      id,
      profileId,
      fileName: titleFromFileName(imported.displayName),
      filePath: imported.path,
      pageCount: imported.pageCount,
      sizeBytes: imported.sizeBytes,
      lang: 'other',
      now: deps.now(),
    });
  } catch (error) {
    // Do not leave a private copy of a book the database does not know about.
    await deps.native.deleteBook(imported.path).catch(() => {});
    throw error;
  }

  try {
    const probe = { id, filePath: imported.path, lang: 'en' as const };
    const texts: string[][] = [];
    let ratioSaved = false;
    for (const index of samplePageIndexes(imported.pageCount)) {
      const page = await loadPage(probe, index, {
        native: deps.native,
        repo: deps.repo,
      });
      texts.push(page.words.map(w => w.text));
      if (!ratioSaved && page.width > 0) {
        // Most books use one page size throughout, so the first sampled page sets the layout.
        await deps.repo.setPageRatio(profileId, id, page.height / page.width);
        ratioSaved = true;
      }
    }
    let lang = detectBookLanguage(texts);
    if (lang === 'other') {
      // Not English: see whether the Devanagari recogniser reads it as Hindi. These probes skip
      // the page cache, which now holds Latin readings of the same pages.
      const hindiTexts: string[][] = [];
      for (const index of samplePageIndexes(imported.pageCount)) {
        const rendered = await deps.native.renderPage(imported.path, index, PAGE_RENDER_WIDTH);
        const words = await deps.native.recognizeWords(rendered.imagePath, 'devanagari');
        hindiTexts.push(words.map(w => w.text));
      }
      if (detectHindiBook(hindiTexts)) {
        await deps.repo.clearPageWords(id);
        lang = 'hi';
      }
    }
    await deps.repo.setLang(profileId, id, lang);
  } catch {
    deps.onWarning?.('books.language_detection_failed');
  }

  const book = await deps.repo.get(profileId, id);
  if (!book) {
    throw new Error('Book disappeared after import');
  }
  return book;
}
