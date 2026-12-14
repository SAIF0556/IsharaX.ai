/**
 * Offline copies of library videos, in the app's private files (never visible to other apps).
 * A video is only saved for good when the learner asks; everything else streams, with a small
 * disposable cache of recently played clips so a repeat play is instant.
 *
 * NOT yet run on a device: this uses the expo-file-system SDK 57 File/Directory API like the pack
 * installer. Its logic (save, list, delete, corrupt or partial files, storage failures, cleanup) is
 * covered by Jest tests against an in-memory fake file system (`__tests__/features/libraryCache.test.ts`),
 * which cannot prove the native behaviour. Verify download, listing and delete on a phone.
 */
import { Directory, File, FileMode, Paths } from 'expo-file-system';
import { driveStreamUrl, looksLikeVideo } from '@/features/library/driveUrl';

const DIR = 'library';

function dir(): Directory {
  return new Directory(`${Paths.document.uri}${DIR}`);
}

function fileFor(driveId: string): File {
  return new File(`${Paths.document.uri}${DIR}/${driveId}.mp4`);
}

/**
 * Downloads go to `<name>.part` and are moved into place only once complete and checked, so a
 * half-written file is never mistaken for a saved video (the player would be handed it mid-download).
 */
function partFor(target: File): File {
  return new File(`${target.uri}.part`);
}

/** Deletes a file, ignoring errors: cleanup must never turn a result into an exception. */
function safeDelete(file: File): void {
  try {
    if (file.exists) {
      file.delete();
    }
  } catch {
    // Nothing more can be done; a leftover `.part` or warm file is harmless and swept later.
  }
}

/** Downloads a Drive video to `target`; false when Drive sent a web page instead of the video. */
async function downloadVideo(driveId: string, target: File): Promise<boolean> {
  const part = partFor(target);
  try {
    await File.downloadFileAsync(driveStreamUrl(driveId), part, { idempotent: true });
    const handle = part.open(FileMode.ReadOnly);
    let header: Uint8Array;
    try {
      header = handle.readBytes(Math.min(16, handle.size ?? 0));
    } finally {
      handle.close();
    }
    if (!looksLikeVideo(header)) {
      safeDelete(part);
      return false;
    }
    part.move(target, { overwrite: true });
    return true;
  } catch (error) {
    safeDelete(part);
    throw error;
  }
}

/** True for a file that is there and not empty; an empty file is a failed write and is removed. */
function usable(file: File): boolean {
  if (!file.exists) {
    return false;
  }
  if (file.size === 0) {
    safeDelete(file);
    return false;
  }
  return true;
}

/** True only for a copy the learner saved (kept until they remove it), not a disposable warm one. */
export function isSaved(driveId: string): boolean {
  return usable(fileFor(driveId));
}

/** Drive ids currently saved on disk (one directory listing, ignoring empty or `.part` files). */
export function savedIds(): Set<string> {
  const out = new Set<string>();
  try {
    const folder = dir();
    if (!folder.exists) {
      return out;
    }
    for (const entry of folder.list()) {
      if (entry instanceof File && entry.name.endsWith('.mp4') && (entry.size ?? 0) > 0) {
        out.add(entry.name.slice(0, -'.mp4'.length));
      }
    }
  } catch {
    // Missing or unreadable folder reports empty so list rendering never throws.
  }
  return out;
}

/** Where to play from on the phone: the saved copy, else a warm one, else null (stream it). */
export function savedUri(driveId: string): string | null {
  const file = fileFor(driveId);
  if (usable(file)) {
    return file.uri;
  }
  const warm = warmFileFor(driveId);
  return usable(warm) ? warm.uri : null;
}

// Videos the learner did not ask to save but that were played or fetched ahead of time. The OS may
// clear the cache folder at any time, which only means the next play streams again.
const WARM_DIR = 'library-warm';
const WARM_LIMIT = 60;
const warming = new Set<string>();
const saving = new Set<string>();

function warmDir(): Directory {
  return new Directory(`${Paths.cache.uri}${WARM_DIR}`);
}

function warmFileFor(driveId: string): File {
  return new File(`${Paths.cache.uri}${WARM_DIR}/${driveId}.mp4`);
}

/** Drops the oldest warm copies beyond the limit. */
function trimWarm(): void {
  const files = warmDir()
    .list()
    .filter((entry): entry is File => entry instanceof File && entry.name.endsWith('.mp4'))
    .sort((a, b) => (a.modificationTime ?? 0) - (b.modificationTime ?? 0));
  for (const old of files.slice(0, Math.max(0, files.length - WARM_LIMIT))) {
    old.delete();
  }
}

