import { generateKeyPairSync, type KeyObject } from 'node:crypto';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { MediaInput, PackInputs } from '../../src/packbuilder/inputs.ts';
import { LocalKeySigner, publicKeyFromRaw } from '../../src/signing/signer.ts';
import { sha256Bytes } from '../../src/storage/hash.ts';
import { LocalObjectStore } from '../../src/storage/object-store.ts';

export async function tempDir(prefix = 'isharaar-test-'): Promise<string> {
  return mkdtemp(path.join(tmpdir(), prefix));
}

export async function testSigner(
  keyId = 'isharaar-test-1',
): Promise<{ signer: LocalKeySigner; keys: Map<string, KeyObject> }> {
  const { privateKey } = generateKeyPairSync('ed25519');
  const signer = new LocalKeySigner(keyId, privateKey);
  return { signer, keys: new Map([[keyId, publicKeyFromRaw(await signer.publicKeyRaw())]]) };
}

/** A two-word starter pack with a single fingerspelling clip, media stored in a local store. */
export async function syntheticInputs(
  storeRoot: string,
  options: { signPaddingBytes?: number } = {},
): Promise<{ inputs: PackInputs; store: LocalObjectStore }> {
  const store = new LocalObjectStore(storeRoot);
  const scratch = await tempDir();
  const media: MediaInput[] = [];
  const put = async (
    label: string,
    mime: MediaInput['mime'],
    signerId: string | null,
    padding = 0,
  ): Promise<string> => {
    const body = Buffer.concat([Buffer.from(`fake ${label}`), Buffer.alloc(padding)]);
    const sha256 = sha256Bytes(body);
    const storageKey = `derived/${sha256}.${mime === 'video/mp4' ? 'mp4' : 'webp'}`;
    const file = path.join(scratch, sha256);
    await writeFile(file, body);
    await store.putFile(storageKey, file, { contentType: mime });
    media.push({ sha256, bytes: body.length, mime, storageKey, licenceId: 'lic-1', signerId });
    return sha256;
  };
  const reviewers = ['r-a', 'r-b', 'r-c'];
  const inputs: PackInputs = {
    spec: {
      packId: 'starter',
      kind: 'starter',
      version: 1,
      prevVersion: null,
      minApp: '1.0.0',
      tag: 'starter',
      fingerspelling: true,
      webp: false,
    },
    created: '2026-09-01T00:00:00Z',
    words: [
      {
        id: 'w1',
        version: 1,
        lemmaEn: 'plant',
        lemmaHi: 'पौधा',
        category: 'science',
        regionTag: 'standard',
        approvedAt: '2026-09-01T00:00:00Z',
        sign: await put('plant sign', 'video/mp4', 'sig-1', options.signPaddingBytes),
        signWebp: null,
        thumb: await put('plant thumb', 'image/webp', 'sig-1'),
        picture: await put('plant pic', 'image/webp', null),
        reviewers,
      },
      {
        id: 'w2',
        version: 3,
        lemmaEn: 'leaf',
        lemmaHi: 'पत्ता',
        category: 'science',
        regionTag: 'standard',
        approvedAt: '2026-08-01T00:00:00Z',
        sign: await put('leaf sign', 'video/mp4', null),
        signWebp: null,
        thumb: null,
        picture: await put('leaf pic', 'image/webp', null),
        reviewers,
      },
    ],
    fsClips: [
      {
        glyph: 'a',
        wordId: 'w3',
        version: 1,
        video: await put('letter a', 'video/mp4', 'sig-1'),
        webp: null,
        reviewers,
      },
    ],
    categories: [{ id: 'science', labelEn: 'Science', labelHi: 'विज्ञान', picture: null, sortOrder: 1 }],
    licences: [
      {
        id: 'lic-1',
        kind: 'CC_BY_SA_4',
        spdx: 'CC-BY-SA-4.0',
        attribution: 'Test, CC BY-SA 4.0',
        sourceUrl: null,
      },
    ],
    signers: [{ id: 'sig-1', displayName: 'Test Signer' }],
    media: [],
    lemmas: [
      { lang: 'en', surfaceForm: 'leaf', wordId: 'w2', rank: 0 },
      { lang: 'en', surfaceForm: 'leaves', wordId: 'w2', rank: 1 },
      { lang: 'en', surfaceForm: 'plant', wordId: 'w1', rank: 0 },
      { lang: 'en', surfaceForm: 'plants', wordId: 'w1', rank: 1 },
    ],
    variants: [],
  };
  inputs.media = media.sort((a, b) => (a.sha256 < b.sha256 ? -1 : 1));
  return { inputs, store };
}
