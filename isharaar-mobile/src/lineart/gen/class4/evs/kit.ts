/**
 * Drawing helpers for Class 4 EVS (Our Wondrous World / हमारा अद्भुत संसार) picture lessons and chapter games.
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no shared kit file is changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts.
 */
import type { Check } from '@/lineart/lessons/types';
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, person, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A quick check with the right answer placed at `slot` among the wrong ones. */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** A label (size 14 unless given) centred on `p`; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

type SidePose = Parameters<typeof person>[1]['pose'];

/** A named person standing on the ground line at `x`, with the name under the feet. */
export function named(
  d: Draw,
  x: number,
  name: Bi,
  o: { look?: PersonLook; height?: number; at?: number; facing?: 'left' | 'right'; pose?: SidePose; y?: number; labelY?: number; holding?: Parameters<typeof person>[1]['holding'] } = {},
): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  person(d, { at: [x, y], look: o.look ?? 'boy', height: o.height ?? 90, start: at, facing: o.facing, pose: o.pose, holding: o.holding });
  d.text([x, o.labelY ?? y + 20], name, { size: 13, at: at + 0.3 });
}

/** Draws a glyph with a label under it. */
export function labelled(d: Draw, g: Glyph, at: Pt, size: number, text: Bi, o: { start?: number; textSize?: number; gap?: number; standing?: boolean; role?: Opts['role'] } = {}): void {
  const start = o.start ?? d.t;
  glyph(d, g, { at, size, start, standing: o.standing, role: o.role });
  d.text([at[0], at[1] + (o.standing ? 0 : size) + (o.gap ?? 16)], text, { size: o.textSize ?? 13, at: start + 0.3 });
}

/** A speech box (what someone says or signs) with a tail pointing at `tail`. */
export function speech(d: Draw, c: Pt, w: number, text: Bi, tail: Pt, o: { at?: number; size?: number; h?: number } = {}): void {
  const at = o.at ?? d.t;
  const h = o.h ?? 26;
  const x0 = c[0] - w / 2;
  const x1 = c[0] + w / 2;
  const y0 = c[1] - h / 2;
  const y1 = c[1] + h / 2;
  d.rect([x0, y0], [x1, y1], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.5, at, r: 6 });
  const bx = Math.max(x0 + 8, Math.min(x1 - 8, tail[0]));
  const by = tail[1] > y1 ? y1 : y0;
  d.path([[bx - 5, by], tail, [bx + 5, by]], { role: 'primary', stroke: 2, at, dur: 0.2 });
  d.text([c[0], c[1] + 5], text, { size: o.size ?? 13, at: at + 0.15 });
}

/** A framed panel (a small picture card) from `a` to `b`. */
export function panel(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.rect(a, b, { stroke: 2, role: 'grid', r: 6, ...o });
}

/** A tick (a "yes" mark that is a shape, not only a colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (a "no" mark). */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 7, c[1] - 7], [c[0] + 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o });
  d.line([c[0] + 7, c[1] - 7], [c[0] - 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o });
}

/** An arrow from `a` to `b` with a small head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const l: Pt = [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)];
  const r: Pt = [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)];
  d.line(a, b, { stroke: 2.5, ...o, at });
  d.path([l, b, r], { stroke: 2.5, ...o, at: at + 0.1 });
}

/** A young plant (a sapling): a stem with two leaves, standing on y at x. */
export function sapling(d: Draw, x: number, h: number, o: { at?: number; y?: number } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  d.line([x, y], [x, y - h], { role: 'primary', stroke: 3, at });
  d.poly([[x, y - h * 0.7], [x - h * 0.5, y - h * 0.95], [x - h * 0.55, y - h * 0.7]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at });
  d.poly([[x, y - h * 0.85], [x + h * 0.5, y - h * 1.1], [x + h * 0.55, y - h * 0.85]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at });
}

