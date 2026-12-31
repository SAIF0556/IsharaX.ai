/**
 * Opening a saved scan. Its words were saved with it, so it opens without OCR. If they cannot be
 * read back, a photo scan is read again from its kept copy (and saved again); a camera scan kept
 * no picture, so it cannot be.
 */
import type { PageWord } from '@/data/repositories/booksRepo';
import type { SavedScan, SavedScansRepo } from '@/data/repositories/savedScansRepo';
import type { ScanScript } from '@/lib/lemmatiser/script';

export type OpenedScan =
  | { status: 'missing' }
  | {
      status: 'ready';
      scan: SavedScan;
      words: readonly PageWord[];
      /** The kept photo's absolute path; null for a camera scan. */
      imagePath: string | null;
    };

export interface LoadSavedScanDeps {
  repo: Pick<SavedScansRepo, 'get' | 'setWords'>;
  recognize(imagePath: string, script: ScanScript): Promise<ReadonlyArray<PageWord>>;
  /** Absolute path of a photo kept as `scans/<uuid>.jpg`. */
  imageFile(relative: string): string;
}

export async function loadSavedScan(profileId: string, id: string, deps: LoadSavedScanDeps): Promise<OpenedScan> {
  const scan = await deps.repo.get(profileId, id);
  if (!scan) {
    return { status: 'missing' };
  }
  const imagePath = scan.kind === 'photo' && scan.imagePath ? deps.imageFile(scan.imagePath) : null;
  if (scan.words) {
    return { status: 'ready', scan, words: scan.words, imagePath };
  }
  if (!imagePath) {
    return { status: 'missing' };
  }
  const words = (await deps.recognize(imagePath, scan.script)).map(({ text, x, y, width, height }) => ({ text, x, y, width, height }));
  await deps.repo.setWords(profileId, id, { width: scan.width, height: scan.height, script: scan.script, words });
  return { status: 'ready', scan: { ...scan, words }, words, imagePath };
}
