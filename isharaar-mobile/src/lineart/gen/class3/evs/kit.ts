/**
 * Drawing helpers for Class 3 EVS (Our Wondrous World / हमारा अद्भुत संसार) picture lessons and chapter games.
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no shared kit file is changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, person, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A label (size 14 unless given) centred on `p`; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

/** A named person standing on the ground line at `x`, with the name under the feet. */
export function named(d: Draw, x: number, name: Bi, o: { look?: PersonLook; height?: number; at?: number; facing?: 'left' | 'right'; pose?: Parameters<typeof person>[1]['pose']; stick?: boolean; y?: number; labelY?: number } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  person(d, { at: [x, y], look: o.look ?? 'boy', height: o.height ?? 90, start: at, facing: o.facing, pose: o.pose });
  if (o.stick) {
    const h = o.height ?? 90;
    const sx = x + (o.facing === 'left' ? -1 : 1) * h * 0.22;
    d.line([sx, y], [sx, y - h * 0.48], { stroke: 2.5, at: at + 0.2 });
    d.path([[sx, y - h * 0.48], [sx - 3, y - h * 0.53], [sx - 8, y - h * 0.5]], { stroke: 2.5, at: at + 0.2 });
  }
  d.text([x, o.labelY ?? y + 20], name, { size: 13, at: at + 0.3 });
}

/** A peacock (मोर) with its tail open in a fan. */
export const peacock: Glyph = p => {
  for (let i = 0; i < 7; i++) {
    const a = ((200 + i * 23) * Math.PI) / 180;
    const tip: Pt = [-0.15 + 0.8 * Math.cos(a), 0.35 + 0.8 * Math.sin(a)];
    p.line([[-0.15, 0.35], tip], 'primary', 2);
    p.ring(tip, 0.08, 'accent', 2, true);
  }
  p.line(arc([0.15, 0.45], 0.35, 0, 360, 14, 0.2), 'ink', 3, true, 'primary');
  p.line([[0.42, 0.38], [0.5, 0.1], [0.56, -0.1]], 'ink', 3);
  p.ring([0.6, -0.18], 0.09, 'ink', 2.5);
  p.line([[0.6, -0.27], [0.56, -0.4]], 'ink', 1.5);
  p.line([[0.62, -0.27], [0.68, -0.4]], 'ink', 1.5);
  p.line([[0.68, -0.2], [0.8, -0.15], [0.68, -0.12]], 'accent', 2);
  p.line([[0.08, 0.62], [0.04, 1]], 'ink', 2);
  p.line([[0.24, 0.62], [0.26, 1]], 'ink', 2);
};

/** A rangoli: petals round a centre, with dots outside. */
export const rangoli: Glyph = p => {
  p.ring([0, 0], 0.2, 'accent', 2.5, true);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const l: Pt = [0.45 * c - 0.17 * s, 0.45 * s + 0.17 * c];
    const r: Pt = [0.45 * c + 0.17 * s, 0.45 * s - 0.17 * c];
    p.line([[0.24 * c, 0.24 * s], l, [0.75 * c, 0.75 * s], r], 'primary', 2.5, true, 'primary');
    p.ring([0.92 * c, 0.92 * s], 0.06, 'accent', 2, true);
  }
};

/** An ice-cream cone. */
export const iceCream: Glyph = p => {
  p.line([[-0.42, -0.1], [0, 1], [0.42, -0.1]], 'accent', 3, true);
  p.line([[-0.25, 0.3], [0.2, 0.05]], 'accent', 1.5);
  p.line([[-0.1, 0.65], [0.3, 0.3]], 'accent', 1.5);
  p.line([...arc([0, -0.12], 0.48, 180, 360, 12), [-0.48, -0.12]], 'ink', 3, true, 'primary');
};

/** A paper boat. */
export const paperBoat: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2], [0.65, 0.65], [-0.65, 0.65]], 'ink', 3, true);
  p.line([[-0.45, 0.2], [0, -0.6], [0.45, 0.2]], 'ink', 3, true);
};

/** Pakodas in a bowl. */
export const pakodas: Glyph = p => {
  p.line([[-1, 0], ...arc([0, 0], 1, 0, 180, 12, 0.8).reverse(), [1, 0]], 'ink', 3, true);
  ([[-0.5, -0.15], [0, -0.3], [0.5, -0.15], [-0.25, -0.05], [0.25, -0.05]] as Pt[]).forEach(c => p.line(arc(c, 0.24, 0, 360, 10, 0.17), 'accent', 2.5, true, 'accent'));
};

/** A cup of tea with steam. */
export const teaCup: Glyph = p => {
  p.line([[-0.6, -0.2], [0.5, -0.2], [0.4, 0.7], [-0.5, 0.7]], 'ink', 3, true);
  p.line(arc([0.55, 0.15], 0.22, 270, 450, 8), 'ink', 2.5);
  [-0.25, 0.15].forEach(x => p.line([[x, -0.4], [x + 0.1, -0.6], [x, -0.8], [x + 0.1, -1]], 'grid', 2));
};

/** A shelter (छप्पर): two posts and a sloping roof, standing on y = 1. */
export const shelter: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, -0.15]], 'ink', 3.5);
  p.line([[0.8, 1], [0.8, -0.15]], 'ink', 3.5);
  p.line([[-1.05, -0.1], [0, -0.75], [1.05, -0.1]], 'ink', 3.5, true, 'accent');
  [-0.5, -0.2, 0.2, 0.5].forEach(x => p.line([[x, -0.12 - (1 - Math.abs(x)) * 0.05], [x * 0.6, -0.45]], 'accent', 1.5));
};

/** A board game square (snakes and ladders): a grid with a ladder and a snake. */
export const snakesLadders: Glyph = p => {
  p.line([[-1, -1], [1, -1], [1, 1], [-1, 1]], 'ink', 2.5, true);
  [-0.5, 0, 0.5].forEach(v => {
    p.line([[v, -1], [v, 1]], 'grid', 1);
    p.line([[-1, v], [1, v]], 'grid', 1);
  });
  p.line([[-0.7, 0.8], [-0.3, -0.3]], 'ink', 2);
  p.line([[-0.5, 0.88], [-0.1, -0.22]], 'ink', 2);
  [0, 1, 2, 3].forEach(i => p.line([[-0.65 + i * 0.1, 0.65 - i * 0.28], [-0.45 + i * 0.1, 0.72 - i * 0.28]], 'ink', 1.5));
  p.line([[0.7, -0.75], [0.4, -0.4], [0.7, -0.05], [0.4, 0.3], [0.6, 0.7]], 'primary', 3);
  p.ring([0.7, -0.75], 0.1, 'primary', 2, true);
};

/** A comb. */
export const comb: Glyph = p => {
  p.line([[-1, -0.3], [1, -0.3], [1, 0], [-1, 0]], 'ink', 2.5, true);
  for (let i = 0; i < 11; i++) {
    p.line([[-0.9 + i * 0.18, 0], [-0.9 + i * 0.18, 0.5]], 'ink', 1.5);
  }
};

/** A sick person's bed: a bed with a pillow (person drawn separately). */
export const sickBed: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2]], 'ink', 3.5);
  p.line([[-1, -0.3], [-1, 0.9]], 'ink', 3);
  p.line([[1, 0.05], [1, 0.9]], 'ink', 3);
  p.line(arc([-0.72, 0.08], 0.22, 0, 360, 10, 0.1), 'ink', 2.5, true);
};

/** A needle with thread (mending). */
export const needle: Glyph = p => {
  p.line([[-0.9, 0.9], [0.8, -0.8]], 'ink', 2.5);
  p.ring([0.7, -0.7], 0.08, 'ink', 1.5);
  p.line([[0.7, -0.7], [0.2, -0.9], [-0.2, -0.6], [-0.5, -0.8]], 'accent', 2);
};

/** A watering can. */
export const wateringCan: Glyph = p => {
  p.line([[-0.6, -0.3], [0.3, -0.3], [0.3, 0.8], [-0.6, 0.8]], 'ink', 3, true);
  p.line([[0.3, 0.3], [0.95, -0.5]], 'ink', 3);
  p.line([[0.85, -0.65], [1, -0.4]], 'ink', 3);
  p.line(arc([-0.15, -0.3], 0.35, 180, 360, 8), 'ink', 2.5);
};

/** A broom (झाड़ू). */
export const broom: Glyph = p => {
  p.line([[0.8, -1], [-0.1, 0.25]], 'ink', 3);
  p.line([[-0.1, 0.25], [-0.55, 1], [0.25, 0.75], [-0.1, 0.25]], 'accent', 2.5, true);
  [-0.35, -0.2, -0.05, 0.1].forEach(x => p.line([[-0.1, 0.3], [x, 0.9]], 'accent', 1.5));
};

/** A shopping bag. */
export const shopBag: Glyph = p => {
  p.line([[-0.7, -0.2], [0.7, -0.2], [0.8, 1], [-0.8, 1]], 'ink', 3, true);
  p.line(arc([0, -0.2], 0.35, 180, 360, 8), 'ink', 2.5);
  p.line([...arc([-0.2, -0.3], 0.18, 0, 360, 8)], 'primary', 2, true, 'primary');
};

/** A knife-free vegetable: a round brinjal-like shape with a stalk. */
export const vegetable: Glyph = p => {
  p.line(arc([0, 0.2], 0.75, 0, 360, 16, 0.5), 'primary', 3, true, 'primary');
  p.line([[-0.75, 0.05], [-0.95, -0.2], [-0.7, -0.15]], 'primary', 2.5);
};

/** A family photo frame. */
export function frame(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.rect(a, b, { stroke: 3, ...o });
  d.rect([a[0] + 6, a[1] + 6], [b[0] - 6, b[1] - 6], { stroke: 1.5, role: 'grid', ...o });
}

/** Draws a glyph with a label under it. */
export function labelled(d: Draw, g: Glyph, at: Pt, size: number, text: Bi, o: { start?: number; textSize?: number; gap?: number; standing?: boolean } = {}): void {
  const start = o.start ?? d.t;
  glyph(d, g, { at, size, start, standing: o.standing });
  d.text([at[0], at[1] + (o.standing ? 0 : size) + (o.gap ?? 16)], text, { size: o.textSize ?? 13, at: start + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 2 (the mela): rides, toys, helpers' vehicles.

/** A giant wheel standing on `foot` with radius `r`; it turns once when `turnAt` is given. */
export function giantWheel(d: Draw, foot: Pt, r: number, o: { at?: number; turnAt?: number } = {}): void {
  const at = o.at ?? d.t;
  const c: Pt = [foot[0], foot[1] - r - 14];
  const move = o.turnAt !== undefined ? { at: o.turnAt, dur: 3, rotate: { c, deg: 360 } } : undefined;
  d.line([c[0] - r * 0.7, foot[1]], c, { stroke: 3, at });
  d.line([c[0] + r * 0.7, foot[1]], c, { stroke: 3, at });
  d.circle(c, r, { stroke: 2.5, at, move });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const p: Pt = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    d.line(c, p, { stroke: 1.5, role: 'grid', at, move });
    d.rect([p[0] - 5, p[1] - 4], [p[0] + 5, p[1] + 6], { stroke: 2, role: 'accent', at: at + 0.2, move });
  }
}

/** A spinning top (लट्टू). */
export const spinningTop: Glyph = p => {
  p.line([[-0.7, -0.3], [0.7, -0.3], [0, 0.95]], 'accent', 3, true, 'accent');
  p.line(arc([0, -0.3], 0.7, 180, 360, 10, 0.3), 'accent', 3);
  p.line([[0, -0.6], [0, -1]], 'ink', 3);
};

/** A doll (गुड़िया): a head, a long frock and arms. */
export const doll: Glyph = p => {
  p.ring([0, -0.65], 0.25, 'ink', 2.5);
  p.line([[0, -0.4], [-0.55, 0.9], [0.55, 0.9]], 'ink', 2.5, true, 'accent');
  p.line([[-0.15, -0.25], [-0.5, 0.1]], 'ink', 2.5);
  p.line([[0.15, -0.25], [0.5, 0.1]], 'ink', 2.5);
};

/** A string puppet (कठपुतली): a cross bar, strings and a little figure. */
export const puppet: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1]], 'ink', 3);
  p.line([[0, -1], [0, -0.5]], 'grid', 1.5);
  p.line([[-0.6, -1], [-0.45, 0.05]], 'grid', 1.5);
  p.line([[0.6, -1], [0.45, 0.05]], 'grid', 1.5);
  p.ring([0, -0.38], 0.13, 'ink', 2.5);
  p.line([[0, -0.25], [0, 0.35]], 'ink', 3);
  p.line([[-0.45, 0.05], [0, -0.12], [0.45, 0.05]], 'ink', 2.5);
  p.line([[-0.25, 0.95], [0, 0.35], [0.25, 0.95]], 'ink', 2.5);
  p.line([[-0.2, 0.35], [0.2, 0.35], [0.28, 0.6], [-0.28, 0.6]], 'accent', 2, true, 'accent');
};