/** A building with a flat roof, a door and a sign board on top. */
export function building(d: Draw, x: number, w: number, h: number, sign: Bi, o: { at?: number; y?: number; size?: number; mark?: 'plus' | 'star' | 'none' } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  d.rect([x - w / 2, y - h], [x + w / 2, y], { stroke: 2.5, at });
  d.rect([x - 9, y - 30], [x + 9, y], { stroke: 2, at });
  d.rect([x - w / 2 + 8, y - h + 12], [x - w / 2 + 24, y - h + 28], { stroke: 1.5, at });
  d.rect([x + w / 2 - 24, y - h + 12], [x + w / 2 - 8, y - h + 28], { stroke: 1.5, at });
  if (o.mark === 'plus') {
    const c: Pt = [x, y - h + 20];
    d.line([c[0] - 7, c[1]], [c[0] + 7, c[1]], { role: 'accent', stroke: 4, at });
    d.line([c[0], c[1] - 7], [c[0], c[1] + 7], { role: 'accent', stroke: 4, at });
  } else if (o.mark === 'star') {
    const c: Pt = [x, y - h + 20];
    d.poly(
      Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? 8 : 3.5;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
      }),
      { role: 'accent', stroke: 2, at },
    );
  }
  d.text([x, y - h - 8], sign, { size: o.size ?? 13, at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 1 (Living Together): the park, tools, the bridge, ants and bees, the feast, the Bhela Ghar.

/** A wide banyan tree standing on y = 1: a broad crown, a trunk and prop roots only at the edges (room to sit under). */
export const wideBanyan: Glyph = p => {
  p.line([[-0.12, 1], [-0.1, -0.2], [0.1, -0.2], [0.12, 1]], 'ink', 3);
  p.line([...arc([-0.55, -0.45], 0.45, 150, 280, 8), ...arc([0, -0.65], 0.5, 210, 330, 8), ...arc([0.55, -0.45], 0.45, 260, 390, 8), [0.9, -0.2], [-0.9, -0.2]], 'primary', 3, true, 'primary');
  [-0.88, -0.78, 0.78, 0.88].forEach(x => p.line([[x, -0.2], [x, 0.98]], 'primary', 2));
};

/** A park bench, side view, standing on y = 1. */
export const bench: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2]], 'ink', 3.5);
  p.line([[-1, -0.5], [1, -0.5]], 'ink', 3);
  p.line([[-0.85, -0.5], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.5], [0.85, 1]], 'ink', 3);
  p.line([[-1, -0.15], [1, -0.15]], 'ink', 1.5);
};

/** A street light standing on y = 1, its lamp at the top left, with rays when `lit`. */
export function streetLight(lit: boolean): Glyph {
  return p => {
    p.line([[0.3, 1], [0.3, -0.85], [-0.3, -0.85]], 'ink', 3);
    p.line([[-0.55, -0.85], [-0.05, -0.85], [-0.15, -0.6], [-0.45, -0.6]], 'ink', 2.5, true, lit ? 'accent' : undefined);
    if (lit) {
      [-0.6, -0.3, 0].forEach(x => p.line([[-0.3 + x * 0.2, -0.5], [-0.3 + x * 0.9, -0.15]], 'accent', 2));
    }
  };
}

/** A hammer. */
export const hammer: Glyph = p => {
  p.line([[-0.7, 0.9], [0.35, -0.45]], 'accent', 3.5);
  p.line([[0.05, -0.75], [0.75, -0.2], [0.6, 0], [-0.1, -0.55]], 'ink', 3, true, 'ink');
};

/** A hand saw. */
export const saw: Glyph = p => {
  p.line([[-1, -0.3], [0.5, -0.3], [0.5, 0.25], [-1, 0.05]], 'ink', 2.5, true);
  for (let i = 0; i < 8; i++) {
    const x = -0.95 + i * 0.18;
    p.line([[x, 0.05 + (x + 1) * 0.13], [x + 0.09, 0.13 + (x + 1) * 0.13]], 'ink', 1.5);
  }
  p.line([[0.5, -0.4], [0.95, -0.4], [0.95, 0.35], [0.5, 0.35]], 'accent', 3, true);
};

