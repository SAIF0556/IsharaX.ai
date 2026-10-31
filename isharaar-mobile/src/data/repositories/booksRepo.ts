/** Imported textbooks and their cached OCR word boxes (Books reader). */
import type { SqlDb, SqlRow } from '@/data/db/types';

/** 'hi' is stored as lang 'other' + script 'devanagari' (see migration 007). */
export type BookLang = 'en' | 'hi' | 'other';

export interface Book {
  id: string;
  profileId: string;
  fileName: string;
  /** Relative to the app's private files directory. */
  filePath: string;
  pageCount: number;
  sizeBytes: number;
  lang: BookLang;
  addedAt: number;
  lastPage: number;
  /** Page height / width, so pages can be laid out before their images load. */
  pageRatio: number;
  /** The subject folder a textbook is kept in ("Maths"); empty for a book the learner added themselves. */
  folder: string;
}

/** One recognised word, in the pixel space of the page render it was recognised on. */
export interface PageWord {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PageWords {
  width: number;
  height: number;
  words: PageWord[];
}

export interface NewBook {
  id: string;
  profileId: string;
  fileName: string;
  filePath: string;
  pageCount: number;
  sizeBytes: number;
  lang: BookLang;
  /** Optional subject folder; omit for a book the learner picked from their own files. */
  folder?: string;
  now: number;
}

const MAX_FILE_NAME = 80;

function toBook(row: SqlRow): Book {
  return {
    id: String(row.id),
    profileId: String(row.profile_id),
    fileName: String(row.file_name),
    filePath: String(row.file_path),
    pageCount: Number(row.page_count),
    sizeBytes: Number(row.size_bytes),
    lang: row.lang === 'en' ? 'en' : row.script === 'devanagari' ? 'hi' : 'other',
    addedAt: Number(row.added_at),
    lastPage: Number(row.last_page),
    pageRatio: Number(row.page_ratio),
    folder: String(row.folder ?? ''),
  };
}

export function createBooksRepo(db: SqlDb) {
  return {
    async create(book: NewBook): Promise<void> {
      await db.execute(
        `INSERT INTO books(id, profile_id, file_name, file_path, page_count, size_bytes, lang, added_at, folder)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          book.id,
          book.profileId,
          book.fileName.slice(0, MAX_FILE_NAME),
          book.filePath,
          book.pageCount,
          book.sizeBytes,
          book.lang === 'en' ? 'en' : 'other',
          book.now,
          book.folder ?? '',
        ],
      );
    },

    async list(profileId: string): Promise<Book[]> {
      const { rows } = await db.execute(
        'SELECT * FROM books WHERE profile_id = ? ORDER BY added_at DESC',
        [profileId],
      );
      return rows.map(toBook);
    },

    /** Scoped to the profile: one learner can never open another learner's book. */
    async get(profileId: string, bookId: string): Promise<Book | null> {
      const { rows } = await db.execute(
        'SELECT * FROM books WHERE profile_id = ? AND id = ?',
        [profileId, bookId],
      );
      return rows[0] ? toBook(rows[0]) : null;
    },

    async setLastPage(
      profileId: string,
      bookId: string,
      page: number,
    ): Promise<void> {
      await db.execute(
        'UPDATE books SET last_page = ? WHERE profile_id = ? AND id = ?',
        [page, profileId, bookId],
      );
    },

    /** Ignores values outside a sane page shape, so a bad render can never break the layout. */
    async setPageRatio(
      profileId: string,
      bookId: string,
      ratio: number,
    ): Promise<void> {
      if (!(ratio > 0.2 && ratio < 5)) {
        return;
      }
      await db.execute(
        'UPDATE books SET page_ratio = ? WHERE profile_id = ? AND id = ?',
        [ratio, profileId, bookId],
      );
    },

    async setLang(
      profileId: string,
      bookId: string,
      lang: BookLang,
    ): Promise<void> {
      await db.execute(
        'UPDATE books SET lang = ?, script = ? WHERE profile_id = ? AND id = ?',
        [lang === 'en' ? 'en' : 'other', lang === 'hi' ? 'devanagari' : 'latin', profileId, bookId],
      );
    },

    /** How many books (across all profiles) use this file; the PDF may only be deleted when none do. */
    async countByPath(filePath: string): Promise<number> {
      const { rows } = await db.execute('SELECT COUNT(*) AS n FROM books WHERE file_path = ?', [filePath]);
      return Number(rows[0]?.n ?? 0);
    },

    /** Deletes the row and its cached pages; returns the file path so the caller can delete the PDF. */
    async remove(profileId: string, bookId: string): Promise<string | null> {
      const book = await this.get(profileId, bookId);
      if (!book) {
        return null;
      }
      await db.execute('DELETE FROM books WHERE profile_id = ? AND id = ?', [
        profileId,
        bookId,
      ]);
      return book.filePath;
    },

    async getPageWords(
      bookId: string,
      page: number,
    ): Promise<PageWords | null> {
      const { rows } = await db.execute(
        'SELECT width, height, words_json FROM book_pages WHERE book_id = ? AND page = ?',
        [bookId, page],
      );
      const row = rows[0];
      if (!row) {
        return null;
      }
      try {
        const words = JSON.parse(String(row.words_json)) as PageWord[];
        return { width: Number(row.width), height: Number(row.height), words };
      } catch {
        // A corrupt cache entry is not worth failing the page for: recognise it again.
        return null;
      }
    },

    /** Forgets recognised words, e.g. after a book turns out to need another script's recogniser. */
    async clearPageWords(bookId: string): Promise<void> {
      await db.execute('DELETE FROM book_pages WHERE book_id = ?', [bookId]);
    },

    async savePageWords(
      bookId: string,
      page: number,
      value: PageWords,
    ): Promise<void> {
      await db.execute(
        `INSERT INTO book_pages(book_id, page, width, height, words_json) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(book_id, page) DO UPDATE SET
           width = excluded.width, height = excluded.height, words_json = excluded.words_json`,
        [bookId, page, value.width, value.height, JSON.stringify(value.words)],
      );
    },
  };
}

export type BooksRepo = ReturnType<typeof createBooksRepo>;
