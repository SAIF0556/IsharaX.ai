/**
 * Drawing helpers for the Class 6 Social Science civics chapters 10, 11 and 12 (आधारभूत लोकतंत्र, parts 1 to 3):
 * labelled boxes, arrows, pyramids of levels, rows of people, and a few line-art glyphs (court, assembly
 * hall, office, ballot box, traffic light, car, phone, jail, bulb, electric pole, tall city buildings,
 * dustbin, leaking pipe, tick and cross). Pure geometry, deterministic, roles not colours.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, glyph, type FrontPoseName, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// Text that fits.

const COMBINING = /[ऀ-ःऺ-ॏ॑-ॗॢॣ‌‍]/g;

/** A rough width of `text` at `size` (Latin about 0.55 em a letter, Devanagari about 0.62 em an akshara part). */
export function textWidth(text: string, size: number): number {
  const hi = /[ऀ-ॿ]/.test(text);
  const n = hi ? text.replace(COMBINING, '').length : text.length;
  return n * size * (hi ? 0.62 : 0.55);
}

/** The largest size up to `max` (never below 11) at which both languages fit in `width`. */
export function fitSize(text: Bi | string, width: number, max = 16): number {
  const b = typeof text === 'string' ? { en: text, hi: text } : text;
  let s = max;
  while (s > 11 && Math.max(textWidth(b.en, s), textWidth(b.hi, s)) > width) {
    s -= 0.5;
  }
  return s;
}

/** Text centred on `p` (its middle, not its baseline), shrunk to fit `width`. */
export function label(d: Draw, p: Pt, text: Bi | string, o: Opts & { width?: number } = {}): void {
  const size = o.width ? fitSize(text, o.width, o.size ?? 16) : (o.size ?? 16);
  d.text([p[0], p[1] + size * 0.35], text, { ...o, size });
}

// ---------------------------------------------------------------------------------------------------
// Boxes, arrows, pyramids.

export interface BoxOpts extends Opts {
  /** Shade the box lightly (with the role's tint) to mark it. */
  shade?: boolean;
  /** A second, smaller line of text under the first. */
  sub?: Bi | string;
  subSize?: number;
}

/** A labelled box centred on `c`. Returns its corners [left, top, right, bottom]. */
export function box(d: Draw, c: Pt, w: number, h: number, text: Bi | string, o: BoxOpts = {}): [number, number, number, number] {
  const [x, y] = c;
  const l = x - w / 2;
  const t = y - h / 2;
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  d.rect([l, t], [l + w, t + h], {
    role,
    stroke: o.stroke ?? 2,
    dash: o.dash,
    at,
    dur: o.dur ?? 0.4,
    hideAt: o.hideAt,
    move: o.move,
    ...(o.shade ? { fill: role === 'ink' ? 'tint' : role, fillOpacity: 0.14 } : null),
  });
  const size = fitSize(text, w - 8, o.size ?? 15);
  const ty = o.sub ? y - h * 0.18 : y;
  d.text([x, ty + size * 0.35], text, { size, at: at + 0.15, role: role === 'grid' ? 'ink' : role, hideAt: o.hideAt, move: o.move });
  if (o.sub) {
    const ss = fitSize(o.sub, w - 8, o.subSize ?? 12);
    d.text([x, y + h * 0.26 + ss * 0.35], o.sub, { size: ss, at: at + 0.25, role: 'ink', hideAt: o.hideAt, move: o.move });
  }
  return [l, t, l + w, t + h];
}

