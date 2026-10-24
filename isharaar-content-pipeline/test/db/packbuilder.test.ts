import path from 'node:path';
import Database from 'better-sqlite3';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedDev, type SeedResult } from '../../src/dev/seed.ts';
import { syncEnglishLemmaMap } from '../../src/lemma/sync.ts';
import { buildPack } from '../../src/packbuilder/build.ts';
import { PackInputError, resolvePackInputs, type PackSpec } from '../../src/packbuilder/inputs.ts';
import { licenceCompleteness } from '../../src/packbuilder/licences.ts';
import { PackVersionConflictError, recordBuild } from '../../src/packbuilder/record.ts';
import { verifyPackDir } from '../../src/packbuilder/verify.ts';
import { LocalObjectStore } from '../../src/storage/object-store.ts';
import { tempDir, testSigner } from '../support/pack-fixtures.ts';
import { makeReviewer, review, setStatus, useTestDb } from './helpers.ts';

const t = useTestDb();
let seed: SeedResult;
let derived: LocalObjectStore;
let pipelineDb: pg.Pool;

const spec = (overrides: Partial<PackSpec> = {}): PackSpec => ({
  packId: 'starter',
  kind: 'starter',
  version: 1,
  prevVersion: null,
  minApp: '1.0.0',
  tag: 'starter',
  fingerspelling: true,
  webp: false,
  ...overrides,
});

beforeAll(async () => {
  derived = new LocalObjectStore(path.join(await tempDir(), 'derived'));
  seed = await seedDev(t.db, derived, { env: 'test' });
  pipelineDb = new pg.Pool({ connectionString: t.url, options: '-c role=content_pipeline', max: 2 });
  await syncEnglishLemmaMap(pipelineDb);
});

afterAll(async () => {
  await pipelineDb?.end();
});

async function build(s: PackSpec = spec()) {
  const inputs = await resolvePackInputs(pipelineDb, s);
  const { signer, keys } = await testSigner();
  const result = await buildPack(inputs, derived, path.join(await tempDir(), 'out'), signer);
  return { inputs, result, keys, signer };
}

describe('starter pack from approved content (BE-2.6)', () => {
  it('ships every approved starter word and all 36 fingerspelling clips, and verifies', async () => {
    const { inputs, result, keys } = await build();
    expect(inputs.words).toHaveLength(seed.wordIds.length);
    expect(inputs.fsClips.map((c) => c.glyph).join('')).toBe('0123456789abcdefghijklmnopqrstuvwxyz');
    const manifest = await verifyPackDir(result.packDir, keys);
    expect(Object.keys(manifest.reviewers)).toHaveLength(seed.wordIds.length + 36);
    expect(result.sizeReport.totalBytes).toBeLessThan(result.sizeReport.budgetBytes);
  });

  it('includes generated inflections and credits only consenting signers', async () => {
    const { result } = await build();
    const db = new Database(path.join(result.packDir, 'pack.db'), { readonly: true });
    const hit = (s: string) =>
      db
        .prepare("SELECT word_id FROM lemma_map WHERE lang = 'en' AND surface_form = ? ORDER BY rank LIMIT 1")
        .get(s);
    expect(hit('mice')).toBeDefined();
    expect(hit('leaves')).toBeDefined();
    expect(hit('written')).toBeDefined();
    const signers = db.prepare('SELECT display_name FROM signers').all();
    expect(signers).toEqual([{ display_name: 'Dev Signer (credited)' }]);
    const orphanCredit = db
      .prepare(
        'SELECT count(*) AS n FROM media WHERE signer_id IS NOT NULL AND signer_id NOT IN (SELECT id FROM signers)',
      )
      .get() as {
      n: number;
    };
    expect(orphanCredit.n).toBe(0);
    db.close();
  });

  it('keeps shipping the approved version while a word is being re-edited', async () => {
    const id = seed.wordIds[0]!;
    await setStatus(t.db, id, 'draft');
    await t.db.query(`update public.words set lemma_en = 'plantx' where id = $1`, [id]);
    const { inputs } = await build();
    const shipped = inputs.words.find((w) => w.id === id);
    expect(shipped).toMatchObject({ version: 1, lemmaEn: 'plant' });
  });

  it('drops retired words', async () => {
    const id = seed.wordIds[1]!;
    await setStatus(t.db, id, 'retired');
    const { inputs } = await build();
    expect(inputs.words.find((w) => w.id === id)).toBeUndefined();
  });
});

