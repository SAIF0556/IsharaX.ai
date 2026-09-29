// Automated QC (BE-2.2): masters are checked before encoding (no upscaling, ≥25 fps), renditions
// after (codec/profile, fps, duration window, audio stripped, fast start, size budget, framing).
// Errors reject the ingest. Warnings are recorded on the asset for the Board to see.

import type { ProbeResult } from './probe.ts';
import type { IngestKind, RenditionName } from './renditions.ts';
import type { WebpInfo } from './webp.ts';

export type QcLevel = 'error' | 'warning';

export interface QcFinding {
  level: QcLevel;
  check: string;
  detail: string;
}

export interface QcReport {
  status: 'passed' | 'passed_with_warnings' | 'failed';
  findings: QcFinding[];
}

export function summarise(findings: QcFinding[]): QcReport {
  const status = findings.some((f) => f.level === 'error')
    ? 'failed'
    : findings.length > 0
      ? 'passed_with_warnings'
      : 'passed';
  return { status, findings };
}

/** Clip duration windows in ms. Sign 2–4 s is the spec; letters are short neutral→letter→neutral trims. */
export const DURATION_WINDOW_MS: Record<Exclude<IngestKind, 'picture'>, [number, number]> = {
  sign: [2000, 4000],
  letter: [400, 2500],
  example: [3000, 15000],
  comment: [1000, 120000],
};

/** Soft size ceilings per rendition in bytes; the DoD median for a 3 s sign clip is ≈0.18–0.25 MB. */
export const SIZE_WARN_BYTES: Record<RenditionName, number> = {
  sign_480: 350_000,
  sign_360_webp: 300_000,
  thumb_240: 20_000,
  picture_320: 25_000,
  example_480: 1_200_000,
  comment_480: 10_000_000,
};

const MIN_FPS = 25;
const MAX_VIDEO_KBPS = 800;

export function checkMaster(kind: IngestKind, master: ProbeResult): QcFinding[] {
  const findings: QcFinding[] = [];
  if (!master.video) {
    return [{ level: 'error', check: 'master.video', detail: 'no video stream' }];
  }
  const { width, height, fps } = master.video;
  const short = Math.min(width, height);
  if (kind === 'picture') {
    if (Math.max(width, height) < 320) {
      findings.push({
        level: 'error',
        check: 'master.resolution',
        detail: `${width}x${height} is below 320 px; no upscaling`,
      });
    }
    return findings;
  }
  if (short < 480) {
    findings.push({
      level: 'error',
      check: 'master.resolution',
      detail: `${width}x${height} is below 480p; no upscaling`,
    });
  }
  if (fps < MIN_FPS - 0.01) {
    findings.push({
      level: 'error',
      check: 'master.fps',
      detail: `${fps.toFixed(2)} fps is below ${MIN_FPS} fps`,
    });
  }
  return findings;
}

export type RenditionFacts =
  | { type: 'video'; probe: ProbeResult; bytes: number; fastStart: boolean }
  | { type: 'webp'; info: WebpInfo; bytes: number };

export function checkRendition(
  kind: IngestKind,
  rendition: RenditionName,
  facts: RenditionFacts,
): QcFinding[] {
  const findings: QcFinding[] = [];
  const add = (level: QcLevel, check: string, detail: string) =>
    findings.push({ level, check: `${rendition}.${check}`, detail });

  if (facts.bytes > SIZE_WARN_BYTES[rendition]) {
    add('warning', 'size', `${facts.bytes} bytes exceeds ${SIZE_WARN_BYTES[rendition]}`);
  }

  if (facts.type === 'webp') {
    const { width, height, animated } = facts.info;
    const expectAnimated = rendition === 'sign_360_webp';
    if (animated !== expectAnimated)
      add('error', 'animation', animated ? 'unexpectedly animated' : 'not animated');
    if (rendition === 'sign_360_webp' && Math.min(width, height) !== 360)
      add('error', 'resolution', `${width}x${height}`);
    const box = rendition === 'thumb_240' ? 240 : rendition === 'picture_320' ? 320 : null;
    if (box !== null && Math.max(width, height) > box) add('error', 'resolution', `${width}x${height}`);
    return findings;
  }

  const { probe } = facts;
  const v = probe.video;
  if (!v) {
    add('error', 'video', 'no video stream in output');
    return findings;
  }
  if (v.codec !== 'h264') add('error', 'codec', v.codec);
  if (v.profile !== 'Main') add('error', 'profile', String(v.profile));
  if (v.pixFmt !== 'yuv420p') add('error', 'pix_fmt', String(v.pixFmt));
  if (Math.min(v.width, v.height) !== 480) add('error', 'resolution', `${v.width}x${v.height}`);
  if (v.fps < MIN_FPS - 0.01) add('error', 'fps', v.fps.toFixed(2));
  if (probe.hasAudio) add('error', 'audio', 'audio track present');
  if (!facts.fastStart) add('error', 'faststart', 'moov after mdat');
  if (probe.bitRate !== null && probe.bitRate / 1000 > MAX_VIDEO_KBPS) {
    add('warning', 'bitrate', `${Math.round(probe.bitRate / 1000)} kbps`);
  }
  if (kind !== 'picture') {
    const [min, max] = DURATION_WINDOW_MS[kind];
    if (probe.durationMs < min || probe.durationMs > max) {
      add('error', 'duration', `${probe.durationMs} ms is outside ${min}–${max} ms`);
    }
  }
  return findings;
}
