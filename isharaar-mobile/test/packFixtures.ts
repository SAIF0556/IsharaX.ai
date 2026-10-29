/** Builds signed packs and an in-memory phone (file system + server) for installer tests. */
import { ed25519 } from '@noble/curves/ed25519.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { canonicalJson, signingInput, type PackManifest } from '@/data/content/pack-format';
import type { PackFs, PackSource } from '@/data/packs/installer';
import { toHex, type PinnedKey } from '@/data/packs/verify';

const enc = new TextEncoder();

export const signer = ed25519.keygen();
export const PINNED: PinnedKey[] = [{ keyId: 'key-a', publicKey: signer.publicKey }];

export interface FakePack {
  manifestBytes: Uint8Array;
  signatureBytes: Uint8Array;
  files: Map<string, Uint8Array>;
  manifest: PackManifest;
}

export function buildPack(packId: string, version: number, opts: { clips?: number; stableClips?: boolean; revoked?: boolean; extra?: Partial<PackManifest> } = {}): FakePack {
  const files = new Map<string, Uint8Array>();
  files.set('pack.db', enc.encode(`db of ${packId} v${version}`));
  for (let i = 0; i < (opts.clips ?? 2); i += 1) {
    const bytes = enc.encode(`clip ${packId} ${opts.stableClips ? 0 : version} ${i}`.padEnd(40, '.'));
    files.set(`m/${toHex(sha256(bytes))}.mp4`, bytes);
  }
  const listed = opts.revoked
    ? []
    : [...files.entries()]
        .map(([path, bytes]) => ({ path, sha256: toHex(sha256(bytes)), bytes: bytes.length }))
        .sort((a, b) => (a.path < b.path ? -1 : 1));
  const manifest: PackManifest = {
    format: 1,
    pack_id: packId,
    kind: 'chapter',
    version,
    prev_version: version > 1 ? version - 1 : null,
    min_app: '1.0.0',
    created: '2026-10-01T09:00:00Z',
    revoked: Boolean(opts.revoked),
    files: listed,
    total_bytes: listed.reduce((n, f) => n + f.bytes, 0),
    reviewers: {},
    ...opts.extra,
  };
  const manifestBytes = enc.encode(canonicalJson(manifest));
  const sig = ed25519.sign(signingInput('manifest', manifestBytes), signer.secretKey);
  const signatureBytes = enc.encode(
    JSON.stringify({ alg: 'Ed25519', key_id: 'key-a', sig: Buffer.from(sig).toString('base64') }),
  );
  return { manifestBytes, signatureBytes, files, manifest };
}

export class FakePhone implements PackFs, PackSource {
  readonly disk = new Map<string, Uint8Array>();
  readonly server = new Map<string, FakePack>();
  free = 10_000_000_000;
  downloads: string[] = [];
  /** Corrupts (or fails) the nth download to test interruption handling. */
  failNext: 'corrupt' | 'throw' | null = null;

  async exists(path: string) {
    return this.disk.has(path) || [...this.disk.keys()].some(k => k.startsWith(`${path}/`));
  }
  async mkdirp() {}
  async rename(from: string, to: string) {
    for (const key of [...this.disk.keys()]) {
      if (key === from || key.startsWith(`${from}/`)) {
        this.disk.set(to + key.slice(from.length), this.disk.get(key) as Uint8Array);
        this.disk.delete(key);
      }
    }
  }
  async copy(from: string, to: string) {
    this.disk.set(to, new Uint8Array(this.disk.get(from) as Uint8Array));
  }
  async remove(path: string) {
    for (const key of [...this.disk.keys()]) {
      if (key === path || key.startsWith(`${path}/`)) {
        this.disk.delete(key);
      }
    }
  }
  async *readChunks(path: string) {
    const bytes = this.disk.get(path);
    if (!bytes) {
      throw new Error(`no file ${path}`);
    }
    for (let i = 0; i < bytes.length; i += 7) {
      yield bytes.slice(i, i + 7);
    }
  }
  async freeBytes() {
    return this.free;
  }

  async fetchSmall(packId: string, name: 'manifest.json' | 'manifest.sig') {
    const pack = this.server.get(packId);
    if (!pack) {
      throw new Error('404');
    }
    return name === 'manifest.json' ? pack.manifestBytes : pack.signatureBytes;
  }
  async downloadFile(packId: string, _version: number, file: { path: string }, destPath: string) {
    this.downloads.push(file.path);
    if (this.failNext === 'throw') {
      this.failNext = null;
      throw new Error('network dropped');
    }
    const bytes = this.server.get(packId)?.files.get(file.path);
    if (!bytes) {
      throw new Error('404 file');
    }
    const out = new Uint8Array(bytes);
    if (this.failNext === 'corrupt') {
      this.failNext = null;
      out[0] = ((out[0] ?? 0) + 1) % 256;
    }
    this.disk.set(destPath, out);
  }
}
