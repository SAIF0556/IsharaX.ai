/**
 * Pictures for Class 1 Maths chapter 1, Finding the Furry Cat! (where things are, before and after, groups).
 * Shared by the picture lessons and the quiz pictures, so a count in a caption and in a game comes from the same
 * constant as the drawing. Our own drawings, after the book's situations (a cat that hides, a train, Suwali's
 * buttons).
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, person, thing } from '@/lineart/gen/figures';
import { arrow, bed, bi, BOX, bogie, button, CAR, CHALK, ellipse, ENGINE, floor, HAT, JAR, LEAF, PEBBLE, ringAround, say, spotAt, spots, type Box } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

export const FLOOR_Y = 180;

/** Where the cat is in a picture. */
export type CatPlace = 'on' | 'under' | 'inside' | 'outside' | 'above' | 'below';

export const PLACE_WORD: Record<CatPlace, Bi> = {
  on: bi('on', 'पर'),
  under: bi('under', 'के नीचे'),
  inside: bi('inside', 'अंदर'),
  outside: bi('outside', 'बाहर'),
  above: bi('above', 'ऊपर'),
  below: bi('below', 'नीचे'),
};

const cat = (d: Draw, at: Pt, scale = 0.75, facing: 'left' | 'right' = 'right', at0?: number) =>
  animal(d, 'cat', { at, scale, facing, start: at0 });

/** A bed with the cat on it or under it; optional ball and pillow. */
export function bedPicture(d: Draw, place: 'on' | 'under' | null, o: { ball?: 'on' | 'under'; pillow?: boolean } = {}): void {
  floor(d, FLOOR_Y);
  bed(d, 60, 260, 120, FLOOR_Y);
  if (o.pillow) {
    d.poly(ellipse([105, 112], 20, 8, 16), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, dur: 0.3 });
  }
  d.after(0.6);
  if (o.ball) {
    const c: Pt = o.ball === 'on' ? [215, 110] : [225, FLOOR_Y - 10];
    d.circle(c, 10, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.6 });
    d.path([[c[0] - 10, c[1]], [c[0], c[1] - 4], [c[0] + 10, c[1]]], { role: 'ink', stroke: 1.5 });
    d.after(0.4);
  }
  if (place === 'on') {
    cat(d, [165, 120], 0.8);
  } else if (place === 'under') {
    cat(d, [150, FLOOR_Y], 0.62);
  }
  d.after(0.6);
}

/** A big open box with the cat inside (only its head and paws show) or sitting outside it. */
export function boxPicture(d: Draw, place: 'inside' | 'outside'): void {
  floor(d, FLOOR_Y);
  const bx = place === 'inside' ? 160 : 120;
  if (place === 'inside') {
    catFace(d, [bx, 100], 22);
  }
  glyph(d, BOX, { at: [bx, FLOOR_Y - 46], size: 52 });
  if (place === 'inside') {
    [-1, 1].forEach(s => d.circle([bx + s * 15, 118], 6, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: d.t + 0.2 }));
  } else {
    d.after(0.4);
    cat(d, [235, FLOOR_Y], 0.8, 'left');
  }
  d.after(0.6);
}

/** A cat's face seen from the front (for a cat peeping out of something). */
export function catFace(d: Draw, c: Pt, r: number): void {
  const [x, y] = c;
  d.circle(c, r, { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.9 });
  d.poly([[x - r * 0.8, y - r * 0.5], [x - r * 0.75, y - r * 1.35], [x - r * 0.25, y - r * 0.9]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.9 });
  d.poly([[x + r * 0.8, y - r * 0.5], [x + r * 0.75, y - r * 1.35], [x + r * 0.25, y - r * 0.9]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.9 });
  d.circle([x - r * 0.38, y - r * 0.15], r * 0.12, { role: 'ink', fill: 'ink', fillOpacity: 1 });
  d.circle([x + r * 0.38, y - r * 0.15], r * 0.12, { role: 'ink', fill: 'ink', fillOpacity: 1 });
  d.path([[x - r * 0.12, y + r * 0.2], [x, y + r * 0.32], [x + r * 0.12, y + r * 0.2]], { role: 'ink', stroke: 2 });
  [-1, 1].forEach(s => {
    d.line([x + s * r * 0.3, y + r * 0.35], [x + s * r * 1.2, y + r * 0.2], { role: 'ink', stroke: 1.5 });
    d.line([x + s * r * 0.3, y + r * 0.45], [x + s * r * 1.2, y + r * 0.55], { role: 'ink', stroke: 1.5 });
  });
}

