import type { Draw } from '@/lineart/draw';
import { View, FIT, centroid, equation, place, rectCorners, rigidFit } from '@/lineart/gen/shapes';
import { cellCoverage, exposedEdges, factorPairs, group, polygonArea, polyominoPerimeter, type Cell } from '@/lineart/geometry';
import { LABELLED, num, pick } from '@/lineart/lessons/perimeter';
import { clearLabels } from '@/lineart/gen/shapes';
import { step, type Lesson } from '@/lineart/lessons/types';
import { q, rupees } from '@/lineart/lessons/units';
import { both, type Bi, type Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

const block = (cols: number, rows: number, x0 = 0, y0 = 0): Cell[] =>
  Array.from({ length: cols * rows }, (_, i) => [x0 + (i % cols), y0 + Math.floor(i / cols)] as const);

/** The outline of a set of squares, drawn side by side with no inner lines. */
function outline(d: Draw, v: View, cells: readonly Cell[], at: number, o: { role?: 'accent' | 'ink' | 'primary'; stroke?: number } = {}): void {
  exposedEdges(cells).forEach(([a, b]) => d.line(v.p(a[0], a[1]), v.p(b[0], b[1]), { role: o.role ?? 'ink', stroke: o.stroke ?? 3, at, dur: 0.2 }));
}

/** A region of 14 unit squares with a ragged edge. */
export const RAGGED: Cell[] = [...block(4, 1, 1, 0), ...block(5, 1, 0, 1), ...block(3, 1, 0, 2), ...block(2, 1, 0, 3)];

const meaning: Lesson = {
  id: 'area-meaning',
  section: 'area',
  title: cap('What is area?', 'क्षेत्रफल क्या है?'),
  steps: [
    step(
      'inside',
      cap(
        'The space inside a closed shape is its area.',
        'किसी बंद आकृति के भीतर के स्थान की माप उसका क्षेत्रफल है।',
      ),
      d => {
        const v = new View(5, 4, { x: 70, y: 22, w: 180, h: 160 });
        d.cells(v, RAGGED, { every: 0.05, fill: 'tint', fillOpacity: 0.7, role: 'tint', stroke: 0.5, dur: 0.2 });
        outline(d, v, RAGGED, 1.2, { role: 'accent', stroke: 4 });
        d.text(v.p(2, 1.7), { en: 'area', hi: 'क्षेत्रफल' }, { at: 1.6, size: 20 });
      },
      ['area'],
    ),
    step(
      'count',
      cap(
        'Cover the shape with unit squares and count them: 14 squares, so the area is 14 square units.',
        'आकृति को इकाई वर्गों से ढककर गिनिए: 14 वर्ग, इसलिए क्षेत्रफल 14 वर्ग इकाई है।',
      ),
      d => {
        const v = new View(5, 4, { x: 70, y: 22, w: 180, h: 160 });
        d.grid(v, 0, 0, 5, 4, { at: 0, stroke: 1 });
        RAGGED.forEach(([c, r], i) => {
          d.cells(v, [[c, r]], { at: 0.4 + i * 0.25, fill: 'tint', fillOpacity: 0.7, role: 'ink', stroke: 1, dur: 0.2 });
          d.text(v.p(c + 0.5, r + 0.62), String(i + 1), { at: 0.5 + i * 0.25, size: 14 });
        });
        outline(d, v, RAGGED, 0.4, { role: 'accent', stroke: 4 });
        equation(d, q(14, 'squnit'), 4.2);
      },
      ['area', 'square'],
      pick(cap('How many unit squares cover the shape?', 'आकृति को कितने इकाई वर्ग ढकते हैं?'), [num(RAGGED.length), num(polyominoPerimeter(RAGGED)), num(5 * 4)], num(RAGGED.length), cap('Count only the squares inside the edge: 14.', 'केवल सीमा के भीतर के वर्ग गिनिए: 14।')),
    ),
  ],
};

const rectangleSquare: Lesson = {
  id: 'area-rectangle-square',
  section: 'area',
  title: cap('Area of a rectangle and a square', 'आयत और वर्ग का क्षेत्रफल'),
  steps: [
    step(
      'rows',
      cap(
        'A rectangle 6 units long and 4 wide has 4 rows of 6 squares: 4 × 6 = 24 square units.',
        '6 इकाई लंबे और 4 इकाई चौड़े आयत में 6-6 वर्गों की 4 पंक्तियाँ हैं: 4 × 6 = 24 वर्ग इकाई।',
      ),
      d => {
        const v = new View(7, 4, { x: 40, y: 22, w: 240, h: 150 });
        d.grid(v, 0, 0, 6, 4, { at: 0 });
        for (let r = 0; r < 4; r++) {
          d.cells(v, block(6, 1, 0, r), { at: 0.4 + r * 0.9, every: 0.1, fill: 'tint', fillOpacity: 0.7, role: 'ink', stroke: 1, dur: 0.2 });
          d.text(v.p(6.5, r + 0.62), '6', { at: 1 + r * 0.9, size: 16, role: 'primary' });
        }
        equation(d, { en: 'area = length × width = 6 × 4 = 24', hi: 'क्षेत्रफल = लंबाई × चौड़ाई = 6 × 4 = 24' }, 4.2, { size: 15 });
      },
      ['area', 'rectangle', 'length', 'width'],
      pick(cap('What is the area of a 6 by 4 rectangle?', '6 × 4 के आयत का क्षेत्रफल कितना है?'), [q(6 * 4, 'squnit'), q(2 * (6 + 4), 'squnit'), q(6 + 4, 'squnit')], q(6 * 4, 'squnit'), cap('Area is length × width: 4 rows of 6 squares.', 'क्षेत्रफल = लंबाई × चौड़ाई: 6-6 वर्गों की 4 पंक्तियाँ।')),
    ),
    step(
      'square',
      cap(
        'A square is a rectangle whose length and width are equal: side × side. A 5 by 5 square has area 25 square units.',
        'वर्ग ऐसा आयत है जिसकी लंबाई और चौड़ाई बराबर हैं: भुजा × भुजा। 5 × 5 के वर्ग का क्षेत्रफल 25 वर्ग इकाई है।',
      ),
      d => {
        const v = new View(5, 5, { x: 80, y: 18, w: 160, h: 160 });
        d.grid(v, 0, 0, 5, 5, { at: 0 });
        d.cells(v, block(5, 5), { at: 0.4, every: 0.06, fill: 'tint', fillOpacity: 0.7, role: 'ink', stroke: 1, dur: 0.2 });
        equation(d, { en: 'area = side × side = 5 × 5 = 25', hi: 'क्षेत्रफल = भुजा × भुजा = 5 × 5 = 25' }, 2.4, { size: 16 });
      },
      ['area', 'square'],
    ),
  ],
};

/** The 5 m by 4 m floor, with room above and to the right for its measures. */
const FLOOR = { x: 50, y: 40, w: 220, h: 142 } as const;

/** The carpet's thick outline, so it is told apart by more than its colour. */
function carpetMark(d: Draw, v: View, at: number): void {
  outline(d, v, block(3, 3), at, { role: 'accent', stroke: 4 });
}

const carpet: Lesson = {
  id: 'area-carpet',
  section: 'area',
  title: cap('Floor without a carpet', 'कालीन रहित फर्श'),
  steps: [
    step(
      'floor',
      cap(
        'A floor is 5 m long and 4 m wide. Its area is 5 × 4 = 20 square metres.',
        'फर्श 5 मी. लंबा और 4 मी. चौड़ा है। उसका क्षेत्रफल 5 × 4 = 20 वर्ग मी. है।',
      ),
      d => {
        const v = new View(5, 4, FLOOR);
        d.grid(v, 0, 0, 5, 4, { at: 0 });
        d.cells(v, block(5, 4), { at: 0.3, every: 0.05, fill: 'tint', fillOpacity: 0.7, role: 'ink', stroke: 1, dur: 0.2 });
        clearLabels(d, place(v, rectCorners(0, 0, 5, 4)), [q(5, 'm'), q(4, 'm'), null, null], 8, { at: 1.3, role: 'primary' });
        equation(d, { en: '5 × 4 = 20 sq m', hi: '5 × 4 = 20 वर्ग मी.' }, 1.6);
      },
      ['area', 'rectangle'],
    ),
    step(
      'carpet',
      cap(
        'A square carpet with 3 m sides covers 3 × 3 = 9 square metres of the floor.',
        '3 मी. भुजा की वर्गाकार कालीन फर्श के 3 × 3 = 9 वर्ग मी. को ढकती है।',
      ),
      d => {
        const v = new View(5, 4, FLOOR);
        d.grid(v, 0, 0, 5, 4, { at: 0 });
        d.cells(v, block(5, 4), { at: 0, every: 0, fill: 'tint', fillOpacity: 0.4, role: 'ink', stroke: 1, dur: 0.1 });
        d.cells(v, block(3, 3), { at: 0.5, every: 0.07, fill: 'glow', fillOpacity: 0.9, role: 'ink', stroke: 2, dur: 0.2 });
        carpetMark(d, v, 1.2);
        clearLabels(d, place(v, rectCorners(0, 0, 3, 3)), [q(3, 'm'), null, null, q(3, 'm')], 8, { at: 1.3, role: 'primary' });
        equation(d, { en: '3 × 3 = 9 sq m', hi: '3 × 3 = 9 वर्ग मी.' }, 1.6);
      },
      ['area', 'square'],
    ),
    step(
      'left-over',
      cap(
        'The floor without the carpet: 20 − 9 = 11 square metres.',
        'कालीन के बिना फर्श का क्षेत्रफल: 20 − 9 = 11 वर्ग मी.।',
      ),
      d => {
        const v = new View(5, 4, FLOOR);
        d.grid(v, 0, 0, 5, 4, { at: 0 });
        const covered = new Set(block(3, 3).map(c => c.join()));
        const bare = block(5, 4).filter(c => !covered.has(c.join()));
        d.cells(v, block(3, 3), { at: 0, every: 0, fill: 'glow', fillOpacity: 0.9, role: 'ink', stroke: 2, dur: 0.1 });
        carpetMark(d, v, 0);
        d.cells(v, bare, { at: 0.4, every: 0.1, fill: 'primary', fillOpacity: 0.45, role: 'ink', stroke: 1, dur: 0.2 });
        // Count the bare squares too, so the 11 does not rest on the colour alone.
        bare.forEach(([c, r], i) => d.text(v.p(c + 0.5, r + 0.62), String(i + 1), { at: 0.5 + i * 0.1, size: 15 }));
        equation(d, { en: '20 − 9 = 11 sq m', hi: '20 − 9 = 11 वर्ग मी.' }, 1.8);
      },
      ['area'],
      pick(cap('How much of the floor has no carpet?', 'फर्श का कितना भाग कालीन रहित है?'), [q(5 * 4 - 3 * 3, 'sqm'), q(5 * 4 + 3 * 3, 'sqm'), q(3 * 3, 'sqm')], q(5 * 4 - 3 * 3, 'sqm'), cap('Take the carpet away from the floor: 20 − 9.', 'फर्श में से कालीन घटाइए: 20 − 9।')),
    ),
  ],
};

const beds: Lesson = {
  id: 'area-flower-beds',
  section: 'area',
  title: cap('Plot with four flower beds', 'चार क्यारियों वाला भूखंड'),
  steps: (() => {
    const view = () => new View(12, 10, LABELLED);
    const plot = (d: Draw, v: View, bedFill: boolean, restFill: boolean) => {
      d.rect(v.p(0, 0), v.p(12, 10), { fill: restFill ? 'primary' : 'tint', fillOpacity: restFill ? 0.4 : 0.5, dur: 0.5 });
      [[0, 0], [8, 0], [0, 6], [8, 6]].forEach(([x, y], i) => {
        // Without their own colour the beds are blanked out, so the rest of the plot is the only shaded part.
        d.rect(v.p(x ?? 0, y ?? 0), v.p((x ?? 0) + 4, (y ?? 0) + 4), { role: 'accent', dash: true, stroke: 3, fill: bedFill ? 'glow' : 'tint', fillOpacity: bedFill ? 0.95 : 1, at: 0.4 + i * 0.2, dur: 0.4 });
        if (bedFill) {
          d.text(v.p((x ?? 0) + 2, (y ?? 0) + 2.5), '16', { at: 0.6 + i * 0.2, size: 16 });
        }
      });
    };
    return [
      step(
        'whole',
        cap(
          'A plot is 12 m long and 10 m wide. Its area is 12 × 10 = 120 square metres.',
          'भूखंड 12 मी. लंबा और 10 मी. चौड़ा है। उसका क्षेत्रफल 12 × 10 = 120 वर्ग मी. है।',
        ),
        d => {
          const v = view();
          d.rect(v.p(0, 0), v.p(12, 10), { fill: 'tint', fillOpacity: 0.5 });
          clearLabels(d, place(v, rectCorners(0, 0, 12, 10)), [q(12, 'm'), q(10, 'm'), null, null], 8, { at: 0.4, role: 'primary' });
          equation(d, { en: '12 × 10 = 120 sq m', hi: '12 × 10 = 120 वर्ग मी.' }, 1);
        },
        ['area', 'rectangle'],
      ),
      step(
        'beds',
        cap(
          'A square flower bed with 4 m sides has area 4 × 4 = 16. Four beds: 4 × 16 = 64 square metres.',
          '4 मी. भुजा की वर्गाकार क्यारी का क्षेत्रफल 4 × 4 = 16 है। चार क्यारियाँ: 4 × 16 = 64 वर्ग मी.।',
        ),
        d => {
          plot(d, view(), true, false);
          equation(d, { en: '4 × (4 × 4) = 64 sq m', hi: '4 × (4 × 4) = 64 वर्ग मी.' }, 1.4);
        },
        ['area', 'square'],
      ),
      step(
        'rest',
        cap(
          'The plot without the beds: 120 − 64 = 56 square metres.',
          'क्यारियों को छोड़कर शेष भूखंड: 120 − 64 = 56 वर्ग मी.।',
        ),
        d => {
          const v = view();
          plot(d, v, false, true);
          d.text(v.p(6, 5.3), '56', { at: 1, size: 20 });
          equation(d, { en: '120 − 64 = 56 sq m', hi: '120 − 64 = 56 वर्ग मी.' }, 1.2);
        },
        ['area'],
        pick(cap('What area of the plot is left without beds?', 'क्यारियों के बिना भूखंड का कितना क्षेत्रफल बचता है?'), [q(12 * 10 - 4 * 4 * 4, 'sqm'), q(12 * 10 - 4 * 4, 'sqm'), q(4 * 4 * 4, 'sqm')], q(12 * 10 - 4 * 4 * 4, 'sqm'), cap('There are four beds of 16, so take 64 away from 120.', '16-16 की चार क्यारियाँ हैं, इसलिए 120 में से 64 घटाइए।')),
      ),
    ];
  })(),
};

/** An L-shaped plot, 8 wide and 7 tall. */
const L_PLOT: Array<[number, number]> = [[0, 0], [8, 0], [8, 3], [3, 3], [3, 7], [0, 7]];
export const L_AREA = Math.abs(polygonArea(L_PLOT));

/** The garden whose width is found from its area (textbook example). */
export const GARDEN = { l: 25, area: 300 };

/** The factor pair of `area` whose rectangle has the shortest perimeter, written "l × w". */
export function closest(area: number): string {
  const [l, w] = factorPairs(area).reduce((b, p) => (p[0] + p[1] < b[0] + b[1] ? p : b));
  return `${l} × ${w}`;
}

const compound: Lesson = {
  id: 'area-split',
  section: 'area',
  title: cap('Splitting a shape into rectangles', 'आकृति को आयतों में बाँटना'),
  steps: [
    step(
      'shape',
      cap(
        'To find the area of an L-shaped plot, split it into rectangles you can measure.',
        'L आकार के भूखंड का क्षेत्रफल ज्ञात करने के लिए उसे नापे जा सकने वाले आयतों में बाँटिए।',
      ),
      d => {
        const v = new View(8, 7, FIT);
        d.poly(place(v, L_PLOT), { fill: 'tint', fillOpacity: 0.6 });
      },
      ['area', 'rectangle'],
    ),
    step(
      'split-across',
      cap(
        'Cut across: the top rectangle is 8 × 3 = 24 and the bottom one is 3 × 4 = 12. Together 36 square units.',
        'आड़ा काटिए: ऊपर का आयत 8 × 3 = 24 और नीचे का 3 × 4 = 12 है। कुल 36 वर्ग इकाई।',
      ),
      d => {
        const v = new View(8, 7, FIT);
        d.rect(v.p(0, 0), v.p(8, 3), { fill: 'primary', fillOpacity: 0.35 });
        d.rect(v.p(0, 3), v.p(3, 7), { fill: 'glow', fillOpacity: 0.7, at: 0.5 });
        d.poly(place(v, L_PLOT), { stroke: 3, at: 0 });
        d.line(v.p(0, 3), v.p(3, 3), { dash: true, role: 'accent', stroke: 3, at: 0.3 });
        d.text(v.p(4, 1.7), '8 × 3 = 24', { at: 0.6, size: 18 });
        d.text(v.p(1.5, 5.1), '3 × 4', { at: 1, size: 15 });
        d.text(v.p(1.5, 5.9), '= 12', { at: 1, size: 15 });
        equation(d, both('24 + 12 = 36'), 1.4);
      },
      ['area', 'rectangle'],
    ),
    step(
      'split-down',
      cap(
        'Cut down instead: the left rectangle is 3 × 7 = 21 and the right one is 5 × 3 = 15. Still 36 square units.',
        'खड़ा काटिए: बायाँ आयत 3 × 7 = 21 और दायाँ 5 × 3 = 15 है। फिर भी 36 वर्ग इकाई।',
      ),
      d => {
        const v = new View(8, 7, FIT);
        d.rect(v.p(0, 0), v.p(3, 7), { fill: 'glow', fillOpacity: 0.7 });
        d.rect(v.p(3, 0), v.p(8, 3), { fill: 'primary', fillOpacity: 0.35, at: 0.5 });
        d.poly(place(v, L_PLOT), { stroke: 3, at: 0 });
        d.line(v.p(3, 0), v.p(3, 3), { dash: true, role: 'accent', stroke: 3, at: 0.3 });
        d.text(v.p(1.5, 3.2), '3 × 7', { at: 0.6, size: 16 });
        d.text(v.p(1.5, 3.95), '= 21', { at: 0.6, size: 16 });
        d.text(v.p(5.5, 1.3), '5 × 3 = 15', { at: 1, size: 16 });
        equation(d, both('21 + 15 = 36'), 1.4);
      },
      ['area', 'rectangle'],
      pick(cap('What is the area of the L-shaped plot?', 'L आकार के भूखंड का क्षेत्रफल कितना है?'), [q(L_AREA, 'squnit'), q(8 * 7, 'squnit'), q(2 * (8 + 7), 'squnit')], q(L_AREA, 'squnit'), cap('Either cut gives two rectangles that add up to 36.', 'किसी भी तरह काटने पर दो आयत मिलकर 36 देते हैं।')),
    ),
  ],
};

const findSide: Lesson = {
  id: 'area-find-side',
  section: 'area',
  title: cap('Finding a missing side from the area', 'क्षेत्रफल से लुप्त भुजा'),
  steps: (() => {
    const garden = (d: Draw, width: Bi, area: Bi, w = 25, h = 12) => {
      const v = new View(w, h, { x: 60, y: 40, w: 190, h: 134 });
      const pts = place(v, rectCorners(0, 0, w, h));
      d.rect(v.p(0, 0), v.p(w, h), { fill: 'tint', fillOpacity: 0.6 });
      d.text(v.p(w / 2, h / 2 + 0.3), area, { size: 18, at: 0.3 });
      return { v, pts, width };
    };
    return [
      step(
        'unknown',
        cap(
          'A rectangular garden is 25 m long and has area 300 square metres. How wide is it?',
          'आयताकार बाग 25 मी. लंबा है और उसका क्षेत्रफल 300 वर्ग मी. है। उसकी चौड़ाई कितनी है?',
        ),
        d => {
          const { pts } = garden(d, both('?'), q(300, 'sqm'));
          clearLabels(d, pts, [q(25, 'm'), null, null, null], 8, { at: 0.4, role: 'primary' });
          clearLabels(d, pts, [null, both('?'), null, null], 8, { at: 0.6, role: 'accent', size: 22 });
        },
        ['area', 'length', 'width'],
      ),
      step(
        'divide',
        cap(
          'Area = length × width, so width = area ÷ length = 300 ÷ 25 = 12 m.',
          'क्षेत्रफल = लंबाई × चौड़ाई, इसलिए चौड़ाई = क्षेत्रफल ÷ लंबाई = 300 ÷ 25 = 12 मी.।',
        ),
        d => {
          const { pts } = garden(d, q(12, 'm'), q(300, 'sqm'));
          clearLabels(d, pts, [q(25, 'm'), null, null, null], 8, { at: 0.4, role: 'primary' });
          clearLabels(d, pts, [null, q(12, 'm'), null, null], 8, { at: 0.6, role: 'accent', size: 17 });
          equation(d, { en: '300 ÷ 25 = 12 m', hi: '300 ÷ 25 = 12 मी.' }, 1);
        },
        ['area', 'width'],
        pick(cap('Area 300 sq m, length 25 m. How wide is the garden?', 'क्षेत्रफल 300 वर्ग मी., लंबाई 25 मी.। बाग कितना चौड़ा है?'), [q(GARDEN.area / GARDEN.l, 'm'), q(GARDEN.area - GARDEN.l, 'm'), q(GARDEN.area * GARDEN.l, 'm')], q(GARDEN.area / GARDEN.l, 'm'), cap('Width = area ÷ length = 300 ÷ 25.', 'चौड़ाई = क्षेत्रफल ÷ लंबाई = 300 ÷ 25।')),
      ),
      step(
        'second',
        cap(
          'The same idea finds any missing side: area 42 square cm and one side 6 cm gives 42 ÷ 6 = 7 cm.',
          'यही विधि किसी भी लुप्त भुजा के लिए है: क्षेत्रफल 42 वर्ग सेमी और एक भुजा 6 सेमी से 42 ÷ 6 = 7 सेमी।',
        ),
        d => {
          const v = new View(7, 6, { x: 80, y: 40, w: 160, h: 136 });
          const pts = place(v, rectCorners(0, 0, 7, 6));
          d.rect(v.p(0, 0), v.p(7, 6), { fill: 'tint', fillOpacity: 0.6 });
          d.text(v.p(3.5, 3.3), q(42, 'sqcm'), { size: 18, at: 0.3 });
          clearLabels(d, pts, [null, q(6, 'cm'), null, null], 8, { size: 16, role: 'primary', at: 0.4 });
          clearLabels(d, pts, [q(7, 'cm'), null, null, null], 8, { size: 17, role: 'accent', at: 0.8 });
          equation(d, { en: '42 ÷ 6 = 7 cm', hi: '42 ÷ 6 = 7 सेमी' }, 1);
        },
        ['area', 'rectangle'],
      ),
    ];
  })(),
};

const howManyFit: Lesson = {
  id: 'area-how-many-fit',
  section: 'area',
  title: cap('How many fit?', 'कितने समाएँगे?'),
  steps: [
    step(
      'garden',
      cap(
        'A coconut garden is 100 m long and 50 m wide. Its area is 100 × 50 = 5000 square metres.',
        'नारियल वाटिका 100 मी. लंबी और 50 मी. चौड़ी है। उसका क्षेत्रफल 100 × 50 = 5000 वर्ग मी. है।',
      ),
      d => {
        const v = new View(100, 50, LABELLED);
        d.rect(v.p(0, 0), v.p(100, 50), { fill: 'tint', fillOpacity: 0.6 });
        d.text(v.p(50, 27), q(5000, 'sqm'), { size: 20, at: 0.4 });
        clearLabels(d, place(v, rectCorners(0, 0, 100, 50)), [q(100, 'm'), q(50, 'm'), null, null], 8, { size: 16, role: 'primary', at: 0.3 });
        equation(d, { en: '100 × 50 = 5000 sq m', hi: '100 × 50 = 5000 वर्ग मी.' }, 0.8);
      },
      ['area', 'rectangle'],
    ),
    step(
      'trees',
      cap(
        'Each tree needs 25 square metres, a 5 m by 5 m plot. 5000 ÷ 25 = 200 trees fit.',
        'हर पेड़ को 25 वर्ग मी. चाहिए, यानी 5 मी. × 5 मी. की जगह। 5000 ÷ 25 = 200 पेड़ लगेंगे।',
      ),
      d => {
        const v = new View(20, 10, FIT);
        d.grid(v, 0, 0, 20, 10, { at: 0, dur: 0.3 });
        let n = 0;
        for (let r = 0; r < 10; r++) {
          for (let c = 0; c < 20; c++) {
            d.circle(v.p(c + 0.5, r + 0.5), 3, { fill: 'primary', fillOpacity: 1, role: 'primary', at: 0.4 + (n++ / 200) * 2, dur: 0.1 });
          }
        }
        equation(d, { en: '5000 ÷ 25 = 200 trees', hi: '5000 ÷ 25 = 200 पेड़' }, 2.6);
      },
      ['area', 'tree'],
      pick(cap('How many trees fit in the garden?', 'वाटिका में कितने पेड़ लगेंगे?'), [num((100 * 50) / 25), num((100 * 50) / 5), num(100 / 5)], num((100 * 50) / 25), cap('Each tree needs 25 sq m, so divide 5000 by 25.', 'हर पेड़ को 25 वर्ग मी. चाहिए, इसलिए 5000 को 25 से भाग दीजिए।')),
    ),
  ],
};

const cost: Lesson = {
  id: 'area-cost',
  section: 'area',
  title: cap('Cost per 100 square metres', 'प्रति 100 वर्ग मी. की दर से लागत'),
  steps: (() => {
    const field = (d: Draw, blocks: boolean) => {
      const v = new View(50, 20, { x: 36, y: 40, w: 210, h: 134 });
      d.rect(v.p(0, 0), v.p(50, 20), { fill: 'tint', fillOpacity: 0.5 });
      if (blocks) {
        d.grid(v, 0, 0, 50, 20, { at: 0.2, dur: 0.3, role: 'grid' });
        d.rect(v.p(0, 0), v.p(1, 1), { fill: 'glow', fillOpacity: 1, role: 'accent', stroke: 2, at: 0.8, dur: 0.3 });
        // A key above the field: a block drawn large, then what it stands for (never written over the grid).
        const top = v.p(0, 0)[1];
        d.rect([36, top - 30], [50, top - 16], { fill: 'glow', fillOpacity: 1, role: 'accent', stroke: 2, at: 0.9, dur: 0.2 });
        d.line([43, top - 16], v.p(0.5, 0.5), { role: 'accent', stroke: 1.5, at: 0.9, dur: 0.2 });
        d.text([58, top - 18], { en: '1 block = 10 m × 10 m = 100 sq m', hi: '1 खंड = 10 मी. × 10 मी. = 100 वर्ग मी.' }, { at: 1, size: 15, anchor: 'start' });
      }
      return v;
    };
    return [
      step(
        'area',
        cap(
          'A field is 500 m long and 200 m wide: 500 × 200 = 1,00,000 square metres.',
          'खेत 500 मी. लंबा और 200 मी. चौड़ा है: 500 × 200 = 1,00,000 वर्ग मी.।',
        ),
        d => {
          const v = field(d, false);
          clearLabels(d, place(v, rectCorners(0, 0, 50, 20)), [q(500, 'm'), q(200, 'm'), null, null], 8, { size: 16, role: 'primary', at: 0.3 });
          equation(d, { en: '500 × 200 = 1,00,000 sq m', hi: '500 × 200 = 1,00,000 वर्ग मी.' }, 0.8);
        },
        ['area', 'rectangle'],
      ),
      step(
        'blocks',
        cap(
          'Cut it into blocks of 100 square metres (10 m by 10 m): 1,00,000 ÷ 100 = 1000 blocks.',
          'इसे 100 वर्ग मी. (10 मी. × 10 मी.) के खंडों में बाँटिए: 1,00,000 ÷ 100 = 1000 खंड।',
        ),
        d => {
          field(d, true);
          equation(d, { en: '1,00,000 ÷ 100 = 1000 blocks', hi: '1,00,000 ÷ 100 = 1000 खंड' }, 1.4, { size: 16 });
        },
        ['area'],
      ),
      step(
        'cost',
        cap(
          'Tiles cost ₹8 for each block, so the cost is 1000 × ₹8 = ₹8,000.',
          'टाइल का व्यय प्रति खंड ₹8 है, इसलिए कुल लागत 1000 × ₹8 = ₹8,000।',
        ),
        d => {
          field(d, true);
          equation(d, { en: `1000 × ${rupees(8)} = ${rupees(8000)}`, hi: `1000 × ${rupees(8)} = ${rupees(8000)}` }, 1.2);
        },
        ['area', 'rupee'],
        pick(cap('What do the tiles cost?', 'टाइलों की कुल लागत कितनी है?'), [rupees(((500 * 200) / 100) * 8), rupees(500 * 200 * 8), rupees((500 * 200) / 100 + 8)], rupees(((500 * 200) / 100) * 8), cap('1000 blocks at ₹8 each: 1000 × 8.', '1000 खंड, हर खंड ₹8: 1000 × 8।')),
      ),
    ];
  })(),
};

interface Room {
  name: Bi;
  x: number;
  y: number;
  w: number;
  h: number;
  /** What the textbook gives; the rest is worked out. */
  given: string;
}

/** Sharan's house: a 42 ft wide plot. Every unknown measure follows from the given ones. */
export const HOUSE: Room[] = [
  { name: { en: 'Master', hi: 'मास्टर' }, x: 0, y: 0, w: 12, h: 15, given: '12×15' },
  { name: { en: 'Small bed', hi: 'छोटा' }, x: 0, y: 15, w: 12, h: 10, given: '12×10' },
  { name: { en: 'Toilet', hi: 'प्रसाधन' }, x: 12, y: 0, w: 5, h: 10, given: '?' },
  { name: { en: 'Kitchen', hi: 'रसोई' }, x: 17, y: 0, w: 18, h: 10, given: '18×10' },
  { name: { en: 'Store', hi: 'स्टोर' }, x: 35, y: 0, w: 7, h: 10, given: '70' },
  { name: { en: 'Hall', hi: 'हॉल' }, x: 12, y: 10, w: 23, h: 15, given: '23×?' },
  { name: { en: 'Entry', hi: 'प्रवेश' }, x: 35, y: 10, w: 7, h: 15, given: '?' },
];
export const HOUSE_WIDTH = 42;
export const HOUSE_HEIGHT = 25;
export const HOUSE_AREA = HOUSE.reduce((s, r) => s + r.w * r.h, 0);

const floorPlan: Lesson = {
  id: 'area-floor-plan',
  section: 'area',
  title: cap('Area of a house plan', 'घर के नक्शे का क्षेत्रफल'),
  steps: (() => {
    const v = () => new View(HOUSE_WIDTH, HOUSE_HEIGHT, { x: 16, y: 16, w: 288, h: 176 });
    // A label may have two lines ("70" over "sq ft") so it fits a narrow room at a readable size.
    const draw = (d: Draw, labels: (r: Room) => string | Bi | null, at = 0, size = 15) => {
      const view = v();
      HOUSE.forEach((r, i) => {
        d.rect(view.p(r.x, r.y), view.p(r.x + r.w, r.y + r.h), { fill: 'tint', fillOpacity: i % 2 ? 0.3 : 0.6, stroke: 2, at, dur: 0.3 });
        const label = labels(r);
        const text = label === null ? { en: '', hi: '' } : typeof label === 'string' ? both(label) : label;
        const en = text.en.split('\n');
        const hi = text.hi.split('\n');
        const rows = Math.max(en.length, hi.length);
        const lines: Bi[] = label === null ? [] : Array.from({ length: rows }, (_, k) => ({ en: en[k] ?? ' ', hi: hi[k] ?? ' ' }));
        const [cx, cy] = view.p(r.x + r.w / 2, r.y + r.h / 2);
        lines.forEach((line, k) => {
          d.text([cx, cy + size * 0.35 + (k - (lines.length - 1) / 2) * (size + 2)], line, { at: at + 0.2, size, dur: 0.2 });
        });
      });
    };
    const givenLabel = (r: Room): string | Bi => (r.given === '70' ? { en: '70\nsq\nft', hi: '70\nवर्ग\nफीट' } : r.given);
    const known: Array<{ line: Bi; room: number }> = [
      { room: 4, line: { en: 'Store: 70 ÷ 10 = 7 ft wide', hi: 'स्टोर: 70 ÷ 10 = 7 फीट चौड़ा' } },
      { room: 2, line: { en: 'Toilet: 42 − 12 − 18 − 7 = 5 ft wide', hi: 'प्रसाधन: 42 − 12 − 18 − 7 = 5 फीट चौड़ा' } },
      { room: 5, line: { en: 'Hall: 25 − 10 = 15 ft tall', hi: 'हॉल: 25 − 10 = 15 फीट ऊँचा' } },
      { room: 6, line: { en: 'Entry: 42 − 12 − 23 = 7 ft wide', hi: 'प्रवेश: 42 − 12 − 23 = 7 फीट चौड़ा' } },
    ];
    return [
      step(
        'given',
        cap(
          'The plot of this house plan is 42 ft wide. Some rooms show their size; others are missing a measure.',
          'इस नक्शे का भूखंड 42 फीट चौड़ा है। कुछ कमरों की माप दी है; कुछ की माप लुप्त है।',
        ),
        d => {
          draw(d, givenLabel);
          d.line([16, 204], [304, 204], { stroke: 2, at: 0.6 });
          d.line([16, 198], [16, 210], { stroke: 2, at: 0.6, dur: 0.1 });
          d.line([304, 198], [304, 210], { stroke: 2, at: 0.6, dur: 0.1 });
          d.text([160, 224], { en: 'plot width 42 ft', hi: 'भूखंड की चौड़ाई 42 फीट' }, { size: 15, at: 0.8 });
        },
        ['area', 'rectangle'],
      ),
      step(
        'missing',
        cap(
          'Work out each missing measure from its neighbours: divide an area by one side, or take the known parts from the whole.',
          'हर लुप्त माप पड़ोसी कमरों से निकालिए: क्षेत्रफल को एक भुजा से भाग दीजिए या पूरे में से ज्ञात भाग घटाइए।',
        ),
        d => {
          draw(d, givenLabel);
          known.forEach((k, i) => {
            const r = HOUSE[k.room] as Room;
            const view = v();
            d.rect(view.p(r.x, r.y), view.p(r.x + r.w, r.y + r.h), { fill: 'glow', fillOpacity: 0.9, role: 'accent', stroke: 3, at: 0.6 + i * 1.6, hideAt: 0.6 + (i + 1) * 1.6, dur: 0.3 });
            d.text([160, 214], k.line, { at: 0.7 + i * 1.6, hideAt: 0.6 + (i + 1) * 1.6, size: 15 });
          });
          d.text([160, 214], { en: 'Now every room has its measures', hi: 'अब हर कमरे की माप ज्ञात है' }, { at: 0.6 + known.length * 1.6, size: 15 });
        },
        ['area'],
      ),
      step(
        'total',
        cap(
          'Each room has length × width as its area. The rooms together fill the plot: 1050 square feet.',
          'हर कमरे का क्षेत्रफल लंबाई × चौड़ाई है। सारे कमरे मिलकर भूखंड भरते हैं: 1050 वर्ग फीट।',
        ),
        d => {
          draw(d, r => String(r.w * r.h), 0, 16);
          const sum = HOUSE.map(r => r.w * r.h);
          d.text([160, 206], sum.join(' + '), { at: 1, size: 14 });
          d.text([160, 224], { en: `= ${HOUSE_WIDTH} × ${HOUSE_HEIGHT} = ${group(sum.reduce((a, b) => a + b, 0))} sq ft`, hi: `= ${HOUSE_WIDTH} × ${HOUSE_HEIGHT} = ${group(sum.reduce((a, b) => a + b, 0))} वर्ग फीट` }, { at: 1.6, size: 15 });
        },
        ['area'],
        pick(cap('What is the area of the whole house plan?', 'पूरे नक्शे का क्षेत्रफल कितना है?'), [q(HOUSE_AREA, 'sqft'), q(2 * (HOUSE_WIDTH + HOUSE_HEIGHT), 'sqft'), q(HOUSE_WIDTH + HOUSE_HEIGHT, 'sqft')], q(HOUSE_AREA, 'sqft'), cap('The rooms fill the plot, so the total is 42 × 25.', 'कमरे पूरे भूखंड को भरते हैं, इसलिए कुल 42 × 25 है।')),
      ),
    ];
  })(),
};

interface Piece {
  name: string;
  pts: Array<[number, number]>;
  role: 'tint' | 'glow' | 'primary' | 'accent';
  /** Area in units of the small triangle C. */
  units: number;
}

/** The seven tangram pieces in a 4 x 4 square (the small triangle C has area 1). */
export const TANGRAM: Piece[] = [
  { name: 'A', pts: [[0, 0], [2, 2], [0, 4]], role: 'tint', units: 4 },
  { name: 'B', pts: [[0, 0], [4, 0], [2, 2]], role: 'glow', units: 4 },
  { name: 'C', pts: [[2, 2], [3, 3], [1, 3]], role: 'primary', units: 1 },
  { name: 'D', pts: [[3, 1], [4, 2], [3, 3], [2, 2]], role: 'accent', units: 2 },
  { name: 'E', pts: [[4, 0], [4, 2], [3, 1]], role: 'primary', units: 1 },
  { name: 'F', pts: [[4, 2], [4, 4], [2, 4]], role: 'tint', units: 2 },
  { name: 'G', pts: [[0, 4], [1, 3], [3, 3], [2, 4]], role: 'glow', units: 2 },
];
export const TANGRAM_UNITS = TANGRAM.reduce((s, p) => s + p.units, 0);

const tangram: Lesson = {
  id: 'area-tangram',
  section: 'area',
  title: cap('Comparing areas with a tangram', 'टैनग्राम से क्षेत्रफलों की तुलना'),
  steps: (() => {
    const view = () => new View(4, 4, { x: 76, y: 18, w: 168, h: 168 });
    const pieceByName = (n: string) => TANGRAM.find(p => p.name === n) as Piece;
    /** E is a thin sliver on the right edge: a label longer than its letter goes just outside the square, beside it. */
    const drawAll = (d: Draw, label: (p: Piece) => string, fade = 0.6) => {
      const vw = view();
      const right = vw.p(4, 0)[0];
      TANGRAM.forEach((p, i) => {
        const pts = place(vw, p.pts);
        d.poly(pts, { fill: p.role, fillOpacity: fade, stroke: 2, at: i * 0.35, dur: 0.4 });
        const c = centroid(pts);
        const text = label(p);
        const size = text.length > 2 ? 15 : 17;
        if (p.name !== 'E' || text.length <= 2) {
          d.text([c[0], c[1] + size * 0.35], text, { at: i * 0.35 + 0.2, size });
        } else {
          d.text([right + 8, c[1] + size * 0.35], text, { at: i * 0.35 + 0.2, size, anchor: 'start' });
        }
      });
    };
    // C and E each cover one half of the square D.
    const dPts = pieceByName('D').pts;
    const halves = [
      [dPts[0], dPts[2], dPts[3]],
      [dPts[0], dPts[2], dPts[1]],
    ] as Array<Array<[number, number]>>;
    return [
      step(
        'pieces',
        cap(
          'A square cut into seven tangram pieces A to G.',
          'एक वर्ग को सात टैनग्राम टुकड़ों A से G में काटा गया है।',
        ),
        d => drawAll(d, p => p.name),
        ['area', 'square', 'triangle'],
      ),
      step(
        'units',
        cap(
          'Call the small triangle C one unit of area. Then A and B are 4 each; D, F and G are 2 each; E is 1.',
          'छोटे त्रिभुज C को क्षेत्रफल की एक इकाई मानिए। तब A और B का 4-4; D, F और G का 2-2; E का 1 है।',
        ),
        d => drawAll(d, p => `${p.name} = ${p.units}`),
        ['area', 'triangle'],
      ),
      step(
        'cover',
        cap(
          'C and E together exactly cover D. So D has twice the area of C.',
          'C और E मिलकर D को पूरा ढक लेते हैं। इसलिए D का क्षेत्रफल C से दोगुना है।',
        ),
        d => {
          const vw = view();
          TANGRAM.forEach(p => {
            d.poly(place(vw, p.pts), { fill: p.name === 'D' ? 'accent' : 'tint', fillOpacity: p.name === 'D' ? 0.55 : 0.25, stroke: 2, dur: 0.3 });
          });
          ['C', 'E'].forEach((name, i) => {
            const from = place(vw, pieceByName(name).pts);
            const to = place(vw, halves[i] as Array<[number, number]>);
            const move = rigidFit(from, to, 0.8 + i * 1.5, 1.2);
            if (!move) {
              throw new Error(`tangram piece ${name} does not fit half of D`);
            }
            d.poly(from, { fill: 'glow', fillOpacity: 0.95, role: 'ink', stroke: 3, at: 0.6 + i * 1.5, dur: 0.2, move });
            // The piece's letter shows where it starts, then where it lands, so the cover is not shown by colour alone.
            const c = centroid(from);
            const end = centroid(to);
            d.text([c[0], c[1] + 6], name, { at: 0.6 + i * 1.5, hideAt: move.at, size: 16 });
            d.text([end[0], end[1] + 6], name, { at: move.at + move.dur, size: 16 });
          });
          equation(d, { en: 'D = C + E = 2 × C', hi: 'D = C + E = 2 × C' }, 3.2);
        },
        ['area', 'triangle', 'square'],
      ),
      step(
        'whole',
        cap(
          'All the pieces: 4 + 4 + 2 + 2 + 2 + 1 + 1 = 16, so the square is 16 times C. Rearranging the pieces keeps the area but can change the perimeter.',
          'सब टुकड़े: 4 + 4 + 2 + 2 + 2 + 1 + 1 = 16, यानी वर्ग C का 16 गुना है। टुकड़े बदलने पर क्षेत्रफल वही रहता है, पर परिमाप बदल सकता है।',
        ),
        d => {
          drawAll(d, p => String(p.units), 0.5);
          equation(d, { en: 'area of the square = 16 × C', hi: 'वर्ग का क्षेत्रफल = 16 × C' }, 2.8);
        },
        ['area', 'square'],
        pick(cap('The whole square is how many times C?', 'पूरा वर्ग C का कितना गुना है?'), [num(TANGRAM_UNITS), num(TANGRAM.length), num(TANGRAM_UNITS / 2)], num(TANGRAM_UNITS), cap('Add the pieces in units of C: 4 + 4 + 2 + 2 + 2 + 1 + 1.', 'टुकड़ों को C की इकाई में जोड़िए: 4 + 4 + 2 + 2 + 2 + 1 + 1।')),
      ),
    ];
  })(),
};

/** A convex shape traced on squared paper: the textbook's "estimate by counting squares". */
export const TRACED: Array<[number, number]> = [[0, 2], [2, 0], [5.5, 0.6], [7, 2], [8, 4], [6, 6], [2, 6], [0.4, 4.2]];
export const TRACED_COLS = 8;
export const TRACED_ROWS = 6;

export type CellKind = 'full' | 'more' | 'half' | 'less';

/** How much of each unit square the traced shape covers, and which counting rule applies. */
export function classifyCells(shape: ReadonlyArray<readonly [number, number]>, cols: number, rows: number): Array<{ cell: Cell; kind: CellKind }> {
  const poly = shape.map(p => [p[0], p[1]] as Pt);
  const out: Array<{ cell: Cell; kind: CellKind }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = cellCoverage([c, r], poly);
      if (a < 1e-9) {
        continue;
      }
      const kind: CellKind = a > 1 - 1e-6 ? 'full' : Math.abs(a - 0.5) < 1e-6 ? 'half' : a > 0.5 ? 'more' : 'less';
      out.push({ cell: [c, r], kind });
    }
  }
  return out;
}

