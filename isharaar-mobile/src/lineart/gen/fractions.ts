import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints } from '@/lineart/geometry';
import type { Bi, Pt } from '@/lineart/scene';

export interface BarSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Equal parts the whole is cut into. */
  parts: number;
  /** How many parts (from the left) are shaded. */
  shaded: number;
  at?: number;
  /** Seconds between one part being shaded and the next. */
  every?: number;
  fill?: 'primary' | 'accent' | 'glow' | 'tint';
}

/** A bar cut into equal parts with the first `shaded` parts filled one after another. */
export function fractionBar(d: Draw, s: BarSpec): void {
  const at = s.at ?? d.t;
  const pw = s.w / s.parts;
  for (let i = 0; i < s.parts; i++) {
    const x = s.x + i * pw;
    const on = i < s.shaded;
    d.poly([[x, s.y], [x + pw, s.y], [x + pw, s.y + s.h], [x, s.y + s.h]], {
      role: 'ink',
      stroke: 2,
      fill: on ? (s.fill ?? 'primary') : undefined,
      fillOpacity: on ? 0.5 : undefined,
      at: at + (on ? 0.3 + i * (s.every ?? 0.25) : 0),
      dur: 0.3,
    });
  }
}

export interface CircleSpec {
  cx: number;
  cy: number;
  r: number;
  parts: number;
  shaded: number;
  at?: number;
  every?: number;
  fill?: 'primary' | 'accent' | 'glow' | 'tint';
}

/** A circle cut into equal wedges (a pizza), with the first `shaded` wedges filled one after another. */
export function fractionCircle(d: Draw, s: CircleSpec): void {
  const at = s.at ?? d.t;
  const c: Pt = [s.cx, s.cy];
  for (let i = 0; i < s.parts; i++) {
    // Start at the top and go clockwise.
    const a0 = 90 - (360 * i) / s.parts;
    const a1 = 90 - (360 * (i + 1)) / s.parts;
    const on = i < s.shaded;
    d.poly([c, ...arcPoints(c, s.r, a0, a1, Math.max(4, Math.ceil(48 / s.parts)))], {
      role: 'ink',
      stroke: 2,
      fill: on ? (s.fill ?? 'primary') : undefined,
      fillOpacity: on ? 0.5 : undefined,
      at: at + (on ? 0.3 + i * (s.every ?? 0.25) : 0),
      dur: 0.3,
    });
  }
}

/** The written fraction, numerator over a line over the denominator, centred on (x, y). */
export function fractionLabel(d: Draw, num: number | string, den: number | string, x: number, y: number, o: Opts = {}): void {
  const size = o.size ?? 20;
  const width = Math.max(String(num).length, String(den).length) * size * 0.62 + 8;
  d.text([x, y - 5], String(num), { size, ...o });
  d.line([x - width / 2, y], [x + width / 2, y], { role: o.role ?? 'ink', stroke: 2, at: o.at, dur: 0.2 });
  d.text([x, y + size + 1], String(den), { size, ...o });
}

/** A mixed number: whole part beside a fraction. */
export function mixedLabel(d: Draw, whole: number | string, num: number, den: number, x: number, y: number, o: Opts = {}): void {
  const size = o.size ?? 20;
  d.text([x - size * 0.9, y + size * 0.4], String(whole), { size: size * 1.3, ...o });
  fractionLabel(d, num, den, x + size * 0.5, y, o);
}

/** Text that reads the same in both languages when `en` and `hi` are given as one word each. */
export const word = (en: string, hi: string): Bi => ({ en, hi });
