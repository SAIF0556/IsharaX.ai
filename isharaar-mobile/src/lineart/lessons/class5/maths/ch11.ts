/**
 * Picture lessons for Class 5 Maths, chapter 11: Grandmother’s Quilt (दादी माँ की रजाई). Book: Maths Mela, eemm111.pdf / ehmm111.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch11-`.
 * Test: __tests__/lineart/class5/maths/chapter11.test.ts.
 *
 * Hindi words are the Hindi book's: परिमिति, क्षेत्रफल, वर्ग इकाई, वर्ग से.मी., लंबाई, चौड़ाई, फीता, रजाई, दरी,
 * उद्यान, टाइल, आयत, वर्ग, त्रिभुज. Names: प्रीथा, आद्रित, दादी माँ, त्रिशा. Rectangles A, B, C are क, ख, ग in Hindi.
 * Every area and perimeter in the pictures is computed from the same sizes that draw them.
 */
import type { Draw } from '@/lineart/draw';
import { polar } from '@/lineart/gen/angles';
import { T, ask, brace, n, sideBrace, tag } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { polyominoPerimeter, type Cell } from '@/lineart/geometry';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Book numbers and the sizes behind the pictures.

export const area = (l: number, b: number): number => l * b;
export const perimeter = (l: number, b: number): number => 2 * l + 2 * b;

/** Lace lengths in the book (p. 142). The quilt's size (15 by 10 units) is ours: the book's picture cannot be counted. */
export const LACES = [
  { en: 'red lace', hi: 'लाल फीता', units: 40 },
  { en: 'green lace', hi: 'हरा फीता', units: 50 },
  { en: 'blue lace', hi: 'नीला फीता', units: 25 },
] as const;
export const QUILT = { l: 15, b: 10 } as const;
export const quiltBorder = perimeter(QUILT.l, QUILT.b);
export const lacesThatFit = LACES.filter(x => x.units >= quiltBorder);

/** Equal-sided shapes (p. 142): a five-sided shape with 4 cm sides, two equal-sided triangles tip to tip with 5 cm sides. */
export const PENTAGON = { sides: 5, side: 4 } as const;
export const BOWTIE = { sides: 6, side: 5 } as const;
/** Rectangles to draw with perimeters 26 cm and 18 cm (p. 142): length + breadth must be half the perimeter. */
export const rectsWithPerimeter = (p: number): Array<[number, number]> => {
  const half = p / 2;
  const out: Array<[number, number]> = [];
  for (let b = 1; b < half - b + 1; b++) out.push([half - b, b]);
  return out.filter(([l, b]) => l >= b);
};

/** Preetha's desk (p. 144): 9 by 6 unit squares; the green triangle is half a square, the red one half of a 3 by 3 square. */
export const DESK = { cols: 9, rows: 6 } as const;
export const deskArea = area(DESK.cols, DESK.rows);
export const DESK_TILES = { blue: deskArea / 1, green: deskArea / 0.5, red: deskArea / ((3 * 3) / 2) };

/** Rectangles A, B, C on the square grid (p. 145) and the two gardens (p. 145), in unit squares. */
export const ABC = [
  { name: T('A', 'क'), cols: 3, rows: 4 },
  { name: T('B', 'ख'), cols: 2, rows: 4 },
  { name: T('C', 'ग'), cols: 2, rows: 5 },
] as const;
export const GARDENS = [
  { name: T('Garden A', 'उद्यान क'), cols: 2, rows: 5 },
  { name: T('Garden B', 'उद्यान ख'), cols: 4, rows: 3 },
] as const;

/** Same area, different perimeters: three ways to lay 12 unit squares. */
export const TWELVE: Array<[number, number]> = [
  [4, 3],
  [6, 2],
  [12, 1],
];
/** Trisha's rectangles (p. 147): 2 by 3, then 3 by 4. */
export const TRISHA: Array<[number, number]> = [
  [2, 3],
  [3, 4],
];
/** A bigger area with the same perimeter: 5 by 1 and 3 by 3. */
export const SAME_P: Array<[number, number]> = [
  [5, 1],
  [3, 3],
];

/** The patchwork (p. 150): 6 rows of 4 patches; length 6 cm, breadth 4 cm. The square (p. 151) has 5 cm sides. */
export const PATCH = { l: 6, b: 4 } as const;
export const SQUARE = 5;

/** Word problems (p. 153). The figure is 32 cm long and 6 + 12 cm high. */
export const FIELD = { l: 42, b: 34 } as const;
export const GARDEN = { area: 64, l: 16 } as const;
export const FIGURE = { l: 32, top: 6, rest: 12 } as const;
export const gardenBreadth = GARDEN.area / GARDEN.l;
export const figureArea = area(FIGURE.l, FIGURE.top + FIGURE.rest);

/** The tile game (p. 154): dice 4, 1, 6; the figure grows until its perimeter is 24. Cells are [column, row]. */
export const GAME: Cell[][] = [
  [
    [0, 0],
    [1, 0],
    [2, 0],
    [0, 1],
  ],
  [[3, 0]],
  [
    [0, 2],
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 3],
    [4, 3],
  ],
];
export const gameShapes: Cell[][] = GAME.map((_, i) => GAME.slice(0, i + 1).flat());
export const gamePerimeters = gameShapes.map(polyominoPerimeter);

// ---------------------------------------------------------------------------------------------------
// Drawing.

interface RectOpts {
  at?: number;
  role?: Role;
  fill?: boolean;
  lines?: boolean;
  every?: number;
  opacity?: number;
}

