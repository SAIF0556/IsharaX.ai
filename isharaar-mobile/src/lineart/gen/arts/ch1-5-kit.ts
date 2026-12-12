/**
 * Small drawing helpers for Class 6 Arts chapters 1 to 5 (Kriti). Pure: no randomness, no React.
 * `lbl` writes a bilingual label, `arrow` draws an arrow, `ellipse` gives points on an ellipse,
 * `hatch` draws shading lines, `cube` a box in perspective, `crane` a paper crane.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

export const c = (en: string, hi: string) => ({ en, hi });

/** A bilingual label, size 14 by default. */
export function lbl(d: Draw, at: Pt, en: string, hi: string, o: Opts = {}): void {
  d.text(at, { en, hi }, { size: 14, dur: 0.3, ...o });
}

export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n;
  const uy = dy / n;
  d.line(a, b, o);
  d.path(
    [
      [b[0] - ux * 8 - uy * 5, b[1] - uy * 8 + ux * 5],
      b,
      [b[0] - ux * 8 + uy * 5, b[1] - uy * 8 - ux * 5],
    ],
    { ...o, at: (o.at ?? d.t) + (o.dur ?? 0.5) * 0.8, dur: 0.2 },
  );
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt;
  });
}

/** Parallel slanted lines across a box: shading. `gap` units apart. */
export function hatch(d: Draw, x0: number, y0: number, x1: number, y1: number, gap: number, o: Opts = {}): void {
  const w = x1 - x0;
  const h = y1 - y0;
  for (let k = gap; k < w + h; k += gap) {
    const a: Pt = [x0 + Math.min(k, w), y0 + Math.max(0, k - w)];
    const b: Pt = [x0 + Math.max(0, k - h), y0 + Math.min(k, h)];
    d.line(a, b, o);
  }
}

/** A box seen in perspective: front face `s` wide, top and side going back by `s * 0.4`. */
export function cube(d: Draw, x: number, y: number, s: number, o: Opts = {}): void {
  const k = s * 0.4;
  d.rect([x, y], [x + s, y + s], o);
  d.poly([[x, y], [x + k, y - k], [x + s + k, y - k], [x + s, y]], o);
  d.poly([[x + s, y], [x + s + k, y - k], [x + s + k, y + s - k], [x + s, y + s]], o);
}

/** A paper crane in the unit box. */
export const crane: Glyph = p => {
  p.line([[-0.45, 0.3], [0.1, -0.15], [0.55, 0.3], [0.1, 0.75]], 'ink', 2, true);
  p.line([[0.05, -0.1], [-0.05, -0.95], [0.5, -0.2]], 'ink', 2);
  p.line([[-0.45, 0.3], [-0.85, -0.2], [-0.8, -0.55], [-0.98, -0.5]], 'primary', 2);
  p.line([[0.55, 0.3], [0.97, 0.05]], 'ink', 2);
};

/** A simple leaf with a middle vein and side veins. */
export function leaf(d: Draw, cx: number, cy: number, w: number, h: number, o: Opts = {}): void {
  const top: Pt = [cx, cy - h];
  const bot: Pt = [cx, cy + h];
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const y = top[1] + (bot[1] - top[1]) * t;
    const half = w * Math.sin(Math.PI * Math.pow(t, 0.8));
    left.push([cx - half, y]);
    right.push([cx + half, y]);
  }
  d.poly([...left, ...right.reverse()], o);
  d.line(top, bot, { ...o, stroke: 1.5 });
  for (const t of [0.3, 0.5, 0.7]) {
    const y = top[1] + (bot[1] - top[1]) * t;
    const half = w * Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.8;
    d.line([cx, y + 6], [cx - half, y - 4], { ...o, stroke: 1 });
    d.line([cx, y + 6], [cx + half, y - 4], { ...o, stroke: 1 });
  }
}

/** A face outline with features, used in chapter 3. */
export function face(
  d: Draw,
  cx: number,
  cy: number,
  r: number,
  o: { eye?: number; glasses?: boolean; brow?: number; wide?: number; at?: number } = {},
): void {
  const at = o.at ?? d.t;
  const wide = o.wide ?? 1;
  d.poly(ellipse(cx, cy, r * wide, r * 1.15), { at, dur: 0.6 });
  const ey = cy - r * 0.2;
  const er = o.eye ?? 5;
  d.circle([cx - r * 0.4 * wide, ey], er, { at: at + 0.4, dur: 0.3 });
  d.circle([cx + r * 0.4 * wide, ey], er, { at: at + 0.4, dur: 0.3 });
  if (o.glasses) {
    d.circle([cx - r * 0.4 * wide, ey], er + 4, { at: at + 0.5, dur: 0.3, role: 'primary', stroke: 2.5 });
    d.circle([cx + r * 0.4 * wide, ey], er + 4, { at: at + 0.5, dur: 0.3, role: 'primary', stroke: 2.5 });
    d.line([cx - r * 0.4 * wide + er + 4, ey], [cx + r * 0.4 * wide - er - 4, ey], { at: at + 0.5, dur: 0.2, role: 'primary', stroke: 2.5 });
  }
  const by = ey - er - 6 - (o.brow ?? 0);
  d.line([cx - r * 0.65 * wide, by + 2], [cx - r * 0.2 * wide, by], { at: at + 0.5, dur: 0.2, stroke: 2.5 });
  d.line([cx + r * 0.2 * wide, by], [cx + r * 0.65 * wide, by + 2], { at: at + 0.5, dur: 0.2, stroke: 2.5 });
  d.path([[cx, ey + 4], [cx - 4, cy + r * 0.28], [cx + 4, cy + r * 0.28]], { at: at + 0.6, dur: 0.3 });
  d.path([[cx - r * 0.3, cy + r * 0.55], [cx, cy + r * 0.62], [cx + r * 0.3, cy + r * 0.55]], { at: at + 0.7, dur: 0.3 });
  d.path(ellipse(cx - r * wide - 3, cy, 3, 8, 10), { at: at + 0.7, dur: 0.2 });
  d.path(ellipse(cx + r * wide + 3, cy, 3, 8, 10), { at: at + 0.7, dur: 0.2 });
}
