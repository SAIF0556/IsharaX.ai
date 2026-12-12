/**
 * Drawing helpers for Class 6 Science chapter 8, A Journey through States of Water (जल की विविध अवस्थाओं की
 * यात्रा): a clay pot (matka), a steel pot, a puddle, a tawa, a bottle cap, a digital weighing scale, a shirt
 * on a line, a fan, a pot-in-pot cooler, a cloud with dust and the water-cycle landscape. Pure line art in the
 * 320 x 240 scene; roles, not colours. Used by `lessons/science/ch8.ts` and its chapter games.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** An ellipse (closed path) centred at c. */
export function ellipse(d: Draw, c: Pt, rx: number, ry: number, o: Opts = {}): void {
  d.poly(arc(c, rx, 0, 360, 28, ry).slice(0, -1), o);
}

/** A round clay pot (matka) standing on y, `h` tall. Tiny dots on the body show its pores when `pores`. */
export function matka(d: Draw, x: number, y: number, h = 80, o: Opts & { pores?: boolean } = {}): { top: number; mid: Pt } {
  const { pores = false, ...rest } = o;
  const r = h * 0.42;
  const cy = y - r;
  const neck = r * 0.42;
  const body = arc([x, cy], r, 240, -60, 26).map(([px, py]) => [px, Math.min(py, y)] as Pt);
  const top = y - h;
  d.path([[x - neck - 4, top], [x - neck, top + 6], [x - neck, cy - r * 0.86], ...body, [x + neck, cy - r * 0.86], [x + neck, top + 6], [x + neck + 4, top]], {
    stroke: 3,
    fill: 'tint',
    fillOpacity: 0.35,
    ...rest,
  });
  if (pores) {
    const at = (rest.at ?? d.t) + 0.3;
    [[-0.5, -0.2], [0.1, 0.1], [0.5, -0.3], [-0.3, 0.45], [0.35, 0.5], [-0.05, -0.55]].forEach(([fx, fy], i) =>
      d.circle([x + (fx ?? 0) * r, cy + (fy ?? 0) * r], 1.6, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, ...rest, at: at + i * 0.05, dur: 0.1 }),
    );
  }
  return { top, mid: [x, cy] };
}

/** A straight-sided steel pot with a rim, standing on y. */
export function steelPot(d: Draw, x: number, y: number, w = 64, h = 70, o: Opts = {}): void {
  d.path([[x - w / 2 - 4, y - h], [x - w / 2, y - h + 5], [x - w / 2, y - 4], [x - w / 2 + 4, y], [x + w / 2 - 4, y], [x + w / 2, y - 4], [x + w / 2, y - h + 5], [x + w / 2 + 4, y - h]], {
    stroke: 3,
    ...o,
  });
  d.line([x - w / 2 + 8, y - h + 14], [x - w / 2 + 8, y - 12], { role: 'grid', stroke: 2, ...o });
}

/** A puddle on the ground: a flat ellipse of water. `k` (0..1) shrinks it. */
export function puddle(d: Draw, c: Pt, rx: number, o: Opts & { k?: number } = {}): void {
  const { k = 1, ...rest } = o;
  ellipse(d, c, rx * k, 7 * Math.max(k, 0.35), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, ...rest });
}

/** A flat tawa (griddle) with a handle, its top at y. */
export function tawa(d: Draw, x: number, y: number, w = 120, o: Opts = {}): void {
  d.path([[x - w / 2, y - 4], [x - w / 2 + 10, y + 6], [x + w / 2 - 10, y + 6], [x + w / 2, y - 4]], { stroke: 3.5, ...o });
  d.line([x + w / 2, y - 4], [x + w / 2 + 30, y - 10], { stroke: 4, ...o });
}

/** A bottle cap seen from the side (a short cup), standing on y. */
export function bottleCap(d: Draw, x: number, y: number, o: Opts & { water?: boolean } = {}): void {
  const { water = false, ...rest } = o;
  if (water) {
    d.rect([x - 9, y - 9], [x + 9, y], { fill: 'primary', fillOpacity: 0.25, noStroke: true, ...rest });
  }
  d.path([[x - 11, y - 16], [x - 10, y], [x + 10, y], [x + 11, y - 16]], { stroke: 2.5, ...rest });
}

/** A digital weighing scale: a flat pan on a box with a display, its pan top at y. Returns the display centre. */
export function weighingScale(d: Draw, x: number, y: number, w = 120, o: Opts = {}): Pt {
  d.line([x - w / 2, y], [x + w / 2, y], { stroke: 3.5, ...o });
  d.rect([x - w / 2 + 6, y + 3], [x + w / 2 - 6, y + 34], { stroke: 2.5, ...o });
  d.rect([x - 26, y + 9], [x + 26, y + 27], { stroke: 2, role: 'ink', ...o });
  return [x, y + 22];
}

/** A shirt (front view) hanging from a line at its shoulders (top centre at p). */
export function shirt(d: Draw, p: Pt, s = 1, o: Opts = {}): void {
  const [x, y] = p;
  const P = (dx: number, dy: number): Pt => [x + dx * s, y + dy * s];
  d.poly([P(-10, 0), P(-24, 8), P(-30, 22), P(-20, 26), P(-16, 18), P(-16, 52), P(16, 52), P(16, 18), P(20, 26), P(30, 22), P(24, 8), P(10, 0), P(0, 8)], {
    stroke: 2.5,
    fill: 'tint',
    fillOpacity: 0.4,
    ...o,
  });
}

