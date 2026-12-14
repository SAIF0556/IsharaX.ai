import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseSignatureEnvelope, parseManifest } from '../../src/pack-format/manifest.ts';
import { buildPack } from '../../src/packbuilder/build.ts';
import {
  applyDeltaToDir,
  applyDeltaToFiles,
  assertDeltaReproduces,
  buildDelta,
  DeltaError,
  verifyDelta,
} from '../../src/packbuilder/delta.ts';
import { verifyCatalog } from '../../src/packbuilder/catalog.ts';
import { planUpload, stagePack } from '../../src/packbuilder/stage.ts';
import { executeUploadPlan } from '../../src/packbuilder/upload.ts';
import { sha256Bytes } from '../../src/storage/hash.ts';
import { LocalObjectStore, ObjectExistsError } from '../../src/storage/object-store.ts';
import { syntheticInputs, tempDir, testSigner } from '../support/pack-fixtures.ts';

/** Chapter pack; v2 renames a lemma (pack.db changes) and swaps one media file. */
async function chapterVersions() {
  const root = await tempDir();
  const { signer, keys } = await testSigner();
  const build = async (version: number, mutate: boolean) => {
    const { inputs, store } = await syntheticInputs(path.join(root, `store${version}`), {
      signPaddingBytes: mutate ? 7 : 0,
    });
    inputs.spec = {
      ...inputs.spec,
      packId: 'ch-plants',
      kind: 'chapter',
      version,
      prevVersion: version > 1 ? 1 : null,
      fingerspelling: false,
    };
    return buildPack(inputs, store, path.join(root, `out${version}`), signer);
  };
  const v1 = await build(1, false);
  const v2 = await build(2, true);
  return { root, signer, keys, v1, v2 };
}

const sha = async (f: string) => sha256Bytes(await readFile(f));

describe('delta', () => {
  it('lists only changed, added and removed files and reproduces the new pack', async () => {
    const { v1, v2 } = await chapterVersions();
    const delta = buildDelta(v1.manifest, v1.manifestSha256, v2.manifest, v2.manifestSha256);
    const oldMedia = new Set(v1.manifest.files.map((f) => f.path));
    expect(delta.add.map((f) => f.path)).toContain('pack.db');
    // Unchanged media is not re-downloaded.
    expect(delta.add.every((f) => !oldMedia.has(f.path) || f.path === 'pack.db')).toBe(true);
    expect(delta.add.length).toBeLessThan(v2.manifest.files.length);
    expect(delta.remove.every((p) => oldMedia.has(p))).toBe(true);
    expect(delta.unchanged + delta.add.length).toBe(v2.manifest.files.length);
    assertDeltaReproduces(v1.manifest, delta, v2.manifest);
    expect(applyDeltaToFiles(v1.manifest.files, delta)).toEqual(v2.manifest.files);
  });

  it('detects a delta that does not reproduce the target', async () => {
    const { v1, v2 } = await chapterVersions();
    const delta = buildDelta(v1.manifest, v1.manifestSha256, v2.manifest, v2.manifestSha256);
    const bad = { ...delta, remove: [] };
    if (delta.remove.length > 0)
      expect(() => assertDeltaReproduces(v1.manifest, bad, v2.manifest)).toThrow(DeltaError);
    const bogus = { ...delta, remove: ['m/' + '0'.repeat(64) + '.mp4'] };
    expect(() => applyDeltaToFiles(v1.manifest.files, bogus)).toThrow(/does not have/);
  });

  it('refuses downgrades, other packs and revocations', async () => {
    const { v1, v2 } = await chapterVersions();
    expect(() => buildDelta(v2.manifest, 'a', v1.manifest, 'b')).toThrow(/higher version/);
    expect(() => buildDelta(v1.manifest, 'a', { ...v2.manifest, pack_id: 'other' }, 'b')).toThrow(
      /one pack_id/,
    );
    expect(() => buildDelta(v1.manifest, 'a', { ...v2.manifest, revoked: true }, 'b')).toThrow(/revocation/);
  });

  it('applies on disk using only the old pack plus the named files', async () => {
    const { root, v1, v2 } = await chapterVersions();
    const delta = buildDelta(v1.manifest, v1.manifestSha256, v2.manifest, v2.manifestSha256);
    const out = path.join(root, 'applied');
    const files = await applyDeltaToDir(v1.packDir, delta, v2.packDir, out);
    for (const f of files) expect(await sha(path.join(out, f.path))).toBe(f.sha256);
    expect(parseManifest(JSON.parse(await readFile(path.join(out, 'manifest.json'), 'utf8'))).version).toBe(
      2,
    );
    // Wrong starting point is rejected.
    await expect(applyDeltaToDir(v2.packDir, delta, v2.packDir, path.join(root, 'x'))).rejects.toThrow(
      /starts from/,
    );
  });
});

