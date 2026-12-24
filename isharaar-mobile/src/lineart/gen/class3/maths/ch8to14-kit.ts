/**
 * Drawing helpers for Class 3 Maths (Maths Mela / गणित मेला) chapters 8 to 14, picture lessons and chapter games.
 * Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles.
 *
 * `bi`, `same`, `askAt`, `box`, `arrow` and `ellipse` are copies of the helpers of the same names in
 * `melaKit.ts` (chapters 1 to 7, written on another branch), so both halves of the book look alike; the two files
 * can be merged into one once both branches are in. The shared kit files are never changed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });
export const same = (text: string | number): Bi => ({
  en: String(text),
  hi: String(text),
});

/** A quick check with the right answer put at `pos` among the wrong ones, so the index is never typed by hand. */
export function askAt(question: Bi, right: Bi, wrongs: readonly Bi[], pos: number, why: Bi): Check {
  const options = [...wrongs];
  const answer = pos % (wrongs.length + 1);
  options.splice(answer, 0, right);
  return { question, options, answer, why };
}

export interface BoxOpts {
  at?: number;
  hot?: boolean;
  size?: number;
  role?: Role;
  textRole?: Role;
  fill?: Role;
  fillOpacity?: number;
  dash?: boolean;
  hideAt?: number;
  stroke?: number;
  move?: Move;
}

/** A box with a word or number centred in it. A "hot" box is thick-edged and lightly filled (never colour alone). */
export function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: BoxOpts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + h], {
    role: o.hot ? 'accent' : o.role ?? 'ink',
    stroke: o.stroke ?? (o.hot ? 3.5 : 1.5),
    fill: o.hot ? 'glow' : o.fill,
    fillOpacity: o.hot ? 0.35 : o.fillOpacity ?? 0.5,
    dash: o.dash,
    at,
    dur: 0.3,
    hideAt: o.hideAt,
    move: o.move,
  });
  const size = o.size ?? 16;
  if ((typeof text === 'string' ? text : text.en) !== '') {
    d.text([x + w / 2, y + h / 2 + size * 0.35], text, {
      size,
      role: o.textRole ?? 'ink',
      at: at + 0.1,
      dur: 0.2,
      hideAt: o.hideAt,
      move: o.move,
    });
  }
}

/** A straight arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], {
    role,
    stroke,
    at: at + (o.dur ?? 0.5) - 0.1,
    dur: 0.15,
    hideAt: o.hideAt,
  });
}

/** An ellipse as a closed path. */
export const ellipse = (c: Pt, rx: number, ry: number, n = 24): Pt[] => arc(c, rx, 0, 360, n, ry).slice(0, n);

// ---------------------------------------------------------------------------------------------------
// Marks that never rely on colour: a tick for "right", a cross for "not this one".

/** A thick tick mark centred near `c`. */
export function tick(d: Draw, c: Pt, s = 12, o: { at?: number; role?: Role } = {}): void {
  d.path(
    [
      [c[0] - s * 0.6, c[1]],
      [c[0] - s * 0.15, c[1] + s * 0.5],
      [c[0] + s * 0.7, c[1] - s * 0.6],
    ],
    { role: o.role ?? 'primary', stroke: 4, at: o.at ?? d.t, dur: 0.3 },
  );
}

/** A cross mark centred on `c`. */
export function cross(d: Draw, c: Pt, s = 10, o: { at?: number; role?: Role } = {}): void {
  const at = o.at ?? d.t;
  d.line([c[0] - s / 2, c[1] - s / 2], [c[0] + s / 2, c[1] + s / 2], {
    role: o.role ?? 'accent',
    stroke: 3.5,
    at,
    dur: 0.2,
  });
  d.line([c[0] + s / 2, c[1] - s / 2], [c[0] - s / 2, c[1] + s / 2], {
    role: o.role ?? 'accent',
    stroke: 3.5,
    at: at + 0.1,
    dur: 0.2,
  });
}

// ---------------------------------------------------------------------------------------------------
// Marbles (chapter 8).

/** One marble: a filled ball with a small shine ring. */
export function marble(d: Draw, c: Pt, r = 7, o: { at?: number; hideAt?: number; move?: Move; role?: Role } = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'primary';
  d.circle(c, r, {
    role,
    stroke: 1.8,
    fill: role,
    fillOpacity: 0.55,
    at,
    dur: 0.2,
    hideAt: o.hideAt,
    move: o.move,
  });
  d.circle([c[0] - r * 0.35, c[1] - r * 0.35], r * 0.25, {
    role: 'ink',
    stroke: 1,
    at,
    dur: 0.2,
    hideAt: o.hideAt,
    move: o.move,
  });
}

