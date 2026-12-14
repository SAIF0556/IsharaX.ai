/**
 * Drawing helpers for the Class 6 Arts music chapters 6 to 10 (Kriti, Music): small glyphs for the
 * instruments the kit does not have, a music note, faces for feelings, a row of taal beats (matras)
 * and a staircase of swars. Pure line art, no randomness.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, type Glyph } from '@/lineart/gen/figures';
import type { Bi, Pt, Role } from '@/lineart/scene';

/** `cap('English', 'हिंदी')`: a short bilingual text. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });
/** Text that is the same in both languages (swar names written in Devanagari and Roman, numbers). */
export const same = (t: string): Bi => ({ en: t, hi: t });

const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** A quaver (music note). */
export const NOTE: Glyph = p => {
  p.ring([-0.35, 0.6], 0.3, 'ink', 2.5, true);
  p.line([[-0.06, 0.6], [-0.06, -0.8]], 'ink', 2.5);
  p.line([[-0.06, -0.8], [0.15, -0.55], [0.5, -0.35]], 'ink', 2.5);
};
export const VIOLIN: Glyph = p => {
  p.ring([0, 0.45], 0.5, 'ink', 2.5);
  p.ring([0, -0.1], 0.36, 'ink', 2.5);
  p.line([[0, -0.45], [0, -0.95]], 'ink', 3);
  p.ring([0, -1], 0.08, 'ink', 2);
  p.line([[0, -0.3], [0, 0.85]], 'primary', 1.5);
  p.line([[0.85, -0.9], [0.98, 0], [0.85, 0.9]], 'accent', 2.5);
};
export const VEENA: Glyph = p => {
  p.ring([-0.55, 0.55], 0.4, 'ink', 2.5);
  p.line([[-0.3, 0.3], [0.85, -0.75]], 'ink', 3);
  p.ring([0.85, -0.75], 0.15, 'ink', 2.5);
  p.line([[-0.45, 0.45], [0.75, -0.65]], 'primary', 1.5);
};
export const SANTOOR: Glyph = p => {
  p.line([[-0.9, 0.55], [0.9, 0.55], [0.55, -0.4], [-0.55, -0.4]], 'ink', 2.5, true);
  [-0.2, 0.05, 0.3].forEach(y => p.line([[-0.8 + (0.5 - y) * 0.1, y], [0.8 - (0.5 - y) * 0.1, y]], 'primary', 1.5));
  p.line([[0.4, -0.9], [0.1, -0.3]], 'accent', 2.5);
  p.line([[0.8, -0.8], [0.5, -0.2]], 'accent', 2.5);
};
export const HARMONIUM: Glyph = p => {
  p.line(rect(-0.9, -0.55, 0.9, -0.1), 'ink', 2.5, true);
  p.line(rect(-0.9, -0.1, 0.9, 0.55), 'ink', 2.5, true);
  for (let i = 1; i < 8; i++) p.line([[-0.9 + i * 0.225, -0.1], [-0.9 + i * 0.225, 0.3]], 'ink', 1.5);
  p.line([[0.9, -0.3], [1, -0.2], [0.9, -0.1], [1, 0], [0.9, 0.1]], 'primary', 2);
};
export const SHEHNAI: Glyph = p => {
  p.line([[-0.08, -0.95], [0.08, -0.95], [0.2, 0.45], [0.7, 0.95], [-0.7, 0.95], [-0.2, 0.45]], 'ink', 2.5, true);
  [-0.5, -0.2, 0.1].forEach(y => p.ring([0, y], 0.06, 'primary', 2));
};
export const KHARTAL: Glyph = p => {
  p.line(rect(-0.85, -0.7, -0.15, 0.85), 'ink', 2.5, true);
  p.line(rect(0.15, -0.7, 0.85, 0.85), 'ink', 2.5, true);
  p.ring([-0.5, -0.2], 0.12, 'primary', 2);
  p.ring([0.5, -0.2], 0.12, 'primary', 2);
};
export const MORSING: Glyph = p => {
  p.line([[-0.45, -0.9], [-0.45, 0.2], [0, 0.75], [0.45, 0.2], [0.45, -0.9]], 'ink', 3);
  p.line([[0, -0.9], [0, 0.35]], 'primary', 2.5);
};
export const SHANKH: Glyph = p => {
  p.ring([0.1, 0.1], 0.6, 'ink', 2.5);
  p.ring([0.2, 0.1], 0.3, 'primary', 2);
  p.line([[-0.35, -0.35], [-0.9, -0.9]], 'ink', 3);
};
export const TANPURA: Glyph = p => {
  p.ring([0, 0.45], 0.5, 'ink', 2.5);
  p.line([[0, -0.05], [0, -0.95]], 'ink', 3.5);
  p.line([[-0.1, -0.9], [0.1, -0.9]], 'ink', 2.5);
  p.line([[0, -0.9], [0, 0.6]], 'primary', 1.5);
};
export const DHOL: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], 'ink', 2.5, true);
  p.line([[-0.9, -0.5], [-1, 0], [-0.9, 0.5]], 'ink', 2.5);
  p.line([[0.9, -0.5], [1, 0], [0.9, 0.5]], 'ink', 2.5);
  p.line([[-0.6, -0.5], [-0.3, 0.5], [0, -0.5], [0.3, 0.5], [0.6, -0.5]], 'primary', 1.5);
};
export const CUP: Glyph = p => {
  p.line([[-0.7, -0.6], [-0.5, 0.7], [0.5, 0.7], [0.7, -0.6]], 'ink', 2.5);
};