describe('release gates', () => {
  it('fails when a tagged word has never been approved', async () => {
    const { rows } = await t.db.query<{ id: string }>(
      `insert into public.words (lemma_en, category) values ('unreviewed', 'science') returning id`,
    );
    await t.db.query(`insert into public.word_tags (word_id, tag) values ($1, 'gate-test')`, [rows[0]!.id]);
    await expect(
      resolvePackInputs(pipelineDb, spec({ tag: 'gate-test', fingerspelling: false })),
    ).rejects.toThrow(/has no approved version/);
  });

  it('fails when a letter clip is missing', async () => {
    await setStatus(t.db, seed.letterIds[16]!, 'retired'); // 'q'
    await expect(resolvePackInputs(pipelineDb, spec())).rejects.toThrow(
      /fingerspelling clips not approved for: q/,
    );
    await setStatus(t.db, seed.letterIds[16]!, 'draft');
    await setStatus(t.db, seed.letterIds[16]!, 'in_review');
    for (const r of seed.reviewerIds.slice(0, 3)) await review(t.db, seed.letterIds[16]!, r, 'approve');
    await setStatus(t.db, seed.letterIds[16]!, 'approved');
    await expect(resolvePackInputs(pipelineDb, spec())).resolves.toBeDefined();
  });

  it('release builds refuse dev_only and refused licences; cleared ones pass (Phase 5)', async () => {
    const releaseSpec = spec({ release: true });
    // Fixture licences start as dev_only: fine for a dev build, blocked for release.
    await expect(resolvePackInputs(pipelineDb, spec())).resolves.toBeDefined();
    await expect(resolvePackInputs(pipelineDb, releaseSpec)).rejects.toThrow(
      /licence status is dev_only, release needs cleared/,
    );
    await t.db.query('update public.licences set status = $2 where id = $1', [seed.licenceId, 'refused']);
    await expect(resolvePackInputs(pipelineDb, releaseSpec)).rejects.toThrow(
      /licence status is refused, release needs cleared/,
    );
    await t.db.query(
      `update public.licences set status = 'cleared', cleared_at = now() where id = $1`,
      [seed.licenceId],
    );
    try {
      await expect(resolvePackInputs(pipelineDb, releaseSpec)).resolves.toBeDefined();
    } finally {
      await t.db.query(`update public.licences set status = 'dev_only', cleared_at = null where id = $1`, [
        seed.licenceId,
      ]);
    }
  });

  it('cannot mark a licence cleared without evidence', async () => {
    await expect(
      t.db.query(
        `insert into public.licences (kind, attribution, redistribution_offline, status, cleared_at)
         values ('OTHER', 'x', true, 'cleared', now())`,
      ),
    ).rejects.toThrow(/licences_cleared_evidence/);
  });

  it('fails the whole build on a licence that cannot ship offline (BE-2.5)', async () => {
    await t.db.query('update public.licences set redistribution_offline = false where id = $1', [
      seed.licenceId,
    ]);
    try {
      const error = await resolvePackInputs(pipelineDb, spec()).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(PackInputError);
      expect((error as PackInputError).problems).toContain(
        `licence ${seed.licenceId} (CC_BY_SA_4): not licensed for offline redistribution`,
      );
      const report = await licenceCompleteness(pipelineDb);
      expect(report.percent).toBe(0);
    } finally {
      await t.db.query('update public.licences set redistribution_offline = true where id = $1', [
        seed.licenceId,
      ]);
    }
  });
});

describe('release records (BE-2.7 immutability)', () => {
  it('reproduces a recorded version and refuses changed content under the same number', async () => {
    const first = await build(spec({ version: 10 }));
    expect(await recordBuild(pipelineDb, first.inputs, first.result, first.signer.keyId)).toBe('recorded');
    const again = await build(spec({ version: 10 }));
    expect(await recordBuild(pipelineDb, again.inputs, again.result, again.signer.keyId)).toBe('reproduced');

    const extra = await makeReviewer(t.db, { deaf: true });
    await setStatus(t.db, seed.wordIds[2]!, 'draft');
    await setStatus(t.db, seed.wordIds[2]!, 'in_review');
    for (const r of [...seed.reviewerIds.slice(0, 2), extra.id])
      await review(t.db, seed.wordIds[2]!, r, 'approve');
    await setStatus(t.db, seed.wordIds[2]!, 'approved'); // v2 now ships, so content differs

    const changed = await build(spec({ version: 10 }));
    await expect(
      recordBuild(pipelineDb, changed.inputs, changed.result, changed.signer.keyId),
    ).rejects.toBeInstanceOf(PackVersionConflictError);
    const older = await build(spec({ version: 9 }));
    await expect(recordBuild(pipelineDb, older.inputs, older.result, older.signer.keyId)).rejects.toThrow(
      /older than the latest/,
    );
    await expect(
      t.db.query(`update public.pack_builds set manifest_sha256 = repeat('0', 64)`),
    ).rejects.toThrow(/immutable/);
  });
});

describe('lemma map sync (BE-2.9)', () => {
  it('keeps manual rows and spot-check rejections, and prunes stale generated rows', async () => {
    const { rows } = await t.db.query<{ id: string }>(
      `insert into public.words (lemma_en, category, pos) values ('cat', 'science', '{noun}') returning id`,
    );
    const cat = rows[0]!.id;
    await syncEnglishLemmaMap(pipelineDb);
    await t.db.query(
      `update public.lemma_map set rejected = true where surface_form = 'cats' and word_id = $1`,
      [cat],
    );
    await t.db.query(
      `insert into public.lemma_map (lang, surface_form, word_id, origin, rank) values ('en', 'kitty', $1, 'manual', 1)`,
      [cat],
    );

    await t.db.query(`update public.words set lemma_en = 'cow' where id = $1`, [cat]);
    const result = await syncEnglishLemmaMap(pipelineDb);
    expect(result.pruned).toBeGreaterThanOrEqual(1);

    const { rows: after } = await t.db.query<{ surface_form: string; origin: string; rejected: boolean }>(
      'select surface_form, origin, rejected from public.lemma_map where word_id = $1 order by surface_form',
      [cat],
    );
    expect(after).toEqual([
      { surface_form: 'cats', origin: 'rule', rejected: true },
      { surface_form: 'cow', origin: 'lemma', rejected: false },
      { surface_form: 'cows', origin: 'rule', rejected: false },
      { surface_form: 'kitty', origin: 'manual', rejected: false },
    ]);
  });
});
