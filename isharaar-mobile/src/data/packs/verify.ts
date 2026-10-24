/**
 * Pack manifest and file verification (Frontend Tech Doc FE-3.1; contract in
 * isharaar-content-pipeline/docs/pack-format.md).
 *
 * Order matters and is enforced here:
 *  1. The signature is checked over the RAW manifest bytes, with the pinned key named by
 *     `key_id`, BEFORE the manifest is parsed. TLS is never the only check.
 *  2. Only then is the manifest parsed and validated.
 *  3. A version at or below the installed one is refused as a rollback, unless the manifest
 *     is itself a signed revocation.
 *  4. Every downloaded file is hashed and size-checked before install.
 */
import { ed25519 } from '@noble/curves/ed25519.js';
import { sha256 } from '@noble/hashes/sha2.js';
import {
  ManifestError,
  parseManifest,
  parseSignatureEnvelope,
  signingInput,
  type ManifestFile,
  type PackManifest,
} from '@/data/content/pack-format';

export interface PinnedKey {
  keyId: string;
  /** 32-byte Ed25519 public key. At most two are pinned, to allow rotation. */
  publicKey: Uint8Array;
}

export type VerifyFailure =
  | 'bad-envelope'
  | 'unknown-key'
  | 'bad-signature'
  | 'bad-manifest'
  | 'wrong-pack'
  | 'rollback'
  | 'app-too-old'
  | 'too-many-keys'
  | 'file-not-in-manifest'
  | 'file-size'
  | 'file-hash';

export class PackVerifyError extends Error {
  constructor(readonly code: VerifyFailure, message: string) {
    super(message);
    this.name = 'PackVerifyError';
  }
}

export interface InstalledPack {
  packId: string;
  version: number;
}

export type VerifiedManifest =
  | { kind: 'install'; manifest: PackManifest }
  | { kind: 'revoke'; manifest: PackManifest };

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/* eslint-disable no-bitwise -- base64 decoding is bit arithmetic. */
/** Small strict base64 decoder so we do not depend on `atob` being present. */
export function decodeBase64(text: string): Uint8Array {
  const clean = text.replace(/[=]+$/, '');
  const out = new Uint8Array(Math.floor((clean.length * 6) / 8));
  let buffer = 0;
  let bits = 0;
  let index = 0;
  for (const ch of clean) {
    const value = BASE64.indexOf(ch);
    if (value < 0) {
      throw new PackVerifyError('bad-envelope', 'signature is not valid base64');
    }
    buffer = (buffer << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[index] = (buffer >> bits) & 0xff;
      index += 1;
    }
  }
  return out;
}

/* eslint-enable no-bitwise */

export function compareSemver(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) {
      return diff;
    }
  }
  return 0;
}

export function toHex(bytes: Uint8Array): string {
  let out = '';
  for (const byte of bytes) {
    out += byte.toString(16).padStart(2, '0');
  }
  return out;
}

/** Step 1 to 3. Throws {@link PackVerifyError}; never returns a half-trusted manifest. */
export function verifyManifest(input: {
  manifestBytes: Uint8Array;
  signatureBytes: Uint8Array;
  pinnedKeys: readonly PinnedKey[];
  appVersion: string;
  /** What is installed under the manifest's pack_id, if anything. */
  installed?: InstalledPack | null;
  /** When updating a known pack, the manifest must be for that pack. */
  expectedPackId?: string;
}): VerifiedManifest {
  const { manifestBytes, signatureBytes, pinnedKeys, appVersion, installed, expectedPackId } = input;
  if (pinnedKeys.length > 2) {
    throw new PackVerifyError('too-many-keys', 'at most two keys may be pinned');
  }

  let envelope;
  try {
    envelope = parseSignatureEnvelope(JSON.parse(new TextDecoder().decode(signatureBytes)));
  } catch (error) {
    throw new PackVerifyError('bad-envelope', error instanceof Error ? error.message : 'unreadable signature');
  }
  const key = pinnedKeys.find(k => k.keyId === envelope.key_id);
  if (!key) {
    throw new PackVerifyError('unknown-key', `key ${envelope.key_id} is not pinned`);
  }
  const signature = decodeBase64(envelope.sig);
  let valid = false;
  try {
    valid = ed25519.verify(signature, signingInput('manifest', manifestBytes), key.publicKey);
  } catch {
    valid = false;
  }
  if (!valid) {
    throw new PackVerifyError('bad-signature', 'manifest signature does not match');
  }

  let manifest: PackManifest;
  try {
    manifest = parseManifest(JSON.parse(new TextDecoder().decode(manifestBytes)));
  } catch (error) {
    if (error instanceof ManifestError || error instanceof SyntaxError) {
      throw new PackVerifyError('bad-manifest', error.message);
    }
    throw error;
  }

  if (expectedPackId !== undefined && manifest.pack_id !== expectedPackId) {
    throw new PackVerifyError('wrong-pack', `manifest is for ${manifest.pack_id}`);
  }
  if (manifest.revoked) {
    return { kind: 'revoke', manifest };
  }
  if (compareSemver(manifest.min_app, appVersion) > 0) {
    throw new PackVerifyError('app-too-old', `needs app ${manifest.min_app}`);
  }
  if (installed && installed.packId === manifest.pack_id && manifest.version <= installed.version) {
    throw new PackVerifyError('rollback', `version ${manifest.version} is not newer than ${installed.version}`);
  }
  return { kind: 'install', manifest };
}

/** Finds a file's manifest entry, refusing anything the manifest does not list. */
export function manifestEntry(manifest: PackManifest, path: string): ManifestFile {
  const entry = manifest.files.find(f => f.path === path);
  if (!entry) {
    throw new PackVerifyError('file-not-in-manifest', `${path} is not in the manifest`);
  }
  return entry;
}

/** Streaming check for one downloaded file: feed chunks as they arrive, then finish(). */
export function createFileVerifier(entry: ManifestFile) {
  const hash = sha256.create();
  let received = 0;
  return {
    update(chunk: Uint8Array): void {
      received += chunk.length;
      if (received > entry.bytes) {
        throw new PackVerifyError('file-size', `${entry.path} is larger than the manifest says`);
      }
      hash.update(chunk);
    },
    finish(): void {
      if (received !== entry.bytes) {
        throw new PackVerifyError('file-size', `${entry.path} is ${received} bytes, expected ${entry.bytes}`);
      }
      if (toHex(hash.digest()) !== entry.sha256) {
        throw new PackVerifyError('file-hash', `${entry.path} does not match its SHA-256`);
      }
    },
  };
}