/** A bus ticket. */
export const ticket: Glyph = p => {
  p.line([[-1, -0.55], [1, -0.55], [1, -0.15], ...arc([1, 0], 0.15, 270, 90, 6).slice(1), [1, 0.55], [-1, 0.55], [-1, 0.15], ...arc([-1, 0], 0.15, 90, -90, 6).slice(1)], 'ink', 2.5, true);
  [-0.25, 0.05, 0.35].forEach(y => p.line([[-0.6, y], [0.6, y]], 'grid', 1.5));
};

/** A wheelchair (पहिया कुर्सी). */
export const wheelchair: Glyph = p => {
  p.ring([-0.1, 0.45], 0.5, 'ink', 3);
  p.ring([0.65, 0.85], 0.13, 'ink', 2.5);
  p.line([[-0.45, -0.9], [-0.45, 0.05], [0.45, 0.05], [0.65, 0.72]], 'ink', 3);
  p.line([[-0.45, -0.9], [-0.7, -0.9]], 'ink', 3);
  p.line([[0.45, 0.05], [0.45, -0.3]], 'ink', 2.5);
};

/** The kind of helper's vehicle drawn by `vehicle`. */
export type VehicleKind = 'ambulance' | 'fire' | 'police' | 'auto';

/** A side-view vehicle on the road at `foot` (its middle, wheels touching y), `w` long, with its sign. */
export function vehicle(d: Draw, kind: VehicleKind, foot: Pt, w: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const h = kind === 'auto' ? w * 0.6 : w * 0.45;
  const k: Opts = { stroke: 2.5, at, move: o.move, hideAt: o.hideAt };
  if (kind === 'auto') {
    d.path([[x - w / 2, y - 8], [x - w / 2, y - h * 0.8], [x - w * 0.1, y - h], [x + w * 0.35, y - h], [x + w / 2, y - h * 0.5], [x + w / 2, y - 8]], k);
    d.line([x - w / 2, y - 8], [x + w / 2, y - 8], k);
    d.circle([x - w * 0.3, y - 6], w * 0.1, k);
    d.circle([x + w * 0.35, y - 6], w * 0.1, k);
    return;
  }
  d.rect([x - w / 2, y - h], [x + w / 2, y - 8], { ...k, role: kind === 'fire' ? 'accent' : 'ink' });
  d.rect([x + w * 0.22, y - h + 4], [x + w / 2 - 4, y - h * 0.5], { ...k, stroke: 1.5 });
  d.circle([x - w * 0.3, y - 6], w * 0.09, k);
  d.circle([x + w * 0.3, y - 6], w * 0.09, k);
  if (kind === 'ambulance') {
    const c: Pt = [x - w * 0.12, y - h * 0.55];
    d.line([c[0] - 7, c[1]], [c[0] + 7, c[1]], { ...k, stroke: 4, role: 'accent' });
    d.line([c[0], c[1] - 7], [c[0], c[1] + 7], { ...k, stroke: 4, role: 'accent' });
  } else if (kind === 'fire') {
    d.line([x - w * 0.45, y - h - 6], [x + w * 0.15, y - h - 6], k);
    for (let i = 0; i <= 5; i++) {
      d.line([x - w * 0.45 + (i * w * 0.6) / 5, y - h - 10], [x - w * 0.45 + (i * w * 0.6) / 5, y - h - 2], { ...k, stroke: 1.5 });
    }
  } else {
    d.rect([x - 6, y - h - 7], [x + 6, y - h], { ...k, role: 'accent', fill: 'accent', fillOpacity: 0.6 });
  }
}

/** A stall: a counter with an awning and a sign on top (text at least 12). */
export function stall(d: Draw, x: number, y: number, w: number, sign: Bi, o: Opts & { size?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x - w / 2, y - 44], [x + w / 2, y], { stroke: 2.5, at });
  d.path([[x - w / 2 - 6, y - 44], [x - w / 2, y - 60], [x + w / 2, y - 60], [x + w / 2 + 6, y - 44]], { stroke: 2.5, role: 'accent', at });
  for (let i = 1; i < 5; i++) {
    d.line([x - w / 2 + (i * w) / 5, y - 60], [x - w / 2 + (i * w) / 5 - 2, y - 44], { stroke: 1.5, role: 'accent', at });
  }
  d.line([x - w / 2, y - 22], [x + w / 2, y - 22], { stroke: 2, at });
  d.text([x, y - 66], sign, { size: o.size ?? 13, at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 3 (festivals): road signs, spring flowers, festival things.

/** The six road signs of the chapter 3 activity, drawn our own way. */
export type RoadSign = 'noParking' | 'noHorn' | 'noUturn' | 'speedBreaker' | 'menAtWork' | 'schoolAhead';

/** A road sign centred on `c`, radius `r`: a ring with a slash says "do not", a triangle says "take care". */
export function roadSign(d: Draw, kind: RoadSign, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const k: Opts = { at, stroke: 2.5, hideAt: o.hideAt };
  const [x, y] = c;
  const ring = kind === 'noParking' || kind === 'noHorn' || kind === 'noUturn';
  if (ring) {
    d.circle(c, r, { ...k, role: 'accent', stroke: 4 });
  } else {
    d.poly([[x, y - r], [x + r * 0.95, y + r * 0.7], [x - r * 0.95, y + r * 0.7]], { ...k, role: 'accent', stroke: 4 });
  }
  const s = r / 30;
  const sym: Opts = { ...k, at: at + 0.3 };
  if (kind === 'noParking') {
    d.text([x, y + 10 * s], 'P', { size: Math.max(14, 30 * s), at: at + 0.3, hideAt: o.hideAt });
  } else if (kind === 'noHorn') {
    d.poly([[x - 14 * s, y - 5 * s], [x - 4 * s, y - 5 * s], [x + 12 * s, y - 14 * s], [x + 12 * s, y + 14 * s], [x - 4 * s, y + 5 * s], [x - 14 * s, y + 5 * s]], sym);
  } else if (kind === 'noUturn') {
    d.path([[x - 10 * s, y + 16 * s], [x - 10 * s, y - 4 * s], ...arc([x, y - 4 * s], 10 * s, 180, 360, 8), [x + 10 * s, y + 10 * s]], sym);
    d.path([[x + 4 * s, y + 4 * s], [x + 10 * s, y + 12 * s], [x + 16 * s, y + 4 * s]], sym);
  } else if (kind === 'speedBreaker') {
    d.path([[x - 18 * s, y + 10 * s], [x - 8 * s, y + 10 * s], ...arc([x, y + 10 * s], 8 * s, 180, 360, 8), [x + 18 * s, y + 10 * s]], sym);
    d.line([x - 6 * s, y - 2 * s], [x - 6 * s, y - 10 * s], sym);
    d.line([x + 6 * s, y - 2 * s], [x + 6 * s, y - 10 * s], sym);
  } else if (kind === 'menAtWork') {
    d.circle([x - 2 * s, y - 10 * s], 3.5 * s, sym);
    d.path([[x - 2 * s, y - 6 * s], [x + 2 * s, y + 4 * s], [x - 4 * s, y + 14 * s]], sym);
    d.path([[x + 2 * s, y + 4 * s], [x + 6 * s, y + 14 * s]], sym);
    d.path([[x - 1 * s, y - 2 * s], [x + 10 * s, y + 2 * s], [x + 14 * s, y + 14 * s]], sym);
    d.line([x - 16 * s, y + 14 * s], [x - 8 * s, y + 10 * s], sym);
  } else {
    [-7, 7].forEach((dx, i) => {
      const h = i ? 1 : 0.8;
      d.circle([x + dx * s, y - 9 * s * h], 3.5 * s, sym);
      d.path([[x + dx * s, y - 5 * s * h], [x + dx * s, y + 6 * s]], sym);
      d.path([[x + dx * s - 4 * s, y + 15 * s], [x + dx * s, y + 6 * s], [x + dx * s + 4 * s, y + 15 * s]], sym);
    });
  }
  if (ring) {
    d.line([x - r * 0.7, y - r * 0.7], [x + r * 0.7, y + r * 0.7], { ...k, role: 'accent', stroke: 4, at: at + 0.6 });
  }
}

/** A tulip: a cup of three petals on a stem with two long leaves. */
export const tulip: Glyph = p => {
  p.line([[0, 1], [0, -0.2]], 'primary', 3);
  p.line([[-0.4, -0.75], [-0.4, -0.35], ...arc([0, -0.35], 0.4, 180, 0, 10).slice(1), [0.4, -0.75], [0.2, -0.5], [0, -0.85], [-0.2, -0.5]], 'accent', 3, true, 'accent');
  p.line([[0, 0.8], [-0.5, 0.1], [-0.15, 0.55]], 'primary', 2.5, true, 'primary');
  p.line([[0, 0.6], [0.45, 0], [0.15, 0.45]], 'primary', 2.5, true, 'primary');
};

/** A marigold: a round, frilly flower head on a stem. */
export const marigold: Glyph = p => {
  p.line([[0, 1], [0, 0]], 'primary', 3);
  p.line(Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? 0.55 : 0.45;
    return [r * Math.cos(a), -0.4 + r * Math.sin(a)] as Pt;
  }), 'accent', 2.5, true, 'accent');
  p.ring([0, -0.4], 0.2, 'accent', 2);
  p.line([[0, 0.5], [0.4, 0.25]], 'primary', 2.5);
};

/** A hibiscus: five wide petals and a long middle. */
export const hibiscus: Glyph = p => {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const c: Pt = [0.42 * Math.cos(a), -0.1 + 0.42 * Math.sin(a)];
    p.line(arc(c, 0.34, 0, 360, 10), 'accent', 2.5, true);
  }
  p.line([[0, -0.1], [0.55, -0.75]], 'ink', 2.5);
  p.ring([0.58, -0.78], 0.07, 'ink', 2, true);
  p.line([[0, 0.3], [0, 1]], 'primary', 3);
};

