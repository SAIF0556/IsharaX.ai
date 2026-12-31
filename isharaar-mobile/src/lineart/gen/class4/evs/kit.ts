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

// ---------------------------------------------------------------------------------------------------
// Chapter 3 (Nature Trail): forest animals, birds and beaks, water animals, insects, leaves.

/** An open jeep facing right with its wheels on `y`. */
export function jeep(d: Draw, x: number, y: number, o: { at?: number; w?: number; move?: Opts['move'] } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 90;
  const k = { stroke: 2.5, at, move: o.move };
  d.rect([x - w / 2, y - 30], [x + w / 2, y - 8], k);
  d.path([[x - w / 2 + 8, y - 30], [x - w / 2 + 8, y - 52], [x + w / 6, y - 52], [x + w / 6, y - 30]], k);
  d.path([[x + w / 6, y - 30], [x + w / 2 - 10, y - 46]], k);
  d.circle([x - w / 3, y - 6], 9, k);
  d.circle([x + w / 3, y - 6], 9, k);
}

/** A gaur (Indian bison) standing on y = 1: a heavy body with a shoulder hump and short horns. */
export const gaur: Glyph = p => {
  p.line([[-0.85, -0.05], [-0.6, -0.4], [-0.1, -0.5], [0.35, -0.65], [0.6, -0.45], [0.95, -0.35], [1, 0], [0.75, 0.1], [0.55, 0.15], [0.5, 0.35], [-0.8, 0.35], [-0.95, 0.1]], 'ink', 3, true, 'tint');
  p.line([[0.8, -0.38], [0.86, -0.6], [0.74, -0.68]], 'ink', 2.5);
  p.ring([0.82, -0.18], 0.04, 'ink', 2, true);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.33], [x, 1]], 'ink', 3));
  p.line([[-0.95, 0.05], [-1, 0.45]], 'ink', 2);
};

/** A deer standing on y = 1, with antlers. */
export const deer: Glyph = p => {
  p.line([[-0.7, -0.1], [0.45, -0.15], [0.55, 0.15], [-0.7, 0.2]], 'ink', 3, true);
  p.line([[0.45, -0.15], [0.65, -0.5], [0.95, -0.45], [0.72, -0.3]], 'ink', 3);
  p.line([[0.66, -0.5], [0.55, -0.85], [0.4, -1]], 'ink', 2);
  p.line([[0.58, -0.78], [0.75, -0.95]], 'ink', 2);
  p.ring([0.8, -0.42], 0.03, 'ink', 2, true);
  [-0.6, -0.45, 0.3, 0.45].forEach(x => p.line([[x, 0.18], [x, 1]], 'ink', 2.5));
  p.line([[-0.7, -0.05], [-0.85, -0.2]], 'ink', 2.5);
};

/** A rabbit sitting on y = 1, facing right, with long ears. */
export const rabbit: Glyph = p => {
  p.line(arc([-0.1, 0.45], 0.6, 0, 360, 16, 0.5), 'ink', 3, true);
  p.ring([0.55, 0.05], 0.28, 'ink', 3);
  p.line([[0.45, -0.2], [0.3, -0.95], [0.5, -0.9], [0.6, -0.22]], 'ink', 2.5, true);
  p.ring([0.65, 0], 0.04, 'ink', 2, true);
  p.ring([-0.72, 0.4], 0.12, 'ink', 2);
  p.line([[0.2, 0.95], [0.45, 0.95]], 'ink', 3);
};

/** A hoof print (two halves) and a paw print (pad and four toes). */
export const hoofPrint: Glyph = p => {
  p.line([[-0.1, -0.8], [-0.55, -0.4], [-0.6, 0.5], [-0.1, 0.8]], 'ink', 3, true, 'grid');
  p.line([[0.1, -0.8], [0.55, -0.4], [0.6, 0.5], [0.1, 0.8]], 'ink', 3, true, 'grid');
};
export const pawPrint: Glyph = p => {
  p.line(arc([0, 0.35], 0.5, 0, 360, 14, 0.4), 'ink', 3, true, 'grid');
  ([[-0.6, -0.25], [-0.22, -0.6], [0.22, -0.6], [0.6, -0.25]] as Pt[]).forEach(c => p.ring(c, 0.17, 'ink', 2.5));
};

/** A branch across the bottom of the unit box (for perching birds). */
const branch = (p: Parameters<Glyph>[0]) => p.line([[-1, 0.8], [1, 0.72]], 'ink', 3);

/** A hornbill on a branch: long tail, big curved beak with a horn-like casque on top. */
export const hornbill: Glyph = p => {
  branch(p);
  p.line(arc([-0.1, 0.15], 0.42, 0, 360, 16, 0.32), 'ink', 3, true);
  p.line([[-0.45, 0.25], [-0.95, 0.75], [-0.8, 0.8], [-0.35, 0.4]], 'ink', 2.5, true);
  p.ring([0.3, -0.25], 0.2, 'ink', 3);
  p.ring([0.35, -0.3], 0.04, 'ink', 2, true);
  p.line([[0.48, -0.32], [0.95, -0.05], [0.5, -0.17]], 'accent', 3, true);
  p.line([[0.42, -0.42], [0.75, -0.38], [0.8, -0.26], [0.5, -0.33]], 'accent', 2.5, true);
  p.line([[0, 0.45], [0, 0.75]], 'ink', 2);
};

/** An owl on a branch: round body, big eyes, ear tufts. */
export const owl: Glyph = p => {
  branch(p);
  p.line(arc([0, 0.1], 0.5, 0, 360, 16, 0.62), 'ink', 3, true);
  p.line([[-0.42, -0.28], [-0.48, -0.62], [-0.2, -0.42]], 'ink', 2.5);
  p.line([[0.42, -0.28], [0.48, -0.62], [0.2, -0.42]], 'ink', 2.5);
  p.ring([-0.2, -0.18], 0.16, 'ink', 2.5);
  p.ring([0.2, -0.18], 0.16, 'ink', 2.5);
  p.ring([-0.2, -0.18], 0.05, 'ink', 2, true);
  p.ring([0.2, -0.18], 0.05, 'ink', 2, true);
  p.line([[-0.06, 0], [0, 0.12], [0.06, 0]], 'accent', 2.5, true);
};

/** A peacock standing on y = 1 with its tail spread in a fan. */
export const peacock: Glyph = p => {
  p.line(arc([-0.1, 0.25], 0.95, 180, 360, 14), 'primary', 2.5);
  [200, 225, 250, 275, 300, 325, 350].forEach(a => {
    const r = (a * Math.PI) / 180;
    const c: Pt = [-0.1 + 0.78 * Math.cos(r), 0.25 + 0.78 * Math.sin(r)];
    p.line([[-0.1, 0.3], c], 'primary', 1.5);
    p.ring(c, 0.09, 'accent', 2);
  });
  p.line(arc([0.1, 0.45], 0.28, 0, 360, 12, 0.2), 'ink', 3, true, 'tint');
  p.line([[0.3, 0.35], [0.38, -0.05]], 'ink', 3);
  p.ring([0.42, -0.12], 0.1, 'ink', 3);
  p.line([[0.42, -0.22], [0.4, -0.38]], 'ink', 1.5);
  p.line([[0.05, 0.62], [0.05, 1]], 'ink', 2.5);
  p.line([[0.2, 0.62], [0.2, 1]], 'ink', 2.5);
};

