/**
 * Picture lessons for Class 5 Maths, chapter 7: Shapes and Patterns (आकार और प्रतिरूप). Book: Maths Mela, eemm107.pdf /
 * ehmm107.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c5-maths-ch7-`.
 * Test: __tests__/lineart/class5/maths/chapter7.test.ts.
 *
 * Hindi words are the Hindi book's: चटाई, बुनाई, पट्टी, पंक्ति, सम आकृति, सम पंचभुज, सम षट्भुज, समबाहु / समद्विबाहु /
 * विषमबाहु त्रिभुज, पतंग, संलग्न भुजाएँ, समांतर चतुर्भुज, आयत, वर्ग, समचतुर्भुज, घन, फलक, विंशतिफलक, द्वादशफलक.
 * Which regular shapes fit around a point is worked out from their corner size in code, never typed.
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { equalTick } from '@/lineart/gen/ch8tools';
import { arrow, askAt, askNum, bi, box } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const T = bi;

// ---------------------------------------------------------------------------------------------------
// Geometry helpers.

/** The corners of a regular n-sided shape with centre c and corner radius r; the first corner points up (or at `rot`). */
export function regular(c: Pt, r: number, n: number, rot = 90): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((rot + (360 * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt;
  });
}
/** One corner of a regular n-sided shape, in right angles × 90 (that is, in degrees): 180 × (n − 2) / n. */
export const cornerDeg = (n: number): number => (180 * (n - 2)) / n;
/** How many regular n-sided shapes fit around a point with no gap, or 0 if they leave a gap. */
export const fitAround = (n: number): number => (360 % cornerDeg(n) === 0 ? 360 / cornerDeg(n) : 0);

/** A shape with tick marks on its sides: `ticks[i]` marks side i (from corner i to i + 1); 0 means none. */
function marked(d: Draw, pts: readonly Pt[], ticks: readonly number[], at: number, o: { fill?: Role; right?: readonly number[] } = {}): void {
  d.poly([...pts], { role: 'ink', stroke: 2.5, fill: o.fill ?? 'primary', fillOpacity: 0.2, at, dur: 0.6 });
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length] ?? p;
    const k = ticks[i] ?? 0;
    if (k > 0) equalTick(d, p, q, { count: k, at: at + 0.8 + i * 0.15, role: 'accent' });
  });
  (o.right ?? []).forEach(i => rightCorner(d, pts, i, at + 1.4));
}
/** The small square that marks a right angle at corner i. */
function rightCorner(d: Draw, pts: readonly Pt[], i: number, at: number): void {
  const n = pts.length;
  const v = pts[i] ?? [0, 0];
  const a = pts[(i + n - 1) % n] ?? v;
  const b = pts[(i + 1) % n] ?? v;
  const unit = (p: Pt): Pt => {
    const l = Math.hypot(p[0] - v[0], p[1] - v[1]) || 1;
    return [(p[0] - v[0]) / l, (p[1] - v[1]) / l];
  };
  const [ux, uy] = unit(a);
  const [wx, wy] = unit(b);
  const s = 10;
  d.path(
    [
      [v[0] + ux * s, v[1] + uy * s],
      [v[0] + ux * s + wx * s, v[1] + uy * s + wy * s],
      [v[0] + wx * s, v[1] + wy * s],
    ],
    { role: 'accent', stroke: 2, at, dur: 0.2 },
  );
}

