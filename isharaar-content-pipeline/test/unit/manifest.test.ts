import { generateKeyPairSync } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  canonicalJson,
  ManifestError,
  parseManifest,
  parseSignatureEnvelope,
  signingInput,
  type PackManifest,
} from '../../src/pack-format/manifest.ts';
import { LocalKeySigner, publicKeyFromRaw, verifyEd25519 } from '../../src/signing/signer.ts';

const sha = (c: string) => c.repeat(64);

function manifest(overrides: Partial<PackManifest> = {}): PackManifest {
  const files = [
    { path: `m/${sha('a')}.mp4`, sha256: sha('a'), bytes: 10 },
    { path: 'pack.db', sha256: sha('b'), bytes: 20 },
  ];
  return {
    format: 1,
    pack_id: 'starter',
    kind: 'starter',
    version: 2,
    prev_version: 1,
    min_app: '1.0.0',
    created: '2026-09-26T10:00:00Z',
    revoked: false,
    files,
    total_bytes: 30,
    reviewers: { w1: ['r1', 'r2', 'r3'] },
    ...overrides,
  };
}

describe('parseManifest', () => {
  it('accepts a well-formed manifest', () => {
    expect(parseManifest(manifest())).toEqual(manifest());
  });

  it.each<[string, Partial<PackManifest> | Record<string, unknown>]>([
    ['unknown field', { extra: true }],
    ['bad pack id', { pack_id: 'Starter!' }],
    ['prev_version not lower', { prev_version: 2 }],
    ['wrong total', { total_bytes: 31 }],
    ['path traversal', { files: [{ path: '../pack.db', sha256: sha('b'), bytes: 20 }], total_bytes: 20 }],
    [
      'media path not matching hash',
      {
        files: [
          { path: `m/${sha('c')}.mp4`, sha256: sha('a'), bytes: 10 },
          { path: 'pack.db', sha256: sha('b'), bytes: 20 },
        ],
      },
    ],
    ['unsorted files', { files: [...manifest().files].reverse() }],
    [
      'missing pack.db',
      { files: [{ path: `m/${sha('a')}.mp4`, sha256: sha('a'), bytes: 10 }], total_bytes: 10 },
    ],
    ['revocation with files', { revoked: true }],
    ['empty reviewer list', { reviewers: { w1: [] } }],
    ['non-UTC created', { created: '2026-09-26T10:00:00+05:30' }],
  ])('rejects %s', (_name, overrides) => {
    expect(() => parseManifest({ ...manifest(), ...overrides })).toThrow(ManifestError);
  });

  it('accepts a signed revocation', () => {
    expect(parseManifest(manifest({ revoked: true, files: [], total_bytes: 0 })).revoked).toBe(true);
  });
});

describe('canonicalJson', () => {
  it('sorts keys at every level and ends with a newline', () => {
    expect(canonicalJson({ b: 1, a: { d: [3, { z: 1, y: 2 }], c: null } })).toBe(
      '{"a":{"c":null,"d":[3,{"y":2,"z":1}]},"b":1}\n',
    );
  });

  it('is stable regardless of insertion order', () => {
    const m = manifest();
    const shuffled = Object.fromEntries(Object.entries(m).reverse());
    expect(canonicalJson(shuffled)).toBe(canonicalJson(m));
  });
});

describe('manifest signatures', () => {
  it('round-trips and is domain separated', async () => {
    const { privateKey } = generateKeyPairSync('ed25519');
    const signer = new LocalKeySigner('isharaar-test-1', privateKey);
    const bytes = new TextEncoder().encode(canonicalJson(manifest()));
    const sig = await signer.sign(signingInput('manifest', bytes));
    const pub = publicKeyFromRaw(await signer.publicKeyRaw());

    expect(verifyEd25519(pub, signingInput('manifest', bytes), sig)).toBe(true);
    // Same bytes presented as a catalog must not verify.
    expect(verifyEd25519(pub, signingInput('catalog', bytes), sig)).toBe(false);
    // One changed byte must not verify.
    const tampered = new Uint8Array(bytes);
    tampered[5] = (tampered[5] ?? 0) ^ 1;
    expect(verifyEd25519(pub, signingInput('manifest', tampered), sig)).toBe(false);

    const envelope = { alg: 'Ed25519', key_id: signer.keyId, sig: Buffer.from(sig).toString('base64') };
    expect(parseSignatureEnvelope(envelope)).toEqual(envelope);
  });

  it('rejects non-Ed25519 keys and malformed envelopes', () => {
    const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
    expect(() => new LocalKeySigner('isharaar-test-1', privateKey)).toThrow(/Ed25519/);
    expect(() => parseSignatureEnvelope({ alg: 'RS256', key_id: 'k1x', sig: '' })).toThrow(ManifestError);
  });
});
