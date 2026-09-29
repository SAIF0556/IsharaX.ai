// End-to-end transcode with the real ffmpeg/ffprobe binaries (CI installs them; locally the
// suite is skipped if they are missing). Proves the recipes in src/media/renditions.ts produce
// renditions that pass our own QC from a realistic studio master: ProRes 4:2:2, 1080p, 60 fps,
// with an audio track that must be stripped.

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { processTranscodeJob, type TranscodeDeps } from '../../src/ingest/transcode.ts';
import { createLogger } from '../../src/log/logger.ts';
import { framingChecker } from '../../src/media/framing.ts';
import { probe } from '../../src/media/probe.ts';
import { LocalObjectStore } from '../../src/storage/object-store.ts';
import { tempDir } from '../support/pack-fixtures.ts';
import { useTestDb } from './helpers.ts';

const FFMPEG = process.env.FFMPEG_PATH ?? 'ffmpeg';
const FFPROBE = process.env.FFPROBE_PATH ?? 'ffprobe';

function available(bin: string): boolean {
  try {
    execFileSync(bin, ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

const hasFfmpeg = available(FFMPEG) && available(FFPROBE);

describe.skipIf(!hasFfmpeg)('real ffmpeg transcode', () => {
  const t = useTestDb();
  let deps: TranscodeDeps;
  let pipelineDb: pg.Pool;
  let work: string;

  beforeAll(async () => {
    work = await tempDir();
    pipelineDb = new pg.Pool({ connectionString: t.url, options: '-c role=content_pipeline', max: 2 });
    deps = {
      db: pipelineDb,
      stores: {
        masters: new LocalObjectStore(path.join(work, 'masters')),
        derived: new LocalObjectStore(path.join(work, 'derived')),
        packs: new LocalObjectStore(path.join(work, 'packs')),
      },
      ffmpegPath: FFMPEG,
      ffprobePath: FFPROBE,
      framing: framingChecker(undefined),
      logger: createLogger('silent'),
    };
  });

  afterAll(async () => {
    await pipelineDb?.end();
  });

  async function master(name: string, args: string[]): Promise<string> {
    const file = path.join(work, name);
    execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args, file]);
    const key = `masters/00000000-0000-4000-8000-${String(Math.floor(Math.random() * 1e12)).padStart(12, '0')}${path.extname(name)}`;
    await deps.stores.masters.putFile(key, file, { contentType: 'application/octet-stream' });
    return key;
  }

  it('turns a ProRes 4:2:2 60 fps master with audio into spec-conformant renditions', async () => {
    const masterKey = await master('sign.mov', [
      '-f', 'lavfi', '-i', 'testsrc2=size=1920x1080:rate=60:duration=3',
      '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3',
      '-shortest', '-c:v', 'prores_ks', '-profile:v', '3', '-c:a', 'pcm_s16le',
    ]); // prettier-ignore
    const outcome = await processTranscodeJob(deps, { masterKey, kind: 'sign' });
    expect(outcome.outcome, JSON.stringify(outcome.qc)).toBe('accepted');
    if (outcome.outcome !== 'accepted') return;
    const errors = outcome.qc.findings.filter((f) => f.level === 'error');
    expect(errors).toEqual([]);

    const sign = outcome.assets.find((a) => a.rendition === 'sign_480')!;
    const p = await probe(FFPROBE, path.join(work, 'derived', sign.storageKey));
    expect(p.video).toMatchObject({
      codec: 'h264',
      profile: 'Main',
      pixFmt: 'yuv420p',
      width: 854,
      height: 480,
    });
    expect(p.video?.fps).toBeCloseTo(30, 1);
    expect(p.hasAudio).toBe(false);
    // Budget sanity: a 3 s clip at ≤700 kbps is well under 0.35 MB.
    expect(sign.bytes).toBeLessThan(350_000);
  });

  it('is deterministic for the same master on the same machine', async () => {
    const args = ['-f', 'lavfi', '-i', 'testsrc2=size=1280x720:rate=30:duration=2.5', '-c:v', 'prores_ks'];
    const a = await processTranscodeJob(deps, { masterKey: await master('a.mov', args), kind: 'sign' });
    const b = await processTranscodeJob(deps, { masterKey: await master('b.mov', args), kind: 'sign' });
    expect(a.outcome === 'accepted' && b.outcome === 'accepted').toBe(true);
    if (a.outcome !== 'accepted' || b.outcome !== 'accepted') return;
    expect(b.assets.map((x) => x.sha256)).toEqual(a.assets.map((x) => x.sha256));
  });

  it('renders concept pictures to a 320 px WebP', async () => {
    const masterKey = await master('pic.png', [
      '-f',
      'lavfi',
      '-i',
      'testsrc2=size=800x600',
      '-frames:v',
      '1',
    ]);
    const outcome = await processTranscodeJob(deps, { masterKey, kind: 'picture' });
    expect(outcome.outcome, JSON.stringify(outcome.qc)).toBe('accepted');
  });
});
