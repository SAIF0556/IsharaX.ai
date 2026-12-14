/**
 * Small drawing helpers shared by the Class 6 Vocational Education chapters 4 to 6 (own file, not part
 * of the shared kit): cards, numbered rows, arrows, a screen, and kitchen glyphs.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });

/** A text label centred on x (size 14 by default). */
export function lbl(d: Draw, x: number, y: number, text: string | Bi, o: Opts = {}): void {
  d.text([x, y], text, { size: 14, ...o });
}

/** A rounded-looking card: a tinted rectangle with its text centred inside. */
export function card(d: Draw, x: number, y: number, w: number, h: number, text?: string | Bi, o: Opts = {}): void {
  d.rect([x, y], [x + w, y + h], { role: 'ink', fill: 'tint', fillOpacity: 0.5, stroke: 2, ...o });
  if (text !== undefined) d.text([x + w / 2, y + h / 2 + 5], text, { size: 14, ...o, role: 'ink', fill: undefined, dash: false });
}

/** A numbered circle. */
export function badge(d: Draw, c: Pt, n: number | string, o: Opts = {}): void {
  d.circle(c, 11, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, ...o });
  d.text([c[0], c[1] + 5], String(n), { size: 14, ...o, fill: undefined });
}

/** A line with an arrow head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  d.line(a, b, { stroke: 2, ...o });
  d.line(b, [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)], { stroke: 2, ...o });
  d.line(b, [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)], { stroke: 2, ...o });
}

/** A monitor with a stand: the screen area is [x+6, y+6] to [x+w-6, y+h-6]. */
export function screen(d: Draw, x: number, y: number, w: number, h: number, o: Opts = {}): void {
  d.rect([x, y], [x + w, y + h], { stroke: 3, ...o });
  d.rect([x + 6, y + 6], [x + w - 6, y + h - 6], { role: 'grid', stroke: 1, ...o });
  d.line([x + w / 2, y + h], [x + w / 2, y + h + 8], { stroke: 3, ...o });
  d.line([x + w / 2 - 16, y + h + 8], [x + w / 2 + 16, y + h + 8], { stroke: 3, ...o });
}

/** A numbered list: badge + short text, one row per item, appearing one after another. */
export function numbered(d: Draw, x: number, y: number, items: Bi[], o: { gap?: number; every?: number; t0?: number; w?: number } = {}): void {
  const gap = o.gap ?? 34;
  const every = o.every ?? 0.6;
  const t0 = o.t0 ?? d.t;
  items.forEach((it, i) => {
    badge(d, [x + 11, y + i * gap], i + 1, { at: t0 + i * every });
    d.text([x + 30, y + i * gap + 5], it, { size: 14, anchor: 'start', at: t0 + i * every });
  });
}

/** A flow of cards left to right with arrows between them. */
export function flow(d: Draw, y: number, items: Bi[], o: { x0?: number; w?: number; h?: number; gap?: number; every?: number; t0?: number } = {}): void {
  const w = o.w ?? 56;
  const h = o.h ?? 40;
  const gap = o.gap ?? 12;
  const total = items.length * w + (items.length - 1) * gap;
  const x0 = o.x0 ?? (320 - total) / 2;
  const every = o.every ?? 0.7;
  const t0 = o.t0 ?? d.t;
  items.forEach((it, i) => {
    const x = x0 + i * (w + gap);
    card(d, x, y, w, h, it, { at: t0 + i * every });
    if (i > 0) arrow(d, [x - gap + 1, y + h / 2], [x - 1, y + h / 2], { at: t0 + i * every, role: 'primary' });
  });
}

/** A tick mark (a check) and a cross, each also drawn as a shape, so colour is never the only signal. */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3, ...o });
}
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 7, c[1] - 7], [c[0] + 7, c[1] + 7], { role: 'accent', stroke: 3, ...o });
  d.line([c[0] - 7, c[1] + 7], [c[0] + 7, c[1] - 7], { role: 'accent', stroke: 3, ...o });
}

