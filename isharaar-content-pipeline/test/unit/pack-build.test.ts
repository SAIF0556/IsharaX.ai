import { readFile, writeFile, cp } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { describe, expect, it } from 'vitest';
import { buildPack, PackBudgetError } from '../../src/packbuilder/build.ts';
import { verifyPackDir, PackVerificationError } from '../../src/packbuilder/verify.ts';
import { PACK_BUDGET_BYTES } from '../../src/pack-format/budgets.ts';
import { syntheticInputs, tempDir, testSigner } from '../support/pack-fixtures.ts';

describe('buildPack', () => {
  it('produces a pack the app-side verifier accepts', async () => {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    const { signer, keys } = await testSigner();
    const result = await buildPack(inputs, store, path.join(root, 'out'), signer);

    const manifest = await verifyPackDir(result.packDir, keys);
    expect(manifest.files.map((f) => f.path)).toContain('pack.db');
    expect(manifest.reviewers).toEqual({
      w1: ['r-a', 'r-b', 'r-c'],
      w2: ['r-a', 'r-b', 'r-c'],
      w3: ['r-a', 'r-b', 'r-c'],
    });

    const db = new Database(path.join(result.packDir, 'pack.db'), { readonly: true });
    const lookup = db
      .prepare(
        "SELECT w.id, w.sign_video FROM lemma_map l JOIN words w ON w.id = l.word_id WHERE l.lang = 'en' AND l.surface_form = ? ORDER BY l.rank",
      )
      .get('leaves') as { id: string; sign_video: string };
    expect(lookup.id).toBe('w2');
    expect(lookup.sign_video).toMatch(/^m\/[0-9a-f]{64}\.mp4$/);
    const uncredited = db
      .prepare('SELECT m.signer_id FROM words w JOIN media m ON m.path = w.sign_video WHERE w.id = ?')
      .get('w2') as { signer_id: string | null };
    expect(uncredited.signer_id).toBeNull();
    db.close();
  });

  it('is byte-for-byte reproducible', async () => {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    const { signer } = await testSigner();
    const a = await buildPack(inputs, store, path.join(root, 'a'), signer);
    const b = await buildPack(inputs, store, path.join(root, 'b'), signer);
    expect(b.manifestSha256).toBe(a.manifestSha256);
    expect(b.packDbSha256).toBe(a.packDbSha256);
    expect(await readFile(path.join(b.packDir, 'manifest.sig'), 'utf8')).toBe(
      await readFile(path.join(a.packDir, 'manifest.sig'), 'utf8'),
    );
  });

  it('refuses media whose bytes no longer match the approved hash', async () => {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    const { signer } = await testSigner();
    const victim = inputs.media[0]!;
    await writeFile(path.join(root, 'store', victim.storageKey), 'swapped after approval');
    await expect(buildPack(inputs, store, path.join(root, 'out'), signer)).rejects.toThrow(/does not match/);
  });

  it('enforces the pack budget', async () => {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'), {
      signPaddingBytes: PACK_BUDGET_BYTES.starter,
    });
    const { signer } = await testSigner();
    await expect(buildPack(inputs, store, path.join(root, 'out'), signer)).rejects.toBeInstanceOf(
      PackBudgetError,
    );
  });
});

describe('verifyPackDir', () => {
  async function built() {
    const root = await tempDir();
    const { inputs, store } = await syntheticInputs(path.join(root, 'store'));
    const { signer, keys } = await testSigner();
    const result = await buildPack(inputs, store, path.join(root, 'out'), signer);
    const copy = path.join(root, 'copy');
    await cp(result.packDir, copy, { recursive: true });
    return { dir: copy, keys };
  }

  it('rejects an untrusted key', async () => {
    const { dir } = await built();
    const other = await testSigner('isharaar-other-1');
    await expect(verifyPackDir(dir, other.keys)).rejects.toThrow(/untrusted key/);
  });

  it('rejects a trusted key id with the wrong key material', async () => {
    const { dir } = await built();
    const impostor = await testSigner('isharaar-test-1');
    await expect(verifyPackDir(dir, impostor.keys)).rejects.toThrow(/signature is invalid/);
  });

  it('rejects an edited manifest', async () => {
    const { dir, keys } = await built();
    const file = path.join(dir, 'manifest.json');
    await writeFile(file, (await readFile(file, 'utf8')).replace('"min_app":"1.0.0"', '"min_app":"0.0.1"'));
    await expect(verifyPackDir(dir, keys)).rejects.toThrow(PackVerificationError);
  });

  it('rejects files the manifest does not list', async () => {
    const { dir, keys } = await built();
    await writeFile(path.join(dir, 'm', 'extra.mp4'), 'smuggled');
    await expect(verifyPackDir(dir, keys)).rejects.toThrow(/unlisted file/);
  });
});