/** A cols x rows rectangle of unit squares (side s), top-left at (x, y). Returns its corners. */
function gridRect(d: Draw, x: number, y: number, cols: number, rows: number, s: number, o: RectOpts = {}): { x1: number; y1: number } {
  const at = o.at ?? d.t;
  const role = o.role ?? 'primary';
  const x1 = x + cols * s;
  const y1 = y + rows * s;
  if (o.fill !== false) {
    if (o.every) {
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          d.rect([x + c * s, y + r * s], [x + (c + 1) * s, y + (r + 1) * s], { role, fill: role, fillOpacity: o.opacity ?? 0.3, stroke: 1, at: at + (r * cols + c) * o.every, dur: 0.15 });
    } else {
      d.rect([x, y], [x1, y1], { role, fill: role, fillOpacity: o.opacity ?? 0.3, noStroke: true, at, dur: 0.3 });
    }
  }
  if (o.lines !== false && !o.every) {
    for (let c = 1; c < cols; c++) d.line([x + c * s, y], [x + c * s, y1], { role: 'grid', stroke: 1, at, dur: 0.2 });
    for (let r = 1; r < rows; r++) d.line([x, y + r * s], [x1, y + r * s], { role: 'grid', stroke: 1, at, dur: 0.2 });
  }
  d.rect([x, y], [x1, y1], { role: o.role === 'accent' ? 'accent' : 'ink', stroke: 2, at, dur: 0.3 });
  return { x1, y1 };
}

/** Draws a set of unit cells with a 1 written on every outside edge. */
function tileShape(d: Draw, cells: readonly Cell[], x: number, y: number, s: number, at: number, ones: boolean, hot: readonly Cell[] = []): void {
  cells.forEach(([c, r]) => {
    const isHot = hot.some(([hc, hr]) => hc === c && hr === r);
    d.rect([x + c * s, y + r * s], [x + (c + 1) * s, y + (r + 1) * s], { role: isHot ? 'accent' : 'primary', fill: isHot ? 'accent' : 'primary', fillOpacity: isHot ? 0.35 : 0.25, stroke: isHot ? 2.5 : 1.5, at, dur: 0.2 });
  });
  if (!ones) return;
  const set = new Set(cells.map(([c, r]) => `${c},${r}`));
  const has = (c: number, r: number) => set.has(`${c},${r}`);
  cells.forEach(([c, r]) => {
    const cx = x + (c + 0.5) * s;
    const cy = y + (r + 0.5) * s;
    if (!has(c, r - 1)) d.text([cx, y + r * s - 3], '1', { size: 12, role: 'accent', at: at + 0.4 });
    if (!has(c, r + 1)) d.text([cx, y + (r + 1) * s + 12], '1', { size: 12, role: 'accent', at: at + 0.4 });
    if (!has(c - 1, r)) d.text([x + c * s - 5, cy + 4], '1', { size: 12, role: 'accent', at: at + 0.4 });
    if (!has(c + 1, r)) d.text([x + (c + 1) * s + 5, cy + 4], '1', { size: 12, role: 'accent', at: at + 0.4 });
  });
}

const regular = (c: Pt, sides: number, r: number, start = -90): Pt[] => Array.from({ length: sides }, (_, i) => polar(c, start + (360 / sides) * i, r));
const plus = (parts: readonly number[]): string => parts.join(' + ');

// ---------------------------------------------------------------------------------------------------
// Lessons.

const QS = 11;
const QX = 160 - (QUILT.l * QS) / 2;
const QY = 46;

