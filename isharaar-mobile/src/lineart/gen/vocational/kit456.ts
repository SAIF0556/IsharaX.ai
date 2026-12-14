/**
 * Drawing helpers shared by the Class 6 Vocational Education chapters 4 to 6 (animation and games,
 * the school museum, cooking without fire): labelled cards, arrows, numbered steps and the small
 * pictures the three books need that the figure kit does not have (screen, block, museum, tools).
 * Pure drawing code: no randomness, no React.
 */
import type { Draw } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import { both, type Bi, type Pt, type Role } from '@/lineart/scene';

export interface CardOpts {
  role?: Role;
  at?: number;
  size?: number;
  dash?: boolean;
  fill?: Role;
  dur?: number;
  textRole?: Role;
  stroke?: number;
}

/** A labelled box. (x, y) is the top left corner. */
export function card(d: Draw, x: number, y: number, w: number, h: number, text: Bi | string | null, o: CardOpts = {}): void {
  d.rect([x, y], [x + w, y + h], {
    role: o.role ?? 'ink',
    at: o.at,
    dash: o.dash,
    fill: o.fill,
    dur: o.dur ?? 0.4,
    stroke: o.stroke ?? 2,
  });
  if (text !== null) {
    d.text([x + w / 2, y + h / 2 + (o.size ?? 13) * 0.35], typeof text === 'string' ? both(text) : text, {
      size: o.size ?? 13,
      role: o.textRole ?? 'ink',
      at: o.at,
    });
  }
}

/** A line with an arrow head at `b`. */
export function arrow(d: Draw, a: Pt, b: Pt, o: { role?: Role; at?: number; dur?: number; stroke?: number } = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const s = 7;
  const opts = { role: o.role ?? 'ink', at: o.at, dur: o.dur ?? 0.4, stroke: o.stroke ?? 2 };
  d.line(a, b, opts);
  d.path(
    [
      [b[0] - ux * s - uy * s * 0.6, b[1] - uy * s + ux * s * 0.6],
      b,
      [b[0] - ux * s + uy * s * 0.6, b[1] - uy * s - ux * s * 0.6],
    ],
    opts,
  );
}

/** A circle holding a step number, so the order never depends on colour. */
export function num(d: Draw, c: Pt, n: number, o: { role?: Role; at?: number; r?: number } = {}): void {
  const r = o.r ?? 11;
  d.circle(c, r, { role: o.role ?? 'accent', at: o.at, dur: 0.3, stroke: 2 });
  d.text([c[0], c[1] + 5], String(n), { size: 14, role: 'ink', at: o.at });
}

/** A short word under or over a picture. */
export function say(d: Draw, c: Pt, text: Bi | string, o: { size?: number; role?: Role; at?: number; anchor?: 'start' | 'middle' | 'end' } = {}): void {
  d.text(c, typeof text === 'string' ? both(text) : text, { size: o.size ?? 14, role: o.role ?? 'ink', at: o.at, anchor: o.anchor });
}

/** A row of numbered cards joined by arrows: the steps of a method. Cards appear one after another. */
export function flowRow(d: Draw, items: Bi[], o: { y?: number; h?: number; x0?: number; x1?: number; size?: number; at?: number; gap?: number; every?: number } = {}): void {
  const n = items.length;
  const x0 = o.x0 ?? 28;
  const x1 = o.x1 ?? 292;
  const gap = o.gap ?? 14;
  const w = (x1 - x0 - gap * (n - 1)) / n;
  const y = o.y ?? 90;
  const h = o.h ?? 56;
  const t0 = o.at ?? 0;
  const every = o.every ?? 0.7;
  items.forEach((it, i) => {
    const x = x0 + i * (w + gap);
    const at = t0 + i * every;
    card(d, x, y, w, h, it, { at, size: o.size ?? 13 });
    num(d, [x + 9, y - 12], i + 1, { at, r: 10 });
    if (i < n - 1) arrow(d, [x + w + 1, y + h / 2], [x + w + gap - 1, y + h / 2], { at: at + 0.3 });
  });
}

