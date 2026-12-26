/**
 * Picture lessons for Class 4 Maths, chapter 2: Hide and Seek (लुका-छिपी). Book: Maths Mela, demm102.pdf /
 * dhmm102.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c4-maths-ch2-`.
 * Test: __tests__/lineart/class4/maths/chapter2.test.ts.
 *
 * Hindi words are the Hindi book's: शीर्ष दृश्य (top view), अग्र दृश्य (front view), पार्श्व दृश्य (side view),
 * रेखाचित्र (drawing), झोंपड़ी, पंक्ति (row), स्तंभ (column), मेज, जाल / ग्रिड, खजाने की खोज, प्रारंभ बिंदु, कदम,
 * दाईं / बाईं ओर, ऊपर, पुष्प, संतरा, आम, मार्ग, मानचित्र, प्रवेश द्वार, मंच, ड्रोन.
 */
import type { Draw } from '@/lineart/draw';
import { ground, person, thing } from '@/lineart/gen/figures';
import { arrow, askAt, bi, box, cuboid, ellipse, mark, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { drawSolid } from '@/lineart/lessons/class4/maths/ch1';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Things on the grids.

export type GridThing = 'car' | 'flower' | 'mango' | 'cat' | 'orange' | 'ball' | 'pencil' | 'apple' | 'bottle' | 'eraser' | 'bag' | 'notebook';
export const THING_NAME: Record<GridThing, Bi> = {
  car: bi('car', 'कार'),
  flower: bi('flower', 'पुष्प'),
  mango: bi('mango', 'आम'),
  cat: bi('cat', 'बिल्ली'),
  orange: bi('orange', 'संतरा'),
  ball: bi('ball', 'गेंद'),
  pencil: bi('pencil', 'पेंसिल'),
  apple: bi('apple', 'सेब'),
  bottle: bi('bottle', 'बोतल'),
  eraser: bi('eraser', 'रबड़'),
  bag: bi('bag', 'थैला'),
  notebook: bi('notebook', 'अभ्यास पुस्तिका'),
};

/** Draws a small picture of a grid thing centred on `c`; `s` is about half its width. */
export function drawThing(d: Draw, name: GridThing, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const o = { at, dur: 0.3 };
  switch (name) {
    case 'car':
      d.poly(
        [
          [x - s, y + s * 0.3],
          [x - s, y - s * 0.1],
          [x - s * 0.5, y - s * 0.1],
          [x - s * 0.3, y - s * 0.5],
          [x + s * 0.4, y - s * 0.5],
          [x + s * 0.6, y - s * 0.1],
          [x + s, y - s * 0.1],
          [x + s, y + s * 0.3],
        ],
        { ...o, role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.3 },
      );
      d.circle([x - s * 0.5, y + s * 0.35], s * 0.22, { ...o, role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1 });
      d.circle([x + s * 0.5, y + s * 0.35], s * 0.22, { ...o, role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1 });
      break;
    case 'mango':
      d.poly(ellipse([x, y], s * 0.9, s * 0.6, 20), { ...o, role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.5 });
      d.line([x + s * 0.6, y - s * 0.4], [x + s * 0.9, y - s * 0.8], { ...o, role: 'primary', stroke: 2.5 });
      break;
    case 'orange':
      d.circle([x, y], s * 0.75, { ...o, role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.7 });
      d.poly(ellipse([x + s * 0.25, y - s * 0.85], s * 0.3, s * 0.14, 10), { ...o, role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.6 });
      break;
    case 'cat':
      d.circle([x, y + s * 0.1], s * 0.65, { ...o, role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6 });
      d.path(
        [
          [x - s * 0.6, y - s * 0.15],
          [x - s * 0.55, y - s * 0.85],
          [x - s * 0.15, y - s * 0.5],
        ],
        { ...o, role: 'ink', stroke: 2 },
      );
      d.path(
        [
          [x + s * 0.6, y - s * 0.15],
          [x + s * 0.55, y - s * 0.85],
          [x + s * 0.15, y - s * 0.5],
        ],
        { ...o, role: 'ink', stroke: 2 },
      );
      d.circle([x - s * 0.25, y], s * 0.08, { ...o, role: 'ink', fill: 'ink', fillOpacity: 1 });
      d.circle([x + s * 0.25, y], s * 0.08, { ...o, role: 'ink', fill: 'ink', fillOpacity: 1 });
      break;
    case 'flower':
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        d.circle([x + s * 0.45 * Math.cos(a), y + s * 0.45 * Math.sin(a)], s * 0.32, { ...o, role: 'accent', stroke: 2 });
      }
      d.circle([x, y], s * 0.2, { ...o, role: 'accent', fill: 'accent', fillOpacity: 1 });
      break;
    case 'ball':
      thing(d, 'ball', { at: [x, y], size: s * 0.8, start: at });
      break;
    case 'pencil':
      thing(d, 'pencil', { at: [x, y], size: s, start: at });
      break;
    case 'apple':
      thing(d, 'apple', { at: [x, y], size: s * 0.8, start: at });
      break;
    case 'bottle':
      thing(d, 'bottle', { at: [x, y], size: s * 0.9, start: at });
      break;
    case 'eraser':
      d.rect([x - s * 0.8, y - s * 0.35], [x + s * 0.8, y + s * 0.35], { ...o, role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6 });
      d.rect([x + s * 0.2, y - s * 0.35], [x + s * 0.8, y + s * 0.35], { ...o, role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.4 });
      break;
    case 'bag':
      thing(d, 'bag', { at: [x, y], size: s * 0.9, start: at });
      break;
    case 'notebook':
      d.rect([x - s * 0.6, y - s * 0.75], [x + s * 0.6, y + s * 0.75], { ...o, role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6 });
      for (let k = 0; k < 4; k++) d.line([x - s * 0.4, y - s * 0.4 + k * s * 0.28], [x + s * 0.45, y - s * 0.4 + k * s * 0.28], { ...o, role: 'grid', stroke: 1.5 });
      break;
  }
}

