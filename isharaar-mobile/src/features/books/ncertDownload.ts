/**
 * Downloads a class's NCERT textbooks into My Books, one PDF at a time.
 *
 * Each PDF goes to `books/ncert-<driveId>.pdf.part`, is checked to be a PDF, renamed, measured by the
 * native books module and recorded in the learner's books. Books already in My Books are skipped, and a
 * file already on the phone is registered without downloading it again, so a stopped or failed run
 * simply continues the next time. The work is written against small interfaces so it can be tested
 * without a phone (see ncertStore.ts for the real ones).
 */
import type { BooksRepo } from '@/data/repositories/booksRepo';
import { bundledPathFor, looksLikePdf, ncertPath, ncertUrl, type NcertBook } from '@/features/books/ncertCatalog';

export interface NcertFs {
  /** Paths are relative to the app's files directory, like the books module's. */
  exists(path: string): boolean;
  remove(path: string): void;
  /** Replaces the target if it exists. */
  move(from: string, to: string): Promise<void>;
  /** The first bytes of the file. */
  header(path: string): Uint8Array;
  download(url: string, to: string, signal?: AbortSignal): Promise<void>;
}

export interface NcertDeps {
  fs: NcertFs;
  native: {
    describePdf(path: string): Promise<{ pageCount: number; sizeBytes: number }>;
    getFreeBytes(): number;
  };
  repo: Pick<BooksRepo, 'list' | 'create' | 'setLang' | 'remove' | 'countByPath'>;
  newId(): string;
  now(): number;
  online(): boolean;
}

export interface NcertProgress {
  /** Books finished or already there. */
  done: number;
  failed: number;
  total: number;
}

export type NcertStop = 'offline' | 'noSpace' | 'cancelled' | 'failing';

export interface NcertResult extends NcertProgress {
  added: number;
  stopped?: NcertStop;
}

/** The folder shown in My Books: the book's subject ("Mathematics"), whatever the book's own title is. */
export const folderLabel = (book: Pick<NcertBook, 'title' | 'subject'>): string => book.subject.trim() || book.title.split(' – ')[0]?.trim() || 'NCERT';

/** Free space to leave on the phone after the download. */
export const KEEP_FREE_BYTES = 200 * 1024 * 1024;
const ATTEMPTS = 2;
const GIVE_UP_AFTER = 3;

async function fetchPdf(fs: NcertFs, klass: number, book: NcertBook, signal?: AbortSignal): Promise<boolean> {
  const final = ncertPath(klass, book);
  const part = `${final}.part`;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    if (signal?.aborted) {
      fs.remove(part);
      return false;
    }
    try {
      fs.remove(part);
      await fs.download(ncertUrl(book.driveId), part, signal);
      if (signal?.aborted || !looksLikePdf(fs.header(part))) {
        // Drive sent a web page (not shared, or too many downloads), not the book.
        fs.remove(part);
        if (signal?.aborted) {
          return false;
        }
        continue;
      }
      await fs.move(part, final);
      return true;
    } catch {
      fs.remove(part);
      if (signal?.aborted) {
        return false;
      }
    }
  }
  return false;
}

export async function downloadNcertBooks(
  profileId: string,
  klass: number,
  books: readonly NcertBook[],
  deps: NcertDeps,
  hooks: { onProgress?: (p: NcertProgress) => void; shouldStop?: () => boolean; signal?: AbortSignal } = {},
): Promise<NcertResult> {
  const { fs, native, repo } = deps;
  const stoppedByUser = () => Boolean(hooks.shouldStop?.() || hooks.signal?.aborted);
  const total = books.length;
  const registered = new Set((await repo.list(profileId)).map(b => b.filePath));
  // A textbook that ships inside the app is already in My Books under its own file: do not add it twice.
  const have = (b: NcertBook) => registered.has(ncertPath(klass, b)) || registered.has(bundledPathFor(b.file));
  const result: NcertResult = { done: books.filter(have).length, failed: 0, total, added: 0 };
  const todo = books.filter(b => !have(b));
  hooks.onProgress?.({ ...result });
  if (todo.length === 0) {
    return result;
  }
  if (!deps.online() && todo.some(b => !fs.exists(ncertPath(klass, b)))) {
    return { ...result, stopped: 'offline' };
  }
  const needed = todo.filter(b => !fs.exists(ncertPath(klass, b))).reduce((s, b) => s + b.bytes, 0);
  if (needed + KEEP_FREE_BYTES > native.getFreeBytes()) {
    return { ...result, stopped: 'noSpace' };
  }

  let streak = 0;
  for (const book of todo) {
    if (stoppedByUser()) {
      return { ...result, stopped: 'cancelled' };
    }
    const path = ncertPath(klass, book);
    const alreadyOnDisk = fs.exists(path);
    if (!alreadyOnDisk && !deps.online()) {
      return { ...result, stopped: 'offline' };
    }
    let ok = alreadyOnDisk || (await fetchPdf(fs, klass, book, hooks.signal));
    if (!ok) {
      if (stoppedByUser()) {
        return { ...result, stopped: 'cancelled' };
      }
      if (!deps.online()) {
        return { ...result, stopped: 'offline' };
      }
    }
    if (ok) {
      let createdId: string | null = null;
      try {
        const info = await native.describePdf(path);
        const id = deps.newId();
        await repo.create({
          id,
          profileId,
          fileName: book.title,
          folder: folderLabel(book),
          filePath: path,
          pageCount: info.pageCount,
          sizeBytes: info.sizeBytes,
          lang: book.lang === 'en' ? 'en' : 'other',
          now: deps.now(),
        });
        createdId = id;
        if (book.lang === 'hi') {
          await repo.setLang(profileId, id, 'hi');
        }
      } catch {
        if (createdId) {
          try {
            await repo.remove(profileId, createdId);
          } catch {
            // Best-effort cleanup before checking whether any profile still references the file.
          }
        }
        // Not a readable PDF or DB registration failed: keep any shared file still used by another profile.
        if ((await repo.countByPath(path)) === 0) {
          fs.remove(path);
        }
        ok = false;
      }
    }
    if (ok) {
      result.done++;
      result.added++;
      streak = 0;
    } else {
      result.failed++;
      if (++streak >= GIVE_UP_AFTER) {
        hooks.onProgress?.({ ...result });
        return { ...result, stopped: 'failing' };
      }
    }
    hooks.onProgress?.({ ...result });
  }
  return result;
}