describe('stagePack', () => {
  it('stages a static tree, a signed catalog and a verifiable signed delta', async () => {
    const { root, signer, keys, v1, v2 } = await chapterVersions();
    const out = path.join(root, 'site');
    await stagePack({ packDir: v1.packDir, outDir: out, signer, now: new Date('2026-10-25T00:00:00Z') });
    const second = await stagePack({ packDir: v2.packDir, outDir: out, signer, previousPackDir: v1.packDir });
    expect(second.isLatest).toBe(true);

    const catalog = verifyCatalog(
      await readFile(path.join(out, 'index.json')),
      parseSignatureEnvelope(JSON.parse(await readFile(path.join(out, 'index.sig'), 'utf8'))),
      keys,
    );
    expect(catalog.packs).toEqual([
      expect.objectContaining({
        pack_id: 'ch-plants',
        kind: 'chapter',
        version: 2,
        min_app: '1.0.0',
        total_bytes: v2.manifest.total_bytes,
        manifest_sha256: v2.manifestSha256,
        deltas: [expect.objectContaining({ from_version: 1, path: 'ch-plants/v2/delta-from-v1.json' })],
      }),
    ]);
    // Layout the mobile httpPackSource reads.
    expect(await sha(path.join(out, 'ch-plants/manifest.json'))).toBe(v2.manifestSha256);
    expect(await sha(path.join(out, 'ch-plants/v2/pack.db'))).toBe(v2.packDbSha256);
    expect(await sha(path.join(out, 'ch-plants/v1/manifest.json'))).toBe(v1.manifestSha256);

    const deltaBytes = await readFile(path.join(out, 'ch-plants/v2/delta-from-v1.json'));
    expect(sha256Bytes(deltaBytes)).toBe(catalog.packs[0]!.deltas![0]!.sha256);
    const env = parseSignatureEnvelope(
      JSON.parse(await readFile(path.join(out, 'ch-plants/v2/delta-from-v1.sig'), 'utf8')),
    );
    const delta = verifyDelta(deltaBytes, env, keys);
    expect(delta.to_manifest_sha256).toBe(v2.manifestSha256);
    // A tampered delta fails signature verification.
    expect(() =>
      verifyDelta(
        Buffer.from(deltaBytes.toString().replace('"from_version":1', '"from_version":0')),
        env,
        keys,
      ),
    ).toThrow();
    // A manifest signature is not a delta signature (domain separation).
    const manifestSig = parseSignatureEnvelope(
      JSON.parse(await readFile(path.join(out, 'ch-plants/v2/manifest.sig'), 'utf8')),
    );
    expect(() => verifyDelta(deltaBytes, manifestSig, keys)).toThrow(/signature/);
  });

  it('is idempotent, never rewinds the latest pointer, and refuses changed immutable bytes', async () => {
    const { root, signer, v1, v2 } = await chapterVersions();
    const out = path.join(root, 'site');
    await stagePack({ packDir: v2.packDir, outDir: out, signer });
    await stagePack({ packDir: v2.packDir, outDir: out, signer });
    const old = await stagePack({ packDir: v1.packDir, outDir: out, signer });
    expect(old.isLatest).toBe(false);
    expect(old.catalog.packs[0]!.version).toBe(2);
    expect(await sha(path.join(out, 'ch-plants/manifest.json'))).toBe(v2.manifestSha256);
    await writeFile(path.join(out, 'ch-plants/v2/pack.db'), 'tampered');
    await expect(stagePack({ packDir: v2.packDir, outDir: out, signer })).rejects.toThrow(/immutable/);
  });

  it('refuses a pack signed by another key', async () => {
    const { root, v1 } = await chapterVersions();
    const other = await testSigner('other-key-1');
    await expect(
      stagePack({ packDir: v1.packDir, outDir: path.join(root, 'site'), signer: other.signer }),
    ).rejects.toThrow(/untrusted|invalid/);
  });
});

