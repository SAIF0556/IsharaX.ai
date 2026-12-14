import type { KeyObject } from 'node:crypto';
import { signingInput, type SignatureEnvelope } from '../pack-format/manifest.ts';
import { verifyEd25519 } from '../signing/signer.ts';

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

export function contentType(file: string): string {
  if (file.endsWith('.mp4')) return 'video/mp4';
  if (file.endsWith('.webp')) return 'image/webp';
  if (file.endsWith('.json')) return 'application/json';
  if (file.endsWith('.sig')) return 'application/json';
  return 'application/octet-stream';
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