const laceLesson: Lesson = {
  id: 'c5-maths-ch11-lace',
  section: 'perimeter',
  title: T('Lace for the quilt border', 'रजाई के किनारे के लिए फीता'),
  steps: [
    step(
      'border',
      T(`Grandmother wants lace all round the quilt. The length of the border is the perimeter: ${plus([QUILT.l, QUILT.b, QUILT.l, QUILT.b])} = ${quiltBorder} units.`, `दादी माँ रजाई के चारों ओर फीता लगाना चाहती हैं। किनारे की लंबाई परिमिति है: ${plus([QUILT.l, QUILT.b, QUILT.l, QUILT.b])} = ${quiltBorder} इकाइयाँ।`),
      d => {
        gridRect(d, QX, QY, QUILT.l, QUILT.b, QS, { at: 0.2, role: 'tint', opacity: 0.6 });
        const x1 = QX + QUILT.l * QS;
        const y1 = QY + QUILT.b * QS;
        d.path(
          [
            [QX, QY],
            [x1, QY],
            [x1, y1],
            [QX, y1],
            [QX, QY],
          ],
          { role: 'accent', stroke: 4, at: 1, dur: 2 },
        );
        brace(d, QX, x1, QY - 14, T(`${QUILT.l} units`, `${QUILT.l} इकाइयाँ`), { up: true, at: 0.6 });
        sideBrace(d, QX - 14, QY, y1, T(`${QUILT.b} units`, `${QUILT.b} इकाइयाँ`), { at: 0.8 });
        d.text([160, y1 + 30], `${plus([QUILT.l, QUILT.b, QUILT.l, QUILT.b])} = ${quiltBorder}`, { size: 16, role: 'accent', at: 3 });
      },
      ['grandmother', 'perimeter', 'border'],
    ),
    step(
      'laces',
      T('Put each lace beside the border. The red lace is too short and the blue one covers only half. The green lace is just enough.', 'हर फीते को किनारे के पास रखो। लाल फीता छोटा है और नीला केवल आधा ढकता है। हरा फीता ठीक पूरा है।'),
      d => {
        const k = 3.6;
        const x0 = 40;
        d.text([x0, 44], T(`border ${quiltBorder}`, `किनारा ${quiltBorder}`), { size: 13, anchor: 'start', at: 0.2 });
        d.line([x0, 54], [x0 + quiltBorder * k, 54], { role: 'ink', stroke: 4, at: 0.3, dur: 0.6 });
        LACES.forEach((lace, i) => {
          const y = 96 + i * 46;
          const fits = lace.units >= quiltBorder;
          d.text([x0, y - 10], T(`${lace.en} ${lace.units}`, `${lace.hi} ${lace.units}`), { size: 13, anchor: 'start', at: 0.8 + i * 0.6 });
          d.line([x0, y], [x0 + lace.units * k, y], { role: fits ? 'primary' : 'accent', stroke: 6, dash: !fits, at: 0.9 + i * 0.6, dur: 0.6 });
          d.line([x0 + quiltBorder * k, y - 12], [x0 + quiltBorder * k, y + 8], { role: 'grid', stroke: 1.5, dash: true, at: 0.9 + i * 0.6 });
          tag(d, 232, y - 20, 70, 24, fits ? T('enough', 'पूरा') : T('short', 'कम'), { at: 1.2 + i * 0.6, hot: fits, size: 13 });
        });
      },
      ['lace', 'length'],
      ask(T('Which lace covers the whole border?', 'कौन-सा फीता पूरे किनारे को ढकता है?'), T(`${lacesThatFit[0]?.en ?? ''} (${lacesThatFit[0]?.units ?? 0} units)`, `${lacesThatFit[0]?.hi ?? ''} (${lacesThatFit[0]?.units ?? 0} इकाइयाँ)`), [T('red lace (40 units)', 'लाल फीता (40 इकाइयाँ)'), T('blue lace (25 units)', 'नीला फीता (25 इकाइयाँ)')], 1, T(`The border is ${quiltBorder} units long. Only a lace of ${quiltBorder} units or more covers it.`, `किनारा ${quiltBorder} इकाई लंबा है। केवल ${quiltBorder} या अधिक इकाई का फीता उसे ढकता है।`)),
    ),
    step(
      'two',
      T(`With two kinds of lace: the two long sides need ${QUILT.l} + ${QUILT.l} = ${2 * QUILT.l} units and the two short sides need ${QUILT.b} + ${QUILT.b} = ${2 * QUILT.b} units.`, `दो तरह के फीते से: दोनों लंबी भुजाओं के लिए ${QUILT.l} + ${QUILT.l} = ${2 * QUILT.l} इकाइयाँ और दोनों छोटी भुजाओं के लिए ${QUILT.b} + ${QUILT.b} = ${2 * QUILT.b} इकाइयाँ।`),
      d => {
        gridRect(d, QX, QY, QUILT.l, QUILT.b, QS, { at: 0.2, role: 'tint', opacity: 0.6 });
        const x1 = QX + QUILT.l * QS;
        const y1 = QY + QUILT.b * QS;
        d.line([QX, QY], [x1, QY], { role: 'primary', stroke: 5, at: 0.6 });
        d.line([QX, y1], [x1, y1], { role: 'primary', stroke: 5, at: 0.8 });
        d.line([QX, QY], [QX, y1], { role: 'accent', stroke: 5, dash: true, at: 1.4 });
        d.line([x1, QY], [x1, y1], { role: 'accent', stroke: 5, dash: true, at: 1.6 });
        d.text([160, y1 + 26], T(`long sides: ${2 * QUILT.l}`, `लंबी भुजाएँ: ${2 * QUILT.l}`), { size: 14, role: 'primary', at: 1 });
        d.text([160, y1 + 46], T(`short sides (dashed): ${2 * QUILT.b}`, `छोटी भुजाएँ (टूटी रेखा): ${2 * QUILT.b}`), { size: 14, role: 'accent', at: 1.8 });
      },
      ['lace', 'opposite sides'],
    ),
  ],
};

const PENT_C: Pt = [88, 110];
const BOW_C: Pt = [236, 110];

const sidesLesson: Lesson = {
  id: 'c5-maths-ch11-equal-sides',
  section: 'perimeter',
  title: T('Perimeter of shapes with equal sides', 'समान भुजाओं वाली आकृतियों की परिमिति'),
  steps: [
    step(
      'shapes',
      T(`All sides are equal. The five-sided shape: ${PENTAGON.sides} × ${PENTAGON.side} = ${PENTAGON.sides * PENTAGON.side} cm. Two triangles tip to tip: ${BOWTIE.sides} × ${BOWTIE.side} = ${BOWTIE.sides * BOWTIE.side} cm.`, `सभी भुजाएँ समान हैं। पाँच भुजाओं वाली आकृति: ${PENTAGON.sides} × ${PENTAGON.side} = ${PENTAGON.sides * PENTAGON.side} से.मी.। नोक से नोक मिले दो त्रिभुज: ${BOWTIE.sides} × ${BOWTIE.side} = ${BOWTIE.sides * BOWTIE.side} से.मी.।`),
      d => {
        const pent = regular(PENT_C, 5, 42);
        d.poly(pent, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 0.2 });
        pent.forEach((p, i) => d.sideLabel(p, pent[(i + 1) % 5] ?? p, T(`${PENTAGON.side} cm`, `${PENTAGON.side} से.मी.`), 22, { size: 12, at: 0.6 + i * 0.15 }));
        const h = 40;
        const w = (2 * h) / Math.sqrt(3);
        const top: Pt[] = [
          [BOW_C[0] - w / 2, BOW_C[1] - h],
          [BOW_C[0] + w / 2, BOW_C[1] - h],
          BOW_C,
        ];
        const bottom: Pt[] = [BOW_C, [BOW_C[0] + w / 2, BOW_C[1] + h], [BOW_C[0] - w / 2, BOW_C[1] + h]];
        d.poly(top, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 1.6 });
        d.poly(bottom, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 1.6 });
        d.text([BOW_C[0], BOW_C[1] - h - 8], T(`${BOWTIE.side} cm`, `${BOWTIE.side} से.मी.`), { size: 12, at: 1.9 });
        d.text([88, 196], T(`${PENTAGON.sides} sides: ${PENTAGON.sides * PENTAGON.side} cm`, `${PENTAGON.sides} भुजाएँ: ${PENTAGON.sides * PENTAGON.side} से.मी.`), { size: 14, role: 'accent', at: 1.4 });
        d.text([236, 196], T(`${BOWTIE.sides} sides: ${BOWTIE.sides * BOWTIE.side} cm`, `${BOWTIE.sides} भुजाएँ: ${BOWTIE.sides * BOWTIE.side} से.मी.`), { size: 14, role: 'accent', at: 2.4 });
      },
      ['perimeter', 'shape', 'triangle'],
    ),
    step(
      'rectangles',
      T('A rectangle with perimeter 26 cm: length + breadth = 13 cm, so 8 cm and 5 cm. With perimeter 18 cm: 5 cm and 4 cm.', 'परिमिति 26 से.मी. वाला आयत: लंबाई + चौड़ाई = 13 से.मी., जैसे 8 से.मी. और 5 से.मी.। परिमिति 18 से.मी.: 5 से.मी. और 4 से.मी.।'),
      d => {
        const s = 12;
        const pairs: Array<[number, number]> = [
          [8, 5],
          [5, 4],
        ];
        pairs.forEach(([l, b], i) => {
          const x = 64;
          const y = i === 0 ? 44 : 140;
          const { x1, y1 } = gridRect(d, x, y, l, b, s, { at: 0.2 + i * 1.2 });
          brace(d, x, x1, y - 10, T(`${l} cm`, `${l} से.मी.`), { up: true, at: 0.4 + i * 1.2 });
          sideBrace(d, x - 12, y, y1, T(`${b} cm`, `${b} से.मी.`), { at: 0.5 + i * 1.2 });
          d.text([178, (y + y1) / 2 + 5], `${plus([l, b, l, b])} = ${perimeter(l, b)}`, { size: 14, role: 'accent', anchor: 'start', at: 0.8 + i * 1.2 });
        });
      },
      ['rectangle', 'perimeter'],
      ask(T('A rectangle is 6 cm by 3 cm. What is its perimeter?', 'एक आयत 6 से.मी. × 3 से.मी. है। उसकी परिमिति क्या है?'), T(`${perimeter(6, 3)} cm`, `${perimeter(6, 3)} से.मी.`), [T('9 cm', '9 से.मी.'), T('12 cm', '12 से.मी.')], 2, T('Go all round: 6 + 3 + 6 + 3 = 18 cm.', 'चारों ओर जोड़ो: 6 + 3 + 6 + 3 = 18 से.मी.।')),
    ),
  ],
};

