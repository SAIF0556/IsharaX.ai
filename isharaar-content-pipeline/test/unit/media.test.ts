import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { CommandError, runCommand } from '../../src/media/run.ts';
import { framingChecker } from '../../src/media/framing.ts';
import { isFastStart, topLevelBoxes } from '../../src/media/mp4.ts';
import { parseProbe } from '../../src/media/probe.ts';
import { checkMaster, checkRendition, summarise } from '../../src/media/qc.ts';
import { argsFor, chooseOutputFps, h264Args, h264CompactArgs } from '../../src/media/renditions.ts';
import { parseWebpHeader } from '../../src/media/webp.ts';
import { fakeMp4, fakeWebp, ffprobeJson } from '../support/media-fixtures.ts';

describe('parseProbe', () => {
  it('reads display size after rotation metadata', () => {
    const p = parseProbe(ffprobeJson({ width: 1920, height: 1080, rotation: -90 }));
    expect(p.video).toMatchObject({ width: 1080, height: 1920, rotation: 270, fps: 30 });
  });

  it('handles NTSC rates and missing audio', () => {
    const p = parseProbe(ffprobeJson({ width: 1920, height: 1080, fps: '30000/1001' }));
    expect(p.video?.fps).toBeCloseTo(29.97, 2);
    expect(p.hasAudio).toBe(false);
    expect(p.durationMs).toBe(3000);
  });
});

describe('chooseOutputFps', () => {
  it.each([
    [
      { num: 30, den: 1 },
      { num: 30, den: 1 },
    ],
    [
      { num: 25, den: 1 },
      { num: 25, den: 1 },
    ],
    [
      { num: 60, den: 1 },
      { num: 30, den: 1 },
    ],
    [
      { num: 50, den: 1 },
      { num: 25, den: 1 },
    ],
    [
      { num: 60000, den: 1001 },
      { num: 30000, den: 1001 },
    ],
    [
      { num: 48, den: 1 },
      { num: 30, den: 1 },
    ],
    [
      { num: 120, den: 1 },
      { num: 30, den: 1 },
    ],
  ])('%o → %o', (input, expected) => {
    expect(chooseOutputFps(input)).toEqual(expected);
  });
});

describe('ffmpeg arguments', () => {
  const landscape = parseProbe(ffprobeJson({ width: 1920, height: 1080, fps: '60/1' }));
  const portrait = parseProbe(ffprobeJson({ width: 1080, height: 1920 }));

  it('encodes sign clips per the spec, plus the hardening flags', () => {
    const args = h264Args('in.mov', 'out.mp4', landscape).join(' ');
    for (const expected of [
      '-an',
      '-profile:v main',
      '-level:v 3.1',
      '-crf 26',
      '-maxrate 700k',
      '-bufsize 1400k',
      '-g 30 -keyint_min 30 -sc_threshold 0',
      '-movflags +faststart',
      '-map_metadata -1',
      '-bf 2',
      'format=yuv420p',
      'scale=-2:480',
      'fps=30',
      '-color_range tv',
    ]) {
      expect(args).toContain(expected);
    }
    expect(args.endsWith('out.mp4')).toBe(true);
  });

  it('uses aggressive 360p/24fps compression in h264CompactArgs for >5s clips', () => {
    const args = h264CompactArgs('in.mov', 'out.mp4', landscape).join(' ');
    for (const expected of [
      'scale=-2:360',
      'fps=24',
      '-crf 33',
      '-maxrate 220k',
      '-bufsize 440k',
      '-movflags +faststart',
    ]) {
      expect(args).toContain(expected);
    }
  });

  it('scales portrait masters by their short side', () => {
    expect(h264Args('in.mov', 'o.mp4', portrait).join(' ')).toContain('scale=480:-2');
  });

  it('applies trims as input seeks', () => {
    const args = h264Args('in.mov', 'o.mp4', landscape, { startMs: 1200, endMs: 2500 });
    expect(args.slice(3, 7)).toEqual(['-ss', '1.200', '-to', '2.500']);
    expect(args.indexOf('-ss')).toBeLessThan(args.indexOf('-i'));
  });

  it('takes the thumbnail at 40% of the clip', () => {
    const sign = parseProbe(ffprobeJson({ width: 854, height: 480, durationS: 3 }));
    const args = argsFor('thumb_240', 'sign.mp4', 't.webp', sign);
    expect(args.slice(3, 5)).toEqual(['-ss', '1.200']);
    expect(args.join(' ')).toContain('-frames:v 1');
  });

  it('never passes arguments through a shell', () => {
    // A hostile file name stays one argv entry.
    const args = h264Args('a b;rm -rf.mov', 'o.mp4', landscape);
    expect(args).toContain('a b;rm -rf.mov');
  });
});