/** Draws a glyph with the common placement options. */
export const gl = (d: Draw, g: Glyph, at: Pt, size: number, o: { start?: number; dur?: number; role?: Role } = {}): Draw =>
  glyph(d, g, { at, size, ...o });

export type Mood = 'happy' | 'sad' | 'calm' | 'angry';

/** A round face showing a mood by its mouth and brows (never by colour). */
export function face(d: Draw, at: Pt, r: number, mood: Mood, start = d.t): void {
  const [x, y] = at;
  const o = { at: start, dur: 0.5 };
  d.circle(at, r, { role: 'ink', stroke: 2.5, ...o });
  d.circle([x - r * 0.38, y - r * 0.2], 1.8, { role: 'ink', fill: 'ink', ...o });
  d.circle([x + r * 0.38, y - r * 0.2], 1.8, { role: 'ink', fill: 'ink', ...o });
  const m = r * 0.5;
  if (mood === 'happy') d.path([[x - m, y + r * 0.2], [x - m * 0.5, y + r * 0.55], [x, y + r * 0.65], [x + m * 0.5, y + r * 0.55], [x + m, y + r * 0.2]], { role: 'ink', stroke: 2.5, ...o });
  if (mood === 'sad') d.path([[x - m, y + r * 0.6], [x - m * 0.5, y + r * 0.3], [x, y + r * 0.22], [x + m * 0.5, y + r * 0.3], [x + m, y + r * 0.6]], { role: 'ink', stroke: 2.5, ...o });
  if (mood === 'calm') d.line([x - m * 0.8, y + r * 0.45], [x + m * 0.8, y + r * 0.45], { role: 'ink', stroke: 2.5, ...o });
  if (mood === 'angry') {
    d.line([x - r * 0.65, y - r * 0.55], [x - r * 0.15, y - r * 0.4], { role: 'ink', stroke: 2.5, ...o });
    d.line([x + r * 0.65, y - r * 0.55], [x + r * 0.15, y - r * 0.4], { role: 'ink', stroke: 2.5, ...o });
    d.line([x - m * 0.8, y + r * 0.5], [x + m * 0.8, y + r * 0.5], { role: 'ink', stroke: 3, ...o });
  }
}

export interface MatraSpec {
  n: number;
  /** Beats per row (default all in one row). */
  perRow?: number;
  /** Top of the first row. */
  y?: number;
  /** Mark above a beat: 'X' clap (taali), '0' wave (khali), '2' or '3' other claps. Key is the beat (1-based). */
  marks?: Record<number, string>;
  /** Beats where a new vibhag starts (1-based, excluding 1). */
  cuts?: number[];
  /** One bol per beat. */
  bols?: string[];
  /** Beats to shade. */
  shade?: number[];
  start?: number;
  every?: number;
  x0?: number;
  x1?: number;
  h?: number;
}