/** The cat hops above a hat (a dashed arc shows the hop). */
export function hatPicture(d: Draw): void {
  floor(d, FLOOR_Y);
  glyph(d, HAT, { at: [160, FLOOR_Y - 14], size: 36 });
  d.after(0.5);
  d.path(
    Array.from({ length: 17 }, (_, i) => {
      const x = 60 + (200 * i) / 16;
      return [x, FLOOR_Y - 4 - 130 * Math.sin((Math.PI * i) / 16)] as Pt;
    }),
    { role: 'accent', stroke: 2, dash: true, dur: 1 },
  );
  d.after(0.6);
  cat(d, [160, 78], 0.7);
  d.after(0.5);
}

/** The cat hides below a mat: only a bump and its tail show. */
export function matPicture(d: Draw): void {
  floor(d, FLOOR_Y);
  const pts: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const x = 70 + 9 * i;
    const bump = Math.max(0, 1 - Math.abs(x - 160) / 50);
    return [x, FLOOR_Y - 4 - 34 * Math.sin((bump * Math.PI) / 2)] as Pt;
  });
  d.poly([...pts, [250, FLOOR_Y], [70, FLOOR_Y]], { role: 'ink', stroke: 3, fill: 'accent', fillOpacity: 0.35, dur: 0.6 });
  [74, 246].forEach(x => [0, 6, 12].forEach(k => d.line([x + (x < 160 ? -k / 3 : k / 3), FLOOR_Y - 4 + k / 4], [x + (x < 160 ? -10 : 10), FLOOR_Y - 2 + k / 2], { role: 'ink', stroke: 1.5 })));
  d.after(0.7);
  d.path([[205, FLOOR_Y - 3], [222, FLOOR_Y - 6], [234, FLOOR_Y - 20], [230, FLOOR_Y - 34], [238, FLOOR_Y - 42]], { role: 'ink', stroke: 3.5, dur: 0.5 });
  d.after(0.6);
}

/** A face: eyes and nose, then eyebrows above the eyes and a smile below the nose. Returns their centres. */
export function facePicture(d: Draw, o: { brows?: boolean; smile?: boolean; at?: number } = {}): { brows: Pt; smile: Pt } {
  const c: Pt = [160, 112];
  d.circle(c, 74, { role: 'ink', stroke: 3 });
  d.circle([128, 100], 7, { role: 'ink', fill: 'ink', fillOpacity: 1, dur: 0.2 });
  d.circle([192, 100], 7, { role: 'ink', fill: 'ink', fillOpacity: 1, dur: 0.2 });
  d.path([[160, 104], [151, 128], [163, 128]], { role: 'ink', stroke: 2.5 });
  d.after(0.6);
  if (o.brows) {
    d.path([[112, 84], [128, 77], [144, 82]], { role: 'primary', stroke: 4 });
    d.path([[176, 82], [192, 77], [208, 84]], { role: 'primary', stroke: 4 });
    d.after(0.6);
  }
  if (o.smile) {
    d.path(
      Array.from({ length: 11 }, (_, i) => [134 + 5.2 * i, 146 + 12 * Math.sin((Math.PI * i) / 10)] as Pt),
      { role: 'accent', stroke: 4 },
    );
    d.after(0.6);
  }
  return { brows: [160, 79], smile: [160, 152] };
}

/** A jar with the cat scratching its bottom. */
export function jarPicture(d: Draw): void {
  floor(d, FLOOR_Y);
  glyph(d, JAR, { at: [130, FLOOR_Y - 52], size: 52 });
  d.after(0.5);
  cat(d, [245, FLOOR_Y], 0.8, 'left');
  d.after(0.4);
  [0, 1, 2].forEach(i => d.line([178 + 6 * i, FLOOR_Y - 18], [172 + 6 * i, FLOOR_Y - 6], { role: 'accent', stroke: 2.5, at: d.t + 0.15 * i }));
  d.after(0.6);
}

