/**
 * Offline copies of library videos, in the app's private files (never visible to other apps).
 * A video is only saved for good when the learner asks; everything else streams, with a small
 * disposable cache of recently played clips so a repeat play is instant.
 *
 * NOT yet exercised on a device: this uses the expo-file-system SDK 57 File/Directory API like
 * the pack installer. Verify download, listing and delete on a phone before relying on it.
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
      part.delete();
      return false;
    }
    part.move(target, { overwrite: true });
    return true;
  } catch (error) {
    if (part.exists) {
      part.delete();
    }
    throw error;
  }
}

export function savedUri(driveId: string): string | null {
  const file = fileFor(driveId);
  if (file.exists) {
    return file.uri;
  }
  const warm = warmFileFor(driveId);
  return warm.exists ? warm.uri : null;
}

// Videos the learner did not ask to save but that were played or fetched ahead of time. The OS may
// clear the cache folder at any time, which only means the next play streams again.
const WARM_DIR = 'library-warm';
const WARM_LIMIT = 60;
const warming = new Set<string>();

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
      trimWarm();
    }
  } catch {
    if (target.exists) {
      target.delete();
    }
  } finally {
    warming.delete(driveId);
  }
}

/** Warms several videos one after another, so a page of highlights never opens many connections. */
export async function warmVideos(driveIds: readonly string[]): Promise<void> {
  for (const id of driveIds) {
    await warmVideo(id);
  }
}

export type SaveResult = 'saved' | 'failed' | 'cancelled';

export async function saveVideo(driveId: string): Promise<SaveResult> {
  const target = fileFor(driveId);
  try {
    dir().create({ intermediates: true, idempotent: true });
    // Drive sent a web page (busy or too large to scan) when this is false.
    return (await downloadVideo(driveId, target)) ? 'saved' : 'failed';
  } catch {
    if (target.exists) {
      target.delete();
    }
    return 'failed';
  }
}

export function removeVideo(driveId: string): void {
  const file = fileFor(driveId);
  if (file.exists) {
    file.delete();
  }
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
  for (const id of driveIds) {
    if (shouldStop()) {
      break;
    }
    if (savedUri(id) === null && (await saveVideo(id)) === 'failed') {
      progress.failed += 1;
    }
    progress.done += 1;
    onProgress({ ...progress });
  }
  return progress;
}

/** Bytes used by saved videos, and how many there are. */
export function savedTotals(): { videos: number; bytes: number } {
  const folder = dir();
  if (!folder.exists) {
    return { videos: 0, bytes: 0 };
  }
  let videos = 0;
  let bytes = 0;
  for (const entry of folder.list()) {
    if (entry instanceof File && entry.name.endsWith('.mp4')) {
      videos += 1;
      bytes += entry.size ?? 0;
    }
  }
  return { videos, bytes };
}

export function removeAllSaved(): void {
  if (dir().exists) {
    dir().delete();
  }
  if (warmDir().exists) {
    warmDir().delete();
  }
}
