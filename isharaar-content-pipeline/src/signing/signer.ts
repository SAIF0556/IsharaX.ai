import {
  createPrivateKey,
  createPublicKey,
  generateKeyPairSync,
  sign,
  verify,
  type KeyObject,
} from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import type { Env } from '../config/env.ts';
import { KEY_ID } from '../pack-format/manifest.ts';

export interface Signer {
  readonly keyId: string;
  /** Sign already domain-separated bytes (see pack-format signingInput). */
  sign(message: Uint8Array): Promise<Uint8Array>;
  publicKeyRaw(): Promise<Uint8Array>;
}

// DER SubjectPublicKeyInfo prefix for Ed25519; the raw 32-byte key follows it.
const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');

export function rawPublicKey(key: KeyObject): Uint8Array {
  const der = key.export({ format: 'der', type: 'spki' });
  return new Uint8Array(der.subarray(ED25519_SPKI_PREFIX.length));
}

export function publicKeyFromRaw(raw: Uint8Array): KeyObject {
  if (raw.length !== 32) throw new Error('Ed25519 public keys are 32 bytes');
  return createPublicKey({ key: Buffer.concat([ED25519_SPKI_PREFIX, raw]), format: 'der', type: 'spki' });
}

export function verifyEd25519(publicKey: KeyObject, message: Uint8Array, signature: Uint8Array): boolean {
  return verify(null, message, publicKey, signature);
}

/**
 * Signs with a PEM private key on local disk. Dev and test only: release packs are signed in the
 * protected CI job with the KMS/HSM-held key (BE-2.7 "Do NOT sign on developer laptops").
 */
export class LocalKeySigner implements Signer {
  readonly keyId: string;
  readonly #key: KeyObject;

  constructor(keyId: string, privateKey: KeyObject) {
    if (!KEY_ID.test(keyId)) throw new Error(`Invalid key id "${keyId}"`);
    if (privateKey.asymmetricKeyType !== 'ed25519') throw new Error('Pack signing keys must be Ed25519');
    this.keyId = keyId;
    this.#key = privateKey;
  }

  static async fromPemFile(keyId: string, file: string): Promise<LocalKeySigner> {
    return new LocalKeySigner(keyId, createPrivateKey(await readFile(file, 'utf8')));
  }

  sign(message: Uint8Array): Promise<Uint8Array> {
    return Promise.resolve(new Uint8Array(sign(null, message, this.#key)));
  }

  publicKeyRaw(): Promise<Uint8Array> {
    return Promise.resolve(rawPublicKey(createPublicKey(this.#key)));
  }
}

export async function generateDevKey(file: string): Promise<{ publicKeyBase64: string }> {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  await writeFile(file, privateKey.export({ format: 'pem', type: 'pkcs8' }), { mode: 0o600, flag: 'wx' });
  return { publicKeyBase64: Buffer.from(rawPublicKey(publicKey)).toString('base64') };
}

export async function signerFromEnv(env: Env): Promise<Signer> {
  if (!env.PACK_SIGNING_KEY_FILE || !env.PACK_SIGNING_KEY_ID) {
    throw new Error('PACK_SIGNING_KEY_FILE and PACK_SIGNING_KEY_ID must be set to sign packs');
  }
  if (env.ISHARAAR_ENV === 'prod' || env.ISHARAAR_ENV === 'staging') {
    // TODO(BE-SEC.3): KMS-backed signer (Ed25519 in an Indian region, dual control). Until it
    // exists, release signing is blocked rather than falling back to a file key.
    throw new Error(`File-based signing keys are not allowed in ${env.ISHARAAR_ENV}; use the KMS signer`);
  }
  return LocalKeySigner.fromPemFile(env.PACK_SIGNING_KEY_ID, env.PACK_SIGNING_KEY_FILE);
}