/** A car with the cat on its top (roof). */
export function carPicture(d: Draw): void {
  floor(d, FLOOR_Y);
  glyph(d, CAR, { at: [160, FLOOR_Y - 46], size: 80 });
  d.after(0.5);
  cat(d, [165, 90], 0.75);
  d.after(0.6);
}

/** The National Flag: saffron at the top, white in the middle, green at the bottom, the chakra in the middle. */
export const FLAG_BANDS: readonly { word: Bi; fill?: 'accent' | 'primary' }[] = [
  { word: bi('saffron', 'केसरिया'), fill: 'accent' },
  { word: bi('white', 'सफ़ेद') },
  { word: bi('green', 'हरा'), fill: 'primary' },
];

export function flagPicture(d: Draw, o: { labels?: boolean; chakra?: boolean } = {}): void {
  d.line([46, 30], [46, 196], { role: 'ink', stroke: 4 });
  d.line([30, 196], [62, 196], { role: 'ink', stroke: 4 });
  const x0 = 48;
  const x1 = 208;
  FLAG_BANDS.forEach((b, i) => {
    const y = 36 + 34 * i;
    d.rect([x0, y], [x1, y + 34], { role: 'ink', stroke: 2.5, fill: b.fill, fillOpacity: b.fill ? 0.75 : undefined, at: d.t + 0.3 * i, dur: 0.4 });
    if (o.labels) {
      d.text([216, y + 22], b.word, { size: 15, anchor: 'start', at: d.t + 0.3 * i + 0.3 });
    }
  });
  d.after(1.2);
  if (o.chakra) {
    const c: Pt = [128, 87];
    d.circle(c, 14, { role: 'ink', stroke: 2 });
    for (let k = 0; k < 24; k += 1) {
      const a = (Math.PI * 2 * k) / 24;
      d.line(c, [c[0] + 14 * Math.cos(a), c[1] + 14 * Math.sin(a)], { role: 'ink', stroke: 1, dur: 0.2, at: d.t + 0.02 * k });
    }
    d.after(0.7);
  }
}

/** A train: an engine (facing left, at the front) and its bogies. Returns the centres (engine first). */
export interface TrainOpts {
  /** Index of the marked (red) bogie, 0 = the first bogie after the engine. */
  red?: number;
  /** Numbers written over bogies: a list of bogie indexes (0 = first bogie) and labels. */
  numbers?: ReadonlyArray<readonly [number, string]>;
  y?: number;
  /** Write "engine" under the engine. */
  engineLabel?: boolean;
}

export function trainPicture(d: Draw, bogies: number, o: TrainOpts = {}): Pt[] {
  const units = bogies + 1;
  const gap = Math.min(48, 272 / units);
  const size = gap * 0.46;
  const y = o.y ?? 132;
  const x0 = 160 - (gap * (units - 1)) / 2;
  /** Centre of unit `i` (0 = the engine, 1 = the first bogie). */
  const at = (i: number): Pt => [x0 + gap * i, y];
  const centres: Pt[] = Array.from({ length: units }, (_, i) => at(i));
  d.line([16, y + size * 0.95], [304, y + size * 0.95], { role: 'grid', stroke: 2, dur: 0.4 });
  centres.forEach((c, i) => {
    const t = d.t + 0.12 * i;
    glyph(d, i === 0 ? ENGINE : bogie(o.red === i - 1 ? 'accent' : undefined), { at: c, size, start: t, dur: 0.3 });
    if (i > 0) {
      d.line([c[0] - gap + size * 0.95, y + size * 0.2], [c[0] - size * 0.95, y + size * 0.2], { role: 'ink', stroke: 2, at: t });
    }
  });
  d.after(0.12 * units + 0.4);
  arrow(d, [x0 + 6, y - size - 22], [x0 - 26, y - size - 22], { dur: 0.3 });
  d.after(0.4);
  if (o.engineLabel) {
    d.text([x0, y + size + 22], bi('engine', 'इंजन'), { size: 14, role: 'primary' });
    d.after(0.4);
  }
  if (o.red !== undefined) {
    d.text([at(o.red + 1)[0], y + size + 22], bi('red', 'लाल'), { size: 14, role: 'accent' });
    d.after(0.4);
  }
  (o.numbers ?? []).forEach(([i, label], k) => {
    d.text([at(i + 1)[0], y - size - 8], label, { size: 17, role: 'primary', at: d.t + 0.4 * k });
  });
  d.after(0.4 * (o.numbers?.length ?? 0));
  return centres;
}