const tilesLesson: Lesson = {
  id: 'c5-maths-ch11-tiles',
  section: 'area',
  title: T('Covering a table with tiles', 'मेज को टाइलों से ढकना'),
  steps: [
    step(
      'gaps',
      T('Triangles, squares and rectangles cover a table top with no gaps and no overlaps. Circles always leave gaps.', 'त्रिभुज, वर्ग और आयत मेज की सतह को बिना रिक्त स्थान छोड़े ढक लेते हैं। वृत्त हमेशा रिक्त स्थान छोड़ते हैं।'),
      d => {
        const boxes: Array<[number, number]> = [
          [25, 40],
          [175, 40],
          [25, 130],
          [175, 130],
        ];
        const w = 120;
        const h = 60;
        boxes.forEach(([x, y], i) => d.rect([x, y], [x + w, y + h], { role: 'ink', stroke: 2, at: 0.1 + i * 0.1 }));
        const [b0, b1, b2, b3] = boxes;
        if (b0) {
          for (let i = 0; i < 4; i++) {
            const x = b0[0] + (i * w) / 4;
            d.line([x, b0[1]], [x, b0[1] + h], { role: 'primary', stroke: 1.5, at: 0.4 });
            d.line([x, b0[1] + h], [x + w / 4, b0[1]], { role: 'primary', stroke: 1.5, at: 0.4 });
          }
          d.rect(b0, [b0[0] + w, b0[1] + h], { role: 'primary', fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 0.4 });
        }
        if (b1) {
          for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) d.circle([b1[0] + 15 + c * 30, b1[1] + 15 + r * 30], 15, { role: 'primary', stroke: 1.5, fill: 'primary', fillOpacity: 0.25, at: 0.8 });
        }
        if (b2) gridRect(d, b2[0], b2[1], 6, 3, h / 3, { at: 1.2 });
        if (b3) {
          for (let c = 0; c < 3; c++) d.rect([b3[0] + (c * w) / 3, b3[1]], [b3[0] + ((c + 1) * w) / 3, b3[1] + h], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 1.5, at: 1.6 });
        }
        d.text([85, 118], T('no gaps', 'रिक्त स्थान नहीं'), { size: 13, at: 0.6 });
        d.text([235, 118], T('gaps left', 'रिक्त स्थान बचे'), { size: 13, role: 'accent', at: 1 });
        d.text([85, 208], T('no gaps', 'रिक्त स्थान नहीं'), { size: 13, at: 1.4 });
        d.text([235, 208], T('no gaps', 'रिक्त स्थान नहीं'), { size: 13, at: 1.8 });
      },
      ['shape', 'triangle', 'square'],
    ),
    step(
      'desk',
      T(`Preetha's desk is ${DESK.cols} by ${DESK.rows} squares: ${deskArea} squares cover it. A small triangle is half a square, so ${DESK_TILES.green} of them. The big one covers 4½ squares: ${DESK_TILES.red}.`, `प्रीथा की मेज ${DESK.cols} × ${DESK.rows} वर्ग है: ${deskArea} वर्ग उसे ढकते हैं। छोटा त्रिभुज आधा वर्ग है, अतः ${DESK_TILES.green}। बड़ा त्रिभुज 4½ वर्ग ढकता है: ${DESK_TILES.red}।`),
      d => {
        const s = 22;
        const x = 160 - (DESK.cols * s) / 2;
        const y = 34;
        gridRect(d, x, y, DESK.cols, DESK.rows, s, { at: 0.2, fill: false });
        d.rect([x + s, y], [x + 2 * s, y + s], { role: 'primary', fill: 'primary', fillOpacity: 0.6, stroke: 2, at: 0.6 });
        d.poly(
          [
            [x + 3 * s, y + s],
            [x + 6 * s, y + s],
            [x + 6 * s, y + 4 * s],
          ],
          { role: 'accent', fill: 'accent', fillOpacity: 0.45, stroke: 2, at: 1 },
        );
        d.poly(
          [
            [x + 3 * s, y + 5 * s],
            [x + 4 * s, y + 6 * s],
            [x + 3 * s, y + 6 * s],
          ],
          { role: 'primary', fill: 'primary', fillOpacity: 0.6, stroke: 2, at: 1.4 },
        );
        d.text([62, 196], T(`squares: ${DESK_TILES.blue}`, `वर्ग: ${DESK_TILES.blue}`), { size: 13, at: 1.8 });
        d.text([166, 196], T(`small: ${DESK_TILES.green}`, `छोटे: ${DESK_TILES.green}`), { size: 13, at: 2.1 });
        d.text([262, 196], T(`big: ${DESK_TILES.red}`, `बड़े: ${DESK_TILES.red}`), { size: 13, role: 'accent', at: 2.4 });
      },
      ['area', 'square', 'triangle'],
      ask(T(`How many unit squares cover the ${DESK.cols} by ${DESK.rows} desk?`, `${DESK.cols} × ${DESK.rows} की मेज को कितने इकाई वर्ग ढकते हैं?`), T(String(deskArea), String(deskArea)), [T(String(DESK.cols + DESK.rows), String(DESK.cols + DESK.rows)), T(String(2 * deskArea), String(2 * deskArea))], 0, T(`${DESK.rows} rows of ${DESK.cols} squares: ${DESK.rows} × ${DESK.cols} = ${deskArea}.`, `${DESK.cols} वर्गों की ${DESK.rows} पंक्तियाँ: ${DESK.rows} × ${DESK.cols} = ${deskArea}।`)),
    ),
  ],
};