/** A pair of pliers. */
export const pliers: Glyph = p => {
  p.line([[-0.95, -0.25], [0, 0]], 'ink', 3);
  p.line([[-0.95, 0.25], [0, 0]], 'ink', 3);
  p.ring([0, 0], 0.1, 'ink', 2);
  p.line([[0, 0], [0.95, -0.45]], 'accent', 4);
  p.line([[0, 0], [0.95, 0.45]], 'accent', 4);
};

/** A broom (झाड़ू). */
export const broom: Glyph = p => {
  p.line([[0.8, -1], [-0.1, 0.25]], 'ink', 3);
  p.line([[-0.1, 0.25], [-0.55, 1], [0.25, 0.75]], 'accent', 2.5, true);
  [-0.35, -0.2, -0.05, 0.1].forEach(x => p.line([[-0.1, 0.3], [x, 0.9]], 'accent', 1.5));
};

/** A trowel (कन्नी). */
export const trowel: Glyph = p => {
  p.line([[-0.2, 0.1], [0.9, -0.1], [0.3, 0.9]], 'ink', 3, true, 'grid');
  p.line([[-0.2, 0.1], [-0.55, -0.35]], 'ink', 2.5);
  p.line([[-0.55, -0.35], [-0.95, -0.85]], 'accent', 4.5);
};

/** A watering can. */
export const wateringCan: Glyph = p => {
  p.line([[-0.6, -0.3], [0.3, -0.3], [0.3, 0.8], [-0.6, 0.8]], 'ink', 3, true);
  p.line([[0.3, 0.3], [0.95, -0.5]], 'ink', 3);
  p.line([[0.85, -0.65], [1, -0.4]], 'ink', 3);
  p.line(arc([-0.15, -0.3], 0.35, 180, 360, 8), 'ink', 2.5);
};

/** A microphone on a short stand. */
export const microphone: Glyph = p => {
  p.line(arc([0, -0.55], 0.3, 0, 360, 12, 0.4), 'ink', 3, true, 'grid');
  p.line([[0, -0.15], [0, 0.6]], 'ink', 3);
  p.line(arc([0, -0.4], 0.45, 20, 160, 8), 'ink', 2);
  p.line([[-0.4, 0.6], [0.4, 0.6]], 'ink', 3);
};

/** A big cooking pot on a fire. */
export const bigPot: Glyph = p => {
  p.line([[-0.85, -0.5], [0.85, -0.5], [0.7, 0.45], [-0.7, 0.45]], 'ink', 3, true);
  p.line([[-1, -0.5], [1, -0.5]], 'ink', 3.5);
  p.line([[-0.5, 0.65], [-0.3, 0.95], [-0.1, 0.65], [0.1, 0.95], [0.3, 0.65], [0.5, 0.95]], 'accent', 2.5);
  [-0.3, 0.2].forEach(x => p.line([[x, -0.65], [x + 0.1, -0.8], [x, -0.95]], 'grid', 2));
};

/** A banana leaf (a plate for a feast) with food on it. */
export const leafPlate: Glyph = p => {
  p.line([[-1, 0], ...arc([0, 0], 1, 180, 360, 12, 0.45).slice(1), ...arc([0, 0], 1, 0, 180, 12, 0.45).slice(1)], 'primary', 2.5, true, 'primary');
  p.line([[-0.95, 0], [0.95, 0]], 'primary', 1.5);
  p.ring([-0.35, -0.12], 0.14, 'accent', 2, true);
  p.ring([0.25, 0.1], 0.16, 'ink', 2);
};