/** The book's train: an engine and 5 bogies; the third bogie is red. */
export const TRAIN = { bogies: 5, red: 2 } as const;
export const BOGIES_BEFORE_RED = TRAIN.red;
export const BOGIES_AFTER_RED = TRAIN.bogies - TRAIN.red - 1;

/** Children in a line making a train, facing left: the first child is at the front. */
export interface Child {
  name: Bi;
  look: 'boy' | 'girl';
}
export const FIRST_CHILD: Child = { name: bi('Rohit', 'रोहित'), look: 'boy' };
export const SECOND_CHILD: Child = { name: bi('Meera', 'मीरा'), look: 'girl' };
export const THIRD_CHILD: Child = { name: bi('Suwali', 'सुआली'), look: 'girl' };
export const CHILD_TRAIN: readonly Child[] = [FIRST_CHILD, SECOND_CHILD, THIRD_CHILD];
/** Where child `i` of the train stands (feet). */
export const childAt = (i: number): Pt => [100 + 70 * i, 186];

export function childTrainPicture(d: Draw, o: { names?: boolean } = {}): void {
  floor(d, 186);
  CHILD_TRAIN.forEach((c, i) => {
    person(d, { at: childAt(i), pose: i === 0 ? 'walk' : 'push', look: c.look, facing: 'left', height: 120, start: d.t + 0.3 * i });
  });
  d.after(0.3 * CHILD_TRAIN.length + 0.4);
  if (o.names) {
    CHILD_TRAIN.forEach((c, i) => d.text([childAt(i)[0], 210], c.name, { size: 16, at: d.t + 0.25 * i }));
    d.after(0.8);
  }
}

/** Things to sort into groups (Rohit's and Suwali's): pebbles, leaves and chalk. */
export const SORT_KINDS = [
  { key: 'pebble', g: PEBBLE, n: 4, word: bi('pebbles', 'कंकड़') },
  { key: 'leaf', g: LEAF, n: 5, word: bi('leaves', 'पत्तियाँ') },
  { key: 'chalk', g: CHALK, n: 3, word: bi('chalk', 'चॉक') },
] as const;

/** Scattered spots for the jumble, kinds mixed (hand placed, so nothing overlaps). */
const JUMBLE: readonly { kind: number; at: Pt }[] = [
  { kind: 0, at: [60, 60] },
  { kind: 1, at: [120, 50] },
  { kind: 2, at: [185, 62] },
  { kind: 1, at: [250, 52] },
  { kind: 0, at: [90, 100] },
  { kind: 1, at: [150, 95] },
  { kind: 2, at: [215, 105] },
  { kind: 0, at: [270, 96] },
  { kind: 1, at: [55, 145] },
  { kind: 2, at: [118, 140] },
  { kind: 0, at: [180, 150] },
  { kind: 1, at: [245, 145] },
];

export function sortPicture(d: Draw, sorted: boolean): void {
  if (!sorted) {
    JUMBLE.forEach((s, i) => {
      const k = SORT_KINDS[s.kind] ?? SORT_KINDS[0];
      glyph(d, k.g, { at: s.at, size: 14, start: d.t + 0.1 * i, dur: 0.3 });
    });
    d.after(0.1 * JUMBLE.length + 0.4);
    return;
  }
  SORT_KINDS.forEach((k, j) => {
    const box: Box = { x: 30 + 90 * j, y: 40, w: 80, h: 130 };
    const inner: Box = { x: box.x + 4, y: box.y + 6, w: box.w - 8, h: box.h - 12 };
    d.rect([box.x, box.y], [box.x + box.w, box.y + box.h], { role: 'grid', stroke: 2, dash: true, at: d.t + 0.2 * j });
    spots(k.n, inner, 2).forEach((p, i) => glyph(d, k.g, { at: p, size: 14, start: d.t + 0.2 * j + 0.1 * i, dur: 0.3 }));
    d.text([box.x + box.w / 2, 194], bi(`${k.n} ${k.word.en}`, `${k.n} ${k.word.hi}`), { size: 15, at: d.t + 0.2 * j + 0.6 });
  });
  d.after(1.4);
}