describe('upload plan and uploader', () => {
  it('orders payload before manifests, pointers and catalog, and marks mutable objects', async () => {
    const { root, signer, v1 } = await chapterVersions();
    const out = path.join(root, 'site');
    await stagePack({ packDir: v1.packDir, outDir: out, signer });
    const plan = await planUpload(out);
    const keys = plan.items.map((i) => i.key);
    const idx = (k: string) => keys.indexOf(k);
    expect(idx('ch-plants/v1/pack.db')).toBeLessThan(idx('ch-plants/v1/manifest.json'));
    expect(idx('ch-plants/v1/manifest.json')).toBeLessThan(idx('ch-plants/manifest.json'));
    expect(idx('ch-plants/manifest.json')).toBeLessThan(idx('index.json'));
    expect(keys.at(-1)).toBe('index.sig');
    expect(plan.items.find((i) => i.key === 'index.json')).toMatchObject({ overwrite: true });
    expect(plan.items.find((i) => i.key === 'ch-plants/v1/pack.db')).toMatchObject({ overwrite: false });
    expect(plan.totals.objects).toBe(keys.length);

    // The (separate) uploader works against any ObjectStore; a local one here, no network.
    const store = new LocalObjectStore(path.join(root, 'bucket'));
    const first = await executeUploadPlan(plan, out, store);
    expect(first.uploaded).toBe(keys.length);
    const again = await executeUploadPlan(plan, out, store);
    expect(again.skipped).toBe(keys.filter((k) => !plan.items.find((i) => i.key === k)!.overwrite).length);

    // Same-length tampered immutable object in bucket must reject instead of skipping.
    const dbFile = path.join(root, 'bucket/ch-plants/v1/pack.db');
    const origBytes = await readFile(dbFile);
    const flipped = Buffer.from(origBytes);
    flipped[0] = (flipped[0]! + 1) & 0xff;
    await writeFile(dbFile, flipped);
    await expect(executeUploadPlan(plan, out, store)).rejects.toBeInstanceOf(ObjectExistsError);

    await writeFile(path.join(out, 'ch-plants/v1/pack.db'), 'changed after planning');
    await expect(executeUploadPlan(plan, out, store)).rejects.toThrow(/changed since the plan/);
  });

  it('keeps delta list idempotent when re-staging the same version with --previous, and uses client URL keys', async () => {
    const { root, signer, keys, v1, v2 } = await chapterVersions();
    const out = path.join(root, 'site');
    await stagePack({ packDir: v1.packDir, outDir: out, signer });
    await stagePack({ packDir: v2.packDir, outDir: out, signer, previousPackDir: v1.packDir });
    await stagePack({ packDir: v2.packDir, outDir: out, signer, previousPackDir: v1.packDir });

    const plan = await planUpload(out);
    const planKeys = plan.items.map((i) => i.key);
    expect(planKeys).toContain('ch-plants/manifest.json');
    expect(planKeys).toContain('ch-plants/v2/pack.db');

    const catalog = verifyCatalog(
      await readFile(path.join(out, 'index.json')),
      parseSignatureEnvelope(JSON.parse(await readFile(path.join(out, 'index.sig'), 'utf8'))),
      keys,
    );
    expect(catalog.packs[0]?.deltas).toHaveLength(1);
    expect(catalog.packs[0]?.deltas?.[0]?.from_version).toBe(1);
  });
});