/** A row (or rows) of boxes, one per matra, numbered, with bols, taali/khali marks and vibhag bars. */
export function matraRow(d: Draw, s: MatraSpec): { cell: (i: number) => Pt } {
  const per = s.perRow ?? s.n;
  const x0 = s.x0 ?? 28;
  const x1 = s.x1 ?? 292;
  const w = (x1 - x0) / per;
  const h = s.h ?? 34;
  const y0 = s.y ?? 80;
  const start = s.start ?? d.t;
  const every = s.every ?? 0.12;
  const rowGap = h + 56;
  const pos = (i: number): Pt => [x0 + (i % per) * w, y0 + Math.floor(i / per) * rowGap];
  for (let i = 0; i < s.n; i++) {
    const [x, y] = pos(i);
    const at = start + i * every;
    const shaded = s.shade?.includes(i + 1);
    d.rect([x, y], [x + w, y + h], { role: 'ink', stroke: 2, at, dur: 0.3, ...(shaded ? { fill: 'tint' as Role } : null) });
    d.text([x + w / 2, y + h / 2 + 5], String(i + 1), { size: 12, role: 'ink', at, dur: 0.2 });
    const mark = s.marks?.[i + 1];
    if (mark) d.text([x + w / 2, y - 8], mark, { size: 16, role: 'accent', at, dur: 0.2 });
    const bol = s.bols?.[i];
    if (bol) d.text([x + w / 2, y + h + 17], bol, { size: 12, role: 'primary', at, dur: 0.2 });
  }
  const endAt = start + s.n * every;
  (s.cuts ?? []).forEach(c => {
    const [x, y] = pos(c - 1);
    if (c - 1 === 0 || (c - 1) % per === 0) return;
    d.line([x, y - 4], [x, y + h + 4], { role: 'primary', stroke: 4.5, at: endAt, dur: 0.4 });
  });
  return { cell: i => [pos(i)[0] + w / 2, pos(i)[1] + h / 2] };
}

/** A staircase of swars, one block per name, rising to the right. */
export function swarStairs(
  d: Draw,
  names: string[],
  o: { x0?: number; x1?: number; base?: number; rise?: number; shade?: number[]; start?: number; every?: number; dots?: Record<number, 'above' | 'below'> } = {},
): { top: (i: number) => Pt } {
  const x0 = o.x0 ?? 36;
  const x1 = o.x1 ?? 284;
  const base = o.base ?? 192;
  const rise = o.rise ?? 18;
  const w = (x1 - x0) / names.length;
  const start = o.start ?? d.t;
  const every = o.every ?? 0.2;
  names.forEach((nm, i) => {
    const at = start + i * every;
    const top = base - rise * (i + 1);
    const shaded = o.shade?.includes(i);
    d.rect([x0 + i * w, top], [x0 + (i + 1) * w, base], { role: 'ink', stroke: shaded ? 3.5 : 2, at, dur: 0.3, ...(shaded ? { fill: 'tint' as Role } : null) });
    d.text([x0 + (i + 0.5) * w, base - 6], nm, { size: 14, role: 'ink', at, dur: 0.2 });
  });
  return { top: i => [x0 + (i + 0.5) * w, base - rise * (i + 1)] };
}

/** A flat row of named blocks (for notes, parts of a song, planets...). */
export function chips(
  d: Draw,
  labels: Bi[],
  o: { y: number; x0?: number; x1?: number; h?: number; start?: number; every?: number; size?: number; gap?: number; shade?: number[] },
): { centre: (i: number) => Pt } {
  const x0 = o.x0 ?? 28;
  const x1 = o.x1 ?? 292;
  const gap = o.gap ?? 6;
  const w = (x1 - x0 - gap * (labels.length - 1)) / labels.length;
  const h = o.h ?? 30;
  const start = o.start ?? d.t;
  labels.forEach((l, i) => {
    const at = start + i * (o.every ?? 0.3);
    const x = x0 + i * (w + gap);
    const shaded = o.shade?.includes(i);
    d.rect([x, o.y], [x + w, o.y + h], { role: 'ink', stroke: shaded ? 3.5 : 2, at, dur: 0.3, ...(shaded ? { fill: 'tint' as Role } : null) });
    d.text([x + w / 2, o.y + h / 2 + 5], l, { size: o.size ?? 14, role: 'ink', at, dur: 0.2 });
  });
  return { centre: i => [x0 + i * (w + gap) + w / 2, o.y + h / 2] };
}