/** A mustard plant: a thin stem with small four-petal yellow flowers. */
export const mustard: Glyph = p => {
  p.line([[0, 1], [0, -0.5]], 'primary', 2.5);
  p.line([[0, 0.1], [-0.45, -0.35]], 'primary', 2);
  p.line([[0, 0.3], [0.45, -0.15]], 'primary', 2);
  ([[0, -0.65], [-0.5, -0.5], [0.5, -0.3]] as Pt[]).forEach(c => {
    [0, 90, 180, 270].forEach(deg => {
      const a = (deg * Math.PI) / 180;
      p.ring([c[0] + 0.12 * Math.cos(a), c[1] + 0.12 * Math.sin(a)], 0.1, 'accent', 2, true);
    });
  });
};

/** Amaltas: a branch with long hanging bunches of yellow flowers. */
export const amaltas: Glyph = p => {
  p.line([[-1, -0.8], [1, -0.7]], 'ink', 3);
  [-0.6, 0, 0.6].forEach(x => {
    p.line([[x, -0.76], [x, 0.7]], 'grid', 1.5);
    for (let i = 0; i < 5; i++) {
      p.ring([x + (i % 2 ? 0.08 : -0.08), -0.5 + i * 0.28], 0.1, 'accent', 2, true);
    }
  });
};

/** A plate of rice with a leafy vegetable (haakh) beside it. */
export const riceAndGreens: Glyph = p => {
  p.line(arc([0, 0.2], 1, 0, 360, 20, 0.45), 'ink', 3, true);
  p.line(arc([-0.35, 0.1], 0.45, 180, 360, 10, 0.3), 'ink', 2.5, true);
  ([[-0.5, 0.05], [-0.3, 0], [-0.15, 0.08]] as Pt[]).forEach(c => p.ring(c, 0.04, 'grid', 1.5, true));
  p.line([[0.15, 0.2], [0.45, -0.05], [0.75, 0.2], [0.45, 0.35]], 'primary', 2.5, true, 'primary');
  p.line([[0.15, 0.2], [0.75, 0.2]], 'primary', 1.5);
};

