/**
 * Geography drawing helpers for Class 6 Social Science chapters 1 to 3 (maps, the globe, directions,
 * a simplified world map, clocks and landform profiles). Pure geometry in the line-art kit's plain style;
 * every shape is drawn from the numbers here, never traced from the textbook.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });

const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Points on an ellipse (degrees, 0 = right, clockwise on screen). */
export function ellipsePts(c: Pt, rx: number, ry: number, a0 = 0, a1 = 360, n = 36): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = rad(a0 + ((a1 - a0) * i) / n);
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

/** A straight arrow from a to b with a small head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts & { head?: number } = {}): void {
  const { head = 7, ...rest } = o;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const l: Pt = [b[0] - head * Math.cos(ang - 0.45), b[1] - head * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - head * Math.cos(ang + 0.45), b[1] - head * Math.sin(ang + 0.45)];
  d.line(a, b, { stroke: 2.5, ...rest });
  d.path([l, b, r], { stroke: 2.5, ...rest, at: (rest.at ?? d.t) + (rest.dur ?? 0.5) * 0.8, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// The globe: an orthographic view, tilted a little so the north pole leans towards the reader.

export interface GlobeSpec {
  c: Pt;
  r: number;
  /** Degrees the north pole leans towards the reader (default 18). */
  tilt?: number;
  /** Turns the globe: the longitude that faces the reader (default 20). */
  facing?: number;
}

/** Screen point of (lat, lon) and whether it is on the near side. */
export function globePoint(g: GlobeSpec, lat: number, lon: number): { p: Pt; near: boolean } {
  const tilt = rad(g.tilt ?? 18);
  const la = rad(lat);
  const lo = rad(lon - (g.facing ?? 20));
  const x = Math.cos(la) * Math.sin(lo);
  const y = Math.sin(la);
  const z = Math.cos(la) * Math.cos(lo);
  const up = y * Math.cos(tilt) - z * Math.sin(tilt);
  const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
  return { p: [g.c[0] + g.r * x, g.c[1] - g.r * up], near: depth >= -1e-9 };
}

/** Draws the near-side runs of a line given in (lat, lon) points. */
function sphereLine(d: Draw, g: GlobeSpec, pts: Array<[number, number]>, o: Opts): void {
  let run: Pt[] = [];
  const flush = () => {
    if (run.length > 1) {
      d.path(run, o);
    }
    run = [];
  };
  pts.forEach(([la, lo]) => {
    const q = globePoint(g, la, lo);
    if (q.near) {
      run.push(q.p);
    } else {
      flush();
    }
  });
  flush();
}

/** The right-most visible point of a circle of latitude (where a label can sit). */
export function latitudeEnd(g: GlobeSpec, lat: number): Pt {
  let best: Pt = globePoint(g, lat, g.facing ?? 20).p;
  for (let lo = -180; lo <= 180; lo += 2) {
    const q = globePoint(g, lat, lo);
    if (q.near && q.p[0] > best[0]) {
      best = q.p;
    }
  }
  return best;
}

/** Labels in a column right of the globe, each joined to its latitude by a thin leader line. */
export function latitudeLabels(d: Draw, g: GlobeSpec, rows: Array<{ lat: number; text: Bi; at?: number }>, x: number, size = 13): void {
  rows.forEach(r => {
    const p = latitudeEnd(g, r.lat);
    const y = Math.abs(r.lat) === 90 ? p[1] + (r.lat > 0 ? -2 : 2) : p[1];
    d.line([p[0] + 3, p[1]], [x - 4, y], { role: 'grid', stroke: 1, at: r.at, dur: 0.2 });
    d.text([x, y + size * 0.35], r.text, { size, anchor: 'start', at: r.at });
  });
}

/** A circle of latitude on the globe (its near half). */
export function latitudeLine(d: Draw, g: GlobeSpec, lat: number, o: Opts = {}): void {
  const pts = Array.from({ length: 73 }, (_, i) => [lat, -180 + i * 5] as [number, number]);
  sphereLine(d, g, pts, { role: 'grid', stroke: 1.5, ...o });
}

