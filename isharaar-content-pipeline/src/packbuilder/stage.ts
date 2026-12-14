// Publishing without a network (BE-2.8): turn verified pack directories into an upload-ready
// static-hosting tree, a signed catalog, optional signed deltas, and a dry-run upload plan.
// Nothing here talks to R2 or reads credentials. The real upload is upload.ts, run separately.
//
// Layout (matches what isharaar-mobile's httpPackSource requests, relative to the CDN base URL):
//   index.json, index.sig                         mutable, short TTL: signed catalog (CATALOG_FORMAT)
//   <pack_id>/manifest.json, manifest.sig         mutable, short TTL: the LATEST version's manifest
//   <pack_id>/v<N>/manifest.json, manifest.sig    immutable copy for version N
//   <pack_id>/v<N>/pack.db, m/<sha256>.<ext>      immutable
//   <pack_id>/v<N>/delta-from-v<M>.json + .sig    immutable, signed delta from version M
//
// Catalog field names map to the requested index vocabulary: pack_id = id, total_bytes = size,
// manifest_sha256 = sha256, min_app = minAppVersion.

import type { KeyObject } from 'node:crypto';
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  canonicalJson,
  parseSignatureEnvelope,
  signingInput,
  type PackManifest,
  type SignatureEnvelope,
} from '../pack-format/manifest.ts';
import { publicKeyFromRaw, type Signer } from '../signing/signer.ts';
import { sha256Bytes, sha256File } from '../storage/hash.ts';
import {
  buildDelta,
  assertDeltaReproduces,
  signDelta,
  applyDeltaToDir,
  type DeltaManifest,
} from './delta.ts';
import {
  CATALOG_CACHE,
  CATALOG_FORMAT,
  contentType,
  IMMUTABLE,
  verifyCatalog,
  type Catalog,
  type CatalogEntry,
} from './catalog.ts';
import { verifyPackDir } from './verify.ts';

export interface StageOptions {
  packDir: string;
  outDir: string;
  signer: Signer;
  now?: Date;
  /** Verified directory of the previous published version, to emit a delta from it. */
  previousPackDir?: string;
}

export interface StageResult {
  catalog: Catalog;
  entry: CatalogEntry;
  /** True when the catalog and the "latest" pointer moved to this version. */
  isLatest: boolean;
  delta: DeltaManifest | null;
}

async function copyInto(src: string, dest: string): Promise<void> {
  await mkdir(path.dirname(dest), { recursive: true });
  await copyFile(src, dest);
}

async function sameOrAbsent(src: string, dest: string): Promise<void> {
  const existing = await sha256File(dest).catch(() => null);
  if (!existing) return copyInto(src, dest);
  const incoming = await sha256File(src);
  if (existing.sha256 !== incoming.sha256) {
    throw new Error(`${dest} already staged with different bytes; published versions are immutable`);
  }
}

async function readStagedCatalog(
  outDir: string,
  keys: ReadonlyMap<string, KeyObject>,
): Promise<Catalog | null> {
  const index = await readFile(path.join(outDir, 'index.json')).catch(() => null);
  if (!index) return null;
  const sig = parseSignatureEnvelope(JSON.parse(await readFile(path.join(outDir, 'index.sig'), 'utf8')));
  return verifyCatalog(index, sig, keys);
}