/** The part of unit square `cell` inside the convex polygon `shape` (clipped edge by edge). */
function clipCell(cell: Cell, shape: readonly Pt[]): Pt[] {
  const [c, r] = cell;
  let out: Pt[] = [[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]];
  const n = shape.length;
  const turn = shape.reduce((s, p, i) => {
    const nx = shape[(i + 1) % n] ?? p;
    return s + (p[0] * nx[1] - nx[0] * p[1]);
  }, 0);
  for (let i = 0; i < n && out.length > 0; i++) {
    const a = shape[i] as Pt;
    const b = shape[(i + 1) % n] as Pt;
    const side = (p: Pt) => Math.sign(turn) * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const next: Pt[] = [];
    out.forEach((p, k) => {
      const nx = out[(k + 1) % out.length] as Pt;
      const sp = side(p);
      const sn = side(nx);
      if (sp >= 0) {
        next.push(p);
      }
      if ((sp >= 0) !== (sn >= 0)) {
        const t = sp / (sp - sn);
        next.push([p[0] + (nx[0] - p[0]) * t, p[1] + (nx[1] - p[1]) * t]);
      }
    });
    out = next;
  }
  return out;
}

/** The area-weighted centre of a polygon, and its area. */
function areaCentre(pts: readonly Pt[]): { c: Pt; a: number } {
  let a = 0;
  let x = 0;
  let y = 0;
  pts.forEach((p, i) => {
    const nx = pts[(i + 1) % pts.length] as Pt;
    const k = p[0] * nx[1] - nx[0] * p[1];
    a += k;
    x += (p[0] + nx[0]) * k;
    y += (p[1] + nx[1]) * k;
  });
  return Math.abs(a) < 1e-12 ? { c: pts[0] ?? [0, 0], a: 0 } : { c: [x / (3 * a), y / (3 * a)], a: Math.abs(a) / 2 };
}