const gridLesson: Lesson = {
  id: 'c5-maths-ch11-square-grid',
  section: 'area',
  title: T('Comparing areas on a square grid', 'वर्ग जाल पर क्षेत्रफलों की तुलना'),
  steps: [
    step(
      'abc',
      T(`On a square grid, count the squares. A covers ${area(3, 4)}, B covers ${area(2, 4)} and C covers ${area(2, 5)}. A has the largest area.`, `वर्ग जाल पर वर्ग गिनो। क ${area(3, 4)} वर्ग ढकता है, ख ${area(2, 4)} और ग ${area(2, 5)}। क का क्षेत्रफल सबसे अधिक है।`),
      d => {
        const s = 22;
        const xs = [40, 140, 230];
        ABC.forEach((r, i) => {
          const x = xs[i] ?? 0;
          gridRect(d, x, 40, r.cols, r.rows, s, { at: 0.2 + i * 0.4, every: 0.05 });
          d.text([x + (r.cols * s) / 2, 32], r.name, { size: 15, at: 0.2 + i * 0.4 });
          d.text([x + (r.cols * s) / 2, 40 + 5 * s + 28], `${r.cols} × ${r.rows} = ${area(r.cols, r.rows)}`, { size: 14, role: area(r.cols, r.rows) === Math.max(...ABC.map(q => area(q.cols, q.rows))) ? 'accent' : 'ink', at: 2.4 + i * 0.3 });
        });
      },
      ['area', 'rectangle', 'grid'],
    ),
    step(
      'gardens',
      T(`A square with 1 unit sides has an area of 1 square unit. Garden A covers ${area(2, 5)} square cm and Garden B covers ${area(4, 3)} square cm.`, `1 इकाई भुजा वाले वर्ग का क्षेत्रफल 1 वर्ग इकाई है। उद्यान क ${area(2, 5)} वर्ग से.मी. और उद्यान ख ${area(4, 3)} वर्ग से.मी. ढकता है।`),
      d => {
        const s = 22;
        const x = 70;
        const y = 36;
        gridRect(d, x, y, 7, 6, s, { at: 0.1, fill: false });
        const [ga, gb] = GARDENS;
        if (ga) gridRect(d, x, y + s, ga.cols, ga.rows, s, { at: 0.5, every: 0.05 });
        if (gb) gridRect(d, x + 3 * s, y + s, gb.cols, gb.rows, s, { at: 1.4, every: 0.05, role: 'accent' });
        d.text([x + s, y + 4 * s], T('A', 'क'), { size: 15, at: 0.6 });
        d.text([x + 5 * s, y + 2.7 * s], T('B', 'ख'), { size: 15, role: 'accent', at: 1.5 });
        d.rect([26, 40], [26 + s, 40 + s], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 0.2 });
        d.text([37, 78], T('1 sq cm', '1 वर्ग से.मी.'), { size: 12, at: 0.3 });
        d.text([160, 196], T(`A: ${area(2, 5)}    B: ${area(4, 3)}`, `क: ${area(2, 5)}    ख: ${area(4, 3)}`), { size: 15, role: 'accent', at: 2.4 });
      },
      ['garden', 'area', 'grid'],
      ask(T('Which garden has the larger area?', 'किस उद्यान का क्षेत्रफल अधिक है?'), T('Garden B', 'उद्यान ख'), [T('Garden A', 'उद्यान क'), T('both the same', 'दोनों बराबर')], 0, T(`B covers ${area(4, 3)} squares and A covers ${area(2, 5)}.`, `ख ${area(4, 3)} वर्ग ढकता है और क ${area(2, 5)}।`)),
    ),
  ],
};