/** A bird's head facing right with a beak of the given shape: a hooked eagle beak, a long thin sunbird beak or a short strong sparrow beak. */
export function birdHead(beak: 'hook' | 'long' | 'short'): Glyph {
  return p => {
    p.ring([-0.25, 0], 0.55, 'ink', 3);
    p.ring([-0.05, -0.15], 0.07, 'ink', 2, true);
    p.line([[-0.6, 0.45], [-0.75, 0.95]], 'ink', 3);
    p.line([[0.05, 0.5], [0.15, 0.95]], 'ink', 3);
    if (beak === 'hook') p.line([[0.27, -0.2], [0.75, -0.12], [0.85, 0.15], [0.7, 0.3], [0.68, 0.12], [0.27, 0.15]], 'accent', 3, true);
    else if (beak === 'long') p.line([[0.28, -0.08], [0.7, 0.05], [1, 0.35], [0.65, 0.12], [0.28, 0.06]], 'accent', 2.5, true);
    else p.line([[0.28, -0.15], [0.55, 0], [0.28, 0.15]], 'accent', 3, true);
  };
}

/** A sharp curved claw (talon) of a bird of prey. */
export const claw: Glyph = p => {
  p.line([[0, -1], [0, -0.1]], 'ink', 3);
  p.line([[0, -0.1], [-0.55, 0.25], [-0.75, 0.55], [-0.7, 0.8], [-0.55, 0.85]], 'ink', 3);
  p.line([[0, -0.1], [0, 0.45], [-0.05, 0.75], [0.1, 0.9]], 'ink', 3);
  p.line([[0, -0.1], [0.55, 0.25], [0.75, 0.55], [0.72, 0.8], [0.56, 0.86]], 'ink', 3);
  p.line([[0, -0.15], [-0.35, -0.45], [-0.5, -0.4]], 'ink', 3);
};

/** A big squirrel with a bushy tail, standing on y = 1 and facing right. */
export const squirrel: Glyph = p => {
  p.line(arc([0.1, 0.45], 0.42, 0, 360, 14, 0.38), 'ink', 3, true, 'tint');
  p.ring([0.55, 0.05], 0.22, 'ink', 3);
  p.ring([0.62, 0], 0.04, 'ink', 2, true);
  p.line([[0.48, -0.15], [0.45, -0.32], [0.58, -0.2]], 'ink', 2);
  p.line([[-0.3, 0.6], [-0.75, 0.4], [-0.9, -0.1], [-0.7, -0.6], [-0.3, -0.75], [-0.25, -0.45], [-0.5, -0.3], [-0.55, 0.05], [-0.25, 0.35]], 'accent', 3, true);
  p.line([[0.1, 0.8], [0.1, 1]], 'ink', 2.5);
  p.line([[0.35, 0.78], [0.42, 1]], 'ink', 2.5);
};

/** The face of a spectacled monkey: pale rings round the eyes look like spectacles. */
export const spectacledMonkey: Glyph = p => {
  p.ring([0, 0], 0.85, 'ink', 3);
  p.ring([-0.32, -0.15], 0.26, 'ink', 3, false);
  p.ring([0.32, -0.15], 0.26, 'ink', 3, false);
  p.line([[-0.06, -0.15], [0.06, -0.15]], 'ink', 2.5);
  p.ring([-0.32, -0.15], 0.07, 'ink', 2, true);
  p.ring([0.32, -0.15], 0.07, 'ink', 2, true);
  p.line(arc([0, 0.3], 0.3, 20, 160, 8, 0.15), 'ink', 2.5);
  p.ring([-0.95, -0.05], 0.15, 'ink', 2.5);
  p.ring([0.95, -0.05], 0.15, 'ink', 2.5);
};

/** A crab: round body, legs on both sides, two claws. */
export const crab: Glyph = p => {
  p.line(arc([0, 0.2], 0.55, 0, 360, 16, 0.35), 'ink', 3, true, 'tint');
  [-1, 1].forEach(s => {
    [0.1, 0.3, 0.5].forEach(y => p.line([[s * 0.5, y], [s * 0.85, y + 0.25], [s * 0.95, y + 0.5]], 'ink', 2));
    p.line([[s * 0.35, -0.05], [s * 0.55, -0.5]], 'ink', 2.5);
    p.line([[s * 0.55, -0.5], [s * 0.4, -0.85], [s * 0.6, -0.7], [s * 0.75, -0.85], [s * 0.55, -0.5]], 'ink', 2.5, true);
  });
  p.ring([-0.15, -0.12], 0.06, 'ink', 2, true);
  p.ring([0.15, -0.12], 0.06, 'ink', 2, true);
};

/** A turtle seen from the side: a domed shell, head and flippers. */
export const turtle: Glyph = p => {
  p.line([...arc([0, 0.25], 0.75, 180, 360, 14, 0.6), [0.75, 0.25], [-0.75, 0.25]], 'ink', 3, true, 'tint');
  p.line([[-0.4, 0.25], [-0.25, -0.15], [0.25, -0.15], [0.4, 0.25]], 'ink', 1.5);
  p.line([[0, -0.35], [0, -0.15]], 'ink', 1.5);
  p.line([[0.72, 0.12], [0.95, 0.05], [1, 0.25], [0.75, 0.3]], 'ink', 2.5, true);
  p.ring([0.9, 0.12], 0.03, 'ink', 2, true);
  p.line([[0.4, 0.28], [0.55, 0.6], [0.3, 0.5]], 'ink', 2.5, true);
  p.line([[-0.45, 0.28], [-0.6, 0.6], [-0.3, 0.5]], 'ink', 2.5, true);
};

/** A gharial: a long body and tail with a long, thin snout. */
export const gharial: Glyph = p => {
  p.line([[-1, 0.15], [-0.4, -0.05], [0.25, -0.1], [0.4, 0], [0.98, 0.0], [1, 0.08], [0.4, 0.12], [0.2, 0.2], [-0.4, 0.2]], 'ink', 2.5, true, 'tint');
  p.ring([0.95, 0.04], 0.06, 'ink', 2);
  p.ring([0.32, -0.04], 0.03, 'ink', 2, true);
  [-0.3, 0.05].forEach(x => p.line([[x, 0.2], [x - 0.08, 0.38]], 'ink', 2.5));
  [-0.8, -0.6, -0.4, -0.2, 0].forEach(x => p.line([[x, -0.02], [x + 0.06, -0.12]], 'ink', 1.5));
};

/** A grasshopper facing right: head, body, six legs (big back legs), two feelers and wings. */
export const grasshopper: Glyph = p => {
  p.line(arc([-0.15, 0.1], 0.65, 0, 360, 16, 0.18), 'ink', 3, true, 'tint');
  p.ring([0.62, 0.02], 0.17, 'ink', 3);
  p.ring([0.66, -0.02], 0.04, 'ink', 2, true);
  p.line([[0.66, -0.13], [0.9, -0.7]], 'ink', 1.8);
  p.line([[0.6, -0.14], [0.65, -0.75]], 'ink', 1.8);
  p.line([[-0.6, -0.05], [0.25, -0.12], [-0.1, -0.2]], 'primary', 2);
  p.line([[0.35, 0.22], [0.45, 0.5]], 'ink', 2);
  p.line([[0.15, 0.25], [0.15, 0.55]], 'ink', 2);
  p.line([[-0.05, 0.12], [-0.35, -0.42], [-0.8, 0.5]], 'ink', 2.5);
  p.line([[0.4, 0.22], [0.55, 0.5]], 'grid', 1.5);
};

/** A crayon. */
export const crayon: Glyph = p => {
  p.line([[-0.25, 1], [-0.25, -0.5], [0, -1], [0.25, -0.5], [0.25, 1]], 'ink', 3, true, 'accent');
  p.line([[-0.25, -0.2], [0.25, -0.2]], 'ink', 1.5);
  p.line([[-0.25, 0.7], [0.25, 0.7]], 'ink', 1.5);
};

