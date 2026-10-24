import { ed25519 } from '@noble/curves/ed25519.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { canonicalJson, signingInput, type PackManifest } from '@/data/content/pack-format';
import {
  compareSemver,
  createFileVerifier,
  decodeBase64,
  manifestEntry,
  PackVerifyError,
  toHex,
  verifyManifest,
  type PinnedKey,
} from '@/data/packs/verify';

const enc = new TextEncoder();
const keyA = ed25519.keygen();
const keyB = ed25519.keygen();

function b64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64');
}

function pinned(id: string, key: { publicKey: Uint8Array }): PinnedKey {
  return { keyId: id, publicKey: key.publicKey };
}

const DB_BYTES = enc.encode('pack.db contents');
const CLIP_BYTES = enc.encode('clip bytes');
const DB_HASH = toHex(sha256(DB_BYTES));
const CLIP_HASH = toHex(sha256(CLIP_BYTES));

function manifest(over: Partial<PackManifest> = {}): PackManifest {
  const files = [
    { path: 'm/' + CLIP_HASH + '.mp4', sha256: CLIP_HASH, bytes: CLIP_BYTES.length },
    { path: 'pack.db', sha256: DB_HASH, bytes: DB_BYTES.length },
  ].sort((a, b) => (a.path < b.path ? -1 : 1));
  return {
    format: 1,
    pack_id: 'sci-6-ch1',
    kind: 'chapter',
    version: 3,
    prev_version: 2,
    min_app: '1.0.0',
    created: '2026-10-01T09:00:00Z',
    revoked: false,
    files,
    total_bytes: files.reduce((n, f) => n + f.bytes, 0),
    reviewers: { w1: ['r1'] },
    ...over,
  };
}

function sign(doc: PackManifest, secret = keyA.secretKey, keyId = 'key-a') {
  const bytes = enc.encode(canonicalJson(doc));
  const sig = ed25519.sign(signingInput('manifest', bytes), secret);
  const signatureBytes = enc.encode(JSON.stringify({ alg: 'Ed25519', key_id: keyId, sig: b64(sig) }));
  return { manifestBytes: bytes, signatureBytes };
}

const KEYS = [pinned('key-a', keyA), pinned('key-b', keyB)];
const base = { pinnedKeys: KEYS, appVersion: '1.2.0' };

function codeOf(fn: () => unknown): string | undefined {
  try {
    fn();
  } catch (error) {
    return error instanceof PackVerifyError ? error.code : `other:${String(error)}`;
  }
  return undefined;
}