/** A sal (sakhua) tree: a straight trunk and a tall crown with flower clusters. */
export const sakhua: Glyph = p => {
  p.line([[-0.1, 1], [-0.08, -0.2], [0.08, -0.2], [0.1, 1]], 'ink', 3, true);
  p.line([...arc([0, -0.45], 0.6, 0, 360, 18, 0.55)], 'primary', 3, true);
  ([[-0.3, -0.6], [0.25, -0.7], [0, -0.3], [0.35, -0.35], [-0.35, -0.3]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** Sprouted grains in a small basket. */
export const sprouts: Glyph = p => {
  p.line([[-0.8, 0], [0.8, 0], [0.6, 0.7], [-0.6, 0.7]], 'ink', 3, true);
  [-0.5, -0.2, 0.1, 0.4].forEach(x => {
    p.ring([x, -0.05], 0.1, 'accent', 2, true);
    p.line([[x, -0.12], [x + 0.08, -0.5]], 'primary', 2);
  });
};

/** A festival plate with small round sweets or cakes on it (any festival food). */
export const festivalPlate: Glyph = p => {
  p.line(arc([0, 0.35], 1, 0, 360, 20, 0.35), 'ink', 3, true);
  ([[-0.45, 0.1], [0, 0], [0.45, 0.1], [-0.2, 0.3], [0.25, 0.3]] as Pt[]).forEach(c => p.line(arc(c, 0.22, 0, 360, 10, 0.15), 'accent', 2.5, true, 'accent'));
};

/** A cooking pot with a lid and two handles. */
export const cookingPot: Glyph = p => {
  p.line([[-0.8, -0.2], [0.8, -0.2], ...arc([0, -0.2], 0.8, 0, 180, 12, 0.9).slice(1)], 'ink', 3, true);
  p.line([[-0.8, -0.05], [-1, -0.05]], 'ink', 3);
  p.line([[0.8, -0.05], [1, -0.05]], 'ink', 3);
  p.line(arc([0, -0.22], 0.62, 180, 360, 10, 0.3), 'ink', 2.5);
  p.ring([0, -0.6], 0.08, 'ink', 2.5, true);
  [-0.3, 0.3].forEach(x => p.line([[x, -0.75], [x + 0.08, -0.88], [x, -1]], 'grid', 2));
};

/** A rose: a cup of petals on a stem with one leaf. */
export const rose: Glyph = p => {
  p.line([[0, 1], [0, -0.2]], 'primary', 3);
  p.line([[0, 0.35], [0.45, 0.1], [0.15, 0.45]], 'primary', 2.5, true, 'primary');
  p.line([[-0.45, -0.65], [-0.42, -0.3], [0, -0.12], [0.42, -0.3], [0.45, -0.65], [0.22, -0.48], [0, -0.8], [-0.22, -0.48]], 'accent', 3, true, 'accent');
  p.line(arc([0, -0.5], 0.14, 180, 450, 10), 'ink', 2);
};

/** The festival foods of chapter 3, each drawn its own simple way. */
export type Dish = 'thekua' | 'pitha' | 'cake' | 'gujiya' | 'sadya' | 'holige' | 'seviyan';

/** A festival food centred on `c`, about `s` wide. */
export function dish(d: Draw, kind: Dish, c: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const h = s / 2;
  const k: Opts = { at, stroke: 2.5 };
  const food: Opts = { ...k, role: 'accent', fill: 'accent', fillOpacity: 0.35 };
  if (kind === 'thekua') {
    d.circle(c, h * 0.8, food);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      d.line([x + Math.cos(a) * h * 0.2, y + Math.sin(a) * h * 0.2], [x + Math.cos(a) * h * 0.6, y + Math.sin(a) * h * 0.6], { ...k, stroke: 1.5, role: 'accent' });
    }
  } else if (kind === 'pitha') {
    [-0.5, 0, 0.5].forEach((dx, i) => {
      d.poly([[x + dx * h - h * 0.2, y - h * 0.5], [x + dx * h + h * 0.2, y - h * 0.5], [x + dx * h + h * 0.2, y + h * 0.5], [x + dx * h - h * 0.2, y + h * 0.5]], { ...food, at: at + i * 0.1 });
    });
  } else if (kind === 'cake') {
    d.rect([x - h, y - h * 0.5], [x + h, y + h * 0.5], food);
    ([[-0.5, -0.1], [0, 0.2], [0.5, -0.15], [-0.2, -0.25], [0.3, 0.25]] as Pt[]).forEach(([dx, dy]) => d.circle([x + dx * h, y + dy * h], 2.5, { fill: 'ink', stroke: 1, at: at + 0.2 }));
  } else if (kind === 'gujiya') {
    d.poly(arc([x, y + h * 0.3], h, 180, 360, 12), food);
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI + (i * Math.PI) / 8;
      d.line([x + Math.cos(a) * h, y + h * 0.3 + Math.sin(a) * h], [x + Math.cos(a) * h * 1.15, y + h * 0.3 + Math.sin(a) * h * 1.15], { ...k, stroke: 1.5, role: 'accent' });
    }
  } else if (kind === 'sadya') {
    d.poly([[x - h * 1.2, y + h * 0.2], [x - h * 0.6, y - h * 0.4], [x + h * 0.8, y - h * 0.4], [x + h * 1.2, y + h * 0.1], [x + h * 0.6, y + h * 0.5], [x - h * 0.8, y + h * 0.5]], { ...k, role: 'primary', fill: 'primary', fillOpacity: 0.3 });
    ([[-0.6, 0], [-0.2, -0.1], [0.2, 0.1], [0.6, -0.05], [0, 0.2]] as Pt[]).forEach(([dx, dy], i) => d.circle([x + dx * h, y + dy * h], h * 0.14, { ...food, stroke: 2, at: at + 0.1 * i }));
  } else if (kind === 'holige') {
    d.circle(c, h * 0.85, food);
    d.circle([x + h * 0.15, y - h * 0.1], h * 0.5, { ...k, role: 'accent', stroke: 1.5 });
  } else {
    d.poly(arc([x, y - h * 0.2], h, 0, 180, 12, h * 0.7), k);
    [-0.4, 0, 0.4].forEach(dx => d.path([[x + dx * h - h * 0.2, y - h * 0.3], [x + dx * h, y - h * 0.55], [x + dx * h + h * 0.2, y - h * 0.3]], { ...k, stroke: 1.5, role: 'accent' }));
  }
}

/** A row of mountain peaks standing on `base`: each is [x, height, half-width]; snow caps on the tall ones. */
export function peaks(d: Draw, base: number, list: [number, number, number][], o: Opts = {}): void {
  const at = o.at ?? d.t;
  list.forEach(([x, h, w], i) => {
    const t = at + i * 0.2;
    d.path([[x - w, base], [x, base - h], [x + w, base]], { stroke: 3, at: t });
    if (h > 60) {
      const y = base - h;
      const c = 0.28;
      d.path([[x - w * c, y + h * c], [x - w * c * 0.4, y + h * c * 0.8], [x, y + h * c], [x + w * c * 0.4, y + h * c * 0.8], [x + w * c, y + h * c]], { stroke: 2, role: 'ink', at: t + 0.1 });
    }
  });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 4 (plants): a coconut palm, leaf shapes, tall grasses and grass blades.

/** A coconut palm: a thin, bending trunk, long fronds and coconuts. Draw it standing. */
export const palm: Glyph = p => {
  p.line([[0.05, 1], [0.1, 0.3], [0.05, -0.3], [-0.05, -0.7]], 'ink', 3);
  [[-0.95, -0.35], [-0.6, -0.95], [0.1, -1], [0.7, -0.75], [0.9, -0.3]].forEach(([x, y]) => {
    p.line([[-0.05, -0.7], [(x ?? 0) * 0.5, (y ?? 0) * 0.5 - 0.55], [x ?? 0, y ?? 0]], 'primary', 3);
  });
  ([[-0.15, -0.58], [0.05, -0.55]] as Pt[]).forEach(c => p.ring(c, 0.1, 'accent', 2, true));
};

/** The four leaves of the chapter: peepal (heart with a long tip), mango (long), lotus (round), khejri (small leaflets). */
export type LeafKind = 'peepal' | 'mango' | 'lotus' | 'khejri';

export const leafOf =
  (kind: LeafKind): Glyph =>
  p => {
    if (kind === 'peepal') {
      p.line([[0, 0.8], ...arc([-0.32, 0.05], 0.42, 70, 250, 10).slice(1), [0, -1], ...arc([0.32, 0.05], 0.42, 290, 470, 10).slice(0, -1)], 'primary', 3, true, 'primary');
      p.line([[0, 0.8], [0, -0.85]], 'ink', 1.5);
      p.line([[0, 0.8], [0, 1]], 'ink', 2.5);
    } else if (kind === 'mango') {
      p.line([[0, 1], [0, 0.85], ...arc([0, -0.05], 0.9, 90, 270, 12, 0.9).map(([x, y]) => [x * 0.3, y] as Pt), ...arc([0, -0.05], 0.9, 270, 450, 12, 0.9).map(([x, y]) => [x * 0.3, y] as Pt)], 'primary', 3, true, 'primary');
      p.line([[0, 0.85], [0, -0.9]], 'ink', 1.5);
    } else if (kind === 'lotus') {
      p.line([...arc([0, 0], 0.85, -80, 260, 20)], 'primary', 3, true, 'primary');
      p.line([[0, 0], [0, -0.8]], 'ink', 1.5);
      [30, 90, 150, 210].forEach(a => p.line([[0, 0], arc([0, 0], 0.7, a, a, 1)[0] ?? [0, 0]], 'ink', 1.5));
    } else {
      p.line([[0, 1], [0, -1]], 'ink', 2);
      for (let i = 0; i < 6; i++) {
        const y = 0.7 - i * 0.3;
        p.line(arc([-0.22, y], 0.18, 0, 360, 10, 0.09), 'primary', 2, true, 'primary');
        p.line(arc([0.22, y], 0.18, 0, 360, 10, 0.09), 'primary', 2, true, 'primary');
      }
    }
  };

/** A tall grass stalk (bamboo or sugarcane) from (x, 196) up `h`, with `nodes` joints and a few leaves on top. */
export function stalk(d: Draw, x: number, h: number, nodes: number, o: Opts & { w?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 5;
  d.poly([[x - w, 196], [x - w, 196 - h], [x + w, 196 - h], [x + w, 196]], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.2, at });
  for (let i = 1; i < nodes; i++) {
    const y = 196 - (i * h) / nodes;
    d.line([x - w - 1, y], [x + w + 1, y], { stroke: 2.5, at: at + 0.1 });
  }
  d.path([[x, 196 - h], [x - 18, 196 - h - 12]], { role: 'primary', stroke: 2.5, at: at + 0.2 });
  d.path([[x, 196 - h], [x + 16, 196 - h - 16]], { role: 'primary', stroke: 2.5, at: at + 0.2 });
}

/** A clump of grass blades standing on (x, y), about `h` tall. */
export function grassClump(d: Draw, x: number, y: number, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [-10, -5, 0, 5, 10].forEach((dx, i) => {
    d.path([[x + dx * 0.4, y], [x + dx, y - h * (0.7 + (i % 2) * 0.3)]], { role: 'primary', stroke: 2.5, at: at + i * 0.05 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 5 (plants and animals): small animals and plant homes.

/** An owl sitting: a round body, two big eyes and a small beak. */
export const owl: Glyph = p => {
  p.line(arc([0, 0.15], 0.6, 0, 360, 18, 0.8), 'ink', 3, true, 'tint');
  p.ring([-0.25, -0.3], 0.2, 'ink', 2.5);
  p.ring([0.25, -0.3], 0.2, 'ink', 2.5);
  p.ring([-0.25, -0.3], 0.07, 'ink', 2, true);
  p.ring([0.25, -0.3], 0.07, 'ink', 2, true);
  p.line([[-0.08, -0.08], [0, 0.08], [0.08, -0.08]], 'accent', 2.5, true, 'accent');
  p.line([[-0.45, -0.55], [-0.35, -0.85], [-0.2, -0.6]], 'ink', 2.5);
  p.line([[0.45, -0.55], [0.35, -0.85], [0.2, -0.6]], 'ink', 2.5);
};

/** A squirrel facing right: a long body, a big bushy tail curling up behind. */
export const squirrel: Glyph = p => {
  p.line(arc([0.1, 0.35], 0.45, 0, 360, 16, 0.3), 'ink', 3, true, 'tint');
  p.ring([0.6, 0.05], 0.2, 'ink', 3, true);
  p.line([[-0.3, 0.4], [-0.8, 0.1], [-0.9, -0.4], [-0.6, -0.7], [-0.4, -0.4], [-0.55, 0]], 'ink', 3, true, 'tint');
  p.line([[0.05, 0.62], [0, 0.85]], 'ink', 2.5);
  p.line([[0.35, 0.6], [0.4, 0.85]], 'ink', 2.5);
  [-0.15, 0.1, 0.35].forEach(x => p.line([[x, 0.2], [x + 0.05, 0.45]], 'accent', 2));
};

/** A bat hanging upside down, wings folded. */
export const bat: Glyph = p => {
  p.line([[-0.1, -1], [-0.1, -0.75]], 'ink', 2.5);
  p.line([[0.1, -1], [0.1, -0.75]], 'ink', 2.5);
  p.line([[-0.35, -0.75], [0.35, -0.75], [0.25, 0.4], [0, 0.6], [-0.25, 0.4]], 'ink', 3, true, 'ink');
  p.ring([0, 0.72], 0.16, 'ink', 2.5, true);
};

/** A small beetle seen from above. */
export const beetle: Glyph = p => {
  p.line(arc([0, 0.1], 0.5, 0, 360, 16, 0.7), 'ink', 3, true, 'accent');
  p.line([[0, -0.6], [0, 0.8]], 'ink', 2);
  p.ring([0, -0.75], 0.2, 'ink', 2.5, true);
  [-0.2, 0.15, 0.5].forEach(y => {
    p.line([[-0.45, y], [-0.85, y + 0.15]], 'ink', 2);
    p.line([[0.45, y], [0.85, y + 0.15]], 'ink', 2);
  });
};

/** A grasshopper facing right with long bent back legs. */
export const grasshopper: Glyph = p => {
  p.line(arc([0, 0.2], 0.6, 0, 360, 16, 0.2), 'primary', 3, true, 'primary');
  p.ring([0.68, 0.1], 0.14, 'primary', 2.5, true);
  p.line([[-0.2, 0.25], [0.1, -0.35], [-0.5, 0.6]], 'primary', 2.5);
  p.line([[0.3, 0.35], [0.35, 0.6]], 'primary', 2);
  p.line([[0.75, 0], [0.95, -0.4]], 'primary', 1.5);
};

/** A millipede: a long curved body with many short legs. */
export const millipede: Glyph = p => {
  const body: Pt[] = Array.from({ length: 13 }, (_, i) => [-0.9 + i * 0.15, 0.2 * Math.sin(i * 0.5)] as Pt);
  p.line(body, 'ink', 6);
  body.forEach(([x, y], i) => {
    if (i % 1 === 0) {
      p.line([[x, y], [x - 0.04, y + 0.22]], 'ink', 1.5);
      p.line([[x, y], [x - 0.04, y - 0.22]], 'ink', 1.5);
    }
  });
};

/** A lizard seen from above: a thin body, four bent legs and a long tail. */
export const lizard: Glyph = p => {
  p.line([[0.9, 0], [0.55, 0], [-0.2, 0], [-0.95, 0.15]], 'ink', 3.5);
  p.ring([0.75, 0], 0.13, 'ink', 3, true);
  ([[0.35, 1], [-0.1, 1]] as [number, number][]).forEach(([x]) => {
    p.line([[x, 0], [x + 0.1, -0.3], [x + 0.25, -0.35]], 'ink', 2.5);
    p.line([[x, 0], [x + 0.1, 0.3], [x + 0.25, 0.35]], 'ink', 2.5);
  });
};

/** A nest of twigs (crow or squirrel), a shallow cup of crossing lines. */
export const twigNest: Glyph = p => {
  p.line(arc([0, -0.3], 0.9, 20, 160, 12, 0.7), 'ink', 3);
  for (let i = 0; i < 7; i++) {
    const x = -0.8 + i * 0.27;
    p.line([[x, -0.1 + (i % 2) * 0.2], [x + 0.35, 0.25 - (i % 2) * 0.2]], 'accent', 2);
  }
};

/** A tailorbird's nest: two leaves stitched together into a cone. */
export const tailorNest: Glyph = p => {
  p.line([[-0.5, -0.9], [-0.6, 0.2], [0, 0.95], [0.6, 0.2], [0.5, -0.9]], 'primary', 3, true, 'primary');
  for (let i = 0; i < 5; i++) {
    const y = -0.7 + i * 0.3;
    p.line([[-0.1, y], [0.1, y + 0.15]], 'ink', 1.5);
  }
  p.line([[0, -0.9], [0, 0.9]], 'primary', 1.5);
};

/** A tree trunk from (x, 196) up to y0 with a dark hollow at (x, hy). */
export function hollowTrunk(d: Draw, x: number, y0: number, hy: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line([x - 20, 196], [x - 16, y0], { stroke: 3.5, at });
  d.line([x + 20, 196], [x + 16, y0], { stroke: 3.5, at });
  d.poly(arc([x, hy], 10, 0, 360, 16, 14), { stroke: 2.5, fill: 'ink', fillOpacity: 0.7, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 6 (Living in Harmony).

/** A spider from above: two body parts and eight legs (four on each side). */
export const spider: Glyph = p => {
  p.line(arc([0, 0.22], 0.3, 0, 360, 16), 'ink', 3, true, 'tint');
  p.line(arc([0, -0.25], 0.17, 0, 360, 12), 'ink', 3, true, 'tint');
  [-0.2, -0.05, 0.1, 0.25].forEach((a, i) => {
    [-1, 1].forEach(s => p.line([[s * 0.2, a], [s * 0.58, a - 0.32 + i * 0.12], [s * 0.92, a + 0.1 + (i - 1.5) * 0.25]], 'ink', 2.5));
  });
};

/** A grey wagtail from the side: a small bird with a long tail and a yellow belly. */
export const wagtail: Glyph = p => {
  p.line([[-0.2, -0.02], [-0.95, 0.16], [-0.93, 0.26], [-0.18, 0.1]], 'ink', 2.5, true, 'tint');
  p.line(arc([0.1, 0], 0.4, 0, 360, 16, 0.22), 'ink', 3, true, 'tint');
  p.line(arc([0.12, 0.06], 0.28, 25, 155, 8, 0.12), 'accent', 3);
  p.ring([0.52, -0.22], 0.15, 'ink', 3, true);
  p.line([[0.66, -0.24], [0.86, -0.2]], 'accent', 2.5);
  p.line([[0.05, 0.2], [0, 0.5]], 'ink', 2);
  p.line([[0.22, 0.2], [0.27, 0.5]], 'ink', 2);
};

/** A ripe mango with its stalk. */
export const mangoFruit: Glyph = p => {
  p.line([[0, -0.8], [0.45, -0.6], [0.6, -0.1], [0.4, 0.5], [0, 0.8], [-0.4, 0.55], [-0.55, 0], [-0.35, -0.55]], 'accent', 3, true, 'accent');
  p.line([[0, -0.8], [0.06, -1]], 'primary', 3);
};

/** A nut with a cap. */
export const nut: Glyph = p => {
  p.line(arc([0, 0.1], 0.55, 0, 180, 10, 0.75), 'ink', 3, true, 'tint');
  p.line(arc([0, 0.1], 0.65, 180, 360, 10, 0.4), 'accent', 3, true, 'accent');
  p.line([[0, -0.3], [0.06, -0.55]], 'ink', 3);
};

/** A small heap of sugar. */
export const sugarHeap: Glyph = p => {
  p.line([[-0.85, 0.5], [-0.35, -0.25], [0.35, -0.25], [0.85, 0.5]], 'ink', 3, true, 'tint');
  ([[-0.35, 0.25], [0, 0.05], [0.35, 0.3], [-0.05, 0.38], [0.15, -0.1], [-0.2, -0.05]] as Pt[]).forEach(c => p.ring(c, 0.06, 'ink', 2, true));
};

/** A round papad with bubbles. */
export const papad: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 360, 20, 0.85), 'accent', 3, true, 'tint');
  ([[-0.4, -0.3], [0.3, -0.4], [0.1, 0.1], [-0.3, 0.4], [0.45, 0.35]] as Pt[]).forEach(c => p.ring(c, 0.1, 'accent', 2, false));
};

/** A chapati with brown spots. */
export const chapati: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 360, 20, 0.85), 'ink', 3, true, 'accent');
  ([[-0.35, -0.25], [0.25, -0.35], [0.05, 0.15], [-0.25, 0.4], [0.4, 0.3]] as Pt[]).forEach(c => p.ring(c, 0.08, 'ink', 2, true));
};

/** A small plant in a pot (the pot stands on y = 1). */
export const pottedPlant: Glyph = p => {
  p.line([[-0.45, 0.35], [0.45, 0.35], [0.32, 1], [-0.32, 1]], 'accent', 3, true, 'accent');
  p.line([[0, 0.35], [0, -0.6]], 'primary', 3);
  ([[-1, -0.1], [1, -0.3], [-1, -0.55], [1, -0.75]] as Pt[]).forEach(([s, y]) =>
    p.line([[0, y + 0.2], [s * 0.3, y - 0.05], [s * 0.6, y], [s * 0.3, y + 0.15]], 'primary', 2.5, true, 'primary'),
  );
};

/** A stack of three logs (wood), seen from the end. */
export const logs: Glyph = p => {
  ([[-0.45, 0.4], [0.45, 0.4], [0, -0.35]] as Pt[]).forEach(c => {
    p.line(arc(c, 0.42, 0, 360, 16), 'accent', 3, true, 'tint');
    p.ring(c, 0.18, 'accent', 2, false);
  });
};

/** A shirt (clothes, from fibre). */
export const shirt: Glyph = p => {
  p.line([[-0.3, -0.8], [-0.9, -0.45], [-0.7, -0.1], [-0.5, -0.25], [-0.5, 0.85], [0.5, 0.85], [0.5, -0.25], [0.7, -0.1], [0.9, -0.45], [0.3, -0.8], [0, -0.55]], 'ink', 3, true, 'tint');
};

/** An ant from above: head, middle and back, with six legs (three on each side) on the middle part. */
export const antTop: Glyph = p => {
  p.line(arc([0, -0.62], 0.17, 0, 360, 12), 'ink', 3, true, 'tint');
  p.line(arc([0, -0.2], 0.13, 0, 360, 12, 0.2), 'ink', 3, true, 'tint');
  p.line(arc([0, 0.42], 0.26, 0, 360, 16, 0.4), 'ink', 3, true, 'tint');
  [-0.3, -0.2, -0.1].forEach((y, i) => {
    [-1, 1].forEach(s => p.line([[s * 0.1, y], [s * 0.5, y - 0.22 + i * 0.22], [s * 0.85, y - 0.4 + i * 0.5]], 'ink', 2.5));
  });
  [-1, 1].forEach(s => p.line([[s * 0.08, -0.76], [s * 0.25, -0.98]], 'ink', 2));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7 (Water: A Precious Gift).

export type Vessel = 'clay' | 'surahi' | 'copper' | 'brass' | 'steel' | 'aluminium' | 'glass' | 'plastic' | 'bucket';

/** A water vessel of the given kind, standing on y = 1. */
export const vesselOf =
  (kind: Vessel): Glyph =>
  p => {
    const warm = kind === 'clay' || kind === 'surahi' || kind === 'copper' || kind === 'brass';
    const role = kind === 'copper' || kind === 'brass' ? 'accent' : 'ink';
    const fill = warm ? 'accent' : 'tint';
    if (kind === 'clay' || kind === 'brass' || kind === 'steel') {
      p.line([...arc([0, 0.3], 0.72, -68, 248, 20, 0.68), [-0.24, -0.5], [-0.34, -0.7], [0.34, -0.7], [0.24, -0.5]], role, 3, true, fill);
      if (kind === 'steel') p.line([[-0.45, 0.05], [-0.4, 0.5]], 'grid', 3);
    } else if (kind === 'surahi') {
      p.line([...arc([0, 0.45], 0.55, -78, 258, 20, 0.52), [-0.12, -0.75], [-0.22, -0.92], [0.22, -0.92], [0.12, -0.75]], role, 3, true, fill);
    } else if (kind === 'copper') {
      p.line([...arc([0, 0.4], 0.62, -66, 246, 20, 0.58), [-0.2, -0.3], [-0.42, -0.55], [0.42, -0.55], [0.2, -0.3]], role, 3, true, fill);
    } else if (kind === 'aluminium') {
      p.line([[-0.7, -0.3], [0.7, -0.3], [0.65, 0.98], [-0.65, 0.98]], 'ink', 3, true, 'tint');
      p.line([[-0.78, -0.3], [0.78, -0.3]], 'ink', 4);
      p.line([[-0.7, -0.1], [-0.9, -0.1]], 'ink', 3);
      p.line([[0.7, -0.1], [0.9, -0.1]], 'ink', 3);
    } else if (kind === 'glass' || kind === 'plastic') {
      p.line([[-0.14, -0.9], [0.14, -0.9], [0.14, -0.6], [0.38, -0.38], [0.38, 0.98], [-0.38, 0.98], [-0.38, -0.38], [-0.14, -0.6]], 'ink', 3, true, 'tint');
      if (kind === 'glass') p.line([[-0.38, 0.2], [0.38, 0.2]], 'primary', 2.5);
      if (kind === 'plastic') {
        p.line([[-0.16, -1], [0.16, -1], [0.16, -0.86], [-0.16, -0.86]], 'accent', 2.5, true, 'accent');
        [0.1, 0.45].forEach(y => p.line([[-0.38, y], [0.38, y]], 'ink', 2));
      }
    } else {
      p.line([[-0.7, -0.4], [0.7, -0.4], [0.52, 0.98], [-0.52, 0.98]], 'ink', 3, true, 'tint');
      p.line(arc([0, -0.4], 0.66, 180, 360, 10, 0.5), 'ink', 2.5);
    }
  };

/** A well with a pulley, rope and bucket; the well stands on the ground at x. */
export function wellPulley(d: Draw, x: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x - 40, 160], [x + 40, 196], { stroke: 3, fill: 'tint', fillOpacity: 0.6, at });
  [[x - 40, 172], [x - 10, 184], [x + 18, 172]].forEach(([a = 0, b = 0]) => d.line([a, b], [a + 22, b], { role: 'grid', stroke: 1.5, at }));
  d.line([x - 34, 160], [x - 34, 90], { stroke: 3, at: at + 0.2 });
  d.line([x + 34, 160], [x + 34, 90], { stroke: 3, at: at + 0.2 });
  d.line([x - 40, 90], [x + 40, 90], { stroke: 3.5, at: at + 0.2 });
  d.circle([x, 100], 9, { stroke: 2.5, role: 'accent', at: at + 0.4 });
  d.line([x + 9, 100], [x + 9, 136], { stroke: 1.5, at: at + 0.5 });
  d.poly([[x + 1, 136], [x + 17, 136], [x + 15, 150], [x + 3, 150]], { stroke: 2.5, fill: 'tint', at: at + 0.6 });
}

/** A hand pump standing on the ground at x, spout to the right. */
export function handPump(d: Draw, x: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x - 8, 110], [x + 8, 196], { stroke: 3, fill: 'tint', at });
  d.line([x + 8, 140], [x + 34, 148], { stroke: 4, at });
  d.line([x - 8, 116], [x - 50, 100], { stroke: 4, role: 'accent', at: at + 0.2 });
  d.circle([x, 110], 5, { stroke: 2.5, at });
}

/** A water tanker lorry, wheels on the ground, front at the right. */
export function tanker(d: Draw, x: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.poly(arc([x - 20, 156], 52, 0, 360, 20, 22), { stroke: 3, fill: 'tint', at });
  d.poly([[x + 38, 180], [x + 38, 136], [x + 62, 136], [x + 76, 156], [x + 76, 180]], { stroke: 3, at });
  d.line([x - 76, 180], [x + 76, 180], { stroke: 3, at });
  [x - 52, x + 6, x + 56].forEach(cx => d.circle([cx, 186], 10, { stroke: 3, fill: 'ink', fillOpacity: 0.3, at }));
  d.line([x - 20, 134], [x - 20, 128], { stroke: 3, at });
}

/** Rain between x0 and x1, from y0 to y1: light (short dashes) or heavy (long lines), straight or slanting. */
export function rainLines(d: Draw, x0: number, x1: number, y0: number, y1: number, o: { heavy?: boolean; slant?: number; at?: number } = {}): void {
  const at = o.at ?? d.t;
  const slant = o.slant ?? 0;
  const step = o.heavy ? 14 : 30;
  for (let x = x0, i = 0; x <= x1; x += step, i++) {
    if (o.heavy) d.line([x, y0], [x + slant, y1], { role: 'primary', stroke: 2, at: at + i * 0.03 });
    else
      for (let y = y0 + (i % 2) * 16; y < y1 - 8; y += 34) d.line([x + (slant * (y - y0)) / (y1 - y0), y], [x + (slant * (y + 8 - y0)) / (y1 - y0), y + 8], { role: 'primary', stroke: 2, at: at + i * 0.03 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Chapter 8 (Food We Eat).

export type Food =
  | 'lemon' | 'chilli' | 'karela' | 'laddoo'
  | 'coconut' | 'kulfi' | 'soup' | 'melon' | 'apple'
  | 'spinach' | 'cabbage' | 'coriander' | 'guava' | 'sapota'
  | 'radish' | 'beetroot' | 'potato' | 'onion' | 'ginger' | 'bamboo'
  | 'grains' | 'pulses' | 'curd' | 'jar' | 'cheese' | 'paneer' | 'eggs' | 'sugarcane';

/** One simple food item, centred in the unit box. */
export const foodOf =
  (kind: Food): Glyph =>
  p => {
    switch (kind) {
      case 'lemon':
        p.line(arc([0, 0], 0.7, 0, 360, 16, 0.5), 'accent', 3, true, 'tint');
        p.line([[0.7, 0], [0.85, -0.05]], 'accent', 3);
        break;
      case 'chilli':
        p.line([[-0.7, -0.5], [-0.3, -0.4], [0.2, -0.1], [0.6, 0.4], [0.75, 0.8], [0.45, 0.55], [0, 0.2], [-0.5, -0.15], [-0.75, -0.3]], 'accent', 3, true, 'accent');
        p.line([[-0.72, -0.42], [-0.95, -0.7]], 'primary', 3);
        break;
      case 'karela':
        p.line([[-0.9, 0], [-0.5, -0.3], [0.5, -0.3], [0.9, 0], [0.5, 0.3], [-0.5, 0.3]], 'primary', 3, true, 'primary');
        [-0.4, -0.1, 0.2, 0.5].forEach(x => p.line([[x, -0.15], [x + 0.1, 0.15]], 'ink', 1.5));
        break;
      case 'laddoo':
        [[-0.4, 0.3], [0.4, 0.3], [0, -0.35]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.38, 'accent', 3, true));
        break;
      case 'coconut':
        p.line(arc([0, 0.15], 0.75, 0, 360, 18, 0.7), 'primary', 3, true, 'primary');
        p.line([[0.15, -0.5], [0.45, -1]], 'ink', 3);
        break;
      case 'kulfi':
        p.line([[-0.35, -0.9], [0.35, -0.9], [0.3, 0.4], [-0.3, 0.4]], 'ink', 3, true, 'tint');
        p.line([[0, 0.4], [0, 1]], 'accent', 4);
        break;
      case 'soup':
        p.line([[-0.9, 0], ...arc([0, 0], 0.9, 0, 180, 12, 0.7).reverse(), [0.9, 0]], 'ink', 3, true, 'accent');
        [-0.3, 0.1, 0.5].forEach(x => p.line([[x, -0.2], [x + 0.1, -0.45], [x, -0.7], [x + 0.1, -0.95]], 'grid', 2));
        break;
      case 'melon':
        p.line([[-0.9, -0.1], ...arc([0, -0.1], 0.9, 0, 180, 14, 0.9).reverse(), [0.9, -0.1]], 'primary', 3.5, true, 'accent');
        [-0.4, 0, 0.4].forEach(x => p.ring([x, 0.2], 0.05, 'ink', 2, true));
        break;
      case 'apple':
        p.line([...arc([-0.3, 0.1], 0.6, 100, 300, 10), ...arc([0.3, 0.1], 0.6, 240, 440, 10)], 'ink', 3, true, 'accent');
        p.line([[0, -0.4], [0.1, -0.9]], 'ink', 2.5);
        break;
      case 'spinach':
        [-0.45, 0, 0.45].forEach((x, i) => {
          p.line([[x * 0.4, 1], [x, -0.1]], 'primary', 2.5);
          p.line(arc([x, -0.45 - (i === 1 ? 0.15 : 0)], 0.3, 0, 360, 12, 0.5), 'primary', 2.5, true, 'primary');
        });
        break;
      case 'cabbage':
        p.line(arc([0, 0], 0.85, 0, 360, 18, 0.8), 'primary', 3, true, 'primary');
        p.line(arc([0, 0.1], 0.5, 200, 340, 8, 0.45), 'ink', 2);
        p.line(arc([0, 0.2], 0.3, 200, 340, 8, 0.25), 'ink', 2);
        break;
      case 'coriander':
        p.line([[0, 1], [0, -0.2]], 'primary', 2.5);
        [[-0.4, -0.4], [0.4, -0.4], [0, -0.7], [-0.35, 0.1], [0.35, 0.1]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.2, 'primary', 2.5, true));
        break;
      case 'guava':
        p.line(arc([0, 0.1], 0.7, 0, 360, 16, 0.75), 'primary', 3, true, 'tint');
        p.line([[-0.15, -0.65], [0, -0.8], [0.15, -0.65]], 'ink', 2);
        break;
      case 'sapota':
        p.line(arc([0, 0.05], 0.7, 0, 360, 16, 0.55), 'accent', 3, true, 'accent');
        p.line([[0, -0.5], [0.05, -0.8]], 'ink', 2.5);
        break;
      case 'radish':
        p.line([[-0.25, -0.4], [0.25, -0.4], [0.15, 0.4], [0, 1], [-0.15, 0.4]], 'ink', 3, true, 'tint');
        [-0.25, 0, 0.25].forEach(x => p.line([[0, -0.4], [x * 2, -1]], 'primary', 3));
        break;
      case 'beetroot':
        p.line([...arc([0, 0], 0.55, -60, 240, 14), [0, 0.9]], 'accent', 3, true, 'accent');
        [-0.2, 0.2].forEach(x => p.line([[0, -0.5], [x * 2, -1]], 'primary', 3));
        break;
      case 'potato':
        p.line([[-0.8, 0], [-0.6, -0.4], [0, -0.5], [0.6, -0.35], [0.85, 0.05], [0.6, 0.4], [0, 0.5], [-0.55, 0.4]], 'accent', 3, true, 'tint');
        [[-0.3, -0.1], [0.25, 0.1], [0.5, -0.15]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.05, 'accent', 2, true));
        break;
      case 'onion':
        p.line([[0, -1], [0.2, -0.55], [0.65, -0.1], [0.6, 0.45], [0, 0.75], [-0.6, 0.45], [-0.65, -0.1], [-0.2, -0.55]], 'accent', 3, true, 'tint');
        p.line([[0, -0.55], [0, 0.7]], 'accent', 1.5);
        p.line([[0, 0.75], [-0.1, 0.95]], 'ink', 1.5);
        p.line([[0, 0.75], [0.1, 0.95]], 'ink', 1.5);
        break;
      case 'ginger':
        p.line([[-0.9, 0.2], [-0.6, -0.1], [-0.3, -0.5], [-0.1, -0.1], [0.3, -0.3], [0.5, -0.7], [0.75, -0.2], [0.9, 0.3], [0.2, 0.4], [-0.5, 0.5]], 'accent', 3, true, 'tint');
        break;
      case 'bamboo':
        p.line([[-0.2, 1], [-0.12, -0.8], [0.12, -0.8], [0.2, 1]], 'primary', 3, true, 'primary');
        [0.4, -0.2].forEach(y => p.line([[-0.18, y], [0.18, y]], 'ink', 2));
        break;
      case 'grains':
        p.line([[-0.85, 0.6], [-0.35, -0.2], [0.35, -0.2], [0.85, 0.6]], 'accent', 3, true, 'accent');
        [[-0.3, 0.3], [0.1, 0.1], [0.35, 0.4], [-0.05, 0.45]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.06, 'ink', 2, true));
        break;
      case 'pulses':
      case 'curd':
        p.line([[-0.9, -0.1], ...arc([0, -0.1], 0.9, 0, 180, 12, 0.8).reverse(), [0.9, -0.1]], 'ink', 3, true, 'tint');
        p.line(arc([0, -0.1], 0.8, 180, 360, 10, 0.25), kind === 'pulses' ? 'accent' : 'ink', 2.5, true, kind === 'pulses' ? 'accent' : 'tint');
        break;
      case 'jar':
        p.line([[-0.5, -0.5], [0.5, -0.5], [0.55, 0.9], [-0.55, 0.9]], 'ink', 3, true, 'accent');
        p.line([[-0.55, -0.8], [0.55, -0.8], [0.55, -0.5], [-0.55, -0.5]], 'ink', 3, true, 'tint');
        break;
      case 'cheese':
        p.line([[-0.9, 0.5], [0.8, 0.5], [0.8, -0.1], [-0.9, 0.2]], 'accent', 3, true, 'tint');
        [[0.2, 0.25], [0.5, 0.05]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.08, 'accent', 2, false));
        break;
      case 'paneer':
        [[-0.45, 0.3], [0.45, 0.3], [0, -0.4]].forEach(([x = 0, y = 0]) => p.line([[x - 0.35, y - 0.3], [x + 0.35, y - 0.3], [x + 0.35, y + 0.3], [x - 0.35, y + 0.3]], 'ink', 3, true, 'tint'));
        break;
      case 'eggs':
        [-0.45, 0.45].forEach(x => p.line(arc([x, 0.1], 0.38, 0, 360, 14, 0.5), 'ink', 3, true, 'tint'));
        break;
      case 'sugarcane':
        p.line([[-0.12, 1], [-0.12, -1], [0.12, -1], [0.12, 1]], 'primary', 3, true, 'primary');
        [-0.5, 0, 0.5].forEach(y => p.line([[-0.14, y], [0.14, y]], 'ink', 2));
        p.line([[0.12, -0.9], [0.6, -1]], 'primary', 2.5);
        break;
    }
  };

