/**
 * Picture lessons for Class 2 Maths, chapter 2: Shapes Around Us (3D Shapes). Book: Joyful Mathematics,
 * bejm102.pdf / bhjm102.pdf. Lesson ids start with `c2-maths-ch2-`.
 * Faces, edges and corners are counted from the kit's box (`BOX_FACES`, `BOX_EDGES`, `BOX_CORNERS`), the same
 * lists the pictures draw; __tests__/lineart/class2/maths/chapter2.test.ts checks them against the book.
 */
import type { Draw } from '@/lineart/draw';
import { thing } from '@/lineart/gen/figures';
import { BOX_CORNERS, BOX_EDGES, BOX_FACES, box, cone, cylinder, ellipsePts, numPick, pick, solid, sphere, type SolidKind } from '@/lineart/gen/class2/maths/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The facts of the chapter.

export const SOLID_NAME: Record<SolidKind, Bi> = {
  cube: cap('cube', 'घन'),
  cuboid: cap('cuboid', 'घनाभ'),
  cylinder: cap('cylinder', 'बेलन'),
  cone: cap('cone', 'शंकु'),
  sphere: cap('sphere', 'गोला'),
};
export const SOLIDS: SolidKind[] = ['cube', 'cuboid', 'cylinder', 'cone', 'sphere'];

/** A box (cube or cuboid): its faces, edges and corners, counted from the corner list the pictures use. */
export const BOX_PARTS = { faces: BOX_FACES.length, edges: BOX_EDGES.length, corners: BOX_CORNERS.length };

/** Corners (pointed tips) of each solid. A box's come from its corner list; a cone has its tip; round ones none. */
export const CORNERS: Record<SolidKind, number> = {
  cube: BOX_PARTS.corners,
  cuboid: BOX_PARTS.corners,
  cylinder: 0,
  cone: 1,
  sphere: 0,
};

/** The musical instruments of "Let us Do" and the solid each one looks like. */
export const INSTRUMENTS = { drum: 'cylinder', matka: 'sphere', shehnai: 'cone', harmonium: 'cuboid' } as const satisfies Record<string, SolidKind>;

/** The objects of "Let us Think" (our own drawings) and the solid each one looks like. */
export const LOOK_ALIKE = [
  { thing: cap('dice', 'पासा'), kind: 'cube' },
  { thing: cap('crayon box', 'क्रेयॉन का डिब्बा'), kind: 'cuboid' },
  { thing: cap('carrot', 'गाजर'), kind: 'cone' },
  { thing: cap('ice-cream cone', 'आइसक्रीम कोन'), kind: 'cone' },
  { thing: cap('chalk', 'चॉक'), kind: 'cylinder' },
  { thing: cap('bottle', 'बोतल'), kind: 'cylinder' },
  { thing: cap('ball', 'गेंद'), kind: 'sphere' },
] as const satisfies ReadonlyArray<{ thing: Bi; kind: SolidKind }>;

type ThingKey = 'carrot' | 'paperCone' | 'orange' | 'iceCream' | 'ball' | 'globe' | 'house' | 'laddoo' | 'pipe' | 'trunk' | 'books' | 'giftBox';
interface OddThing {
  key: ThingKey;
  name: Bi;
  kind: SolidKind;
}
const T = (key: ThingKey, en: string, hi: string, kind: SolidKind): OddThing => ({ key, name: cap(en, hi), kind });

/** "Cross the odd one out": three rows of four things (our own choice of things, same idea as the book). */
export const ODD_ROWS: OddThing[][] = [
  [T('carrot', 'carrot', 'गाजर', 'cone'), T('paperCone', 'paper cone', 'कागज़ का कोन', 'cone'), T('orange', 'orange', 'संतरा', 'sphere'), T('iceCream', 'ice-cream cone', 'आइसक्रीम कोन', 'cone')],
  [T('ball', 'ball', 'गेंद', 'sphere'), T('globe', 'globe', 'ग्लोब', 'sphere'), T('house', 'house', 'घर', 'cuboid'), T('laddoo', 'laddoo', 'लड्डू', 'sphere')],
  [T('pipe', 'pipe', 'पाइप', 'cylinder'), T('trunk', 'trunk', 'संदूक', 'cuboid'), T('books', 'books', 'किताबें', 'cuboid'), T('giftBox', 'gift box', 'उपहार पेटी', 'cube')],
];