/** A sack of grain. */
export const sack: Glyph = p => {
  p.line([[-0.55, -0.6], [0.55, -0.6], [0.75, 0.9], [-0.75, 0.9]], 'ink', 3, true);
  p.line([[-0.45, -0.75], [0, -0.6], [0.45, -0.75]], 'ink', 2.5);
  ([[-0.2, 0.2], [0.15, 0.35], [0, 0]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** A bamboo pole (a stalk with nodes). */
export const bamboo: Glyph = p => {
  p.line([[-0.12, 1], [-0.12, -1]], 'primary', 3);
  p.line([[0.12, 1], [0.12, -1]], 'primary', 3);
  [-0.55, 0, 0.55].forEach(y => p.line([[-0.18, y], [0.18, y]], 'primary', 2.5));
};

/** A big stone. */
export const stone: Glyph = p => {
  p.line([[-0.9, 0.5], [-0.6, -0.3], [0, -0.6], [0.7, -0.35], [0.95, 0.5]], 'ink', 3, true, 'grid');
};

/** Water flowing in a river band from x0 to x1 between y0 and y1 (wavy lines), higher when `flood`. */
export function riverBand(d: Draw, x0: number, x1: number, y0: number, y1: number, o: { at?: number; rows?: number } = {}): void {
  const at = o.at ?? d.t;
  const rows = o.rows ?? 3;
  for (let r = 0; r < rows; r++) {
    const y = y0 + ((r + 0.5) * (y1 - y0)) / rows;
    const pts: Pt[] = [];
    for (let x = x0; x <= x1; x += 8) {
      pts.push([x, y + (Math.floor((x - x0) / 8) % 2 === 0 ? -3 : 3)]);
    }
    d.path(pts, { role: 'primary', stroke: 2, at: at + r * 0.1 });
  }
}

/** A side view of a bamboo-and-stone bridge from `a` to `b` (deck y), posts down to `bed`. */
export function bridge(d: Draw, x0: number, x1: number, y: number, bed: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x0, y - 6], [x1, y], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.25, at });
  for (let x = x0 + 10; x < x1; x += 14) {
    d.line([x, y - 6], [x, y], { stroke: 1.2, role: 'accent', at });
  }
  [x0 + 30, (x0 + x1) / 2, x1 - 30].forEach((x, i) => {
    d.line([x, y], [x, bed - 10], { stroke: 3, at: at + 0.2 + i * 0.1 });
    d.poly([[x - 14, bed], [x - 10, bed - 12], [x, bed - 16], [x + 10, bed - 12], [x + 14, bed]], { stroke: 2, fill: 'grid', fillOpacity: 0.4, at: at + 0.2 + i * 0.1 });
  });
}