/**
 * `n` marbles in rows of `perRow`, the first centred at (x, y); returns the centres. Rows are `gap` apart and the
 * marbles of a row are `gap` apart.
 */
export function marbleRows(
  d: Draw,
  x: number,
  y: number,
  n: number,
  o: {
    perRow?: number;
    gap?: number;
    r?: number;
    at?: number;
    every?: number;
    role?: Role;
  } = {},
): Pt[] {
  const perRow = o.perRow ?? 5;
  const gap = o.gap ?? 18;
  const at = o.at ?? d.t;
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const c: Pt = [x + (i % perRow) * gap, y + Math.floor(i / perRow) * gap];
    marble(d, c, o.r ?? 7, { at: at + i * (o.every ?? 0.06), role: o.role });
    out.push(c);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Food the chapters share and cut: a paratha (round), a chikki or chocolate (a grid of pieces).

/** A round paratha with a few spots on it. */
export function paratha(d: Draw, c: Pt, r: number, o: { at?: number; hideAt?: number; move?: Move; dash?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const base = { at, hideAt: o.hideAt, move: o.move };
  d.circle(c, r, {
    ...base,
    role: 'ink',
    stroke: 2.5,
    fill: 'glow',
    fillOpacity: 0.45,
    dur: 0.4,
    dash: o.dash,
  });
  const spots: Pt[] = [
    [-0.45, -0.3],
    [0.2, -0.5],
    [0.5, 0.1],
    [-0.15, 0.35],
    [-0.55, 0.3],
    [0.25, 0.55],
    [0.05, -0.05],
  ];
  spots.forEach(([u, v]) =>
    d.circle([c[0] + u * r, c[1] + v * r], Math.max(1.2, r * 0.05), {
      ...base,
      role: 'accent',
      stroke: 1,
      fill: 'accent',
      fillOpacity: 1,
      dur: 0.2,
    }),
  );
}

/** Is the piece in column `c`, row `r` still there? */
export type PieceTest = (c: number, r: number) => boolean;

/**
 * A bar of `cols` x `rows` square pieces with its top-left at (x, y). Pieces still there are filled squares with a
 * dot in the middle; eaten pieces are dashed empty squares, so what is left shows without colour.
 */
export function pieces(
  d: Draw,
  x: number,
  y: number,
  cols: number,
  rows: number,
  cell: number,
  left: PieceTest = () => true,
  o: { at?: number; every?: number; eatenAt?: number } = {},
): void {
  const at = o.at ?? d.t;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = x + c * cell;
      const y0 = y + r * cell;
      const k = r * cols + c;
      const t = at + k * (o.every ?? 0.02);
      const here = left(c, r);
      if (here) {
        d.rect([x0 + 1.5, y0 + 1.5], [x0 + cell - 1.5, y0 + cell - 1.5], {
          role: 'accent',
          stroke: 2,
          fill: 'glow',
          fillOpacity: 0.6,
          at: t,
          dur: 0.2,
        });
        d.circle([x0 + cell / 2, y0 + cell / 2], Math.max(1.5, cell * 0.08), {
          role: 'accent',
          stroke: 1,
          fill: 'accent',
          fillOpacity: 1,
          at: t,
          dur: 0.2,
        });
      } else if (o.eatenAt !== undefined) {
        // drawn whole first, then taken away at `eatenAt`
        d.rect([x0 + 1.5, y0 + 1.5], [x0 + cell - 1.5, y0 + cell - 1.5], {
          role: 'accent',
          stroke: 2,
          fill: 'glow',
          fillOpacity: 0.6,
          at: t,
          dur: 0.2,
          hideAt: o.eatenAt + k * 0.02,
        });
        d.rect([x0 + 3, y0 + 3], [x0 + cell - 3, y0 + cell - 3], {
          role: 'ink',
          stroke: 1,
          dash: true,
          at: o.eatenAt + k * 0.02,
          dur: 0.2,
        });
      } else {
        d.rect([x0 + 3, y0 + 3], [x0 + cell - 3, y0 + cell - 3], {
          role: 'ink',
          stroke: 1,
          dash: true,
          at: t,
          dur: 0.2,
        });
      }
    }
  }
}