/** A web of life: names round a circle joined by threads. `links` pairs indices; `gone` marks a removed one (dashed). */
export function lifeWeb(d: Draw, names: readonly Bi[], links: ReadonlyArray<readonly [number, number]>, o: { at?: number; c?: Pt; r?: number; gone?: number; every?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const c = o.c ?? [160, 120];
  const r = o.r ?? 84;
  const every = o.every ?? 0.3;
  const pts = names.map((_, i): Pt => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / names.length;
    return [c[0] + r * 1.35 * Math.cos(a), c[1] + r * Math.sin(a)];
  });
  links.forEach(([a, b], i) => {
    const pa = pts[a];
    const pb = pts[b];
    if (!pa || !pb) return;
    const broken = o.gone !== undefined && (a === o.gone || b === o.gone);
    d.line(pa, pb, { stroke: 2, role: broken ? 'grid' : 'accent', dash: broken, at: at + 0.4 + i * every });
  });
  names.forEach((n, i) => {
    const p = pts[i] ?? c;
    const gone = i === o.gone;
    d.rect([p[0] - 34, p[1] - 12], [p[0] + 34, p[1] + 12], { stroke: 2, role: gone ? 'grid' : 'primary', fill: 'tint', fillOpacity: 1, dash: gone, at });
    d.text([p[0], p[1] + 5], n, { size: 12, at });
  });
  return pts;
}

// ---------------------------------------------------------------------------------------------------
// Chapter 4 (Growing up with Nature): Palash, village houses, natural colours, storing grain, care for nature.

/** A Palash tree standing on y = 1: a bare trunk with clusters of flame-like flowers. */
export const palashTree: Glyph = p => {
  p.line([[0, 1], [0, -0.1]], 'ink', 4);
  p.line([[0, 0.1], [-0.5, -0.4]], 'ink', 3);
  p.line([[0, 0], [0.55, -0.45]], 'ink', 3);
  p.line([[0, -0.1], [0.05, -0.6]], 'ink', 3);
  ([[-0.55, -0.5], [-0.3, -0.75], [0.05, -0.8], [0.4, -0.7], [0.62, -0.5], [-0.7, -0.2], [0.72, -0.2]] as Pt[]).forEach(c => {
    p.line([[c[0] - 0.08, c[1] + 0.1], [c[0], c[1] - 0.14], [c[0] + 0.08, c[1] + 0.1]], 'accent', 2.5, true, 'accent');
  });
};

/** A village house of clay and hay standing on y = 1, with a painted pattern on its wall. */
export const clayHouse: Glyph = p => {
  p.line([[-0.85, 1], [-0.85, -0.15], [0.85, -0.15], [0.85, 1]], 'ink', 3, false);
  p.line([[-1, -0.1], [0, -0.85], [1, -0.1]], 'ink', 3, true, 'tint');
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, -0.1 - (0.6 - Math.abs(x)) * 0.9], [x + 0.08, -0.12]], 'grid', 1.5));
  p.line([[-0.2, 1], [-0.2, 0.45], [0.2, 0.45], [0.2, 1]], 'ink', 2.5);
  [-0.6, 0.5].forEach(x => {
    p.ring([x, 0.35], 0.12, 'ink', 1.5);
    [0, 60, 120, 180, 240, 300].forEach(a => {
      const r = (a * Math.PI) / 180;
      p.ring([x + 0.2 * Math.cos(r), 0.35 + 0.2 * Math.sin(r)], 0.04, 'ink', 1.5, true);
    });
  });
};

/** A Gond-style deer: its body filled with lines and dots, the way Gond artists pattern their animals. */
export const gondDeer: Glyph = p => {
  p.line([[-0.75, -0.1], [0.4, -0.2], [0.55, 0.2], [-0.7, 0.25]], 'ink', 3, true);
  for (let i = 0; i < 7; i++) {
    const x = -0.6 + i * 0.17;
    p.line([[x, -0.1], [x + 0.03, 0.2]], 'accent', 1.5);
  }
  ([[-0.5, 0.05], [-0.15, 0.05], [0.2, 0.0]] as Pt[]).forEach(c => p.ring(c, 0.04, 'primary', 2, true));
  p.line([[0.4, -0.2], [0.6, -0.55], [0.9, -0.5], [0.68, -0.35]], 'ink', 3);
  p.line([[0.62, -0.55], [0.5, -0.9]], 'ink', 2);
  p.line([[0.66, -0.58], [0.8, -0.92]], 'ink', 2);
  [-0.6, -0.45, 0.3, 0.45].forEach(x => p.line([[x, 0.23], [x, 0.95]], 'ink', 2.5));
};

/** An earthen pot for storing grain, lined with neem leaves at its mouth. */
export const grainPot: Glyph = p => {
  p.line([[-0.35, -0.75], [-0.75, -0.2], [-0.7, 0.6], [-0.35, 0.95], [0.35, 0.95], [0.7, 0.6], [0.75, -0.2], [0.35, -0.75]], 'ink', 3, true, 'tint');
  p.line([[-0.42, -0.75], [0.42, -0.75]], 'ink', 3);
  [-0.3, 0, 0.3].forEach(x => p.line([[x - 0.12, -0.75], [x, -1], [x + 0.12, -0.75]], 'primary', 2, true, 'primary'));
};

/** A bamboo basket coated with cow dung on the outside (the coat is the shaded band). */
export const grainBasket: Glyph = p => {
  p.line([[-0.85, -0.5], [-0.6, 0.9], [0.6, 0.9], [0.85, -0.5]], 'ink', 3, true, 'grid');
  [-0.2, 0.2, 0.55].forEach(y => p.line([[-0.85 + (y + 0.5) * 0.18, y], [0.85 - (y + 0.5) * 0.18, y]], 'ink', 1.5));
  p.line(arc([0, -0.5], 0.85, 180, 360, 10, 0.18), 'ink', 2.5);
  ([[-0.3, -0.62], [0, -0.66], [0.3, -0.62]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** A tumri: a container made from a dried bottle gourd, with a stopper. */
export const tumri: Glyph = p => {
  p.line([...arc([0, 0.45], 0.55, -60, 240, 14), [-0.15, -0.3], [-0.15, -0.65], [0.15, -0.65], [0.15, -0.3]], 'ink', 3, true, 'tint');
  p.ring([0, -0.1], 0.25, 'ink', 2.5);
  p.line([[-0.1, -0.65], [-0.1, -0.85], [0.1, -0.85], [0.1, -0.65]], 'ink', 2.5, true, 'accent');
};

/** A first-aid box with a plus sign. */
export const firstAidBox: Glyph = p => {
  p.line([[-0.95, -0.55], [0.95, -0.55], [0.95, 0.8], [-0.95, 0.8]], 'ink', 3, true);
  p.line([[-0.35, -0.55], [-0.35, -0.8], [0.35, -0.8], [0.35, -0.55]], 'ink', 3);
  p.line([[-0.12, -0.25], [0.12, -0.25], [0.12, 0], [0.37, 0], [0.37, 0.25], [0.12, 0.25], [0.12, 0.5], [-0.12, 0.5], [-0.12, 0.25], [-0.37, 0.25], [-0.37, 0], [-0.12, 0]], 'accent', 2.5, true, 'accent');
};

/** A string of lights hanging between two points, each bulb a small ring. */
export function lights(d: Draw, a: Pt, b: Pt, n: number, o: { at?: number; sag?: number } = {}): void {
  const at = o.at ?? d.t;
  const sag = o.sag ?? 18;
  const pts = Array.from({ length: n + 2 }, (_, i): Pt => {
    const t = i / (n + 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)];
  });
  d.path(pts, { stroke: 1.5, at });
  pts.slice(1, -1).forEach((c, i) => d.circle([c[0], c[1] + 6], 4, { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.6, at: at + 0.2 + i * 0.08 }));
}

/** A cotton boll: fluffy rings on a short stalk. */
export const cotton: Glyph = p => {
  ([[-0.35, -0.1], [0.35, -0.1], [0, -0.45], [0, 0.15]] as Pt[]).forEach(c => p.ring(c, 0.35, 'ink', 2.5));
  p.line([[0, 0.5], [0, 1]], 'primary', 3);
  p.line([[-0.3, 0.45], [0, 0.6], [0.3, 0.45]], 'primary', 2.5);
};

/** A plastic bag. */
export const plasticBag: Glyph = p => {
  p.line([[-0.7, 0.95], [-0.75, -0.3], [-0.45, -0.45], [-0.35, -0.95], [-0.15, -0.95], [-0.15, -0.45], [0.15, -0.45], [0.15, -0.95], [0.35, -0.95], [0.45, -0.45], [0.75, -0.3], [0.7, 0.95]], 'ink', 2.5, true);
};

/** A small dish of water and grain for birds. */
export const birdDish: Glyph = p => {
  p.line(arc([0, 0.2], 0.9, 0, 180, 10, 0.55), 'ink', 3, true, 'tint');
  p.line([[-0.9, 0.2], [0.9, 0.2]], 'ink', 3);
  p.line(arc([-0.35, 0.2], 0.3, 200, 340, 6, 0.08), 'primary', 2);
  ([[0.3, 0.12], [0.45, 0.08], [0.6, 0.12]] as Pt[]).forEach(c => p.ring(c, 0.05, 'accent', 2, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5 (Food for Health): plates, dishes, food groups, cooking.

/** A round plate (thali) seen from above, with small bowls round the edge. */
export const thali: Glyph = p => {
  p.ring([0, 0], 0.95, 'ink', 3);
  p.ring([0, 0], 0.82, 'grid', 1.5);
  ([[-0.45, -0.4], [0.05, -0.55], [0.5, -0.35]] as Pt[]).forEach(c => p.ring(c, 0.2, 'ink', 2.5));
  p.line(arc([0.25, 0.4], 0.3, 0, 360, 12, 0.2), 'accent', 2.5, true, 'accent');
  p.ring([-0.45, 0.25], 0.18, 'ink', 2);
};

/** A flat round roti. */
export const roti: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 360, 18, 0.45), 'ink', 3, true, 'accent');
  ([[-0.35, -0.05], [0.2, 0.1], [0.45, -0.12]] as Pt[]).forEach(c => p.ring(c, 0.06, 'ink', 1.5, true));
};

/** A bowl of food seen from the side, with steam. */
export const hotBowl: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 180, 10), 'ink', 3, true, 'tint');
  p.line(arc([0, 0], 0.8, 180, 360, 8, 0.18), 'accent', 2.5);
  [-0.3, 0.05, 0.4].forEach(x => p.line([[x, -0.25], [x - 0.1, -0.5], [x + 0.05, -0.75]], 'grid', 2));
};

