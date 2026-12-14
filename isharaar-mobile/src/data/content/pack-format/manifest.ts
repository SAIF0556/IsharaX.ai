// Pack manifest and signature envelope, format v1 (BE-2.7, FE-3.1).
//
// Trust model: the app pins up to two Ed25519 public keys by key_id (rotation). It fetches
// manifest.json + manifest.sig, verifies the signature over signingInput('manifest', rawBytes)
// BEFORE parsing anything else, then parses with parseManifest(), then checks each file's SHA-256
// after download and before install. TLS is never the only check.
//
// Rollback: the app refuses a manifest whose version is lower than the installed one unless it
// is a signed revocation (revoked: true, files: []), which removes the pack.

import { PACK_DB_FORMAT } from './pack-db-schema.ts';
import type { PackKind } from './budgets.ts';

export const MANIFEST_FORMAT = PACK_DB_FORMAT;

export interface ManifestFile {
  /** "pack.db" or "m/<sha256>.<mp4|webp>". */
  path: string;
  sha256: string;
  bytes: number;
}

export interface PackManifest {
  format: typeof MANIFEST_FORMAT;
  pack_id: string;
  kind: PackKind;
  version: number;
  prev_version: number | null;
  /** Lowest app version (semver) that understands this pack. */
  min_app: string;
  /** ISO 8601 UTC, second precision. Derived from inputs, so rebuilds are byte-identical. */
  created: string;
  revoked: boolean;
  /** Sorted by path. Includes pack.db unless revoked. */
  files: ManifestFile[];
  total_bytes: number;
  /** word_id → approving reviewer ids (sorted), for every word and fingerspelling clip shipped. */
  reviewers: Record<string, string[]>;
}

export interface SignatureEnvelope {
  alg: 'Ed25519';
  key_id: string;
  /** Base64 of the 64-byte Ed25519 signature. */
  sig: string;
}

/** Domain separation so a signature over one document type can never validate another. */
export const SIGNING_CONTEXT = {
  manifest: 'isharaar/pack-manifest/v1\n',
  catalog: 'isharaar/catalog/v1\n',
  delta: 'isharaar/pack-delta/v1\n',
} as const;

export function signingInput(context: keyof typeof SIGNING_CONTEXT, documentBytes: Uint8Array): Uint8Array {
  const prefix = new TextEncoder().encode(SIGNING_CONTEXT[context]);
  const out = new Uint8Array(prefix.length + documentBytes.length);
  out.set(prefix, 0);
  out.set(documentBytes, prefix.length);
  return out;
}

export class ManifestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ManifestError';
  }
}

export const PACK_ID = /^[a-z0-9][a-z0-9-]{1,47}$/;
export const KEY_ID = /^[a-z0-9][a-z0-9._-]{2,63}$/;
const SHA256 = /^[0-9a-f]{64}$/;
const MEDIA_PATH = /^m\/([0-9a-f]{64})\.(mp4|webp)$/;
const SEMVER = /^\d+\.\d+\.\d+$/;
const ISO_SECONDS = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const WORD_ID = /^w[0-9]{1,9}$/;

function fail(message: string): never {
  throw new ManifestError(message);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function positiveInt(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1)
    fail(`${field} must be a positive integer`);
  return value;
}

const MANIFEST_KEYS = [
  'files',
  'format',
  'kind',
  'min_app',
  'pack_id',
  'prev_version',
  'created',
  'reviewers',
  'revoked',
  'total_bytes',
  'version',
];

