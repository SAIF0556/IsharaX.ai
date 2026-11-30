/**
 * Runs NCERT downloads with the phone's real file system, and shares their progress between the
 * "Download NCERT books?" prompt and the card in My Books. One download at a time.
 *
 * NOT yet exercised on a device: it uses the expo-file-system SDK 57 File API like the library cache.
 */
import { Directory, File, FileMode, Paths } from 'expo-file-system';
import { create } from 'zustand';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { booksNative } from '@/features/books/booksNative';
import { ncertBooks, type NcertBook, type NcertMedium } from '@/features/books/ncertCatalog';
import { downloadNcertBooks, type NcertFs, type NcertProgress, type NcertResult, type NcertStop } from '@/features/books/ncertDownload';
import { newId } from '@/lib/id';
import { errorField, log } from '@/lib/logger';
import { readOnline } from '@/lib/useOnline';

const uri = (path: string) => `${Paths.document.uri}${path}`;

export const realFs: NcertFs = {
  exists: path => new File(uri(path)).exists,
  remove: path => {
    const file = new File(uri(path));
    if (file.exists) {
      file.delete();
    }
  },
  move: async (from, to) => {
    await new File(uri(from)).move(new File(uri(to)), { overwrite: true });
  },
  header: path => {
    const handle = new File(uri(path)).open(FileMode.ReadOnly);
    try {
      return handle.readBytes(Math.min(16, handle.size ?? 0));
    } finally {
      handle.close();
    }
  },
  download: async (url, to) => {
    // Books are kept folder by folder (books/ncert/class<N>/<subject>/...): make the folders first.
    new Directory(uri(to.slice(0, to.lastIndexOf('/')))).create({ intermediates: true, idempotent: true });
    await File.downloadFileAsync(url, new File(uri(to)), { idempotent: true });
  },
};

export interface NcertState {
  /** The class being downloaded, or null. */
  klass: number | null;
  progress: NcertProgress | null;
  /** How the last run ended (cleared when a new one starts). */
  last: { klass: number; stopped?: NcertStop; failed: number } | null;
  /** Downloads the given chapters (the learner's selection); all of the class and medium when none are given. */
  start(profileId: string, klass: number, medium: NcertMedium, chosen?: readonly NcertBook[]): Promise<NcertResult | null>;
  stop(): void;
}

let stopRequested = false;

export const useNcertDownload = create<NcertState>((set, get) => ({
  klass: null,
  progress: null,
  last: null,
  async start(profileId, klass, medium, chosen) {
    if (get().klass !== null) {
      return null;
    }
    const books = chosen ? [...chosen] : ncertBooks(klass, medium);
    // Remember the selection until it is finished, so an interrupted run can be resumed.
    settings.setNcertSelection(klass, medium, books.map(b => b.driveId));
    const library = repos();
    stopRequested = false;
    set({ klass, progress: { done: 0, failed: 0, total: books.length }, last: null });
    try {
      const result = await downloadNcertBooks(
        profileId,
        klass,
        books,
        { fs: realFs, native: booksNative, repo: library.books, newId, now: Date.now, online: readOnline },
        { onProgress: progress => set({ progress }), shouldStop: () => stopRequested },
      );
      log.info('ncert.download_finished', { klass, added: result.added, failed: result.failed, stopped: result.stopped ?? 'no' });
      if (!result.stopped && result.failed === 0) {
        settings.setNcertSelection(klass, medium, []);
      }
      set({ klass: null, progress: null, last: { klass, stopped: result.stopped, failed: result.failed } });
      return result;
    } catch (error) {
      log.error('ncert.download_failed', { error: errorField(error) });
      set({ klass: null, progress: null, last: { klass, stopped: 'failing', failed: 0 } });
      return null;
    }
  },
  stop() {
    stopRequested = true;
  },
}));

/** Remember that the learner was asked about a class and medium, so choosing them again does not nag. */
export const ncertAsked = (klass: number, medium: NcertMedium): boolean => settings.getNcertAsked(klass, medium);
