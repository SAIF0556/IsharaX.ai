// Rendition recipes (BE-2.2). Record at 30 fps; deliver 480p H.264 at ~500–800 kbps for sign clips
// (PRD video spec, ITU-T ≥25 fps / ≥100 kbps for sign language), animated WebP for tier C devices
// (FE-1.11), WebP stills for thumbnails and concept pictures.
//
// Beyond the spec's reference command, every video encode also:
//   * forces yuv420p (ProRes/4:2:2 masters otherwise produce High 4:2:2, which Main can't carry
//     and low-end decoders can't play);
//   * tags BT.709 limited range so colour stays consistent across masters;
//   * strips all metadata (phone masters carry GPS and device data) and sets bitexact flags so
//     re-encoding the same master is byte-reproducible for the pack builder;
//   * caps B-frames at 2 (spec: no B-frame-heavy presets on low-end decoders).

import type { ProbeResult, Rational } from './probe.ts';

export type IngestKind = 'sign' | 'letter' | 'example' | 'picture' | 'comment';

export type RenditionName =
  'sign_480' | 'sign_360_webp' | 'thumb_240' | 'picture_320' | 'example_480' | 'comment_480';

export interface RenditionSpec {
  name: RenditionName;
  ext: 'mp4' | 'webp';
  mime: 'video/mp4' | 'image/webp';
  /** Rendition encoded from the master, or from another rendition of the same job. */
  from: 'master' | 'sign_480';
}

export const RENDITIONS: Record<RenditionName, RenditionSpec> = {
  sign_480: { name: 'sign_480', ext: 'mp4', mime: 'video/mp4', from: 'master' },
  sign_360_webp: { name: 'sign_360_webp', ext: 'webp', mime: 'image/webp', from: 'sign_480' },
  thumb_240: { name: 'thumb_240', ext: 'webp', mime: 'image/webp', from: 'sign_480' },
  picture_320: { name: 'picture_320', ext: 'webp', mime: 'image/webp', from: 'master' },
  example_480: { name: 'example_480', ext: 'mp4', mime: 'video/mp4', from: 'master' },
  comment_480: { name: 'comment_480', ext: 'mp4', mime: 'video/mp4', from: 'master' },
};

/** Which renditions each ingest kind produces, in encode order, and the word-asset slot of each. */
export const KIND_PLAN: Record<IngestKind, { rendition: RenditionName; slot: string | null }[]> = {
  sign: [
    { rendition: 'sign_480', slot: 'sign' },
    { rendition: 'sign_360_webp', slot: 'sign_webp' },
    { rendition: 'thumb_240', slot: 'thumb' },
  ],
  letter: [
    { rendition: 'sign_480', slot: 'sign' },
    { rendition: 'sign_360_webp', slot: 'sign_webp' },
  ],
  example: [{ rendition: 'example_480', slot: 'example' }],
  picture: [{ rendition: 'picture_320', slot: 'picture' }],
  comment: [{ rendition: 'comment_480', slot: null }],
};

export interface Trim {
  startMs: number;
  endMs: number;
}

/**
 * Output frame rate: keep 25/30 (and NTSC variants) as recorded, halve 50/60 fps masters, and
 * otherwise normalise to 30. Never invents frames below 25: those masters are rejected earlier.
 */
