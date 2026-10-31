import type { Book } from '@/data/repositories/booksRepo';

export interface BookFolder {
  /** The subject ("Maths"); '' for books the learner added from their own files. */
  folder: string;
  books: Book[];
}

const byTitle = (a: Book, b: Book) => a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: 'base' });

/**
 * My Books folder by folder: subject folders in alphabetical order, the books inside each in reading
 * order (Chapter 2 before Chapter 10), and the learner's own books last, in a folder of their own.
 */
export function groupByFolder(books: readonly Book[]): BookFolder[] {
  const map = new Map<string, Book[]>();
  for (const book of books) {
    map.set(book.folder, [...(map.get(book.folder) ?? []), book]);
  }
  return [...map.entries()]
    .map(([folder, list]) => ({ folder, books: [...list].sort(byTitle) }))
    .sort((a, b) => (a.folder === '' ? 1 : b.folder === '' ? -1 : a.folder.localeCompare(b.folder, undefined, { sensitivity: 'base' })));
}

/** Folders start closed when there are many books, so a whole class of textbooks does not bury the screen. */
export const OPEN_ALL_UP_TO = 12;
