/**
 * Verified, atomic chapter pack install and removal (Frontend Tech Doc FE-3.1, FE-3.2).
 *
 * The phone-side pieces (file system, HTTP with Range/ETag, reading pack.db) are injected, so
 * the trust rules below run unchanged in unit tests and on the device:
 *
 *   manifest + signature  ->  verify (signature, rollback, revocation)
 *   -> size/space/network policy  ->  download each file into /packs/.staging/<id>
 *   -> hash every file BEFORE install  ->  rename into /packs/<id>  ->  register
 *
 * A pack is either fully verified and installed, or not installed at all. A failure leaves
 * the previous version (if any) exactly as it was.
 */
import type { PackManifest } from '@/data/content/pack-format';
import type { PacksRepo } from '@/data/repositories/packsRepo';
import {
  createFileVerifier,
  manifestEntry,
  PackVerifyError,
  toHex,
  verifyManifest,
  type PinnedKey,
} from '@/data/packs/verify';
import { sha256 } from '@noble/hashes/sha2.js';
import {
  canDownload,
  planEviction,
  type DownloadDecision,
  type NetworkKind,
} from '@/features/packs/storagePolicy';

export const PACKS_DIR = 'packs';
export const STAGING_DIR = `${PACKS_DIR}/.staging`;

export interface PackFs {
  exists(path: string): Promise<boolean>;
  mkdirp(path: string): Promise<void>;
  /** Moves a file or directory. The destination must not exist. */
  rename(from: string, to: string): Promise<void>;
  /** Removes a file or directory tree; a missing path is fine. */
  remove(path: string): Promise<void>;
  /** Copies a file; the destination is replaced if it exists. */
  copy(from: string, to: string): Promise<void>;
  /** Streams the file in chunks so large clips are never held in memory. */
  readChunks(path: string): AsyncIterable<Uint8Array>;
  freeBytes(): Promise<number>;
}

export interface PackSource {
  /** Small documents: manifest.json and manifest.sig. */
  fetchSmall(packId: string, name: 'manifest.json' | 'manifest.sig'): Promise<Uint8Array>;
  /**
   * Downloads one pack file to `destPath`. Implementations resume with HTTP Range and
   * validate the ETag; they must throw on failure and never leave a file they believe is
   * complete when it is not.
   */
  downloadFile(packId: string, version: number, file: { path: string; bytes: number }, destPath: string): Promise<void>;
}

export interface PackChapterData {
  subject: string | null;
  chapter: number | null;
  /** Word IDs in teaching order. */
  words: string[];
  story: { video: string; durationMs: number; signerId: string | null } | null;
}

export interface InstallDeps {
  fs: PackFs;
  source: PackSource;
  repo: Pick<PacksRepo, 'get' | 'list' | 'register' | 'remove'>;
  pinnedKeys: readonly PinnedKey[];
  appVersion: string;
  now: () => number;
  network: () => NetworkKind;
  wifiOnly: () => boolean;
  limitBytes: () => number;
  /** Packs whose Chain Card is on screen right now. */
  inUse: () => ReadonlySet<string>;
  /** Reads subject/chapter/word order/story from the verified pack.db in `dir`. */
  readChapterData(dir: string): Promise<PackChapterData>;
  onProgress?: (done: number, total: number) => void;
}

export type InstallResult =
  | { kind: 'installed'; packId: string; version: number; evicted: string[] }
  | { kind: 'removed'; packId: string }
  | { kind: 'blocked'; reason: Extract<DownloadDecision, { allowed: false }>['reason'] };

const join = (...parts: string[]) => parts.join('/');

async function hashFile(fs: PackFs, path: string, entry: { path: string; sha256: string; bytes: number }): Promise<boolean> {
  const verifier = createFileVerifier(entry);
  try {
    for await (const chunk of fs.readChunks(path)) {
      verifier.update(chunk);
    }
    verifier.finish();
    return true;
  } catch (error) {
    if (error instanceof PackVerifyError) {
      return false;
    }
    throw error;
  }
}

/**
 * Recovers from a crash between moving an old live pack to `.old-<id>` and promoting the new
 * staging directory to `<id>`. Call before installing and on housekeeping when installs are wired.
 */
export async function recoverInterruptedInstalls(
  fs: Pick<PackFs, 'exists' | 'rename' | 'remove'>,
  repo: Pick<PacksRepo, 'list'>,
): Promise<void> {
  for (const pack of await repo.list()) {
    const live = join(PACKS_DIR, pack.id);
    const previous = join(PACKS_DIR, `.old-${pack.id}`);
    if (await fs.exists(previous)) {
      if (await fs.exists(live)) {
        await fs.remove(previous);
      } else {
        await fs.rename(previous, live);
      }
    }
  }
}

