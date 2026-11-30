// Delta updates (BE-2.8): the smallest signed description of how to get from a published pack
// version to a newer one. Media files are content-addressed (m/<sha256>.<ext>), so in practice a
// delta is "fetch the new pack.db and any new media; delete media no longer referenced".
//
// The delta document is signed (domain-separated, see SIGNING_CONTEXT.delta) and binds both
// manifests by SHA-256. A client that applies it MUST end with a file set identical to the
// signed target manifest, then verify that manifest's own signature as for a full install.
// If anything fails the client falls back to a full install, so a delta is only an optimisation.

import type { KeyObject } from 'node:crypto';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import {
  canonicalJson,
  ManifestError,
  PACK_ID,
  parseManifest,
  signingInput,
  type ManifestFile,
  type PackManifest,
  type SignatureEnvelope,
} from '../pack-format/manifest.ts';
import { verifyEd25519, type Signer } from '../signing/signer.ts';
import { sha256Bytes, sha256File } from '../storage/hash.ts';

export const DELTA_FORMAT = 1;

export interface DeltaManifest {
  format: typeof DELTA_FORMAT;
  pack_id: string;
  from_version: number;
  to_version: number;
  from_manifest_sha256: string;
  to_manifest_sha256: string;
  /** Files to download: new paths, or paths whose hash changed (pack.db). Sorted by path. */
  add: ManifestFile[];
  /** Paths present in the old pack and absent from the new one. Sorted. */
  remove: string[];
  /** Number of files carried over from the old pack unchanged. */
  unchanged: number;
  /** Bytes the client downloads: sum of `add`, excluding the new manifest files. */
  download_bytes: number;
  /** Bytes of a full install of the target, for the client's "is a delta worth it" check. */
  full_bytes: number;
}

export class DeltaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DeltaError';
  }
}

const byPath = (a: { path: string }, b: { path: string }) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0);

/** Pure: compute the delta between two verified manifests. */
export function buildDelta(
  from: PackManifest,
  fromManifestSha256: string,
  to: PackManifest,
  toManifestSha256: string,
): DeltaManifest {
  if (from.pack_id !== to.pack_id) throw new DeltaError('delta must stay within one pack_id');
  if (from.revoked || to.revoked) throw new DeltaError('no delta from or to a revocation');
  if (from.version >= to.version) throw new DeltaError('delta must go to a higher version');
  const old = new Map(from.files.map((f) => [f.path, f]));
  const next = new Map(to.files.map((f) => [f.path, f]));
  const add = to.files.filter((f) => old.get(f.path)?.sha256 !== f.sha256).sort(byPath);
  const remove = from.files
    .filter((f) => !next.has(f.path))
    .map((f) => f.path)
    .sort();
  return {
    format: DELTA_FORMAT,
    pack_id: to.pack_id,
    from_version: from.version,
    to_version: to.version,
    from_manifest_sha256: fromManifestSha256,
    to_manifest_sha256: toManifestSha256,
    add,
    remove,
    unchanged: to.files.length - add.length,
    download_bytes: add.reduce((n, f) => n + f.bytes, 0),
    full_bytes: to.total_bytes,
  };
}

/** Pure: the file list a client holds after applying `delta` to `oldFiles`. */
export function applyDeltaToFiles(oldFiles: readonly ManifestFile[], delta: DeltaManifest): ManifestFile[] {
  const files = new Map(oldFiles.map((f) => [f.path, f]));
  for (const p of delta.remove) {
    if (!files.delete(p)) throw new DeltaError(`delta removes ${p}, which the old pack does not have`);
  }
  for (const f of delta.add) files.set(f.path, f);
  return [...files.values()].sort(byPath);
}

/** Pure check: applying the delta to the old manifest reproduces the new manifest's file hashes. */
export function assertDeltaReproduces(from: PackManifest, delta: DeltaManifest, to: PackManifest): void {
  const result = applyDeltaToFiles(from.files, delta);
  const expected = to.files;
  const same =
    result.length === expected.length &&
    result.every((f, i) => {
      const e = expected[i]!;
      return f.path === e.path && f.sha256 === e.sha256 && f.bytes === e.bytes;
    });
  if (!same) throw new DeltaError('applying the delta does not reproduce the target pack files');
}