/** An ant hill cut open: a mound with rooms and tunnels under the ground line y. */
export function antHill(d: Draw, x: number, y: number, o: { at?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  d.path([[x - 140, y], [x - 44, y], ...arcPts([x, y], 44, 180, 360, 12, 30), [x + 44, y], [x + 140, y]], { stroke: 3, at });
  const rooms: Pt[] = [
    [x - 84, y + 34],
    [x + 84, y + 34],
    [x, y + 46],
  ];
  d.path([[x, y - 26], [x, y + 28]], { stroke: 2.5, at });
  d.path([[x - 18, y + 42], [x - 64, y + 36]], { stroke: 2.5, at });
  d.path([[x + 18, y + 42], [x + 64, y + 36]], { stroke: 2.5, at });
  rooms.forEach(c => d.circle(c, 18, { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at }));
  return rooms;
}

function arcPts(c: Pt, r: number, a0: number, a1: number, n: number, ry: number): Pt[] {
  return arc(c, r, a0, a1, n, ry);
}

/** A bee seen from above: a striped body with two wings. */
export const bee: Glyph = p => {
  p.line(arc([0, 0.2], 0.5, 0, 360, 14, 0.75), 'ink', 2.5, true, 'accent');
  [0, 0.35].forEach(y => p.line([[-0.45, y], [0.45, y]], 'ink', 2));
  p.line(arc([-0.6, -0.35], 0.4, 0, 360, 10, 0.3), 'ink', 1.5, true);
  p.line(arc([0.6, -0.35], 0.4, 0, 360, 10, 0.3), 'ink', 1.5, true);
  p.ring([0, -0.65], 0.2, 'ink', 2, true);
};

/** A beehive hanging from a branch: rows of hexagon cells. */
export const hive: Glyph = p => {
  p.line([[-1, -0.95], [1, -0.95]], 'ink', 3.5);
  p.line([[-0.1, -0.95], ...arc([0, 0.05], 0.75, 270 - 40, 270 + 360 - 40, 16, 0.9).slice(1)], 'ink', 3, true, 'accent');
  const hex = (c: Pt, r: number): Pt[] => Array.from({ length: 6 }, (_, i) => [c[0] + r * Math.cos((i * Math.PI) / 3), c[1] + r * Math.sin((i * Math.PI) / 3)] as Pt);
  ([[-0.3, -0.1], [0.05, 0.1], [0.4, -0.1], [-0.3, 0.3], [0.05, 0.5], [0.4, 0.3], [0.05, -0.3]] as Pt[]).forEach(c => p.line(hex(c, 0.17), 'ink', 1.5, true));
};

/** A tall Bhela Ghar (a hut of bamboo poles and hay), standing on y = 1. */
export const bhelaGhar: Glyph = p => {
  p.line([[-0.75, 1], [0, -1], [0.75, 1]], 'ink', 3, true, 'accent');
  p.line([[-0.45, 0.2], [0.45, 0.2]], 'ink', 2);
  p.line([[-0.6, 0.6], [0.6, 0.6]], 'ink', 2);
  [-0.4, -0.2, 0, 0.2, 0.4].forEach(x => p.line([[x * 0.3, -0.6], [x, 0.95]], 'accent', 1.5));
  p.line([[-0.2, 1], [-0.2, 0.7], [0.2, 0.7], [0.2, 1]], 'ink', 2.5);
};

/** A stalk of grain (paddy or wheat) standing on y = 1. */
export const grainStalk: Glyph = p => {
  p.line([[0, 1], [0, -0.6]], 'primary', 2.5);
  p.line([[0, 0.3], [-0.45, -0.2]], 'primary', 2);
  p.line([[0, 0.5], [0.45, 0]], 'primary', 2);
  [-0.9, -0.7, -0.5].forEach((y, i) => {
    p.line(arc([-0.12, y + 0.1], 0.1, 0, 360, 8, 0.16), 'accent', 2, true, 'accent');
    p.line(arc([0.12, y + 0.18 + i * 0.01], 0.1, 0, 360, 8, 0.16), 'accent', 2, true, 'accent');
  });
};

/** A sickle. */
export const sickle: Glyph = p => {
  p.line(arc([0.1, -0.1], 0.7, 200, 380, 12), 'ink', 3);
  p.line([[-0.55, 0.15], [-0.85, 0.85]], 'accent', 4);
};

/** A letter box (post box) standing on y = 1. */
export const letterBox: Glyph = p => {
  p.line([[-0.45, 1], [-0.45, -0.5], ...arc([0, -0.5], 0.45, 180, 360, 10).slice(1), [0.45, 1]], 'accent', 3, true);
  p.line([[-0.25, -0.35], [0.25, -0.35]], 'ink', 3);
  p.line([[-0.45, 0.85], [0.45, 0.85]], 'ink', 2);
};

/** An envelope (a letter). */
export const envelope: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 'ink', 2.5, true);
  p.line([[-1, -0.6], [0, 0.1], [1, -0.6]], 'ink', 2);
  p.line([[0.55, -0.45], [0.85, -0.45], [0.85, -0.15], [0.55, -0.15]], 'accent', 2, true);
};

/** A bus stop: a shelter with a sign post, standing on the ground at x. */
export function busStop(d: Draw, x: number, o: { at?: number; y?: number; sign?: Bi } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  d.line([x - 40, y], [x - 40, y - 96], { stroke: 3, at });
  d.line([x + 40, y], [x + 40, y - 96], { stroke: 3, at });
  d.path([[x - 50, y - 90], [x - 46, y - 104], [x + 46, y - 104], [x + 50, y - 90]], { stroke: 3, role: 'accent', at });
  d.line([x - 34, y - 26], [x + 34, y - 26], { stroke: 3, at });
  d.line([x + 64, y], [x + 64, y - 90], { stroke: 2.5, at: at + 0.2 });
  d.circle([x + 64, y - 108], 18, { stroke: 2.5, role: 'accent', at: at + 0.2 });
  d.text([x + 64, y - 103], o.sign ?? cap('BUS', 'बस'), { size: 12, at: at + 0.3 });
}

