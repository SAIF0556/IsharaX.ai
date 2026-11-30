// Publish a built pack to the packs bucket (BE-2.8): upload every file of a verified pack under
// packs/<pack_id>/<version>/, then update the signed catalog the app reads to discover packs.
//
// Layout and rules (see isharaar-infra modules/content-storage):
//   packs/<pack_id>/<version>/manifest.json, manifest.sig, pack.db, m/<sha256>.<ext>
//       immutable: never overwritten, long-cache. Uploaded media first, manifest last, so a
//       half-published version is never discoverable.
//   catalog/index.json + catalog/index.sig
//       mutable, short TTL. Lists the latest version of every pack and is signed with the same
//       key as manifests (domain-separated, so a manifest signature can never pass as a catalog).

import type { KeyObject } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  canonicalJson,
  signingInput,
  type PackManifest,
  type SignatureEnvelope,
} from '../pack-format/manifest.ts';
import type { Signer } from '../signing/signer.ts';
import { publicKeyFromRaw, verifyEd25519 } from '../signing/signer.ts';
import { sha256Bytes } from '../storage/hash.ts';
import { ObjectExistsError, type ObjectStore } from '../storage/object-store.ts';
import { verifyPackDir } from './verify.ts';

export const CATALOG_FORMAT = 1;
export const IMMUTABLE = 'public, max-age=31536000, immutable';
export const CATALOG_CACHE = 'public, max-age=300';

export interface CatalogEntry {
  pack_id: string;
  kind: string;
  version: number;
  min_app: string;
  total_bytes: number;
  /** SHA-256 of manifest.json, so a client can detect a stale cached manifest. */
  manifest_sha256: string;
  /** Optional (staged catalogs): deltas that bring an older version up to this one. */
  deltas?: { from_version: number; path: string; sha256: string; bytes: number }[];
}

export interface Catalog {
  format: number;
  generated: string;
  packs: CatalogEntry[];
}

export interface PublishResult {
  uploaded: number;
  alreadyPublished: number;
  catalog: Catalog;
}

export function contentType(file: string): string {
  if (file.endsWith('.mp4')) return 'video/mp4';
  if (file.endsWith('.webp')) return 'image/webp';
  if (file.endsWith('.json')) return 'application/json';
  if (file.endsWith('.sig')) return 'application/json';
  return 'application/octet-stream';
}

async function upload(
  store: ObjectStore,
  key: string,
  file: string,
  expectedBytes: number,
): Promise<'uploaded' | 'existing'> {
  const existing = await store.head(key);
  // Re-running a publish must be safe: an identical object already there counts as done.
  if (existing) {
    if (existing.bytes !== expectedBytes) {
      throw new ObjectExistsError(`${key} (size ${existing.bytes}, expected ${expectedBytes})`);
    }
    return 'existing';
  }
  await store.putFile(key, file, { contentType: contentType(key), cacheControl: IMMUTABLE, noOverwrite: true });
  return 'uploaded';
}

export async function readCatalog(store: ObjectStore): Promise<Catalog | null> {
  if (!(await store.head('catalog/index.json'))) return null;
  const dir = await mkdtemp(path.join(tmpdir(), 'isharaar-catalog-'));
  try {
    const file = path.join(dir, 'index.json');
    await store.getToFile('catalog/index.json', file);
    return JSON.parse(await readFile(file, 'utf8')) as Catalog;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** Verifies a catalog's signature before trusting its contents, the way a client must. */
export function verifyCatalog(
  catalogBytes: Uint8Array,
  envelope: SignatureEnvelope,
  trustedKeys: ReadonlyMap<string, KeyObject>,
): Catalog {
  const key = trustedKeys.get(envelope.key_id);
  if (!key) throw new Error(`catalog signed with untrusted key ${envelope.key_id}`);
  const ok = verifyEd25519(key, signingInput('catalog', catalogBytes), Buffer.from(envelope.sig, 'base64'));
  if (!ok) throw new Error('catalog signature does not verify');
  return JSON.parse(new TextDecoder().decode(catalogBytes)) as Catalog;
}

export async function publishPack(
  packDir: string,
  store: ObjectStore,
  signer: Signer,
  now: Date = new Date(),
): Promise<PublishResult> {
  // Never publish something the app would refuse: verify against our own signing key first.
  const publicKey = await signer.publicKeyRaw();
  const manifest: PackManifest = await verifyPackDir(packDir, new Map([[signer.keyId, publicKeyFromRaw(publicKey)]]));

  const prefix = `packs/${manifest.pack_id}/${manifest.version}`;
  let uploaded = 0;
  let alreadyPublished = 0;
  const count = (r: 'uploaded' | 'existing') => (r === 'uploaded' ? uploaded++ : alreadyPublished++);

  for (const f of manifest.files) {
    count(await upload(store, `${prefix}/${f.path}`, path.join(packDir, f.path), f.bytes));
  }
  // Manifest last: until it exists, the version is not discoverable.
  for (const name of ['manifest.json', 'manifest.sig'] as const) {
    const bytes = (await readFile(path.join(packDir, name))).length;
    count(await upload(store, `${prefix}/${name}`, path.join(packDir, name), bytes));
  }

  const manifestSha = sha256Bytes(await readFile(path.join(packDir, 'manifest.json')));
  const previous = await readCatalog(store);
  const entry: CatalogEntry = {
    pack_id: manifest.pack_id,
    kind: manifest.kind,
    version: manifest.version,
    min_app: manifest.min_app,
    total_bytes: manifest.total_bytes,
    manifest_sha256: manifestSha,
  };
  const others = (previous?.packs ?? []).filter((p) => p.pack_id !== entry.pack_id);
  const current = (previous?.packs ?? []).find((p) => p.pack_id === entry.pack_id);
  // The catalog never moves a pack backwards; rolling back is a signed revocation, not a downgrade.
  const packs = [...others, current && current.version > entry.version ? current : entry].sort((a, b) =>
    a.pack_id < b.pack_id ? -1 : 1,
  );
  const catalog: Catalog = { format: CATALOG_FORMAT, generated: now.toISOString().replace(/\.\d{3}Z$/, 'Z'), packs };

  const catalogBytes = new TextEncoder().encode(canonicalJson(catalog));
  const signature = await signer.sign(signingInput('catalog', catalogBytes));
  const envelope: SignatureEnvelope = {
    alg: 'Ed25519',
    key_id: signer.keyId,
    sig: Buffer.from(signature).toString('base64'),
  };

  const dir = await mkdtemp(path.join(tmpdir(), 'isharaar-publish-'));
  try {
    const indexFile = path.join(dir, 'index.json');
    const sigFile = path.join(dir, 'index.sig');
    await writeFile(indexFile, catalogBytes);
    await writeFile(sigFile, canonicalJson(envelope));
    // The catalog is the one mutable public path, and index.json and index.sig change together.
    await store.putFile('catalog/index.json', indexFile, { contentType: 'application/json', cacheControl: CATALOG_CACHE });
    await store.putFile('catalog/index.sig', sigFile, { contentType: 'application/json', cacheControl: CATALOG_CACHE });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
  return { uploaded, alreadyPublished, catalog };
}