/** A washing line between two posts standing on y. */
export function washingLine(d: Draw, x0: number, x1: number, lineY: number, y: number, o: Opts = {}): void {
  d.line([x0, y], [x0, lineY - 6], { stroke: 3, ...o });
  d.line([x1, y], [x1, lineY - 6], { stroke: 3, ...o });
  d.path([[x0, lineY - 6], [(x0 + x1) / 2, lineY], [x1, lineY - 6]], { stroke: 2, role: 'ink', ...o });
}

/** A table fan seen from the front: a guard ring, three blades and a stand down to y. */
export function fan(d: Draw, c: Pt, r: number, y: number, o: Opts = {}): void {
  d.circle(c, r, { stroke: 2.5, ...o });
  [0, 120, 240].forEach(a => {
    const t = (a * Math.PI) / 180;
    const tip: Pt = [c[0] + r * 0.82 * Math.cos(t), c[1] + r * 0.82 * Math.sin(t)];
    const side: Pt = [c[0] + r * 0.55 * Math.cos(t + 0.55), c[1] + r * 0.55 * Math.sin(t + 0.55)];
    d.poly([c, side, tip], { stroke: 2, fill: 'tint', fillOpacity: 0.6, ...o });
  });
  d.circle(c, 4, { fill: 'ink', fillOpacity: 1, stroke: 1, ...o });
  d.line([c[0], c[1] + r], [c[0], y - 6], { stroke: 3, ...o });
  d.line([c[0] - 22, y], [c[0] + 22, y], { stroke: 3.5, ...o });
}

/** Three wavy lines (moving air, wind) starting at p and going right. */
export function wind(d: Draw, p: Pt, len = 60, o: Opts = {}): void {
  [0, 14, 28].forEach((dy, i) => {
    const pts: Pt[] = Array.from({ length: 9 }, (_, k) => [p[0] + (len * k) / 8, p[1] + dy + 3 * Math.sin((k * Math.PI) / 2)] as Pt);
    d.path(pts, { role: 'grid', stroke: 2.5, ...o, at: (o.at ?? d.t) + i * 0.12 });
  });
}

/** Tiny dust specks (open dots) in a box, deterministic. */
export function dust(d: Draw, box: { x: number; y: number; w: number; h: number }, n: number, o: Opts = {}): void {
  for (let i = 0; i < n; i++) {
    const fx = ((i * 41) % 97) / 97;
    const fy = ((i * 29) % 83) / 83;
    d.circle([box.x + fx * box.w, box.y + fy * box.h], 1.6, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, ...o, dur: 0.15 });
  }
}

/** A cloud outline made of bumps, centred at c and `w` wide. */
export function cloudShape(d: Draw, c: Pt, w = 90, o: Opts = {}): void {
  const [x, y] = c;
  const h = w * 0.42;
  const bumps: Pt[] = [
    ...arc([x - w * 0.28, y], h * 0.5, 180, 290, 8),
    ...arc([x, y - h * 0.18], h * 0.62, 220, 330, 8),
    ...arc([x + w * 0.28, y], h * 0.5, 250, 360, 8),
  ];
  d.poly([...bumps, [x + w * 0.28 + h * 0.5, y + h * 0.35], [x - w * 0.28 - h * 0.5, y + h * 0.35]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, ...o });
}

/** A hailstone (small circle) or a snowflake (three crossed lines) at c. */
export function hailstone(d: Draw, c: Pt, o: Opts = {}): void {
  d.circle(c, 4, { stroke: 2, fill: 'tint', fillOpacity: 0.8, ...o });
}
export function snowflake(d: Draw, c: Pt, r = 6, o: Opts = {}): void {
  [0, 60, 120].forEach(a => {
    const t = (a * Math.PI) / 180;
    d.line([c[0] - r * Math.cos(t), c[1] - r * Math.sin(t)], [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)], { stroke: 2, ...o });
  });
}

/** Rain streaks below a cloud: short slanted dashes in a box. */
export function rainStreaks(d: Draw, box: { x: number; y: number; w: number; h: number }, n = 6, o: Opts = {}): void {
  for (let i = 0; i < n; i++) {
    const x = box.x + ((i + 0.5) * box.w) / n;
    const y = box.y + ((i % 2) * box.h) / 3;
    d.line([x, y], [x - 5, y + box.h * 0.5], { role: 'primary', stroke: 2.5, ...o, at: (o.at ?? d.t) + i * 0.08 });
  }
}

/** A plain bottle (side view), its foot on y; returns the neck top. */
export function plainBottle(d: Draw, x: number, y: number, h = 110, w = 50, o: Opts & { cap?: boolean } = {}): number {
  const { cap = true, ...rest } = o;
  const top = y - h;
  const sh = top + h * 0.28;
  d.path([[x - 9, top + 6], [x - 9, sh - 6], [x - w / 2, sh + 10], [x - w / 2, y], [x + w / 2, y], [x + w / 2, sh + 10], [x + 9, sh - 6], [x + 9, top + 6]], { stroke: 3, ...rest });
  if (cap) {
    d.rect([x - 11, top - 4], [x + 11, top + 6], { stroke: 2.5, fill: 'ink', fillOpacity: 0.25, ...rest });
  }
  return top;
}
