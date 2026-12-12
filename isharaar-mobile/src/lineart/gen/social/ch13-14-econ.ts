/**
 * Drawing helpers for Class 6 Social Science chapters 13 and 14 (कार्य का महत्व, हमारे आस-पास की आर्थिक
 * गतिविधियाँ): labelled boxes, arrows, a coin, tick and cross, and a small cast of workers. Pure geometry,
 * roles not colours; every label is shrunk to fit and never smaller than 11.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });

const COMBINING = /[ऀ-ःऺ-ॏ॑-ॗॢॣ‌‍]/g;

/** A rough width of `text` at `size`. */
export function textWidth(text: string, size: number): number {
  const hi = /[ऀ-ॿ]/.test(text);
  const n = hi ? text.replace(COMBINING, '').length : text.length;
  return n * size * (hi ? 0.62 : 0.55);
}

/** The largest size up to `max` (never below 11) at which both languages fit in `width`. */
export function fitSize(text: Bi | string, width: number, max = 15): number {
  const b = typeof text === 'string' ? { en: text, hi: text } : text;
  let s = max;
  while (s > 11 && Math.max(textWidth(b.en, s), textWidth(b.hi, s)) > width) {
    s -= 0.5;
  }
  return s;
}

/** Text centred (vertically too) on `p`, shrunk to `width`. */
export function lbl(d: Draw, p: Pt, text: Bi | string, o: Opts & { width?: number } = {}): void {
  const size = fitSize(text, o.width ?? 90, o.size ?? 14);
  d.text([p[0], p[1] + size * 0.35], text, { ...o, size });
}

/** A labelled box centred on `c`. */
export function box(d: Draw, c: Pt, w: number, h: number, text: Bi | string, o: Opts & { shade?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], {
    role,
    stroke: o.stroke ?? 2,
    dash: o.dash,
    at,
    dur: 0.4,
    hideAt: o.hideAt,
    ...(o.shade ? { fill: role === 'ink' ? 'tint' : role, fillOpacity: 0.14 } : null),
  });
  lbl(d, c, text, { width: w - 8, size: o.size ?? 14, at: at + 0.15, role, hideAt: o.hideAt });
}

/** An arrow from `a` to `b` with a head at `b`. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts & { head?: number } = {}): void {
  const role = o.role ?? 'ink';
  const at = o.at ?? d.t;
  const stroke = o.stroke ?? 2.5;
  const head = o.head ?? 8;
  d.line(a, b, { role, stroke, dash: o.dash, at, dur: 0.4, hideAt: o.hideAt });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const l: Pt = [b[0] - head * Math.cos(ang - 0.45), b[1] - head * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - head * Math.cos(ang + 0.45), b[1] - head * Math.sin(ang + 0.45)];
  d.path([l, b, r], { role, stroke, at: at + 0.4, dur: 0.15, hideAt: o.hideAt });
}

/** A coin: a circle with a rupee sign. */
export function coin(d: Draw, c: Pt, r = 11, o: Opts = {}): void {
  d.circle(c, r, { role: o.role ?? 'accent', stroke: 2, at: o.at, dur: 0.3, hideAt: o.hideAt, fill: 'accent', fillOpacity: 0.2 });
  d.text([c[0], c[1] + r * 0.4], '₹', { size: Math.max(11, r * 1.1), role: 'ink', at: (o.at ?? d.t) + 0.1, hideAt: o.hideAt });
}

/** A tick mark centred on `c`. */
export function tick(d: Draw, c: Pt, s = 9, o: Opts = {}): void {
  d.path([[c[0] - s, c[1]], [c[0] - s * 0.3, c[1] + s * 0.8], [c[0] + s, c[1] - s * 0.8]], { role: o.role ?? 'primary', stroke: 3.5, at: o.at, dur: 0.3 });
}

/** A cross centred on `c`. */
export function cross(d: Draw, c: Pt, s = 8, o: Opts = {}): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: o.role ?? 'accent', stroke: 3.5, at: o.at, dur: 0.2 });
  d.line([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], { role: o.role ?? 'accent', stroke: 3.5, at: (o.at ?? d.t) + 0.15, dur: 0.2 });
}

/**
 * Boxes joined by arrows, three to a row, snaking (row 1 left to right, row 2 right to left, ...).
 * `roles[i]` colours box i; `start` is the first appear time and each box follows `gap` seconds later.
 */
export function chain(d: Draw, items: Bi[], o: { y?: number; rowGap?: number; roles?: Array<Opts['role']>; start?: number; gap?: number; h?: number } = {}): Pt[] {
  const w = 78;
  const space = 17;
  const h = o.h ?? 34;
  const y0 = o.y ?? 80;
  const rowGap = o.rowGap ?? 62;
  const start = o.start ?? 0.3;
  const gap = o.gap ?? 0.6;
  const centres: Pt[] = [];
  items.forEach((t, i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const c = row % 2 === 0 ? col : 2 - col;
    const x = 26 + w / 2 + c * (w + space);
    const y = y0 + row * rowGap;
    centres.push([x, y]);
    const at = start + i * gap;
    box(d, [x, y], w, h, t, { at, role: o.roles?.[i] ?? 'ink', shade: !!o.roles?.[i], size: 13 });
    if (i > 0) {
      const p = centres[i - 1] as Pt;
      const q: Pt = [x, y];
      if (p[1] === q[1]) {
        const dir = q[0] > p[0] ? 1 : -1;
        arrow(d, [p[0] + dir * (w / 2 + 1), y], [q[0] - dir * (w / 2 + 1), y], { at: at - 0.2, head: 6 });
      } else {
        arrow(d, [p[0], p[1] + h / 2 + 1], [q[0], q[1] - h / 2 - 1], { at: at - 0.2, head: 6 });
      }
    }
  });
  return centres;
}