/** A grid of `cols` × `rows` cells; row 1 is the bottom row and column 1 the left column, as in the book. */
export interface Board {
  cell: (col: number, row: number) => Pt;
  size: number;
}
export function board(d: Draw, cols: number, rows: number, x0: number, yBottom: number, size: number, at: number, numbers = true): Board {
  for (let i = 0; i <= cols; i++) d.line([x0 + i * size, yBottom], [x0 + i * size, yBottom - rows * size], { role: 'grid', stroke: 2, at, dur: 0.3 });
  for (let j = 0; j <= rows; j++) d.line([x0, yBottom - j * size], [x0 + cols * size, yBottom - j * size], { role: 'grid', stroke: 2, at, dur: 0.3 });
  if (numbers) {
    for (let i = 1; i <= cols; i++) d.text([x0 + (i - 0.5) * size, yBottom + 16], String(i), { size: 13, at: at + 0.2 });
    for (let j = 1; j <= rows; j++) d.text([x0 - 10, yBottom - (j - 0.5) * size + 5], String(j), { size: 13, at: at + 0.2 });
  }
  return { cell: (c, r) => [x0 + (c - 0.5) * size, yBottom - (r - 0.5) * size], size };
}

// ---------------------------------------------------------------------------------------------------
// Hide and seek (p. 24).