const sameLesson: Lesson = {
  id: 'c5-maths-ch11-same-area',
  section: 'compare',
  title: T('Same area, different perimeter', 'समान क्षेत्रफल, अलग परिमिति'),
  steps: [
    step(
      'twelve',
      T(`Lay 12 squares in three ways. The area is 12 square cm each time, but the perimeters are ${TWELVE.map(([l, b]) => perimeter(l, b)).join(', ')} cm.`, `12 वर्गों को तीन तरह से रखो। हर बार क्षेत्रफल 12 वर्ग से.मी. है, पर परिमितियाँ ${TWELVE.map(([l, b]) => perimeter(l, b)).join(', ')} से.मी. हैं।`),
      d => {
        const s = 14;
        const spots: Array<[number, number]> = [
          [24, 36],
          [24, 104],
          [24, 156],
        ];
        TWELVE.forEach(([l, b], i) => {
          const [x, y] = spots[i] ?? [0, 0];
          const { x1, y1 } = gridRect(d, x, y, l, b, s, { at: 0.2 + i * 0.8 });
          d.text([x1 + 10, (y + y1) / 2 + 5], T(`P = ${perimeter(l, b)} cm`, `परिमिति ${perimeter(l, b)}`), { size: 13, anchor: 'start', role: 'accent', at: 0.6 + i * 0.8 });
        });
      },
      ['area', 'perimeter', 'square'],
    ),
    step(
      'trisha',
      T("Trisha's bigger rectangle has a bigger perimeter too. But not always: 5 by 1 and 3 by 3 both have perimeter 12, yet areas 5 and 9.", 'त्रिशा के बड़े आयत की परिमिति भी बड़ी है। पर हमेशा नहीं: 5 × 1 और 3 × 3 दोनों की परिमिति 12 है, पर क्षेत्रफल 5 और 9 हैं।'),
      d => {
        const s = 15;
        const all = [...TRISHA, ...SAME_P];
        const xs = [14, 84, 170, 264];
        all.forEach(([l, b], i) => {
          const x = xs[i] ?? 0;
          const y = 44;
          gridRect(d, x, y, l, b, s, { at: 0.2 + i * 0.6, role: i < 2 ? 'primary' : 'accent' });
          d.text([x + (l * s) / 2, 140], T(`area ${area(l, b)}`, `क्षेत्रफल ${area(l, b)}`), { size: 12, at: 0.5 + i * 0.6 });
          d.text([x + (l * s) / 2, 158], T(`P ${perimeter(l, b)}`, `परिमिति ${perimeter(l, b)}`), { size: 12, role: 'accent', at: 0.6 + i * 0.6 });
        });
        d.line([150, 36], [150, 168], { role: 'grid', stroke: 1.5, dash: true, at: 1.4 });
        d.text([66, 196], T('Trisha', 'त्रिशा'), { size: 14, at: 1.2 });
        d.text([236, 196], T('same perimeter', 'समान परिमिति'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['area', 'perimeter', 'rectangle'],
      ask(T('12 squares make a 6 by 2 rectangle. What is its perimeter?', '12 वर्गों से 6 × 2 का आयत बनता है। उसकी परिमिति क्या है?'), T(`${perimeter(6, 2)} cm`, `${perimeter(6, 2)} से.मी.`), [T('12 cm', '12 से.मी.'), T('14 cm', '14 से.मी.')], 1, T('6 + 2 + 6 + 2 = 16 cm. The area stays 12 square cm.', '6 + 2 + 6 + 2 = 16 से.मी.। क्षेत्रफल 12 वर्ग से.मी. ही रहता है।')),
    ),
  ],
};

const formulaLesson: Lesson = {
  id: 'c5-maths-ch11-length-breadth',
  section: 'formula',
  title: T('Area = length × breadth', 'क्षेत्रफल = लंबाई × चौड़ाई'),
  steps: [
    step(
      'rows',
      T(`No need to count every patch: there are ${PATCH.b} rows of ${PATCH.l} patches. Area = length × breadth = ${PATCH.l} cm × ${PATCH.b} cm = ${area(PATCH.l, PATCH.b)} square cm.`, `हर टुकड़ा गिनना ज़रूरी नहीं: ${PATCH.l} टुकड़ों की ${PATCH.b} पंक्तियाँ हैं। क्षेत्रफल = लंबाई × चौड़ाई = ${PATCH.l} × ${PATCH.b} = ${area(PATCH.l, PATCH.b)} वर्ग से.मी.।`),
      d => {
        const s = 26;
        const x = 160 - (PATCH.l * s) / 2;
        const y = 50;
        for (let r = 0; r < PATCH.b; r++) gridRect(d, x, y + r * s, PATCH.l, 1, s, { at: 0.3 + r * 0.5, role: r % 2 ? 'primary' : 'tint', opacity: r % 2 ? 0.3 : 0.7 });
        brace(d, x, x + PATCH.l * s, y - 14, T(`length ${PATCH.l} cm`, `लंबाई ${PATCH.l} से.मी.`), { up: true, at: 2.4 });
        sideBrace(d, x - 14, y, y + PATCH.b * s, T(`breadth ${PATCH.b}`, `चौड़ाई ${PATCH.b}`), { at: 2.6 });
        d.text([160, y + PATCH.b * s + 30], `${PATCH.l} × ${PATCH.b} = ${area(PATCH.l, PATCH.b)}`, { size: 17, role: 'accent', at: 3 });
      },
      ['area', 'length', 'rectangle'],
    ),
    step(
      'perimeter',
      T(`Opposite sides of a rectangle are equal. Perimeter = 2 × length + 2 × breadth = 2 × ${PATCH.l} + 2 × ${PATCH.b} = ${perimeter(PATCH.l, PATCH.b)} cm.`, `आयत की आमने-सामने की भुजाएँ बराबर होती हैं। परिमिति = 2 × लंबाई + 2 × चौड़ाई = 2 × ${PATCH.l} + 2 × ${PATCH.b} = ${perimeter(PATCH.l, PATCH.b)} से.मी.।`),
      d => {
        const s = 26;
        const x = 160 - (PATCH.l * s) / 2;
        const y = 44;
        const { x1, y1 } = gridRect(d, x, y, PATCH.l, PATCH.b, s, { at: 0.2, role: 'tint', opacity: 0.6 });
        d.line([x, y], [x1, y], { role: 'primary', stroke: 4, at: 0.6 });
        d.line([x, y1], [x1, y1], { role: 'primary', stroke: 4, at: 0.8 });
        d.line([x, y], [x, y1], { role: 'accent', stroke: 4, dash: true, at: 1.2 });
        d.line([x1, y], [x1, y1], { role: 'accent', stroke: 4, dash: true, at: 1.4 });
        d.text([x - 16, (y + y1) / 2 + 5], String(PATCH.b), { size: 14, role: 'accent', at: 1.2 });
        d.text([x1 + 16, (y + y1) / 2 + 5], String(PATCH.b), { size: 14, role: 'accent', at: 1.4 });
        d.text([160, y - 8], String(PATCH.l), { size: 14, role: 'primary', at: 0.6 });
        d.text([160, y1 + 18], String(PATCH.l), { size: 14, role: 'primary', at: 0.8 });
        d.text([160, y1 + 44], `2 × ${PATCH.l} + 2 × ${PATCH.b} = ${perimeter(PATCH.l, PATCH.b)}`, { size: 16, role: 'accent', at: 2 });
      },
      ['perimeter', 'opposite sides'],
    ),
    step(
      'square',
      T(`A square has 4 equal sides. With 5 cm sides: area = 5 × 5 = ${SQUARE * SQUARE} square cm and perimeter = 4 × 5 = ${4 * SQUARE} cm.`, `वर्ग की 4 भुजाएँ बराबर होती हैं। 5 से.मी. भुजा: क्षेत्रफल = 5 × 5 = ${SQUARE * SQUARE} वर्ग से.मी. और परिमिति = 4 × 5 = ${4 * SQUARE} से.मी.।`),
      d => {
        const s = 24;
        const x = 30;
        const y = 44;
        const { x1, y1 } = gridRect(d, x, y, SQUARE, SQUARE, s, { at: 0.2, every: 0.04 });
        brace(d, x, x1, y - 14, T(`${SQUARE} cm`, `${SQUARE} से.मी.`), { up: true, at: 1.4 });
        sideBrace(d, x1 + 14, y, y1, T(`${SQUARE} cm`, `${SQUARE} से.मी.`), { right: true, at: 1.5 });
        tag(d, 206, 70, 106, 30, T(`area ${SQUARE * SQUARE}`, `क्षेत्रफल ${SQUARE * SQUARE}`), { at: 1.8, hot: true, size: 14 });
        tag(d, 206, 120, 106, 30, T(`perimeter ${4 * SQUARE}`, `परिमिति ${4 * SQUARE}`), { at: 2.2, size: 14 });
      },
      ['square', 'area', 'perimeter'],
      ask(T('A square has 5 cm sides. What is its area?', 'एक वर्ग की भुजा 5 से.मी. है। उसका क्षेत्रफल क्या है?'), T(`${SQUARE * SQUARE} square cm`, `${SQUARE * SQUARE} वर्ग से.मी.`), [T(`${4 * SQUARE} square cm`, `${4 * SQUARE} वर्ग से.मी.`), T('10 square cm', '10 वर्ग से.मी.')], 0, T('Area = length × length = 5 × 5 = 25. 20 cm is its perimeter.', 'क्षेत्रफल = लंबाई × लंबाई = 5 × 5 = 25। 20 से.मी. उसकी परिमिति है।')),
    ),
  ],
};

const problemsLesson: Lesson = {
  id: 'c5-maths-ch11-problems',
  section: 'problems',
  title: T('Fields, gardens and figures', 'खेत, उद्यान और आकृतियाँ'),
  steps: [
    step(
      'field',
      T(`A field is ${FIELD.l} m long and ${FIELD.b} m wide. Its area is ${FIELD.l} × ${FIELD.b} = ${n(area(FIELD.l, FIELD.b))} square m.`, `एक खेत ${FIELD.l} मी. लंबा और ${FIELD.b} मी. चौड़ा है। उसका क्षेत्रफल ${FIELD.l} × ${FIELD.b} = ${n(area(FIELD.l, FIELD.b))} वर्ग मी. है।`),
      d => {
        const k = 4;
        const x = 160 - (FIELD.l * k) / 2;
        const y = 50;
        d.rect([x, y], [x + FIELD.l * k, y + FIELD.b * k], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2.5, at: 0.2 });
        brace(d, x, x + FIELD.l * k, y - 14, T(`${FIELD.l} m`, `${FIELD.l} मी.`), { up: true, at: 0.6 });
        sideBrace(d, x - 14, y, y + FIELD.b * k, T(`${FIELD.b} m`, `${FIELD.b} मी.`), { at: 0.8 });
        d.text([160, y + (FIELD.b * k) / 2 + 6], `${FIELD.l} × ${FIELD.b} = ${n(area(FIELD.l, FIELD.b))}`, { size: 16, role: 'accent', at: 1.4 });
        d.text([160, y + FIELD.b * k + 30], T(`${n(area(FIELD.l, FIELD.b))} square m`, `${n(area(FIELD.l, FIELD.b))} वर्ग मी.`), { size: 15, at: 1.8 });
      },
      ['area', 'metre'],
    ),
    step(
      'garden',
      T(`A garden has an area of ${GARDEN.area} square m and is ${GARDEN.l} m long. Breadth = ${GARDEN.area} ÷ ${GARDEN.l} = ${gardenBreadth} m, because ${GARDEN.l} × ${gardenBreadth} = ${GARDEN.area}.`, `एक उद्यान का क्षेत्रफल ${GARDEN.area} वर्ग मी. और लंबाई ${GARDEN.l} मी. है। चौड़ाई = ${GARDEN.area} ÷ ${GARDEN.l} = ${gardenBreadth} मी., क्योंकि ${GARDEN.l} × ${gardenBreadth} = ${GARDEN.area}।`),
      d => {
        const s = 16;
        const x = 160 - (GARDEN.l * s) / 2;
        const y = 64;
        const { x1, y1 } = gridRect(d, x, y, GARDEN.l, gardenBreadth, s, { at: 0.2 });
        brace(d, x, x1, y - 14, T(`${GARDEN.l} m`, `${GARDEN.l} मी.`), { up: true, at: 0.6 });
        sideBrace(d, x - 14, y, y1, '?', { at: 1, role: 'accent' });
        d.text([160, y1 + 34], `${GARDEN.area} ÷ ${GARDEN.l} = ${gardenBreadth}`, { size: 17, role: 'accent', at: 1.6 });
      },
      ['garden', 'area', 'length'],
    ),
    step(
      'figure',
      T(`The figure is ${FIGURE.l} cm long and ${FIGURE.top} + ${FIGURE.rest} = ${FIGURE.top + FIGURE.rest} cm high. Area = ${FIGURE.l} × ${FIGURE.top + FIGURE.rest} = ${figureArea} square cm.`, `आकृति ${FIGURE.l} से.मी. लंबी और ${FIGURE.top} + ${FIGURE.rest} = ${FIGURE.top + FIGURE.rest} से.मी. ऊँची है। क्षेत्रफल = ${FIGURE.l} × ${FIGURE.top + FIGURE.rest} = ${figureArea} वर्ग से.मी.।`),
      d => {
        const k = 7;
        const x = 160 - (FIGURE.l * k) / 2;
        const y = 50;
        const h = (FIGURE.top + FIGURE.rest) * k;
        d.rect([x, y], [x + FIGURE.l * k, y + h], { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2.5, at: 0.2 });
        d.line([x, y + FIGURE.top * k], [x + FIGURE.l * k, y + FIGURE.top * k], { role: 'grid', stroke: 1.5, dash: true, at: 0.4 });
        brace(d, x, x + FIGURE.l * k, y - 14, T(`${FIGURE.l} cm`, `${FIGURE.l} से.मी.`), { up: true, at: 0.6 });
        sideBrace(d, x - 14, y, y + FIGURE.top * k, `${FIGURE.top}`, { at: 0.8 });
        sideBrace(d, x - 14, y + FIGURE.top * k, y + h, `${FIGURE.rest}`, { at: 1 });
        d.text([160, y + h / 2 + 12], `${FIGURE.l} × ${FIGURE.top + FIGURE.rest} = ${figureArea}`, { size: 16, role: 'accent', at: 1.6 });
      },
      ['area', 'rectangle'],
      ask(T(`A garden is ${GARDEN.l} m long with area ${GARDEN.area} square m. What is its breadth?`, `एक उद्यान ${GARDEN.l} मी. लंबा है, क्षेत्रफल ${GARDEN.area} वर्ग मी.। चौड़ाई क्या है?`), T(`${gardenBreadth} m`, `${gardenBreadth} मी.`), [T(`${GARDEN.area - GARDEN.l} m`, `${GARDEN.area - GARDEN.l} मी.`), T('8 m', '8 मी.')], 2, T(`Divide the area by the length: ${GARDEN.area} ÷ ${GARDEN.l} = ${gardenBreadth}.`, `क्षेत्रफल को लंबाई से भाग दो: ${GARDEN.area} ÷ ${GARDEN.l} = ${gardenBreadth}।`)),
    ),
  ],
};

const gameLesson: Lesson = {
  id: 'c5-maths-ch11-tile-game',
  section: 'play',
  title: T('The tile game: reach perimeter 24', 'टाइल का खेल: परिमिति 24 तक'),
  steps: [
    step(
      'four',
      T(`Roll the die: 4. Place 4 tiles. Count every outside edge: the perimeter is ${gamePerimeters[0]}.`, `पासा फेंको: 4। 4 टाइलें रखो। हर बाहरी किनारा गिनो: परिमिति ${gamePerimeters[0]} है।`),
      d => {
        tileShape(d, gameShapes[0] ?? [], 100, 60, 34, 0.2, true);
        d.text([160, 200], `= ${gamePerimeters[0]}`, { size: 18, role: 'accent', at: 1.4 });
      },
      ['perimeter', 'square'],
    ),
    step(
      'grow',
      T(`The next player rolls 1 and adds a tile: perimeter ${gamePerimeters[1]}. Then 6 more tiles make it ${gamePerimeters[2]}. Whoever reaches 24 wins.`, `अगला खिलाड़ी 1 लाता है और एक टाइल जोड़ता है: परिमिति ${gamePerimeters[1]}। फिर 6 टाइलें और: ${gamePerimeters[2]}। जो 24 तक पहुँचे वह जीतता है।`),
      d => {
        const s = 24;
        tileShape(d, gameShapes[1] ?? [], 20, 50, s, 0.2, false, GAME[1]);
        d.text([68, 140], `= ${gamePerimeters[1]}`, { size: 16, role: 'accent', at: 0.8 });
        tileShape(d, gameShapes[2] ?? [], 160, 50, s, 1.4, true, GAME[2]);
        d.text([220, 210], `= ${gamePerimeters[2]}`, { size: 16, role: 'accent', at: 2.2 });
      },
      ['perimeter', 'shape'],
      ask(T('4 tiles in an L shape. What is the perimeter?', 'L आकार में 4 टाइलें। परिमिति क्या है?'), T(String(gamePerimeters[0]), String(gamePerimeters[0])), [T('8', '8'), T('16', '16')], 1, T('Count the outside edges only. Edges where two tiles touch are inside.', 'केवल बाहरी किनारे गिनो। जहाँ दो टाइलें मिलती हैं वे किनारे अंदर हैं।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'perimeter', title: T('Perimeter', 'परिमिति'), ref: '11' },
  { id: 'area', title: T('Area', 'क्षेत्रफल'), ref: '11' },
  { id: 'compare', title: T('Area and perimeter', 'क्षेत्रफल और परिमिति'), ref: '11' },
  { id: 'formula', title: T('Length × breadth', 'लंबाई × चौड़ाई'), ref: '11' },
  { id: 'problems', title: T('Solve', 'हल करो'), ref: '11' },
  { id: 'play', title: T("Let's play", 'आइए खेलें'), ref: '11' },
];

const lessons: Lesson[] = [laceLesson, sidesLesson, tilesLesson, gridLesson, sameLesson, formulaLesson, problemsLesson, gameLesson];

export const CHAPTER_11: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 11,
  topicId: 'class5.maths.11',
  title: chapterTitle(5, 'maths', 11),
  sections,
  lessons,
};