/** A packet of chips. */
export const chips: Glyph = p => {
  p.line([[-0.6, -0.95], [0.6, -0.95], [0.5, -0.8], [0.62, 0.8], [0.5, 0.95], [-0.5, 0.95], [-0.62, 0.8], [-0.5, -0.8]], 'ink', 3, true, 'tint');
  p.line(arc([0, 0], 0.3, 0, 360, 10, 0.22), 'accent', 2.5);
  p.line([[-0.5, -0.65], [0.5, -0.65]], 'ink', 1.5);
};

/** A burger. */
export const burger: Glyph = p => {
  p.line([[-0.9, -0.1], ...arc([0, -0.1], 0.9, 180, 360, 10).slice(1)], 'ink', 3, true, 'accent');
  p.line([[-0.95, 0.05], [0.95, 0.05]], 'primary', 3);
  p.line([[-0.9, 0.2], [0.9, 0.2], [0.9, 0.35], [-0.9, 0.35]], 'ink', 2.5, true);
  p.line([[-0.85, 0.5], [0.85, 0.5], [0.7, 0.75], [-0.7, 0.75]], 'ink', 3, true, 'accent');
};

/** A soft-drink can. */
export const softDrink: Glyph = p => {
  p.line([[-0.45, -0.85], [0.45, -0.85], [0.5, -0.7], [0.5, 0.75], [0.45, 0.9], [-0.45, 0.9], [-0.5, 0.75], [-0.5, -0.7]], 'ink', 3, true);
  p.line([[-0.5, -0.2], [0.5, 0.1]], 'accent', 2);
  p.line([[0.1, -0.85], [0.2, -1]], 'ink', 2);
};

/** A watermelon slice. */
export const watermelon: Glyph = p => {
  p.line(arc([0, -0.2], 1, 0, 180, 12), 'primary', 3, true, 'tint');
  p.line(arc([0, -0.2], 0.8, 0, 180, 10), 'ink', 1.5);
  ([[-0.4, 0.15], [0, 0.3], [0.4, 0.15], [-0.15, 0.0], [0.2, 0.05]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 2, true));
};

/** A cucumber. */
export const cucumber: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 18, 0.28), 'primary', 3, true);
  ([[-0.5, -0.05], [-0.15, 0.08], [0.2, -0.06], [0.55, 0.06]] as Pt[]).forEach(c => p.ring(c, 0.04, 'primary', 2, true));
};

/** A deep frying pan (kadhai) with oil. */
export const kadhai: Glyph = p => {
  p.line(arc([0, -0.2], 0.9, 0, 180, 10, 0.75), 'ink', 3, true);
  p.line([[-0.9, -0.2], [-1, -0.32]], 'ink', 3);
  p.line([[0.9, -0.2], [1, -0.32]], 'ink', 3);
  p.line(arc([0, -0.05], 0.7, 200, 340, 8, 0.1), 'accent', 2);
};

/** A steamer: a pot with a perforated plate and rising steam. */
export const steamer: Glyph = p => {
  p.line([[-0.75, -0.2], [-0.75, 0.9], [0.75, 0.9], [0.75, -0.2]], 'ink', 3, true, 'tint');
  p.line([[-0.75, 0.25], [0.75, 0.25]], 'ink', 1.5);
  [-0.45, -0.15, 0.15, 0.45].forEach(x => p.ring([x, 0.25], 0.04, 'ink', 1.5, true));
  p.line([[-0.85, -0.2], [0.85, -0.2]], 'ink', 3);
  [-0.35, 0, 0.35].forEach(x => p.line([[x, -0.3], [x - 0.12, -0.6], [x + 0.05, -0.95]], 'grid', 2));
};

/** A chef's hat. */
export const chefHat: Glyph = p => {
  p.line([[-0.5, 0.9], [-0.5, 0.2], ...arc([-0.45, -0.15], 0.4, 120, 300, 8).slice(2), ...arc([0, -0.45], 0.42, 180, 360, 8).slice(1), ...arc([0.45, -0.15], 0.4, 240, 420, 8).slice(1, -1), [0.5, 0.2], [0.5, 0.9]], 'ink', 3, true);
  p.line([[-0.5, 0.45], [0.5, 0.45]], 'ink', 2);
};

/** A food label: a jar with a tag. */
export const labelledJar: Glyph = p => {
  p.line([[-0.6, -0.55], [-0.7, -0.35], [-0.7, 0.9], [0.7, 0.9], [0.7, -0.35], [0.6, -0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.55], [-0.6, -0.85], [0.6, -0.85], [0.6, -0.55]], 'ink', 3, true, 'accent');
  p.line([[-0.55, -0.1], [0.55, -0.1], [0.55, 0.55], [-0.55, 0.55]], 'ink', 2, true);
  [0.08, 0.22, 0.38].forEach(y => p.line([[-0.4, y], [0.4, y]], 'grid', 1.5));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6 (Happy and Healthy Living): faces, sleep, a skipping rope.

/** A round face: 'happy' smiles, 'sad' frowns, 'sleepy' has closed eyes. The mouth shape carries the mood, not colour. */
export function face(d: Draw, c: Pt, r: number, mood: 'happy' | 'sad' | 'sleepy', o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { stroke: 2.5, at });
  const ey = c[1] - r * 0.25;
  [-1, 1].forEach(s => {
    const e: Pt = [c[0] + s * r * 0.35, ey];
    if (mood === 'sleepy') d.line([e[0] - r * 0.15, e[1]], [e[0] + r * 0.15, e[1]], { stroke: 2, at: at + 0.1 });
    else d.circle(e, Math.max(2, r * 0.09), { stroke: 2, fill: 'ink', at: at + 0.1 });
  });
  const mouth: Pt[] =
    mood === 'happy'
      ? arc([c[0], c[1] + r * 0.05], r * 0.5, 30, 150, 8)
      : mood === 'sad'
        ? arc([c[0], c[1] + r * 0.65], r * 0.45, 210, 330, 8)
        : [[c[0] - r * 0.2, c[1] + r * 0.45], [c[0] + r * 0.2, c[1] + r * 0.45]];
  d.path(mouth, { stroke: 2.5, at: at + 0.2 });
}

