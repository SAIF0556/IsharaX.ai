import { runCommand } from './run.ts';

export interface Rational {
  num: number;
  den: number;
}

export interface ProbeResult {
  formatName: string;
  durationMs: number;
  bitRate: number | null;
  video: {
    codec: string;
    profile: string | null;
    pixFmt: string | null;
    /** Display size, i.e. after applying rotation metadata. */
    width: number;
    height: number;
    rotation: number;
    fps: number;
    fpsRational: Rational;
    frames: number | null;
  } | null;
  hasAudio: boolean;
}

interface FfprobeStream {
  codec_type?: string;
  codec_name?: string;
  profile?: string;
  pix_fmt?: string;
  width?: number;
  height?: number;
  avg_frame_rate?: string;
  r_frame_rate?: string;
  nb_frames?: string;
  tags?: Record<string, string>;
  side_data_list?: { side_data_type?: string; rotation?: number }[];
}

interface FfprobeOutput {
  streams?: FfprobeStream[];
  format?: { format_name?: string; duration?: string; bit_rate?: string };
}

export function parseRational(value: string | undefined): Rational | null {
  if (!value) return null;
  const [n, d = '1'] = value.split('/');
  const num = Number(n);
  const den = Number(d);
  if (!Number.isFinite(num) || !Number.isFinite(den) || num <= 0 || den <= 0) return null;
  return { num, den };
}

function rotationOf(stream: FfprobeStream): number {
  const fromSideData = stream.side_data_list?.find((s) => s.side_data_type === 'Display Matrix')?.rotation;
  const raw = fromSideData ?? Number(stream.tags?.rotate ?? 0);
  const normalised = ((Math.round(raw) % 360) + 360) % 360;
  return normalised;
}

export function parseProbe(json: string): ProbeResult {
  const out = JSON.parse(json) as FfprobeOutput;
  const streams = out.streams ?? [];
  const v = streams.find((s) => s.codec_type === 'video');
  const durationSeconds = Number(out.format?.duration ?? NaN);
  const bitRate = Number(out.format?.bit_rate ?? NaN);

  let video: ProbeResult['video'] = null;
  if (v && v.width && v.height) {
    const fpsRational = parseRational(v.avg_frame_rate) ??
      parseRational(v.r_frame_rate) ?? { num: 0, den: 1 };
    const rotation = rotationOf(v);
    const swap = rotation === 90 || rotation === 270;
    const frames = Number(v.nb_frames ?? NaN);
    video = {
      codec: v.codec_name ?? 'unknown',
      profile: v.profile ?? null,
      pixFmt: v.pix_fmt ?? null,
      width: swap ? v.height : v.width,
      height: swap ? v.width : v.height,
      rotation,
      fps: fpsRational.num / fpsRational.den,
      fpsRational,
      frames: Number.isFinite(frames) ? frames : null,
    };
  }
  return {
    formatName: out.format?.format_name ?? 'unknown',
    durationMs: Number.isFinite(durationSeconds) ? Math.round(durationSeconds * 1000) : 0,
    bitRate: Number.isFinite(bitRate) ? bitRate : null,
    video,
    hasAudio: streams.some((s) => s.codec_type === 'audio'),
  };
}

export async function probe(ffprobePath: string, file: string, signal?: AbortSignal): Promise<ProbeResult> {
  const json = await runCommand(
    ffprobePath,
    ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file],
    120_000,
    signal,
  );
  return parseProbe(json);
}