export function chooseOutputFps(master: Rational): Rational {
  const fps = master.num / master.den;
  // Halve only when the result stays ≥25 fps (50 → 25, 59.94 → 29.97); 48 fps goes to 30 below.
  if (fps >= 49.9 && fps <= 61) return reduce({ num: master.num, den: master.den * 2 });
  if (fps >= 24.99 && fps <= 30.01) return reduce(master);
  return { num: 30, den: 1 };
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function reduce(r: Rational): Rational {
  const g = gcd(r.num, r.den);
  return { num: r.num / g, den: r.den / g };
}

export function rationalString(r: Rational): string {
  return r.den === 1 ? String(r.num) : `${r.num}/${r.den}`;
}

/** Scale so the SHORT side becomes `short`, keeping aspect and even dimensions. */
function scaleShortSide(width: number, height: number, short: number): string {
  return width >= height ? `scale=-2:${short}:flags=lanczos` : `scale=${short}:-2:flags=lanczos`;
}

function fitBox(size: number): string {
  return `scale=w=${size}:h=${size}:force_original_aspect_ratio=decrease:flags=lanczos`;
}

const STRIP_AND_BITEXACT = ['-map_metadata', '-1', '-map_chapters', '-1', '-fflags', '+bitexact'];

interface H264Profile {
  shortSide: number;
  maxFps: number | null;
  crf: string;
  maxrate: string;
  bufsize: string;
}

const SHORT_CLIP_H264: H264Profile = {
  shortSide: 480,
  maxFps: null,
  crf: '26',
  maxrate: '700k',
  bufsize: '1400k',
};

const COMPACT_LONG_H264: H264Profile = {
  shortSide: 360,
  maxFps: 24,
  crf: '33',
  maxrate: '220k',
  bufsize: '440k',
};

function buildH264Args(
  input: string,
  output: string,
  master: ProbeResult,
  profile: H264Profile,
  trim?: Trim,
): string[] {
  if (!master.video) throw new Error('master has no video stream');
  let fps = chooseOutputFps(master.video.fpsRational);
  if (profile.maxFps !== null && fps.num / fps.den > profile.maxFps) {
    fps = { num: profile.maxFps, den: 1 };
  }
  const gop = String(Math.round(fps.num / fps.den));
  const seek = trim ? ['-ss', (trim.startMs / 1000).toFixed(3), '-to', (trim.endMs / 1000).toFixed(3)] : [];
  // prettier-ignore
  return [
    '-hide_banner', '-nostdin', '-y',
    ...seek,
    '-i', input,
    '-map', '0:v:0', '-an', '-sn', '-dn',
    ...STRIP_AND_BITEXACT,
    '-vf', `${scaleShortSide(master.video.width, master.video.height, profile.shortSide)},fps=${rationalString(fps)},format=yuv420p`,
    '-c:v', 'libx264', '-profile:v', 'main', '-level:v', '3.1',
    '-preset', 'slow', '-crf', profile.crf, '-maxrate', profile.maxrate, '-bufsize', profile.bufsize,
    '-g', gop, '-keyint_min', gop, '-sc_threshold', '0', '-bf', '2',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
    '-flags:v', '+bitexact',
    '-movflags', '+faststart',
    output,
  ];
}

export function h264Args(input: string, output: string, master: ProbeResult, trim?: Trim): string[] {
  return buildH264Args(input, output, master, SHORT_CLIP_H264, trim);
}

/** Aggressive compression profile for clips longer than 5s to keep R2 usage within the free-tier cap. */
export function h264CompactArgs(input: string, output: string, master: ProbeResult, trim?: Trim): string[] {
  return buildH264Args(input, output, master, COMPACT_LONG_H264, trim);
}

export function animatedWebpArgs(input: string, output: string, source: ProbeResult): string[] {
  if (!source.video) throw new Error('source has no video stream');
  // prettier-ignore
  return [
    '-hide_banner', '-nostdin', '-y',
    '-i', input,
    '-map', '0:v:0', '-an',
    ...STRIP_AND_BITEXACT,
    '-vf', `fps=15,${scaleShortSide(source.video.width, source.video.height, 360)}`,
    '-c:v', 'libwebp_anim', '-lossless', '0', '-quality', '55', '-compression_level', '6',
    '-loop', '0',
    '-f', 'webp',
    output,
  ];
}

/** Still WebP. `atMs` picks the frame for video sources (thumbnail at 40% of the clip). */
export function stillWebpArgs(
  input: string,
  output: string,
  box: number,
  quality: number,
  atMs?: number,
): string[] {
  const seek = atMs !== undefined ? ['-ss', (atMs / 1000).toFixed(3)] : [];
  // prettier-ignore
  return [
    '-hide_banner', '-nostdin', '-y',
    ...seek,
    '-i', input,
    '-map', '0:v:0', '-frames:v', '1', '-an',
    ...STRIP_AND_BITEXACT,
    '-vf', fitBox(box),
    '-c:v', 'libwebp', '-lossless', '0', '-quality', String(quality), '-compression_level', '6',
    '-f', 'webp',
    output,
  ];
}

export function argsFor(
  rendition: RenditionName,
  input: string,
  output: string,
  source: ProbeResult,
  trim?: Trim,
): string[] {
  switch (rendition) {
    case 'sign_480':
    case 'example_480':
    case 'comment_480':
      return h264Args(input, output, source, trim);
    case 'sign_360_webp':
      return animatedWebpArgs(input, output, source);
    case 'thumb_240':
      return stillWebpArgs(input, output, 240, 75, Math.round(source.durationMs * 0.4));
    case 'picture_320':
      return stillWebpArgs(input, output, 320, 80);
  }
}