export async function stagePack(opts: StageOptions): Promise<StageResult> {
  const { packDir, outDir, signer } = opts;
  const keys = new Map([[signer.keyId, publicKeyFromRaw(await signer.publicKeyRaw())]]);
  // Never stage something the app would refuse.
  const manifest: PackManifest = await verifyPackDir(packDir, keys);
  if (manifest.revoked) throw new Error('staging revocations is not supported yet');

  const prefix = path.join(outDir, manifest.pack_id, `v${manifest.version}`);
  for (const f of manifest.files) await sameOrAbsent(path.join(packDir, f.path), path.join(prefix, f.path));
  const manifestBytes = await readFile(path.join(packDir, 'manifest.json'));
  const manifestSha = sha256Bytes(manifestBytes);

  let delta: DeltaManifest | null = null;
  const deltas: NonNullable<CatalogEntry['deltas']> = [];
  if (opts.previousPackDir) {
    const prev = await verifyPackDir(opts.previousPackDir, keys);
    const prevSha = sha256Bytes(await readFile(path.join(opts.previousPackDir, 'manifest.json')));
    delta = buildDelta(prev, prevSha, manifest, manifestSha);
    assertDeltaReproduces(prev, delta, manifest);
    // Prove it on disk too, in a scratch dir, before anything is staged.
    const scratch = await mkdtemp(path.join(tmpdir(), 'isharaar-delta-'));
    try {
      await applyDeltaToDir(opts.previousPackDir, delta, packDir, scratch);
    } finally {
      await rm(scratch, { recursive: true, force: true });
    }
    const signed = await signDelta(delta, signer);
    const name = `delta-from-v${delta.from_version}.json`;
    const jsonFile = path.join(prefix, name);
    const staged = await readFile(jsonFile).catch(() => null);
    if (staged && !Buffer.from(staged).equals(Buffer.from(signed.bytes))) {
      throw new Error(`${name} already staged with different bytes`);
    }
    await writeFile(jsonFile, signed.bytes);
    await writeFile(
      path.join(prefix, `delta-from-v${delta.from_version}.sig`),
      canonicalJson(signed.envelope),
    );
    deltas.push({
      from_version: delta.from_version,
      path: `${manifest.pack_id}/v${manifest.version}/${name}`,
      sha256: sha256Bytes(signed.bytes),
      bytes: signed.bytes.length,
    });
  }
  for (const name of ['manifest.json', 'manifest.sig']) {
    await sameOrAbsent(path.join(packDir, name), path.join(prefix, name));
  }

  const previous = await readStagedCatalog(outDir, keys);
  const current = previous?.packs.find((p) => p.pack_id === manifest.pack_id);
  const sameVersion = current?.version === manifest.version;
  const mergedDeltas = new Map<number, NonNullable<CatalogEntry['deltas']>[number]>();
  if (sameVersion && current?.deltas) {
    for (const d of current.deltas) mergedDeltas.set(d.from_version, d);
  }
  for (const d of deltas) mergedDeltas.set(d.from_version, d);
  const sortedDeltas = [...mergedDeltas.values()].sort((a, b) => a.from_version - b.from_version);
  const entry: CatalogEntry = {
    pack_id: manifest.pack_id,
    kind: manifest.kind,
    version: manifest.version,
    min_app: manifest.min_app,
    total_bytes: manifest.total_bytes,
    manifest_sha256: manifestSha,
    ...(sortedDeltas.length ? { deltas: sortedDeltas } : {}),
  };
  // Never move a pack backwards: rollback is a signed revocation, not a downgrade.
  const isLatest = !current || current.version <= entry.version;
  const others = (previous?.packs ?? []).filter((p) => p.pack_id !== entry.pack_id);
  const packs = [...others, isLatest ? entry : current].sort((a, b) => (a.pack_id < b.pack_id ? -1 : 1));
  const now = opts.now ?? new Date();
  const catalog: Catalog = {
    format: CATALOG_FORMAT,
    generated: now.toISOString().replace(/\.\d{3}Z$/, 'Z'),
    packs,
  };

  if (isLatest) {
    for (const name of ['manifest.json', 'manifest.sig']) {
      await copyInto(path.join(packDir, name), path.join(outDir, manifest.pack_id, name));
    }
  }
  const catalogBytes = new TextEncoder().encode(canonicalJson(catalog));
  const signature = await signer.sign(signingInput('catalog', catalogBytes));
  const envelope: SignatureEnvelope = {
    alg: 'Ed25519',
    key_id: signer.keyId,
    sig: Buffer.from(signature).toString('base64'),
  };
  await writeFile(path.join(outDir, 'index.json'), catalogBytes);
  await writeFile(path.join(outDir, 'index.sig'), canonicalJson(envelope));
  return { catalog, entry, isLatest, delta };
}

// ---- dry-run upload plan ----

export interface UploadItem {
  key: string;
  bytes: number;
  sha256: string;
  contentType: string;
  cacheControl: string;
  /** Immutable objects must never be overwritten; mutable pointers are replaced in place. */
  overwrite: boolean;
}

export interface UploadPlan {
  format: 1;
  /** Items in the order they MUST be uploaded: a version is never discoverable half-uploaded. */
  items: UploadItem[];
  totals: { objects: number; bytes: number };
}

async function walk(dir: string, prefix = ''): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...(await walk(path.join(dir, e.name), rel)));
    else out.push(rel);
  }
  return out.sort();
}

/** Upload order rank: payload, then version manifests/deltas, then latest pointers, then catalog. */
function rank(key: string): number {
  if (key === 'index.json' || key === 'index.sig') return key === 'index.json' ? 5 : 6;
  const parts = key.split('/');
  if (parts.length === 2) return 4; // <pack>/manifest.{json,sig}: the latest pointer
  const name = parts.slice(2).join('/');
  if (name === 'pack.db' || name.startsWith('m/')) return 0;
  if (name.startsWith('delta-')) return 1;
  return name === 'manifest.json' ? 3 : 2; // version manifest after its .sig; both before the pointers
}

export async function planUpload(outDir: string): Promise<UploadPlan> {
  const keys = (await walk(outDir)).filter((k) => k !== 'upload-plan.json');
  const items: UploadItem[] = [];
  for (const key of keys) {
    const { sha256, bytes } = await sha256File(path.join(outDir, key));
    const mutable = key === 'index.json' || key === 'index.sig' || key.split('/').length === 2;
    items.push({
      key,
      bytes,
      sha256,
      contentType: contentType(key),
      cacheControl: mutable ? CATALOG_CACHE : IMMUTABLE,
      overwrite: mutable,
    });
  }
  items.sort((a, b) => rank(a.key) - rank(b.key) || (a.key < b.key ? -1 : 1));
  return {
    format: 1,
    items,
    totals: { objects: items.length, bytes: items.reduce((n, i) => n + i.bytes, 0) },
  };
}

export async function writeUploadPlan(outDir: string): Promise<UploadPlan> {
  const plan = await planUpload(outDir);
  await writeFile(path.join(outDir, 'upload-plan.json'), canonicalJson(plan));
  return plan;
}