/** A market stall: a counter with an awning and goods on it. */
export function stall(d: Draw, x: number, y: number, w: number, o: { at?: number; goods?: 'fruit' | 'veg' | 'cloth' } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x - w / 2, y - 40], [x + w / 2, y], { stroke: 2.5, at });
  d.path([[x - w / 2 - 6, y - 70], [x - w / 2, y - 86], [x + w / 2, y - 86], [x + w / 2 + 6, y - 70]], { stroke: 2.5, role: 'accent', at });
  d.line([x - w / 2 - 6, y - 70], [x + w / 2 + 6, y - 70], { stroke: 2.5, role: 'accent', at });
  d.line([x - w / 2 + 2, y - 70], [x - w / 2 + 2, y - 40], { stroke: 2, at });
  d.line([x + w / 2 - 2, y - 70], [x + w / 2 - 2, y - 40], { stroke: 2, at });
  const n = Math.max(2, Math.floor(w / 18));
  for (let i = 0; i < n; i++) {
    const cx = x - w / 2 + ((i + 0.5) * w) / n;
    if (o.goods === 'cloth') {
      d.rect([cx - 6, y - 52], [cx + 6, y - 40], { stroke: 1.5, role: i % 2 ? 'primary' : 'accent', at: at + 0.2 });
    } else {
      d.circle([cx, y - 46], 6, { stroke: 1.5, role: o.goods === 'veg' ? 'primary' : 'accent', fill: o.goods === 'veg' ? 'primary' : 'accent', fillOpacity: 0.4, at: at + 0.2 });
    }
  }
}

/** A swing on a frame, standing on the ground at x. */
export function swing(d: Draw, x: number, o: { at?: number; y?: number; h?: number; w?: number } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  const h = o.h ?? 90;
  const w = o.w ?? 40;
  d.line([x - w, y], [x - w + 10, y - h], { stroke: 2.5, at });
  d.line([x + w, y], [x + w - 10, y - h], { stroke: 2.5, at });
  d.line([x - w + 4, y - h], [x + w - 4, y - h], { stroke: 3, at });
  d.line([x - 10, y - h], [x - 12, y - 34], { stroke: 1.6, at });
  d.line([x + 10, y - h], [x + 12, y - 34], { stroke: 1.6, at });
  d.rect([x - 18, y - 34], [x + 18, y - 29], { stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at });
}

/** A slide (side view) standing on the ground at x (ladder on the left). */
export function slide(d: Draw, x: number, o: { at?: number; y?: number } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  d.line([x, y], [x, y - 70], { at, stroke: 2.5 });
  d.line([x + 12, y], [x + 12, y - 70], { at, stroke: 2.5 });
  for (let k = 1; k < 5; k++) {
    d.line([x, y - k * 14], [x + 12, y - k * 14], { at, stroke: 1.5 });
  }
  d.path([[x + 12, y - 70], [x + 24, y - 70], [x + 72, y - 6], [x + 84, y - 6]], { at, stroke: 3 });
}