/** A column of numbered lines (steps down the page), each with a short text. */
export function stepList(d: Draw, items: Bi[], o: { x?: number; y?: number; gap?: number; size?: number; at?: number; every?: number; w?: number } = {}): void {
  const x = o.x ?? 40;
  const y0 = o.y ?? 50;
  const gap = o.gap ?? 34;
  const w = o.w ?? 240;
  items.forEach((it, i) => {
    const at = (o.at ?? 0) + i * (o.every ?? 0.8);
    const y = y0 + i * gap;
    num(d, [x, y], i + 1, { at, r: 11 });
    card(d, x + 20, y - 13, w, 26, it, { at, size: o.size ?? 13 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Things for chapter 4 (computer and games).

/** A computer monitor with a stand; the screen is the box (x+6, y+6) to (x+w-6, y+h-6). */
export function monitor(d: Draw, x: number, y: number, w: number, h: number, o: { at?: number; role?: Role } = {}): void {
  const opts = { role: o.role ?? 'ink', at: o.at, dur: 0.4, stroke: 2 };
  d.rect([x, y], [x + w, y + h], opts);
  d.rect([x + 6, y + 6], [x + w - 6, y + h - 6], { role: 'grid', at: o.at, dur: 0.3 });
  d.line([x + w / 2, y + h], [x + w / 2, y + h + 10], opts);
  d.line([x + w / 2 - 16, y + h + 10], [x + w / 2 + 16, y + h + 10], opts);
}

/** A puzzle-like code block: a box with a small notch on top. Returns nothing; stack them with `blocks`. */
export function codeBlock(d: Draw, x: number, y: number, w: number, h: number, text: Bi | string, o: { role?: Role; at?: number; size?: number } = {}): void {
  const role = o.role ?? 'primary';
  d.poly(
    [[x, y], [x + 12, y], [x + 16, y + 5], [x + 26, y + 5], [x + 30, y], [x + w, y], [x + w, y + h], [x, y + h]],
    { role, at: o.at, dur: 0.4, stroke: 2 },
  );
  const empty = typeof text === 'string' ? text === '' : text.en === '' && text.hi === '';
  if (!empty) d.text([x + w / 2, y + h / 2 + 5], typeof text === 'string' ? both(text) : text, { size: o.size ?? 13, at: o.at, role: 'ink' });
}

/** A stack of code blocks falling into place one after another. */
export function blocks(d: Draw, x: number, y: number, w: number, items: Array<Bi | string>, o: { h?: number; at?: number; every?: number; roles?: Role[]; size?: number } = {}): void {
  const h = o.h ?? 30;
  items.forEach((it, i) => {
    codeBlock(d, x, y + i * h, w, h, it, { role: o.roles?.[i] ?? 'primary', at: (o.at ?? 0) + i * (o.every ?? 0.6), size: o.size });
  });
}

/** A small cartoon cat (the Scratch sprite), drawn in a -1..1 box. */
export const SPRITE: Glyph = p => {
  p.line([[-0.7, 0.2], [-0.7, -0.5], [-0.4, -0.2], [0.4, -0.2], [0.7, -0.5], [0.7, 0.2], [0.4, 0.7], [-0.4, 0.7]], 'ink', 2, true);
  p.ring([-0.25, 0.05], 0.09, 'ink', 2, true);
  p.ring([0.25, 0.05], 0.09, 'ink', 2, true);
  p.line([[-0.1, 0.3], [0, 0.4], [0.1, 0.3]], 'ink', 2);
  p.line([[-0.9, 0.2], [-0.5, 0.25]], 'ink', 1.5);
  p.line([[0.9, 0.2], [0.5, 0.25]], 'ink', 1.5);
};

/** A phone: tall rounded box with a screen. */
export const PHONE: Glyph = p => {
  p.line([[-0.5, -1], [0.5, -1], [0.5, 1], [-0.5, 1]], 'ink', 2, true);
  p.line([[-0.38, -0.8], [0.38, -0.8], [0.38, 0.65], [-0.38, 0.65]], 'grid', 1.5, true);
  p.ring([0, 0.82], 0.08, 'ink', 1.5);
};

/** A lamp (idea): bulb with a base. */
export const BULB: Glyph = p => {
  p.ring([0, -0.25], 0.6, 'accent', 2.5);
  p.line([[-0.25, 0.4], [-0.25, 0.75], [0.25, 0.75], [0.25, 0.4]], 'ink', 2);
  p.line([[-0.2, 0.9], [0.2, 0.9]], 'ink', 2);
  p.line([[0, -1], [0, -1.25]], 'accent', 2);
};

/** A pencil-and-paper storyboard frame is drawn with `card`; this is a simple speaker for sound. */
export const SPEAKER: Glyph = p => {
  p.line([[-0.9, -0.3], [-0.5, -0.3], [-0.1, -0.7], [-0.1, 0.7], [-0.5, 0.3], [-0.9, 0.3]], 'ink', 2, true);
  p.line([[0.25, -0.35], [0.45, 0], [0.25, 0.35]], 'ink', 2);
  p.line([[0.5, -0.65], [0.85, 0], [0.5, 0.65]], 'ink', 2);
};

/** A music note. */
export const NOTE: Glyph = p => {
  p.ring([-0.3, 0.6], 0.3, 'ink', 2, true);
  p.line([[0, 0.6], [0, -0.8], [0.7, -0.5]], 'ink', 2);
};

/** A flag (the "start" event). */
export const FLAG: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1]], 'ink', 2.5);
  p.line([[-0.6, -1], [0.7, -0.6], [-0.6, -0.2]], 'primary', 2, true, 'tint');
};

/** A tick mark and a cross, for do and do not. */
export const TICK: Glyph = p => p.line([[-0.8, 0], [-0.25, 0.6], [0.8, -0.7]], 'primary', 3.5);
export const CROSS: Glyph = p => {
  p.line([[-0.7, -0.7], [0.7, 0.7]], 'accent', 3.5);
  p.line([[0.7, -0.7], [-0.7, 0.7]], 'accent', 3.5);
};

// ---------------------------------------------------------------------------------------------------
// Things for chapter 5 (the museum).

/** A museum: steps, columns and a triangle roof. */
export const MUSEUM: Glyph = p => {
  p.line([[-1, -0.35], [0, -0.95], [1, -0.35]], 'ink', 2.5, true);
  [-0.7, -0.25, 0.25, 0.7].forEach(x => p.line([[x, -0.25], [x, 0.55]], 'ink', 3));
  p.line([[-1, 0.62], [1, 0.62]], 'ink', 2.5);
  p.line([[-1.1, 0.85], [1.1, 0.85]], 'ink', 2.5);
};

/** A coin with a mark. */
export const COIN: Glyph = p => {
  p.ring([0, 0], 0.85, 'ink', 2.5);
  p.ring([0, 0], 0.55, 'ink', 1.5);
  p.line([[0, -0.3], [0, 0.3]], 'ink', 2);
};

/** An old table lamp lantern. */
export const LANTERN: Glyph = p => {
  p.line([[-0.5, -0.6], [0.5, -0.6], [0.6, 0.7], [-0.6, 0.7]], 'ink', 2.5, true);
  p.line([[-0.35, -0.6], [-0.35, -0.95], [0.35, -0.95], [0.35, -0.6]], 'ink', 2);
  p.line([[-0.35, -0.2], [0.35, -0.2]], 'ink', 1.5);
  p.line([[-0.35, 0.3], [0.35, 0.3]], 'ink', 1.5);
};

/** An old camera. */
export const CAMERA: Glyph = p => {
  p.line([[-0.95, -0.4], [0.95, -0.4], [0.95, 0.65], [-0.95, 0.65]], 'ink', 2.5, true);
  p.ring([0, 0.12], 0.4, 'ink', 2.5);
  p.line([[-0.4, -0.4], [-0.25, -0.65], [0.25, -0.65], [0.4, -0.4]], 'ink', 2);
};

/** An old telephone with a round dial. */
export const OLDPHONE: Glyph = p => {
  p.line([[-0.9, 0.7], [-0.7, 0.1], [0.7, 0.1], [0.9, 0.7]], 'ink', 2.5, true);
  p.line([[-0.8, 0.0], [-0.7, -0.35], [0.7, -0.35], [0.8, 0.0]], 'ink', 2.5, true);
  p.ring([0, 0.4], 0.25, 'ink', 2);
};

/** A scroll or manuscript. */
export const SCROLL: Glyph = p => {
  p.line([[-0.7, -0.8], [0.7, -0.8], [0.7, 0.8], [-0.7, 0.8]], 'ink', 2.5, true);
  [-0.4, -0.1, 0.2, 0.5].forEach(y => p.line([[-0.45, y], [0.45, y]], 'ink', 1.5));
};

/** A magnifying glass. */
export const LENS: Glyph = p => {
  p.ring([-0.2, -0.2], 0.6, 'ink', 3);
  p.line([[0.25, 0.25], [0.95, 0.95]], 'ink', 4);
};

/** A sign board on a post (an instruction plate). */
export const SIGN: Glyph = p => {
  p.line([[-0.8, -0.8], [0.8, -0.8], [0.8, 0.1], [-0.8, 0.1]], 'ink', 2.5, true);
  p.line([[0, 0.1], [0, 0.95]], 'ink', 3);
  p.line([[-0.5, -0.55], [0.5, -0.55]], 'ink', 1.5);
  p.line([[-0.5, -0.3], [0.3, -0.3]], 'ink', 1.5);
};

/** A hand with palm out (do not touch): a simple stop palm. */
export const PALM: Glyph = p => {
  p.line([[-0.6, 0.9], [-0.6, -0.1], [-0.65, -0.5], [-0.4, -0.5], [-0.35, -0.8], [-0.1, -0.8], [-0.1, -0.9], [0.15, -0.9], [0.15, -0.7], [0.4, -0.7], [0.4, -0.2], [0.65, 0.2], [0.4, 0.9]], 'ink', 2.5, true);
};

/** An old clay pot (matka) with a narrow neck and a pattern band. */
export const VASE: Glyph = p => {
  p.line([[-0.35, -0.95], [-0.3, -0.6], [-0.85, -0.05], [-0.7, 0.65], [-0.35, 0.95], [0.35, 0.95], [0.7, 0.65], [0.85, -0.05], [0.3, -0.6], [0.35, -0.95]], 'ink', 2.5, true);
  p.line([[-0.45, -0.95], [0.45, -0.95]], 'ink', 3);
  p.line([[-0.78, 0.15], [0.78, 0.15]], 'grid', 1.5);
  p.line([[-0.72, 0.4], [0.72, 0.4]], 'grid', 1.5);
};

/** A trowel for digging (archaeologist). */
export const TROWEL: Glyph = p => {
  p.line([[-0.9, 0.9], [-0.2, -0.2], [0.1, 0.1]], 'ink', 3);
  p.line([[-0.2, -0.2], [0.3, -0.9], [0.9, -0.5], [0.1, 0.1]], 'ink', 2.5, true);
};

// ---------------------------------------------------------------------------------------------------
// Things for chapter 6 (the kitchen).

/** A chopping board with a knife lying on it (shown flat, never in a hand). */
export const CHOPBOARD: Glyph = p => {
  p.line([[-0.9, -0.5], [0.6, -0.5], [0.6, 0.6], [-0.9, 0.6]], 'ink', 2.5, true);
  p.ring([0.4, -0.3], 0.09, 'ink', 1.5);
  p.line([[-0.6, 0.1], [0.2, 0.1]], 'ink', 3);
  p.line([[0.2, 0.1], [0.5, 0.1]], 'accent', 4);
};

/** A measuring cup with marks. */
export const MEASURECUP: Glyph = p => {
  p.line([[-0.6, -0.8], [-0.5, 0.8], [0.5, 0.8], [0.6, -0.8]], 'ink', 2.5);
  p.line([[0.6, -0.8], [0.9, -0.55]], 'ink', 2);
  [-0.35, 0, 0.35].forEach(y => p.line([[-0.5, y], [-0.2, y]], 'ink', 1.5));
};

/** A box grater. */
export const GRATER: Glyph = p => {
  p.line([[-0.5, 0.9], [-0.25, -0.9], [0.25, -0.9], [0.5, 0.9]], 'ink', 2.5, true);
  ([[-0.1, -0.5], [0.1, -0.1], [-0.1, 0.3]] as const).forEach(c => p.ring(c, 0.08, 'ink', 1.5));
  p.line([[-0.1, -0.85], [0.1, -0.85]], 'ink', 3);
};

/** A peeler. */
export const PEELER: Glyph = p => {
  p.line([[0, 0.95], [0, -0.1]], 'ink', 4);
  p.line([[-0.35, -0.1], [0.35, -0.1], [0.35, -0.85], [-0.35, -0.85]], 'ink', 2.5, true);
  p.line([[-0.1, -0.7], [0.1, -0.7], [0.1, -0.35], [-0.1, -0.35]], 'ink', 1.5, true);
};

/** A whisk. */
export const WHISK: Glyph = p => {
  p.line([[0, 0.95], [0, 0.2]], 'ink', 4);
  [-0.5, -0.25, 0.25, 0.5].forEach(x => p.line([[0, 0.2], [x * 0.5, -0.1], [x, -0.5], [x * 0.5, -0.85], [0, -0.95]], 'ink', 1.8));
};

/** A kitchen scale (taraazu): pan on a stand with a dial. */
export const SCALE: Glyph = p => {
  p.line([[-0.9, 0.9], [0.9, 0.9], [0.7, 0.3], [-0.7, 0.3]], 'ink', 2.5, true);
  p.ring([0, 0.6], 0.2, 'ink', 1.5);
  p.line([[-0.7, 0.2], [0.7, 0.2]], 'ink', 3);
  p.line([[-0.5, 0.2], [-0.4, -0.1], [0.4, -0.1], [0.5, 0.2]], 'ink', 2);
};

/** An air-tight jar with a lid. */
export const JAR: Glyph = p => {
  p.line([[-0.6, -0.55], [-0.7, 0.9], [0.7, 0.9], [0.6, -0.55]], 'ink', 2.5);
  p.line([[-0.7, -0.85], [0.7, -0.85], [0.7, -0.55], [-0.7, -0.55]], 'ink', 2.5, true);
  p.line([[-0.4, 0.2], [0.4, 0.2]], 'grid', 1.5);
};

/** A waste bin with a lid. */
export const BIN: Glyph = p => {
  p.line([[-0.7, -0.5], [-0.55, 0.95], [0.55, 0.95], [0.7, -0.5]], 'ink', 2.5, true);
  p.line([[-0.85, -0.5], [0.85, -0.5]], 'ink', 3);
  p.line([[-0.2, -0.5], [-0.15, -0.75], [0.15, -0.75], [0.2, -0.5]], 'ink', 2);
  p.line([[-0.2, -0.1], [-0.15, 0.6]], 'ink', 1.5);
  p.line([[0.2, -0.1], [0.15, 0.6]], 'ink', 1.5);
};

/** A lemon (an oval with two tips). */
export const LEMON: Glyph = p => {
  p.line([[-1, 0], [-0.6, -0.5], [0, -0.65], [0.6, -0.5], [1, 0], [0.6, 0.5], [0, 0.65], [-0.6, 0.5]], 'ink', 2.5, true, 'glow');
};

/** A piece of cloth (muslin) with wavy edge. */
export const CLOTH: Glyph = p => {
  p.line([[-0.9, -0.5], [-0.45, -0.65], [0, -0.5], [0.45, -0.65], [0.9, -0.5], [0.9, 0.5], [0.45, 0.65], [0, 0.5], [-0.45, 0.65], [-0.9, 0.5]], 'ink', 2.5, true);
  p.line([[-0.5, -0.2], [0.5, -0.2]], 'grid', 1.5);
  p.line([[-0.5, 0.2], [0.5, 0.2]], 'grid', 1.5);
};

/** A sprouting bean: a bean shape with a tiny shoot. */
export const SPROUT: Glyph = p => {
  p.line([[-0.7, 0.4], [-0.5, 0.0], [0.1, -0.05], [0.4, 0.3], [0, 0.65], [-0.5, 0.7]], 'ink', 2.5, true);
  p.line([[0.2, 0.0], [0.5, -0.5], [0.75, -0.9]], 'primary', 3);
};

/** An apron. */
export const APRON: Glyph = p => {
  p.line([[-0.35, -0.95], [-0.35, -0.5], [-0.8, -0.2], [-0.8, 0.95], [0.8, 0.95], [0.8, -0.2], [0.35, -0.5], [0.35, -0.95]], 'ink', 2.5);
  p.line([[-0.35, -0.5], [0.35, -0.5]], 'ink', 2);
  p.line([[-0.4, 0.1], [0.4, 0.1], [0.4, 0.5], [-0.4, 0.5]], 'ink', 1.5, true);
};

/** A bar of soap with bubbles (washing hands). */
export const SOAP: Glyph = p => {
  p.line([[-0.8, -0.2], [0.8, -0.2], [0.8, 0.5], [-0.8, 0.5]], 'ink', 2.5, true);
  p.ring([-0.2, -0.55], 0.15, 'ink', 1.5);
  p.ring([0.2, -0.75], 0.2, 'ink', 1.5);
  p.ring([0.5, -0.45], 0.1, 'ink', 1.5);
};