/** A bed seen from the side with a sleeping head on the pillow. */
export const sleeper: Glyph = p => {
  p.line([[-1, 0.6], [-1, -0.2], [-1, 0.25], [1, 0.25], [1, 0.6]], 'ink', 3);
  p.line([[-0.95, 0.25], [-0.95, -0.05], [0.95, -0.05], [0.95, 0.25]], 'ink', 2.5, true, 'tint');
  p.line([[-0.9, -0.05], [-0.9, -0.22], [-0.55, -0.22], [-0.55, -0.05]], 'ink', 2, true);
  p.ring([-0.55, -0.32], 0.18, 'ink', 2.5);
  p.line([[-0.35, -0.05], [-0.35, -0.2], [0.9, -0.2], [0.9, -0.05]], 'primary', 2.5, true, 'primary');
};

/** A skipping rope swung over a jumper's head: an arc from hand to hand. */
export function rope(d: Draw, a: Pt, b: Pt, depth: number, o: { at?: number } = {}): void {
  const mid: Pt = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - depth];
  const pts: Pt[] = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mid[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * mid[1] + t * t * b[1]];
  });
  d.path(pts, { stroke: 2, role: 'accent', at: o.at ?? d.t });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 7 (How Things Work): spinners, tops, boats, floating and sinking.

/** A bangle seen at a slant: a thick ring. */
export const bangle: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 20, 0.45), 'accent', 3.5, true);
  p.line(arc([0, 0], 0.75, 0, 360, 20, 0.33), 'accent', 2, true);
};

/** An eraser: a block. */
export const eraser: Glyph = p => {
  p.line([[-0.9, -0.2], [0.6, -0.5], [0.95, -0.25], [-0.55, 0.05]], 'ink', 2.5, true, 'tint');
  p.line([[-0.9, -0.2], [-0.9, 0.25], [-0.55, 0.5], [0.95, 0.2], [0.95, -0.25]], 'ink', 2.5);
  p.line([[-0.55, 0.05], [-0.55, 0.5]], 'ink', 2.5);
};

/** A wooden top (lattu) on its point, with its string groove. */
export const lattu: Glyph = p => {
  p.line([[0, 1], [-0.7, 0.05], ...arc([0, -0.1], 0.72, 180, 360, 10).slice(1), [0, 1]], 'ink', 3, true, 'accent');
  p.line([[-0.6, 0.15], [0.6, 0.15]], 'ink', 1.5);
  p.line([[-0.45, 0.35], [0.45, 0.35]], 'ink', 1.5);
  p.line([[0, -0.82], [0, -1]], 'ink', 3);
};

/**
 * A card spinner seen from the side: a flat disc (or square) on a toothpick. `offset` moves the toothpick away from
 * the centre; `square` draws a square card.
 */
export function spinner(d: Draw, c: Pt, w: number, o: { at?: number; offset?: number; square?: boolean; tilt?: number } = {}): void {
  const at = o.at ?? d.t;
  const off = o.offset ?? 0;
  const tilt = o.tilt ?? 0;
  const h = w * 0.3;
  if (o.square) d.poly([[c[0] - w / 2, c[1] + tilt], [c[0] - w / 4, c[1] - h], [c[0] + w / 2, c[1] - tilt], [c[0] + w / 4, c[1] + h]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at });
  else d.poly(arc(c, w / 2, 0, 360, 20, h / 2).map(([x, y]): Pt => [x, y + ((x - c[0]) / (w / 2)) * tilt]), { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at });
  const x = c[0] + off;
  d.line([x, c[1] - w * 0.3], [x, c[1] + w * 0.4], { stroke: 2.5, role: 'accent', at: at + 0.2 });
}

/** A ceiling fan seen from below at a slant. */
export const ceilingFan: Glyph = p => {
  p.line([[0, -1], [0, -0.55]], 'ink', 3);
  p.ring([0, -0.45], 0.12, 'ink', 3, true);
  p.line([[-0.1, -0.45], [-0.95, -0.3], [-0.95, -0.42], [-0.1, -0.52]], 'ink', 2.5, true, 'tint');
  p.line([[0.1, -0.45], [0.95, -0.3], [0.95, -0.42], [0.1, -0.52]], 'ink', 2.5, true, 'tint');
  p.line([[-0.03, -0.38], [-0.2, 0.1], [-0.05, 0.12], [0.05, -0.38]], 'ink', 2.5, true, 'tint');
};

/** A potter's wheel with a pot on it. */
export const pottersWheel: Glyph = p => {
  p.line(arc([0, 0.4], 0.95, 0, 360, 20, 0.22), 'ink', 3, true, 'tint');
  p.line([[0, 0.6], [0, 1]], 'ink', 3);
  p.line([[-0.35, 0.3], [-0.45, -0.1], [-0.25, -0.5], [0.25, -0.5], [0.45, -0.1], [0.35, 0.3]], 'accent', 3, true, 'accent');
  p.line(arc([0, -0.5], 0.25, 180, 360, 6, 0.3), 'ink', 1.5);
};

/** A charkha: a big spoked wheel on a stand, turned by a handle. */
export const charkha: Glyph = p => {
  p.ring([-0.2, -0.1], 0.65, 'ink', 3);
  [0, 45, 90, 135].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[-0.2 - 0.65 * Math.cos(r), -0.1 - 0.65 * Math.sin(r)], [-0.2 + 0.65 * Math.cos(r), -0.1 + 0.65 * Math.sin(r)]], 'ink', 1.5);
  });
  p.line([[-0.2, -0.1], [-0.2, 0.9]], 'ink', 3);
  p.line([[-1, 0.9], [1, 0.9]], 'ink', 3);
  p.line([[0.2, -0.3], [0.45, -0.45]], 'ink', 2.5);
  p.ring([0.85, 0.45], 0.12, 'ink', 2.5);
  p.line([[-0.2, -0.75], [0.85, 0.33]], 'accent', 1.5);
  p.line([[0.85, 0.57], [0.85, 0.9]], 'ink', 3);
};