/** Cube and cuboid are both box shapes; every other solid is its own kind. */
export const family = (k: SolidKind): string => (k === 'cube' || k === 'cuboid' ? 'box' : k);

/** The one thing in a row whose shape family no other thing in the row shares. */
export function oddOne(row: readonly OddThing[]): number {
  return row.findIndex(t => row.filter(u => family(u.kind) === family(t.kind)).length === 1);
}

// ---------------------------------------------------------------------------------------------------
// Drawings of our own things.

/** A cone lying on its side, tip at `tip`, `len` long, opening to the right. */
function lyingCone(d: Draw, tip: Pt, len: number, wide: number, at: number): void {
  const base: Pt = [tip[0] + len, tip[1]];
  d.poly([tip, [base[0], base[1] - wide / 2], [base[0], base[1] + wide / 2]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at, dur: 0.4 });
  d.poly(ellipsePts(base, wide * 0.16, wide / 2, 0, 360, 20).slice(0, 20), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: at + 0.3, dur: 0.3 });
}

function drum(d: Draw, c: Pt, w: number, h: number, at: number): void {
  cylinder(d, c, w, h, { at });
  const top = c[1] - h / 2 + w * 0.16;
  const bot = c[1] + h / 2;
  const n = 6;
  const zig = Array.from({ length: n + 1 }, (_, i) => [c[0] - w / 2 + (w * i) / n, i % 2 ? bot : top] as Pt);
  d.path(zig, { role: 'accent', stroke: 1.5, at: at + 0.6, dur: 0.4 });
}

function matka(d: Draw, c: Pt, r: number, at: number): void {
  sphere(d, c, r, { at });
  const neckY = c[1] - r * 0.92;
  d.poly(
    [
      [c[0] - r * 0.35, neckY],
      [c[0] - r * 0.42, neckY - r * 0.3],
      [c[0] + r * 0.42, neckY - r * 0.3],
      [c[0] + r * 0.35, neckY],
    ],
    { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: at + 0.4, dur: 0.3 },
  );
}

function shehnai(d: Draw, tip: Pt, len: number, at: number): void {
  lyingCone(d, tip, len, len * 0.36, at);
  d.line([tip[0] - 14, tip[1]], tip, { role: 'ink', stroke: 3, at, dur: 0.2 });
  for (let i = 0; i < 4; i++) {
    d.circle([tip[0] + len * (0.3 + i * 0.12), tip[1] - len * 0.02], 2, { role: 'ink', fill: 'ink', at: at + 0.6 + i * 0.1 });
  }
}

function harmonium(d: Draw, c: Pt, w: number, at: number): void {
  const p = box(d, c, w, w * 0.4, w * 0.45, { at });
  // White keys along the top front edge: the top face is corners 0, 1, 5, 4.
  const [a, b, e] = [p[0], p[1], p[4]];
  if (a && b && e) {
    const keys = 8;
    for (let i = 1; i < keys; i++) {
      const s = i / keys;
      const front: Pt = [a[0] + (b[0] - a[0]) * s, a[1]];
      d.line(front, [front[0] + (e[0] - a[0]) * 0.45, front[1] + (e[1] - a[1]) * 0.45], { role: 'ink', stroke: 1.2, at: at + 0.6 + i * 0.03 });
    }
  }
}

/** A star (Heena's decoration) of radius r. */
function star(d: Draw, c: Pt, r: number, at: number): void {
  thing(d, 'star', { at: c, size: r, start: at });
}

