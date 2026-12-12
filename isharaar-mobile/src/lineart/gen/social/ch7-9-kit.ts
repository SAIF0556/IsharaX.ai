/**
 * Drawing helpers for Class 6 Social Science chapters 7, 8 and 9 (cultural roots, unity in diversity,
 * family and community): labelled boxes, arrows, hubs, speech bubbles, and a few glyphs the shared kit
 * does not have (monkey, banyan, yajna fire, scroll, chariot, cave, train, sack, cloth, crown).
 * Used only by `lessons/social/ch7..ch9.ts` and `chapterGames/class6/social/ch7..ch9.ts`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const cap = (en: string, hi: string): Bi => ({ en, hi });

const COMBINING = /[ऀ-ःऺ-ॏ॑-ॗॢॣ‌‍]/g;

/** A rough width of a line of text in scene units (Devanagari counted without its vowel signs). */
export function textWidth(s: string, size: number): number {
  const deva = /[ऀ-ॿ]/.test(s);
  const n = deva ? s.replace(COMBINING, '').length : s.length;
  return n * size * (deva ? 0.62 : 0.56);
}

/** Width of the wider of the two languages. */
export const biWidth = (t: Bi, size: number): number => Math.max(textWidth(t.en, size), textWidth(t.hi, size));

export interface LabelOpts {
  size?: number;
  at?: number;
  role?: Role;
  hideAt?: number;
  anchor?: 'start' | 'middle' | 'end';
}

/** Text centred (vertically too) on `c`. */
export function label(d: Draw, c: Pt, t: Bi, o: LabelOpts = {}): Draw {
  const size = o.size ?? 14;
  return d.text([c[0], c[1] + size * 0.35], t, { size, role: o.role ?? 'ink', at: o.at, hideAt: o.hideAt, anchor: o.anchor });
}

export interface BoxOpts extends LabelOpts {
  /** Fixed box width (default: fits the wider language plus padding). */
  w?: number;
  h?: number;
  dash?: boolean;
  fill?: Role;
  stroke?: number;
  boxRole?: Role;
}

export interface Box {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  c: Pt;
}

/** A labelled box centred on `c`; returns its edges for arrows. */
export function boxLabel(d: Draw, c: Pt, t: Bi, o: BoxOpts = {}): Box {
  const size = o.size ?? 14;
  const w = o.w ?? biWidth(t, size) + 14;
  const h = o.h ?? size + 12;
  const b: Box = { x0: c[0] - w / 2, x1: c[0] + w / 2, y0: c[1] - h / 2, y1: c[1] + h / 2, c };
  d.rect([b.x0, b.y0], [b.x1, b.y1], {
    role: o.boxRole ?? o.role ?? 'ink',
    stroke: o.stroke ?? 2,
    dash: o.dash,
    fill: o.fill,
    fillOpacity: o.fill ? 0.18 : undefined,
    at: o.at,
    dur: 0.3,
    hideAt: o.hideAt,
  });
  label(d, c, t, { size, at: (o.at ?? d.t) + 0.15, role: o.role, hideAt: o.hideAt });
  return b;
}

/** A straight arrow from a to b with a head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): Draw {
  const role = o.role ?? 'ink';
  const at = o.at ?? d.t;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  const hx = b[0] - ux * 8;
  const hy = b[1] - uy * 8;
  d.line(a, b, { role, stroke: o.stroke ?? 2.5, dash: o.dash, at, dur: o.dur ?? 0.4, hideAt: o.hideAt, move: o.move });
  d.path(
    [
      [hx - uy * 5, hy + ux * 5],
      b,
      [hx + uy * 5, hy - ux * 5],
    ],
    { role, stroke: o.stroke ?? 2.5, at: at + (o.dur ?? 0.4), dur: 0.15, hideAt: o.hideAt, move: o.move },
  );
  return d;
}

/** Point on the edge of box `b` in the direction of `toward`. */
export function edge(b: Box, toward: Pt): Pt {
  const [cx, cy] = b.c;
  const dx = toward[0] - cx;
  const dy = toward[1] - cy;
  const hw = (b.x1 - b.x0) / 2 + 3;
  const hh = (b.y1 - b.y0) / 2 + 3;
  const k = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  return [cx + dx * k, cy + dy * k];
}

/** An arrow from box a to box b, edge to edge. */
export function link(d: Draw, a: Box, b: Box, o: Opts = {}): Draw {
  return arrow(d, edge(a, b.c), edge(b, a.c), o);
}

/** A centre box with boxes around it, joined by arrows from the centre (one idea, many forms). */
export function hub(
  d: Draw,
  centre: Pt,
  title: Bi,
  around: ReadonlyArray<{ p: Pt; t: Bi }>,
  o: { at?: number; every?: number; size?: number; outward?: boolean } = {},
): Box[] {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.45;
  const mid = boxLabel(d, centre, title, { at, size: (o.size ?? 14) + 1, role: 'primary', stroke: 3 });
  return around.map((s, i) => {
    const t = at + 0.6 + i * every;
    const b = boxLabel(d, s.p, s.t, { at: t + 0.3, size: o.size ?? 14 });
    if (o.outward === false) {
      link(d, b, mid, { at: t, role: 'accent' });
    } else {
      link(d, mid, b, { at: t, role: 'accent' });
    }
    return b;
  });
}