/** How many pieces of a `cols` x `rows` bar are still there. */
export function piecesLeft(cols: number, rows: number, left: PieceTest): number {
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      n += left(c, r) ? 1 : 0;
    }
  }
  return n;
}

// ---------------------------------------------------------------------------------------------------
// Shapes cut into equal parts, with some parts shaded (chapter 8). Shaded parts are filled and edged thickly.

/** Draws the parts of a shape (each a closed outline); the parts whose index is in `shaded` are filled. */
export function partsOf(
  d: Draw,
  parts: ReadonlyArray<readonly Pt[]>,
  shaded: readonly number[],
  o: { at?: number; every?: number; fill?: Role; dashLines?: boolean } = {},
): void {
  const at = o.at ?? d.t;
  parts.forEach((p, i) => {
    const on = shaded.includes(i);
    d.poly(p, {
      role: 'ink',
      stroke: 2,
      fill: on ? o.fill ?? 'primary' : undefined,
      fillOpacity: on ? 0.5 : undefined,
      at: at + (on ? 0.3 + shaded.indexOf(i) * (o.every ?? 0.25) : 0),
      dur: 0.3,
      dash: o.dashLines && !on ? true : undefined,
    });
  });
}

const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Ways to cut a rectangle (or square) into equal parts. Each returns the parts as outlines. */
export const cut = {
  /** `n` upright strips. */
  strips: (x: number, y: number, w: number, h: number, n: number): Pt[][] => Array.from({ length: n }, (_, i) => rectPts(x + (i * w) / n, y, w / n, h)),
  /** `n` flat bands, top to bottom. */
  bands: (x: number, y: number, w: number, h: number, n: number): Pt[][] => Array.from({ length: n }, (_, i) => rectPts(x, y + (i * h) / n, w, h / n)),
  /** Two triangles, cut corner to corner (top-left to bottom-right). */
  diagonal: (x: number, y: number, w: number, h: number): Pt[][] => [
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
    ],
    [
      [x, y],
      [x + w, y + h],
      [x, y + h],
    ],
  ],
  /** Four triangles meeting in the middle (both corner-to-corner lines). */
  crossDiagonals: (x: number, y: number, w: number, h: number): Pt[][] => {
    const m: Pt = [x + w / 2, y + h / 2];
    return [
      [[x, y], [x + w, y], m],
      [[x + w, y], [x + w, y + h], m],
      [[x + w, y + h], [x, y + h], m],
      [[x, y + h], [x, y], m],
    ];
  },
  /** A 2 x 2 grid of four parts: top-left, top-right, bottom-right, bottom-left. */
  grid4: (x: number, y: number, w: number, h: number): Pt[][] => [
    rectPts(x, y, w / 2, h / 2),
    rectPts(x + w / 2, y, w / 2, h / 2),
    rectPts(x + w / 2, y + h / 2, w / 2, h / 2),
    rectPts(x, y + h / 2, w / 2, h / 2),
  ],
  /** A circle cut into `n` equal wedges, clockwise from the top. */
  wedges: (cx: number, cy: number, r: number, n: number): Pt[][] =>
    Array.from({ length: n }, (_, i) => {
      const a0 = -90 + (360 * i) / n;
      const a1 = -90 + (360 * (i + 1)) / n;
      return [[cx, cy] as Pt, ...arc([cx, cy], r, a0, a1, Math.max(4, Math.ceil(48 / n)))];
    }),
};

/** Puts a label in a small white box (so it reads over lines and shading). */
export function tag(d: Draw, c: Pt, text: string | Bi, o: { at?: number; size?: number; role?: Role; w?: number } = {}): void {
  const size = o.size ?? 14;
  const len = Math.max(typeof text === 'string' ? text.length : Math.max(text.en.length, text.hi.length * 0.85), 1);
  const w = o.w ?? len * size * 0.56 + 10;
  const h = size + 8;
  const at = o.at ?? d.t;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], {
    role: o.role ?? 'ink',
    stroke: 1.2,
    fill: 'tint',
    fillOpacity: 1,
    at,
    dur: 0.2,
  });
  d.text([c[0], c[1] + size * 0.36], text, {
    size,
    role: o.role ?? 'ink',
    at: at + 0.05,
    dur: 0.2,
  });
}

// ---------------------------------------------------------------------------------------------------
// Birds (chapters 8, 9).