/** One of our own things for the odd-one-out rows, about 56 wide, centred on c. */
function drawThing(d: Draw, key: ThingKey, c: Pt, at: number): void {
  switch (key) {
    case 'carrot':
      thing(d, 'carrot', { at: c, size: 26, start: at });
      break;
    case 'paperCone':
      cone(d, c, 34, 54, { at });
      d.path([[c[0] - 9, c[1] + 6], [c[0], c[1] - 4], [c[0] + 9, c[1] + 6]], { role: 'accent', stroke: 1.5, at: at + 0.4 });
      break;
    case 'iceCream':
      cone(d, [c[0], c[1] + 6], 30, 46, { at, upsideDown: true });
      d.path(ellipsePts([c[0], c[1] - 17], 16, 14, 180, 360), { role: 'accent', stroke: 2.5, at: at + 0.4, dur: 0.3 });
      break;
    case 'orange':
      sphere(d, c, 22, { at, fill: 'accent' });
      d.path([[c[0], c[1] - 22], [c[0] + 8, c[1] - 30]], { role: 'primary', stroke: 2.5, at: at + 0.4 });
      break;
    case 'ball':
      thing(d, 'ball', { at: c, size: 24, start: at });
      break;
    case 'globe':
      thing(d, 'globe', { at: c, size: 26, start: at });
      break;
    case 'house':
      box(d, [c[0], c[1] + 6], 40, 30, 22, { at });
      d.poly([[c[0] - 26, c[1] - 6], [c[0] - 6, c[1] - 26], [c[0] + 20, c[1] - 26], [c[0] + 30, c[1] - 14]], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.4, at: at + 0.5 });
      break;
    case 'laddoo':
      sphere(d, c, 20, { at, fill: 'accent' });
      [[-8, -6], [6, -9], [9, 5], [-5, 8], [0, 0]].forEach(([dx, dy], i) => d.circle([c[0] + (dx ?? 0), c[1] + (dy ?? 0)], 1.5, { role: 'ink', fill: 'ink', at: at + 0.4 + i * 0.05 }));
      break;
    case 'pipe':
      cylinder(d, c, 20, 60, { at });
      break;
    case 'trunk':
      box(d, c, 48, 30, 24, { at });
      d.rect([c[0] - 8, c[1] - 6], [c[0] - 2, c[1] + 2], { role: 'ink', stroke: 1.5, at: at + 0.5 });
      break;
    case 'books':
      box(d, [c[0], c[1] + 10], 46, 12, 26, { at });
      box(d, [c[0] - 2, c[1] - 4], 42, 12, 24, { at: at + 0.3, fill: 'accent' });
      break;
    case 'giftBox':
      box(d, c, 34, 34, 34, { at });
      d.line([c[0] - 4, c[1] - 6], [c[0] - 4, c[1] + 22], { role: 'accent', stroke: 2.5, at: at + 0.5 });
      break;
  }
}

/** A thick cross over something that does not belong. */
function crossOut(d: Draw, c: Pt, r: number, at: number): void {
  d.line([c[0] - r, c[1] - r], [c[0] + r, c[1] + r], { role: 'accent', stroke: 4, at, dur: 0.3 });
  d.line([c[0] + r, c[1] - r], [c[0] - r, c[1] + r], { role: 'accent', stroke: 4, at: at + 0.2, dur: 0.3 });
}

const SECTION = { solids: 'solid-shapes', parts: 'faces-edges-corners' } as const;

// ---------------------------------------------------------------------------------------------------
// The five solid shapes.

const SOLID_X = [36, 98, 160, 222, 284];