export async function installPack(packId: string, deps: InstallDeps): Promise<InstallResult> {
  const { fs, source, repo } = deps;
  await recoverInterruptedInstalls(fs, repo);
  const [manifestBytes, signatureBytes] = await Promise.all([
    source.fetchSmall(packId, 'manifest.json'),
    source.fetchSmall(packId, 'manifest.sig'),
  ]);
  const installed = await repo.get(packId);
  const verified = verifyManifest({
    manifestBytes,
    signatureBytes,
    pinnedKeys: deps.pinnedKeys,
    appVersion: deps.appVersion,
    expectedPackId: packId,
    installed: installed ? { packId, version: installed.version } : null,
  });

  if (verified.kind === 'revoke') {
    await fs.remove(join(PACKS_DIR, packId));
    await repo.remove(packId);
    return { kind: 'removed', packId };
  }

  const { manifest } = verified;
  const decision = canDownload({
    network: deps.network(),
    wifiOnly: deps.wifiOnly(),
    packBytes: manifest.total_bytes,
    freeBytes: await fs.freeBytes(),
  });
  if (!decision.allowed) {
    return { kind: 'blocked', reason: decision.reason };
  }

  const staging = join(STAGING_DIR, packId);
  await fs.mkdirp(join(staging, 'm'));
  await downloadAndVerify(manifest, staging, deps);

  // Make room first: the new pack must fit under the limit without evicting itself.
  const others = (await repo.list()).filter(p => p.id !== packId);
  const plan = planEviction({
    installed: others,
    incomingBytes: manifest.total_bytes,
    limitBytes: deps.limitBytes(),
    inUse: deps.inUse(),
  });

  const live = join(PACKS_DIR, packId);
  const previous = join(PACKS_DIR, `.old-${packId}`);
  const hadPrevious = await fs.exists(live);
  if (hadPrevious) {
    await fs.remove(previous);
    await fs.rename(live, previous);
  }
  try {
    await fs.rename(staging, live);
    const data = await deps.readChapterData(live);
    await repo.register({
      id: packId,
      kind: manifest.kind,
      subject: data.subject,
      chapter: data.chapter,
      version: manifest.version,
      sizeBytes: manifest.total_bytes,
      manifestSha256: toHex(sha256(manifestBytes)),
      now: deps.now(),
      words: data.words,
      story: data.story,
    });
  } catch (error) {
    // Roll back to exactly what was there before.
    await fs.remove(live);
    if (hadPrevious) {
      await fs.rename(previous, live);
    }
    throw error;
  }
  if (hadPrevious) {
    await fs.remove(previous);
  }
  for (const id of plan.evict) {
    await fs.remove(join(PACKS_DIR, id));
    await repo.remove(id);
  }
  return { kind: 'installed', packId, version: manifest.version, evicted: plan.evict };
}

async function downloadAndVerify(manifest: PackManifest, staging: string, deps: InstallDeps): Promise<void> {
  const { fs, source } = deps;
  let done = 0;
  for (const file of manifest.files) {
    const entry = manifestEntry(manifest, file.path);
    const dest = join(staging, file.path);
    // A file left by an interrupted install is reused only if it verifies completely.
    const reusable = (await fs.exists(dest)) && (await hashFile(fs, dest, entry));
    // Clips are content-addressed, so a clip the installed version already holds is copied from
    // disk (after hashing it again) instead of downloaded: an update fetches only what changed.
    const local = reusable ? false : await copyFromInstalled(manifest.pack_id, file.path, dest, entry, deps);
    if (!reusable && !local) {
      await fs.remove(dest);
      await source.downloadFile(manifest.pack_id, manifest.version, file, dest);
      if (!(await hashFile(fs, dest, entry))) {
        await fs.remove(dest);
        throw new PackVerifyError('file-hash', `${file.path} failed verification after download`);
      }
    }
    done += 1;
    deps.onProgress?.(done, manifest.files.length);
  }
}

async function copyFromInstalled(
  packId: string,
  path: string,
  dest: string,
  entry: { path: string; sha256: string; bytes: number },
  deps: InstallDeps,
): Promise<boolean> {
  if (!path.startsWith('m/')) {
    return false;
  }
  const installed = join(PACKS_DIR, packId, path);
  const { fs } = deps;
  if (!(await fs.exists(installed))) {
    return false;
  }
  await fs.copy(installed, dest);
  if (await hashFile(fs, dest, entry)) {
    return true;
  }
  await fs.remove(dest);
  return false;
}

/** Removes a pack the learner no longer wants. Protected packs cannot be deleted this way. */
export async function deletePack(packId: string, deps: Pick<InstallDeps, 'fs' | 'repo' | 'inUse'>): Promise<boolean> {
  const row = await deps.repo.get(packId);
  if (!row || row.protected || deps.inUse().has(packId)) {
    return false;
  }
  await deps.fs.remove(join(PACKS_DIR, packId));
  await deps.repo.remove(packId);
  return true;
}