/** Validate an untrusted, already signature-verified manifest object. */
export function parseManifest(input: unknown): PackManifest {
  if (!isRecord(input)) fail('manifest must be an object');
  for (const key of Object.keys(input)) {
    if (!MANIFEST_KEYS.includes(key)) fail(`unknown manifest field "${key}"`);
  }
  if (input.format !== MANIFEST_FORMAT) fail(`unsupported manifest format ${String(input.format)}`);
  if (typeof input.pack_id !== 'string' || !PACK_ID.test(input.pack_id)) fail('invalid pack_id');
  if (input.kind !== 'starter' && input.kind !== 'chapter') fail('kind must be "starter" or "chapter"');
  const version = positiveInt(input.version, 'version');
  let prevVersion: number | null = null;
  if (input.prev_version !== null) {
    prevVersion = positiveInt(input.prev_version, 'prev_version');
    if (prevVersion >= version) fail('prev_version must be lower than version');
  }
  if (typeof input.min_app !== 'string' || !SEMVER.test(input.min_app)) fail('min_app must be x.y.z');
  if (typeof input.created !== 'string' || !ISO_SECONDS.test(input.created))
    fail('created must be ISO 8601 UTC seconds');
  if (typeof input.revoked !== 'boolean') fail('revoked must be boolean');
  if (!Array.isArray(input.files)) fail('files must be an array');

  const files: ManifestFile[] = [];
  let previousPath = '';
  let sum = 0;
  for (const [i, raw] of input.files.entries()) {
    if (!isRecord(raw)) fail(`files[${i}] must be an object`);
    const { path, sha256, bytes } = raw;
    if (typeof path !== 'string') fail(`files[${i}].path must be a string`);
    if (typeof sha256 !== 'string' || !SHA256.test(sha256)) fail(`files[${i}].sha256 is invalid`);
    const size = positiveInt(bytes, `files[${i}].bytes`);
    if (path !== 'pack.db') {
      const match = MEDIA_PATH.exec(path);
      if (!match) fail(`files[${i}].path "${path}" is not an allowed pack path`);
      if (match[1] !== sha256) fail(`files[${i}] media path does not match its sha256`);
    }
    if (path <= previousPath) fail('files must be sorted by path with no duplicates');
    previousPath = path;
    sum += size;
    files.push({ path, sha256, bytes: size });
  }
  if (input.revoked) {
    if (files.length > 0) fail('a revocation manifest lists no files');
  } else if (!files.some((f) => f.path === 'pack.db')) {
    fail('files must include pack.db');
  }
  if (input.total_bytes !== sum) fail('total_bytes does not equal the sum of file sizes');

  if (!isRecord(input.reviewers)) fail('reviewers must be an object');
  const reviewers: Record<string, string[]> = {};
  for (const [wordId, ids] of Object.entries(input.reviewers)) {
    if (!WORD_ID.test(wordId)) fail(`reviewers key "${wordId}" is not a word id`);
    if (
      !Array.isArray(ids) ||
      ids.length === 0 ||
      !ids.every((id) => typeof id === 'string' && id.length > 0)
    ) {
      fail(`reviewers.${wordId} must be a non-empty array of ids`);
    }
    reviewers[wordId] = ids as string[];
  }

  return {
    format: MANIFEST_FORMAT,
    pack_id: input.pack_id,
    kind: input.kind,
    version,
    prev_version: prevVersion,
    min_app: input.min_app,
    created: input.created,
    revoked: input.revoked,
    files,
    total_bytes: sum,
    reviewers,
  };
}

export function parseSignatureEnvelope(input: unknown): SignatureEnvelope {
  if (!isRecord(input)) fail('signature must be an object');
  if (input.alg !== 'Ed25519') fail('unsupported signature algorithm');
  if (typeof input.key_id !== 'string' || !KEY_ID.test(input.key_id)) fail('invalid key_id');
  if (typeof input.sig !== 'string' || !/^[A-Za-z0-9+/]{86}==$/.test(input.sig))
    fail('sig must be base64 of 64 bytes');
  return { alg: 'Ed25519', key_id: input.key_id, sig: input.sig };
}

/**
 * Deterministic JSON: object keys sorted, no insignificant whitespace, trailing newline.
 * The signature covers these exact bytes, so clients never need to re-canonicalise.
 */
export function canonicalJson(value: unknown): string {
  return `${stringifySorted(value)}\n`;
}

function stringifySorted(value: unknown): string {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new ManifestError('non-finite number in canonical JSON');
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return `[${value.map(stringifySorted).join(',')}]`;
  if (isRecord(value)) {
    const keys = Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${stringifySorted(value[k])}`).join(',')}}`;
  }
  throw new ManifestError(`unsupported value in canonical JSON: ${typeof value}`);
}