/**
 * A small bird facing right, centred on `c`. A coloured bird has a filled, thick-edged body; a plain one is a thin
 * outline (dashed when `dash`), so the two differ without colour.
 */
export function bird(d: Draw, c: Pt, s: number, coloured: boolean, at: number, o: { dash?: boolean } = {}): void {
  const [x, y] = c;
  const body = { role: coloured ? 'accent' : 'ink', stroke: coloured ? 2.5 : 1.5, at, dur: 0.3, dash: o.dash } as const;
  const fill = { fill: coloured ? ('accent' as const) : undefined, fillOpacity: coloured ? 0.55 : undefined };
  d.poly(ellipse([x - s * 0.15, y + s * 0.1], s * 0.6, s * 0.38, 16), { ...body, ...fill });
  d.circle([x + s * 0.55, y - s * 0.25], s * 0.24, { ...body, ...fill });
  d.poly(
    [
      [x + s * 0.76, y - s * 0.32],
      [x + s, y - s * 0.22],
      [x + s * 0.76, y - s * 0.14],
    ],
    { ...body, stroke: 1.5 },
  );
  const wing: Pt[] = [
    [x - s * 0.5, y],
    [x - s * 0.15, y - s * 0.35],
    [x + s * 0.15, y + s * 0.05],
  ];
  d.path(wing, { ...body, stroke: 1.5 });
}

// ---------------------------------------------------------------------------------------------------
// Place-value tiles (chapter 9, 12): a big square is a hundred, a long strip is ten, a small square is one.

export interface TileOpts {
  at?: number;
  every?: number;
  /** Side of a hundred square (default 22); a ten strip is as long, a one is a quarter of it. */
  s?: number;
  /** Hundred squares in one row before a new row starts (default 5). */
  perRow?: number;
}

/** A hundred square with a faint 10 x 10 grid hint (4 lines each way, so it stays light). */
export function hundredTile(d: Draw, x: number, y: number, s: number, at: number): void {
  d.rect([x, y], [x + s, y + s], { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.6, at, dur: 0.25 });
  for (let i = 1; i < 5; i++) {
    d.line([x + (i * s) / 5, y], [x + (i * s) / 5, y + s], { role: 'grid', stroke: 0.8, at, dur: 0.2 });
    d.line([x, y + (i * s) / 5], [x + s, y + (i * s) / 5], { role: 'grid', stroke: 0.8, at, dur: 0.2 });
  }
}

export function tenTile(d: Draw, x: number, y: number, s: number, at: number): void {
  d.rect([x, y], [x + s / 4, y + s], { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.6, at, dur: 0.25 });
}

export function oneTile(d: Draw, x: number, y: number, s: number, at: number): void {
  d.rect([x, y], [x + s / 4, y + s / 4], { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.6, at, dur: 0.2 });
}

/** Hundreds, tens and ones of `n` as tiles, left to right from (x, y) (top). Returns the right edge. */
export function tilesFor(d: Draw, n: number, x: number, y: number, o: TileOpts = {}): number {
  const s = o.s ?? 22;
  const perRow = o.perRow ?? 5;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.1;
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  let k = 0;
  const rows = Math.max(1, Math.ceil(h / perRow));
  for (let i = 0; i < h; i++, k++) {
    hundredTile(d, x + (i % perRow) * (s + 4), y + Math.floor(i / perRow) * (s + 4), s, at + k * every);
  }
  let cx = x + Math.min(h, perRow) * (s + 4) + (h > 0 ? 6 : 0);
  for (let i = 0; i < t; i++, k++) {
    tenTile(d, cx + i * (s / 4 + 3), y, s, at + k * every);
  }
  cx += t * (s / 4 + 3) + (t > 0 ? 6 : 0);
  for (let i = 0; i < u; i++, k++) {
    oneTile(d, cx + (i % 5) * (s / 4 + 3), y + (rows - 1) * (s + 4) + s - s / 4 - Math.floor(i / 5) * (s / 4 + 3), s, at + k * every);
  }
  cx += Math.min(u, 5) * (s / 4 + 3);
  return cx;
}

/** Hundreds, tens and ones of a number. */
export const placeValues = (n: number) => ({ h: Math.floor(n / 100), t: Math.floor((n % 100) / 10), o: n % 10 });

// ---------------------------------------------------------------------------------------------------
// Vessels and the pan balance (chapter 11, 14).