/** Suwali's buttons: shape and number of holes. */
export const BUTTONS: readonly { shape: 'round' | 'square'; holes: 2 | 4 }[] = [
  { shape: 'round', holes: 2 },
  { shape: 'square', holes: 4 },
  { shape: 'round', holes: 4 },
  { shape: 'square', holes: 2 },
  { shape: 'round', holes: 2 },
  { shape: 'square', holes: 4 },
  { shape: 'round', holes: 4 },
];

/** The buttons sorted into two groups, by shape or by holes. */
export function buttonGroups(by: 'shape' | 'holes'): { label: Bi; items: (typeof BUTTONS)[number][] }[] {
  return by === 'shape'
    ? [
        { label: bi('round', 'गोल'), items: BUTTONS.filter(b => b.shape === 'round') },
        { label: bi('square', 'चौकोर'), items: BUTTONS.filter(b => b.shape === 'square') },
      ]
    : [
        { label: bi('2 holes', '2 छेद'), items: BUTTONS.filter(b => b.holes === 2) },
        { label: bi('4 holes', '4 छेद'), items: BUTTONS.filter(b => b.holes === 4) },
      ];
}

export function buttonsPicture(d: Draw, by: 'shape' | 'holes'): void {
  buttonGroups(by).forEach((g, j) => {
    const box: Box = { x: 34 + 132 * j, y: 40, w: 120, h: 130 };
    const inner: Box = { x: box.x + 14, y: box.y + 16, w: box.w - 28, h: box.h - 32 };
    d.poly(ellipse([box.x + box.w / 2, box.y + box.h / 2], box.w / 2, box.h / 2, 28), { role: 'grid', stroke: 2, dash: true, at: d.t + 0.3 * j });
    g.items.forEach((b, i) =>
      glyph(d, button(b.shape, b.holes), { at: spotAt(i, g.items.length, inner, 2), size: 15, start: d.t + 0.3 * j + 0.1 * i, dur: 0.3 }),
    );
    d.text([box.x + box.w / 2, 196], g.label, { size: 16, at: d.t + 0.3 * j + 0.6 });
  });
  d.after(1.4);
}

/** A rack with three shelves: 1 ball on the top shelf, 2 books on the bottom shelf. */
export const RACK = { top: 1, bottom: 2 } as const;

export function rackPicture(d: Draw, o: { top?: boolean; bottom?: boolean; labels?: boolean } = {}): void {
  const x0 = 100;
  const x1 = 220;
  d.rect([x0, 30], [x1, 186], { role: 'ink', stroke: 3 });
  [82, 134].forEach(y => d.line([x0, y], [x1, y], { role: 'ink', stroke: 3 }));
  d.after(0.6);
  if (o.labels) {
    d.text([x1 + 8, 62], bi('top', 'सबसे ऊपर'), { size: 14, anchor: 'start' });
    d.text([x1 + 8, 166], bi('bottom', 'सबसे नीचे'), { size: 14, anchor: 'start' });
    d.after(0.5);
  }
  if (o.bottom) {
    spots(RACK.bottom, { x: x0, y: 138, w: x1 - x0, h: 48 }).forEach((p, i) => thing(d, 'book', { at: p, size: 19, start: d.t + 0.3 * i }));
    d.after(0.3 * RACK.bottom + 0.4);
  }
  if (o.top) {
    spots(RACK.top, { x: x0, y: 34, w: x1 - x0, h: 48 }).forEach((p, i) => thing(d, 'ball', { at: p, size: 18, start: d.t + 0.3 * i }));
    d.after(0.3 * RACK.top + 0.4);
  }
}

/** The word for a place, in big text in the bottom strip. */
export function placeWord(d: Draw, word: Bi): void {
  say(d, [160, 224], word, { size: 22, role: 'primary' });
}

/** A ring and a label pointing out one spot. */
export function pointOut(d: Draw, c: Pt, r: number, label: Bi, labelAt: Pt): void {
  ringAround(d, c, r);
  d.text(labelAt, label, { size: 15, role: 'accent', at: d.t + 0.3 });
  d.after(0.7);
}