/** A paper boat. `flipped` draws it tipped over on its side. */
export function paperBoat(d: Draw, c: Pt, w: number, o: { at?: number; flipped?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const s = w / 2;
  const pts: Pt[] = [[-1, 0], [-0.6, 0.45], [0.6, 0.45], [1, 0], [0.35, 0], [0, -0.7], [-0.35, 0]];
  const turn = o.flipped ? 1.9 : 0;
  const map = ([x, y]: Pt): Pt => [c[0] + s * (x * Math.cos(turn) - y * Math.sin(turn)), c[1] + s * (x * Math.sin(turn) + y * Math.cos(turn))];
  d.poly(pts.map(map), { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at });
  d.line(map([-1, 0]), map([1, 0]), { stroke: 1.5, at: at + 0.1 });
}

/** A tub of water seen from the side; returns the water line y. */
export function waterTub(d: Draw, x0: number, x1: number, top: number, bottom: number, o: { at?: number } = {}): number {
  const at = o.at ?? d.t;
  const water = top + (bottom - top) * 0.3;
  d.rect([x0, water], [x1, bottom], { stroke: 0, role: 'primary', fill: 'primary', fillOpacity: 0.15, at });
  d.path([[x0, top], [x0 + 6, bottom], [x1 - 6, bottom], [x1, top]], { stroke: 3, at });
  d.line([x0 + 2, water], [x1 - 2, water], { stroke: 2, role: 'primary', at });
  return water;
}

/** An iron nail. */
export const nail: Glyph = p => {
  p.line([[-0.35, -0.9], [0.35, -0.9]], 'ink', 4);
  p.line([[0, -0.9], [0, 0.7], [0, 0.95]], 'ink', 3);
  p.line([[-0.08, 0.7], [0, 0.98], [0.08, 0.7]], 'ink', 2);
};

/** Aluminium foil in three shapes: spread flat, pressed into a ball, or shaped like a cup. */
export function foil(d: Draw, c: Pt, w: number, shape: 'flat' | 'ball' | 'cup', o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  const s = w / 2;
  if (shape === 'flat') d.poly([[c[0] - s, c[1]], [c[0] - s * 0.6, c[1] - s * 0.18], [c[0] + s, c[1] - s * 0.1], [c[0] + s * 0.7, c[1] + s * 0.1]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.9, at });
  else if (shape === 'ball') {
    d.circle(c, s * 0.35, { stroke: 2.5, fill: 'tint', fillOpacity: 0.9, at });
    d.path([[c[0] - s * 0.2, c[1] - s * 0.12], [c[0] - s * 0.02, c[1] + s * 0.02], [c[0] - s * 0.1, c[1] + s * 0.2]], { stroke: 1.5, at: at + 0.1 });
    d.path([[c[0] + s * 0.05, c[1] - s * 0.22], [c[0] + s * 0.18, c[1] - s * 0.02]], { stroke: 1.5, at: at + 0.1 });
  } else d.path([[c[0] - s * 0.7, c[1] - s * 0.35], [c[0] - s * 0.5, c[1] + s * 0.2], [c[0] + s * 0.5, c[1] + s * 0.2], [c[0] + s * 0.7, c[1] - s * 0.35]], { stroke: 2.5, at });
}

/** A boat made of ice-cream sticks laid side by side, with a stick mast and a paper sail. */
export const stickBoat: Glyph = p => {
  [-0.1, 0.05, 0.2].forEach(y => p.line([[-0.9, y], [0.9, y]], 'accent', 4));
  p.line([[0, 0], [0, -0.9]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.6, -0.25], [0.05, -0.25]], 'ink', 2, true, 'tint');
};

/** Half a coconut shell used as a boat, with a little sail. */
export const coconutBoat: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 180, 10, 0.55), 'ink', 3, true, 'accent');
  p.line([[0, 0], [0, -0.9]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.55, -0.2], [0.05, -0.2]], 'ink', 2, true, 'tint');
};

/** A walnut-shell boat: a small ridged shell with a toothpick mast. */
export const walnutBoat: Glyph = p => {
  p.line(arc([0, 0], 0.7, 0, 180, 10, 0.6), 'ink', 3, true, 'tint');
  p.line([[-0.4, 0.15], [-0.2, 0.3], [0, 0.18], [0.2, 0.32], [0.4, 0.15]], 'ink', 1.5);
  p.line([[0, 0], [0, -0.8]], 'ink', 2);
  p.line([[0.03, -0.75], [0.4, -0.3], [0.03, -0.3]], 'ink', 2, true, 'accent');
};

// ---------------------------------------------------------------------------------------------------
// Chapter 8 (How Things are Made): paper, pulp, dyes and the 5Rs.

/** A folded newspaper with column lines and a small tree picture on the front. */
export const newspaper: Glyph = p => {
  p.line([[-0.9, -0.7], [0.9, -0.7], [0.9, 0.7], [-0.9, 0.7]], 'ink', 2.5, true, 'tint');
  p.line([[-0.75, -0.5], [0.75, -0.5]], 'ink', 3);
  [-0.25, -0.05, 0.15, 0.35, 0.5].forEach(y => p.line([[0.05, y], [0.75, y]], 'grid', 1.5));
  p.line([[-0.45, 0.5], [-0.45, 0.15]], 'ink', 2);
  p.ring([-0.45, -0.05], 0.22, 'primary', 2);
};

/** A rough pot made of recycled paper: bumpy outline and dotted texture. */
export const paperPot: Glyph = p => {
  p.line([[-0.5, -0.8], [-0.62, -0.4], [-0.75, 0.1], [-0.6, 0.6], [-0.35, 0.9], [0.35, 0.9], [0.6, 0.6], [0.75, 0.1], [0.62, -0.4], [0.5, -0.8]], 'ink', 3, true, 'tint');
  ([[-0.3, -0.4], [0.2, -0.5], [0.4, -0.1], [-0.4, 0.2], [0, 0.1], [0.3, 0.45], [-0.15, 0.55]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 1.5, true));
};

/** A bowl of torn paper bits soaking in water, with a few seeds. */
export const soakingBowl: Glyph = p => {
  p.line(arc([0, -0.1], 0.95, 0, 180, 12, 0.85), 'ink', 3, true, 'tint');
  p.line([[-0.9, 0.05], [0.9, 0.05]], 'primary', 2);
  ([[-0.5, 0.25], [-0.1, 0.35], [0.3, 0.22], [0.55, 0.4], [-0.3, 0.5]] as Pt[]).forEach(([x, y]) => p.line([[x - 0.12, y - 0.06], [x + 0.12, y - 0.1], [x + 0.1, y + 0.06], [x - 0.1, y + 0.08]], 'ink', 1.5, true));
  ([[0.1, 0.55], [-0.6, 0.45], [0.45, 0.6]] as Pt[]).forEach(c => p.ring(c, 0.04, 'accent', 2, true));
};

/** A rolling pin over a thin sheet. */
export const rollingPin: Glyph = p => {
  p.line([[-1, 0.5], [1, 0.5], [0.85, 0.65], [-0.85, 0.65]], 'ink', 2, true, 'tint');
  p.line([[-0.55, -0.05], [0.55, -0.05], [0.55, 0.3], [-0.55, 0.3]], 'accent', 3, true, 'accent');
  p.line([[-0.55, 0.12], [-0.9, 0.12]], 'ink', 3);
  p.line([[0.55, 0.12], [0.9, 0.12]], 'ink', 3);
};

/** A greeting card standing open, with a flower on the front. */
export const greetingCard: Glyph = p => {
  p.line([[0, -0.8], [-0.85, -0.6], [-0.85, 0.85], [0, 0.95]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.8], [0.85, -0.6], [0.85, 0.85], [0, 0.95]], 'ink', 2.5, true);
  p.ring([-0.42, 0], 0.16, 'accent', 2.5, true);
  [0, 72, 144, 216, 288].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.ring([-0.42 + 0.28 * Math.cos(r), 0.28 * Math.sin(r)], 0.11, 'accent', 2);
  });
  [0.1, 0.3, 0.5].forEach(y => p.line([[0.2, y], [0.65, y + 0.03]], 'grid', 1.5));
};

/** A palm-leaf manuscript (talapatra): long strips tied with a string. */
export const talapatra: Glyph = p => {
  [-0.3, 0, 0.3].forEach(y => p.line([[-0.95, y - 0.1], [0.95, y - 0.1], [0.95, y + 0.1], [-0.95, y + 0.1]], 'ink', 2, true, 'accent'));
  [-0.3, 0, 0.3].forEach(y => p.line([[-0.6, y], [0.6, y]], 'ink', 1));
  p.line([[0, -0.55], [0, 0.55]], 'ink', 1.5);
};

/** A tissue box with a tissue sticking out. */
export const tissueBox: Glyph = p => {
  p.line([[-0.9, -0.2], [0.9, -0.2], [0.9, 0.7], [-0.9, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.2], [-0.2, -0.75], [0.05, -0.55], [0.25, -0.85], [0.3, -0.2]], 'ink', 2, true);
};