/** A medal on a ribbon. */
export const medal: Glyph = p => {
  p.line([[-0.4, -1], [0, -0.1], [0.4, -1]], 'primary', 3);
  p.ring([0, 0.35], 0.45, 'accent', 3, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9 (Staying Healthy and Happy).

/** A toothbrush lying flat, head at the right. */
export const toothbrush: Glyph = p => {
  p.line([[-1, 0.1], [0.4, 0.1], [0.4, -0.05], [-1, -0.05]], 'accent', 2.5, true, 'accent');
  p.line([[0.4, -0.05], [1, -0.05], [1, 0.1], [0.4, 0.1]], 'ink', 2.5, true, 'tint');
  [0.5, 0.65, 0.8, 0.95].forEach(x => p.line([[x, -0.05], [x, -0.35]], 'ink', 2));
};

/** A bar of soap with bubbles. */
export const soap: Glyph = p => {
  p.line(arc([0, 0.3], 0.8, 0, 360, 18, 0.45), 'ink', 3, true, 'tint');
  ([[-0.4, -0.4, 0.18], [0.1, -0.6, 0.14], [0.5, -0.35, 0.2]] as [number, number, number][]).forEach(([x, y, r]) => p.ring([x, y], r, 'primary', 2, false));
};

/** A datun: a twig with a chewed, brushy end at the right. */
export const datun: Glyph = p => {
  p.line([[-1, 0.06], [0.6, 0.06], [0.6, -0.06], [-1, -0.06]], 'accent', 3, true, 'accent');
  [-0.12, -0.04, 0.04, 0.12].forEach(y => p.line([[0.6, y], [0.95, y * 2.2]], 'accent', 2));
  p.line([[-0.4, -0.06], [-0.55, -0.35], [-0.3, -0.3]], 'primary', 2, true, 'primary');
};

/** A slice of orange or lemon peel. */
export const peel: Glyph = p => {
  p.line([...arc([0, 0.3], 0.8, 180, 360, 12, 0.8), ...arc([0, 0.3], 0.55, 360, 180, 12, 0.5)], 'accent', 2.5, true, 'accent');
};

/** A chess board seen from above (4 by 4 squares here). */
export const chessBoard: Glyph = p => {
  p.line([[-1, -1], [1, -1], [1, 1], [-1, 1]], 'ink', 3, true);
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++)
      if ((r + c) % 2 === 0) p.line([[-1 + c * 0.5, -1 + r * 0.5], [-0.5 + c * 0.5, -1 + r * 0.5], [-0.5 + c * 0.5, -0.5 + r * 0.5], [-1 + c * 0.5, -0.5 + r * 0.5]], 'ink', 1, true, 'ink');
};

/** A small car, wheels on y = 1, front at the right. */
export const car: Glyph = p => {
  p.line([[-1, 0.7], [-1, 0.1], [-0.55, 0.1], [-0.3, -0.35], [0.4, -0.35], [0.65, 0.1], [1, 0.15], [1, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.22, 0.05], [-0.1, -0.22], [0.12, -0.22], [0.12, 0.05]], 'ink', 2, true, 'grid');
  [-0.55, 0.6].forEach(x => p.ring([x, 0.72], 0.26, 'ink', 3, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10 (This World of Things).

/** A window: a frame with four glass panes (tinted). */
export const windowPane: Glyph = p => {
  p.line([[-1, -1], [1, -1], [1, 1], [-1, 1]], 'accent', 3.5, true, 'tint');
  p.line([[0, -1], [0, 1]], 'accent', 3);
  p.line([[-1, 0], [1, 0]], 'accent', 3);
  p.line([[-0.75, -0.5], [-0.45, -0.8]], 'grid', 2);
  p.line([[0.25, 0.5], [0.55, 0.2]], 'grid', 2);
};

/** A wooden door with two metal hinges at the left, a latch and a knob at the right; foot on y = 1. */
export const door: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1], [0.6, 1], [-0.6, 1]], 'accent', 3, true, 'accent');
  p.line([[-0.45, -0.85], [0.45, -0.85], [0.45, -0.1], [-0.45, -0.1]], 'ink', 1.5, true);
  [-0.7, 0.6].forEach(y => p.line([[-0.6, y], [-0.48, y], [-0.48, y + 0.18], [-0.6, y + 0.18]], 'ink', 2, true, 'grid'));
  p.line([[0.3, -0.05], [0.55, -0.05]], 'ink', 3);
  p.ring([0.42, 0.15], 0.06, 'ink', 2, true);
};

