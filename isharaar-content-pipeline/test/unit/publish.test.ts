import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseSignatureEnvelope } from '../../src/pack-format/manifest.ts';
import { buildPack } from '../../src/packbuilder/build.ts';
import { publishPack, readCatalog, verifyCatalog } from '../../src/packbuilder/publish.ts';
import { LocalObjectStore } from '../../src/storage/object-store.ts';
import { syntheticInputs, tempDir, testSigner } from '../support/pack-fixtures.ts';

async function builtPack(version = 1) {
  const root = await tempDir();
  const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
  inputs.spec = { ...inputs.spec, version };
  const { signer, keys } = await testSigner();
  const { packDir } = await buildPack(inputs, store, path.join(root, `out${version}`), signer);
  return { root, packDir, signer, keys, packId: inputs.spec.packId };
}

describe('publishPack', () => {
  it('uploads every file under packs/<id>/<version>/ and a signed catalog', async () => {
    const { root, packDir, signer, keys, packId } = await builtPack();
    const packs = new LocalObjectStore(path.join(root, 'packs'));
    const result = await publishPack(packDir, packs, signer, new Date('2026-10-25T00:00:00Z'));

    expect(result.alreadyPublished).toBe(0);
    for (const name of ['manifest.json', 'manifest.sig', 'pack.db']) {
      expect(await packs.head(`packs/${packId}/1/${name}`)).not.toBeNull();
    }

    const catalogFile = path.join(root, 'check-index.json');
    await packs.getToFile('catalog/index.json', catalogFile);
    const sigFile = path.join(root, 'check-index.sig');
    await packs.getToFile('catalog/index.sig', sigFile);
    const catalog = verifyCatalog(
      await readFile(catalogFile),
      parseSignatureEnvelope(JSON.parse(await readFile(sigFile, 'utf8'))),
      keys,
    );
    expect(catalog.packs).toEqual([
      expect.objectContaining({ pack_id: packId, version: 1, manifest_sha256: expect.stringMatching(/^[0-9a-f]{64}$/) }),
    ]);
  });

  it('is safe to run twice and never moves the catalog backwards', async () => {
    const v2 = await builtPack(2);
    const packs = new LocalObjectStore(path.join(v2.root, 'packs'));
    await publishPack(v2.packDir, packs, v2.signer);
    const again = await publishPack(v2.packDir, packs, v2.signer);
    expect(again.uploaded).toBe(0);
    expect(again.alreadyPublished).toBeGreaterThan(0);

    // Publishing an older version of the same pack must leave the catalog on version 2.
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    inputs.spec = { ...inputs.spec, version: 1 };
    const { packDir } = await buildPack(inputs, store, path.join(root, 'out'), v2.signer);
    await publishPack(packDir, packs, v2.signer);
    expect((await readCatalog(packs))?.packs[0]?.version).toBe(2);
  });

  it('refuses to overwrite a published version with different bytes', async () => {
    const { root, packDir, signer } = await builtPack();
    const packs = new LocalObjectStore(path.join(root, 'packs'));
    await publishPack(packDir, packs, signer);
    await writeFile(path.join(packDir, 'pack.db'), 'tampered');
    await expect(publishPack(packDir, packs, signer)).rejects.toThrow();
  });

  it('rejects a catalog signed with a key the client does not trust', async () => {
    const { root, packDir, signer } = await builtPack();
    const packs = new LocalObjectStore(path.join(root, 'packs'));
    await publishPack(packDir, packs, signer);
    const index = path.join(root, 'i.json');
    const sig = path.join(root, 'i.sig');
    await packs.getToFile('catalog/index.json', index);
    await packs.getToFile('catalog/index.sig', sig);
    const envelope = parseSignatureEnvelope(JSON.parse(await readFile(sig, 'utf8')));
    expect(() => verifyCatalog(readFileSync(index), envelope, new Map())).toThrow(/untrusted key/);
  });
});