/** A cardboard box, taped. */
export const cardboardBox: Glyph = p => {
  p.line([[-0.9, -0.4], [0.5, -0.4], [0.5, 0.8], [-0.9, 0.8]], 'ink', 3, true, 'accent');
  p.line([[-0.9, -0.4], [-0.5, -0.8], [0.9, -0.8], [0.5, -0.4]], 'ink', 3, true, 'tint');
  p.line([[0.5, 0.8], [0.9, 0.4], [0.9, -0.8]], 'ink', 3);
  p.line([[-0.2, -0.4], [0.2, -0.8]], 'ink', 1.5);
};

/** Braille dots: a sheet with raised dot cells (filled dots are raised). */
export const braille: Glyph = p => {
  p.line([[-0.95, -0.7], [0.95, -0.7], [0.95, 0.7], [-0.95, 0.7]], 'ink', 2.5, true, 'tint');
  const cells: number[][] = [[1, 0, 1, 1, 0, 0], [1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 1]];
  cells.forEach((cell, ci) =>
    cell.forEach((on, k) => {
      const c: Pt = [-0.55 + ci * 0.55 + (k % 2) * 0.2, -0.3 + Math.floor(k / 2) * 0.3];
      p.ring(c, 0.07, 'ink', 1.5, on === 1);
    }),
  );
};

/** A single-use paper cup. */
export const paperCup: Glyph = p => {
  p.line([[-0.55, -0.8], [0.55, -0.8], [0.4, 0.85], [-0.4, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.8], [0.6, -0.8]], 'ink', 3.5);
  p.line([[-0.48, -0.3], [0.48, -0.3]], 'accent', 2);
};

/** A gift bag with handles and a bow. */
export const giftBag: Glyph = p => {
  p.line([[-0.7, -0.4], [0.7, -0.4], [0.8, 0.9], [-0.8, 0.9]], 'ink', 3, true, 'tint');
  p.line(arc([0, -0.4], 0.35, 180, 360, 8, 0.4), 'ink', 2.5);
  p.line([[0, -0.1], [-0.35, -0.25], [-0.35, 0.05], [0, -0.1], [0.35, -0.25], [0.35, 0.05], [0, -0.1]], 'accent', 2.5);
  p.line([[0, -0.1], [0, 0.9]], 'accent', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9 (Different Lands, Different Lives): plains, desert, coast and mountains.

/** A camel standing, facing right, with one hump. */
export const camel: Glyph = p => {
  p.line([[-0.8, 0.05], [-0.6, -0.25], [-0.25, -0.55], [0.1, -0.25], [0.35, -0.15], [0.55, -0.55], [0.7, -0.8], [0.95, -0.75], [0.95, -0.62], [0.75, -0.6], [0.65, -0.1], [0.45, 0.15], [-0.7, 0.15]], 'ink', 3, true, 'accent');
  [[-0.6, 0.15], [-0.45, 0.15], [0.25, 0.15], [0.4, 0.15]].forEach(([x, y]) => p.line([[x ?? 0, y ?? 0], [x ?? 0, 0.95]], 'ink', 3));
  p.line([[-0.8, 0.05], [-0.95, 0.4]], 'ink', 2);
};

/** A cactus: a column with two arms. */
export const cactus: Glyph = p => {
  p.line([[-0.18, 1], [-0.18, -0.85], [0.18, -0.85], [0.18, 1]], 'primary', 3, true, 'primary');
  p.line([[-0.18, 0.2], [-0.6, 0.2], [-0.6, -0.4], [-0.38, -0.4], [-0.38, 0.0], [-0.18, 0.0]], 'primary', 3, true, 'primary');
  p.line([[0.18, 0.0], [0.6, 0.0], [0.6, -0.6], [0.4, -0.6], [0.4, -0.2], [0.18, -0.2]], 'primary', 3, true, 'primary');
};

/** A desert fort: thick walls with battlements. */
export const fort: Glyph = p => {
  const top: Pt[] = [[-1, -0.3]];
  for (let i = 0; i < 8; i++) {
    const x = -1 + i * 0.25;
    top.push([x, -0.45], [x + 0.125, -0.45], [x + 0.125, -0.3], [x + 0.25, -0.3]);
  }
  p.line([...top, [1, 0.9], [-1, 0.9]], 'ink', 3, true, 'accent');
  p.line([[-0.2, 0.9], [-0.2, 0.35], ...arc([0, 0.35], 0.2, 180, 360, 6).slice(1), [0.2, 0.9]], 'ink', 2.5);
  p.line([[-0.35, -0.75], [-0.35, -0.45]], 'ink', 2);
  p.line([[-0.35, -0.75], [-0.1, -0.65], [-0.35, -0.58]], 'accent', 2, true, 'accent');
};

/** A conch shell (shankh). */
export const conch: Glyph = p => {
  p.line([[-0.95, 0.1], [-0.4, -0.55], [0.3, -0.6], [0.8, -0.3], [0.95, 0.05], [0.7, 0.35], [0.1, 0.5], [-0.5, 0.35]], 'ink', 3, true, 'tint');
  p.line([[0.2, -0.55], [0.45, -0.1], [0.75, 0.25]], 'ink', 1.5);
  p.line([[-0.2, -0.5], [0.0, 0.0], [0.2, 0.45]], 'ink', 1.5);
};

/** A starfish. */
export const starfish: Glyph = p => {
  const pts: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 - 90) * Math.PI) / 180;
    const r = i % 2 === 0 ? 0.95 : 0.4;
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  p.line(pts, 'accent', 3, true, 'accent');
};

/** A dolphin leaping, facing right. */
export const dolphin: Glyph = p => {
  p.line([[-0.95, 0.35], [-0.6, -0.05], [-0.1, -0.35], [0.4, -0.35], [0.75, -0.15], [0.95, -0.15], [0.75, 0.0], [0.3, 0.05], [-0.2, 0.15], [-0.6, 0.4]], 'ink', 3, true, 'tint');
  p.line([[0.0, -0.32], [0.1, -0.6], [0.25, -0.35]], 'ink', 2.5, true, 'tint');
  p.line([[-0.95, 0.35], [-1, 0.15], [-0.8, 0.3], [-0.85, 0.55]], 'ink', 2.5);
  p.ring([0.55, -0.22], 0.04, 'ink', 2, true);
};

/** Seaweed: wavy strands. */
export const seaweed: Glyph = p => {
  [-0.4, 0, 0.4].forEach((x, i) => p.line(Array.from({ length: 9 }, (_, k): Pt => [x + 0.12 * Math.sin(k * 1.1 + i), 1 - k * 0.24]), 'primary', 3));
};

/** Coral: branching stems. */
export const coral: Glyph = p => {
  p.line([[0, 1], [0, 0.2], [-0.45, -0.35], [-0.5, -0.8]], 'accent', 3.5);
  p.line([[0, 0.2], [0.4, -0.3], [0.35, -0.85]], 'accent', 3.5);
  p.line([[-0.25, -0.05], [-0.05, -0.6]], 'accent', 3);
  p.line([[0.25, -0.15], [0.7, -0.45]], 'accent', 3);
};

/** A cyclone: a spiral of wind. */
export const cyclone: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 40 }, (_, i) => {
    const a = i * 0.45;
    const r = 0.05 + i * 0.023;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  p.line(pts, 'ink', 3);
};

/** A yak: shaggy body, horns, facing right. */
export const yak: Glyph = p => {
  p.line([[-0.85, -0.25], [0.45, -0.4], [0.6, -0.2], [0.55, 0.35], [-0.85, 0.35]], 'ink', 3, true, 'tint');
  [-0.7, -0.4, -0.1, 0.2, 0.45].forEach(x => p.line([[x, 0.35], [x - 0.04, 0.5]], 'ink', 1.5));
  [[-0.65, 0.35], [-0.4, 0.35], [0.25, 0.35], [0.45, 0.35]].forEach(([x]) => p.line([[x ?? 0, 0.4], [x ?? 0, 0.95]], 'ink', 3));
  p.line([[0.55, -0.3], [0.95, -0.1], [0.85, 0.15], [0.6, 0.1]], 'ink', 3, true, 'tint');
  p.line([[0.7, -0.22], [0.6, -0.6], [0.8, -0.55]], 'ink', 2.5);
};

