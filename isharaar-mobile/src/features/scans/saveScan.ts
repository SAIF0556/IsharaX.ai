/**
 * Saving a still page from the scanner to "My scans" (migration 011).
 *
 * Privacy (decided): the app never stores camera pictures. A held camera picture is saved as its
 * recognised words and their boxes only. A gallery photo is the learner's own, so a private copy
 * of it is kept (`scans/<uuid>.jpg`) with its words, and reopening it never needs OCR again.
 */
import type { PageWord } from '@/data/repositories/booksRepo';
import type { SavedScansRepo } from '@/data/repositories/savedScansRepo';
import type { ScanScript } from '@/lib/lemmatiser/script';

/** A still page the scanner hands over to be saved. */
export type ScanToSave = {
  /** The saved scan to update instead, when this page was saved before and its words were read again. */
  id?: string;
  script: ScanScript;
  /** In reading order, in the page's own space (the photo's pixels, or the preview's dp). */
  words: readonly PageWord[];
  width: number;
  height: number;
} & (
  | { kind: 'camera' }
  | {
      kind: 'photo';
      /** The scanner's cache copy of the picked photo (absolute path). */
      imagePath: string;
    }
);

const TITLE_WORDS = 5;
const TITLE_CHARS = 40;

/** A first name for a scan: its first few words, as printed, without stray punctuation. */
export function defaultScanTitle(words: readonly PageWord[]): string {
  const picked: string[] = [];
  for (const { text } of words) {
    const clean = text.replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, '');
    if (clean.length > 0) {
      picked.push(clean);
    }
    if (picked.length >= TITLE_WORDS) {
      break;
    }
  }
  const title = picked.join(' ');
  return title.length > TITLE_CHARS ? `${title.slice(0, TITLE_CHARS - 1).trimEnd()}…` : title;
}

export interface SaveScanDeps {
  repo: Pick<SavedScansRepo, 'create' | 'setWords'>;
  /** Keeps the picked photo as a saved scan; resolves its path relative to the private files directory. */
  keepImage(path: string): Promise<string>;
  deleteImage(path: string): Promise<void>;
  newId(): string;
  now(): number;
}

/**
 * Saves a still page and resolves the saved scan's id. A page saved before is updated in place
 * (its photo is already kept). If the row cannot be written, a photo copy just made is deleted.
 */
export async function saveScan(profileId: string, scan: ScanToSave, deps: SaveScanDeps): Promise<string> {
  const words = { width: scan.width, height: scan.height, script: scan.script, words: scan.words };
  if (scan.id) {
    await deps.repo.setWords(profileId, scan.id, words);
    return scan.id;
  }
  const id = deps.newId();
  const imagePath = scan.kind === 'photo' ? await deps.keepImage(scan.imagePath) : null;
  try {
    await deps.repo.create({
      id,
      profileId,
      kind: scan.kind,
      imagePath,
      ...words,
      title: defaultScanTitle(scan.words),
      now: deps.now(),
    });
  } catch (error) {
    if (imagePath) {
      await deps.deleteImage(imagePath).catch(() => undefined);
    }
    throw error;
  }
  return id;
}