/** The shapes used across the lessons and games, drawn into a box centred on c. */
export type ShapeKind = 'equilateral' | 'isosceles' | 'scalene' | 'kite' | 'parallelogram' | 'rectangle' | 'square' | 'rhombus';
export const SHAPE_NAME: Record<ShapeKind, Bi> = {
  equilateral: T('equilateral triangle', 'समबाहु त्रिभुज'),
  isosceles: T('isosceles triangle', 'समद्विबाहु त्रिभुज'),
  scalene: T('scalene triangle', 'विषमबाहु त्रिभुज'),
  kite: T('kite', 'पतंग'),
  parallelogram: T('parallelogram', 'समांतर चतुर्भुज'),
  rectangle: T('rectangle', 'आयत'),
  square: T('square', 'वर्ग'),
  rhombus: T('rhombus', 'समचतुर्भुज'),
};
/** Draws one shape with its equal-side ticks and right-angle marks, centred on c, about `s` units across. */
export function drawShape(d: Draw, kind: ShapeKind, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const h = s / 2;
  switch (kind) {
    case 'equilateral':
      marked(d, regular([x, y + h * 0.15], h * 1.05, 3), [1, 1, 1], at);
      break;
    case 'isosceles':
      marked(d, [[x, y - h], [x + h * 0.55, y + h * 0.75], [x - h * 0.55, y + h * 0.75]], [1, 0, 1], at);
      break;
    case 'scalene':
      marked(d, [[x - h * 0.3, y - h * 0.8], [x + h, y + h * 0.7], [x - h, y + h * 0.7]], [0, 0, 0], at);
      break;
    case 'kite':
      marked(d, [[x, y - h], [x + h * 0.6, y - h * 0.3], [x, y + h], [x - h * 0.6, y - h * 0.3]], [1, 2, 2, 1], at);
      break;
    case 'parallelogram':
      marked(d, [[x - h + h * 0.4, y - h * 0.55], [x + h + h * 0.2, y - h * 0.55], [x + h - h * 0.4, y + h * 0.55], [x - h - h * 0.2, y + h * 0.55]], [1, 2, 1, 2], at);
      break;
    case 'rectangle':
      marked(d, [[x - h, y - h * 0.55], [x + h, y - h * 0.55], [x + h, y + h * 0.55], [x - h, y + h * 0.55]], [1, 2, 1, 2], at, { right: [0, 1, 2, 3] });
      break;
    case 'square':
      marked(d, [[x - h * 0.7, y - h * 0.7], [x + h * 0.7, y - h * 0.7], [x + h * 0.7, y + h * 0.7], [x - h * 0.7, y + h * 0.7]], [1, 1, 1, 1], at, { right: [0, 1, 2, 3] });
      break;
    case 'rhombus':
      marked(d, [[x - h * 0.55, y - h * 0.6], [x + h * 0.85, y - h * 0.6], [x + h * 0.55, y + h * 0.6], [x - h * 0.85, y + h * 0.6]], [1, 1, 1, 1], at);
      break;
  }
}

// ---------------------------------------------------------------------------------------------------
// Weaving mats (p. 93-95).

/** A weaving rule for one row: runs of "over" (true) and "under" (false), repeated across the row. */
export type Rule = ReadonlyArray<readonly [number, boolean]>;
export const PLAIN: readonly Rule[] = [
  [
    [1, false],
    [1, true],
  ],
  [
    [1, true],
    [1, false],
  ],
];
export const TWO_ONE: readonly Rule[] = [
  [
    [2, true],
    [1, false],
  ],
  [
    [2, false],
    [1, true],
  ],
];
/** Whether the strip of a row goes over the slit in column c. */
export function isOver(rule: Rule, c: number): boolean {
  const period = rule.reduce((s, [n]) => s + n, 0);
  let k = c % period;
  for (const [n, over] of rule) {
    if (k < n) return over;
    k -= n;
  }
  return false;
}

/**
 * A woven mat: where the row strip goes over, the cell shows the row strip (filled, with a line along it); where it
 * goes under, the cell shows the paper beneath (with a line across). So the pattern never rests on colour alone.
 */
function mat(d: Draw, rules: readonly Rule[], nRows: number, cols: number, at: number, o: { x?: number; y?: number; s?: number } = {}): void {
  const s = o.s ?? 26;
  const x0 = o.x ?? 160 - (cols * s) / 2;
  const y0 = o.y ?? 40;
  for (let r = 0; r < nRows; r++) {
    const rule = rules[r % rules.length] ?? [];
    for (let c = 0; c < cols; c++) {
      const over = isOver(rule, c);
      const x = x0 + c * s;
      const y = y0 + r * s;
      const t = at + r * 0.35 + c * 0.03;
      d.rect([x, y], [x + s, y + s], { role: 'ink', stroke: 1.5, fill: over ? 'primary' : 'accent', fillOpacity: over ? 0.5 : 0.18, at: t, dur: 0.1 });
      if (over) d.line([x + 4, y + s / 2], [x + s - 4, y + s / 2], { role: 'ink', stroke: 1.5, at: t + 0.05, dur: 0.1 });
      else d.line([x + s / 2, y + 4], [x + s / 2, y + s - 4], { role: 'ink', stroke: 1.5, at: t + 0.05, dur: 0.1 });
    }
  }
}

