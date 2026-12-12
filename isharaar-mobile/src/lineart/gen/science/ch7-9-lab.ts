/**
 * Drawing helpers for Class 6 Science chapters 7 (temperature), 8 (states of water) and 9 (separation):
 * thermometers, beakers, glasses, ice, steam, a flame, a sieve, a winnowing basket, a funnel and flask,
 * arrows and labels. Pure line art in the 320 x 240 scene; roles, not colours. Used only by
 * `lessons/science/ch7.ts`, `ch8.ts`, `ch9.ts` and their chapter games.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A straight arrow from a to b with a two-stroke head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts & { head?: number } = {}): Draw {
  const { head: headLen = 8, ...rest } = o;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h1: Pt = [b[0] - headLen * Math.cos(ang - 0.5), b[1] - headLen * Math.sin(ang - 0.5)];
  const h2: Pt = [b[0] - headLen * Math.cos(ang + 0.5), b[1] - headLen * Math.sin(ang + 0.5)];
  const opts: Opts = { stroke: 2.5, ...rest };
  d.line(a, b, opts);
  d.path([h1, b, h2], { ...opts, at: (opts.at ?? d.t) + (opts.dur ?? 0.5) * 0.8, dur: 0.2 });
  return d;
}

/** A curved arrow along an arc (centre c, radius r, from a0 to a1 degrees; 0 = right, clockwise). */
export function arcArrow(d: Draw, c: Pt, r: number, a0: number, a1: number, o: Opts = {}): Draw {
  const pts = arc(c, r, a0, a1, 14);
  const end = pts[pts.length - 1] as Pt;
  const prev = pts[pts.length - 2] as Pt;
  d.path(pts.slice(0, -1), { stroke: 2.5, ...o });
  return arrow(d, prev, end, { stroke: 2.5, ...o, at: (o.at ?? d.t) + (o.dur ?? 0.5) * 0.9, dur: 0.15 });
}

/** A label (default size 14). */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): Draw {
  return d.text(p, text, { size: 14, ...o });
}

/** An open beaker (or vessel) standing on y; `level` is the water height as a part of h (0 = empty). */
export function beaker(
  d: Draw,
  o: { x: number; y: number; w: number; h: number; level?: number; at?: number; fillRole?: Role; hideAt?: number },
): { top: number; surface: number } {
  const { x, y, w, h, level = 0, at = d.t, fillRole = 'primary' } = o;
  const l = x - w / 2;
  const r = x + w / 2;
  const surface = y - h * level;
  if (level > 0) {
    d.rect([l, surface], [r, y], { fill: fillRole, fillOpacity: 0.18, noStroke: true, at: at + 0.3, dur: 0.4, hideAt: o.hideAt });
    d.line([l, surface], [r, surface], { role: fillRole, stroke: 2, at: at + 0.3, dur: 0.4, hideAt: o.hideAt });
  }
  d.path([[l - 3, y - h], [l, y - h + 3], [l, y], [r, y], [r, y - h]], { stroke: 3, at, dur: 0.5, hideAt: o.hideAt });
  return { top: y - h, surface };
}

/** A drinking glass (tapered) standing on y, with water up to `level` (0..1). */
export function tumbler(d: Draw, o: { x: number; y: number; w: number; h: number; level?: number; at?: number }): void {
  const { x, y, w, h, level = 0, at = d.t } = o;
  const bw = w * 0.78;
  const top = y - h;
  const sideAt = (t: number): [number, number] => [x - (bw / 2 + ((w - bw) / 2) * t), x + (bw / 2 + ((w - bw) / 2) * t)];
  if (level > 0) {
    const [l1, r1] = sideAt(level);
    const sy = y - h * level;
    d.poly([[x - bw / 2, y], [x + bw / 2, y], [r1, sy], [l1, sy]], { fill: 'primary', fillOpacity: 0.18, noStroke: true, at: at + 0.3, dur: 0.4 });
    d.line([l1, sy], [r1, sy], { role: 'primary', stroke: 2, at: at + 0.3, dur: 0.4 });
  }
  d.path([[x - w / 2, top], [x - bw / 2, y], [x + bw / 2, y], [x + w / 2, top]], { stroke: 3, at, dur: 0.5 });
}