/** A straight arrow from `a` to `b` with a head at `b` (both heads when `both`). */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts & { both?: boolean; head?: number } = {}): void {
  const role = o.role ?? 'ink';
  const at = o.at ?? d.t;
  const stroke = o.stroke ?? 2.5;
  const head = o.head ?? 8;
  d.line(a, b, { role, stroke, dash: o.dash, at, dur: o.dur ?? 0.4, hideAt: o.hideAt });
  const tip = (p: Pt, q: Pt): void => {
    const ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    const l: Pt = [p[0] - head * Math.cos(ang - 0.45), p[1] - head * Math.sin(ang - 0.45)];
    const r: Pt = [p[0] - head * Math.cos(ang + 0.45), p[1] - head * Math.sin(ang + 0.45)];
    d.path([l, p, r], { role, stroke, at: at + (o.dur ?? 0.4), dur: 0.15, hideAt: o.hideAt });
  };
  tip(b, a);
  if (o.both) {
    tip(a, b);
  }
}

export interface PyramidOpts {
  /** Apex x and the y of the top band's top edge. */
  cx?: number;
  top?: number;
  /** y of the base. */
  base?: number;
  /** Width of the base and of the top band's top edge (0 makes a point). */
  baseW?: number;
  topW?: number;
  at?: number;
  /** Seconds between bands (drawn from the base up). */
  every?: number;
  size?: number;
  /** Index (top = 0) of a band to mark with a shade and a thicker line. */
  mark?: number;
  role?: Role;
}

/** A pyramid of levels, `levels[0]` at the top. Bands appear from the base up. Returns each band's centre. */
export function pyramid(d: Draw, levels: Array<Bi | string>, o: PyramidOpts = {}): Pt[] {
  const { cx = 160, top = 26, base = 200, baseW = 260, topW = 70, every = 0.7, size = 15 } = o;
  const at = o.at ?? d.t;
  const n = levels.length;
  const bandH = (base - top) / n;
  const widthAt = (y: number): number => topW + ((baseW - topW) * (y - top)) / (base - top);
  const centres: Pt[] = [];
  levels.forEach((lv, i) => {
    const y0 = top + i * bandH;
    const y1 = y0 + bandH;
    const w0 = widthAt(y0);
    const w1 = widthAt(y1);
    const t = at + (n - 1 - i) * every;
    const marked = o.mark === i;
    d.poly(
      [
        [cx - w0 / 2, y0],
        [cx + w0 / 2, y0],
        [cx + w1 / 2, y1],
        [cx - w1 / 2, y1],
      ],
      {
        role: marked ? 'accent' : (o.role ?? 'ink'),
        stroke: marked ? 3.5 : 2,
        at: t,
        dur: 0.4,
        ...(marked ? { fill: 'accent' as Role, fillOpacity: 0.15 } : null),
      },
    );
    const c: Pt = [cx, (y0 + y1) / 2];
    centres.push(c);
    const s = fitSize(lv, Math.min(w0, w1) - 10, size);
    d.text([c[0], c[1] + s * 0.35], lv, { size: s, at: t + 0.2 });
  });
  return centres;
}

/** A row of front-view people standing on `y` at the given xs (looks cycle through `looks`). */
export function crowd(
  d: Draw,
  xs: number[],
  o: { y?: number; height?: number; at?: number; every?: number; pose?: FrontPoseName; looks?: PersonLook[]; role?: Role } = {},
): void {
  const { y = 196, height = 70, every = 0.12, pose = 'stand', looks = ['boy', 'girl', 'adult', 'woman'] } = o;
  const at = o.at ?? d.t;
  xs.forEach((x, i) => front(d, { at: [x, y], pose, height, look: looks[i % looks.length], start: at + i * every, role: o.role }));
}

/** A tick (right) or cross (wrong) mark centred on `c`: shape, not colour, carries the meaning. */
export function mark(d: Draw, c: Pt, ok: boolean, o: Opts & { r?: number } = {}): void {
  const r = o.r ?? 10;
  const at = o.at ?? d.t;
  if (ok) {
    d.path([[c[0] - r, c[1]], [c[0] - r * 0.3, c[1] + r * 0.7], [c[0] + r, c[1] - r * 0.8]], { role: 'primary', stroke: 4, at, dur: 0.3 });
  } else {
    d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 4, at, dur: 0.2 });
    d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 4, at: at + 0.15, dur: 0.2 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down). Draw them with `glyph(d, G.court, { at, size })`.

