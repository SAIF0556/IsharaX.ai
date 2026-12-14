import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { processTranscodeJob, type TranscodeDeps } from '../../src/ingest/transcode.ts';
import { createLogger } from '../../src/log/logger.ts';
import { framingChecker } from '../../src/media/framing.ts';
import { LocalObjectStore } from '../../src/storage/object-store.ts';
import { tempDir } from '../support/pack-fixtures.ts';
import { baseFixture, makeDraftWord, setStatus, useTestDb, type Fixture } from './helpers.ts';

const FAKE_BIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../support/fake-bin');

const t = useTestDb();
let f: Fixture;
let deps: TranscodeDeps;
let pipelineDb: pg.Pool;
let masterSeq = 0;

beforeAll(async () => {
  f = await baseFixture(t.db);
  // Connect exactly as the worker does in production: as the content_pipeline role.
  pipelineDb = new pg.Pool({ connectionString: t.url, options: '-c role=content_pipeline', max: 2 });
  const root = await tempDir();
  deps = {
    db: pipelineDb,
    stores: {
      masters: new LocalObjectStore(path.join(root, 'masters')),
      derived: new LocalObjectStore(path.join(root, 'derived')),
      packs: new LocalObjectStore(path.join(root, 'packs')),
    },
    ffmpegPath: path.join(FAKE_BIN, 'ffmpeg'),
    ffprobePath: path.join(FAKE_BIN, 'ffprobe'),
    framing: framingChecker(undefined),
    logger: createLogger('silent'),
  };
});

afterAll(async () => {
  await pipelineDb?.end();
});

afterEach(() => {
  delete process.env.FAKE_MASTER;
  delete process.env.FAKE_OUTPUT_DURATION_S;
  delete process.env.FAKE_FFMPEG_SLOW_START;
});

async function uploadMaster(content = `master ${masterSeq++}`): Promise<string> {
  const key = `masters/00000000-0000-4000-8000-${String(masterSeq).padStart(12, '0')}.mov`;
  const file = path.join(await tempDir(), 'm.mov');
  await writeFile(file, content);
  await deps.stores.masters.putFile(key, file, { contentType: 'video/quicktime' });
  return key;
}