const hideSeek: Lesson = {
  id: 'c4-maths-ch2-hide-seek',
  section: 'views',
  title: bi('Who can see whom?', 'कौन किसे देख सकता है?'),
  steps: [
    step(
      'game',
      bi('The friends play hide and seek. Rani looks for them. Bholu hides behind the hut.', 'मित्र लुका-छिपी खेलते हैं। रानी उन्हें ढूँढती है। भोलू झोंपड़ी के पीछे छिपता है।'),
      d => {
        ground(d);
        thing(d, 'hut', { at: [160, 196], size: 55, start: 0.2 });
        person(d, { at: [50, 196], pose: 'stand', look: 'girl', height: 96, start: 0.6, facing: 'right' });
        person(d, { at: [280, 196], pose: 'squat', look: 'boy', height: 80, start: 1, facing: 'left' });
        d.text([50, 214], bi('Rani', 'रानी'), { size: 14, at: 0.8 });
        d.text([280, 214], bi('Bholu', 'भोलू'), { size: 14, at: 1.2 });
      },
      ['hide-and-seek'],
    ),
    step(
      'blocked',
      bi('Rani faces the hut. The hut is in the way, so she cannot see Bholu behind it.', 'रानी झोंपड़ी की ओर मुँह करती है। झोंपड़ी बीच में है, इसलिए वह उसके पीछे छिपे भोलू को नहीं देख पाती।'),
      d => {
        ground(d);
        thing(d, 'hut', { at: [160, 196], size: 55, start: 0.1 });
        person(d, { at: [50, 196], pose: 'stand', look: 'girl', height: 96, start: 0.1, facing: 'right' });
        person(d, { at: [280, 196], pose: 'squat', look: 'boy', height: 80, start: 0.1, facing: 'left' });
        d.line([62, 112], [112, 150], { role: 'accent', stroke: 2.5, dash: true, at: 0.8 });
        mark(d, [118, 140], false, { at: 1.4, size: 10 });
        d.text([140, 60], bi('cannot see', 'नहीं दिखता'), { size: 15, role: 'accent', at: 1.6 });
      },
      ['hide-and-seek', 'visible'],
    ),
    step(
      'top',
      bi('Mini sits high up in a tree. From the top she can see the hut and Bholu behind it.', 'मिनी पेड़ पर ऊँचे बैठी है। ऊपर से वह झोंपड़ी और उसके पीछे छिपे भोलू को देख सकती है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [60, 196], size: 55, start: 0.1 });
        thing(d, 'hut', { at: [160, 196], size: 55, start: 0.1 });
        person(d, { at: [280, 196], pose: 'squat', look: 'boy', height: 80, start: 0.1, facing: 'left' });
        person(d, { at: [64, 80], pose: 'sit', look: 'girl', height: 56, start: 0.4, facing: 'right' });
        d.text([64, 30], bi('Mini', 'मिनी'), { size: 14, at: 0.6 });
        d.line([78, 56], [274, 150], { role: 'primary', stroke: 2.5, dash: true, at: 1 });
        mark(d, [276, 126], true, { at: 1.6, size: 10 });
        d.text([250, 40], bi('can see', 'दिखता है'), { size: 15, role: 'primary', at: 1.8 });
      },
      ['hide-and-seek', 'top view'],
      askAt(
        bi('Who can see Bholu behind the hut?', 'झोंपड़ी के पीछे भोलू को कौन देख सकता है?'),
        bi('Mini, from the top', 'मिनी, ऊपर से'),
        [bi('Rani, from the front', 'रानी, सामने से'), bi('nobody', 'कोई नहीं')],
        0,
        bi('From high up, the hut does not hide him.', 'ऊँचाई से झोंपड़ी उसे नहीं छिपाती।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Top, front and side views (pp. 25-27).

export const VIEW = {
  top: bi('top view', 'शीर्ष दृश्य'),
  front: bi('front view', 'अग्र दृश्य'),
  side: bi('side view', 'पार्श्व दृश्य'),
} as const;

/** A brick (cm): long, wide and high. Each view shows two of the three. */
export const BRICK = { long: 23, wide: 11, high: 7 } as const;
export const brickViews = {
  top: [BRICK.long, BRICK.wide],
  front: [BRICK.long, BRICK.high],
  side: [BRICK.wide, BRICK.high],
} as const;

const views: Lesson = {
  id: 'c4-maths-ch2-views',
  section: 'views',
  title: bi('Top, front and side views', 'शीर्ष, अग्र और पार्श्व दृश्य'),
  steps: [
    step(
      'tree',
      bi('From the top, a tree looks like a round bush of leaves. From the front we also see its trunk.', 'ऊपर से पेड़ पत्तियों के गोल झुरमुट जैसा दिखता है। सामने से उसका तना भी दिखता है।'),
      d => {
        const c: Pt = [80, 110];
        for (let k = 0; k < 9; k++) {
          const a = (k * 2 * Math.PI) / 9;
          d.circle([c[0] + 34 * Math.cos(a), c[1] + 34 * Math.sin(a)], 20, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 0.2 + k * 0.05 });
        }
        d.circle(c, 30, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.7 });
        thing(d, 'tree', { at: [235, 180], size: 60, start: 1.2 });
        d.text([80, 200], VIEW.top, { size: 15, role: 'accent', at: 1 });
        d.text([235, 204], VIEW.front, { size: 15, role: 'accent', at: 1.6 });
      },
      ['top view', 'tree'],
    ),
    step(
      'brick',
      bi('Three children draw the same brick. Each one looks from a different side, so each drawing is different.', 'तीन बच्चे एक ही ईंट का रेखाचित्र बनाते हैं। हर एक अलग ओर से देखता है, इसलिए हर रेखाचित्र अलग है।'),
      d => {
        const u = 3.2;
        cuboid(d, 112, 76, BRICK.long * u, BRICK.high * u, BRICK.wide * u * 0.9, { at: 0.2, fill: 'accent' });
        const rects: Array<[Bi, readonly [number, number], number]> = [
          [VIEW.top, brickViews.top, 20],
          [VIEW.front, brickViews.front, 130],
          [VIEW.side, brickViews.side, 240],
        ];
        rects.forEach(([name, [w, h], x], i) => {
          const s = 3;
          d.rect([x, 150 - h * s], [x + w * s, 150], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 0.8 + i * 0.6 });
          if (i === 0) d.rect([x + 12, 150 - h * s + 8], [x + w * s - 12, 150 - 8], { role: 'ink', stroke: 1.5, at: 0.9 });
          d.text([x + (w * s) / 2, 172], name, { size: 14, at: 1 + i * 0.6 });
        });
      },
      ['brick', 'top view'],
    ),
    step(
      'shapes',
      bi('A cylinder looks like a circle from the top and a rectangle from the front. A cone looks like a triangle from the front.', 'बेलन ऊपर से वृत्त और सामने से आयत जैसा दिखता है। शंकु सामने से त्रिभुज जैसा दिखता है।'),
      d => {
        drawSolid(d, 'cylinder', 60, 120, 24, 0.2);
        drawSolid(d, 'cone', 60, 206, 24, 0.4);
        d.text([150, 36], VIEW.top, { size: 14, role: 'accent', at: 0.6 });
        d.text([250, 36], VIEW.front, { size: 14, role: 'accent', at: 0.6 });
        d.circle([150, 95], 22, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.9 });
        d.rect([230, 70], [270, 120], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 1.2 });
        d.circle([150, 180], 22, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 1.6 });
        d.circle([150, 180], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.7 });
        d.poly(
          [
            [250, 156],
            [272, 204],
            [228, 204],
          ],
          { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 2 },
        );
      },
      ['cylinder', 'cone', 'top view'],
      askAt(
        bi('What does a cone look like from the front?', 'शंकु सामने से कैसा दिखता है?'),
        bi('a triangle', 'त्रिभुज'),
        [bi('a circle', 'वृत्त'), bi('a square', 'वर्ग')],
        1,
        bi('From the front we see its sloping sides meet at the tip.', 'सामने से उसकी तिरछी भुजाएँ नोक पर मिलती दिखती हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Matchbox buildings (p. 27). Our own building: stacks of 1, 2 and 1 boxes in a row.

export const STACKS = [1, 2, 1] as const;

const boxy: Lesson = {
  id: 'c4-maths-ch2-boxy',
  section: 'views',
  title: bi('Matchbox buildings', 'माचिस की डिब्बियों के भवन'),
  steps: [
    step(
      'build',
      bi(`Jagat and Mini build with matchboxes: ${STACKS.join(', ')} boxes in three stacks.`, `जगत और मिनी माचिस की डिब्बियों से भवन बनाते हैं: तीन ढेरों में ${STACKS.join(', ')} डिब्बियाँ।`),
      d => {
        const w = 60;
        const h = 34;
        STACKS.forEach((n, i) => {
          for (let k = 0; k < n; k++) cuboid(d, 60 + i * w, 170 - k * h, w, h, 30, { at: 0.2 + (i * 2 + k) * 0.3, fill: 'accent' });
        });
        d.text([150, 210], bi(`${STACKS.reduce((a, b) => a + b, 0)} matchboxes`, `${STACKS.reduce((a, b) => a + b, 0)} डिब्बियाँ`), { size: 15, at: 2 });
      },
      ['matchbox'],
    ),
    step(
      'views',
      bi('The front view shows how tall each stack is. The top view shows only 3 boxes in a row.', 'अग्र दृश्य दिखाता है कि हर ढेर कितना ऊँचा है। शीर्ष दृश्य में केवल एक पंक्ति में 3 डिब्बियाँ दिखती हैं।'),
      d => {
        const w = 40;
        const h = 26;
        STACKS.forEach((n, i) => {
          for (let k = 0; k < n; k++) d.rect([20 + i * w, 160 - (k + 1) * h], [20 + (i + 1) * w, 160 - k * h], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.3, at: 0.3 + i * 0.3 });
          d.rect([180 + i * w, 110], [180 + (i + 1) * w, 140], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.3, at: 1.4 + i * 0.3 });
        });
        d.text([80, 190], VIEW.front, { size: 15, role: 'accent', at: 1 });
        d.text([240, 190], VIEW.top, { size: 15, role: 'accent', at: 2.2 });
      },
      ['matchbox', 'top view'],
      askAt(
        bi('Which view shows how tall the stacks are?', 'कौन-सा दृश्य ढेरों की ऊँचाई दिखाता है?'),
        VIEW.front,
        [VIEW.top],
        0,
        bi('From the top, all stacks look the same.', 'ऊपर से सभी ढेर एक जैसे दिखते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Cat finds Jagat (p. 28). Our own classroom of 3 rows and 3 desks; row 1 is next to the board.

export const DESKS: ReadonlyArray<{ row: number; desk: number; what: GridThing | 'jagat' }> = [
  { row: 1, desk: 3, what: 'jagat' },
  { row: 2, desk: 1, what: 'bag' },
  { row: 2, desk: 2, what: 'bottle' },
  { row: 3, desk: 2, what: 'notebook' },
];
export const APPLE_AT = { row: 2, desk: 3 } as const;
export const whatAt = (row: number, desk: number) => DESKS.find(x => x.row === row && x.desk === desk)?.what;

function classroom(d: Draw, at: number): (row: number, desk: number) => Pt {
  d.rect([82, 22], [238, 36], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.7, at });
  d.text([160, 52], bi('board', 'श्यामपट'), { size: 12, at });
  const pos = (row: number, desk: number): Pt => [92 + (desk - 1) * 68, 78 + (row - 1) * 50];
  for (let r = 1; r <= 3; r++) {
    d.text([28, pos(r, 1)[1] + 5], bi(`row ${r}`, `पंक्ति ${r}`), { size: 13, at: at + 0.2 });
    for (let k = 1; k <= 3; k++) {
      const [x, y] = pos(r, k);
      d.rect([x - 26, y - 16], [x + 26, y + 16], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: at + 0.1 });
    }
  }
  return pos;
}

function jagat(d: Draw, c: Pt, at: number): void {
  d.circle([c[0], c[1] - 4], 8, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at });
  d.path(
    [
      [c[0] - 13, c[1] + 14],
      [c[0] - 9, c[1] + 6],
      [c[0] + 9, c[1] + 6],
      [c[0] + 13, c[1] + 14],
    ],
    { role: 'ink', stroke: 2, at },
  );
}

const classroomLesson: Lesson = {
  id: 'c4-maths-ch2-classroom',
  section: 'position',
  title: bi('Cat finds Jagat', 'बिल्ली ने जगत को ढूँढ लिया'),
  steps: [
    step(
      'rows',
      bi('The desks are in rows. Row 1 is next to the board. In each row, count the desks from the left: 1, 2, 3.', 'मेजें पंक्तियों में हैं। पंक्ति 1 श्यामपट के पास है। हर पंक्ति में मेजें बाईं ओर से गिनो: 1, 2, 3।'),
      d => {
        const pos = classroom(d, 0.1);
        [1, 2, 3].forEach(k => d.text(pos(3, k), String(k), { size: 16, role: 'accent', at: 0.8 + k * 0.3 }));
      },
      ['classroom', 'column'],
    ),
    step(
      'jagat',
      bi('The cat looks in from the window. It finds Jagat at the third desk in the first row.', 'बिल्ली खिड़की से झाँकती है। उसे जगत पहली पंक्ति की तीसरी मेज पर मिलता है।'),
      d => {
        const pos = classroom(d, 0.1);
        DESKS.forEach((x, i) => {
          if (x.what === 'jagat') {
            jagat(d, pos(x.row, x.desk), 0.6);
            d.rect([pos(x.row, x.desk)[0] - 30, pos(x.row, x.desk)[1] - 20], [pos(x.row, x.desk)[0] + 30, pos(x.row, x.desk)[1] + 20], { role: 'accent', stroke: 3.5, at: 1.2 });
          } else drawThing(d, x.what, pos(x.row, x.desk), 12, 0.4 + i * 0.2);
        });
        d.text([262, 83], bi('Jagat', 'जगत'), { size: 13, role: 'accent', anchor: 'start', at: 1.4 });
        drawThing(d, 'cat', [294, 180], 14, 0.2);
        d.text([294, 210], bi('cat', 'बिल्ली'), { size: 12, at: 0.3 });
      },
      ['classroom', 'cat'],
    ),
    step(
      'apple',
      bi('An apple goes on desk 3 of row 2. Which thing sits on desk 2 of that same row?', 'पंक्ति 2 की मेज 3 पर एक सेब रखा। उसी पंक्ति की मेज 2 पर कौन-सी वस्तु है?'),
      d => {
        const pos = classroom(d, 0.1);
        DESKS.forEach(x => (x.what === 'jagat' ? jagat(d, pos(x.row, x.desk), 0.1) : drawThing(d, x.what, pos(x.row, x.desk), 12, 0.1)));
        drawThing(d, 'apple', pos(APPLE_AT.row, APPLE_AT.desk), 12, 1);
        d.rect([pos(APPLE_AT.row, APPLE_AT.desk)[0] - 30, pos(APPLE_AT.row, APPLE_AT.desk)[1] - 20], [pos(APPLE_AT.row, APPLE_AT.desk)[0] + 30, pos(APPLE_AT.row, APPLE_AT.desk)[1] + 20], { role: 'accent', stroke: 3.5, at: 1.2 });
      },
      ['apple', 'classroom'],
      askAt(
        bi('What is on the middle desk of row 2?', 'पंक्ति 2 की बीच वाली मेज पर क्या है?'),
        THING_NAME.bottle,
        [THING_NAME.bag, THING_NAME.notebook],
        2,
        bi('Row 2, desk 2 has the bottle.', 'पंक्ति 2 की मेज 2 पर बोतल है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Bholu's grid (p. 29): Rani's clues.

export const BHOLU_GRID: ReadonlyArray<{ thing: GridThing; col: number; row: number; clue: Bi }> = [
  { thing: 'ball', col: 1, row: 1, clue: bi('bottom left corner', 'बाईं ओर नीचे कोने में') },
  { thing: 'eraser', col: 3, row: 3, clue: bi('top right corner', 'दाईं ओर ऊपर कोने में') },
  { thing: 'pencil', col: 1, row: 3, clue: bi('top left corner', 'बाईं ओर ऊपर कोने में') },
  { thing: 'apple', col: 2, row: 2, clue: bi('row 2, column 2', 'पंक्ति 2, स्तंभ 2') },
  { thing: 'bottle', col: 2, row: 3, clue: bi('row 3, column 2', 'पंक्ति 3, स्तंभ 2') },
];
export const bholuAt = (col: number, row: number) => BHOLU_GRID.find(x => x.col === col && x.row === row)?.thing;

function bholuBoard(d: Draw, at: number): Board {
  const b = board(d, 3, 3, 110, 184, 52, at);
  d.text([110 + 78, 224], bi('column', 'स्तंभ'), { size: 13, role: 'primary', at });
  d.text([62, 110], bi('row', 'पंक्ति'), { size: 13, role: 'primary', at });
  return b;
}

const bholuGrid: Lesson = {
  id: 'c4-maths-ch2-grid-game',
  section: 'grid',
  title: bi('Bholu’s grid', 'भोलू का जाल'),
  steps: [
    step(
      'ball',
      bi('Rows are counted from the bottom and columns from the left. The ball goes in the bottom left corner: row 1, column 1.', 'पंक्तियाँ नीचे से और स्तंभ बाईं ओर से गिने जाते हैं। गेंद बाईं ओर नीचे के कोने में: पंक्ति 1, स्तंभ 1।'),
      d => {
        const b = bholuBoard(d, 0.1);
        drawThing(d, 'ball', b.cell(1, 1), 16, 1);
      },
      ['grid', 'ball'],
    ),
    step(
      'clues',
      bi('Follow Rani’s clues: eraser top right, pencil top left, apple in the middle, bottle in row 3, column 2.', 'रानी के संकेत मानो: रबड़ दाईं ओर ऊपर, पेंसिल बाईं ओर ऊपर, सेब बीच में, बोतल पंक्ति 3, स्तंभ 2 में।'),
      d => {
        const b = bholuBoard(d, 0.1);
        BHOLU_GRID.forEach((x, i) => drawThing(d, x.thing, b.cell(x.col, x.row), 16, 0.4 + i * 0.6));
      },
      ['grid', 'pencil', 'apple'],
      askAt(
        bi('What is in row 3, column 2?', 'पंक्ति 3, स्तंभ 2 में क्या है?'),
        THING_NAME[bholuAt(2, 3) ?? 'bottle'],
        [THING_NAME.pencil, THING_NAME.apple],
        1,
        bi('Go up to row 3, then to column 2: the bottle.', 'पंक्ति 3 तक ऊपर जाओ, फिर स्तंभ 2: बोतल।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Treasure hunt (pp. 30-31). The start is just left of row 1, column 1, so "4 steps right" reaches column 4.

export const TREASURE: ReadonlyArray<{ thing: GridThing; col: number; row: number }> = [
  { thing: 'car', col: 1, row: 4 },
  { thing: 'flower', col: 4, row: 4 },
  { thing: 'mango', col: 3, row: 3 },
  { thing: 'cat', col: 2, row: 2 },
  { thing: 'orange', col: 4, row: 1 },
];
export const START = { col: 0, row: 1 } as const;
export const stepsBetween = (a: { col: number; row: number }, b: { col: number; row: number }): number => Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
export const placeOf = (t: GridThing) => TREASURE.find(x => x.thing === t) ?? { thing: t, col: 0, row: 0 };
/** Mini's moves: 4 right (to the orange), then 2 left and 1 up (to the cat). */
export const MOVE1 = { col: START.col + 4, row: START.row };
export const MOVE2 = { col: MOVE1.col - 2, row: MOVE1.row + 1 };
export const AWAY1 = 3;
export const AWAY2 = 2;
/** The objects that fit both of Jagat's answers. */
export const secretFits = TREASURE.filter(x => stepsBetween(x, MOVE1) === AWAY1 && stepsBetween(x, MOVE2) === AWAY2).map(x => x.thing);

/** The book's 4 × 4 treasure-hunt grid; START points at row 1 from the left. */
export function treasureGrid(d: Draw, x0: number, yBottom: number, size: number, at: number, things = true): Board {
  const b = board(d, 4, 4, x0, yBottom, size, at);
  if (things) TREASURE.forEach(x => drawThing(d, x.thing, b.cell(x.col, x.row), size * 0.36, at + 0.2));
  const y = b.cell(1, 1)[1];
  arrow(d, [x0 - 70, y], [x0 - 20, y], { at, stroke: 2.5 });
  d.text([x0 - 52, y - 10], bi('START', 'प्रारंभ'), { size: 12, at });
  return b;
}
const treasureBoard = (d: Draw, at: number): Board => treasureGrid(d, 100, 184, 40, at);

/** A path of grid moves drawn as arrows from cell to cell. */
function walk(d: Draw, b: Board, from: { col: number; row: number }, moves: ReadonlyArray<readonly [number, number]>, at: number, role: 'accent' | 'primary' = 'accent'): void {
  let cur = { ...from };
  moves.forEach(([dc, dr], i) => {
    const next = { col: cur.col + dc, row: cur.row + dr };
    const a = cur.col === 0 ? ([b.cell(1, cur.row)[0] - b.size / 2, b.cell(1, cur.row)[1]] as Pt) : b.cell(cur.col, cur.row);
    arrow(d, a, b.cell(next.col, next.row), { at: at + i * 0.35, role, stroke: 3, dur: 0.3 });
    cur = next;
  });
}
const unitMoves = (dc: number, dr: number): Array<[number, number]> => [
  ...Array.from({ length: Math.abs(dc) }, () => [Math.sign(dc), 0] as [number, number]),
  ...Array.from({ length: Math.abs(dr) }, () => [0, Math.sign(dr)] as [number, number]),
];

const treasure: Lesson = {
  id: 'c4-maths-ch2-treasure',
  section: 'grid',
  title: bi('Treasure hunt', 'खजाने की खोज'),
  steps: [
    step(
      'move1',
      bi(`Jagat thinks of one thing on the grid. Mini walks 4 steps right from the start and reaches the orange. Jagat shows: ${AWAY1} steps away.`, `जगत जाल की एक वस्तु सोचता है। मिनी प्रारंभ से 4 कदम दाईं ओर चलकर संतरे तक पहुँचती है। जगत बताता है: ${AWAY1} कदम दूर।`),
      d => {
        const b = treasureBoard(d, 0.1);
        walk(d, b, START, unitMoves(4, 0), 0.8);
        d.text([292, 140], bi(`${AWAY1} away`, `${AWAY1} दूर`), { size: 13, role: 'accent', at: 2.4 });
      },
      ['grid', 'right', 'step'],
    ),
    step(
      'move2',
      bi(`Then Mini goes 2 steps left and 1 step up. She reaches the cat. Now she is ${AWAY2} steps away.`, `फिर मिनी 2 कदम बाईं ओर और 1 कदम ऊपर जाती है। वह बिल्ली तक पहुँचती है। अब वह ${AWAY2} कदम दूर है।`),
      d => {
        const b = treasureBoard(d, 0.1);
        walk(d, b, MOVE1, [...unitMoves(-2, 0), ...unitMoves(0, 1)], 0.6);
        d.circle(b.cell(MOVE2.col, MOVE2.row), 18, { role: 'accent', stroke: 3, at: 1.8 });
      },
      ['grid', 'cat'],
    ),
    step(
      'found',
      bi(`Which thing is ${AWAY1} steps from the orange and ${AWAY2} steps from the cat? Only the mango fits. Jagat thought of the mango.`, `कौन-सी वस्तु संतरे से ${AWAY1} कदम और बिल्ली से ${AWAY2} कदम दूर है? केवल आम। जगत ने आम सोचा था।`),
      d => {
        const b = treasureBoard(d, 0.1);
        const m = placeOf('mango');
        walk(d, b, MOVE1, [...unitMoves(m.col - MOVE1.col, 0), ...unitMoves(0, m.row - MOVE1.row)], 0.6, 'accent');
        walk(d, b, MOVE2, [...unitMoves(m.col - MOVE2.col, 0), ...unitMoves(0, m.row - MOVE2.row)], 1.8, 'primary');
        d.circle(b.cell(m.col, m.row), 18, { role: 'accent', stroke: 3.5, at: 2.8 });
      },
      ['grid'],
      askAt(
        bi('What thing did Jagat think of?', 'जगत ने कौन-सी वस्तु सोची थी?'),
        THING_NAME[secretFits[0] ?? 'mango'],
        [THING_NAME.flower, THING_NAME.car],
        2,
        bi('The flower is 3 from the orange but 4 from the cat.', 'पुष्प संतरे से 3 पर बिल्ली से 4 कदम दूर है।'),
      ),
    ),
  ],
};

const flowerSteps = stepsBetween(START, placeOf('flower'));
const orangeSteps = stepsBetween(START, placeOf('orange'));
const mangoSteps = stepsBetween(START, placeOf('mango'));
export const PATH_STEPS = { flower: flowerSteps, orange: orangeSteps, mango: mangoSteps } as const;

const paths: Lesson = {
  id: 'c4-maths-ch2-paths',
  section: 'grid',
  title: bi('Paths on the grid', 'जाल पर मार्ग'),
  steps: [
    step(
      'flower',
      bi(`Two paths from the start to the flower. Both take ${flowerSteps} steps: 4 to the right and 3 up, in a different order.`, `प्रारंभ से पुष्प तक दो मार्ग। दोनों में ${flowerSteps} कदम: 4 दाईं ओर और 3 ऊपर, अलग क्रम में।`),
      d => {
        const b = treasureBoard(d, 0.1);
        walk(d, b, START, [...unitMoves(4, 0), ...unitMoves(0, 3)], 0.6, 'accent');
        walk(d, b, START, [[1, 0], [0, 1], [0, 1], [1, 0], [1, 0], [0, 1], [1, 0]], 3.4, 'primary');
        d.text([180, 228], `4 + 3 = ${flowerSteps}`, { size: 16, at: 6.2 });
      },
      ['route', 'path'],
    ),
    step(
      'fewer',
      bi(`The orange is ${orangeSteps} steps from the start. The mango is ${mangoSteps} steps away. So the orange needs fewer steps.`, `संतरा प्रारंभ से ${orangeSteps} कदम दूर है। आम ${mangoSteps} कदम दूर है। इसलिए संतरे तक कम कदम लगते हैं।`),
      d => {
        const b = treasureBoard(d, 0.1);
        walk(d, b, START, unitMoves(4, 0), 0.6, 'accent');
        walk(d, b, START, [...unitMoves(1, 0), ...unitMoves(0, 2), ...unitMoves(2, 0)], 2.4, 'primary');
        d.text([180, 228], bi(`orange ${orangeSteps}, mango ${mangoSteps}`, `संतरा ${orangeSteps}, आम ${mangoSteps}`), { size: 15, at: 4.4 });
      },
      ['route'],
      askAt(
        bi('Which needs fewer steps from the start?', 'प्रारंभ से किस तक कम कदम लगते हैं?'),
        orangeSteps < mangoSteps ? THING_NAME.orange : THING_NAME.mango,
        [orangeSteps < mangoSteps ? THING_NAME.mango : THING_NAME.orange],
        1,
        bi(`${orangeSteps} steps is less than ${mangoSteps} steps.`, `${orangeSteps} कदम, ${mangoSteps} कदम से कम है।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The school map (pp. 31-32). Our own map: paths on a grid of blocks; a route's length is counted in blocks.

export const MAP_PLACES: ReadonlyArray<{ name: Bi; col: number; row: number; label: Pt }> = [
  { name: bi('entrance', 'प्रवेश द्वार'), col: 2, row: 0, label: [146, 210] },
  { name: bi('Grade 4', 'कक्षा 4'), col: 0, row: 1, label: [59, 170] },
  { name: bi('stage', 'मंच'), col: 3, row: 3, label: [204, 28] },
  { name: bi('library', 'पुस्तकालय'), col: 0, row: 3, label: [40, 28] },
  { name: bi('kitchen', 'रसोईघर'), col: 4, row: 1, label: [233, 170] },
];
/** Two routes from Grade 4 to the stage, as corner points (col, row). */
export const ROUTE_A: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 3],
  [3, 3],
];
export const ROUTE_B: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [2, 1],
  [2, 0],
  [4, 0],
  [4, 3],
  [3, 3],
];
export const routeLength = (r: ReadonlyArray<readonly [number, number]>): number =>
  r.slice(1).reduce((sum, p, i) => sum + Math.abs(p[0] - (r[i]?.[0] ?? 0)) + Math.abs(p[1] - (r[i]?.[1] ?? 0)), 0);

const MAP = { x0: 30, y0: 190, ux: 58, uy: 50 } as const;
const mp = (col: number, row: number): Pt => [MAP.x0 + col * MAP.ux, MAP.y0 - row * MAP.uy];

function schoolMap(d: Draw, at: number): void {
  for (let c = 0; c <= 4; c++) d.line(mp(c, 0), mp(c, 3), { role: 'grid', stroke: 6, at });
  for (let r = 0; r <= 3; r++) d.line(mp(0, r), mp(4, r), { role: 'grid', stroke: 6, at });
  MAP_PLACES.forEach(p => {
    d.circle(mp(p.col, p.row), 6, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.2 });
    d.text(p.label, p.name, { size: 12, at: at + 0.3 });
  });
}

function route(d: Draw, r: ReadonlyArray<readonly [number, number]>, at: number, role: 'accent' | 'primary', dash = false): void {
  d.path(
    r.map(([c, rr]) => mp(c, rr)),
    { role, stroke: 4, dash, at, dur: 1 },
  );
}

const schoolMapLesson: Lesson = {
  id: 'c4-maths-ch2-school-map',
  section: 'map',
  title: bi('A map of the school', 'विद्यालय का मानचित्र'),
  steps: [
    step(
      'drone',
      bi('Gyan’s drone takes pictures from the top. A map shows the school as it looks from the top.', 'ज्ञान का ड्रोन ऊपर से छायाचित्र लेता है। मानचित्र विद्यालय को वैसा दिखाता है जैसा वह ऊपर से दिखता है।'),
      d => {
        d.rect([270, 12], [298, 20], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.6, at: 0.1 });
        [260, 308].forEach(x => d.poly(ellipse([x, 10], 10, 3, 12), { role: 'ink', stroke: 2, at: 0.1 }));
        d.line([284, 20], [256, 60], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        d.line([284, 20], [294, 60], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        schoolMap(d, 1);
      },
      ['map', 'top view', 'school'],
    ),
    step(
      'routes',
      bi(`Two routes go from Grade 4 to the stage. Route A is ${routeLength(ROUTE_A)} blocks long. Route B is ${routeLength(ROUTE_B)} blocks.`, `कक्षा 4 से मंच तक दो मार्ग हैं। मार्ग A ${routeLength(ROUTE_A)} खंड लंबा है। मार्ग B ${routeLength(ROUTE_B)} खंड।`),
      d => {
        schoolMap(d, 0.1);
        route(d, ROUTE_A, 0.6, 'primary');
        route(d, ROUTE_B, 2, 'accent', true);
        d.text([16, 95], 'A', { size: 16, role: 'primary', at: 1.2 });
        d.text([278, 95], 'B', { size: 16, role: 'accent', at: 2.6 });
      },
      ['route', 'map'],
      askAt(
        bi('Which route is shorter?', 'कौन-सा मार्ग छोटा है?'),
        same(routeLength(ROUTE_A) < routeLength(ROUTE_B) ? 'A' : 'B'),
        [same(routeLength(ROUTE_A) < routeLength(ROUTE_B) ? 'B' : 'A')],
        0,
        bi(`${routeLength(ROUTE_A)} blocks is less than ${routeLength(ROUTE_B)} blocks.`, `${routeLength(ROUTE_A)} खंड, ${routeLength(ROUTE_B)} खंड से कम है।`),
      ),
    ),
    step(
      'turns',
      bi('The water man comes in at the entrance. He turns right, walks 2 blocks, then turns left. He reaches the kitchen.', 'पानी वाला प्रवेश द्वार से आता है। वह दाईं ओर मुड़कर 2 खंड चलता है, फिर बाईं ओर मुड़ता है। वह रसोईघर पहुँचता है।'),
      d => {
        schoolMap(d, 0.1);
        route(
          d,
          [
            [2, 0],
            [4, 0],
            [4, 1],
          ],
          0.6,
          'accent',
        );
        box(d, 180, 198, 56, 22, bi('right', 'दाएँ'), { at: 1.2, size: 13 });
        box(d, 268, 179, 48, 22, bi('left', 'बाएँ'), { at: 1.8, size: 13 });
      },
      ['route', 'kitchen', 'right', 'left'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'views', title: bi('Views from different sides', 'अलग-अलग ओर से दृश्य'), ref: '2' },
  { id: 'position', title: bi('Where is it?', 'यह कहाँ है?'), ref: '2' },
  { id: 'grid', title: bi('Grid games', 'जाल के खेल'), ref: '2' },
  { id: 'map', title: bi('A map of the school', 'विद्यालय का मानचित्र'), ref: '2' },
];

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 2,
  topicId: 'class4.maths.2',
  title: chapterTitle(4, 'maths', 2),
  sections,
  lessons: [hideSeek, views, boxy, classroomLesson, bholuGrid, treasure, paths, schoolMapLesson],
};