/** A speech bubble with its tail pointing at `tail`. */
export function bubble(d: Draw, c: Pt, t: Bi, tail: Pt, o: BoxOpts = {}): Box {
  const b = boxLabel(d, c, t, { ...o, boxRole: o.boxRole ?? 'primary' });
  const at = o.at ?? d.t;
  const bx = Math.max(b.x0 + 8, Math.min(b.x1 - 8, tail[0]));
  const by = tail[1] > b.y1 ? b.y1 : b.y0;
  d.path([[bx - 5, by], tail, [bx + 5, by]], { role: o.boxRole ?? 'primary', stroke: 2, at, dur: 0.2, hideAt: o.hideAt });
  return b;
}

/** A big cross over a region (a "no" or "not this"), drawn as two lines. */
export function crossOut(d: Draw, c: Pt, r: number, o: Opts = {}): Draw {
  const at = o.at ?? d.t;
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 4, at, dur: 0.25 });
  return d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 4, at: at + 0.2, dur: 0.25 });
}

/** A tick mark (a "yes"). */
export function tick(d: Draw, c: Pt, r: number, o: Opts = {}): Draw {
  return d.path([[c[0] - r, c[1]], [c[0] - r * 0.3, c[1] + r * 0.7], [c[0] + r, c[1] - r * 0.8]], { role: 'primary', stroke: 4, at: o.at, dur: 0.35 });
}

/** A quick check whose answer is the option equal to `right` (found, never hard-coded). */
export function pick(question: Bi, options: readonly Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en && o.hi === right.hi);
  if (answer < 0) {
    throw new Error(`The right answer ${right.en} is not among the options`);
  }
  return { question, options: [...options], answer, why };
}

/** Count of years between two times given as signed years (BCE negative). Has no year 0. */
export const yearsBetween = (a: number, b: number): number => Math.abs(b - a) - (a < 0 && b > 0 ? 1 : 0);

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down).

export const monkey: Glyph = p => {
  p.ring([0.45, -0.45], 0.27);
  p.line(arc([0, 0.05], 0.48, 0, 360, 18, 0.3), 'ink', 3, true);
  p.line([[-0.25, 0.3], [-0.35, 0.95]], 'ink', 3);
  p.line([[0.25, 0.3], [0.35, 0.95]], 'ink', 3);
  p.line([[0.3, -0.1], [0.7, 0.35]], 'ink', 3);
  p.line([[-0.48, 0.05], ...arc([-0.75, -0.35], 0.3, 90, 360, 10)], 'primary', 3);
};

/** A banyan tree standing on y = 1: wide crown, trunk and hanging roots. */
export const banyan: Glyph = p => {
  p.line([[-0.15, 1], [-0.12, -0.1], [0.12, -0.1], [0.15, 1]], 'ink', 3);
  p.line([...arc([-0.5, -0.35], 0.45, 150, 280, 8), ...arc([0.05, -0.55], 0.5, 210, 330, 8), ...arc([0.55, -0.35], 0.45, 260, 390, 8)], 'primary', 3, true, 'primary');
  [-0.75, -0.5, 0.5, 0.75].forEach(x => p.line([[x, -0.1], [x, 0.95]], 'primary', 2));
};

/** A yajna fire: a square fire pit with flames. */
export const fire: Glyph = p => {
  p.line([[-0.9, 0.35], [0.9, 0.35], [0.7, 0.95], [-0.7, 0.95]], 'ink', 3, true);
  p.line([[-0.5, 0.35], [-0.35, -0.3], [-0.15, 0.05], [0, -0.85], [0.15, 0.05], [0.35, -0.3], [0.5, 0.35]], 'accent', 3, true, 'accent');
};

/** A palm-leaf or scroll text. */
export const scroll: Glyph = p => {
  p.line([[-0.8, -0.55], [0.8, -0.55], [0.8, 0.55], [-0.8, 0.55]], 'ink', 3, true);
  p.ring([-0.85, 0], 0.15);
  p.ring([0.85, 0], 0.15);
  [-0.25, 0.05, 0.35].forEach(y => p.line([[-0.55, y], [0.55, y]], 'grid', 2));
};

/** A chariot seen from the side. */
export const chariot: Glyph = p => {
  p.line([[-0.7, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.7, 0.4]], 'ink', 3, true);
  p.ring([-0.2, 0.55], 0.4, 'ink', 3);
  p.line([[-0.2, 0.15], [-0.2, 0.95]], 'ink', 2);
  p.line([[-0.6, 0.55], [0.2, 0.55]], 'ink', 2);
  p.line([[0.4, 0.2], [1, 0.05]], 'ink', 3);
};