/** A meridian of longitude on the globe, pole to pole (its near half). */
export function meridianLine(d: Draw, g: GlobeSpec, lon: number, o: Opts = {}): void {
  const pts = Array.from({ length: 37 }, (_, i) => [-90 + i * 5, lon] as [number, number]);
  sphereLine(d, g, pts, { role: 'grid', stroke: 1.5, ...o });
}

/** The globe's outline, and optionally its grid of latitudes and meridians. */
export function globe(d: Draw, g: GlobeSpec, o: { at?: number; lats?: number[]; lons?: number[]; poles?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.circle(g.c, g.r, { role: 'ink', stroke: 2.5, at, dur: 0.6 });
  (o.lats ?? []).forEach((la, i) => latitudeLine(d, g, la, { at: at + 0.5 + i * 0.08, dur: 0.4 }));
  (o.lons ?? []).forEach((lo, i) => meridianLine(d, g, lo, { at: at + 0.7 + i * 0.08, dur: 0.4 }));
  if (o.poles) {
    const n = globePoint(g, 90, 0).p;
    const s = globePoint(g, -90, 0).p;
    d.circle(n, 3, { role: 'ink', fill: 'ink', at: at + 0.6, dur: 0.2 });
    d.circle(s, 3, { role: 'ink', fill: 'ink', dash: true, at: at + 0.6, dur: 0.2 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Directions.

export const DIR = {
  N: bi('N', 'उ.'),
  E: bi('E', 'पू.'),
  S: bi('S', 'द.'),
  W: bi('W', 'प.'),
  NE: bi('NE', 'उ.पू.'),
  SE: bi('SE', 'द.पू.'),
  SW: bi('SW', 'द.प.'),
  NW: bi('NW', 'उ.प.'),
};

export const DIR_WORD = {
  N: bi('North', 'उत्तर'),
  E: bi('East', 'पूर्व'),
  S: bi('South', 'दक्षिण'),
  W: bi('West', 'पश्चिम'),
  NE: bi('North-east', 'उत्तर-पूर्व'),
  SE: bi('South-east', 'दक्षिण-पूर्व'),
  SW: bi('South-west', 'दक्षिण-पश्चिम'),
  NW: bi('North-west', 'उत्तर-पश्चिम'),
};

export type DirKey = keyof typeof DIR;
/** Clockwise from north, as the book lists them. */
export const CARDINAL: DirKey[] = ['N', 'E', 'S', 'W'];
export const INTERMEDIATE: DirKey[] = ['NE', 'SE', 'SW', 'NW'];
const ANGLE: Record<DirKey, number> = { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: -135 };

/**
 * The direction of `to` seen from `from` on a map with north at the top (screen y grows downwards),
 * rounded to the nearest of the eight directions.
 */
export function directionOf(from: Pt, to: Pt): DirKey {
  const a = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  let best: DirKey = 'N';
  let gap = 999;
  (Object.keys(ANGLE) as DirKey[]).forEach(k => {
    const diff = Math.abs((((a - ANGLE[k]) % 360) + 540) % 360 - 180);
    if (diff < gap) {
      gap = diff;
      best = k;
    }
  });
  return best;
}

/** A compass rose: arrows to the four (or eight) directions, labelled. */
export function compassRose(d: Draw, c: Pt, r: number, o: { at?: number; eight?: boolean; size?: number; every?: number; words?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.35;
  const size = o.size ?? 14;
  const keys = o.eight ? [...CARDINAL, ...INTERMEDIATE] : CARDINAL;
  keys.forEach((k, i) => {
    const a = rad(ANGLE[k]);
    const len = CARDINAL.includes(k) ? r : r * 0.7;
    const tip: Pt = [c[0] + len * Math.cos(a), c[1] + len * Math.sin(a)];
    const t = at + i * every;
    arrow(d, c, tip, { role: CARDINAL.includes(k) ? 'ink' : 'primary', stroke: CARDINAL.includes(k) ? 2.5 : 2, dash: !CARDINAL.includes(k), at: t, dur: 0.3, head: 6 });
    const cx = Math.cos(a);
    const horizontal = Math.abs(cx) > 0.3;
    const off = horizontal ? 8 : 14;
    const lp: Pt = [c[0] + (len + off) * cx, c[1] + (len + off) * Math.sin(a) + size * 0.35];
    const anchor = !horizontal ? 'middle' : cx > 0 ? 'start' : 'end';
    d.text(lp, o.words ? DIR_WORD[k] : DIR[k], { size, anchor, at: t + 0.2, dur: 0.2 });
  });
}

/** A small north arrow marked N / उ. */
export function northArrow(d: Draw, at: Pt, o: { at?: number; len?: number } = {}): void {
  const len = o.len ?? 26;
  arrow(d, [at[0], at[1] + len], at, { at: o.at, head: 6 });
  d.text([at[0], at[1] - 6], DIR.N, { size: 13, at: o.at });
}

// ---------------------------------------------------------------------------------------------------
// A simplified world map (equirectangular), continents as rough outlines in degrees (lon, lat).

export type Continent = 'northAmerica' | 'southAmerica' | 'europe' | 'asia' | 'africa' | 'australia' | 'antarctica';

export const OUTLINES: Record<Continent | 'greenland', Array<[number, number]>> = {
  northAmerica: [
    [-165, 66], [-150, 71], [-125, 70], [-95, 72], [-82, 66], [-62, 58], [-56, 50], [-66, 44], [-76, 36], [-80, 26],
    [-90, 29], [-97, 24], [-88, 17], [-78, 8], [-92, 15], [-106, 22], [-117, 32], [-124, 42], [-126, 50], [-140, 60], [-160, 58],
  ],
  greenland: [[-56, 61], [-44, 60], [-22, 70], [-20, 81], [-40, 83], [-62, 81], [-70, 77], [-55, 70]],
  southAmerica: [
    [-78, 8], [-62, 10], [-50, 2], [-35, -6], [-40, -22], [-48, -27], [-58, -38], [-66, -47], [-68, -55], [-74, -50], [-72, -30], [-71, -18], [-81, -5],
  ],
  europe: [
    [-9, 37], [-9, 43], [-2, 47], [-4, 49], [3, 52], [9, 55], [6, 59], [11, 64], [18, 70], [30, 71], [42, 67], [58, 69], [60, 60],
    [56, 50], [48, 45], [40, 42], [28, 41], [24, 37], [16, 39], [12, 44], [4, 43], [-5, 36],
  ],
  asia: [
    [60, 60], [58, 69], [75, 73], [100, 77], [130, 72], [160, 70], [178, 66], [165, 60], [157, 52], [141, 53], [135, 44], [127, 38],
    [121, 31], [116, 23], [108, 21], [109, 12], [104, 9], [100, 3], [103, 1], [98, 14], [92, 22], [86, 21], [80, 15], [77, 8], [73, 17], [70, 22],
    [62, 25], [57, 26], [52, 17], [44, 12], [38, 22], [34, 30], [36, 36], [28, 41], [40, 42], [48, 45], [56, 50],
  ],
  africa: [
    [-17, 15], [-16, 25], [-8, 33], [-5, 36], [10, 37], [20, 32], [32, 31], [35, 24], [43, 12], [51, 11], [40, -3], [40, -15], [35, -24],
    [26, -34], [19, -35], [14, -22], [12, -5], [9, 4], [-8, 5], [-15, 11],
  ],
  australia: [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [132, -32], [116, -35]],
  antarctica: [
    [-180, -72], [-140, -74], [-100, -72], [-60, -64], [-40, -76], [0, -70], [40, -68], [80, -67], [120, -66], [160, -70], [180, -72],
    [180, -84], [-180, -84],
  ],
};

export interface WorldBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Map box in the scene (lon -180..180, lat 85..-85). */
export const WORLD: WorldBox = { x: 28, y: 34, w: 264, h: 150 };

export function lonLat(box: WorldBox, lon: number, lat: number): Pt {
  return [box.x + ((lon + 180) / 360) * box.w, box.y + ((85 - lat) / 170) * box.h];
}

/** Draws one continent outline (or Greenland). */
export function continent(d: Draw, box: WorldBox, name: Continent | 'greenland', o: Opts = {}): void {
  d.poly(
    OUTLINES[name].map(([lo, la]) => lonLat(box, lo, la)),
    { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, ...o },
  );
}

/** All continents, one after another. */
export function worldMap(d: Draw, box: WorldBox = WORLD, o: { at?: number; every?: number; frame?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.15;
  if (o.frame !== false) {
    d.rect([box.x, box.y], [box.x + box.w, box.y + box.h], { role: 'grid', stroke: 1.5, at, dur: 0.4 });
  }
  (['northAmerica', 'greenland', 'southAmerica', 'europe', 'asia', 'africa', 'australia', 'antarctica'] as const).forEach((c, i) =>
    continent(d, box, c, { at: at + 0.2 + i * every, dur: 0.5 }),
  );
}

// ---------------------------------------------------------------------------------------------------
// Clocks, for local time.

/** A clock face showing h:m (12-hour). */
export function clock(d: Draw, c: Pt, r: number, h: number, m = 0, o: { at?: number; role?: Role } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: o.role ?? 'ink', stroke: 2, at, dur: 0.4 });
  for (let k = 0; k < 12; k++) {
    const a = rad(k * 30 - 90);
    d.line([c[0] + r * 0.82 * Math.cos(a), c[1] + r * 0.82 * Math.sin(a)], [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { role: 'grid', stroke: k % 3 === 0 ? 2 : 1, at, dur: 0.2 });
  }
  const ha = rad(((h % 12) + m / 60) * 30 - 90);
  const ma = rad(m * 6 - 90);
  d.line(c, [c[0] + r * 0.5 * Math.cos(ha), c[1] + r * 0.5 * Math.sin(ha)], { role: 'ink', stroke: 3, at: at + 0.3, dur: 0.3 });
  d.line(c, [c[0] + r * 0.8 * Math.cos(ma), c[1] + r * 0.8 * Math.sin(ma)], { role: 'accent', stroke: 2, at: at + 0.3, dur: 0.3 });
}

/** "5:30" from hours and minutes. */
export const hm = (h: number, m = 0): string => `${h}:${String(m).padStart(2, '0')}`;

// ---------------------------------------------------------------------------------------------------
// Landform profiles (side views on a base line).

/** A mountain range profile: peaks at the given x with heights above `base`. */
export function peaks(d: Draw, base: number, tops: Array<[number, number]>, o: Opts & { snow?: boolean; x0?: number; x1?: number } = {}): void {
  const { snow, x0 = (tops[0]?.[0] ?? 0) - 40, x1 = (tops[tops.length - 1]?.[0] ?? 0) + 40, ...rest } = o;
  const pts: Pt[] = [[x0, base]];
  const topIdx: number[] = [];
  tops.forEach(([x, h], i) => {
    topIdx.push(pts.length);
    pts.push([x, base - h]);
    if (i < tops.length - 1) {
      const next = tops[i + 1] ?? [x, h];
      pts.push([(x + next[0]) / 2, base - Math.min(h, next[1]) * 0.45]);
    }
  });
  pts.push([x1, base]);
  d.path(pts, { role: 'ink', stroke: 2.5, ...rest });
  if (snow) {
    const lerp = (a: Pt, b: Pt, f: number): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    topIdx.forEach(j => {
      const top = pts[j] as Pt;
      const f = Math.min(0.35, 18 / Math.max(1, base - top[1]));
      const l = lerp(top, pts[j - 1] as Pt, f);
      const r = lerp(top, pts[j + 1] as Pt, f);
      const m1 = lerp(l, r, 0.33);
      const m2 = lerp(l, r, 0.66);
      d.path([l, [m1[0], m1[1] - 4], [m2[0], m2[1] + 3], r], {
        role: 'primary',
        stroke: 2,
        dash: true,
        at: (rest.at ?? d.t) + 0.4,
        dur: 0.3,
      });
    });
  }
}