/** Kitchen tools as glyphs (no knife or flame is drawn). */
export const KITCHEN: Record<string, Glyph> = {
  board: p => {
    p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], 'ink', 3, true);
    p.ring([0.65, 0], 0.1, 'ink', 2);
    p.line([[-0.6, -0.15], [0.2, -0.15]], 'primary', 2);
    p.line([[-0.6, 0.15], [0.2, 0.15]], 'primary', 2);
  },
  measuringCup: p => {
    p.line([[-0.6, -0.8], [-0.5, 0.8], [0.5, 0.8], [0.6, -0.8]], 'ink', 3);
    p.line([[0.6, -0.5], [0.95, -0.5], [0.95, 0.1], [0.55, 0.1]], 'ink', 3);
    p.line([[-0.55, -0.2], [-0.25, -0.2]], 'primary', 2);
    p.line([[-0.53, 0.3], [-0.25, 0.3]], 'primary', 2);
  },
  grater: p => {
    p.line([[-0.4, 0.9], [0, -0.9], [0.4, 0.9]], 'ink', 3, true);
    for (const [x, y] of [[-0.12, 0.2], [0.1, 0.2], [0, -0.2], [-0.2, 0.55], [0.2, 0.55], [0, 0.55]] as Pt[]) p.ring([x, y], 0.05, 'primary', 2);
  },
  whisk: p => {
    p.line([[0, -0.95], [0, -0.2]], 'ink', 4);
    p.line([[0, -0.2], [-0.4, 0.3], [0, 0.95], [0.4, 0.3], [0, -0.2]], 'primary', 3);
    p.line([[0, -0.2], [-0.18, 0.4], [0, 0.95], [0.18, 0.4], [0, -0.2]], 'primary', 2);
  },
  peeler: p => {
    p.line([[0, 0.95], [0, -0.1]], 'ink', 4);
    p.line([[-0.45, -0.1], [0.45, -0.1], [0.45, -0.85], [-0.45, -0.85]], 'ink', 3, true);
    p.line([[-0.2, -0.4], [0.2, -0.4]], 'primary', 3);
  },
  scale: p => {
    p.line([[-0.8, 0.9], [0.8, 0.9], [0.6, 0.3], [-0.6, 0.3]], 'ink', 3, true);
    p.line([[-0.6, 0.3], [-0.45, -0.1], [0.45, -0.1], [0.6, 0.3]], 'ink', 3);
    p.line([[0, 0.3], [0, 0.9]], 'ink', 2);
  },
  jug: p => {
    p.line([[-0.6, -0.9], [-0.5, 0.9], [0.5, 0.9], [0.6, -0.9]], 'ink', 3);
    p.line([[0.6, -0.6], [1, -0.6], [1, 0.3], [0.55, 0.3]], 'ink', 3);
  },
  leaf: p => {
    p.line([[-0.6, 0.6], [-0.4, -0.4], [0.3, -0.7], [0.6, -0.2], [0.2, 0.5], [-0.6, 0.6]], 'primary', 3);
    p.line([[-0.6, 0.6], [0.3, -0.2]], 'primary', 2);
  },
  cucumber: p => {
    p.line([[-0.9, -0.15], [0.9, -0.15], [0.9, 0.2], [-0.9, 0.2]], 'primary', 3, true);
    p.line([[-0.4, -0.15], [-0.4, 0.2]], 'primary', 2);
    p.line([[0.2, -0.15], [0.2, 0.2]], 'primary', 2);
  },
  bin: p => {
    p.line([[-0.7, -0.5], [-0.55, 0.9], [0.55, 0.9], [0.7, -0.5]], 'ink', 3);
    p.line([[-0.85, -0.5], [0.85, -0.5]], 'ink', 3);
    p.line([[-0.2, -0.5], [-0.2, -0.75], [0.2, -0.75], [0.2, -0.5]], 'ink', 3);
  },
  lemon: p => {
    p.line([[-0.8, 0], [-0.4, -0.55], [0.4, -0.55], [0.8, 0], [0.4, 0.55], [-0.4, 0.55]], 'accent', 3, true);
  },
};