/** An ice cube: a square with a top face, centred on c. */
export function iceCube(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const [x, y] = c;
  const k = s * 0.35;
  const opts: Opts = { stroke: 2.5, role: 'ink', ...o };
  d.poly([[x - s / 2, y - s / 2 + k], [x + s / 2 - k, y - s / 2 + k], [x + s / 2 - k, y + s / 2], [x - s / 2, y + s / 2]], { ...opts, fill: 'tint', fillOpacity: 0.5 });
  d.path([[x - s / 2, y - s / 2 + k], [x - s / 2 + k, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2 - k, y - s / 2 + k]], opts);
  d.path([[x + s / 2, y - s / 2], [x + s / 2, y + s / 2 - k], [x + s / 2 - k, y + s / 2]], opts);
}

/** Wavy lines rising from `base` (steam or vapour), `n` of them `gap` apart. */
export function steam(d: Draw, base: Pt, o: Opts & { n?: number; gap?: number; h?: number } = {}): void {
  const { n = 3, gap = 14, h = 34, ...rest } = o;
  for (let i = 0; i < n; i++) {
    const x0 = base[0] + (i - (n - 1) / 2) * gap;
    const pts: Pt[] = Array.from({ length: 9 }, (_, k) => [x0 + 4 * Math.sin((k * Math.PI) / 2), base[1] - (h * k) / 8] as Pt);
    d.path(pts, { role: 'grid', stroke: 2.5, dash: true, ...rest, at: (rest.at ?? d.t) + i * 0.15 });
  }
}

/** A small flame (pointing up) with its foot at `base`. */
export function flame(d: Draw, base: Pt, size = 14, o: Opts = {}): void {
  const [x, y] = base;
  d.poly(
    [[x, y - size * 1.6], [x + size * 0.55, y - size * 0.5], [x + size * 0.35, y], [x - size * 0.35, y], [x - size * 0.55, y - size * 0.5]],
    { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5, ...o },
  );
}

/** A burner (a short stand) with a flame on top; its foot is on y. */
export function burner(d: Draw, x: number, y: number, o: Opts = {}): void {
  d.rect([x - 14, y - 22], [x + 14, y], { stroke: 2.5, ...o });
  flame(d, [x, y - 24], 11, o);
}

/** A tripod stand: a flat top at `top` and three legs to y. */
export function tripod(d: Draw, x: number, top: number, y: number, w: number, o: Opts = {}): void {
  d.line([x - w / 2, top], [x + w / 2, top], { stroke: 3, ...o });
  d.line([x - w / 2 + 6, top], [x - w / 2 - 4, y], { stroke: 2.5, ...o });
  d.line([x + w / 2 - 6, top], [x + w / 2 + 4, y], { stroke: 2.5, ...o });
  d.line([x, top], [x, y], { stroke: 2, role: 'grid', ...o });
}

/** Little water drops (filled circles) at the given points. */
export function drops(d: Draw, pts: readonly Pt[], o: Opts & { r?: number; every?: number } = {}): void {
  const { r = 3, every = 0.12, ...rest } = o;
  const start = rest.at ?? d.t;
  pts.forEach((p, i) => d.circle(p, r, { role: 'primary', fill: 'primary', fillOpacity: 0.7, stroke: 1.5, ...rest, at: start + i * every, dur: 0.2 }));
}

/** A flat plate seen from the side, centred at (x, y). */
export function plate(d: Draw, x: number, y: number, w: number, o: Opts = {}): void {
  d.path([[x - w / 2, y - 4], [x - w / 2 + 8, y + 4], [x + w / 2 - 8, y + 4], [x + w / 2, y - 4]], { stroke: 3, ...o });
}

/** A sieve (chalni): a shallow rim with a mesh, centred at (x, y). */
export function sieve(d: Draw, x: number, y: number, w: number, o: Opts = {}): void {
  d.path([[x - w / 2, y - 14], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y - 14]], { stroke: 3, ...o });
  d.line([x - w / 2, y], [x + w / 2, y], { stroke: 2, dash: true, role: 'ink', ...o });
}

