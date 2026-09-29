import type { KeyObject } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import {
  parseManifest,
  parseSignatureEnvelope,
  signingInput,
  type PackManifest,
} from '../pack-format/manifest.ts';
import { PACK_DB_APPLICATION_ID, PACK_DB_FORMAT } from '../pack-format/pack-db-schema.ts';
import { verifyEd25519 } from '../signing/signer.ts';
import { sha256File } from '../storage/hash.ts';

export class PackVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PackVerificationError';
  }
}

async function listFiles(dir: string, prefix = ''): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(path.join(dir, entry.name), rel)));
    else out.push(rel);
  }
  return out;
}

/**
 * Verify a pack directory the way the app must (FE-3.1): signature first, against pinned keys,
 * then the manifest, then every file's size and SHA-256, and no files the manifest doesn't list.
 */
export async function verifyPackDir(
  dir: string,
  trustedKeys: ReadonlyMap<string, KeyObject>,
): Promise<PackManifest> {
  const manifestBytes = await readFile(path.join(dir, 'manifest.json'));
  const envelope = parseSignatureEnvelope(JSON.parse(await readFile(path.join(dir, 'manifest.sig'), 'utf8')));
  const key = trustedKeys.get(envelope.key_id);
  if (!key) throw new PackVerificationError(`manifest signed by untrusted key "${envelope.key_id}"`);
  if (!verifyEd25519(key, signingInput('manifest', manifestBytes), Buffer.from(envelope.sig, 'base64'))) {
    throw new PackVerificationError('manifest signature is invalid');
  }
  const manifest = parseManifest(JSON.parse(manifestBytes.toString('utf8')));

  const listed = new Set(manifest.files.map((f) => f.path));
  for (const file of await listFiles(dir)) {
    if (file !== 'manifest.json' && file !== 'manifest.sig' && !listed.has(file)) {
      throw new PackVerificationError(`unlisted file in pack: ${file}`);
    }
  }
  for (const f of manifest.files) {
    const actual = await sha256File(path.join(dir, f.path)).catch(() => null);
    if (!actual) throw new PackVerificationError(`missing file ${f.path}`);
    if (actual.bytes !== f.bytes || actual.sha256 !== f.sha256)
      throw new PackVerificationError(`hash mismatch for ${f.path}`);
  }

  if (!manifest.revoked) {
    const db = new Database(path.join(dir, 'pack.db'), { readonly: true, fileMustExist: true });
    try {
      if (db.pragma('application_id', { simple: true }) !== PACK_DB_APPLICATION_ID) {
        throw new PackVerificationError('pack.db has the wrong application_id');
      }
      if (db.pragma('user_version', { simple: true }) !== PACK_DB_FORMAT) {
        throw new PackVerificationError('pack.db has an unsupported format version');
      }
      const meta = Object.fromEntries(
        db
          .prepare<[], { key: string; value: string }>('SELECT key, value FROM pack_meta')
          .all()
          .map((r) => [r.key, r.value]),
      );
      if (meta.pack_id !== manifest.pack_id || meta.version !== String(manifest.version)) {
        throw new PackVerificationError('pack.db metadata does not match the manifest');
      }
      for (const { path: p } of db.prepare<[], { path: string }>('SELECT path FROM media').all()) {
        if (!listed.has(p))
          throw new PackVerificationError(`pack.db references ${p}, which the manifest does not list`);
      }
    } finally {
      db.close();
    }
  }
  return manifest;
}