/** A day calendar strip: boxes numbered `from`..`to`, all in `role`. Returns the box centres. */
export function dayStrip(d: Draw, x0: number, y: number, from: number, to: number, o: { at?: number; w?: number; every?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const w = o.w ?? 30;
  const out: Pt[] = [];
  for (let n = from; n <= to; n++) {
    const i = n - from;
    const x = x0 + i * (w + 4);
    const t = at + i * (o.every ?? 0.2);
    d.rect([x, y], [x + w, y + w], { stroke: 2, role: 'primary', fill: 'primary', fillOpacity: 0.15, at: t });
    d.text([x + w / 2, y + w / 2 + 5], String(n), { size: 14, at: t });
    out.push([x + w / 2, y + w / 2]);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Chapter 2 (Exploring Our Neighbourhood): messages, metro and flyover, bank, barter, maps.

/** A rock with carved pictures (an old way to leave a message). */
export const carvedRock: Glyph = p => {
  p.line([[-1, 0.8], [-0.85, -0.3], [-0.3, -0.85], [0.5, -0.8], [0.95, -0.1], [1, 0.8]], 'ink', 3, true, 'grid');
  p.ring([-0.45, -0.25], 0.12, 'accent', 2);
  p.line([[-0.45, -0.13], [-0.45, 0.25], [-0.6, 0.5]], 'accent', 2);
  p.line([[-0.45, 0.25], [-0.3, 0.5]], 'accent', 2);
  p.line([[-0.62, 0], [-0.28, 0]], 'accent', 2);
  p.line([[0.1, 0.3], [0.35, -0.1], [0.6, 0.3]], 'accent', 2, true);
  p.line([[0.2, 0.5], [0.7, 0.5]], 'accent', 2);
};

/** A radio set. */
export const radio: Glyph = p => {
  p.line([[-1, -0.45], [1, -0.45], [1, 0.75], [-1, 0.75]], 'ink', 3, true);
  p.ring([-0.45, 0.15], 0.35, 'ink', 2);
  [0.25, 0.45, 0.65].forEach(x => p.line([[x, -0.2], [x, 0.5]], 'grid', 1.5));
  p.line([[0.4, -0.45], [0.85, -1]], 'ink', 2);
};

/** A television set on short legs. */
export const tv: Glyph = p => {
  p.line([[-1, -0.75], [1, -0.75], [1, 0.6], [-1, 0.6]], 'ink', 3, true);
  p.line([[-0.8, -0.55], [0.8, -0.55], [0.8, 0.4], [-0.8, 0.4]], 'grid', 2, true);
  p.line([[-0.6, 0.6], [-0.75, 0.95]], 'ink', 2.5);
  p.line([[0.6, 0.6], [0.75, 0.95]], 'ink', 2.5);
};

/** A mobile phone with a speech mark on its screen. */
export const mobile: Glyph = p => {
  p.line([[-0.5, -1], [0.5, -1], [0.5, 1], [-0.5, 1]], 'ink', 3, true);
  p.line([[-0.38, -0.78], [0.38, -0.78], [0.38, 0.62], [-0.38, 0.62]], 'grid', 2, true);
  p.line([[-0.25, -0.45], [0.25, -0.45], [0.25, -0.1], [-0.05, -0.1], [-0.2, 0.05], [-0.15, -0.1], [-0.25, -0.1]], 'primary', 2, true);
  p.ring([0, 0.81], 0.08, 'ink', 2);
};

/** A desktop computer. */
export const computer: Glyph = p => {
  p.line([[-1, -0.8], [1, -0.8], [1, 0.4], [-1, 0.4]], 'ink', 3, true);
  p.line([[-0.82, -0.62], [0.82, -0.62], [0.82, 0.22], [-0.82, 0.22]], 'grid', 2, true);
  p.line([[0, 0.4], [0, 0.7]], 'ink', 3);
  p.line([[-0.45, 0.75], [0.45, 0.75]], 'ink', 3);
  p.line([[-0.9, 0.95], [0.9, 0.95]], 'ink', 2);
};

/** An ATM machine standing on y = 1, with a screen, keys and a slot. */
export const atm: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1], [0.6, -1], [0.6, 1]], 'ink', 3, true);
  p.line([[-0.4, -0.8], [0.4, -0.8], [0.4, -0.3], [-0.4, -0.3]], 'grid', 2, true);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      p.ring([-0.25 + c * 0.25, -0.05 + r * 0.2], 0.06, 'ink', 1.5);
    }
  }
  p.line([[-0.35, 0.6], [0.35, 0.6]], 'accent', 3);
};

/** A piggy bank (गुल्लक) with a coin slot. */
export const piggyBank: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 18, 0.62), 'ink', 3, true, 'accent');
  p.line([[-0.2, -0.5], [0.2, -0.5]], 'ink', 3);
  p.ring([0.95, 0.05], 0.15, 'ink', 2);
  p.line([[-0.5, 0.65], [-0.5, 0.95]], 'ink', 3);
  p.line([[0.45, 0.65], [0.45, 0.95]], 'ink', 3);
  p.ring([0.45, -0.1], 0.06, 'ink', 2, true);
};