/** A winnowing basket (soop) held tilted, its lip at `lip`. */
export function soop(d: Draw, lip: Pt, w = 44, o: Opts = {}): void {
  const [x, y] = lip;
  d.poly([[x, y], [x - w, y - 10], [x - w - 4, y + 10], [x - 8, y + 16]], { stroke: 3, fill: 'tint', fillOpacity: 0.5, ...o });
}

/** A funnel (kip) whose spout ends at (x, y). Returns the top y. */
export function funnel(d: Draw, x: number, y: number, w = 56, o: Opts = {}): number {
  const top = y - 48;
  d.path([[x - w / 2, top], [x - 4, y - 18], [x - 4, y]], { stroke: 3, ...o });
  d.path([[x + w / 2, top], [x + 4, y - 18], [x + 4, y]], { stroke: 3, ...o });
  return top;
}

/** A conical flask standing on y. */
export function conicalFlask(d: Draw, x: number, y: number, h = 60, w = 60, o: Opts = {}): void {
  const neck = 9;
  d.path([[x - neck, y - h], [x - neck, y - h * 0.62], [x - w / 2, y], [x + w / 2, y], [x + neck, y - h * 0.62], [x + neck, y - h]], { stroke: 3, ...o });
}

/** An iron nail, head at p, `len` long, turned by `deg` (0 = pointing down). */
export function nail(d: Draw, p: Pt, len = 18, deg = 0, o: Opts = {}): void {
  const a = (deg * Math.PI) / 180;
  const tip: Pt = [p[0] - len * Math.sin(a), p[1] + len * Math.cos(a)];
  const hx = 4 * Math.cos(a);
  const hy = 4 * Math.sin(a);
  d.line(p, tip, { stroke: 2.5, ...o });
  d.line([p[0] - hx, p[1] - hy], [p[0] + hx, p[1] + hy], { stroke: 3, ...o });
}

/** Grains (small ovals as dots) scattered in a box, deterministic. */
export function grains(d: Draw, box: { x: number; y: number; w: number; h: number }, n: number, o: Opts & { r?: number; role?: Role } = {}): void {
  const { r = 2.5, ...rest } = o;
  for (let i = 0; i < n; i++) {
    const fx = ((i * 37) % 97) / 97;
    const fy = ((i * 53) % 89) / 89;
    d.circle([box.x + fx * box.w, box.y + fy * box.h], r, { stroke: 1.5, fill: rest.role ?? 'ink', fillOpacity: 0.6, ...rest, dur: 0.2 });
  }
}

/** A tick mark (right) or a cross (wrong), so the meaning never rests on colour. */
export function tick(d: Draw, c: Pt, s = 10, o: Opts = {}): void {
  d.path([[c[0] - s, c[1]], [c[0] - s / 3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 3.5, ...o });
}
export function cross(d: Draw, c: Pt, s = 9, o: Opts = {}): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: 'accent', stroke: 3.5, ...o });
  d.line([c[0] + s, c[1] - s], [c[0] - s, c[1] + s], { role: 'accent', stroke: 3.5, ...o, at: (o.at ?? d.t) + 0.15 });
}