describe('processTranscodeJob', () => {
  it('produces, stores and registers sign renditions, and attaches them to a draft word', async () => {
    const wordId = await makeDraftWord(t.db, f);
    const masterKey = await uploadMaster();
    const outcome = await processTranscodeJob(deps, {
      masterKey,
      kind: 'sign',
      attach: { wordId, signerId: f.signerId, licenceId: f.licenceId },
    });
    expect(outcome.outcome).toBe('accepted');
    if (outcome.outcome !== 'accepted') return;
    expect(outcome.assets.map((a) => a.rendition)).toEqual(['sign_480', 'sign_360_webp', 'thumb_240']);
    // Framing detection is not configured in tests, so it must surface as a warning, never a pass.
    expect(outcome.qc.status).toBe('passed_with_warnings');
    expect(outcome.qc.findings.map((x) => x.check)).toContain('sign_480.framing');

    for (const a of outcome.assets) {
      expect(a.storageKey).toBe(`derived/${a.sha256}.${a.rendition === 'sign_480' ? 'mp4' : 'webp'}`);
      expect(await deps.stores.derived.head(a.storageKey)).toMatchObject({
        bytes: a.bytes,
        sha256: a.sha256,
      });
    }
    const { rows } = await t.db.query(
      'select kind, asset_id from public.word_assets where word_id = $1 order by kind',
      [wordId],
    );
    expect(rows.map((r) => r.kind)).toEqual(['picture', 'sign', 'sign_webp', 'thumb']);
    const sign = outcome.assets.find((a) => a.rendition === 'sign_480')!;
    expect(rows.find((r) => r.kind === 'sign')?.asset_id).toBe(sign.assetId);
  });

  it('is idempotent: the same master yields the same content-addressed assets', async () => {
    const a = await processTranscodeJob(deps, { masterKey: await uploadMaster('same bytes'), kind: 'sign' });
    const b = await processTranscodeJob(deps, { masterKey: await uploadMaster('same bytes'), kind: 'sign' });
    expect(a.outcome === 'accepted' && b.outcome === 'accepted').toBe(true);
    if (a.outcome !== 'accepted' || b.outcome !== 'accepted') return;
    expect(b.assets.map((x) => x.assetId)).toEqual(a.assets.map((x) => x.assetId));
  });

  it('rejects masters below 480p or 25 fps without encoding anything', async () => {
    process.env.FAKE_MASTER = JSON.stringify({ width: 640, height: 360, fps: '24/1', duration: 3 });
    const outcome = await processTranscodeJob(deps, { masterKey: await uploadMaster(), kind: 'sign' });
    expect(outcome.outcome).toBe('rejected');
    expect(outcome.qc.findings.map((x) => x.check)).toEqual(['master.resolution', 'master.fps']);
  });

  it('rejects renditions that fail QC and registers nothing', async () => {
    process.env.FAKE_OUTPUT_DURATION_S = '6';
    process.env.FAKE_FFMPEG_SLOW_START = '1';
    const before = await t.db.query('select count(*)::int as n from public.media_assets');
    const outcome = await processTranscodeJob(deps, { masterKey: await uploadMaster(), kind: 'sign' });
    expect(outcome.outcome).toBe('rejected');
    expect(outcome.qc.findings.filter((x) => x.level === 'error').map((x) => x.check)).toEqual([
      'sign_480.faststart',
      'sign_480.duration',
    ]);
    const after = await t.db.query('select count(*)::int as n from public.media_assets');
    expect(after.rows[0].n).toBe(before.rows[0].n);
  });

  it('refuses to attach to a word that is already in review without encoding or registering assets', async () => {
    const wordId = await makeDraftWord(t.db, f);
    await setStatus(t.db, wordId, 'in_review');
    const before = await t.db.query('select count(*)::int as n from public.media_assets');
    const outcome = await processTranscodeJob(deps, {
      masterKey: await uploadMaster(),
      kind: 'sign',
      attach: { wordId, signerId: f.signerId, licenceId: f.licenceId },
    });
    expect(outcome.outcome).toBe('rejected');
    expect(outcome.qc.findings).toEqual([
      expect.objectContaining({
        level: 'error',
        check: 'attach.word',
        detail: expect.stringMatching(/in_review/),
      }),
    ]);
    const after = await t.db.query('select count(*)::int as n from public.media_assets');
    expect(after.rows[0].n).toBe(before.rows[0].n);
  });

  it('rejects a trim window past master duration and respects a pre-aborted signal', async () => {
    const before = await t.db.query('select count(*)::int as n from public.media_assets');
    const trimOutcome = await processTranscodeJob(deps, {
      masterKey: await uploadMaster('trim test'),
      kind: 'sign',
      trim: { startMs: 0, endMs: 5000 },
    });
    expect(trimOutcome.outcome).toBe('rejected');
    expect(trimOutcome.qc.findings).toEqual([
      expect.objectContaining({ level: 'error', check: 'master.trim' }),
    ]);

    const controller = new AbortController();
    controller.abort();
    await expect(
      processTranscodeJob(
        { ...deps, signal: controller.signal },
        { masterKey: await uploadMaster('aborted'), kind: 'sign' },
      ),
    ).rejects.toThrow(/aborted/);

    const after = await t.db.query('select count(*)::int as n from public.media_assets');
    expect(after.rows[0].n).toBe(before.rows[0].n);
  });
});

describe('transcode queue', () => {
  it('delivers a queued job to the worker and completes it', async () => {
    const { startBoss, enqueueTranscode, runTranscodeWorker, TRANSCODE_QUEUE } =
      await import('../../src/ingest/queue.ts');
    const boss = await startBoss(t.url, createLogger('silent'));
    try {
      const wordId = await makeDraftWord(t.db, f);
      await runTranscodeWorker(boss, deps);
      const id = await enqueueTranscode(boss, {
        masterKey: await uploadMaster('queued master'),
        kind: 'sign',
        attach: { wordId, signerId: f.signerId, licenceId: f.licenceId },
      });
      let state = '';
      for (let i = 0; i < 100 && state !== 'completed' && state !== 'failed'; i++) {
        await new Promise((r) => setTimeout(r, 200));
        const [job] = await boss.findJobs(TRANSCODE_QUEUE, { id });
        state = job?.state ?? '';
      }
      expect(state).toBe('completed');
      const { rows } = await t.db.query(
        `select count(*)::int as n from public.word_assets where word_id = $1`,
        [wordId],
      );
      expect(rows[0].n).toBe(4);
    } finally {
      await boss.stop({ graceful: false, close: true });
    }
  });
});
