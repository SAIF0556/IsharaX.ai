/**
 * The NCERT textbooks the app can download for a class: one PDF per chapter, kept in a shared Google
 * Drive folder (set to "anyone with the link"). The list of files lives in `ncertCatalog.json`, written
 * by `npm run ncert:catalog` (scripts/ncert-catalog.mjs), so the app never needs a Drive API key. Until
 * that file is filled in for a class, the class simply has nothing to download.
 */
import catalog from '@/features/books/ncertCatalog.json';

export type NcertMedium = 'en' | 'hi';

export interface NcertBook {
  /** Google Drive file id. */
  driveId: string;
  /** The NCERT file name, e.g. "fhgp106.pdf". */
  file: string;
  /** The subject folder it is kept in, e.g. "Mathematics" or "Social Science". */
  subject: string;
  /** The NCERT book it belongs to, e.g. "Ganita Prakash". Older catalogs do not have it. */
  book?: string;
  /** Label shown in My Books, e.g. "Ganita Prakash – Chapter 6". */
  title: string;
  /** The language the pages are printed in: 'hi' reads with the Devanagari recogniser. */
  lang: 'en' | 'hi';
  /** Whose book it is: the learner's medium of study, or 'any' for the English and Hindi language books. */
  medium: NcertMedium | 'any';
  bytes: number;
}

const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;
const FILE_NAME = /^[A-Za-z0-9_-]{1,40}\.pdf$/;

function valid(book: Partial<NcertBook>): book is NcertBook {
  return (
    typeof book.driveId === 'string' &&
    DRIVE_ID.test(book.driveId) &&
    typeof book.file === 'string' &&
    FILE_NAME.test(book.file) &&
    typeof book.subject === 'string' &&
    book.subject.trim().length > 0 &&
    (book.book === undefined || typeof book.book === 'string') &&
    typeof book.title === 'string' &&
    book.title.length > 0 &&
    (book.medium === 'en' || book.medium === 'hi' || book.medium === 'any') &&
    (book.lang === 'en' || book.lang === 'hi') &&
    typeof book.bytes === 'number' &&
    book.bytes > 0
  );
}

/**
 * The downloadable books of a class, for a medium when one is given (a book marked 'any' suits both). Rows that are not well-formed are dropped, never trusted.
 */
export function ncertBooks(klass: number, medium?: NcertMedium, source: { classes: Record<string, unknown[]> } = catalog): NcertBook[] {
  const rows = source.classes[String(klass)] ?? [];
  const seen = new Set<string>();
  return (rows as Partial<NcertBook>[])
    .filter(valid)
    .filter(b => medium === undefined || b.medium === 'any' || b.medium === medium)
    .filter(b => (seen.has(b.driveId) ? false : (seen.add(b.driveId), true)));
}

/** The classes that have at least one downloadable book, in order: what the class chooser offers. */
export function ncertClasses(source: { classes: Record<string, unknown[]> } = catalog): number[] {
  return Object.keys(source.classes)
    .map(Number)
    .filter(n => Number.isInteger(n) && n > 0 && ncertBooks(n, undefined, source).length > 0)
    .sort((a, b) => a - b);
}

/** "Social Science" -> "social-science": a folder name that is safe on any file system. */
export const folderName = (subject: string): string =>
  subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'books';

export const totalBytes = (books: readonly NcertBook[]): number => books.reduce((s, b) => s + b.bytes, 0);

/**
 * Where a downloaded book is kept, folder by folder: `books/ncert/class6/maths/fhgp106.pdf` (relative to the
 * app's files directory; the books module only reads from `books/`).
 */
export const ncertPath = (klass: number, book: Pick<NcertBook, 'subject' | 'file'>): string =>
  `books/ncert/class${klass}/${folderName(book.subject)}/${book.file}`;

/** The same textbook when it ships inside the app (see bundledBooks.ts); the download skips it. */
export const bundledPathFor = (file: string): string => `books/bundled-${file}`;

/** The link a book downloads from. `confirm=t` skips Drive's "cannot scan for viruses" page for large files. */
export function ncertUrl(driveId: string): string {
  if (!DRIVE_ID.test(driveId)) {
    throw new Error('Invalid Drive file id');
  }
  return `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
}

/** A PDF starts with "%PDF". Drive answers with an HTML page when a file is not shared or the quota is hit. */
export function looksLikePdf(header: Uint8Array): boolean {
  return header.length >= 4 && header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
}