/**
 * Where to write a cell's mark so it stays off the traced outline: towards the covered part (1, ½), or the
 * uncovered part for a square that is ignored (×). The spot is pushed a little past that part's centre (away
 * from the outline) but kept well inside the square.
 */
function markSpot(cell: Cell, shape: readonly Pt[], ignored: boolean): Pt {
  const [c, r] = cell;
  const inside = areaCentre(clipCell(cell, shape));
  const rest = 1 - inside.a;
  const target: Pt = ignored ? [(c + 0.5 - inside.c[0] * inside.a) / rest, (r + 0.5 - inside.c[1] * inside.a) / rest] : inside.c;
  const clamp = (v: number, lo: number) => Math.min(Math.max(v, lo + 0.22), lo + 0.78);
  return [clamp(c + 0.5 + (target[0] - c - 0.5) * 1.6, c), clamp(r + 0.5 + (target[1] - r - 0.5) * 1.6, r)];
}

const estimate: Lesson = {
  id: 'area-estimate',
  section: 'area',
  title: cap('Estimating area by counting squares', 'वर्ग गिनकर क्षेत्रफल का आकलन'),
  steps: (() => {
    const cells = classifyCells(TRACED, TRACED_COLS, TRACED_ROWS);
    const of = (k: CellKind) => cells.filter(c => c.kind === k).map(c => c.cell);
    const view = () => new View(TRACED_COLS, TRACED_ROWS, { x: 44, y: 16, w: 232, h: 174 });
    const base = (d: Draw) => {
      const v = view();
      d.grid(v, 0, 0, TRACED_COLS, TRACED_ROWS, { at: 0, dur: 0.2 });
      return v;
    };
    // The traced outline is drawn last so the shaded squares never hide it.
    const trace = (d: Draw, v: View) => d.poly(place(v, TRACED), { role: 'accent', stroke: 4, at: 0.2, dur: 1 });
    const mark = (d: Draw, v: View, list: readonly Cell[], text: string, fill: 'tint' | 'glow' | 'primary', at: number) => {
      d.cells(v, list, { at, every: 0.04, fill, fillOpacity: 0.65, role: 'ink', stroke: 1, dur: 0.2 });
      if (text) {
        list.forEach((cell, i) => {
          const [x, y] = markSpot(cell, TRACED, text === '×');
          d.text(v.p(x, y + 0.18), text, { at: at + i * 0.04, size: 14, dur: 0.2 });
        });
      }
    };
    const full = of('full').length;
    const more = of('more').length;
    const half = of('half').length;
    const less = of('less').length;
    const total = full + more + half / 2;
    return [
      step(
        'trace',
        cap(
          'Trace the shape on squared paper. One small square is one square unit.',
          'आकृति को वर्गांकित कागज पर बनाइए। एक छोटा वर्ग एक वर्ग इकाई है।',
        ),
        d => {
          trace(d, base(d));
        },
        ['area', 'square'],
      ),
      step(
        'full',
        cap(
          `Count the squares that are completely inside: ${full}.`,
          `पूरी तरह भीतर आए वर्ग गिनिए: ${full}।`,
        ),
        d => {
          const v = base(d);
          mark(d, v, of('full'), '', 'tint', 1.2);
          trace(d, v);
          equation(d, { en: `${full} full squares`, hi: `${full} पूरे वर्ग` }, 3);
        },
        ['area'],
      ),
      step(
        'rules',
        cap(
          'More than half a square counts as 1. Exactly half counts as ½. Less than half is ignored.',
          'आधे से अधिक वर्ग को 1 गिनिए। ठीक आधे को ½ गिनिए। आधे से कम को छोड़ दीजिए।',
        ),
        d => {
          const v = base(d);
          mark(d, v, of('full'), '', 'tint', 0);
          mark(d, v, of('more'), '1', 'glow', 1.2);
          mark(d, v, of('half'), '½', 'primary', 2.4);
          mark(d, v, of('less'), '×', 'tint', 3.4);
          trace(d, v);
          equation(d, { en: `${more} count 1 · ${half} count ½ · ${less} ignored`, hi: `${more} का मान 1 · ${half} का ½ · ${less} छोड़े` }, 4.2, { size: 15 });
        },
        ['area'],
      ),
      step(
        'total',
        cap(
          `Add them up: ${full} + ${more} + ${half} × ½ = ${total} square units. The area is about ${total} square units.`,
          `जोड़िए: ${full} + ${more} + ${half} × ½ = ${total} वर्ग इकाई। क्षेत्रफल लगभग ${total} वर्ग इकाई है।`,
        ),
        d => {
          const v = base(d);
          mark(d, v, of('full'), '', 'tint', 0);
          mark(d, v, of('more'), '1', 'glow', 0);
          mark(d, v, of('half'), '½', 'primary', 0);
          mark(d, v, of('less'), '×', 'tint', 0);
          trace(d, v);
          equation(d, { en: `${full} + ${more} + ${half} × ½ = ${total} sq units`, hi: `${full} + ${more} + ${half} × ½ = ${total} वर्ग इकाई` }, 1, { size: 16 });
        },
        ['area'],
        pick(cap('About how big is the area?', 'क्षेत्रफल लगभग कितना है?'), [q(total, 'squnit'), q(full, 'squnit'), q(full + more + half, 'squnit')], q(total, 'squnit'), cap('Full squares, plus 1 for each more-than-half, plus ½ for each half.', 'पूरे वर्ग, हर आधे से अधिक का 1, और हर आधे का ½।')),
      ),
    ];
  })(),
};