describe('QC', () => {
  it('rejects low-resolution and low-frame-rate masters (no upscaling, ≥25 fps)', () => {
    const low = parseProbe(ffprobeJson({ width: 640, height: 360, fps: '24/1' }));
    const checks = checkMaster('sign', low).map((f) => f.check);
    expect(checks).toEqual(['master.resolution', 'master.fps']);
    expect(checkMaster('sign', parseProbe(ffprobeJson({ width: 1920, height: 1080 })))).toEqual([]);
  });

  it('passes a spec-conformant sign rendition', () => {
    const probe = parseProbe(ffprobeJson({ width: 854, height: 480, durationS: 3 }));
    expect(
      checkRendition('sign', 'sign_480', { type: 'video', probe, bytes: 200_000, fastStart: true }),
    ).toEqual([]);
  });

  it('flags audio, slow start, wrong profile and duration as errors', () => {
    const probe = parseProbe(
      ffprobeJson({ width: 854, height: 480, durationS: 5, audio: true, profile: 'High' }),
    );
    const findings = checkRendition('sign', 'sign_480', {
      type: 'video',
      probe,
      bytes: 200_000,
      fastStart: false,
    });
    expect(findings.map((f) => f.check).sort()).toEqual(
      ['sign_480.audio', 'sign_480.duration', 'sign_480.faststart', 'sign_480.profile'].sort(),
    );
    expect(summarise(findings).status).toBe('failed');
  });

  it('treats oversize files as warnings, not failures', () => {
    const probe = parseProbe(ffprobeJson({ width: 854, height: 480, durationS: 3 }));
    const report = summarise(
      checkRendition('sign', 'sign_480', { type: 'video', probe, bytes: 400_000, fastStart: true }),
    );
    expect(report.status).toBe('passed_with_warnings');
  });

  it('checks WebP renditions from their headers', () => {
    const ok = checkRendition('sign', 'sign_360_webp', {
      type: 'webp',
      info: { width: 640, height: 360, animated: true },
      bytes: 90_000,
    });
    expect(ok).toEqual([]);
    const still = checkRendition('sign', 'sign_360_webp', {
      type: 'webp',
      info: { width: 640, height: 360, animated: false },
      bytes: 90_000,
    });
    expect(still.map((f) => f.check)).toEqual(['sign_360_webp.animation']);
    const bigThumb = checkRendition('sign', 'thumb_240', {
      type: 'webp',
      info: { width: 320, height: 180, animated: false },
      bytes: 9_000,
    });
    expect(bigThumb.map((f) => f.check)).toEqual(['thumb_240.resolution']);
  });
});

describe('container parsing', () => {
  let dir: string;
  beforeAll(async () => {
    dir = await mkdtemp(path.join(tmpdir(), 'isharaar-media-test-'));
  });

  it('detects fast start from top-level box order', async () => {
    const good = path.join(dir, 'good.mp4');
    const bad = path.join(dir, 'bad.mp4');
    await writeFile(good, fakeMp4(['ftyp', 'moov', 'mdat']));
    await writeFile(bad, fakeMp4(['ftyp', 'free', 'mdat', 'moov']));
    expect(await topLevelBoxes(bad)).toEqual(['ftyp', 'free', 'mdat', 'moov']);
    expect(await isFastStart(good)).toBe(true);
    expect(await isFastStart(bad)).toBe(false);
  });

  it('reads WebP canvas size and animation flag', () => {
    expect(parseWebpHeader(fakeWebp(640, 360, true))).toEqual({ width: 640, height: 360, animated: true });
    expect(parseWebpHeader(fakeWebp(240, 240, false))).toEqual({ width: 240, height: 240, animated: false });
    expect(() => parseWebpHeader(Buffer.alloc(40))).toThrow(/not a WebP/);

    const vp8 = Buffer.alloc(32);
    vp8.write('RIFF', 0, 'latin1');
    vp8.write('WEBP', 8, 'latin1');
    vp8.write('VP8 ', 12, 'latin1');
    vp8[23] = 0x9d;
    vp8[24] = 0x01;
    vp8[25] = 0x2a;
    vp8.writeUInt16LE(320, 26);
    vp8.writeUInt16LE(240, 28);
    expect(parseWebpHeader(vp8)).toEqual({ animated: false, width: 320, height: 240 });

    const vp8l = Buffer.alloc(32);
    vp8l.write('RIFF', 0, 'latin1');
    vp8l.write('WEBP', 8, 'latin1');
    vp8l.write('VP8L', 12, 'latin1');
    vp8l[20] = 0x2f;
    vp8l.writeUInt32LE((319 & 0x3fff) | ((239 & 0x3fff) << 14), 21);
    expect(parseWebpHeader(vp8l)).toEqual({ animated: false, width: 320, height: 240 });
  });
});

describe('runCommand and framingChecker', () => {
  const binDir = path.resolve(import.meta.dirname, '../support/fake-bin');

  it('captures stderrTail on non-zero exit, missing binaries, timeouts and aborts', async () => {
    await expect(
      runCommand(process.execPath, ['-e', 'process.stderr.write("oops"); process.exit(1)']),
    ).rejects.toMatchObject({ name: 'CommandError', stderrTail: 'oops' });

    await expect(runCommand('definitely-not-a-real-binary-xyz', [])).rejects.toThrow(/could not be started/);
    await expect(runCommand(process.execPath, ['-e', 'setTimeout(() => {}, 5000)'], 50)).rejects.toThrow(
      /timed out/,
    );

    const controller = new AbortController();
    const pending = runCommand(
      process.execPath,
      ['-e', 'setTimeout(() => {}, 5000)'],
      5000,
      controller.signal,
    );
    setTimeout(() => controller.abort(), 30);
    await expect(pending).rejects.toBeInstanceOf(CommandError);
    await expect(pending).rejects.toThrow(/aborted/);
  });

  it('runs configured framing checkers for ok, cropped and invalid JSON outputs', async () => {
    expect(await framingChecker(path.join(binDir, 'framing-ok')).check('clip.mp4', 'sign_480')).toBeNull();
    expect(await framingChecker(path.join(binDir, 'framing-cropped')).check('clip.mp4', 'sign_480')).toEqual({
      level: 'error',
      check: 'sign_480.framing',
      detail: 'left wrist out',
    });
    await expect(
      framingChecker(path.join(binDir, 'framing-garbage')).check('clip.mp4', 'sign_480'),
    ).rejects.toThrow(/framing-garbage/);
  });
});