/** A rounded box with a label inside (a step card, a state name). */
export function boxLabel(d: Draw, c: Pt, w: number, h: number, text: string | Bi, o: Opts = {}): void {
  const { size = 14, ...rest } = o;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2.5, ...rest });
  d.text([c[0], c[1] + size * 0.35], text, { size, ...rest, dur: 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Thermometers (chapter 7).

export interface ThermoScale {
  min: number;
  max: number;
  /** Degrees between labelled (long) marks. */
  major: number;
  /** Degrees between short marks. */
  minor: number;
}

/** The y of temperature v on a vertical thermometer whose scale runs from `bottom` (min) to `top` (max). */
export const thermoY = (s: ThermoScale, top: number, bottom: number, v: number): number => bottom - ((v - s.min) / (s.max - s.min)) * (bottom - top);

/**
 * A laboratory thermometer standing upright: a narrow tube, a bulb at the bottom, a Celsius scale on the right
 * and a liquid column that rises (draws on) to `reading`. Returns the y of the reading.
 */
export function labThermometer(
  d: Draw,
  o: { x: number; top: number; bottom: number; scale: ThermoScale; reading?: number; at?: number; rise?: number; labels?: boolean; labelEvery?: number; hideAt?: number; move?: Opts['move'] },
): number {
  const { x, top, bottom, scale, at = d.t, rise = 1.2, labels = true } = o;
  const extra: Opts = { hideAt: o.hideAt, move: o.move };
  const y0 = bottom; // the scale's min sits just above the bulb
  const bulbY = bottom + 14;
  d.path([[x - 5, bulbY - 8], [x - 5, top - 8], [x + 5, top - 8], [x + 5, bulbY - 8]], { stroke: 2.5, at, dur: 0.4, ...extra });
  d.circle([x, bulbY], 9, { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.8, at, dur: 0.4, ...extra });
  const steps = Math.round((scale.max - scale.min) / scale.minor);
  const every = o.labelEvery ?? scale.major;
  for (let i = 0; i <= steps; i++) {
    const v = scale.min + i * scale.minor;
    const y = thermoY(scale, top, y0, v);
    const isMajor = Math.abs(((v - scale.min) / scale.major) % 1) < 1e-6 || Math.abs((((v - scale.min) / scale.major) % 1) - 1) < 1e-6;
    d.line([x + 6, y], [x + (isMajor ? 16 : 11), y], { role: isMajor ? 'ink' : 'grid', stroke: isMajor ? 2 : 1.5, at: at + 0.2, dur: 0.2, ...extra });
    const isLabel = Math.abs(((v - scale.min) / every) % 1) < 1e-6 || Math.abs((((v - scale.min) / every) % 1) - 1) < 1e-6;
    if (labels && isMajor && isLabel) {
      d.text([x + 20, y + 4], `${v}`, { size: 11, anchor: 'start', at: at + 0.3, dur: 0.2, ...extra });
    }
  }
  const ry = o.reading === undefined ? y0 : thermoY(scale, top, y0, o.reading);
  if (o.reading !== undefined) {
    d.line([x, bulbY - 6], [x, ry], { role: 'accent', stroke: 5, at: at + 0.6, dur: rise, ...extra });
  }
  return ry;
}

/** A digital clinical thermometer lying flat, its tip at the left; the display shows `reading`. */
export function digitalThermometer(d: Draw, o: { x: number; y: number; len?: number; reading?: string; at?: number; showAt?: number; move?: Opts['move']; hideAt?: number }): { tip: Pt } {
  const { x, y, len = 150, at = d.t } = o;
  const extra: Opts = { move: o.move, hideAt: o.hideAt };
  const l = x - len / 2;
  const r = x + len / 2;
  d.poly([[l + 22, y - 9], [r - 6, y - 13], [r, y - 7], [r, y + 7], [r - 6, y + 13], [l + 22, y + 9]], { stroke: 2.5, at, dur: 0.5, ...extra });
  d.line([l, y], [l + 22, y], { stroke: 4, role: 'ink', at, dur: 0.3, ...extra });
  d.circle([l + 2, y], 3.5, { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.8, at, dur: 0.3, ...extra });
  const dl = r - 66;
  d.rect([dl, y - 9], [r - 12, y + 9], { stroke: 2, role: 'ink', at: at + 0.2, dur: 0.3, ...extra });
  d.circle([dl - 12, y], 4, { stroke: 2, at: at + 0.2, dur: 0.2, ...extra });
  if (o.reading) {
    d.text([(dl + r - 12) / 2, y + 5], o.reading, { size: 13, at: o.showAt ?? at + 0.5, dur: 0.3, ...extra });
  }
  return { tip: [l, y] };
}

/** A simple face in profile looking right (head circle and a mouth line), for "under the tongue". */
export function head(d: Draw, c: Pt, r = 26, o: Opts = {}): void {
  d.circle(c, r, { stroke: 3, ...o });
  d.circle([c[0] + r * 0.45, c[1] - r * 0.25], 2.5, { fill: 'ink', fillOpacity: 1, stroke: 1, ...o });
  d.line([c[0] + r * 0.55, c[1] + r * 0.45], [c[0] + r * 0.95, c[1] + r * 0.4], { stroke: 2.5, ...o });
  d.line([c[0] - r * 0.15, c[1] + r], [c[0] - r * 0.15, c[1] + r + 16], { stroke: 3, ...o });
}