/** A pine tree: stacked triangles on a trunk. */
export const pine: Glyph = p => {
  p.line([[0, -1], [-0.45, -0.35], [-0.2, -0.35], [-0.6, 0.3], [0.6, 0.3], [0.2, -0.35], [0.45, -0.35]], 'primary', 3, true, 'primary');
  p.line([[0, 0.3], [0, 1]], 'ink', 3.5);
};

/** A wooden mountain house with a steep sloping roof. */
export const slopedHouse: Glyph = p => {
  p.line([[-0.7, -0.05], [0.7, -0.05], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true, 'accent');
  p.line([[-0.95, 0.05], [0, -0.9], [0.95, 0.05]], 'ink', 3.5);
  p.line([[-0.2, 0.9], [-0.2, 0.4], [0.2, 0.4], [0.2, 0.9]], 'ink', 2.5);
  [0.15, 0.3].forEach(y => p.line([[-0.7, y], [-0.3, y]], 'ink', 1));
};

/** A temple with a dome and a pool in front (used for the Golden Temple). */
export const domeTemple: Glyph = p => {
  p.line([[-0.6, 0.45], [-0.6, -0.1], [0.6, -0.1], [0.6, 0.45]], 'ink', 3, true, 'accent');
  p.line([[-0.35, -0.1], ...arc([0, -0.1], 0.35, 180, 360, 10).slice(1)], 'ink', 3, true, 'accent');
  p.line([[0, -0.45], [0, -0.65]], 'ink', 2.5);
  p.line([[-1, 0.6], [1, 0.6], [0.9, 0.9], [-0.9, 0.9]], 'primary', 2.5, true, 'primary');
};

/** A corn cob with husk leaves. */
export const corn: Glyph = p => {
  p.line(arc([0, 0], 0.32, 0, 360, 14, 0.9), 'accent', 3, true, 'accent');
  [-0.5, -0.2, 0.1, 0.4].forEach(y => p.line([[-0.25, y], [0.25, y]], 'ink', 1));
  p.line([[0, 0.9], [-0.45, 0.2], [-0.4, -0.5]], 'primary', 2.5);
  p.line([[0, 0.9], [0.45, 0.2], [0.4, -0.5]], 'primary', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10 (Our Sky): the Sun, shadows and the Moon.

/** A torch pointing right, with a short beam. */
export const torch: Glyph = p => {
  p.line([[-0.95, -0.15], [0.2, -0.15], [0.45, -0.35], [0.45, 0.35], [0.2, 0.15], [-0.95, 0.15]], 'ink', 3, true, 'tint');
  p.line([[-0.5, -0.15], [-0.5, 0.15]], 'ink', 2);
  p.line([[0.5, -0.3], [0.95, -0.55]], 'accent', 2);
  p.line([[0.5, 0], [0.95, 0]], 'accent', 2);
  p.line([[0.5, 0.3], [0.95, 0.55]], 'accent', 2);
};

/** A sundial: a flat round plate with a triangular pointer. */
export const sundial: Glyph = p => {
  p.line(arc([0, 0.45], 0.95, 0, 360, 20, 0.35), 'ink', 3, true, 'tint');
  p.line([[-0.5, 0.45], [0.5, 0.45], [-0.5, -0.45]], 'ink', 3, true, 'accent');
  [200, 240, 300, 340].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[0.75 * Math.cos(r), 0.45 + 0.27 * Math.sin(r)], [0.9 * Math.cos(r), 0.45 + 0.32 * Math.sin(r)]], 'ink', 1.5);
  });
};

/** The Samrat Yantra: a giant triangular wall with steps, beside a curved scale. */
export const samratYantra: Glyph = p => {
  p.line([[-0.3, 0.9], [-0.3, -0.9], [0.3, 0.9]], 'ink', 3, true, 'accent');
  for (let i = 1; i < 6; i++) p.line([[-0.3, -0.9 + i * 0.3], [-0.3 + i * 0.1, -0.9 + i * 0.3]], 'ink', 1.5);
  p.line(arc([-0.3, 0.9], 0.65, 180, 270, 8), 'ink', 2.5);
  p.line(arc([-0.3, 0.9], 0.65, 270, 360, 8), 'ink', 2.5);
  p.line([[-1, 0.9], [1, 0.9]], 'ink', 2.5);
};

/** A Moon lander on four legs with an antenna. */
export const lander: Glyph = p => {
  p.line([[-0.45, -0.45], [0.45, -0.45], [0.45, 0.2], [-0.45, 0.2]], 'ink', 3, true, 'accent');
  p.line([[-0.45, 0.1], [-0.8, 0.85], [-0.95, 0.85]], 'ink', 2.5);
  p.line([[0.45, 0.1], [0.8, 0.85], [0.95, 0.85]], 'ink', 2.5);
  p.line([[-0.2, 0.2], [-0.3, 0.85]], 'ink', 2.5);
  p.line([[0.2, 0.2], [0.3, 0.85]], 'ink', 2.5);
  p.line([[0.15, -0.45], [0.3, -0.9]], 'ink', 2);
  p.ring([0.3, -0.92], 0.07, 'ink', 2);
};

/** A clay lamp (diya) with a flame. */
export const diya: Glyph = p => {
  p.line([[-0.95, 0.1], [0.95, 0.1], [0.6, 0.6], [-0.6, 0.6]], 'ink', 3, true, 'accent');
  p.line([[0.0, 0.05], [-0.2, -0.3], [0.0, -0.85], [0.2, -0.3]], 'accent', 2.5, true, 'accent');
};

/** A small four-point twinkling star. */
export function twinkle(d: Draw, c: Pt, r: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.poly(
    [
      [c[0], c[1] - r],
      [c[0] + r * 0.25, c[1] - r * 0.25],
      [c[0] + r, c[1]],
      [c[0] + r * 0.25, c[1] + r * 0.25],
      [c[0], c[1] + r],
      [c[0] - r * 0.25, c[1] + r * 0.25],
      [c[0] - r, c[1]],
      [c[0] - r * 0.25, c[1] - r * 0.25],
    ],
    { stroke: 1.5, role: 'accent', fill: 'accent', fillOpacity: 0.8, at },
  );
}

/** One shape of the Moon: full circle, half (cut down the middle), a 'C', or not seen (dashed outline). */
export function moonShape(d: Draw, c: Pt, r: number, shape: 'full' | 'half' | 'crescent' | 'none', o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  if (shape === 'full') {
    d.circle(c, r, { stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
  } else if (shape === 'half') {
    d.circle(c, r, { stroke: 1.5, role: 'grid', dash: true, at });
    d.poly(arc(c, r, 90, 270, 12), { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.1 });
  } else if (shape === 'crescent') {
    d.circle(c, r, { stroke: 1.5, role: 'grid', dash: true, at });
    d.poly([...arc(c, r, 60, 300, 14), ...arc([c[0] + r * 0.55, c[1]], r * 0.88, 280, 80, 14)], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.1 });
  } else {
    d.circle(c, r, { stroke: 1.5, role: 'grid', dash: true, at });
  }
}

/** A flat shadow lying on the ground from x, `len` long (negative points left). */
export function shadowOnGround(d: Draw, x: number, len: number, o: { at?: number; y?: number } = {}): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  d.poly([[x, y - 1], [x + len, y - 3], [x + len, y + 4], [x, y + 2]], { stroke: 1, fill: 'ink', fillOpacity: 0.45, at });
}