export function parseDelta(input: unknown): DeltaManifest {
  const fail = (m: string): never => {
    throw new ManifestError(`delta: ${m}`);
  };
  if (typeof input !== 'object' || input === null || Array.isArray(input)) fail('must be an object');
  const d = input as Record<string, unknown>;
  const keys = [
    'add',
    'format',
    'from_manifest_sha256',
    'from_version',
    'full_bytes',
    'pack_id',
    'remove',
    'to_manifest_sha256',
    'to_version',
    'unchanged',
    'download_bytes',
  ];
  for (const k of Object.keys(d)) if (!keys.includes(k)) fail(`unknown field "${k}"`);
  if (d.format !== DELTA_FORMAT) fail('unsupported format');
  if (typeof d.pack_id !== 'string' || !PACK_ID.test(d.pack_id)) fail('invalid pack_id');
  const int = (v: unknown, name: string, min = 0): number => {
    if (typeof v !== 'number' || !Number.isSafeInteger(v) || v < min) fail(`${name} invalid`);
    return v as number;
  };
  const from = int(d.from_version, 'from_version', 1);
  const to = int(d.to_version, 'to_version', 1);
  if (from >= to) fail('from_version must be lower than to_version');
  for (const k of ['from_manifest_sha256', 'to_manifest_sha256'] as const) {
    if (typeof d[k] !== 'string' || !/^[0-9a-f]{64}$/.test(d[k])) fail(`${k} invalid`);
  }
  if (!Array.isArray(d.add) || !Array.isArray(d.remove)) fail('add and remove must be arrays');
  // Reuse the manifest's per-file rules (path shape, hash binding, sorting) via a probe manifest;
  // pack.db is injected when absent only to satisfy the manifest's "must include pack.db" rule.
  const addIn = d.add as ManifestFile[];
  const hasDb = addIn.some((f) => f.path === 'pack.db');
  const probeFiles = (
    hasDb ? [...addIn] : [...addIn, { path: 'pack.db', sha256: '0'.repeat(64), bytes: 1 }]
  ).sort(byPath);
  const probe = parseManifest({
    format: 1,
    pack_id: d.pack_id,
    kind: 'chapter',
    version: 2,
    prev_version: 1,
    min_app: '0.0.0',
    created: '2000-01-01T00:00:00Z',
    revoked: false,
    reviewers: {},
    files: probeFiles,
    total_bytes: probeFiles.reduce((n, f) => n + f.bytes, 0),
  });
  const add = probe.files.filter((f) => addIn.some((a) => a.path === f.path));
  const remove = d.remove as unknown[];
  if (!remove.every((p, i) => typeof p === 'string' && (i === 0 || p > (remove[i - 1] as string))))
    fail('remove must be sorted strings');
  return {
    format: DELTA_FORMAT,
    pack_id: d.pack_id as string,
    from_version: from,
    to_version: to,
    from_manifest_sha256: d.from_manifest_sha256 as string,
    to_manifest_sha256: d.to_manifest_sha256 as string,
    add,
    remove: remove as string[],
    unchanged: int(d.unchanged, 'unchanged'),
    download_bytes: int(d.download_bytes, 'download_bytes'),
    full_bytes: int(d.full_bytes, 'full_bytes', 1),
  };
}

export async function signDelta(
  delta: DeltaManifest,
  signer: Signer,
): Promise<{ bytes: Uint8Array; envelope: SignatureEnvelope }> {
  const bytes = new TextEncoder().encode(canonicalJson(delta));
  const sig = await signer.sign(signingInput('delta', bytes));
  return {
    bytes,
    envelope: { alg: 'Ed25519', key_id: signer.keyId, sig: Buffer.from(sig).toString('base64') },
  };
}

/** What a client does first: signature over the raw bytes, then parse. */
export function verifyDelta(
  bytes: Uint8Array,
  envelope: SignatureEnvelope,
  trustedKeys: ReadonlyMap<string, KeyObject>,
): DeltaManifest {
  const key = trustedKeys.get(envelope.key_id);
  if (!key) throw new DeltaError(`delta signed with untrusted key ${envelope.key_id}`);
  if (!verifyEd25519(key, signingInput('delta', bytes), Buffer.from(envelope.sig, 'base64'))) {
    throw new DeltaError('delta signature does not verify');
  }
  return parseDelta(JSON.parse(new TextDecoder().decode(bytes)));
}

/**
 * End-to-end check on disk. Starts from the old pack directory, takes only the files the delta
 * names from `newPackDir` (standing in for the CDN), writes the result to `outDir`, and proves
 * every resulting file hashes to the new manifest. Returns the reconstructed file list.
 */
export async function applyDeltaToDir(
  oldPackDir: string,
  delta: DeltaManifest,
  newPackDir: string,
  outDir: string,
): Promise<ManifestFile[]> {
  const oldManifestBytes = await readFile(path.join(oldPackDir, 'manifest.json'));
  if (sha256Bytes(oldManifestBytes) !== delta.from_manifest_sha256) {
    throw new DeltaError('installed pack is not the version this delta starts from');
  }
  const oldManifest = parseManifest(JSON.parse(oldManifestBytes.toString('utf8')));
  const newManifestBytes = await readFile(path.join(newPackDir, 'manifest.json'));
  if (sha256Bytes(newManifestBytes) !== delta.to_manifest_sha256) {
    throw new DeltaError('target manifest does not match the delta');
  }
  const newManifest = parseManifest(JSON.parse(newManifestBytes.toString('utf8')));
  const files = applyDeltaToFiles(oldManifest.files, delta);

  const addPaths = new Set(delta.add.map((f) => f.path));
  for (const f of files) {
    const source = path.join(addPaths.has(f.path) ? newPackDir : oldPackDir, f.path);
    const actual = await sha256File(source).catch(() => null);
    if (!actual || actual.sha256 !== f.sha256 || actual.bytes !== f.bytes) {
      throw new DeltaError(`hash mismatch for ${f.path} while applying delta`);
    }
    const target = path.join(outDir, f.path);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(source, target);
  }
  assertDeltaReproduces(oldManifest, delta, newManifest);
  for (const name of ['manifest.json', 'manifest.sig']) {
    await copyFile(path.join(newPackDir, name), path.join(outDir, name));
  }
  return files;
}