const rectPts = (x0: number, y0: number, x1: number, y1: number): Pt[] => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1],
];

const GLYPHS = {
  /** A court: a roof, four pillars and steps (न्यायालय). */
  court: p => {
    p.line([[-1, -0.45], [0, -1], [1, -0.45]], 'ink', 3, true);
    [-0.7, -0.25, 0.25, 0.7].forEach(x => p.line([[x, -0.35], [x, 0.7]], 'ink', 3));
    p.line([[-0.95, -0.38], [0.95, -0.38]], 'ink', 2.5);
    p.line(rectPts(-1, 0.75, 1, 0.95), 'ink', 2.5, true);
  },
  /** An assembly hall with a dome (सभा: where laws are made). */
  assembly: p => {
    p.line(arc([0, -0.35], 0.5, 180, 360, 14), 'ink', 3);
    p.line([[0, -0.85], [0, -1]], 'ink', 2);
    p.line(rectPts(-1, -0.35, 1, 0.95), 'ink', 3, true);
    [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, -0.2], [x, 0.8]], 'ink', 2.5));
  },
  /** An office building with a flag (where laws are carried out). */
  office: p => {
    p.line(rectPts(-0.8, -0.55, 0.8, 0.95), 'ink', 3, true);
    [-0.4, 0.4].forEach(x => [-0.25, 0.25].forEach(y => p.line(rectPts(x - 0.17, y - 0.12, x + 0.17, y + 0.12), 'ink', 2, true)));
    p.line(rectPts(-0.15, 0.55, 0.15, 0.95), 'ink', 2, true);
    p.line([[0, -0.55], [0, -1.05]], 'ink', 2.5);
    p.line([[0, -1.05], [0.45, -0.92], [0, -0.78]], 'accent', 2.5, true, 'accent');
  },
  /** A ballot box with a paper going in (मतदान). */
  ballot: p => {
    p.line(rectPts(-0.8, -0.2, 0.8, 0.95), 'ink', 3, true);
    p.line([[-0.3, -0.2], [0.3, -0.2]], 'ink', 4);
    p.line(rectPts(-0.22, -0.95, 0.22, -0.25), 'primary', 2.5, true);
    p.line([[-0.1, -0.7], [0, -0.55], [0.15, -0.85]], 'primary', 2);
  },
  /** A traffic light: three lamps, the top one lit. */
  signal: p => {
    p.line(rectPts(-0.35, -1, 0.35, 0.3), 'ink', 3, true);
    p.ring([0, -0.72], 0.18, 'accent', 2.5, true);
    p.ring([0, -0.35], 0.18, 'ink', 2.5);
    p.ring([0, 0.02], 0.18, 'ink', 2.5);
    p.line([[0, 0.3], [0, 1]], 'ink', 3);
  },
  /** A small car, side view. */
  car: p => {
    p.line([[-1, 0.4], [-1, 0], [-0.55, -0.05], [-0.3, -0.45], [0.35, -0.45], [0.6, -0.05], [1, 0], [1, 0.4]], 'ink', 3, true);
    p.line([[-0.25, -0.05], [-0.1, -0.35], [0.3, -0.35], [0.45, -0.05]], 'ink', 2, true);
    p.ring([-0.55, 0.45], 0.22, 'ink', 3, true);
    p.ring([0.55, 0.45], 0.22, 'ink', 3, true);
  },
  /** A mobile phone with a rupee sign (digital money). */
  phone: p => {
    p.line(rectPts(-0.5, -1, 0.5, 1), 'ink', 3, true);
    p.line(rectPts(-0.38, -0.8, 0.38, 0.65), 'grid', 2, true);
    p.ring([0, 0.83], 0.08, 'ink', 2);
    p.text([0, -0.08], '₹', 20, 'primary');
  },
  /** Jail bars. */
  jail: p => {
    p.line(rectPts(-0.9, -0.9, 0.9, 0.9), 'ink', 3, true);
    [-0.5, -0.1, 0.3, 0.7].forEach(x => p.line([[x - 0.1, -0.9], [x - 0.1, 0.9]], 'ink', 3));
    p.line([[-0.9, -0.2], [0.9, -0.2]], 'ink', 2.5);
  },
  /** A bulb. */
  bulb: p => {
    p.line([...arc([0, -0.25], 0.6, 135, 405, 18), [0.25, 0.45], [-0.25, 0.45]], 'ink', 3, true);
    p.line(rectPts(-0.25, 0.45, 0.25, 0.8), 'ink', 2.5, true);
    p.line([[-0.2, -0.2], [0, 0.05], [0.2, -0.2]], 'ink', 2);
  },
  /** An electric pole with a wire. */
  pole: p => {
    p.line([[0, -1], [0, 1]], 'ink', 3.5);
    p.line([[-0.5, -0.8], [0.5, -0.8]], 'ink', 3);
    p.line([[-1, -0.6], [-0.5, -0.8]], 'ink', 2);
    p.line([[0.5, -0.8], [1, -0.55]], 'ink', 2);
  },
  /** Tall city buildings. */
  city: p => {
    p.line(rectPts(-1, -0.4, -0.45, 1), 'ink', 2.5, true);
    p.line(rectPts(-0.4, -1, 0.2, 1), 'ink', 2.5, true);
    p.line(rectPts(0.25, -0.65, 0.95, 1), 'ink', 2.5, true);
    [-0.75, 0, 0.45, 0.75].forEach(x => [-0.2, 0.2, 0.6].forEach(y => p.line([[x - 0.06, y], [x + 0.06, y]], 'ink', 2)));
    [-0.75, -0.45].forEach(y => p.line([[-0.16, y], [-0.04, y]], 'ink', 2));
  },
  /** A dustbin with a lid. */
  bin: p => {
    p.line([[-0.6, -0.5], [-0.45, 1], [0.45, 1], [0.6, -0.5]], 'ink', 3, true);
    p.line([[-0.75, -0.65], [0.75, -0.65]], 'ink', 3);
    p.line([[-0.15, -0.65], [-0.15, -0.85], [0.15, -0.85], [0.15, -0.65]], 'ink', 2.5);
    [-0.2, 0.2].forEach(x => p.line([[x, -0.25], [x * 0.9, 0.75]], 'ink', 2));
  },
  /** A water pipe with a crack and drops falling (a leak). */
  pipe: p => {
    p.line([[-1, -0.55], [1, -0.55]], 'ink', 3);
    p.line([[-1, -0.15], [1, -0.15]], 'ink', 3);
    p.line([[-0.05, -0.15], [0.05, -0.05], [-0.02, 0.02]], 'accent', 2.5);
    [
      [0, 0.3],
      [0.12, 0.65],
      [-0.1, 0.9],
    ].forEach(([x, y]) => p.ring([x!, y!], 0.08, 'primary', 2, true));
  },
  /** A rolled map (old land records). */
  map: p => {
    p.line([[-1, -0.7], [-0.35, -0.9], [0.35, -0.7], [1, -0.9], [1, 0.75], [0.35, 0.95], [-0.35, 0.75], [-1, 0.95]], 'ink', 2.5, true);
    p.line([[-0.35, -0.9], [-0.35, 0.75]], 'grid', 2);
    p.line([[0.35, -0.7], [0.35, 0.95]], 'grid', 2);
    p.line([[-0.8, 0.3], [-0.4, -0.1], [0.1, 0.2], [0.7, -0.3]], 'primary', 2, false);
  },
  /** A road seen from above, with a dashed middle. */
  road: p => {
    p.line([[-1, -0.4], [1, -0.4]], 'ink', 3);
    p.line([[-1, 0.4], [1, 0.4]], 'ink', 3);
    [-0.8, -0.3, 0.2, 0.7].forEach(x => p.line([[x, 0], [x + 0.25, 0]], 'ink', 2));
  },
  /** A hospital: a building with a plus sign. */
  hospital: p => {
    p.line(rectPts(-0.9, -0.6, 0.9, 0.95), 'ink', 3, true);
    p.line([[0, -0.4], [0, 0.2]], 'accent', 4);
    p.line([[-0.3, -0.1], [0.3, -0.1]], 'accent', 4);
    p.line(rectPts(-0.2, 0.5, 0.2, 0.95), 'ink', 2, true);
  },
  /** A post box (डाक). */
  postbox: p => {
    p.line([...arc([0, -0.4], 0.55, 180, 360, 10), [0.55, 0.9], [-0.55, 0.9]], 'ink', 3, true);
    p.line([[-0.3, -0.25], [0.3, -0.25]], 'ink', 3);
  },
  /** A train engine, side view. */
  train: p => {
    p.line([[-1, 0.5], [-1, -0.5], [0.4, -0.5], [1, 0], [1, 0.5]], 'ink', 3, true);
    p.line(rectPts(-0.8, -0.35, -0.4, -0.05), 'ink', 2, true);
    p.line(rectPts(-0.2, -0.35, 0.2, -0.05), 'ink', 2, true);
    [-0.6, 0, 0.6].forEach(x => p.ring([x, 0.62], 0.16, 'ink', 2.5));
  },
  /** A fire with a water drop on it (fire service). */
  fire: p => {
    p.line([[0, -1], [0.45, -0.3], [0.55, 0.3], [0.3, 0.8], [-0.3, 0.8], [-0.55, 0.3], [-0.4, -0.3], [-0.2, 0], [0, -1]], 'accent', 3, true);
    p.line([[0, -0.1], [0.2, 0.3], [0, 0.65], [-0.2, 0.3]], 'accent', 2, true);
  },
  /** A water tanker truck. */
  tanker: p => {
    p.line(arc([-0.25, -0.05], 0.6, 0, 360, 18, 0.35), 'ink', 3, true);
    p.line([[0.45, 0.35], [0.45, -0.4], [0.85, -0.4], [1, 0], [1, 0.35]], 'ink', 3, true);
    p.line([[-0.9, 0.35], [1, 0.35]], 'ink', 3);
    [-0.6, 0.1, 0.7].forEach(x => p.ring([x, 0.5], 0.16, 'ink', 2.5, true));
  },
  /** A certificate: a paper with lines and a seal. */
  certificate: p => {
    p.line(rectPts(-0.8, -0.95, 0.8, 0.95), 'ink', 3, true);
    [-0.55, -0.25, 0.05].forEach(y => p.line([[-0.55, y], [0.55, y]], 'grid', 2));
    p.ring([0.35, 0.5], 0.22, 'accent', 2.5);
  },
  /** A raised hand (a vote by show of hands). */
  hand: p => {
    p.line([[-0.35, 1], [-0.35, -0.1], [-0.55, -0.6], [-0.4, -0.65], [-0.2, -0.2], [-0.25, -0.95], [-0.05, -0.95], [0, -0.3], [0.05, -1], [0.25, -1], [0.25, -0.3], [0.35, -0.9], [0.55, -0.85], [0.45, -0.1], [0.35, 1]], 'ink', 2.5, true);
  },
} satisfies Record<string, Glyph>;

export const G: typeof GLYPHS = GLYPHS;

/** A labelled glyph: the glyph at `c` with a caption under it. */
export function iconLabel(d: Draw, g: Glyph, c: Pt, size: number, text: Bi | string, o: { at?: number; width?: number; textSize?: number; role?: Role } = {}): void {
  const at = o.at ?? d.t;
  glyph(d, g, { at: c, size, start: at });
  const ts = fitSize(text, o.width ?? size * 3, o.textSize ?? 14);
  d.text([c[0], c[1] + size + 6 + ts * 0.8], text, { size: ts, at: at + 0.2, role: o.role });
}