/** A coin with ₹ on it. */
export const coin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3);
  p.text([0, 0.3], '₹', 16, 'ink');
};

/** A milk can. */
export const milkCan: Glyph = p => {
  p.line([[-0.45, -0.55], [-0.6, -0.2], [-0.6, 0.95], [0.6, 0.95], [0.6, -0.2], [0.45, -0.55]], 'ink', 3, true);
  p.line([[-0.35, -0.55], [-0.35, -0.85], [0.35, -0.85], [0.35, -0.55]], 'ink', 2.5);
  p.line([[-0.6, 0.2], [0.6, 0.2]], 'ink', 1.5);
};

/** A flyover: a raised road on pillars from x0 to x1 at height `deck`, over a road on `y`. */
export function flyover(d: Draw, x0: number, x1: number, deck: number, y: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.line([16, y], [304, y], { stroke: 2.5, at });
  d.line([16, y - 22], [304, y - 22], { stroke: 2, role: 'grid', at });
  d.path([[x0 - 40, y - 22], [x0, deck], [x1, deck], [x1 + 40, y - 22]], { stroke: 3, at: at + 0.2 });
  d.path([[x0 - 34, y - 30], [x0 + 4, deck - 10], [x1 - 4, deck - 10], [x1 + 34, y - 30]], { stroke: 2, at: at + 0.2 });
  [x0 + 30, (x0 + x1) / 2, x1 - 30].forEach(x => d.rect([x - 5, deck], [x + 5, y - 22], { stroke: 2, at: at + 0.4 }));
}

/** A banner on two poles with a sign. */
export function banner(d: Draw, x: number, y: number, w: number, text: Bi, o: { at?: number; ground?: number } = {}): void {
  const at = o.at ?? d.t;
  const foot = o.ground ?? y + 60;
  d.line([x - w / 2, foot], [x - w / 2, y - 14], { stroke: 2.5, at });
  d.line([x + w / 2, foot], [x + w / 2, y - 14], { stroke: 2.5, at });
  d.rect([x - w / 2, y - 14], [x + w / 2, y + 14], { stroke: 2.5, role: 'accent', fill: 'tint', fillOpacity: 0.6, at });
  d.text([x, y + 5], text, { size: 13, at: at + 0.2 });
}

/** An eye (for the eye camp): an almond shape with an iris. */
export const eye: Glyph = p => {
  p.line([[-1, 0], ...arc([0, 0.9], 1.35, 222, 318, 10).slice(1), [1, 0], ...arc([0, -0.9], 1.35, 42, 138, 10).slice(1)], 'ink', 3, true);
  p.ring([0, 0], 0.32, 'ink', 2.5, true);
};

/** Four direction letters around a centre: N up, E right, S down, W left (both languages). */
export const DIRECTIONS = {
  N: cap('North', 'उत्तर'),
  E: cap('East', 'पूर्व'),
  S: cap('South', 'दक्षिण'),
  W: cap('West', 'पश्चिम'),
} as const;

/** A direction cross: arrows from `c` to N, E, S, W with the words at the ends. */
export function directionCross(d: Draw, c: Pt, r: number, o: { at?: number; size?: number } = {}): void {
  const at = o.at ?? d.t;
  const size = o.size ?? 13;
  arrow(d, c, [c[0], c[1] - r], { at });
  arrow(d, c, [c[0] + r, c[1]], { at: at + 0.3 });
  arrow(d, c, [c[0], c[1] + r], { at: at + 0.6 });
  arrow(d, c, [c[0] - r, c[1]], { at: at + 0.9 });
  d.text([c[0], c[1] - r - 6], DIRECTIONS.N, { size, at });
  d.text([c[0] + r + 6, c[1] + 5], DIRECTIONS.E, { size, anchor: 'start', at: at + 0.3 });
  d.text([c[0], c[1] + r + 16], DIRECTIONS.S, { size, at: at + 0.6 });
  d.text([c[0] - r - 6, c[1] + 5], DIRECTIONS.W, { size, anchor: 'end', at: at + 0.9 });
}