/** A chair seen from the side; feet on y = 1, back at the left. */
export const chair: Glyph = p => {
  p.line([[-0.5, -1], [-0.5, 1]], 'accent', 4);
  p.line([[-0.5, 0.1], [0.5, 0.1]], 'accent', 5);
  p.line([[0.5, 0.1], [0.5, 1]], 'accent', 4);
};

/** A nail: a flat head and a pointed shank. */
export const nail: Glyph = p => {
  p.line([[-0.35, -1], [0.35, -1]], 'ink', 4);
  p.line([[0, -1], [0, 0.7], [0, 1]], 'ink', 3);
  p.line([[-0.08, 0.7], [0, 1], [0.08, 0.7]], 'ink', 2);
};

/** A board with two plastic switches. */
export const switchBoard: Glyph = p => {
  p.line([[-1, -0.7], [1, -0.7], [1, 0.7], [-1, 0.7]], 'ink', 3, true, 'tint');
  [-0.45, 0.45].forEach(x => p.line([[x - 0.2, -0.35], [x + 0.2, -0.35], [x + 0.2, 0.35], [x - 0.2, 0.35]], 'ink', 2, true, x < 0 ? 'ink' : 'grid'));
};

/** A light bulb, glowing. */
export const bulb: Glyph = p => {
  p.line(arc([0, -0.25], 0.6, 140, 400, 18), 'ink', 3, true, 'glow');
  p.line([[-0.25, 0.3], [0.25, 0.3], [0.25, 0.75], [-0.25, 0.75]], 'ink', 2.5, true, 'grid');
  p.line([[-0.25, 0.48], [0.25, 0.48]], 'ink', 1.5);
};