const whySquares: Lesson = {
  id: 'area-why-squares',
  section: 'area',
  title: cap('Why do we measure area with squares?', 'क्षेत्रफल वर्गों से क्यों मापते हैं?'),
  steps: [
    step(
      'circles',
      cap(
        'Circles cannot fill a space: gaps are left between them (marked). Counting circles gives only a rough area.',
        'वृत्त किसी स्थान को पूरा नहीं भर सकते: उनके बीच खाली जगह रह जाती है (चिह्नित)। वृत्त गिनने से केवल मोटा क्षेत्रफल मिलता है।',
      ),
      d => {
        const v = new View(7, 5, FIT);
        d.rect(v.p(0, 0), v.p(7, 5), { stroke: 2, fill: 'tint', fillOpacity: 0.4 });
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 7; c++) {
            d.circle(v.p(c + 0.5, r + 0.5), v.len(0.5), { stroke: 2, at: (r * 7 + c) * 0.04, dur: 0.2 });
          }
        }
        for (let r = 1; r < 5; r++) {
          for (let c = 1; c < 7; c++) {
            d.circle(v.p(c, r), 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.6 + (r * 6 + c) * 0.03, dur: 0.2 });
          }
        }
      },
      ['area', 'circle'],
    ),
    step(
      'squares',
      cap(
        'Squares fit edge to edge with no gaps and no overlaps, so counting squares measures area exactly.',
        'वर्ग भुजा से भुजा मिलाकर बिना खाली जगह और बिना ढके बैठते हैं, इसलिए वर्ग गिनने से क्षेत्रफल ठीक-ठीक मापा जाता है।',
      ),
      d => {
        const v = new View(7, 5, FIT);
        d.rect(v.p(0, 0), v.p(7, 5), { stroke: 2 });
        d.grid(v, 0, 0, 7, 5, { at: 0.2 });
        d.cells(v, block(7, 5), { at: 0.6, every: 0.04, fill: 'tint', fillOpacity: 0.7, role: 'ink', stroke: 1, dur: 0.2 });
        equation(d, { en: '35 squares, no gaps', hi: '35 वर्ग, कोई खाली जगह नहीं' }, 2.6);
      },
      ['area', 'square'],
    ),
  ],
};