/**
 * A glass (a cup narrower at the bottom) with its rim from x to x + w at height `top`, `h` tall, filled to `fill`
 * (0 to 1) with a lightly shaded liquid whose top edge is drawn, so the level reads without colour.
 */
export function glass(d: Draw, x: number, top: number, w: number, h: number, fill: number, at: number, o: { hideAt?: number; dash?: boolean } = {}): void {
  const inset = w * 0.14;
  const yAt = (f: number) => top + h - h * f;
  const xl = (f: number) => x + inset * (1 - f);
  const xr = (f: number) => x + w - inset * (1 - f);
  if (fill > 0) {
    d.poly(
      [
        [xl(0), yAt(0)],
        [xr(0), yAt(0)],
        [xr(fill), yAt(fill)],
        [xl(fill), yAt(fill)],
      ],
      { role: 'primary', stroke: 0.5, fill: 'primary', fillOpacity: 0.25, at: at + 0.2, hideAt: o.hideAt },
    );
    d.line([xl(fill), yAt(fill)], [xr(fill), yAt(fill)], { role: 'primary', stroke: 2.5, at: at + 0.2, hideAt: o.hideAt });
  }
  d.path(
    [
      [x, top],
      [xl(0), yAt(0)],
      [xr(0), yAt(0)],
      [x + w, top],
    ],
    { role: 'ink', stroke: 2.5, at, dur: 0.3, hideAt: o.hideAt, dash: o.dash },
  );
}

export type Tilt = 'left' | 'level' | 'right';

/**
 * A pan balance standing on y = `base`, beam centred on cx, half-width `arm`. `tilt` says which pan is lower
 * (the heavier side). Returns where the two pans' tops are, to stand things on.
 */
export function balance(d: Draw, cx: number, base: number, arm: number, tilt: Tilt, at: number): { left: Pt; right: Pt } {
  const top = base - 120;
  const dy = tilt === 'level' ? 0 : tilt === 'left' ? 14 : -14;
  const l: Pt = [cx - arm, top + dy];
  const r: Pt = [cx + arm, top - dy];
  d.line([cx, base], [cx, top - 6], { role: 'ink', stroke: 3, at, dur: 0.3 });
  d.line([cx - 26, base], [cx + 26, base], { role: 'ink', stroke: 3, at, dur: 0.2 });
  d.circle([cx, top], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at });
  d.line(l, r, { role: 'ink', stroke: 3, at, dur: 0.3 });
  const pan = (p: Pt): Pt => {
    const y = p[1] + 52;
    d.line(p, [p[0] - 30, y], { role: 'ink', stroke: 1.2, at: at + 0.2 });
    d.line(p, [p[0] + 30, y], { role: 'ink', stroke: 1.2, at: at + 0.2 });
    d.path(
      [
        [p[0] - 36, y],
        [p[0] - 26, y + 9],
        [p[0] + 26, y + 9],
        [p[0] + 36, y],
      ],
      { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: at + 0.2 },
    );
    d.line([p[0] - 36, y], [p[0] + 36, y], { role: 'ink', stroke: 1.5, at: at + 0.2 });
    return [p[0], y];
  };
  return { left: pan(l), right: pan(r) };
}

/** A packet standing on (x, y) (its bottom centre), `w` x `h`, with a short label. */
export function packet(d: Draw, x: number, y: number, w: number, h: number, label: string | Bi, at: number, role: Role = 'ink'): void {
  d.rect([x - w / 2, y - h], [x + w / 2, y], { role, stroke: 2, fill: 'glow', fillOpacity: 0.6, at, dur: 0.2 });
  if ((typeof label === 'string' ? label : label.en) !== '') {
    d.text([x, y - h / 2 + 4], label, { size: 12, at: at + 0.1 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Number-line hops (chapter 9, 12).

/** An arc hop from a to b above (or below) a line, with a label. */
export function hop(d: Draw, a: Pt, b: Pt, label: string, at: number, o: { below?: boolean; role?: Role; height?: number } = {}): void {
  const dir = o.below ? -1 : 1;
  const h = o.height ?? Math.min(30, Math.max(12, Math.abs(b[0] - a[0]) * 0.4));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - dir * h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: at + 0.4, dur: 0.1 });
  if (label !== '') {
    d.text([(a[0] + b[0]) / 2, o.below ? a[1] + h + 16 : a[1] - h - 6], label, { size: 13, role, at: at + 0.5, dur: 0.2 });
  }
}