/** A paper lamp shade with a light inside (translucent). */
export const lampShade: Glyph = p => {
  p.line([[-0.5, -0.8], [0.5, -0.8], [0.9, 0.6], [-0.9, 0.6]], 'ink', 3, true, 'tint');
  p.ring([0, 0.05], 0.22, 'glow', 2, true);
  p.line([[0, 0.6], [0, 1]], 'ink', 3);
  p.line([[-0.4, 1], [0.4, 1]], 'ink', 3);
};

/** A plate seen from the side (opaque). */
export const plateSide: Glyph = p => {
  p.line([...arc([0, 0], 1, 0, 180, 14, 0.3)], 'ink', 3, true, 'grid');
  p.line([[-1, 0], [1, 0]], 'ink', 2);
};

/** A pair of spectacles. */
export const spectacles: Glyph = p => {
  [-0.5, 0.5].forEach(x => p.line(arc([x, 0], 0.4, 0, 360, 16, 0.32), 'ink', 3, true, 'tint'));
  p.line([[-0.1, -0.05], [0.1, -0.05]], 'ink', 2.5);
  p.line([[-0.9, -0.1], [-1, -0.3]], 'ink', 2.5);
  p.line([[0.9, -0.1], [1, -0.3]], 'ink', 2.5);
};

/** An umbrella; torn = true shows a ripped paper canopy. */
export function umbrella(torn = false): Glyph {
  return p => {
    const top = arc([0, -0.1], 0.95, 180, 360, 16, 0.75);
    p.line([...top, [0.95, -0.1], [-0.95, -0.1]], 'ink', 3, true, torn ? 'tint' : 'primary');
    p.line([[0, -0.85], [0, 0.85]], 'ink', 3);
    p.line([[0, 0.85], [0.18, 0.95], [0.25, 0.8]], 'ink', 3);
    if (torn) {
      p.line([[-0.45, -0.1], [-0.35, -0.4], [-0.5, -0.55]], 'ink', 2);
      p.line([[0.4, -0.1], [0.5, -0.35], [0.35, -0.5]], 'ink', 2);
    }
  };
}

/** A curtain hanging from a rod (soft, flexible fabric). */
export const curtain: Glyph = p => {
  p.line([[-1, -1], [1, -1]], 'ink', 3);
  p.line([[-0.9, -1], [-0.6, 1], [-0.3, -1], [0, 1], [0.3, -1], [0.6, 1], [0.9, -1]], 'primary', 2);
  p.line([[-0.9, -1], [-0.95, 1], [0.95, 1], [0.9, -1]], 'primary', 2.5, true, 'tint');
};

/** A stone. */
export const stone: Glyph = p => {
  p.line([[-0.9, 0.5], [-0.6, -0.3], [0, -0.6], [0.7, -0.35], [0.95, 0.4], [0.3, 0.65], [-0.4, 0.65]], 'ink', 3, true, 'grid');
};

/** A rock with shiny metal bits in it (ore). */
export const ore: Glyph = p => {
  stone(p);
  ([[-0.3, 0], [0.25, -0.15], [0.45, 0.3], [-0.1, 0.35]] as Pt[]).forEach(c => p.ring(c, 0.1, 'accent', 2, true));
};

/** A heap of sand. */
export const sandHeap: Glyph = p => {
  p.line([...arc([0, 0.8], 1, 180, 360, 16, 0.9), [1, 0.8], [-1, 0.8]], 'accent', 2.5, true, 'tint');
  ([[-0.5, 0.5], [-0.1, 0.2], [0.3, 0.45], [0.55, 0.65], [-0.3, 0.7], [0.05, 0.6]] as Pt[]).forEach(c => p.ring(c, 0.04, 'accent', 1.5, true));
};

/** An ice cube. */
export const iceCube: Glyph = p => {
  p.line([[-0.7, -0.4], [0.3, -0.4], [0.3, 0.6], [-0.7, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.7, -0.4], [-0.3, -0.8], [0.7, -0.8], [0.3, -0.4]], 'ink', 2.5, true, 'tint');
  p.line([[0.3, 0.6], [0.7, 0.2], [0.7, -0.8]], 'ink', 2.5);
  p.line([[-0.5, -0.2], [-0.5, 0.2]], 'grid', 2);
};

/** A balloon on a string. */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.3], 0.55, 0, 360, 18, 0.7), 'ink', 3, true, 'glow');
  p.line([[-0.08, 0.42], [0.08, 0.42], [0, 0.5]], 'ink', 2, true);
  p.line([[0, 0.5], [0.1, 0.7], [-0.05, 0.85], [0.05, 1]], 'ink', 1.5);
};

/** A flat tray. */
export const tray: Glyph = p => {
  p.line([[-1, -0.15], [1, -0.15], [0.85, 0.2], [-0.85, 0.2]], 'ink', 3, true, 'grid');
};

/** A shoe, toe at the right. */
export const shoe: Glyph = p => {
  p.line([[-0.9, 0.4], [-0.9, -0.4], [-0.4, -0.4], [-0.2, 0], [0.6, 0.05], [0.95, 0.3], [0.95, 0.4]], 'ink', 3, true, 'accent');
  p.line([[-0.9, 0.4], [0.95, 0.4]], 'ink', 4);
};

/** Wisps of smoke or steam rising from (x, y); grey for smoke, tint for steam. */
export function wisps(d: Draw, x: number, y: number, o: { at?: number; role?: 'grid' | 'ink'; h?: number } = {}): void {
  const h = o.h ?? 50;
  [-12, 0, 12].forEach((dx, i) => {
    const pts: Pt[] = [0, 1, 2, 3, 4].map(k => [x + dx + (k % 2 === 0 ? -4 : 4), y - (k * h) / 4]);
    d.path(pts, { role: o.role ?? 'grid', stroke: 2.5, at: (o.at ?? d.t) + i * 0.1 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 11 (Making Things).

/** A clay piggy bank (gullak): a round pot with a coin slot on top. */
export const gullak: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 22, 0.8), 'accent', 3, true, 'accent');
  p.line([[-0.2, -0.82], [0.2, -0.82], [0.2, -0.66], [-0.2, -0.66]], 'ink', 2, true, 'tint');
  p.line([[-0.25, -0.73], [0.25, -0.73]], 'ink', 2.5);
  p.line(arc([0, 0.15], 0.5, 200, 340, 8, 0.2), 'tint', 2);
  p.line(arc([0, 0.4], 0.5, 200, 340, 8, 0.2), 'tint', 2);
};

/** A clay cup (kulhad), wider at the top. */
export const kulhad: Glyph = p => {
  p.line([[-0.7, -0.8], [0.7, -0.8], [0.45, 0.9], [-0.45, 0.9]], 'accent', 3, true, 'accent');
  p.line(arc([0, -0.8], 0.7, 0, 360, 16, 0.12), 'accent', 2.5, true, 'tint');
};

/** A lump of clay. */
export const clayLump: Glyph = p => {
  p.line([[-0.9, 0.6], [-0.7, -0.1], [-0.2, -0.5], [0.4, -0.45], [0.85, 0], [0.9, 0.6]], 'accent', 3, true, 'accent');
  p.line([[-0.5, 0.2], [-0.2, 0]], 'tint', 2);
};

/** A sieve (net): a ring with a mesh. */
export const sieve: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3);
  for (let i = -3; i <= 3; i++) {
    const t = i * 0.25;
    const h = Math.sqrt(Math.max(0, 0.81 - t * t));
    p.line([[t, -h], [t, h]], 'grid', 1.5);
    p.line([[-h, t], [h, t]], 'grid', 1.5);
  }
};

/** A neem leaf: a stalk with pairs of narrow leaflets (a pattern). */
export const neemLeaf: Glyph = p => {
  p.line([[0, 1], [0, -1]], 'ink', 2);
  for (let i = 0; i < 5; i++) {
    const y = 0.7 - i * 0.36;
    p.line([[0, y], [-0.25, y - 0.12], [-0.6, y - 0.22], [-0.3, y - 0.02]], 'primary', 2, true, 'primary');
    p.line([[0, y], [0.25, y - 0.12], [0.6, y - 0.22], [0.3, y - 0.02]], 'primary', 2, true, 'primary');
  }
  p.line([[0, -1], [-0.12, -0.8], [0, -0.55], [0.12, -0.8]], 'primary', 2, true, 'primary');
};

/** A brick, seen from the side. */
export const brick: Glyph = p => {
  p.line([[-1, -0.45], [1, -0.45], [1, 0.45], [-1, 0.45]], 'accent', 3, true, 'accent');
  p.line([[-0.8, -0.2], [-0.5, -0.2]], 'ink', 1.5);
  p.line([[0.3, 0.15], [0.7, 0.15]], 'ink', 1.5);
};

/** An empty brick mould: an open box with two handles. */
export const brickMould: Glyph = p => {
  p.line([[-0.8, -0.4], [0.8, -0.4], [0.8, 0.4], [-0.8, 0.4]], 'ink', 3.5, true);
  p.line([[-0.8, 0], [-1, 0]], 'ink', 4);
  p.line([[0.8, 0], [1, 0]], 'ink', 4);
};

/** A safety helmet with a chin strap. */
export const helmet: Glyph = p => {
  p.line([...arc([0, 0.2], 0.8, 180, 360, 14, 0.75), [0.8, 0.2], [-0.8, 0.2]], 'ink', 3, true, 'glow');
  p.line([[-1, 0.2], [1, 0.2]], 'ink', 4);
  p.line([[0, -0.55], [0, 0.2]], 'ink', 2);
  p.line([[-0.6, 0.2], [-0.3, 0.75], [0.3, 0.75], [0.6, 0.2]], 'accent', 2.5);
};