const weave: Lesson = {
  id: 'c5-maths-ch7-weave',
  section: 'patterns',
  title: T('Weaving mats', 'चटाइयाँ बुनना'),
  steps: [
    step(
      'plain',
      T('Weave paper strips through slits. Row 1 goes 1 under, 1 over. Row 2 starts the other way: 1 over, 1 under. Then repeat.', 'कागज़ की पट्टियाँ स्लिट में बुनो। पंक्ति 1: 1 नीचे, 1 ऊपर। पंक्ति 2 उलटी शुरू होती है: 1 ऊपर, 1 नीचे। फिर दोहराओ।'),
      d => {
        mat(d, PLAIN, 5, 8, 0.2, { y: 34 });
        d.text([30, 52], '1', { size: 14, role: 'primary', at: 0.3 });
        d.text([30, 78], '2', { size: 14, role: 'primary', at: 0.6 });
        d.text([160, 196], T('— strip over   | strip under', '— पट्टी ऊपर   | पट्टी नीचे'), { size: 13, at: 2.4 });
      },
      ['weave', 'pattern', 'shape'],
    ),
    step(
      'two-one',
      T('Another mat: row 1 goes 2 over, 1 under, again and again. Row 2 goes 2 under, 1 over. The rows take turns.', 'दूसरी चटाई: पंक्ति 1 में 2 ऊपर, 1 नीचे, बार-बार। पंक्ति 2 में 2 नीचे, 1 ऊपर। पंक्तियाँ बारी-बारी से।'),
      d => {
        mat(d, TWO_ONE, 5, 9, 0.2, { y: 34 });
        d.text([30, 52], '1', { size: 14, role: 'primary', at: 0.3 });
        d.text([30, 78], '2', { size: 14, role: 'primary', at: 0.6 });
        d.text([160, 196], T('row 1: 2 over, 1 under …', 'पंक्ति 1: 2 ऊपर, 1 नीचे …'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['weave', 'pattern', 'same'],
      askAt(T('Row 1 is 2 over, 1 under. Row 2 is the opposite. How does row 2 start?', 'पंक्ति 1: 2 ऊपर, 1 नीचे। पंक्ति 2 उलटी है। पंक्ति 2 कैसे शुरू होगी?'), T('2 under', '2 नीचे'), [T('2 over', '2 ऊपर'), T('1 over', '1 ऊपर')], 0, T('Where row 1 goes over, row 2 goes under: 2 under, 1 over.', 'जहाँ पंक्ति 1 ऊपर, वहाँ पंक्ति 2 नीचे: 2 नीचे, 1 ऊपर।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tiling (p. 96-98).

export const TILE_SIDES = [3, 4, 5, 6, 8] as const;
export const POLY_NAME: Record<number, Bi> = {
  3: T('triangle', 'त्रिभुज'),
  4: T('square', 'वर्ग'),
  5: T('pentagon', 'पंचभुज'),
  6: T('hexagon', 'षट्भुज'),
  8: T('octagon', 'अष्टभुज'),
};

/** Regular n-gons placed around one point, side by side, `count` of them. */
function aroundPoint(d: Draw, c: Pt, n: number, count: number, side: number, at: number): void {
  const corner = cornerDeg(n);
  const R = side / (2 * Math.sin(Math.PI / n));
  for (let k = 0; k < count; k++) {
    // Each shape has one corner at c; its middle direction is turned by one corner size per shape.
    const mid = 90 + corner / 2 + k * corner;
    const centre: Pt = [c[0] + R * Math.cos((mid * Math.PI) / 180), c[1] - R * Math.sin((mid * Math.PI) / 180)];
    const rot = mid + 180;
    d.poly(regular(centre, R, n, rot), { role: 'ink', stroke: 2, fill: k % 2 ? 'accent' : 'primary', fillOpacity: 0.35, at: at + k * 0.5, dur: 0.4 });
  }
  d.circle(c, 3.5, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: at + count * 0.5, dur: 0.2 });
}

const tiles: Lesson = {
  id: 'c5-maths-ch7-tiles',
  section: 'tiles',
  title: T('Tiles with no gaps', 'बिना रिक्त स्थान की टाइलें'),
  steps: [
    step(
      'pentagon',
      T('A shape with all sides equal is a regular shape. Put 3 regular pentagons around a point: a gap is left, too small for a fourth.', 'जिस आकृति की सभी भुजाएँ समान हों, वह सम आकृति है। एक बिंदु के चारों ओर 3 सम पंचभुज रखो: रिक्त स्थान बचता है, चौथे के लिए बहुत छोटा।'),
      d => {
        aroundPoint(d, [150, 120], 5, 3, 52, 0.2);
        // The 3 pentagons cover 3 × 108° = 324°; the 36° gap opens up and to the right of the point.
        d.text([180, 34], T('a gap is left', 'रिक्त स्थान बचता है'), { size: 14, role: 'accent', at: 2.2 });
        arrow(d, [178, 42], [161, 88], { role: 'accent', at: 2.4 });
      },
      ['pentagon', 'regular', 'shape'],
    ),
    step(
      'fit',
      T(`Around a point, ${fitAround(3)} equilateral triangles fit, or ${fitAround(4)} squares, or ${fitAround(6)} regular hexagons, with no gap and no overlap.`, `एक बिंदु के चारों ओर ${fitAround(3)} समबाहु त्रिभुज, या ${fitAround(4)} वर्ग, या ${fitAround(6)} सम षट्भुज, बिना रिक्त स्थान और बिना आच्छादन के।`),
      d => {
        aroundPoint(d, [56, 100], 3, fitAround(3), 34, 0.2);
        aroundPoint(d, [160, 100], 4, fitAround(4), 34, 3.4);
        aroundPoint(d, [264, 100], 6, fitAround(6), 26, 5.8);
        [3, 4, 6].forEach((n, i) => d.text([56 + i * 104, 178], `${fitAround(n)}`, { size: 18, role: 'accent', at: 2.6 + i * 2.6 }));
      },
      ['triangle', 'square', 'equal'],
      askNum(T('How many regular hexagons fit around a point?', 'एक बिंदु के चारों ओर कितने सम षट्भुज आते हैं?'), fitAround(6), [4, 6], 0, T('Each corner of a hexagon is one third of a full turn, so 3 fit.', 'षट्भुज का हर कोना पूरे घुमाव का एक तिहाई है, तो 3 आते हैं।')),
    ),
    step(
      'octagon',
      T('Regular octagons alone leave gaps. But a small square fills each gap, so octagons and squares together cover the floor.', 'अकेले सम अष्टभुज रिक्त स्थान छोड़ते हैं। पर हर रिक्त स्थान में एक छोटा वर्ग आ जाता है, तो अष्टभुज और वर्ग मिलकर फर्श ढक देते हैं।'),
      d => {
        const side = 26;
        const R = side / (2 * Math.sin(Math.PI / 8));
        const w = R * 2 * Math.cos(Math.PI / 8);
        for (let r = 0; r < 2; r++)
          for (let c = 0; c < 3; c++) {
            const centre: Pt = [100 + c * w, 76 + r * w];
            d.poly(regular(centre, R, 8, 22.5), { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.2 + (r * 3 + c) * 0.4, dur: 0.3 });
          }
        for (let r = 0; r < 1; r++)
          for (let c = 0; c < 2; c++) {
            const centre: Pt = [100 + w / 2 + c * w, 76 + w / 2 + r * w];
            d.poly(regular(centre, side / Math.SQRT2, 4, 0), { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.45, at: 3 + c * 0.5, dur: 0.3 });
          }
        d.text([160, 214], T('octagons + squares', 'अष्टभुज + वर्ग'), { size: 15, role: 'accent', at: 4 });
      },
      ['shape', 'square', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Triangles (p. 98-100).

const triangles: Lesson = {
  id: 'c5-maths-ch7-triangles',
  section: 'shapes',
  title: T('Kinds of triangles', 'त्रिभुजों के प्रकार'),
  steps: [
    step(
      'three',
      T('Marks show equal sides. All 3 sides equal: equilateral. 2 sides equal: isosceles. No sides equal: scalene.', 'चिह्न समान भुजाएँ दिखाते हैं। तीनों भुजाएँ समान: समबाहु। 2 भुजाएँ समान: समद्विबाहु। कोई भुजा समान नहीं: विषमबाहु।'),
      d => {
        (['equilateral', 'isosceles', 'scalene'] as const).forEach((k, i) => {
          drawShape(d, k, [58 + i * 102, 96], 84, 0.2 + i * 1.6);
          const [w1, w2] = SHAPE_NAME[k].en.split(' ');
          d.text([58 + i * 102, 172], T(w1 ?? '', (SHAPE_NAME[k].hi.split(' ')[0] ?? '')), { size: 14, role: 'primary', at: 1.2 + i * 1.6 });
          d.text([58 + i * 102, 192], T(w2 ?? '', SHAPE_NAME[k].hi.split(' ')[1] ?? ''), { size: 13, at: 1.2 + i * 1.6 });
        });
      },
      ['triangle', 'equilateral triangle', 'isosceles triangle'],
      askAt(T('A triangle has sides 5 cm, 5 cm and 3 cm. What kind is it?', 'एक त्रिभुज की भुजाएँ 5 से.मी., 5 से.मी. और 3 से.मी. हैं। यह किस प्रकार का है?'), SHAPE_NAME.isosceles, [SHAPE_NAME.equilateral, SHAPE_NAME.scalene], 1, T('Exactly 2 sides are equal, so it is isosceles.', 'ठीक 2 भुजाएँ समान हैं, तो यह समद्विबाहु है।')),
    ),
    step(
      'fold',
      T('Fold an isosceles triangle in half: its 2 base corners lie on top of each other. So it has 2 equal angles. An equilateral one has 3.', 'समद्विबाहु त्रिभुज को आधा मोड़ो: नीचे के 2 कोने एक-दूसरे पर आ जाते हैं। तो इसके 2 कोण समान हैं। समबाहु के 3।'),
      d => {
        const top: Pt = [160, 40];
        const l: Pt = [100, 170];
        const r: Pt = [220, 170];
        d.poly([top, r, l], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 0.2, dur: 0.6 });
        equalTick(d, top, l, { at: 0.8, role: 'accent' });
        equalTick(d, top, r, { at: 0.9, role: 'accent' });
        d.line(top, [160, 170], { role: 'accent', stroke: 2, dash: true, at: 1.4, dur: 0.6 });
        d.path([[118, 170], [116, 160], [110, 152]], { role: 'primary', stroke: 2.5, at: 2.2, dur: 0.3 });
        d.path([[202, 170], [204, 160], [210, 152]], { role: 'primary', stroke: 2.5, at: 2.4, dur: 0.3 });
        d.text([160, 204], T('the two base angles match', 'नीचे के दोनों कोण मिलते हैं'), { size: 14, role: 'primary', at: 2.8 });
      },
      ['isosceles triangle', 'angle', 'equal'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Four-sided shapes (p. 100-103).

export const QUADS: readonly ShapeKind[] = ['kite', 'parallelogram', 'rectangle', 'square', 'rhombus'];

const quads: Lesson = {
  id: 'c5-maths-ch7-quadrilaterals',
  section: 'shapes',
  title: T('Kites and parallelograms', 'पतंग और समांतर चतुर्भुज'),
  steps: [
    step(
      'kite',
      T('A kite has two pairs of equal sides that sit next to each other: side 1 = side 2 and side 3 = side 4. They are adjacent sides.', 'पतंग में समान भुजाओं के दो जोड़े पास-पास होते हैं: भुजा 1 = भुजा 2 और भुजा 3 = भुजा 4। ये संलग्न भुजाएँ हैं।'),
      d => {
        drawShape(d, 'kite', [160, 110], 160, 0.2);
        const lab: ReadonlyArray<readonly [Pt, string]> = [
          [[200, 52], '1'],
          [[120, 52], '2'],
          [[120, 160], '3'],
          [[200, 160], '4'],
        ];
        lab.forEach(([p, s], i) => d.text(p, s, { size: 14, role: 'primary', at: 1.6 + i * 0.2 }));
      },
      ['kite', 'side', 'shape'],
    ),
    step(
      'parallelogram',
      T('When opposite sides are equal, the shape is a parallelogram. If all its corners are right angles, it is a rectangle.', 'जब विपरीत भुजाएँ समान हों, तो आकृति समांतर चतुर्भुज है। यदि उसके सभी कोने समकोण हों, तो वह आयत है।'),
      d => {
        drawShape(d, 'parallelogram', [86, 100], 110, 0.2);
        drawShape(d, 'rectangle', [236, 100], 110, 1.8);
        d.text([86, 176], SHAPE_NAME.parallelogram, { size: 14, role: 'primary', at: 1.4 });
        d.text([236, 176], SHAPE_NAME.rectangle, { size: 14, role: 'primary', at: 3.2 });
        equation(d, T('a rectangle is a special parallelogram', 'आयत एक विशेष समांतर चतुर्भुज है'), 3.8, { size: 15 });
      },
      ['parallelogram', 'rectangle', 'right angle'],
      askAt(T('Opposite sides equal and every corner a right angle. Which shape?', 'विपरीत भुजाएँ समान और हर कोना समकोण। कौन-सी आकृति?'), SHAPE_NAME.rectangle, [SHAPE_NAME.kite, SHAPE_NAME.rhombus], 2, T('A parallelogram with right angles at every corner is a rectangle.', 'हर कोने पर समकोण वाला समांतर चतुर्भुज आयत है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Which shape am I? (p. 104).

export const WHO: ReadonlyArray<readonly [Bi, ShapeKind]> = [
  [T('All angles right angles, sides not all equal', 'सभी कोण समकोण, सभी भुजाएँ समान नहीं'), 'rectangle'],
  [T('All sides equal, angles not all equal', 'सभी भुजाएँ समान, सभी कोण समान नहीं'), 'rhombus'],
  [T('All sides equal and all right angles', 'सभी भुजाएँ समान और सभी समकोण'), 'square'],
  [T('Opposite sides equal, no right angles', 'विपरीत भुजाएँ समान, कोई समकोण नहीं'), 'parallelogram'],
];

const who: Lesson = {
  id: 'c5-maths-ch7-which-shape',
  section: 'shapes',
  title: T('Which shape am I?', 'मैं कौन-सी आकृति हूँ?'),
  steps: [
    step(
      'four',
      T('Look at the marks. Square: all sides equal, all right angles. Rectangle: right angles only. Rhombus: equal sides only.', 'चिह्न देखो। वर्ग: सभी भुजाएँ समान, सभी समकोण। आयत: केवल समकोण। समचतुर्भुज: केवल समान भुजाएँ।'),
      d => {
        (['square', 'rectangle', 'rhombus', 'parallelogram'] as const).forEach((k, i) => {
          const c: Pt = [86 + (i % 2) * 150, 62 + Math.floor(i / 2) * 100];
          drawShape(d, k, c, 76, 0.2 + i * 1.2);
          d.text([c[0], c[1] + 46], SHAPE_NAME[k], { size: 13, role: 'primary', at: 1 + i * 1.2 });
        });
      },
      ['square', 'rectangle', 'shape'],
      askAt(T('All my sides are equal, but my angles are not all equal. Who am I?', 'मेरी सभी भुजाएँ समान हैं, पर सभी कोण समान नहीं। मैं कौन हूँ?'), SHAPE_NAME.rhombus, [SHAPE_NAME.square, SHAPE_NAME.rectangle], 0, T('Equal sides without right angles: a rhombus.', 'समकोण के बिना समान भुजाएँ: समचतुर्भुज।')),
    ),
    step(
      'circle',
      T('Draw two diameters of a circle and join their ends. You always get a rectangle. If the diameters cross at right angles, a square.', 'वृत्त के दो व्यास खींचो और उनके सिरे मिलाओ। हमेशा आयत बनता है। यदि व्यास समकोण पर काटें, तो वर्ग।'),
      d => {
        const c: Pt = [100, 110];
        const r = 66;
        d.circle(c, r, { role: 'ink', stroke: 2, at: 0.2, dur: 0.5 });
        const ends = [30, 210, 150, 330].map(a => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] - r * Math.sin((a * Math.PI) / 180)] as Pt);
        d.line(ends[0] ?? c, ends[1] ?? c, { role: 'primary', stroke: 2, at: 0.8, dur: 0.4 });
        d.line(ends[2] ?? c, ends[3] ?? c, { role: 'primary', stroke: 2, at: 1.2, dur: 0.4 });
        d.poly([ends[0] ?? c, ends[2] ?? c, ends[1] ?? c, ends[3] ?? c], { role: 'accent', stroke: 2.5, at: 1.8, dur: 0.6 });
        const c2: Pt = [236, 110];
        const r2 = 56;
        d.circle(c2, r2, { role: 'ink', stroke: 2, at: 2.8, dur: 0.5 });
        const e2 = [90, 180, 270, 0].map(a => [c2[0] + r2 * Math.cos((a * Math.PI) / 180), c2[1] - r2 * Math.sin((a * Math.PI) / 180)] as Pt);
        d.poly(e2, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.15, at: 3.4, dur: 0.6 });
        d.text([100, 200], SHAPE_NAME.rectangle, { size: 14, role: 'accent', at: 2.4 });
        d.text([236, 200], SHAPE_NAME.square, { size: 14, role: 'accent', at: 4 });
      },
      ['circle', 'rectangle', 'square'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The painted cube (p. 107).

export const CUBE_N = 3;
/** How many small cubes of an n × n × n cube have 3, 2, 1 and 0 painted faces. */
export function paintedCounts(n: number): Record<0 | 1 | 2 | 3, number> {
  const out: Record<0 | 1 | 2 | 3, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++)
      for (let z = 0; z < n; z++) {
        const k = [x, y, z].filter(v => v === 0 || v === n - 1).length as 0 | 1 | 2 | 3;
        out[k] += 1;
      }
  return out;
}

const cube: Lesson = {
  id: 'c5-maths-ch7-cube',
  section: 'solids',
  title: T('The painted cube', 'रंगा हुआ घन'),
  steps: [
    step(
      'faces',
      T(`Nisha glues 27 small cubes into a big cube and paints it. On each face, the number tells how many faces of that small cube got paint.`, `निशा 27 छोटे घन जोड़कर बड़ा घन बनाती है और उसे रंगती है। हर फलक पर संख्या बताती है कि उस छोटे घन के कितने फलक रंगे।`),
      d => {
        const s = 34;
        const x0 = 70;
        const y0 = 90;
        const dx = 17;
        const dy = -14;
        // A small cube on the front face has the front painted, plus one more face for each outer edge it touches.
        const edge = (v: number): number => (v === 0 || v === CUBE_N - 1 ? 1 : 0);
        const count = (i: number, j: number): number => 1 + edge(i) + edge(j);
        for (let i = 0; i < CUBE_N; i++)
          for (let j = 0; j < CUBE_N; j++) {
            const x = x0 + i * s;
            const y = y0 + j * s;
            const n = count(i, j);
            d.rect([x, y], [x + s, y + s], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.15 + n * 0.1, at: 0.2 + (i + j) * 0.15, dur: 0.15 });
            d.text([x + s / 2, y + s / 2 + 6], String(n), { size: 15, role: n === 3 ? 'accent' : 'ink', at: 1.2 + (i + j) * 0.15 });
          }
        for (let i = 0; i < CUBE_N; i++)
          for (let k = 0; k < CUBE_N; k++) {
            const bx = x0 + i * s + k * dx;
            const by = y0 + k * dy;
            d.poly([[bx, by], [bx + s, by], [bx + s + dx, by + dy], [bx + dx, by + dy]], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.12, at: 2.2 + (i + k) * 0.1, dur: 0.15 });
          }
        for (let j = 0; j < CUBE_N; j++)
          for (let k = 0; k < CUBE_N; k++) {
            const bx = x0 + CUBE_N * s + k * dx;
            const by = y0 + j * s + k * dy;
            d.poly([[bx, by], [bx + dx, by + dy], [bx + dx, by + dy + s], [bx, by + s]], { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.25, at: 2.8 + (j + k) * 0.1, dur: 0.15 });
          }
        const pc = paintedCounts(CUBE_N);
        d.text([236, 70], T(`3 faces: ${pc[3]}`, `3 फलक: ${pc[3]}`), { size: 13, anchor: 'start', role: 'accent', at: 3.6 });
        d.text([236, 96], T(`2 faces: ${pc[2]}`, `2 फलक: ${pc[2]}`), { size: 13, anchor: 'start', at: 4 });
        d.text([236, 122], T(`1 face: ${pc[1]}`, `1 फलक: ${pc[1]}`), { size: 13, anchor: 'start', at: 4.4 });
        d.text([236, 148], T(`0 faces: ${pc[0]}`, `0 फलक: ${pc[0]}`), { size: 13, anchor: 'start', role: 'primary', at: 4.8 });
      },
      ['cube', 'face', 'corner'],
      askNum(T('How many of the 27 small cubes have no paint at all?', '27 छोटे घनों में से कितनों पर बिल्कुल रंग नहीं?'), paintedCounts(CUBE_N)[0], [0, 3], 1, T('Only the one in the very middle is hidden on all sides.', 'केवल बीच वाला घन हर ओर से छिपा है।')),
    ),
    step(
      'where',
      T(`Corner cubes get 3 painted faces (${paintedCounts(CUBE_N)[3]} corners). Edge middles get 2 (${paintedCounts(CUBE_N)[2]} edges). Face centres get 1 (${paintedCounts(CUBE_N)[1]} faces).`, `कोने वाले घनों के 3 फलक रंगे (${paintedCounts(CUBE_N)[3]} कोने)। किनारे के बीच वालों के 2 (${paintedCounts(CUBE_N)[2]} किनारे)। फलक के बीच वालों का 1 (${paintedCounts(CUBE_N)[1]} फलक)।`),
      d => {
        const pc = paintedCounts(CUBE_N);
        const rowsT: ReadonlyArray<readonly [Bi, number, Role]> = [
          [T('corner: 3 faces', 'कोना: 3 फलक'), pc[3], 'accent'],
          [T('edge middle: 2 faces', 'किनारे का बीच: 2 फलक'), pc[2], 'ink'],
          [T('face centre: 1 face', 'फलक का बीच: 1 फलक'), pc[1], 'ink'],
          [T('very middle: 0 faces', 'बिल्कुल बीच: 0 फलक'), pc[0], 'primary'],
        ];
        rowsT.forEach(([label, n, role], i) => {
          box(d, 20, 30 + i * 44, 200, 34, label, { at: 0.2 + i * 0.6, size: 14 });
          d.text([260, 54 + i * 44], String(n), { size: 20, role, at: 0.5 + i * 0.6 });
        });
        equation(d, `${pc[3]} + ${pc[2]} + ${pc[1]} + ${pc[0]} = ${pc[3] + pc[2] + pc[1] + pc[0]}`, 3);
      },
      ['cube', 'edge', 'face'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Icosahedron and dodecahedron (p. 108).

export const SOLIDS: ReadonlyArray<{ name: Bi; faces: number; faceSides: number; meet: number }> = [
  { name: T('icosahedron', 'विंशतिफलक'), faces: 20, faceSides: 3, meet: 5 },
  { name: T('dodecahedron', 'द्वादशफलक'), faces: 12, faceSides: 5, meet: 3 },
  { name: T('cube', 'घन'), faces: 6, faceSides: 4, meet: 3 },
];
/** Edges: every face has `faceSides` edges and each edge is shared by 2 faces. */
export const edgesOf = (s: { faces: number; faceSides: number }): number => (s.faces * s.faceSides) / 2;
/** Corners: every face has `faceSides` corners and `meet` faces share each corner. */
export const cornersOf = (s: { faces: number; faceSides: number; meet: number }): number => (s.faces * s.faceSides) / s.meet;

const solids: Lesson = {
  id: 'c5-maths-ch7-solids',
  section: 'solids',
  title: T('Icosahedron and dodecahedron', 'विंशतिफलक और द्वादशफलक'),
  steps: [
    step(
      'faces',
      T('An icosahedron has 20 faces, all equilateral triangles. A dodecahedron has 12, all regular pentagons. The names count the faces.', 'विंशतिफलक के 20 फलक हैं, सभी समबाहु त्रिभुज। द्वादशफलक के 12 फलक हैं, सभी सम पंचभुज। फलक गिनो तो नाम समझ आता है।'),
      d => {
        SOLIDS.slice(0, 2).forEach((s, i) => {
          const c: Pt = [86 + i * 150, 80];
          d.poly(regular(c, 34, s.faceSides), { role: 'ink', stroke: 2.5, fill: i ? 'accent' : 'primary', fillOpacity: 0.3, at: 0.2 + i * 1.6, dur: 0.5 });
          d.text([c[0], 150], `× ${s.faces}`, { size: 22, role: i ? 'accent' : 'primary', at: 0.8 + i * 1.6 });
          d.text([c[0], 186], s.name, { size: 15, at: 1 + i * 1.6 });
        });
      },
      ['face', 'triangle', 'pentagon'],
      askNum(T('How many faces does an icosahedron have?', 'विंशतिफलक के कितने फलक होते हैं?'), 20, [12, 6], 2, T('Icosa means twenty: 20 triangle faces.', 'विंशति का अर्थ है बीस: 20 त्रिभुज फलक।')),
    ),
    step(
      'edges',
      T(`Each edge is shared by 2 faces. Icosahedron: 20 × 3 ÷ 2 = ${edgesOf(SOLIDS[0] ?? { faces: 0, faceSides: 0 })} edges. Dodecahedron: 12 × 5 ÷ 2 = ${edgesOf(SOLIDS[1] ?? { faces: 0, faceSides: 0 })} edges.`, `हर किनारा 2 फलकों में साझा है। विंशतिफलक: 20 × 3 ÷ 2 = ${edgesOf(SOLIDS[0] ?? { faces: 0, faceSides: 0 })} किनारे। द्वादशफलक: 12 × 5 ÷ 2 = ${edgesOf(SOLIDS[1] ?? { faces: 0, faceSides: 0 })} किनारे।`),
      d => {
        const head = [T('solid', 'ठोस'), T('faces', 'फलक'), T('sides of a face', 'फलक की भुजाएँ'), T('edges', 'किनारे')];
        const xs = [60, 140, 210, 282];
        head.forEach((h, i) => d.text([xs[i] ?? 0, 40], h, { size: 12, role: 'primary', at: 0.2 }));
        d.line([12, 50], [308, 50], { role: 'ink', stroke: 1.5, at: 0.2, dur: 0.3 });
        SOLIDS.forEach((s, r) => {
          const y = 84 + r * 40;
          const t = 0.6 + r * 0.9;
          d.text([xs[0] ?? 0, y], s.name, { size: 13, at: t });
          d.text([xs[1] ?? 0, y], String(s.faces), { size: 15, at: t + 0.1 });
          d.text([xs[2] ?? 0, y], String(s.faceSides), { size: 15, at: t + 0.2 });
          d.text([xs[3] ?? 0, y], String(edgesOf(s)), { size: 15, role: 'accent', at: t + 0.3 });
        });
      },
      ['edge', 'face', 'solid'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'patterns', title: T('Weaving patterns', 'बुनाई के प्रतिरूप'), ref: '7' },
  { id: 'tiles', title: T('Tiling', 'टाइल्स लगाना'), ref: '7' },
  { id: 'shapes', title: T('Triangles and four-sided shapes', 'त्रिभुज और चतुर्भुज'), ref: '7' },
  { id: 'solids', title: T('Solid shapes', 'ठोस आकृतियाँ'), ref: '7' },
];

export const CHAPTER_7: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 7,
  topicId: 'class5.maths.7',
  title: chapterTitle(5, 'maths', 7),
  sections: SECTIONS,
  lessons: [weave, tiles, triangles, quads, who, cube, solids],
};