/** A cave cut into a hill, standing on y = 1. */
export const cave: Glyph = p => {
  p.line([[-1, 1], [-0.6, -0.4], [-0.1, -0.8], [0.5, -0.6], [1, 1]], 'ink', 3);
  p.line([[-0.35, 1], ...arc([0, 0.45], 0.35, 180, 360, 10), [0.35, 1]], 'ink', 3);
  p.line([[-0.9, 1], [0.95, 1]], 'ink', 2);
};

/** A sack of grain. */
export const sack: Glyph = p => {
  p.line([[-0.35, -0.75], [-0.6, -0.2], [-0.7, 0.9], [0.7, 0.9], [0.6, -0.2], [0.35, -0.75]], 'ink', 3, true);
  p.line([[-0.4, -0.55], [0.4, -0.55]], 'ink', 3);
  ([[-0.2, 0.3], [0.15, 0.1], [0.25, 0.5], [-0.25, 0.65], [0.05, 0.55]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** A long unstitched cloth (a saree or dhoti) with a woven border. */
export const cloth: Glyph = p => {
  p.line([[-1, -0.45], [1, -0.45], [1, 0.45], [-1, 0.45]], 'ink', 3, true);
  p.line(Array.from({ length: 11 }, (_, i) => [-1 + i * 0.2, i % 2 ? -0.25 : -0.35] as Pt), 'accent', 2);
  p.line(Array.from({ length: 11 }, (_, i) => [-1 + i * 0.2, i % 2 ? 0.25 : 0.35] as Pt), 'accent', 2);
  p.line([[0.55, -0.45], [0.55, 0.45]], 'primary', 2);
  p.line([[0.75, -0.45], [0.75, 0.45]], 'primary', 2);
};

/** A crown (a king or ruler). */
export const crown: Glyph = p => {
  p.line([[-0.8, 0.5], [-0.8, -0.4], [-0.4, 0.05], [0, -0.6], [0.4, 0.05], [0.8, -0.4], [0.8, 0.5]], 'accent', 3, true);
};

/** A carved stone slab. */
export const slab: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, -0.7], ...arc([0, -0.7], 0.8, 180, 360, 10, 0.3), [0.8, 1]], 'ink', 3, true);
};

/** A bonfire (Lohri). */
export const bonfire: Glyph = p => {
  p.line([[-0.8, 0.9], [0.8, 0.5]], 'ink', 3);
  p.line([[-0.8, 0.5], [0.8, 0.9]], 'ink', 3);
  p.line([[-0.5, 0.6], [-0.3, -0.2], [-0.05, 0.2], [0.05, -0.8], [0.25, 0.15], [0.4, -0.25], [0.55, 0.6]], 'accent', 3, true, 'accent');
};

/** A clay pot boiling over (Pongal). */
export const pongalPot: Glyph = p => {
  p.line([[-0.35, -0.35], ...arc([0, 0.3], 0.7, -60, 240, 16), [0.35, -0.35]], 'ink', 3);
  p.line([[-0.45, -0.4], [0.45, -0.4]], 'ink', 3);
  p.line([...arc([-0.25, -0.55], 0.2, 180, 360, 6), ...arc([0.15, -0.6], 0.25, 180, 360, 6)], 'primary', 2.5);
};

/** A boat-like seed pod cut open: empty inside. */
export const seedOpen: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 360, 20, 0.55), 'ink', 3, true);
  p.line([[-0.9, 0], [0.9, 0]], 'ink', 2);
};

/** A train engine and coaches running along y = 1, drawn with the Draw (it is wide). */
export function train(d: Draw, x: number, y: number, coaches: number, o: Opts = {}): Draw {
  const at = o.at ?? d.t;
  const k = { at, dur: 0.4, move: o.move, stroke: 2.5 } as Opts;
  d.poly([[x, y - 8], [x, y - 34], [x + 22, y - 34], [x + 22, y - 46], [x + 34, y - 46], [x + 34, y - 26], [x + 46, y - 26], [x + 52, y - 8]], { ...k, role: 'ink' });
  d.circle([x + 12, y - 4], 5, { ...k, role: 'ink' });
  d.circle([x + 38, y - 4], 5, { ...k, role: 'ink' });
  for (let i = 0; i < coaches; i++) {
    const cx = x - 8 - (i + 1) * 50;
    d.rect([cx, y - 34], [cx + 46, y - 8], { ...k, role: 'primary' });
    d.rect([cx + 6, y - 28], [cx + 18, y - 18], { ...k, role: 'primary', stroke: 1.5 });
    d.rect([cx + 28, y - 28], [cx + 40, y - 18], { ...k, role: 'primary', stroke: 1.5 });
    d.circle([cx + 10, y - 4], 5, { ...k, role: 'ink' });
    d.circle([cx + 36, y - 4], 5, { ...k, role: 'ink' });
  }
  return d;
}
