import type { Draw } from '@/lineart/draw';
import { View, FIT, clearLabels, cornerNames, equation, lapCorners, place, rectCorners, regularPolygon, triangleFromSides } from '@/lineart/gen/shapes';
import { dist, group, pathLength, pointAlong, polygonArea } from '@/lineart/geometry';
import { step, type Check, type Lesson } from '@/lineart/lessons/types';
import { q, rupees } from '@/lineart/lessons/units';
import { both, type Bi, type Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

/** Room for a drawing with labels on every side and an equation along the bottom (rule 4 of the authoring guide). */
export const LABELLED = { x: 60, y: 40, w: 200, h: 134 } as const;

/** A square of side 120 in the middle of the picture, with room for a label on each side. */
const SQUARE_BOX = { x: 100, y: 44, w: 120, h: 120 } as const;

/** A measuring bracket from x0 to x1 (with end ticks) and its length written underneath. */
function bracket(d: Draw, x0: number, x1: number, y: number, text: string | Bi, at: number): void {
  d.line([x0, y], [x1, y], { stroke: 2, at, dur: 0.3 });
  d.line([x0, y - 6], [x0, y + 6], { stroke: 2, at, dur: 0.1 });
  d.line([x1, y - 6], [x1, y + 6], { stroke: 2, at, dur: 0.1 });
  d.text([(x0 + x1) / 2, y + 22], text, { size: 17, at: at + 0.2 });
}

/**
 * A quick question whose right answer is the option equal to `right` (computed by the caller). Throws when the
 * file loads if the right answer is missing or two options read the same, so a slip never reaches a learner.
 */
export function pick(question: Bi, options: ReadonlyArray<string | Bi>, right: string | Bi, why: Bi): Check {
  const opts = options.map(o => (typeof o === 'string' ? both(o) : o));
  const r = typeof right === 'string' ? right : right.en;
  const answer = opts.findIndex(o => o.en === r);
  if (answer < 0) {
    throw new Error(`The right answer ${r} is not among the options`);
  }
  (['en', 'hi'] as const).forEach(lang => {
    if (new Set(opts.map(o => o[lang])).size !== opts.length) {
      throw new Error(`Two options read the same: ${opts.map(o => o[lang]).join(' | ')}`);
    }
  });
  return { question, options: opts, answer, why };
}

/** A whole number written with Indian digit grouping, the same in both languages. */
export const num = (n: number): string => group(n);

/** An L-shaped plot: every side is a whole number, so the sum is easy to follow. */
const L_SHAPE = [[0, 0], [6, 0], [6, 2], [3, 2], [3, 4], [0, 4]] as const;
export const L_PERIMETER = L_SHAPE.reduce((s, p, i) => s + dist(p, L_SHAPE[(i + 1) % L_SHAPE.length] ?? p), 0);
const L_AREA = Math.abs(polygonArea(L_SHAPE.map(([x, y]) => [x, y] as Pt)));

/** The textbook's examples used by the quick checks (the pictures draw the same numbers). */
const SQ_SIDE = 1;
export const TRI = [4, 5, 7] as const;
const LAP_SIDE = 75;
export const MISSING = { p: 14, w: 2 };
export const TRI55 = { p: 55, a: 20, b: 14 };
const WIRE = 16;
export const PARK = { l: 150, w: 120, rate: 40 };
const AKSHI: Bi = { en: 'Akshi', hi: 'अक्षी' };
const TOSHI: Bi = { en: 'Toshi', hi: 'तोशी' };
const MORE_THAN_9: Bi = { en: 'more than 9 units', hi: '9 इकाई से अधिक' };
const EXACTLY_9: Bi = { en: 'exactly 9 units', hi: 'ठीक 9 इकाई' };

const meaning: Lesson = {
  id: 'perimeter-meaning',
  section: 'perimeter',
  title: cap('What is perimeter?', 'परिमाप क्या है?'),
  steps: [
    step(
      'walk',
      cap(
        'Walk once around the edge of a closed shape. The distance you walk is its perimeter.',
        'किसी बंद आकृति की सीमा के साथ एक चक्कर लगाइए। तय की गई दूरी उसका परिमाप है।',
      ),
      d => {
        const pts = place(new View(6, 4, LABELLED), L_SHAPE);
        d.poly(pts, { dur: 0.8, fill: 'tint' });
        d.at(1);
        d.poly(pts, { role: 'accent', stroke: 5, dur: 4 });
        d.dot([...pts, pts[0]], { role: 'accent', dur: 4, r: 8 });
        d.text([pts[0][0] - 4, pts[0][1] - 12], { en: 'start', hi: 'आरंभ' }, { at: 0.8, anchor: 'start' });
      },
      ['perimeter'],
    ),
    step(
      'sum',
      cap(
        'A polygon is made of straight sides. Its perimeter is the sum of the lengths of all its sides.',
        'बहुभुज रेखाखंडों से बनता है। उसका परिमाप उसकी सभी भुजाओं की लंबाइयों का योगफल है।',
      ),
      d => {
        const pts = place(new View(6, 4, LABELLED), L_SHAPE);
        d.poly(pts, { fill: 'tint', dur: 0.5 });
        const sides = L_SHAPE.map((p, i) => dist(p, L_SHAPE[(i + 1) % L_SHAPE.length] ?? p));
        clearLabels(d, pts, sides.map(String), 8, { at: 0.8, role: 'primary', size: 17 });
        equation(d, `${sides.join(' + ')} = ${sides.reduce((a, b) => a + b, 0)}`, 1.6);
      },
      ['perimeter', 'polygon'],
      pick(cap('What is the perimeter of this shape?', 'इस आकृति का परिमाप कितना है?'), [num(L_PERIMETER), num(L_AREA), num(L_PERIMETER - 5)], num(L_PERIMETER), cap('Add every side, the two short inside sides too.', 'हर भुजा जोड़िए, भीतर की दोनों छोटी भुजाएँ भी।')),
    ),
  ],
};

const rectangle: Lesson = {
  id: 'perimeter-rectangle',
  section: 'perimeter',
  title: cap('Perimeter of a rectangle', 'आयत का परिमाप'),
  steps: [
    step(
      'four-sides',
      cap(
        'Add the four sides of rectangle ABCD: AB + BC + CD + DA = 12 + 8 + 12 + 8 = 40 cm.',
        'आयत ABCD की चारों भुजाएँ जोड़िए: AB + BC + CD + DA = 12 + 8 + 12 + 8 = 40 सेमी।',
      ),
      d => {
        const pts = place(new View(12, 8, LABELLED), rectCorners(0, 0, 12, 8));
        d.poly(pts, { fill: 'tint', dur: 0.6 });
        cornerNames(d, pts, 'ABCD', 13, { at: 0.4 });
        clearLabels(d, pts, [q(12, 'cm'), q(8, 'cm'), q(12, 'cm'), q(8, 'cm')], 8, { at: 1, role: 'primary' });
        equation(d, { en: '12 + 8 + 12 + 8 = 40 cm', hi: '12 + 8 + 12 + 8 = 40 सेमी' }, 1.8);
      },
      ['perimeter', 'rectangle'],
    ),
    step(
      'opposite-sides',
      cap(
        'Opposite sides of a rectangle are equal: AB = CD and AD = BC.',
        'आयत की आमने-सामने की भुजाएँ बराबर होती हैं: AB = CD और AD = BC।',
      ),
      d => {
        const pts = place(new View(12, 8, LABELLED), rectCorners(0, 0, 12, 8));
        d.poly(pts, { stroke: 1, dur: 0.4 });
        cornerNames(d, pts, 'ABCD', 13, { at: 0, dur: 0.1 });
        // Length sides drawn solid, width sides dashed: the pairing never relies on colour alone.
        d.line(pts[0], pts[1], { role: 'accent', stroke: 5, at: 0.6 }).line(pts[3], pts[2], { role: 'accent', stroke: 5, at: 0.6 });
        d.line(pts[1], pts[2], { role: 'primary', stroke: 5, dash: true, at: 1.4 }).line(pts[0], pts[3], { role: 'primary', stroke: 5, dash: true, at: 1.4 });
        // A key under each equality repeats the line style (an SVG collapses runs of spaces, so two texts).
        d.line([40, 216], [66, 216], { role: 'accent', stroke: 5, at: 1.6, dur: 0.2 });
        d.text([115, 222], both('AB = CD'), { size: 18, at: 1.6 });
        d.line([170, 216], [196, 216], { role: 'primary', stroke: 5, dash: true, at: 1.8, dur: 0.2 });
        d.text([245, 222], both('AD = BC'), { size: 18, at: 1.8 });
      },
      ['rectangle', 'length', 'width'],
    ),
    step(
      'formula',
      cap(
        'Length + width = 12 + 8 = 20 cm. Going all the way round takes two of these: 2 × 20 = 40 cm.',
        'लंबाई + चौड़ाई = 12 + 8 = 20 सेमी। पूरा चक्कर इसका दोगुना है: 2 × 20 = 40 सेमी।',
      ),
      d => {
        // 11 units a centimetre: each bar is length then width, 20 cm, with its total written after it.
        const x = (cm: number): number => 34 + cm * 11;
        const bar = (y: number, at: number) => {
          d.line([x(0), y], [x(12), y], { role: 'accent', stroke: 7, at });
          d.line([x(12), y], [x(20), y], { role: 'primary', stroke: 7, dash: true, at: at + 0.5 });
          d.text([x(6), y - 12], q(12, 'cm'), { at: at + 0.3, size: 15 });
          d.text([x(16), y - 12], q(8, 'cm'), { at: at + 0.8, size: 15 });
          d.text([x(20) + 10, y + 6], q(20, 'cm'), { at: at + 1, size: 15, anchor: 'start' });
        };
        bar(80, 0.2);
        bar(150, 1.6);
        equation(d, { en: '2 × (12 + 8) = 2 × 20 = 40 cm', hi: '2 × (12 + 8) = 2 × 20 = 40 सेमी' }, 2.6);
      },
      ['perimeter', 'rectangle'],
    ),
  ],
};

const square: Lesson = {
  id: 'perimeter-square',
  section: 'perimeter',
  title: cap('Perimeter of a square', 'वर्ग का परिमाप'),
  steps: [
    step(
      'frame',
      cap(
        'A photo frame is a square with 1 m sides. Tape all the way round it: 1 + 1 + 1 + 1 = 4 m.',
        'फोटो फ्रेम 1 मी. भुजा का वर्ग है। उसके चारों ओर टेप: 1 + 1 + 1 + 1 = 4 मी.।',
      ),
      d => {
        const pts = place(new View(1, 1, SQUARE_BOX), rectCorners(0, 0, 1, 1));
        d.poly(pts, { fill: 'tint', dur: 0.5 });
        d.poly(pts, { role: 'accent', stroke: 5, at: 0.6, dur: 2 });
        clearLabels(d, pts, [q(1, 'm'), q(1, 'm'), q(1, 'm'), q(1, 'm')], 9, { at: 0.8, role: 'primary' });
        equation(d, { en: '1 + 1 + 1 + 1 = 4 m', hi: '1 + 1 + 1 + 1 = 4 मी.' }, 2.4);
      },
      ['perimeter', 'square'],
    ),
    step(
      'times-four',
      cap(
        'All four sides of a square are equal, so perimeter = 4 × the length of one side.',
        'वर्ग की चारों भुजाएँ बराबर होती हैं, इसलिए परिमाप = 4 × एक भुजा की लंबाई।',
      ),
      d => {
        const v = new View(4, 1, { x: 40, y: 60, w: 240, h: 60 });
        for (let i = 0; i < 4; i++) {
          d.line(v.p(i, 0.5), v.p(i + 1, 0.5), { role: i % 2 ? 'primary' : 'accent', stroke: 7, dash: i % 2 === 1, at: 0.3 + i * 0.5 });
          d.text(v.p(i + 0.5, 0), q(1, 'm'), { at: 0.5 + i * 0.5, size: 16 });
        }
        equation(d, { en: '4 × 1 m = 4 m', hi: '4 × 1 मी. = 4 मी.' }, 2.5);
      },
      ['perimeter', 'square'],
      pick(cap('The frame has 1 m sides. What is its perimeter?', 'फ्रेम की भुजा 1 मी. है। उसका परिमाप कितना है?'), [q(SQ_SIDE, 'm'), q(2 * SQ_SIDE, 'm'), q(4 * SQ_SIDE, 'm')], q(4 * SQ_SIDE, 'm'), cap('A square has 4 equal sides: 4 × 1 = 4 m.', 'वर्ग की 4 बराबर भुजाएँ हैं: 4 × 1 = 4 मी.।')),
    ),
  ],
};

const triangle: Lesson = {
  id: 'perimeter-triangle',
  section: 'perimeter',
  title: cap('Perimeter of a triangle', 'त्रिभुज का परिमाप'),
  steps: [
    step(
      'sum',
      cap(
        'A triangle has sides 4 cm, 5 cm and 7 cm. Its perimeter is 4 + 5 + 7 = 16 cm.',
        'त्रिभुज की भुजाएँ 4 सेमी, 5 सेमी और 7 सेमी हैं। परिमाप = 4 + 5 + 7 = 16 सेमी।',
      ),
      d => {
        const pts = place(new View(7, 2.8, LABELLED), triangleFromSides(4, 5, 7));
        d.poly(pts, { fill: 'tint', dur: 0.6 });
        clearLabels(d, pts, [q(7, 'cm'), q(5, 'cm'), q(4, 'cm')], 8, { at: 0.8, role: 'primary' });
        equation(d, { en: '4 + 5 + 7 = 16 cm', hi: '4 + 5 + 7 = 16 सेमी' }, 1.6);
      },
      ['perimeter', 'triangle'],
      pick(cap('What is the perimeter of this triangle?', 'इस त्रिभुज का परिमाप कितना है?'), [q(TRI[1] + TRI[2], 'cm'), q(TRI[0] + TRI[1] + TRI[2], 'cm'), q(TRI[0] * TRI[2], 'cm')], q(TRI[0] + TRI[1] + TRI[2], 'cm'), cap('Add all three sides: 4 + 5 + 7.', 'तीनों भुजाएँ जोड़िए: 4 + 5 + 7।')),
    ),
  ],
};

const laps: Lesson = {
  id: 'perimeter-laps',
  section: 'perimeter',
  title: cap('Running laps', 'चक्कर लगाना'),
  steps: [
    step(
      'one-lap',
      cap(
        'Usha runs round a square park with 75 m sides. One lap is 4 × 75 = 300 m.',
        'ऊषा 75 मी. भुजा के वर्गाकार पार्क के चारों ओर दौड़ती है। एक चक्कर = 4 × 75 = 300 मी.।',
      ),
      d => {
        const pts = place(new View(1, 1, SQUARE_BOX), rectCorners(0, 0, 1, 1));
        d.poly(pts, { fill: 'tint', dur: 0.5 });
        clearLabels(d, pts, [q(75, 'm'), q(75, 'm'), q(75, 'm'), q(75, 'm')], 12, { at: 0.5, role: 'primary' });
        d.dot([...pts, pts[0]], { at: 1, dur: 3, role: 'accent', r: 8 });
        equation(d, { en: '4 × 75 = 300 m in one lap', hi: '4 × 75 = 300 मी. एक चक्कर में' }, 4);
      },
      ['perimeter', 'square'],
    ),
    step(
      'three-laps',
      cap(
        'Three laps cover three times the perimeter: 3 × 300 = 900 m.',
        'तीन चक्कर यानी परिमाप का तीन गुना: 3 × 300 = 900 मी.।',
      ),
      d => {
        const pts = place(new View(1, 1, SQUARE_BOX), rectCorners(0, 0, 1, 1));
        d.poly(pts, { fill: 'tint', dur: 0.4 });
        const loop = [...pts, pts[0]];
        const path = [...loop, ...loop.slice(1), ...loop.slice(1)];
        d.dot(path, { at: 0.6, dur: 6, role: 'accent', r: 8 });
        [1, 2, 3].forEach(n => {
          d.text([160, 110], { en: `${n} lap${n > 1 ? 's' : ''}: ${group(n * 300)} m`, hi: `${n} चक्कर: ${group(n * 300)} मी.` }, {
            at: 0.6 + n * 2,
            hideAt: 0.6 + (n + 1) * 2,
            size: 17,
            role: 'primary',
          });
        });
        equation(d, { en: '3 × 300 = 900 m', hi: '3 × 300 = 900 मी.' }, 6.6);
      },
      ['perimeter'],
      pick(cap('How far does Usha run in 3 laps?', 'ऊषा 3 चक्कर में कितना दौड़ती है?'), [q(LAP_SIDE * 3, 'm'), q(4 * LAP_SIDE, 'm'), q(3 * 4 * LAP_SIDE, 'm')], q(3 * 4 * LAP_SIDE, 'm'), cap('One lap is the perimeter, 300 m; three laps are 3 × 300.', 'एक चक्कर परिमाप है, 300 मी.; तीन चक्कर 3 × 300 हैं।')),
    ),
  ],
};

const missingSide: Lesson = {
  id: 'perimeter-missing-side',
  section: 'perimeter',
  title: cap('Finding a missing side', 'लुप्त भुजा ज्ञात करना'),
  steps: [
    step(
      'rect-half',
      cap(
        'A rectangle has perimeter 14 cm and width 2 cm. Half of the perimeter is length + width: 14 ÷ 2 = 7 cm.',
        'आयत का परिमाप 14 सेमी और चौड़ाई 2 सेमी है। परिमाप का आधा = लंबाई + चौड़ाई: 14 ÷ 2 = 7 सेमी।',
      ),
      d => {
        // 30 units a centimetre. Length (solid) and width (dashed) are half the way round; unbent they make 7 cm.
        const pts = place(new View(5, 2, { x: 85, y: 36, w: 150, h: 60 }), rectCorners(0, 0, 5, 2));
        d.poly(pts, { fill: 'tint', dur: 0.5 });
        d.line(pts[0], pts[1], { role: 'accent', stroke: 5, at: 0.4 });
        d.line(pts[1], pts[2], { role: 'primary', stroke: 5, dash: true, at: 0.6 });
        clearLabels(d, pts, [both('?'), q(2, 'cm'), null, null], 8, { at: 0.5, role: 'primary', size: 17 });
        const x = (cm: number): number => 55 + cm * 30;
        d.line([x(0), 145], [x(5), 145], { role: 'accent', stroke: 7, at: 1 });
        d.line([x(5), 145], [x(7), 145], { role: 'primary', stroke: 7, dash: true, at: 1.3 });
        d.text([x(2.5), 131], '?', { size: 17, at: 1.1 });
        d.text([x(6), 131], q(2, 'cm'), { size: 15, at: 1.4 });
        bracket(d, x(0), x(7), 158, q(7, 'cm'), 1.6);
        equation(d, { en: '14 ÷ 2 = 7 cm', hi: '14 ÷ 2 = 7 सेमी' }, 1.8);
      },
      ['perimeter', 'rectangle'],
    ),
    step(
      'rect-length',
      cap(
        'Take the width away from 7: length = 7 − 2 = 5 cm.',
        '7 में से चौड़ाई घटाइए: लंबाई = 7 − 2 = 5 सेमी।',
      ),
      d => {
        const x = (cm: number): number => 55 + cm * 30;
        d.line([x(0), 100], [x(2), 100], { role: 'primary', stroke: 8, dash: true });
        d.line([x(2), 100], [x(7), 100], { role: 'accent', stroke: 8, at: 0.6 });
        d.text([x(1), 84], q(2, 'cm'), { size: 15 });
        d.text([x(4.5), 84], q(5, 'cm'), { at: 0.8, size: 17 });
        bracket(d, x(0), x(7), 114, q(7, 'cm'), 0.2);
        equation(d, { en: 'length = 7 − 2 = 5 cm', hi: 'लंबाई = 7 − 2 = 5 सेमी' }, 1.4);
      },
      ['length', 'width'],
      pick(cap('Perimeter 14 cm, width 2 cm. How long is the rectangle?', 'परिमाप 14 सेमी, चौड़ाई 2 सेमी। आयत की लंबाई कितनी है?'), [q(MISSING.p / 2 - MISSING.w, 'cm'), q(MISSING.p - MISSING.w, 'cm'), q(MISSING.p / 2, 'cm')], q(MISSING.p / 2 - MISSING.w, 'cm'), cap('Half the perimeter is length + width, so take 2 away from 7.', 'परिमाप का आधा लंबाई + चौड़ाई है, इसलिए 7 में से 2 घटाइए।')),
    ),
    step(
      'tri-known',
      cap(
        'A triangle has perimeter 55 cm. Two sides are 20 cm and 14 cm. What is the third side?',
        'त्रिभुज का परिमाप 55 सेमी है। दो भुजाएँ 20 सेमी और 14 सेमी हैं। तीसरी भुजा कितनी है?',
      ),
      d => {
        const pts = place(new View(21, 13, LABELLED), triangleFromSides(20, 14, 21));
        d.poly(pts, { fill: 'tint', dur: 0.6 });
        clearLabels(d, pts, [both('?'), q(14, 'cm'), q(20, 'cm')], 8, { at: 0.6, role: 'primary' });
        equation(d, { en: 'perimeter = 55 cm', hi: 'परिमाप = 55 सेमी' }, 1.2);
      },
      ['perimeter', 'triangle'],
    ),
    step(
      'tri-take-away',
      cap(
        'Take the two known sides away from the perimeter: 55 − 20 − 14 = 21 cm.',
        'परिमाप में से दोनों ज्ञात भुजाएँ घटाइए: 55 − 20 − 14 = 21 सेमी।',
      ),
      d => {
        // 4.4 units a centimetre, so the whole 55 cm bar is 242 units long.
        const x = (cm: number): number => 39 + cm * 4.4;
        d.line([x(0), 100], [x(20), 100], { role: 'primary', stroke: 8 });
        d.line([x(20), 100], [x(34), 100], { role: 'primary', stroke: 8, dash: true, at: 0.5 });
        d.line([x(34), 100], [x(55), 100], { role: 'accent', stroke: 8, at: 1 });
        d.text([x(10), 84], q(20, 'cm'), { size: 15 });
        d.text([x(27), 84], q(14, 'cm'), { at: 0.6, size: 15 });
        d.text([x(44.5), 84], q(21, 'cm'), { at: 1.2, size: 17 });
        bracket(d, x(0), x(55), 114, q(55, 'cm'), 0);
        equation(d, { en: '55 − 20 − 14 = 21 cm', hi: '55 − 20 − 14 = 21 सेमी' }, 1.6);
      },
      ['perimeter'],
      pick(cap('What is the third side of the triangle?', 'त्रिभुज की तीसरी भुजा कितनी है?'), [q(TRI55.p - TRI55.a - TRI55.b, 'cm'), q(TRI55.a + TRI55.b, 'cm'), q(TRI55.p - TRI55.b, 'cm')], q(TRI55.p - TRI55.a - TRI55.b, 'cm'), cap('Take both known sides away from the perimeter.', 'परिमाप में से दोनों ज्ञात भुजाएँ घटाइए।')),
    ),
  ],
};

const wire: Lesson = {
  id: 'perimeter-wire',
  section: 'perimeter',
  title: cap('Bending a wire into shapes', 'तार से आकृतियाँ बनाना'),
  steps: [
    step(
      'straighten',
      cap(
        'A wire bent into a 5 cm by 3 cm rectangle is 2 × (5 + 3) = 16 cm long when straightened.',
        'तार से बना 5 सेमी × 3 सेमी का आयत सीधा करने पर 2 × (5 + 3) = 16 सेमी लंबा है।',
      ),
      d => {
        // 14 units a centimetre for both the bent and the straightened wire.
        const pts = place(new View(5, 3, { x: 125, y: 40, w: 70, h: 42 }), rectCorners(0, 0, 5, 3));
        d.poly(pts, { role: 'accent', stroke: 4, dur: 1 });
        clearLabels(d, pts, [q(5, 'cm'), q(3, 'cm'), null, null], 8, { at: 0.6, role: 'primary', size: 15 });
        d.line([48, 150], [48 + 16 * 14, 150], { role: 'accent', stroke: 6, at: 1.4, dur: 1.5 });
        d.text([160, 134], q(16, 'cm'), { at: 2.8, size: 17 });
        equation(d, { en: '2 × (5 + 3) = 16 cm', hi: '2 × (5 + 3) = 16 सेमी' }, 3);
      },
      ['perimeter', 'rectangle'],
    ),
    step(
      'square',
      cap(
        'Bend the same 16 cm wire into a square: each side is 16 ÷ 4 = 4 cm.',
        'उसी 16 सेमी के तार से वर्ग बनाइए: प्रत्येक भुजा 16 ÷ 4 = 4 सेमी।',
      ),
      d => {
        // The 16 cm wire, cut into four equal parts, then bent into a square of the same scale (14 units a centimetre).
        const x = (cm: number): number => 48 + cm * 14;
        d.line([x(0), 36], [x(16), 36], { role: 'accent', stroke: 6, dur: 0.4 });
        [4, 8, 12].forEach((c, i) => d.line([x(c), 26], [x(c), 46], { stroke: 2, at: 0.5 + i * 0.3, dur: 0.2 }));
        const pts = place(new View(4, 4, { x: 132, y: 84, w: 56, h: 56 }), rectCorners(0, 0, 4, 4));
        d.poly(pts, { role: 'accent', stroke: 5, at: 1.8, dur: 1.2, fill: 'tint' });
        clearLabels(d, pts, [q(4, 'cm'), q(4, 'cm'), q(4, 'cm'), q(4, 'cm')], 8, { at: 2.6, role: 'primary', size: 15 });
        equation(d, { en: '16 ÷ 4 = 4 cm', hi: '16 ÷ 4 = 4 सेमी' }, 3);
      },
      ['perimeter', 'square'],
      pick(cap('A 16 cm wire makes a square. How long is each side?', '16 सेमी तार से वर्ग बना। हर भुजा कितनी है?'), [q(WIRE / 4, 'cm'), q(WIRE / 2, 'cm'), q(WIRE - 4, 'cm')], q(WIRE / 4, 'cm'), cap('A square has 4 equal sides, so divide 16 by 4.', 'वर्ग की 4 बराबर भुजाएँ हैं, इसलिए 16 को 4 से भाग दीजिए।')),
    ),
    step(
      'thread-36',
      cap(
        'The same 36 cm thread makes a square (9 cm sides), a triangle (12 cm sides) or a hexagon (6 cm sides).',
        '36 सेमी के धागे से वर्ग (भुजा 9 सेमी), त्रिभुज (भुजा 12 सेमी) या षट्भुज (भुजा 6 सेमी) बनता है।',
      ),
      d => {
        // Side by side with 2 cm between them: square 9 wide, triangle and hexagon 12 wide (37 cm in all).
        const v = new View(37, 12.4, { x: 16, y: 30, w: 288, h: 120 });
        const shapes: Array<{ n: number; side: number; cx: number }> = [
          { n: 4, side: 9, cx: 4.5 },
          { n: 3, side: 12, cx: 17 },
          { n: 6, side: 6, cx: 31 },
        ];
        shapes.forEach((s, i) => {
          const poly = place(v, regularPolygon(s.n, s.side, s.cx, 7));
          d.poly(poly, { role: i === 1 ? 'primary' : 'accent', dash: i === 1, stroke: 4, at: 0.3 + i * 0.9, dur: 0.8, fill: 'tint' });
          const label = `${group(36)} ÷ ${s.n} = ${s.side}`;
          d.text([v.p(s.cx, 0)[0], 162], label, { at: 1 + i * 0.9, size: 15 });
        });
        equation(d, { en: 'every shape has perimeter 36 cm', hi: 'हर आकृति का परिमाप 36 सेमी है' }, 3.6, { size: 16 });
      },
      ['perimeter', 'square', 'triangle'],
    ),
  ],
};

const fence: Lesson = {
  id: 'perimeter-fence',
  section: 'perimeter',
  title: cap('Cost of a fence', 'बाड़ लगाने का व्यय'),
  steps: [
    step(
      'perimeter',
      cap(
        'A rectangular park is 150 m long and 120 m wide. The fence goes round it: 2 × (150 + 120) = 540 m.',
        'आयताकार पार्क 150 मी. लंबा और 120 मी. चौड़ा है। बाड़ चारों ओर लगेगी: 2 × (150 + 120) = 540 मी.।',
      ),
      d => {
        const pts = place(new View(150, 120, { x: 70, y: 40, w: 180, h: 134 }), rectCorners(0, 0, 150, 120));
        d.poly(pts, { fill: 'tint', dur: 0.5 });
        d.poly(pts, { role: 'accent', stroke: 4, dash: true, at: 0.6, dur: 2 });
        clearLabels(d, pts, [q(150, 'm'), q(120, 'm'), q(150, 'm'), q(120, 'm')], 9, { at: 0.8, role: 'primary' });
        equation(d, { en: '2 × (150 + 120) = 540 m', hi: '2 × (150 + 120) = 540 मी.' }, 2.4);
      },
      ['perimeter', 'rectangle'],
    ),
    step(
      'cost',
      cap(
        'Each metre of fence costs ₹40, so 540 m costs 540 × 40 = ₹21,600.',
        'बाड़ का प्रति मीटर व्यय ₹40 है, इसलिए 540 मी. का व्यय 540 × 40 = ₹21,600।',
      ),
      d => {
        const v = new View(7, 1, { x: 30, y: 70, w: 260, h: 40 });
        for (let i = 0; i < 5; i++) {
          d.line(v.p(i, 0.5), v.p(i + 0.85, 0.5), { role: 'accent', stroke: 6, at: 0.2 + i * 0.35, dur: 0.3 });
          d.text(v.p(i + 0.42, 0), rupees(40), { at: 0.3 + i * 0.35, size: 15 });
        }
        d.text(v.p(6, 0.65), '…', { size: 24, at: 2 });
        equation(d, { en: '540 × ₹40 = ₹21,600', hi: '540 × ₹40 = ₹21,600' }, 2.4);
      },
      ['perimeter', 'rupee'],
      pick(cap('What does the whole fence cost?', 'पूरी बाड़ का व्यय कितना है?'), [rupees(PARK.rate * 2 * (PARK.l + PARK.w)), rupees(PARK.rate * (PARK.l + PARK.w)), rupees(2 * (PARK.l + PARK.w) + PARK.rate)], rupees(PARK.rate * 2 * (PARK.l + PARK.w)), cap('Every one of the 540 metres costs ₹40: 540 × 40.', '540 मीटर में से हर मीटर का व्यय ₹40 है: 540 × 40।')),
    ),
  ],
};

/** Outer and inner rectangular tracks of the textbook's race puzzle. */
const OUTER = { w: 70, h: 40 };
const INNER = { w: 60, h: 30 };

/** A rectangular track as a closed loop in world units, inset from the outer track by `inset`. */
const loopOf = (w: number, h: number, inset: number): Array<[number, number]> =>
  lapCorners(w, h).map(([x, y]) => [x + inset, y + inset] as [number, number]);

/** A loop's points with the first repeated, so a marker can run all the way round. */
const closed = (pts: readonly Pt[]): Pt[] => [...pts, ...pts.slice(0, 1)];

const trackPath = (w: number, h: number, ox: number, v: View): Pt[] => place(v, loopOf(w, h, ox));

/** Where a runner is after `metres`: along the world loop, then into the scene. */
const runnerAt = (v: View, loop: Array<[number, number]>, metres: number): Pt => {
  const [x, y] = pointAlong(loop, true, metres);
  return v.p(x, y);
};

const race: Lesson = {
  id: 'perimeter-race',
  section: 'perimeter',
  title: cap('Who ran further?', 'किसने अधिक दौड़ लगाई?'),
  steps: [
    step(
      'tracks',
      cap(
        'Akshi runs the outer track (70 m by 40 m), 220 m a lap. Toshi runs the inner track (60 m by 30 m), 180 m a lap.',
        'अक्षी बाहरी पथ (70 मी. × 40 मी.) पर दौड़ती है, एक चक्कर 220 मी.। तोशी भीतरी पथ (60 मी. × 30 मी.) पर, एक चक्कर 180 मी.।',
      ),
      d => {
        const v = new View(OUTER.w, OUTER.h, { x: 40, y: 36, w: 240, h: 146 });
        const outer = trackPath(OUTER.w, OUTER.h, 0, v);
        const inner = trackPath(INNER.w, INNER.h, 5, v);
        d.poly(outer, { dur: 0.6, fill: 'tint' });
        d.poly(inner, { dur: 0.6, fill: 'primary', fillOpacity: 0.12, dash: true });
        d.dot(closed(outer), { at: 1, dur: 3, role: 'accent', r: 7 });
        d.dot(closed(inner), { at: 1, dur: 3, role: 'primary', r: 7 });
        d.text(v.p(35, -3), { en: 'Akshi: 2 × (70 + 40) = 220 m', hi: 'अक्षी: 2 × (70 + 40) = 220 मी.' }, { at: 0.8, size: 15, role: 'accent' });
        equation(d, { en: 'Toshi: 2 × (60 + 30) = 180 m', hi: 'तोशी: 2 × (60 + 30) = 180 मी.' }, 2, { size: 16, role: 'primary' });
      },
      ['perimeter', 'rectangle'],
    ),
    step(
      'compare',
      cap(
        'Akshi: 5 × 220 = 1100 m. Toshi: 7 × 180 = 1260 m. Toshi ran further.',
        'अक्षी: 5 × 220 = 1100 मी.। तोशी: 7 × 180 = 1260 मी.। तोशी ने अधिक दूरी तय की।',
      ),
      d => {
        // 0.2 units a metre: two bars from the same start, one above the other.
        const x = (m: number): number => 34 + m * 0.2;
        d.line([x(0), 84], [x(1100), 84], { role: 'accent', stroke: 10, dur: 1.6 });
        d.line([x(0), 150], [x(1260), 150], { role: 'primary', stroke: 10, dash: true, dur: 1.8, at: 0.2 });
        d.line([x(1100), 70], [x(1100), 164], { stroke: 1.5, dash: true, at: 2 });
        d.text([x(0), 66], { en: 'Akshi 5 × 220 = 1100 m', hi: 'अक्षी 5 × 220 = 1100 मी.' }, { at: 1.4, size: 15, anchor: 'start' });
        d.text([x(0), 132], { en: 'Toshi 7 × 180 = 1260 m', hi: 'तोशी 7 × 180 = 1260 मी.' }, { at: 2, size: 15, anchor: 'start' });
        equation(d, { en: '1260 m > 1100 m', hi: '1260 मी. > 1100 मी.' }, 2.2);
      },
      ['perimeter'],
      pick(cap('Who ran further?', 'किसने अधिक दूरी तय की?'), [AKSHI, TOSHI], 5 * 2 * (OUTER.w + OUTER.h) > 7 * 2 * (INNER.w + INNER.h) ? AKSHI : TOSHI, cap('Toshi ran 7 × 180 = 1260 m, more than 5 × 220 = 1100 m.', 'तोशी ने 7 × 180 = 1260 मी. दौड़ा, जो 5 × 220 = 1100 मी. से अधिक है।')),
    ),
    step(
      'marks-akshi',
      cap(
        'Akshi after 250 m is at A (one lap and 30 m). After 500 m she is at B. After 1000 m she is at C: 4 full laps and 120 m more.',
        '250 मी. बाद अक्षी A पर (एक चक्कर और 30 मी.)। 500 मी. बाद B पर। 1000 मी. बाद C पर: 4 पूरे चक्कर और 120 मी. और।',
      ),
      d => marks(d, OUTER.w, OUTER.h, 0, [[250, 'A'], [500, 'B'], [1000, 'C']], 'accent'),
      ['perimeter'],
    ),
    step(
      'marks-toshi',
      cap(
        'Toshi after 250 m is at X, after 500 m at Y, and after 1000 m at Z: 5 full laps and 100 m more.',
        '250 मी. बाद तोशी X पर, 500 मी. बाद Y पर और 1000 मी. बाद Z पर: 5 पूरे चक्कर और 100 मी. और।',
      ),
      d => marks(d, INNER.w, INNER.h, 5, [[250, 'X'], [500, 'Y'], [1000, 'Z']], 'primary'),
      ['perimeter'],
    ),
  ],
};

/** Marks where a runner is after each distance, starting at the bottom-right corner and going clockwise. */
function marks(d: Draw, w: number, h: number, inset: number, stops: ReadonlyArray<readonly [number, string]>, role: 'accent' | 'primary'): void {
  const v = new View(OUTER.w, OUTER.h, { x: 50, y: 22, w: 220, h: 140 });
  d.poly(trackPath(OUTER.w, OUTER.h, 0, v), { dur: 0.5, fill: 'tint' });
  const loop = loopOf(w, h, inset);
  d.poly(place(v, loop), { dur: 0.5, role, stroke: 3, dash: role === 'primary' });
  const lap = pathLength(loop, true);
  const first = runnerAt(v, loop, 0);
  d.circle(first, 5, { at: 0.6, fill: 'ink', fillOpacity: 1 });
  // The outer start is labelled below the track, the inner one inside its loop: never across a line.
  const startAt: Pt = inset === 0 ? [first[0], first[1] + 22] : [first[0] - 12, first[1] - 10];
  d.text(startAt, { en: 'start', hi: 'आरंभ' }, { at: 0.6, size: 14, anchor: inset === 0 ? 'middle' : 'end' });
  stops.forEach(([metres, name], i) => {
    const [wx, wy] = pointAlong(loop, true, metres % lap);
    const p = v.p(wx, wy);
    const at = 1.2 + i * 0.9;
    d.circle(p, 7, { at, role, fill: role, fillOpacity: 1 });
    // The letter goes just inside the loop, beside the side the runner is on.
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
    const [pos, anchor]: [Pt, 'start' | 'middle' | 'end'] = near(wy, inset)
      ? [[p[0], p[1] + 28], 'middle']
      : near(wy, inset + h)
        ? [[p[0], p[1] - 14], 'middle']
        : near(wx, inset)
          ? [[p[0] + 14, p[1] + 6], 'start']
          : [[p[0] - 14, p[1] + 6], 'end'];
    d.text(pos, name, { at: at + 0.2, size: 18, role, anchor });
  });
  stops.forEach(([metres, name], i) => {
    const whole = Math.floor(metres / lap);
    const rest = metres % lap;
    d.text(
      [160, 194 + i * 16],
      {
        en: `${name}: ${group(metres)} m = ${whole} lap${whole === 1 ? '' : 's'} + ${rest} m`,
        hi: `${name}: ${group(metres)} मी. = ${whole} चक्कर + ${rest} मी.`,
      },
      { at: 1.4 + i * 0.9, size: 14, role },
    );
  });
}

/** The 350 m race of the "think deeper" box: two loops of different length, one finish line. */
const staggered: Lesson = {
  id: 'perimeter-staggered',
  section: 'perimeter',
  title: cap('Same race, different loops', 'एक दौड़, अलग-अलग पथ'),
  steps: (() => {
    const outer = { side: 150, inset: 0, finish: 75 };
    const inner = { side: 100, inset: 25, finish: 50 };
    const RACE = 350;
    const loopFor = (l: { side: number; inset: number }) => loopOf(l.side, l.side, l.inset);
    // Distance along each loop (from the bottom-right corner, clockwise) at which the runner starts.
    const startAt = (l: { side: number; finish: number }) => {
      const per = 4 * l.side;
      return (((l.finish - RACE) % per) + per) % per;
    };
    const scene = (d: Draw, stage: number) => {
      const v = new View(150, 150, { x: 90, y: 36, w: 140, h: 140 });
      const o = loopFor(outer);
      const n = loopFor(inner);
      d.poly(place(v, o), { dur: 0.5, fill: 'tint' });
      d.poly(place(v, n), { dur: 0.5, dash: true, fill: 'primary', fillOpacity: 0.12 });
      // The finish line crosses both tracks on the bottom side.
      const fOuter = runnerAt(v, o, outer.finish);
      const fInner = runnerAt(v, n, inner.finish);
      d.line([fInner[0], fInner[1] - 8], [fOuter[0], fOuter[1] + 10], { stroke: 3, at: 0.4 });
      d.text([fOuter[0], fOuter[1] + 26], { en: 'finish', hi: 'समापन' }, { at: 0.5, size: 14 });
      if (stage < 1) {
        return;
      }
      const so = runnerAt(v, o, startAt(outer));
      const si = runnerAt(v, n, startAt(inner));
      d.circle(so, 7, { at: 1, fill: 'accent', fillOpacity: 1, role: 'accent' });
      // Outer start: above the outer track. Inner start: inside the inner loop. Neither label crosses a track.
      d.text([so[0], so[1] - 12], { en: 'outer start', hi: 'बाहरी आरंभ' }, { at: 1.2, size: 14, role: 'accent' });
      d.circle(si, 7, { at: 1.4, fill: 'primary', fillOpacity: 1, role: 'primary' });
      d.text([si[0] + 12, si[1] - 16], { en: 'inner start', hi: 'भीतरी आरंभ' }, { at: 1.6, size: 14, role: 'primary', anchor: 'start' });
      if (stage >= 2) {
        d.dot(runPath(v, o, startAt(outer), RACE), { at: 2.2, dur: 3, role: 'accent', r: 8 });
        d.dot(runPath(v, n, startAt(inner), RACE), { at: 2.2, dur: 3, role: 'primary', r: 8 });
      }
    };
    return [
      step(
        'loops',
        cap(
          'Both runners must run 350 m and finish on the same line. The inner loop is 400 m round and the outer loop is 600 m.',
          'दोनों धावकों को 350 मी. दौड़ना है और एक ही रेखा पर समाप्त करना है। भीतरी पथ 400 मी. और बाहरी पथ 600 मी. का है।',
        ),
        d => scene(d, 0),
        ['perimeter', 'square'],
      ),
      step(
        'starts',
        cap(
          'Count 350 m backwards from the finish line along each loop. That gives each runner a different starting point.',
          'समापन रेखा से हर पथ पर 350 मी. पीछे गिनिए। इससे हर धावक का आरंभिक बिंदु अलग मिलता है।',
        ),
        d => scene(d, 1),
        ['perimeter'],
      ),
      step(
        'run',
        cap('Both run 350 m and meet the finish line together.', 'दोनों 350 मी. दौड़कर एक साथ समापन रेखा पर पहुँचते हैं।'),
        d => scene(d, 2),
        ['perimeter'],
        pick(cap('How far does each runner run?', 'हर धावक कितना दौड़ता है?'), [q(RACE, 'm'), q(4 * inner.side, 'm'), q(4 * outer.side, 'm')], q(RACE, 'm'), cap('Both run the same 350 m; only the starting points differ.', 'दोनों उतना ही 350 मी. दौड़ते हैं; केवल आरंभिक बिंदु अलग हैं।')),
      ),
    ];
  })(),
};

/** The scene points a runner passes while running `metres` from `from` along a world loop. */
function runPath(v: View, loop: Array<[number, number]>, from: number, metres: number): Pt[] {
  const total = pathLength(loop, true);
  const out: Pt[] = [runnerAt(v, loop, from % total)];
  for (let i = 1; i <= 60; i++) {
    out.push(runnerAt(v, loop, (from + (metres * i) / 60) % total));
  }
  return out;
}

const DOT_TRIANGLE = [[1.5, 0.5], [4.5, 0.5], [1.5, 3.5]] as const;

const dotGrid: Lesson = {
  id: 'perimeter-dot-grid',
  section: 'perimeter',
  title: cap('A slanting side is longer', 'तिरछी भुजा अधिक लंबी होती है'),
  steps: [
    step(
      'count',
      cap(
        'Counting along dots, a triangle with two sides of 3 units looks like 3 + 3 + 3 = 9 units all round.',
        'बिंदुओं पर गिनने से 3 इकाई की दो भुजाओं वाले त्रिभुज का परिमाप 3 + 3 + 3 = 9 इकाई लगता है।',
      ),
      d => {
        const v = new View(7, 5, FIT);
        for (let x = 0; x <= 6; x++) {
          for (let y = 0; y <= 4; y++) {
            d.circle(v.p(x + 0.5, y + 0.5), 2, { fill: 'ink', fillOpacity: 1, at: 0, dur: 0.1 });
          }
        }
        const tri = place(v, DOT_TRIANGLE);
        d.poly(tri, { role: 'accent', stroke: 4, at: 0.4, dur: 1.2, fill: 'tint' });
        // Labels sit between the dots (on whole-number points), clear of the sides.
        d.text(v.p(3, 0.1), q(3, 'unit'), { at: 1, size: 15, role: 'primary' });
        d.text([v.p(1.5, 2)[0] - 8, v.p(1.5, 2)[1] + 5], q(3, 'unit'), { at: 1.2, size: 15, role: 'primary', anchor: 'end' });
        d.text([v.p(4, 2)[0], v.p(4, 2)[1] + 6], '3 ?', { at: 1.4, size: 17 });
        equation(d, { en: '3 + 3 + 3 = 9 ?', hi: '3 + 3 + 3 = 9 ?' }, 1.6);
      },
      ['perimeter', 'triangle'],
    ),
    step(
      'swing',
      cap(
        'Swing the slanting side onto a straight line. It is longer than 4 units, so the perimeter is more than 9.',
        'तिरछी भुजा को सीधी रेखा पर घुमाइए। वह 4 इकाई से अधिक लंबी है, इसलिए परिमाप 9 से अधिक है।',
      ),
      d => {
        const v = new View(7, 5, FIT);
        const tri = place(v, DOT_TRIANGLE);
        d.poly(tri, { dur: 0.3, fill: 'tint' });
        // A ruler continues the bottom row to the right, with a tick for every unit.
        d.line(v.p(1.5, 3.5), v.p(7, 3.5), { dur: 0.4 });
        for (let x = 0; x <= 5; x++) {
          d.line(v.p(1.5 + x, 3.38), v.p(1.5 + x, 3.62), { dur: 0.1 });
          d.text(v.p(1.5 + x, 4.2), String(x), { size: 15, dur: 0.1 });
        }
        // The slanting side turns about its lower end by 45 degrees and lies along the ruler.
        d.line(tri[1], tri[2], { role: 'accent', stroke: 5, at: 0.5, dur: 0.2, move: { at: 1, dur: 1.5, rotate: { c: tri[2], deg: 45 } } });
        equation(d, { en: 'slanting side ≈ 4.24 units', hi: 'तिरछी भुजा ≈ 4.24 इकाई' }, 2.6);
      },
      ['perimeter', 'triangle'],
      pick(cap('So the perimeter of the triangle is...', 'तो त्रिभुज का परिमाप...'), [MORE_THAN_9, EXACTLY_9], 3 + 3 + dist(DOT_TRIANGLE[1], DOT_TRIANGLE[2]) > 9 ? MORE_THAN_9 : EXACTLY_9, cap('The slanting side is about 4.24 units, longer than 3.', 'तिरछी भुजा लगभग 4.24 इकाई है, 3 से लंबी।')),
    ),
  ],
};

export const PERIMETER_LESSONS: Lesson[] = [meaning, rectangle, square, triangle, laps, missingSide, wire, fence, race, staggered, dotGrid];