const sameArea: Lesson = {
  id: 'area-same-perimeter-differs',
  section: 'area',
  title: cap('Same area, different perimeter', 'वही क्षेत्रफल, अलग परिमाप'),
  steps: (() => {
    const show = (area: number) => (d: Draw) => {
      const pairs = factorPairs(area);
      const maxL = pairs.reduce((m, [l]) => Math.max(m, l), 0);
      // Each rectangle has its own band: a line of text, then the rectangle, then a small gap (picture units).
      const left = 20;
      const textBand = 22;
      const gap = 4;
      const room = 198 - pairs.length * (textBand + gap);
      const s = Math.min((320 - 2 * left) / maxL, room / pairs.reduce((t, [, w]) => t + w, 0));
      const perimeters = pairs.map(([l, w]) => 2 * (l + w));
      const hi = Math.max(...perimeters);
      const lo = Math.min(...perimeters);
      let y = 12;
      pairs.forEach(([l, w], i) => {
        const p = perimeters[i] as number;
        // Longest perimeter: dashed outline and "longest"; shortest: thick outline and "shortest". Never colour alone.
        const tag = p === hi ? { en: '  (longest)', hi: '  (सबसे बड़ा)' } : p === lo ? { en: '  (shortest)', hi: '  (सबसे छोटा)' } : { en: '', hi: '' };
        d.text([left, y + 15], { en: `${l} × ${w} · perimeter ${p}${tag.en}`, hi: `${l} × ${w} · परिमाप ${p}${tag.hi}` }, { at: i * 0.7, size: 15, anchor: 'start' });
        const top = y + textBand;
        d.rect([left, top], [left + l * s, top + w * s], { role: p === hi ? 'accent' : p === lo ? 'primary' : 'ink', fill: p === hi ? 'accent' : p === lo ? 'primary' : 'tint', fillOpacity: 0.4, stroke: p === hi || p === lo ? 4 : 2, dash: p === hi, at: i * 0.7, dur: 0.5 });
        y = top + w * s + gap;
      });
    };
    return [
      step(
        'twenty-four',
        cap(
          'Rectangles with whole-number sides and area 24 square units have perimeters 50, 28, 22 and 20. The long thin one is biggest; the one closest to a square is smallest.',
          '24 वर्ग इकाई क्षेत्रफल वाले आयतों के परिमाप 50, 28, 22 और 20 हैं। लंबा-पतला सबसे बड़ा; वर्ग के सबसे निकट वाला सबसे छोटा।',
        ),
        show(24),
        ['area', 'perimeter', 'rectangle'],
        pick(cap('Which rectangle has the smallest perimeter?', 'किस आयत का परिमाप सबसे छोटा है?'), factorPairs(24).map(([l, w]) => `${l} × ${w}`), closest(24), cap('The one closest to a square has the shortest way round.', 'वर्ग के सबसे निकट वाले का चक्कर सबसे छोटा है।')),
      ),
      step(
        'thirty-two',
        cap(
          'With area 32 it is the same: 1 × 32 has perimeter 66 and 4 × 8 has only 24. The closer to a square, the smaller the perimeter.',
          'क्षेत्रफल 32 के लिए भी यही है: 1 × 32 का परिमाप 66 और 4 × 8 का केवल 24। वर्ग के जितना निकट, परिमाप उतना कम।',
        ),
        show(32),
        ['area', 'perimeter', 'rectangle'],
      ),
    ];
  })(),
};

export const AREA_LESSONS: Lesson[] = [meaning, rectangleSquare, carpet, beds, compound, findSide, howManyFit, cost, floorPlan, tangram, estimate, whySquares, sameArea];