/** A safety vest with two bright bands. */
export const vest: Glyph = p => {
  p.line([[-0.35, -1], [-0.15, -0.5], [0.15, -0.5], [0.35, -1], [0.8, -0.8], [0.7, 1], [-0.7, 1], [-0.8, -0.8]], 'ink', 3, true, 'glow');
  p.line([[-0.75, 0.1], [0.75, 0.1]], 'accent', 4);
  p.line([[-0.73, 0.5], [0.73, 0.5]], 'accent', 4);
  p.line([[0, -0.5], [0, 1]], 'ink', 1.5);
};

/** A sturdy work boot, toe at the right. */
export const boot: Glyph = p => {
  p.line([[-0.7, -0.9], [-0.1, -0.9], [-0.1, 0], [0.6, 0.1], [0.95, 0.4], [0.95, 0.7], [-0.7, 0.7]], 'ink', 3, true, 'accent');
  p.line([[-0.75, 0.85], [1, 0.85]], 'ink', 5);
  [-0.6, -0.35].forEach(y => p.line([[-0.55, y], [-0.25, y]], 'ink', 2));
};

/** A potter's stone wheel on the ground at (x, 196) with a pot taking shape on it; spin arrows from `at`. */
export function potterWheel(d: Draw, x: number, o: { at?: number; pot?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.poly(arc([x, 186], 40, 0, 360, 24, 9), { stroke: 3, fill: 'grid', fillOpacity: 0.9, at });
  d.poly([[x - 40, 186], [x - 40, 194], [x + 40, 194], [x + 40, 186]], { stroke: 2.5, fill: 'grid', fillOpacity: 0.9, at });
  if (o.pot !== false) {
    d.poly([[x - 12, 182], [x - 18, 168], [x - 12, 152], [x - 8, 146], [x + 8, 146], [x + 12, 152], [x + 18, 168], [x + 12, 182]], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.6, at: at + 0.2 });
  }
  d.path(arc([x, 186], 52, 200, 330, 10, 14), { role: 'accent', stroke: 2, at: at + 0.4 });
  d.path([[x + 38, 170], [x + 46, 175], [x + 40, 182]], { role: 'accent', stroke: 2, at: at + 0.4 });
}

/** A potter's kiln: a big dome oven on the ground at x with fire inside. */
export function kiln(d: Draw, x: number, o: { at?: number; w?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 60;
  d.poly([[x - w, 196], ...arc([x, 196], w, 180, 360, 20, w * 0.9), [x + w, 196]], { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 0.3, at });
  d.poly([[x - 18, 196], ...arc([x, 196], 18, 180, 360, 10, 20), [x + 18, 196]], { stroke: 2.5, fill: 'ink', fillOpacity: 0.15, at: at + 0.1 });
  [-8, 0, 8].forEach((dx, i) => d.poly([[x + dx - 5, 196], [x + dx, 180 - (i % 2) * 6], [x + dx + 5, 196]], { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 1, at: at + 0.3 + i * 0.05 }));
}

// ---------------------------------------------------------------------------------------------------
// Chapter 12 (Taking Charge of Waste).

/** A dustbin with a lid; `kind` sets the fill: green (primary) or blue. The palette has no blue, so the blue bin is
 *  drawn grey with a wavy band and must always carry a "Blue" label. Foot on y = 1. */
export function dustbin(kind: 'green' | 'blue'): Glyph {
  return p => {
    p.line([[-0.7, -0.6], [0.7, -0.6], [0.55, 1], [-0.55, 1]], 'ink', 3, true, kind === 'green' ? 'primary' : 'grid');
    p.line([[-0.85, -0.6], [0.85, -0.6], [0.8, -0.8], [-0.8, -0.8]], 'ink', 3, true, kind === 'green' ? 'primary' : 'grid');
    p.line([[-0.15, -0.8], [-0.15, -0.95], [0.15, -0.95], [0.15, -0.8]], 'ink', 2.5);
    if (kind === 'blue') p.line([[-0.6, 0.1], [-0.3, 0], [0, 0.1], [0.3, 0], [0.6, 0.1]], 'ink', 2.5);
    else p.line([[-0.2, 0.3], [0, 0], [0.2, 0.3], [0, 0.6], [-0.2, 0.3]], 'tint', 2.5);
  };
}

/** A tin can. */
export const tinCan: Glyph = p => {
  p.line([[-0.5, -0.8], [0.5, -0.8], [0.5, 0.8], [-0.5, 0.8]], 'ink', 3, true, 'grid');
  p.line(arc([0, -0.8], 0.5, 0, 360, 14, 0.12), 'ink', 2, true, 'tint');
  p.line([[-0.5, -0.2], [0.5, -0.2]], 'accent', 2);
  p.line([[-0.5, 0.3], [0.5, 0.3]], 'accent', 2);
};

/** A crumpled plastic wrapper. */
export const wrapper: Glyph = p => {
  p.line([[-0.8, -0.3], [-0.5, -0.5], [0.5, -0.5], [0.8, -0.3], [0.8, 0.3], [0.5, 0.5], [-0.5, 0.5], [-0.8, 0.3]], 'ink', 2.5, true, 'glow');
  p.line([[-1, -0.4], [-0.8, -0.3]], 'ink', 2);
  p.line([[-1, 0.4], [-0.8, 0.3]], 'ink', 2);
  p.line([[1, -0.4], [0.8, -0.3]], 'ink', 2);
  p.line([[1, 0.4], [0.8, 0.3]], 'ink', 2);
  p.line([[-0.3, -0.2], [0.1, 0.2], [0.35, -0.1]], 'accent', 2);
};

/** An old battery cell. */
export const battery: Glyph = p => {
  p.line([[-0.35, -0.8], [0.35, -0.8], [0.35, 0.9], [-0.35, 0.9]], 'ink', 3, true, 'accent');
  p.line([[-0.12, -0.8], [-0.12, -1], [0.12, -1], [0.12, -0.8]], 'ink', 2.5, true, 'grid');
  p.line([[-0.35, -0.4], [0.35, -0.4]], 'ink', 2);
};

/** A mosquito: a thin body, long legs, two wings and a long beak. */
export const mosquito: Glyph = p => {
  p.line([[-0.6, 0.1], [0.3, -0.05]], 'ink', 3);
  p.ring([0.4, -0.08], 0.1, 'ink', 2, true);
  p.line([[0.48, -0.08], [0.95, 0.05]], 'ink', 1.5);
  p.line(arc([-0.1, -0.35], 0.3, 0, 360, 10, 0.15), 'ink', 1.5, true, 'tint');
  p.line(arc([0.1, -0.4], 0.28, 0, 360, 10, 0.14), 'ink', 1.5, true, 'tint');
  [-0.3, 0, 0.2].forEach(x => {
    p.line([[x, 0.02], [x - 0.2, 0.5], [x - 0.3, 0.8]], 'ink', 1.2);
  });
};

/** A cloth bag with two handles. */
export const clothBag: Glyph = p => {
  p.line([[-0.7, -0.3], [0.7, -0.3], [0.7, 1], [-0.7, 1]], 'primary', 3, true, 'tint');
  p.line(arc([-0.3, -0.3], 0.22, 180, 360, 8), 'primary', 2.5);
  p.line(arc([0.3, -0.3], 0.22, 180, 360, 8), 'primary', 2.5);
  p.line([[-0.7, 0.3], [0.7, 0.3]], 'accent', 3);
  p.line([[-0.7, 0.5], [0.7, 0.5]], 'accent', 3);
};

/** A patchwork quilt from old sarees. */
export const quilt: Glyph = p => {
  p.line([[-1, -0.7], [1, -0.7], [1, 0.7], [-1, 0.7]], 'ink', 3, true, 'tint');
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 4; c++)
      if ((r + c) % 2 === 0) p.line([[-1 + c * 0.5, -0.7 + r * 0.7], [-0.5 + c * 0.5, -0.7 + r * 0.7], [-0.5 + c * 0.5, r * 0.7], [-1 + c * 0.5, r * 0.7]], 'accent', 1.5, true, 'accent');
  p.line([[-1, 0], [1, 0]], 'ink', 1.5);
};

/** A folded newspaper with lines of print. */
export const newspaper: Glyph = p => {
  p.line([[-0.9, -0.7], [0.9, -0.7], [0.9, 0.7], [-0.9, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.7, -0.45], [0.7, -0.45]], 'ink', 4);
  [-0.15, 0.05, 0.25, 0.45].forEach(y => {
    p.line([[-0.7, y], [-0.1, y]], 'grid', 2);
    p.line([[0.1, y], [0.7, y]], 'grid', 2);
  });
};

/** A gift box wrapped in newspaper, with a ribbon. */
export const giftBox: Glyph = p => {
  newspaper(p);
  p.line([[0, -0.7], [0, 0.7]], 'accent', 4);
  p.line([[-0.9, 0], [0.9, 0]], 'accent', 4);
  p.line([[0, -0.7], [-0.35, -1], [-0.1, -0.7]], 'accent', 2.5, true);
  p.line([[0, -0.7], [0.35, -1], [0.1, -0.7]], 'accent', 2.5, true);
};

/** A steel or copper water bottle (refillable). */
export const metalBottle: Glyph = p => {
  p.line([[-0.35, -0.55], [-0.2, -0.75], [0.2, -0.75], [0.35, -0.55], [0.35, 1], [-0.35, 1]], 'ink', 3, true, 'grid');
  p.line([[-0.2, -0.75], [-0.2, -1], [0.2, -1], [0.2, -0.75]], 'ink', 2.5, true, 'accent');
  p.line([[-0.2, -0.3], [-0.2, 0.7]], 'tint', 2);
};

/** A paper bag folded from newspaper. */
export const paperBag: Glyph = p => {
  p.line([[-0.6, -0.6], [0.6, -0.6], [0.7, 1], [-0.7, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.6], [-0.4, -0.8], [0.4, -0.8], [0.6, -0.6]], 'ink', 2);
  [-0.2, 0.15, 0.5].forEach(y => p.line([[-0.45, y], [0.45, y]], 'grid', 2));
};

/** A broken egg shell. */
export const eggShell: Glyph = p => {
  p.line([...arc([0, 0.1], 0.7, 0, 180, 12, 0.6), [-0.7, 0.1], [-0.45, -0.15], [-0.2, 0.05], [0.05, -0.2], [0.3, 0.05], [0.55, -0.15], [0.7, 0.1]], 'ink', 2.5, true, 'tint');
};

/** A heap of mixed garbage on the ground at x (bottom at y = 196). */
export function garbagePile(d: Draw, x: number, o: { at?: number; w?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 60;
  d.poly([[x - w, 196], [x - w * 0.6, 196 - w * 0.4], [x - w * 0.1, 196 - w * 0.55], [x + w * 0.4, 196 - w * 0.45], [x + w, 196]], { role: 'ink', stroke: 2.5, fill: 'grid', fillOpacity: 0.9, at });
  glyph(d, tinCan, { at: [x - w * 0.45, 196 - w * 0.4], size: w * 0.16, start: at + 0.1, rotate: 70 });
  glyph(d, wrapper, { at: [x + w * 0.1, 196 - w * 0.5], size: w * 0.18, start: at + 0.15 });
  glyph(d, peel, { at: [x + w * 0.55, 196 - w * 0.22], size: w * 0.14, start: at + 0.2 });
  d.line([x - w * 0.1, 196 - w * 0.2], [x + w * 0.25, 196 - w * 0.25], { stroke: 3, at: at + 0.2 });
}