describe('verifyManifest (FE-3.1)', () => {
  it('accepts a correctly signed manifest', () => {
    const result = verifyManifest({ ...base, ...sign(manifest()) });
    expect(result.kind).toBe('install');
    expect(result.manifest.pack_id).toBe('sci-6-ch1');
  });

  it('accepts a key that signed with the second pinned key (rotation)', () => {
    const signed = sign(manifest(), keyB.secretKey, 'key-b');
    expect(verifyManifest({ ...base, ...signed }).kind).toBe('install');
  });

  it('rejects a flipped byte in the manifest before parsing it', () => {
    const signed = sign(manifest());
    const tampered = new Uint8Array(signed.manifestBytes);
    tampered[10] = ((tampered[10] ?? 0) + 1) % 256;
    expect(codeOf(() => verifyManifest({ ...base, manifestBytes: tampered, signatureBytes: signed.signatureBytes }))).toBe(
      'bad-signature',
    );
  });

  it('rejects a signature from a key that is not the one named', () => {
    const signed = sign(manifest(), keyB.secretKey, 'key-a');
    expect(codeOf(() => verifyManifest({ ...base, ...signed }))).toBe('bad-signature');
  });

  it('rejects an unknown key id and an empty pin list (fail closed)', () => {
    const signed = sign(manifest(), keyA.secretKey, 'key-z');
    expect(codeOf(() => verifyManifest({ ...base, ...signed }))).toBe('unknown-key');
    expect(codeOf(() => verifyManifest({ ...base, pinnedKeys: [], ...sign(manifest()) }))).toBe('unknown-key');
  });

  it('refuses more than two pinned keys', () => {
    const three = [...KEYS, pinned('key-c', ed25519.keygen())];
    expect(codeOf(() => verifyManifest({ ...base, pinnedKeys: three, ...sign(manifest()) }))).toBe('too-many-keys');
  });

  it('rejects a malformed signature envelope', () => {
    const signed = sign(manifest());
    expect(codeOf(() => verifyManifest({ ...base, manifestBytes: signed.manifestBytes, signatureBytes: enc.encode('{oops') }))).toBe(
      'bad-envelope',
    );
  });

  it('rejects a validly signed but structurally bad manifest', () => {
    const bad = sign(manifest({ total_bytes: 1 }));
    expect(codeOf(() => verifyManifest({ ...base, ...bad }))).toBe('bad-manifest');
  });

  it('refuses a rollback to the same or an older version', () => {
    const installed = { packId: 'sci-6-ch1', version: 3 };
    expect(codeOf(() => verifyManifest({ ...base, installed, ...sign(manifest({ version: 3 })) }))).toBe('rollback');
    expect(codeOf(() => verifyManifest({ ...base, installed, ...sign(manifest({ version: 2, prev_version: 1 })) }))).toBe(
      'rollback',
    );
    expect(verifyManifest({ ...base, installed, ...sign(manifest({ version: 4, prev_version: 3 })) }).kind).toBe('install');
  });

  it('honours a signed revocation even at a lower version', () => {
    const installed = { packId: 'sci-6-ch1', version: 3 };
    const revoke = manifest({ version: 1, prev_version: null, revoked: true, files: [], total_bytes: 0, reviewers: {} });
    expect(verifyManifest({ ...base, installed, ...sign(revoke) }).kind).toBe('revoke');
  });

  it('refuses a pack that needs a newer app, and a manifest for another pack', () => {
    expect(codeOf(() => verifyManifest({ ...base, ...sign(manifest({ min_app: '2.0.0' })) }))).toBe('app-too-old');
    expect(codeOf(() => verifyManifest({ ...base, expectedPackId: 'math-6-ch2', ...sign(manifest()) }))).toBe('wrong-pack');
  });
});

describe('file verification', () => {
  const m = manifest();

  it('accepts exact bytes fed in chunks', () => {
    const v = createFileVerifier(manifestEntry(m, 'pack.db'));
    v.update(DB_BYTES.slice(0, 5));
    v.update(DB_BYTES.slice(5));
    expect(() => v.finish()).not.toThrow();
  });

  it('rejects a tampered byte, a short file and an overlong file', () => {
    const entry = manifestEntry(m, 'pack.db');
    const tampered = new Uint8Array(DB_BYTES);
    tampered[0] = ((tampered[0] ?? 0) + 1) % 256;
    const a = createFileVerifier(entry);
    a.update(tampered);
    expect(codeOf(() => a.finish())).toBe('file-hash');

    const b = createFileVerifier(entry);
    b.update(DB_BYTES.slice(0, 3));
    expect(codeOf(() => b.finish())).toBe('file-size');

    const c = createFileVerifier(entry);
    expect(codeOf(() => c.update(new Uint8Array(DB_BYTES.length + 1)))).toBe('file-size');
  });

  it('refuses files the manifest does not list', () => {
    expect(codeOf(() => manifestEntry(m, 'm/' + 'a'.repeat(64) + '.mp4'))).toBe('file-not-in-manifest');
  });
});

describe('helpers', () => {
  it('decodes base64 like Buffer', () => {
    const bytes = Uint8Array.from({ length: 64 }, (_, i) => i * 3);
    expect(decodeBase64(b64(bytes))).toEqual(bytes);
  });

  it('compares semver numerically', () => {
    expect(compareSemver('1.10.0', '1.9.0')).toBeGreaterThan(0);
    expect(compareSemver('1.0.0', '1.0.0')).toBe(0);
    expect(compareSemver('0.9.9', '1.0.0')).toBeLessThan(0);
  });
});