/**
 * Quietly downloads a video so its next play starts at once from the phone. Used after a sign has
 * played and for the first signs on a book page. One download per id at a time; failures are ignored.
 */
export async function warmVideo(driveId: string): Promise<void> {
  if (warming.has(driveId) || savedUri(driveId) !== null) {
    return;
  }
  warming.add(driveId);
  const target = warmFileFor(driveId);
  try {
    warmDir().create({ intermediates: true, idempotent: true });
    if (await downloadVideo(driveId, target)) {
      try {
        trimWarm();
      } catch {
        // Trimming is housekeeping; the video just downloaded is good and stays.
      }
    }
  } catch {
    safeDelete(target);
  } finally {
    warming.delete(driveId);
  }
}

/** Warms several videos one after another, so a page of highlights never opens many connections. */
export async function warmVideos(driveIds: readonly string[], shouldStop?: () => boolean): Promise<void> {
  for (const id of driveIds) {
    if (shouldStop?.()) {
      return;
    }
    await warmVideo(id);
  }
}

export type SaveResult = 'saved' | 'failed' | 'cancelled';

export async function saveVideo(driveId: string): Promise<SaveResult> {
  const target = fileFor(driveId);
  // A good saved copy is never replaced by a download that might fail.
  if (usable(target)) {
    return 'saved';
  }
  saving.add(driveId);
  try {
    dir().create({ intermediates: true, idempotent: true });
    // Drive sent a web page (busy or too large to scan) when this is false.
    return (await downloadVideo(driveId, target)) ? 'saved' : 'failed';
  } catch {
    safeDelete(target);
    return 'failed';
  } finally {
    saving.delete(driveId);
  }
}

/** Removes the saved copy and any warm copy, so the video is no longer on the phone. */
export function removeVideo(driveId: string): void {
  safeDelete(fileFor(driveId));
  safeDelete(warmFileFor(driveId));
}

export interface SaveProgress {
  done: number;
  failed: number;
  total: number;
}

/** Saves videos one at a time (kind to slow connections), skipping ones already on the phone. */
export async function saveMany(
  driveIds: readonly string[],
  onProgress: (p: SaveProgress) => void,
  shouldStop: () => boolean,
): Promise<SaveProgress> {
  const progress: SaveProgress = { done: 0, failed: 0, total: driveIds.length };
  removeStalePartials();
  for (const id of driveIds) {
    if (shouldStop()) {
      break;
    }
    if (!isSaved(id) && (await saveVideo(id)) === 'failed') {
      progress.failed += 1;
    }
    progress.done += 1;
    onProgress({ ...progress });
  }
  return progress;
}

/** Bytes used by saved videos, and how many there are. */
export function savedTotals(): { videos: number; bytes: number } {
  let videos = 0;
  let bytes = 0;
  try {
    const folder = dir();
    if (!folder.exists) {
      return { videos: 0, bytes: 0 };
    }
    for (const entry of folder.list()) {
      // Empty files are failed writes, not videos.
      if (entry instanceof File && entry.name.endsWith('.mp4') && (entry.size ?? 0) > 0) {
        videos += 1;
        bytes += entry.size ?? 0;
      }
    }
  } catch {
    // An unreadable folder reports what was counted so far rather than breaking the settings screen.
  }
  return { videos, bytes };
}

/** Deletes `.part` files left by a download that was interrupted (app killed, phone out of space). */
export function removeStalePartials(): void {
  const entries: Array<[Directory, ReadonlySet<string>]> = [
    [dir(), saving],
    [warmDir(), warming],
  ];
  for (const [folder, active] of entries) {
    try {
      if (!folder.exists) {
        continue;
      }
      for (const entry of folder.list()) {
        if (entry instanceof File && entry.name.endsWith('.part')) {
          const id = entry.name.endsWith('.mp4.part') ? entry.name.slice(0, -'.mp4.part'.length) : '';
          if (id && active.has(id)) {
            continue;
          }
          safeDelete(entry);
        }
      }
    } catch {
      // Best effort.
    }
  }
}

export function removeAllSaved(): void {
  for (const folder of [dir(), warmDir()]) {
    try {
      if (folder.exists) {
        folder.delete();
      }
    } catch {
      // Keep going: the other folder should still be cleared.
    }
  }
}