const solidShapes: Lesson = {
  id: 'c2-maths-ch2-solid-shapes',
  section: SECTION.solids,
  title: cap('Five solid shapes', 'पाँच ठोस आकृतियाँ'),
  steps: [
    step(
      'boxes',
      cap('A cube and a cuboid are box shapes with flat faces. A cube is the same on every side.', 'घन और घनाभ डिब्बे जैसी आकृतियाँ हैं, इनकी सतहें सपाट हैं। घन हर ओर से एक जैसा है।'),
      d => {
        solid(d, 'cube', [100, 100], 110, { at: 0.1 });
        solid(d, 'cuboid', [228, 104], 120, { at: 0.8 });
        d.text([100, 178], SOLID_NAME.cube, { size: 18, role: 'primary', at: 0.7 });
        d.text([228, 178], SOLID_NAME.cuboid, { size: 18, role: 'primary', at: 1.4 });
      },
      ['cube', 'cuboid', 'shape'],
    ),
    step(
      'round',
      cap('A cylinder, a cone and a sphere have round, curved parts.', 'बेलन, शंकु और गोले में गोल, घुमावदार भाग हैं।'),
      d => {
        (['cylinder', 'cone', 'sphere'] as const).forEach((k, i) => {
          solid(d, k, [70 + i * 90, 100], 100, { at: 0.1 + i * 0.7 });
          d.text([70 + i * 90, 178], SOLID_NAME[k], { size: 18, role: 'primary', at: 0.6 + i * 0.7 });
        });
      },
      ['cylinder', 'cone', 'sphere'],
    ),
    step(
      'all-five',
      cap('Five solid shapes. Look for them in the things around you.', 'पाँच ठोस आकृतियाँ। इन्हें अपने आस-पास की चीज़ों में ढूँढ़ो।'),
      d => {
        SOLIDS.forEach((k, i) => {
          solid(d, k, [SOLID_X[i] ?? 160, 100], 54, { at: 0.1 + i * 0.4 });
          d.text([SOLID_X[i] ?? 160, 148], SOLID_NAME[k], { size: 13, role: 'primary', at: 0.4 + i * 0.4 });
        });
      },
      ['shape', 'cube', 'cuboid', 'cylinder', 'cone', 'sphere'],
      pick(cap('Which shape is like a ball?', 'कौन-सी आकृति गेंद जैसी है?'), SOLID_NAME.sphere, [SOLID_NAME.cone, SOLID_NAME.cube], cap('A ball is round all over, like a sphere.', 'गेंद हर ओर से गोल है, गोले जैसी।'), 2),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Musical instruments.

/** An instrument on the left, an arrow, and the solid it looks like on the right. */
function looksLike(d: Draw, draw: (at: number) => void, name: Bi, kind: SolidKind): void {
  draw(0.1);
  d.text([90, 190], name, { size: 16, at: 0.9 });
  d.line([150, 104], [182, 104], { role: 'grid', stroke: 2, at: 1.1, dur: 0.3 });
  d.path([[176, 98], [183, 104], [176, 110]], { role: 'grid', stroke: 2, at: 1.3 });
  solid(d, kind, [240, 104], 96, { at: 1.4 });
  d.text([240, 190], SOLID_NAME[kind], { size: 16, role: 'primary', at: 2 });
}

const instruments: Lesson = {
  id: 'c2-maths-ch2-instruments',
  section: SECTION.solids,
  title: cap('Shapes in musical instruments', 'संगीत के उपकरणों में आकृतियाँ'),
  steps: [
    step(
      'drum',
      cap('A drum is round and long, like a cylinder.', 'ड्रम गोल और लंबा है, बेलन जैसा।'),
      d => looksLike(d, at => drum(d, [90, 108], 84, 90, at), cap('drum', 'ड्रम'), INSTRUMENTS.drum),
      ['cylinder', 'shape'],
    ),
    step(
      'matka',
      cap('A matka is round all over, like a sphere.', 'मटका हर ओर से गोल है, गोले जैसा।'),
      d => looksLike(d, at => matka(d, [90, 114], 40, at), cap('matka', 'मटका'), INSTRUMENTS.matka),
      ['sphere', 'shape'],
    ),
    step(
      'shehnai',
      cap('A shehnai is thin at one end and wide at the other.', 'शहनाई एक सिरे पर पतली और दूसरे सिरे पर चौड़ी है।'),
      d => looksLike(d, at => shehnai(d, [40, 104], 100, at), cap('shehnai', 'शहनाई'), INSTRUMENTS.shehnai),
      ['cone', 'shape'],
      pick(cap('A shehnai looks like which shape?', 'शहनाई किस आकृति जैसी है?'), SOLID_NAME.cone, [SOLID_NAME.sphere, SOLID_NAME.cuboid], cap('Thin at one end, wide at the other: a cone.', 'एक सिरा पतला, दूसरा चौड़ा: शंकु।'), 0),
    ),
    step(
      'harmonium',
      cap('A harmonium is like a cuboid: flat faces and corners. A drum is round, with no corners.', 'हारमोनियम घनाभ जैसा है: सपाट सतहें और कोने। ड्रम गोल है, उसमें कोने नहीं।'),
      d => looksLike(d, at => harmonium(d, [90, 108], 96, at), cap('harmonium', 'हारमोनियम'), INSTRUMENTS.harmonium),
      ['cuboid', 'corner', 'face'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Things that look like solids ("Let us Think").

function lookAlikeRow(d: Draw, i: number, y: number, at: number): void {
  const row = LOOK_ALIKE[i];
  if (!row) {
    return;
  }
  d.text([80, y + 44], row.thing, { size: 14, at });
  d.text([160, y + 5], '→', { size: 18, role: 'grid', at: at + 0.3 });
  solid(d, row.kind, [214, y], 44, { at: at + 0.4 });
  d.text([246, y + 5], SOLID_NAME[row.kind], { size: 15, role: 'primary', anchor: 'start', at: at + 0.8 });
}

const lookAlike: Lesson = {
  id: 'c2-maths-ch2-look-alike',
  section: SECTION.solids,
  title: cap('What shape is it?', 'यह किस आकृति जैसा है?'),
  steps: [
    step(
      'dice-box',
      cap('A dice is a cube. A crayon box is a cuboid.', 'पासा घन है। क्रेयॉन का डिब्बा घनाभ है।'),
      d => {
        const dice = box(d, [80, 66], 40, 40, 40, { at: 0.1 });
        const f = dice[0];
        if (f) {
          [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]].forEach(([u, v], k) => d.circle([f[0] + 40 * (u ?? 0), f[1] + 40 * (v ?? 0)], 3, { role: 'ink', fill: 'ink', at: 0.6 + k * 0.1 }));
        }
        box(d, [80, 162], 76, 26, 30, { at: 1, fill: 'accent' });
        lookAlikeRow(d, 0, 66, 0.9);
        lookAlikeRow(d, 1, 162, 1.6);
      },
      ['cube', 'cuboid', 'box'],
    ),
    step(
      'carrot-cone',
      cap('A carrot and an ice-cream cone both look like a cone.', 'गाजर और आइसक्रीम कोन दोनों शंकु जैसे दिखते हैं।'),
      d => {
        thing(d, 'carrot', { at: [80, 66], size: 28, start: 0.1 });
        drawThing(d, 'iceCream', [80, 160], 1);
        lookAlikeRow(d, 2, 66, 0.8);
        lookAlikeRow(d, 3, 162, 1.6);
      },
      ['cone', 'carrot'],
    ),
    step(
      'bottle-ball',
      cap('A bottle is a cylinder. A ball is a sphere.', 'बोतल बेलन है। गेंद गोला है।'),
      d => {
        cylinder(d, [80, 60], 30, 54, { at: 0.1 });
        d.rect([73, 23], [87, 33], { role: 'ink', stroke: 2, at: 0.5 });
        thing(d, 'ball', { at: [80, 164], size: 22, start: 1 });
        lookAlikeRow(d, 5, 66, 0.8);
        lookAlikeRow(d, 6, 162, 1.6);
      },
      ['cylinder', 'sphere', 'bottle', 'ball'],
      pick(cap('A bottle looks like which shape?', 'बोतल किस आकृति जैसी है?'), SOLID_NAME.cylinder, [SOLID_NAME.cone, SOLID_NAME.cube], cap('It is round and long, with flat round ends.', 'यह गोल और लंबी है, दोनों सिरे सपाट और गोल।'), 1),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Odd one out.

const ROW_X = [46, 122, 198, 274];

function oddRow(d: Draw, r: number): void {
  const row = ODD_ROWS[r] ?? [];
  row.forEach((t, i) => {
    drawThing(d, t.key, [ROW_X[i] ?? 160, 92], 0.1 + i * 0.4);
    d.text([ROW_X[i] ?? 160, 146], t.name, { size: 12, at: 0.4 + i * 0.4 });
  });
  const odd = oddOne(row);
  const t = row[odd];
  if (t) {
    crossOut(d, [ROW_X[odd] ?? 160, 92], 26, 2.2);
    d.text([ROW_X[odd] ?? 160, 168], SOLID_NAME[t.kind], { size: 14, role: 'accent', at: 2.6 });
  }
}

const oddCaption = (r: number, en: (odd: string, kind: string) => string, hi: (odd: string, kind: string) => string): Bi => {
  const row = ODD_ROWS[r] ?? [];
  const t = row[oddOne(row)];
  return cap(en(t?.name.en ?? '', t ? SOLID_NAME[t.kind].en : ''), hi(t?.name.hi ?? '', t ? SOLID_NAME[t.kind].hi : ''));
};

const oddOneOut: Lesson = {
  id: 'c2-maths-ch2-odd-one-out',
  section: SECTION.solids,
  title: cap('Odd one out', 'सबसे अलग कौन?'),
  steps: [
    step(
      'cones',
      oddCaption(0, (o, k) => `Three of these are cones. The ${o} is a ${k}: it is the odd one out.`, (o, k) => `इनमें तीन शंकु हैं। ${o} ${k} है: वह सबसे अलग है।`),
      d => oddRow(d, 0),
      ['cone', 'sphere', 'orange'],
    ),
    step(
      'spheres',
      oddCaption(1, o => `Three of these are round like a ball. The ${o} is not.`, o => `इनमें तीन गेंद जैसे गोल हैं। ${o} नहीं।`),
      d => oddRow(d, 1),
      ['sphere', 'ball'],
      (() => {
        const row = ODD_ROWS[1] ?? [];
        const odd = row[oddOne(row)];
        const others = row.filter(t => t !== odd).slice(0, 2).map(t => t.name);
        return pick(cap('Which one is the odd one out?', 'सबसे अलग कौन है?'), odd?.name ?? cap('', ''), others, cap('It has flat faces and corners. The others are round.', 'इसमें सपाट सतहें और कोने हैं। बाकी गोल हैं।'), 2);
      })(),
    ),
    step(
      'boxes',
      oddCaption(2, (o, k) => `Three of these are box shapes. The ${o} is a ${k}.`, (o, k) => `इनमें तीन डिब्बे जैसी आकृतियाँ हैं। ${o} ${k} है।`),
      d => oddRow(d, 2),
      ['cylinder', 'box'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Heena and Atif decorate a gift box: faces, edges, corners.

const GIFT_C: Pt = [150, 118];
const GIFT = { w: 120, h: 70, depth: 70 };

function giftBox(d: Draw, at: number): Pt[] {
  return box(d, GIFT_C, GIFT.w, GIFT.h, GIFT.depth, { at });
}

/** The box opened flat: a cross of six faces (top row: back; middle: left, top, right, bottom... as a net). */
const NET: Array<[number, number]> = [
  [1, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [3, 1],
  [1, 2],
];

const giftBoxLesson: Lesson = {
  id: 'c2-maths-ch2-gift-box',
  section: SECTION.parts,
  title: cap("Heena and Atif's gift box", 'हिना और आतिफ की उपहार पेटी'),
  steps: [
    step(
      'stars',
      cap('Heena puts a star on each face of the box. We can see 3 faces. The others are hidden.', 'हिना पेटी की हर सतह पर एक सितारा लगाती है। हमें 3 सतहें दिखती हैं, बाकी छिपी हैं।'),
      d => {
        const p = giftBox(d, 0.1);
        const mid = (ids: number[]): Pt => {
          const pts = ids.map(i => p[i] ?? GIFT_C);
          return [pts.reduce((s, q) => s + q[0], 0) / pts.length, pts.reduce((s, q) => s + q[1], 0) / pts.length];
        };
        // Front, top and right faces; each number sits just off its star, inside the same face.
        const off: Pt[] = [[0, 26], [22, 5], [0, 28]];
        [mid([0, 1, 3, 2]), mid([0, 1, 5, 4]), mid([1, 5, 7, 3])].forEach((c, i) => {
          star(d, c, 12, 1 + i * 0.4);
          const o = off[i] ?? [0, 0];
          d.text([c[0] + o[0], c[1] + o[1]], String(i + 1), { size: 12, at: 1.2 + i * 0.4 });
        });
      },
      ['face', 'box'],
    ),
    step(
      'opened',
      cap(`Open the box flat. Now we see all ${BOX_PARTS.faces} faces, so we need ${BOX_PARTS.faces} stars.`, `पेटी खोलकर फैलाओ। अब सभी ${BOX_PARTS.faces} सतहें दिखती हैं, इसलिए ${BOX_PARTS.faces} सितारे चाहिए।`),
      d => {
        const s = 46;
        const x0 = 160 - 2 * s;
        const y0 = 120 - 1.5 * s;
        NET.slice(0, BOX_PARTS.faces).forEach(([cx, cy], i) => {
          const a: Pt = [x0 + cx * s, y0 + cy * s];
          d.rect(a, [a[0] + s, a[1] + s], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at: 0.1 + i * 0.25 });
          star(d, [a[0] + s / 2, a[1] + s / 2 - 4], 12, 0.3 + i * 0.25);
          d.text([a[0] + s - 8, a[1] + s - 5], String(i + 1), { size: 12, at: 0.4 + i * 0.25 });
        });
        d.text([160, 222], cap(`${BOX_PARTS.faces} faces`, `${BOX_PARTS.faces} सतहें`), { size: 18, role: 'primary', at: 2 });
      },
      ['face', 'six'],
    ),
    step(
      'ribbons',
      cap(`Atif puts a ribbon on each edge: ${BOX_PARTS.edges} ribbons. Some are short, some are long.`, `आतिफ हर किनारे पर फ़ीता लगाता है: ${BOX_PARTS.edges} फ़ीते। कुछ छोटे हैं, कुछ बड़े।`),
      d => {
        const p = giftBox(d, 0.1);
        BOX_EDGES.forEach(([a, b], i) => {
          const pa = p[a] ?? GIFT_C;
          const pb = p[b] ?? GIFT_C;
          const hidden = a === 6 || b === 6;
          d.line(pa, pb, { role: 'accent', stroke: hidden ? 2 : 4, dash: hidden, at: 0.8 + i * 0.25, dur: 0.2 });
          // The label sits beside the edge: outside the box for a seen edge, inside (and further along) for a hidden one.
          const t = hidden ? 0.6 : 0.4;
          const m: Pt = [pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t];
          const len = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) || 1;
          const n: Pt = [-(pb[1] - pa[1]) / len, (pb[0] - pa[0]) / len];
          const outward = n[0] * (m[0] - GIFT_C[0]) + n[1] * (m[1] - GIFT_C[1]) > 0 ? 1 : -1;
          const side = hidden ? -outward : outward;
          d.text([m[0] + n[0] * side * 11, m[1] + n[1] * side * 11 + 4], String(i + 1), { size: 12, at: 0.9 + i * 0.25 });
        });
      },
      ['edge'],
      numPick(cap('How many ribbons for all the edges?', 'सभी किनारों के लिए कितने फ़ीते?'), BOX_PARTS.edges, [BOX_PARTS.corners, BOX_PARTS.faces], cap('Count each edge once, the hidden ones too.', 'हर किनारा एक बार गिनो, छिपे हुए भी।'), 1),
    ),
    step(
      'pompoms',
      cap(`A pompom ball on each corner: ${BOX_PARTS.corners} pompoms.`, `हर कोने पर एक पोमपोम गेंद: ${BOX_PARTS.corners} पोमपोम।`),
      d => {
        const p = giftBox(d, 0.1);
        p.forEach((c, i) => {
          const hidden = i === 6;
          d.circle(c, 6, { role: 'accent', fill: hidden ? undefined : 'accent', dash: hidden, at: 0.8 + i * 0.25 });
          const away: Pt = [c[0] - GIFT_C[0], c[1] - GIFT_C[1]];
          const len = Math.hypot(away[0], away[1]) || 1;
          d.text([c[0] + (away[0] / len) * 16, c[1] + (away[1] / len) * 16 + 4], String(i + 1), { size: 12, at: 0.9 + i * 0.25 });
        });
      },
      ['corner'],
      numPick(cap('How many pompoms for all the corners?', 'सभी कोनों के लिए कितने पोमपोम?'), BOX_PARTS.corners, [BOX_PARTS.edges, BOX_PARTS.faces], cap('A box has 8 corners: 4 on top and 4 below.', 'डिब्बे में 8 कोने हैं: 4 ऊपर और 4 नीचे।'), 2),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Counting corners.

const corners: Lesson = {
  id: 'c2-maths-ch2-corners',
  section: SECTION.parts,
  title: cap('Count the corners', 'कोने गिनो'),
  steps: [
    step(
      'none',
      cap(`A sphere and a cylinder have no corners.`, `गोले और बेलन में कोई कोना नहीं होता।`),
      d => {
        sphere(d, [100, 100], 44, { at: 0.1 });
        cylinder(d, [220, 100], 70, 96, { at: 0.6 });
        d.text([100, 176], SOLID_NAME.sphere, { size: 16, role: 'primary', at: 1 });
        d.text([220, 176], SOLID_NAME.cylinder, { size: 16, role: 'primary', at: 1.2 });
        d.text([100, 204], cap(`${CORNERS.sphere} corners`, `${CORNERS.sphere} कोने`), { size: 16, at: 1.6 });
        d.text([220, 204], cap(`${CORNERS.cylinder} corners`, `${CORNERS.cylinder} कोने`), { size: 16, at: 1.8 });
      },
      ['sphere', 'cylinder', 'corner'],
    ),
    step(
      'one',
      cap('A cone has 1 corner, at its pointed tip.', 'शंकु में 1 कोना है, उसकी नुकीली चोटी पर।'),
      d => {
        const tip = cone(d, [160, 110], 90, 120, { at: 0.1 });
        d.circle(tip, 6, { role: 'accent', fill: 'accent', at: 1 });
        d.text([tip[0] + 40, tip[1] + 4], cap(`${CORNERS.cone} corner`, `${CORNERS.cone} कोना`), { size: 16, role: 'accent', anchor: 'start', at: 1.3 });
        d.text([160, 204], SOLID_NAME.cone, { size: 16, role: 'primary', at: 1.6 });
      },
      ['cone', 'corner'],
      numPick(cap('How many corners does a cone have?', 'शंकु में कितने कोने होते हैं?'), CORNERS.cone, [CORNERS.sphere, 2], cap('Only the pointed tip is a corner.', 'केवल नुकीली चोटी कोना है।'), 1),
    ),
    step(
      'eight',
      cap(`A cube and a cuboid each have ${BOX_PARTS.corners} corners.`, `घन और घनाभ, दोनों में ${BOX_PARTS.corners} कोने होते हैं।`),
      d => {
        [box(d, [92, 100], 70, 70, 70, { at: 0.1 }), box(d, [226, 104], 100, 52, 50, { at: 0.6 })].forEach((p, k) =>
          p.forEach((c, i) => d.circle(c, 4.5, { role: 'accent', fill: i === 6 ? undefined : 'accent', dash: i === 6, at: 1.2 + k * 0.8 + i * 0.08 })),
        );
        d.text([92, 186], SOLID_NAME.cube, { size: 16, role: 'primary', at: 1 });
        d.text([226, 186], SOLID_NAME.cuboid, { size: 16, role: 'primary', at: 1.4 });
        d.text([160, 218], cap(`${BOX_PARTS.corners} corners each`, `दोनों में ${BOX_PARTS.corners} कोने`), { size: 16, at: 2.8 });
      },
      ['cube', 'cuboid', 'corner'],
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 2,
  topicId: 'class2.maths.2',
  title: chapterTitle(2, 'maths', 2),
  sections: [
    { id: SECTION.solids, title: cap('Solid shapes around us', 'आस-पास की ठोस आकृतियाँ'), ref: '2' },
    { id: SECTION.parts, title: cap('Faces, edges and corners', 'सतह, किनारे और कोने'), ref: '2' },
  ],
  lessons: [solidShapes, instruments, lookAlike, oddOneOut, giftBoxLesson, corners],
};
