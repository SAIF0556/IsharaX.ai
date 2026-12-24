/**
 * Picture lessons for Class 3 Maths, chapter 5: Fun with Shapes (आकृतियों के साथ आनंद). Book: Maths Mela,
 * cemm105.pdf / chmm105.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with
 * `c3-maths-ch5-`. Test: __tests__/lineart/class3/maths/chapter5.test.ts.
 *
 * Hindi words are the Hindi book's: रंगोली, घुमावदार / सीधी रेखाएँ, आयत, वर्ग, त्रिभुज, वृत्त, भुजाएँ, कोने, फलक,
 * घनाभ, लिफाफा, बिस्कुट, वर्ग-कोना, वर्ग-कोने से कम / अधिक, कागज की पट्टियाँ, माचिस की तीलियाँ, केंद्र, किनारियाँ.
 * The matchstick child is Murugan in the English book and मोहित in the Hindi book; each language keeps its own.
 */
import type { Draw } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import { arrow, askAt, bi, cuboid, ellipse } from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

export type Shape2 = 'circle' | 'triangle' | 'square' | 'rectangle';
export const SHAPE2_NAMES: Record<Shape2, Bi> = {
  circle: bi('circle', 'वृत्त'),
  triangle: bi('triangle', 'त्रिभुज'),
  square: bi('square', 'वर्ग'),
  rectangle: bi('rectangle', 'आयत'),
};
export const SIDES: Record<Shape2, number> = { circle: 0, triangle: 3, square: 4, rectangle: 4 };

// ---------------------------------------------------------------------------------------------------
// Small drawings.

function dots(d: Draw, x0: number, y0: number, cols: number, rows: number, gap: number, at: number): void {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      d.circle([x0 + c * gap, y0 + r * gap], 1.8, { role: 'grid', fill: 'grid', fillOpacity: 1, stroke: 0.5, at, dur: 0.1 });
    }
  }
}

const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Small marks across the middle of a side: sides with the same number of marks are equal. */
function ticks(d: Draw, a: Pt, b: Pt, n: number, at: number): void {
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const nrm: Pt = [-u[1], u[0]];
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    const c: Pt = [m[0] + u[0] * off, m[1] + u[1] * off];
    d.line([c[0] - nrm[0] * 6, c[1] - nrm[1] * 6], [c[0] + nrm[0] * 6, c[1] + nrm[1] * 6], { role: 'accent', stroke: 2.5, at, dur: 0.1 });
  }
}

/** The corners of a polygon that are square corners (the two sides meet straight, like a book's corner). */
export function squareCorners(poly: readonly Pt[]): number[] {
  const out: number[] = [];
  poly.forEach((p, i) => {
    const a = poly[(i + poly.length - 1) % poly.length] ?? p;
    const b = poly[(i + 1) % poly.length] ?? p;
    const dot = (a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1]);
    if (Math.abs(dot) < 1e-6) out.push(i);
  });
  return out;
}

/** A small square drawn inside the corner `i` of a polygon: the sign of a square corner. */
function cornerMark(d: Draw, poly: readonly Pt[], i: number, at: number, s = 10): void {
  const p = poly[i] ?? [0, 0];
  const a = poly[(i + poly.length - 1) % poly.length] ?? p;
  const b = poly[(i + 1) % poly.length] ?? p;
  const unit = (q: Pt): Pt => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  };
  const ua = unit(a);
  const ub = unit(b);
  d.path(
    [
      [p[0] + ua[0] * s, p[1] + ua[1] * s],
      [p[0] + ua[0] * s + ub[0] * s, p[1] + ua[1] * s + ub[1] * s],
      [p[0] + ub[0] * s, p[1] + ub[1] * s],
    ],
    { role: 'accent', stroke: 2, at, dur: 0.15 },
  );
}

function label(d: Draw, p: Pt, text: Bi | string, at: number, o: { size?: number; role?: Role } = {}): void {
  d.text(p, text, { size: o.size ?? 13, role: o.role ?? 'primary', at, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Amma's rangoli (p. 44-45).

export const RANGOLI: ReadonlyArray<{ kind: Shape2; curved: boolean }> = [
  { kind: 'square', curved: false },
  { kind: 'circle', curved: true },
  { kind: 'triangle', curved: false },
  { kind: 'triangle', curved: false },
];
export const curvedCount = RANGOLI.filter(s => s.curved).length;
export const straightCount = RANGOLI.length - curvedCount;

function rangoli(d: Draw, at: number, hot?: 'curved' | 'straight'): void {
  dots(d, 64, 30, 9, 6, 24, at);
  const straight: Role = hot === 'straight' ? 'accent' : 'primary';
  const curved: Role = hot === 'curved' ? 'accent' : 'primary';
  const sw = (r: Role) => (r === 'accent' ? 4 : 2.5);
  d.poly(rectPts(112, 42, 96, 96), { role: straight, stroke: sw(straight), at: at + 0.2, dur: 0.6 });
  d.poly(ellipse([160, 90], 30, 30, 40), { role: curved, stroke: sw(curved), fill: 'glow', fillOpacity: 0.3, at: at + 0.8, dur: 0.6 });
  d.poly(
    [
      [112, 42],
      [112, 138],
      [64, 90],
    ],
    { role: straight, stroke: sw(straight), at: at + 1.4, dur: 0.5 },
  );
  d.poly(
    [
      [208, 42],
      [208, 138],
      [256, 90],
    ],
    { role: straight, stroke: sw(straight), at: at + 1.8, dur: 0.5 },
  );
}

const rangoliLesson: Lesson = {
  id: 'c3-maths-ch5-rangoli',
  section: 'rangoli',
  title: bi('Amma’s rangoli', 'माँ की रंगोली'),
  steps: [
    step(
      'rangoli',
      bi('Amma makes a rangoli with dots and shapes: a square, a circle and two triangles.', 'माँ बिंदुओं और आकृतियों से रंगोली बनाती हैं: एक वर्ग, एक वृत्त और दो त्रिभुज।'),
      d => {
        rangoli(d, 0.1);
        label(d, [160, 190], bi('square, circle, triangles', 'वर्ग, वृत्त, त्रिभुज'), 2.4, { size: 15 });
      },
      ['shape', 'dot', 'pattern'],
    ),
    step(
      'lines',
      bi('The circle is made with a curved line. The square and the triangles are made with straight lines.', 'वृत्त घुमावदार रेखा से बना है। वर्ग और त्रिभुज सीधी रेखाओं से बने हैं।'),
      d => {
        rangoli(d, 0.1, 'curved');
        label(d, [160, 180], bi(`curved line: ${curvedCount} shape`, `घुमावदार रेखा: ${curvedCount} आकृति`), 2.4, { role: 'accent', size: 15 });
        label(d, [160, 206], bi(`straight lines: ${straightCount} shapes`, `सीधी रेखाएँ: ${straightCount} आकृतियाँ`), 2.8, { size: 15 });
      },
      ['curve', 'straight', 'line'],
      askAt(bi('Which shape is made with a curved line?', 'कौन-सी आकृति घुमावदार रेखा से बनी है?'), SHAPE2_NAMES.circle, [SHAPE2_NAMES.triangle, SHAPE2_NAMES.square], 2, bi('A circle has no straight sides.', 'वृत्त की कोई सीधी भुजा नहीं होती।')),
    ),
    step(
      'cut-outs',
      bi('Join shape cut-outs to make things. A triangle on a square makes a house.', 'आकृतियों के कटआउट जोड़कर चीज़ें बनाओ। वर्ग पर त्रिभुज रखो तो घर बन जाता है।'),
      d => {
        d.poly(rectPts(36, 100, 76, 76), { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 0.2 });
        d.poly(
          [
            [28, 100],
            [120, 100],
            [74, 54],
          ],
          { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 0.6 },
        );
        d.poly(rectPts(62, 136, 24, 40), { role: 'ink', stroke: 2, at: 0.9 });
        d.poly(ellipse([180, 92], 30, 30, 30), { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 1.3 });
        d.poly(rectPts(172, 122, 16, 54), { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 1.5 });
        d.poly(
          [
            [262, 66],
            [262, 146],
            [300, 146],
          ],
          { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 1.9 },
        );
        d.poly(rectPts(232, 150, 72, 22), { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at: 2.2 });
        label(d, [74, 200], bi('house', 'घर'), 1);
        label(d, [180, 200], bi('tree', 'पेड़'), 1.7);
        label(d, [268, 200], bi('boat', 'नाव'), 2.4);
      },
      ['shape', 'cut', 'join'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Boxes, an envelope and biscuits (p. 46-47).

/** A flat (opened) box: a column of top, front, bottom, back with the two side faces beside the front. */
export function netFaces(w: number, h: number, dep: number, x: number, y: number): Pt[][] {
  return [
    rectPts(x, y, w, dep),
    rectPts(x, y + dep, w, h),
    rectPts(x - dep, y + dep, dep, h),
    rectPts(x + w, y + dep, dep, h),
    rectPts(x, y + dep + h, w, dep),
    rectPts(x, y + 2 * dep + h, w, h),
  ];
}

function biscuit(d: Draw, x: number, y: number, w: number, h: number, at: number): void {
  d.poly(rectPts(x, y, w, h), { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.45, at, dur: 0.15 });
  [
    [0.3, 0.3],
    [0.7, 0.3],
    [0.3, 0.7],
    [0.7, 0.7],
  ].forEach(([fx, fy]) => d.circle([x + w * (fx ?? 0), y + h * (fy ?? 0)], 1.8, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 0.5, at, dur: 0.1 }));
}

const boxes: Lesson = {
  id: 'c3-maths-ch5-boxes',
  section: 'rectangles',
  title: bi('Boxes, envelopes and biscuits', 'डिब्बे, लिफाफे और बिस्कुट'),
  steps: [
    step(
      'open-box',
      bi('Open a box carefully and lay it flat. Its 6 faces are rectangles.', 'एक डिब्बा ध्यान से खोलो और समतल बिछाओ। इसके 6 फलक आयत हैं।'),
      d => {
        cuboid(d, 24, 150, 72, 48, 44, { at: 0.2 });
        arrow(d, [128, 120], [160, 120], { role: 'primary', stroke: 2.5, at: 1 });
        netFaces(50, 34, 26, 210, 30).forEach((f, i) => d.poly(f, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.15, at: 1.4 + i * 0.25, dur: 0.2 }));
        label(d, [60, 190], bi('a box', 'डिब्बा'), 0.6);
        label(d, [235, 196], bi('opened flat', 'खुला हुआ'), 3);
      },
      ['box', 'open', 'rectangle'],
    ),
    step(
      'envelope',
      bi('Take a square sheet. Fold its four corners to the middle. It becomes an envelope.', 'एक वर्गाकार कागज लो। उसके चारों कोने बीच में मोड़ो। लिफाफा बन जाता है।'),
      d => {
        d.poly(rectPts(30, 50, 110, 110), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.2 });
        (
          [
            [30, 50],
            [140, 50],
            [140, 160],
            [30, 160],
          ] as Pt[]
        ).forEach((c, i) => arrow(d, c, [c[0] + (85 - c[0]) * 0.6, c[1] + (105 - c[1]) * 0.6], { role: 'accent', stroke: 2, at: 0.8 + i * 0.3, dur: 0.3 }));
        arrow(d, [156, 105], [178, 105], { role: 'primary', stroke: 2.5, at: 2.2 });
        const m: Pt[] = [
          [244, 50],
          [299, 105],
          [244, 160],
          [189, 105],
        ];
        d.poly(m, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 2.6 });
        m.forEach(p => d.line(p, [244, 105], { role: 'primary', stroke: 1.5, at: 3, dur: 0.2 }));
        label(d, [85, 190], bi('square sheet', 'वर्गाकार कागज'), 0.4);
        label(d, [244, 190], bi('envelope', 'लिफाफा'), 3);
      },
      ['paper', 'envelope', 'square'],
    ),
    step(
      'biscuits',
      bi('These biscuits fit in the box with no gaps. They are rectangles of the same size.', 'ये बिस्कुट डिब्बे में बिना खाली जगह के समा जाते हैं। ये एक ही माप के आयत हैं।'),
      d => {
        d.poly(rectPts(40, 36, 240, 156), { role: 'ink', stroke: 3, at: 0.1 });
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 4; c++) {
            biscuit(d, 42 + c * 59, 38 + r * 51, 58, 50, 0.4 + (r * 4 + c) * 0.12);
          }
        }
      },
      ['biscuit', 'box', 'same'],
      askAt(bi('Why do the biscuits fit so well?', 'बिस्कुट इतने अच्छे से क्यों समा जाते हैं?'), bi('Same-size rectangles', 'एक माप के आयत'), [bi('They are round', 'वे गोल हैं'), bi('They are soft', 'वे नरम हैं')], 0, bi('Same-size rectangles sit side by side with no gaps.', 'एक माप के आयत बिना जगह छोड़े साथ-साथ बैठ जाते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tracing the faces of boxes (p. 47-48).

/** The traced faces of a box w x h x dep (one of each pair of opposite faces). */
export const tracedFaces = (w: number, h: number, dep: number): Array<readonly [number, number]> => [
  [w, h],
  [w, dep],
  [dep, h],
];
export const MATCHBOX = { w: 90, h: 26, dep: 56 } as const;
export const WOODEN_BOX = { w: 100, h: 50, dep: 50 } as const;
export const differentFaces = (b: { w: number; h: number; dep: number }) => new Set(tracedFaces(b.w, b.h, b.dep).map(([a, c]) => [Math.max(a, c), Math.min(a, c)].join('x'))).size;

function traced(d: Draw, faces: Array<readonly [number, number]>, x: number, y0: number, at: number, k = 1): void {
  let y = y0;
  const seen = new Set<string>();
  faces.forEach(([w, h]) => {
    const key = [Math.max(w, h), Math.min(w, h)].join('x');
    if (seen.has(key)) return;
    seen.add(key);
    const sq = w === h;
    d.poly(rectPts(x, y, w * k, h * k), { role: sq ? 'accent' : 'primary', stroke: 2.5, fill: sq ? 'accent' : 'primary', fillOpacity: 0.2, at: at + seen.size * 0.4 });
    y += h * k + 12;
  });
}

const faces: Lesson = {
  id: 'c3-maths-ch5-faces',
  section: 'rectangles',
  title: bi('Tracing faces', 'फलकों की रूपरेखा'),
  steps: [
    step(
      'matchbox',
      bi('Trace all the faces of a matchbox. You get 3 different rectangles.', 'माचिस की डिब्बी के सभी फलकों की रूपरेखा खींचो। 3 अलग-अलग आयत मिलते हैं।'),
      d => {
        cuboid(d, 20, 130, MATCHBOX.w, MATCHBOX.h, MATCHBOX.dep, { at: 0.2 });
        traced(d, tracedFaces(MATCHBOX.w, MATCHBOX.h, MATCHBOX.dep), 190, 24, 0.8);
        label(d, [80, 180], bi('matchbox', 'माचिस की डिब्बी'), 0.4);
        label(d, [235, 200], bi(`${differentFaces(MATCHBOX)} different rectangles`, `${differentFaces(MATCHBOX)} अलग-अलग आयत`), 2.4);
      },
      ['box', 'face', 'rectangle'],
    ),
    step(
      'wooden-box',
      bi('This wooden box has square ends. Tracing it gives a square and a rectangle.', 'इस लकड़ी के डिब्बे के सिरे वर्गाकार हैं। रूपरेखा से एक वर्ग और एक आयत मिलता है।'),
      d => {
        cuboid(d, 20, 150, WOODEN_BOX.w, WOODEN_BOX.h, WOODEN_BOX.dep, { at: 0.2 });
        traced(d, tracedFaces(WOODEN_BOX.w, WOODEN_BOX.h, WOODEN_BOX.dep), 186, 40, 0.8);
        label(d, [236, 30], bi('rectangle', 'आयत'), 1.2);
        label(d, [270, 130], bi('square', 'वर्ग'), 1.6, { role: 'accent' });
      },
      ['box', 'square', 'rectangle'],
    ),
    step(
      'pairs',
      bi('A cuboid has 6 faces. Opposite faces are the same. The faces are rectangles or squares.', 'घनाभ के 6 फलक होते हैं। आमने-सामने के फलक एक जैसे होते हैं। फलक आयत या वर्ग होते हैं।'),
      d => {
        tracedFaces(70, 24, 44).forEach(([w, h], i) => {
          const y = 30 + i * 58;
          [0, 1].forEach(j => d.poly(rectPts(40 + j * (w + 16), y, w, h), { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.2, at: 0.3 + i * 0.6 + j * 0.2 }));
          label(d, [40 + 2 * w + 46, y + h / 2 + 5], '× 2', 0.6 + i * 0.6, { role: 'accent', size: 15 });
        });
        label(d, [160, 214], bi('3 pairs = 6 faces', '3 जोड़ी = 6 फलक'), 2.2, { size: 15 });
      },
      ['cuboid', 'face', 'same'],
      askAt(bi('Can a cuboid have a face like a triangle?', 'क्या घनाभ का फलक त्रिभुज जैसा हो सकता है?'), bi('No', 'नहीं'), [bi('Yes', 'हाँ')], 1, bi('Its faces are always rectangles or squares.', 'इसके फलक हमेशा आयत या वर्ग होते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rectangles (p. 49-50).

/** Rectangles you can see in a bar cut into n parts: every run of neighbouring parts is one. */
export const rectanglesInBar = (n: number) => (n * (n + 1)) / 2;

const rectangle: Lesson = {
  id: 'c3-maths-ch5-rectangle',
  section: 'rectangles',
  title: bi('The rectangle', 'आयत'),
  steps: [
    step(
      'sides',
      bi('A rectangle has 4 sides and 4 corners. Its opposite sides are equal.', 'आयत की 4 भुजाएँ और 4 कोने होते हैं। आमने-सामने की भुजाएँ बराबर होती हैं।'),
      d => {
        dots(d, 40, 34, 9, 6, 24, 0.1);
        const r = rectPts(64, 58, 144, 72);
        d.poly(r, { role: 'primary', stroke: 3, at: 0.3, dur: 0.8 });
        ticks(d, r[0] ?? [0, 0], r[1] ?? [0, 0], 1, 1.2);
        ticks(d, r[2] ?? [0, 0], r[3] ?? [0, 0], 1, 1.4);
        ticks(d, r[1] ?? [0, 0], r[2] ?? [0, 0], 2, 1.7);
        ticks(d, r[3] ?? [0, 0], r[0] ?? [0, 0], 2, 1.9);
        r.forEach((p, i) => d.circle(p, 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.3 + i * 0.2, dur: 0.15 }));
        label(d, [270, 80], bi('4 sides', '4 भुजाएँ'), 1, { size: 15 });
        label(d, [270, 110], bi('4 corners', '4 कोने'), 2.3, { size: 15, role: 'accent' });
        label(d, [160, 200], bi('marks show equal sides', 'निशान बराबर भुजाएँ दिखाते हैं'), 2.8, { size: 13 });
      },
      ['rectangle', 'side', 'corner'],
    ),
    step(
      'count',
      bi('How many rectangles? 3 small ones, 2 made of two parts, and the whole bar: 6 in all.', 'कितने आयत? 3 छोटे, दो-दो भागों वाले 2, और पूरी पट्टी: कुल 6।'),
      d => {
        const x0 = 40;
        const w = 80;
        d.poly(rectPts(x0, 70, 3 * w, 60), { role: 'ink', stroke: 3, at: 0.1 });
        [1, 2].forEach(i => d.line([x0 + i * w, 70], [x0 + i * w, 130], { role: 'ink', stroke: 3, at: 0.2 }));
        const runs: Array<[number, number]> = [];
        for (let len = 1; len <= 3; len++) for (let a = 0; a + len <= 3; a++) runs.push([a, a + len]);
        runs.forEach(([a, b], i) => {
          const t = 0.8 + i * 0.7;
          d.rect([x0 + a * w + 3, 73 - i * 0], [x0 + b * w - 3, 127], { role: 'accent', stroke: 4, fill: 'glow', fillOpacity: 0.5, at: t, hideAt: i < runs.length - 1 ? t + 0.7 : undefined });
          d.text([160, 180], String(i + 1), { size: 28, role: 'accent', at: t, hideAt: i < runs.length - 1 ? t + 0.7 : undefined });
        });
      },
      ['rectangle', 'number'],
      askAt(bi('A bar is cut into 2 parts. How many rectangles can you see?', 'एक पट्टी 2 भागों में कटी है। कितने आयत दिखते हैं?'), bi(String(rectanglesInBar(2)), String(rectanglesInBar(2))), [bi('2', '2'), bi('4', '4')], 1, bi('2 small ones and the whole bar: 3.', '2 छोटे और पूरी पट्टी: 3।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Squares (p. 51-53).

/** Squares in an n-by-n grid of small squares: n x n small ones, then 2 x 2 blocks, and so on. */
export const squaresInGrid = (n: number) => Array.from({ length: n }, (_, k) => (n - k) * (n - k)).reduce((a, b) => a + b, 0);

const square: Lesson = {
  id: 'c3-maths-ch5-square',
  section: 'squares',
  title: bi('The square', 'वर्ग'),
  steps: [
    step(
      'equal',
      bi('In a square, all 4 sides are equal. A chessboard is a square.', 'वर्ग की चारों भुजाएँ बराबर होती हैं। शतरंज की बिसात एक वर्ग है।'),
      d => {
        const s = rectPts(36, 50, 110, 110);
        d.poly(s, { role: 'primary', stroke: 3, at: 0.2, dur: 0.8 });
        s.forEach((p, i) => ticks(d, p, s[(i + 1) % 4] ?? p, 1, 1 + i * 0.2));
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const dark = (r + c) % 2 === 1;
            d.rect([190 + c * 24, 62 + r * 24], [214 + c * 24, 86 + r * 24], { role: 'ink', stroke: 1.5, fill: dark ? 'ink' : 'tint', fillOpacity: dark ? 0.75 : 0.3, at: 1.8 + (r * 4 + c) * 0.03, dur: 0.1 });
          }
        }
        label(d, [91, 190], bi('all sides equal', 'सभी भुजाएँ बराबर'), 1.6);
        label(d, [238, 190], bi('chessboard', 'शतरंज की बिसात'), 2.4);
      },
      ['square', 'side', 'equal'],
    ),
    step(
      'fold',
      bi('Fold a square tile in half. You get a rectangle.', 'एक वर्गाकार टाइल को आधा मोड़ो। आयत बन जाता है।'),
      d => {
        d.poly(rectPts(40, 50, 110, 110), { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.15, at: 0.2 });
        d.line([95, 44], [95, 166], { role: 'accent', stroke: 2.5, dash: true, at: 0.8 });
        arrow(d, [166, 105], [196, 105], { role: 'primary', stroke: 2.5, at: 1.2 });
        d.poly(rectPts(214, 50, 55, 110), { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.2, at: 1.6 });
        label(d, [95, 190], SHAPE2_NAMES.square, 0.4);
        label(d, [241, 190], SHAPE2_NAMES.rectangle, 1.8, { role: 'accent' });
      },
      ['square', 'rectangle', 'paper'],
    ),
    step(
      'both',
      bi('Both have 4 sides and 4 corners. A square has all sides equal. A rectangle needs only opposite sides equal.', 'दोनों की 4 भुजाएँ और 4 कोने हैं। वर्ग की सभी भुजाएँ बराबर। आयत में आमने-सामने की भुजाएँ बराबर।'),
      d => {
        const s = rectPts(30, 50, 100, 100);
        const r = rectPts(170, 70, 130, 60);
        d.poly(s, { role: 'primary', stroke: 3, at: 0.2 });
        d.poly(r, { role: 'accent', stroke: 3, at: 0.6 });
        s.forEach((p, i) => ticks(d, p, s[(i + 1) % 4] ?? p, 1, 1));
        r.forEach((p, i) => ticks(d, p, r[(i + 1) % 4] ?? p, i % 2 === 0 ? 1 : 2, 1.4));
        [0, 1, 2, 3].forEach(i => {
          cornerMark(d, s, i, 1.8);
          cornerMark(d, r, i, 1.8);
        });
        label(d, [80, 180], bi('4 sides, 4 corners', '4 भुजाएँ, 4 कोने'), 2.2);
        label(d, [235, 180], bi('4 sides, 4 corners', '4 भुजाएँ, 4 कोने'), 2.2, { role: 'accent' });
      },
      ['square', 'rectangle', 'different'],
    ),
    step(
      'count',
      bi('How many squares? 4 small squares and 1 big square: 5 in all.', 'कितने वर्ग? 4 छोटे वर्ग और 1 बड़ा वर्ग: कुल 5।'),
      d => {
        d.poly(rectPts(100, 30, 120, 120), { role: 'ink', stroke: 3, at: 0.1 });
        d.line([160, 30], [160, 150], { role: 'ink', stroke: 3, at: 0.2 });
        d.line([100, 90], [220, 90], { role: 'ink', stroke: 3, at: 0.2 });
        const squares: Array<[number, number, number]> = [
          [100, 30, 60],
          [160, 30, 60],
          [100, 90, 60],
          [160, 90, 60],
          [100, 30, 120],
        ];
        squares.forEach(([x, y, s], i) => {
          const t = 0.8 + i * 0.7;
          const last = i === squares.length - 1;
          d.rect([x + 3, y + 3], [x + s - 3, y + s - 3], { role: 'accent', stroke: 4, fill: 'glow', fillOpacity: 0.5, at: t, hideAt: last ? undefined : t + 0.7 });
          d.text([160, 196], String(i + 1), { size: 28, role: 'accent', at: t, hideAt: last ? undefined : t + 0.7 });
        });
      },
      ['square', 'number'],
      askAt(bi('How many squares are in this drawing?', 'इस चित्र में कितने वर्ग हैं?'), bi(String(squaresInGrid(2)), String(squaresInGrid(2))), [bi('4', '4'), bi('6', '6')], 2, bi('4 small squares and 1 big square make 5.', '4 छोटे और 1 बड़ा वर्ग मिलकर 5।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Joining squares (p. 53). Shapes made of n squares joined side to side; a turned or flipped shape is the same.

export type Cells = ReadonlyArray<readonly [number, number]>;

/** A shape's name that does not change when it is moved, turned or flipped. */
export function shapeKey(cells: Cells): string {
  const forms: Array<(p: readonly [number, number]) => [number, number]> = [
    ([x, y]) => [x, y],
    ([x, y]) => [-x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [-y, x],
    ([x, y]) => [y, -x],
    ([x, y]) => [-y, -x],
  ];
  return forms
    .map(f => {
      const pts = cells.map(f);
      const mx = Math.min(...pts.map(p => p[0]));
      const my = Math.min(...pts.map(p => p[1]));
      return pts
        .map(([x, y]) => [x - mx, y - my])
        .sort((a, b) => (a[1] ?? 0) - (b[1] ?? 0) || (a[0] ?? 0) - (b[0] ?? 0))
        .map(p => p.join(','))
        .join(' ');
    })
    .sort()[0] ?? '';
}

/** Every different shape made of n squares, grown square by square (no randomness: always the same order). */
export function joinedSquares(n: number): Cells[] {
  let level = new Map<string, Cells>([[shapeKey([[0, 0]]), [[0, 0]]]]);
  for (let k = 1; k < n; k++) {
    const next = new Map<string, Cells>();
    level.forEach(cells => {
      cells.forEach(([x, y]) => {
        (
          [
            [x + 1, y],
            [x - 1, y],
            [x, y + 1],
            [x, y - 1],
          ] as const
        ).forEach(c => {
          if (cells.some(([a, b]) => a === c[0] && b === c[1])) return;
          const grown: Cells = [...cells, c];
          const key = shapeKey(grown);
          if (!next.has(key)) next.set(key, key.split(' ').map(s => s.split(',').map(Number) as [number, number]));
        });
      });
    });
    level = next;
  }
  return [...level.keys()].sort().map(k => level.get(k) ?? []);
}

function cellsShape(d: Draw, cells: Cells, x: number, y: number, u: number, at: number, role: Role = 'primary'): number {
  cells.forEach(([cx, cy], i) => d.rect([x + cx * u, y + cy * u], [x + (cx + 1) * u, y + (cy + 1) * u], { role, stroke: 2, fill: role, fillOpacity: 0.25, at: at + i * 0.1, dur: 0.15 }));
  return (Math.max(...cells.map(c => c[0])) + 1) * u;
}

const joinSquares: Lesson = {
  id: 'c3-maths-ch5-join-squares',
  section: 'squares',
  title: bi('Joining squares', 'वर्गों को जोड़ना'),
  steps: [
    step(
      'two-three',
      bi('Join squares side to side. 2 squares make 1 shape. 3 squares make 2 different shapes.', 'वर्गों को भुजा से भुजा जोड़ो। 2 वर्गों से 1 आकृति बनती है। 3 वर्गों से 2 अलग आकृतियाँ।'),
      d => {
        cellsShape(d, joinedSquares(2)[0] ?? [], 30, 70, 28, 0.2);
        label(d, [58, 160], bi('2 squares', '2 वर्ग'), 0.4);
        let x = 140;
        joinedSquares(3).forEach((c, i) => {
          x += cellsShape(d, c, x, 50, 28, 1 + i * 0.6, 'accent') + 24;
        });
        label(d, [220, 160], bi(`3 squares: ${joinedSquares(3).length} shapes`, `3 वर्ग: ${joinedSquares(3).length} आकृतियाँ`), 2, { role: 'accent' });
      },
      ['square', 'join', 'shape'],
    ),
    step(
      'four',
      bi('4 squares make 5 different shapes. A turned or flipped shape is the same shape.', '4 वर्गों से 5 अलग आकृतियाँ बनती हैं। घुमाई या पलटी आकृति वही आकृति है।'),
      d => {
        let x = 14;
        joinedSquares(4).forEach((c, i) => {
          x += cellsShape(d, c, x, 70, 17, 0.2 + i * 0.5, i % 2 === 0 ? 'primary' : 'accent') + 14;
        });
        label(d, [160, 190], bi(`4 squares: ${joinedSquares(4).length} shapes`, `4 वर्ग: ${joinedSquares(4).length} आकृतियाँ`), 2.8, { size: 15 });
      },
      ['square', 'join', 'different'],
      askAt(bi('How many different shapes can 3 squares make?', '3 वर्गों से कितनी अलग आकृतियाँ बन सकती हैं?'), bi(String(joinedSquares(3).length), String(joinedSquares(3).length)), [bi('3', '3'), bi('1', '1')], 0, bi('A straight line of 3, and an L shape.', '3 की सीधी पंक्ति, और L जैसी आकृति।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Square corners (p. 54-56).

export const CORNER_SHAPES: ReadonlyArray<{ name: Bi; poly: Pt[] }> = [
  { name: bi('rectangle', 'आयत'), poly: rectPts(14, 70, 62, 44) },
  {
    name: bi('house', 'घर'),
    poly: [
      [96, 120],
      [96, 80],
      [126, 52],
      [156, 80],
      [156, 120],
    ],
  },
  {
    name: bi('triangle', 'त्रिभुज'),
    poly: [
      [176, 120],
      [176, 60],
      [230, 120],
    ],
  },
  {
    name: bi('slanted', 'तिरछी'),
    poly: [
      [252, 120],
      [270, 70],
      [312, 70],
      [294, 120],
    ],
  },
];

/** Matchsticks needed for n squares in a row: 4 for the first, then 3 more for each new one. */
export const sticksForSquares = (n: number) => 3 * n + 1;

function matchstick(d: Draw, a: Pt, b: Pt, at: number): void {
  d.line(a, b, { role: 'ink', stroke: 3, at, dur: 0.15 });
  d.circle(b, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: at + 0.1, dur: 0.1 });
}

const corners: Lesson = {
  id: 'c3-maths-ch5-corners',
  section: 'corners',
  title: bi('Square corners', 'वर्ग-कोने'),
  steps: [
    step(
      'square-corner',
      bi('Put a rectangle on a square, corner to corner. The corners match. These are square corners.', 'वर्ग पर आयत को कोने से कोना मिलाकर रखो। कोने मिल जाते हैं। ये वर्ग-कोने हैं।'),
      d => {
        const s = rectPts(60, 50, 100, 100);
        d.poly(s, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.15, at: 0.2 });
        d.poly(rectPts(60, 50, 190, 56), { role: 'accent', stroke: 3, dash: true, at: 0.8 });
        cornerMark(d, s, 0, 1.4, 16);
        [1, 2, 3].forEach(i => cornerMark(d, s, i, 1.8 + i * 0.2));
        label(d, [160, 190], bi('square corners', 'वर्ग-कोने'), 2, { role: 'accent', size: 15 });
      },
      ['square', 'rectangle', 'corner'],
    ),
    step(
      'strips',
      bi('Join two paper strips at one end. Open them a little, then to a square corner, then wider.', 'कागज की दो पट्टियों को एक सिरे पर जोड़ो। थोड़ा खोलो, फिर वर्ग-कोने तक, फिर और ज़्यादा।'),
      d => {
        [45, 90, 135].forEach((deg, i) => {
          const v: Pt = [20 + i * 100, 150];
          const a = (deg * Math.PI) / 180;
          const len = deg === 135 ? 62 : 80;
          d.line(v, [v[0] + 80, v[1]], { role: 'primary', stroke: 7, at: 0.3 + i * 0.8 });
          d.line(v, [v[0] + len * Math.cos(a), v[1] - len * Math.sin(a)], { role: 'accent', stroke: 7, at: 0.6 + i * 0.8 });
          d.circle(v, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.6 + i * 0.8 });
          if (deg === 90) {
            d.path(
              [
                [v[0] + 14, v[1]],
                [v[0] + 14, v[1] - 14],
                [v[0], v[1] - 14],
              ],
              { role: 'ink', stroke: 2, at: 1.6 },
            );
          }
        });
        const names: Array<[Bi, Bi]> = [
          [bi('less than a', 'वर्ग-कोने'), bi('square corner', 'से कम')],
          [bi('square', 'वर्ग-'), bi('corner', 'कोना')],
          [bi('more than a', 'वर्ग-कोने'), bi('square corner', 'से अधिक')],
        ];
        names.forEach(([l1, l2], i) => {
          label(d, [56 + i * 100, 180], l1, 0.8 + i * 0.8, { size: 13 });
          label(d, [56 + i * 100, 198], l2, 0.8 + i * 0.8, { size: 13 });
        });
      },
      ['corner', 'paper', 'open'],
    ),
    step(
      'find',
      bi('Find the square corners in these shapes. A small square marks each one.', 'इन आकृतियों में वर्ग-कोने खोजो। हर वर्ग-कोने पर छोटा वर्ग बना है।'),
      d => {
        CORNER_SHAPES.forEach(({ name, poly }, i) => {
          d.poly(poly, { role: 'primary', stroke: 2.5, at: 0.2 + i * 0.5 });
          squareCorners(poly).forEach(c => cornerMark(d, poly, c, 0.6 + i * 0.5, 8));
          const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length;
          label(d, [cx, 150], name, 0.4 + i * 0.5, { size: 12, role: 'ink' });
          label(d, [cx, 176], String(squareCorners(poly).length), 0.8 + i * 0.5, { size: 18, role: 'accent' });
        });
        label(d, [160, 210], bi('square corners in each', 'हर एक में वर्ग-कोने'), 2.6, { size: 13, role: 'accent' });
      },
      ['corner', 'shape'],
      askAt(bi('How many square corners does a rectangle have?', 'आयत में कितने वर्ग-कोने होते हैं?'), bi('4', '4'), [bi('2', '2'), bi('0', '0'), bi('3', '3')], 3, bi('All 4 corners of a rectangle are square corners.', 'आयत के चारों कोने वर्ग-कोने होते हैं।')),
    ),
    step(
      'matchsticks',
      bi('Murugan makes 3 squares in a row with 10 matchsticks.', 'मोहित माचिस की 10 तीलियों से एक पंक्ति में 3 वर्ग बनाता है।'),
      d => {
        const u = 64;
        const x0 = 64;
        const y0 = 60;
        let t = 0.2;
        matchstick(d, [x0, y0 + u], [x0, y0], t);
        for (let i = 0; i < 3; i++) {
          const x = x0 + i * u;
          matchstick(d, [x, y0], [x + u, y0], (t += 0.3));
          matchstick(d, [x, y0 + u], [x + u, y0 + u], (t += 0.3));
          matchstick(d, [x + u, y0 + u], [x + u, y0], (t += 0.3));
        }
        label(d, [160, 170], bi(`${sticksForSquares(3)} matchsticks, 3 squares`, `${sticksForSquares(3)} तीलियाँ, 3 वर्ग`), t + 0.3, { size: 15 });
        label(d, [160, 196], '4 + 3 + 3 = 10', t + 0.6, { size: 15, role: 'accent' });
      },
      ['square', 'number'],
      askAt(bi('How many matchsticks make 2 squares in a row?', 'एक पंक्ति में 2 वर्ग बनाने के लिए कितनी तीलियाँ?'), bi(String(sticksForSquares(2)), String(sticksForSquares(2))), [bi('8', '8'), bi('6', '6')], 0, bi('4 for the first square and 3 more: 7.', 'पहले वर्ग के लिए 4 और 3 और: 7।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Triangles (p. 57, 61).

/** Small triangles in a triangle made of `rows` rows: 1, 3, 5 ... add up to rows x rows. */
export const smallTriangles = (rows: number) => Array.from({ length: rows }, (_, i) => 2 * i + 1).reduce((a, b) => a + b, 0);

/** A big triangle cut into rows of small triangles (apex at top). */
function triRows(d: Draw, apex: Pt, size: number, rows: number, at: number): void {
  const h = (size * Math.sqrt(3)) / 2;
  const L: Pt = [apex[0] - size / 2, apex[1] + h];
  const R: Pt = [apex[0] + size / 2, apex[1] + h];
  d.poly([apex, R, L], { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.15, at, dur: 0.4 });
  for (let k = 1; k < rows; k++) {
    const f = k / rows;
    const a: Pt = [apex[0] + (L[0] - apex[0]) * f, apex[1] + (L[1] - apex[1]) * f];
    const b: Pt = [apex[0] + (R[0] - apex[0]) * f, apex[1] + (R[1] - apex[1]) * f];
    d.line(a, b, { role: 'primary', stroke: 2, at: at + 0.3, dur: 0.2 });
    const c: Pt = [L[0] + (R[0] - L[0]) * f, L[1]];
    const e: Pt = [R[0] + (L[0] - R[0]) * f, R[1]];
    d.line(b, c, { role: 'primary', stroke: 2, at: at + 0.3, dur: 0.2 });
    d.line(a, e, { role: 'primary', stroke: 2, at: at + 0.3, dur: 0.2 });
  }
}

const triangle: Lesson = {
  id: 'c3-maths-ch5-triangle',
  section: 'triangles',
  title: bi('Triangles', 'त्रिभुज'),
  steps: [
    step(
      'sides',
      bi('A triangle has 3 sides and 3 corners. A road sign and a flag can be triangles.', 'त्रिभुज की 3 भुजाएँ और 3 कोने होते हैं। सड़क का चिह्न और झंडी त्रिभुज हो सकते हैं।'),
      d => {
        const t: Pt[] = [
          [90, 40],
          [150, 150],
          [30, 150],
        ];
        d.poly(t, { role: 'primary', stroke: 3, at: 0.2, dur: 0.8 });
        t.forEach((p, i) => {
          const q = t[(i + 1) % 3] ?? p;
          const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          const out: Pt = [m[0] + (m[0] - 90) * 0.25, m[1] + (m[1] - 113) * 0.25];
          label(d, [out[0], out[1] + 5], String(i + 1), 1 + i * 0.3, { size: 15 });
          d.circle(p, 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2 + i * 0.3, dur: 0.15 });
        });
        d.poly(
          [
            [230, 40],
            [270, 110],
            [190, 110],
          ],
          { role: 'accent', stroke: 4, fill: 'glow', fillOpacity: 0.5, at: 2.8 },
        );
        d.text([230, 100], '!', { size: 30, role: 'ink', at: 3 });
        d.line([230, 110], [230, 140], { role: 'ink', stroke: 3, at: 3 });
        d.line([272, 130], [272, 200], { role: 'ink', stroke: 3, at: 3.2 });
        d.poly(
          [
            [272, 130],
            [312, 145],
            [272, 160],
          ],
          { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 3.2 },
        );
        label(d, [90, 190], bi('3 sides, 3 corners', '3 भुजाएँ, 3 कोने'), 2.6);
      },
      ['triangle', 'side', 'corner'],
    ),
    step(
      'count',
      bi('One line from a corner cuts a triangle into 2. With the big one, there are 3 triangles.', 'एक कोने से खींची रेखा त्रिभुज को 2 में काटती है। बड़े वाले को मिलाकर 3 त्रिभुज।'),
      d => {
        const A: Pt = [160, 30];
        const B: Pt = [260, 160];
        const C: Pt = [60, 160];
        const M: Pt = [160, 160];
        d.poly([A, B, C], { role: 'ink', stroke: 3, at: 0.1 });
        d.line(A, M, { role: 'ink', stroke: 3, at: 0.3 });
        const tris: Pt[][] = [
          [A, M, C],
          [A, B, M],
          [A, B, C],
        ];
        tris.forEach((tri, i) => {
          const t0 = 0.8 + i * 0.8;
          const last = i === tris.length - 1;
          d.poly(tri, { role: 'accent', stroke: 4, fill: 'glow', fillOpacity: 0.5, at: t0, hideAt: last ? undefined : t0 + 0.8 });
          d.text([160, 204], String(i + 1), { size: 28, role: 'accent', at: t0, hideAt: last ? undefined : t0 + 0.8 });
        });
      },
      ['triangle', 'number'],
      askAt(bi('How many triangles are in this drawing?', 'इस चित्र में कितने त्रिभुज हैं?'), bi('3', '3'), [bi('2', '2'), bi('4', '4')], 2, bi('2 small triangles and the big one: 3.', '2 छोटे और 1 बड़ा: 3।')),
    ),
    step(
      'rows',
      bi('One triangle. Add a row under it: 4 small triangles. Add one more row: 9 small triangles.', 'एक त्रिभुज। नीचे एक पंक्ति जोड़ो: 4 छोटे त्रिभुज। एक और पंक्ति: 9 छोटे त्रिभुज।'),
      d => {
        [1, 2, 3].forEach((rows, i) => {
          const size = 30 * rows;
          const apex: Pt = [50 + i * 100 + (i === 2 ? 14 : 0), 150 - (size * Math.sqrt(3)) / 2];
          triRows(d, apex, size, rows, 0.3 + i);
          label(d, [apex[0], 180], String(smallTriangles(rows)), 0.6 + i, { size: 20, role: 'accent' });
        });
        label(d, [160, 212], bi('small triangles', 'छोटे त्रिभुज'), 2.8, { role: 'accent' });
      },
      ['triangle', 'pattern'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Circles (p. 58-60).

const circle: Lesson = {
  id: 'c3-maths-ch5-circle',
  section: 'circles',
  title: bi('Circus with circles', 'वृत्त के साथ सर्कस'),
  steps: [
    step(
      'round',
      bi('A circle is round. It has no corners and no straight sides. A bangle, a bottle cap and a wheel are like circles.', 'वृत्त गोल होता है। इसके न कोने होते हैं, न सीधी भुजाएँ। चूड़ी, बोतल का ढक्कन और पहिया वृत्त जैसे हैं।'),
      d => {
        d.poly(ellipse([60, 100], 34, 34, 40), { role: 'accent', stroke: 3, at: 0.2 });
        d.poly(ellipse([60, 100], 27, 27, 40), { role: 'accent', stroke: 2, at: 0.3 });
        d.poly(
          Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const r = i % 2 === 0 ? 26 : 23;
            return [160 + r * Math.cos(a), 100 + r * Math.sin(a)] as Pt;
          }),
          { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 0.8 },
        );
        d.poly(ellipse([260, 100], 38, 38, 40), { role: 'ink', stroke: 4, at: 1.4 });
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          d.line([260, 100], [260 + 36 * Math.cos(a), 100 + 36 * Math.sin(a)], { role: 'ink', stroke: 1.5, at: 1.6 });
        }
        d.circle([260, 100], 5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.6 });
        label(d, [60, 160], bi('bangle', 'चूड़ी'), 0.4);
        label(d, [160, 160], bi('bottle cap', 'ढक्कन'), 1);
        label(d, [260, 160], bi('wheel', 'पहिया'), 1.6);
      },
      ['circle', 'round', 'bangle', 'wheel'],
    ),
    step(
      'fold',
      bi('Fold a paper plate in half and open it. The fold is a straight line through the middle. Other folds are shorter.', 'कागज की प्लेट को आधा मोड़कर खोलो। मोड़ बीच से जाने वाली सीधी रेखा है। दूसरे मोड़ छोटे हैं।'),
      d => {
        const c: Pt = [160, 110];
        const r = 84;
        d.poly(ellipse(c, r, r, 48), { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.2 });
        d.line([c[0] - r, c[1]], [c[0] + r, c[1]], { role: 'accent', stroke: 4, at: 0.8, dur: 0.6 });
        [-52, 60].forEach((dy, i) => {
          const half = Math.sqrt(r * r - dy * dy);
          d.line([c[0] - half, c[1] + dy], [c[0] + half, c[1] + dy], { role: 'primary', stroke: 2.5, dash: true, at: 1.6 + i * 0.4 });
        });
        label(d, [160, 104], bi('half fold: longest', 'आधा मोड़: सबसे लंबा'), 1.2, { role: 'accent' });
      },
      ['circle', 'plate', 'line'],
    ),
    step(
      'centre',
      bi('Fold it in half another way. The two folds meet at one point: the centre of the circle.', 'इसे दूसरी तरह से आधा मोड़ो। दोनों मोड़ एक बिंदु पर मिलते हैं: वृत्त का केंद्र।'),
      d => {
        const c: Pt = [160, 110];
        const r = 84;
        d.poly(ellipse(c, r, r, 48), { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.2 });
        d.line([c[0] - r, c[1]], [c[0] + r, c[1]], { role: 'accent', stroke: 3, at: 0.5 });
        d.line([c[0] - r * 0.6, c[1] - r * 0.8], [c[0] + r * 0.6, c[1] + r * 0.8], { role: 'primary', stroke: 3, at: 1.1 });
        d.circle(c, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.8 });
        label(d, [204, 100], bi('centre', 'केंद्र'), 2, { role: 'accent', size: 15 });
      },
      ['circle', 'centre'],
      askAt(bi('Where do two half folds of a plate meet?', 'प्लेट के दो आधे मोड़ कहाँ मिलते हैं?'), bi('At the centre', 'केंद्र पर'), [bi('At the edge', 'किनारे पर'), bi('They never meet', 'कभी नहीं मिलते')], 0, bi('Every half fold goes through the centre.', 'हर आधा मोड़ केंद्र से होकर जाता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing shapes and borders (p. 60-63).

function shape2(d: Draw, kind: Shape2, c: Pt, s: number, at: number): void {
  const o = { role: 'primary' as Role, stroke: 2.5, fill: 'primary' as Role, fillOpacity: 0.15, at };
  if (kind === 'circle') d.poly(ellipse(c, s, s, 36), o);
  if (kind === 'square') d.poly(rectPts(c[0] - s, c[1] - s, 2 * s, 2 * s), o);
  if (kind === 'rectangle') d.poly(rectPts(c[0] - s * 1.4, c[1] - s * 0.7, 2.8 * s, 1.4 * s), o);
  if (kind === 'triangle')
    d.poly(
      [
        [c[0], c[1] - s],
        [c[0] + s * 1.1, c[1] + s],
        [c[0] - s * 1.1, c[1] + s],
      ],
      o,
    );
}

export const ODD_ONE: ReadonlyArray<{ kind: Shape2; why: Bi }> = [
  { kind: 'circle', why: bi('no corners', 'कोई कोना नहीं') },
  { kind: 'triangle', why: bi('only 3 sides', 'केवल 3 भुजाएँ') },
  { kind: 'square', why: bi('all sides equal', 'सभी भुजाएँ बराबर') },
  { kind: 'rectangle', why: bi('long and short', 'लंबी और छोटी') },
];

const compare: Lesson = {
  id: 'c3-maths-ch5-compare',
  section: 'compare',
  title: bi('Same and different', 'समान और अलग'),
  steps: [
    step(
      'square-triangle',
      bi('A square and a triangle both have straight sides. But their number of sides is different, and so are their corners.', 'वर्ग और त्रिभुज दोनों की भुजाएँ सीधी हैं। पर भुजाओं की संख्या अलग है, और कोने भी अलग हैं।'),
      d => {
        const s = rectPts(40, 50, 96, 96);
        const t: Pt[] = [
          [236, 50],
          [290, 146],
          [182, 146],
        ];
        d.poly(s, { role: 'primary', stroke: 3, at: 0.2 });
        d.poly(t, { role: 'accent', stroke: 3, at: 0.6 });
        [0, 1, 2, 3].forEach(i => cornerMark(d, s, i, 1.2));
        label(d, [88, 176], bi(`${SIDES.square} sides`, `${SIDES.square} भुजाएँ`), 1.4, { size: 15 });
        label(d, [236, 176], bi(`${SIDES.triangle} sides`, `${SIDES.triangle} भुजाएँ`), 1.6, { size: 15, role: 'accent' });
        label(d, [160, 210], bi('both: straight sides', 'दोनों: सीधी भुजाएँ'), 2.2, { size: 15, role: 'ink' });
      },
      ['square', 'triangle', 'same', 'different'],
    ),
    step(
      'odd-one',
      bi('Each shape can be the odd one out. The circle has no corners. The triangle has only 3 sides.', 'हर आकृति अलग हो सकती है। वृत्त का कोई कोना नहीं। त्रिभुज की केवल 3 भुजाएँ हैं।'),
      d => {
        ODD_ONE.forEach(({ kind, why }, i) => {
          const c: Pt = [44 + i * 77, 90];
          shape2(d, kind, c, kind === 'rectangle' ? 22 : 26, 0.2 + i * 0.6);
          label(d, [c[0], 146], SHAPE2_NAMES[kind], 0.4 + i * 0.6, { size: 13, role: 'ink' });
          label(d, [c[0], i % 2 === 0 ? 170 : 192], why, 0.6 + i * 0.6, { size: 12, role: 'accent' });
        });
      },
      ['shape', 'different'],
      askAt(bi('Which shape has no corners?', 'किस आकृति का कोई कोना नहीं है?'), SHAPE2_NAMES.circle, [SHAPE2_NAMES.square, SHAPE2_NAMES.triangle], 1, bi('A circle is round all the way.', 'वृत्त पूरा गोल है।')),
    ),
    step(
      'borders',
      bi('Make borders with lines: straight lines, curved lines, or both together.', 'रेखाओं से किनारियाँ बनाओ: सीधी रेखाएँ, घुमावदार रेखाएँ, या दोनों साथ।'),
      d => {
        const zig: Pt[] = Array.from({ length: 15 }, (_, i) => [20 + i * 20, i % 2 === 0 ? 60 : 36] as Pt);
        d.path(zig, { role: 'primary', stroke: 3, at: 0.2, dur: 1 });
        const wave: Pt[] = Array.from({ length: 57 }, (_, i) => [20 + i * 5, 120 + 12 * Math.sin((i / 8) * Math.PI)] as Pt);
        d.path(wave, { role: 'accent', stroke: 3, at: 1.2, dur: 1 });
        for (let i = 0; i < 7; i++) {
          const x = 20 + i * 40;
          d.path(arc([x + 20, 190], 20, 180, 360, 12), { role: 'primary', stroke: 3, at: 2.4 + i * 0.1, dur: 0.2 });
          d.line([x + 20, 190], [x + 20, 170], { role: 'accent', stroke: 3, at: 2.5 + i * 0.1, dur: 0.1 });
        }
        d.line([20, 190], [300, 190], { role: 'primary', stroke: 3, at: 2.4 });
        label(d, [160, 84], bi('straight', 'सीधी'), 0.8, { size: 12 });
        label(d, [160, 150], bi('curved', 'घुमावदार'), 1.8, { size: 12, role: 'accent' });
        label(d, [160, 212], bi('both', 'दोनों'), 2.8, { size: 12 });
      },
      ['border', 'pattern', 'straight', 'curve'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'rangoli', title: bi('Rangoli', 'रंगोली'), ref: '5' },
  { id: 'rectangles', title: bi('Rectangles', 'आयत'), ref: '5' },
  { id: 'squares', title: bi('Squares', 'वर्ग'), ref: '5' },
  { id: 'corners', title: bi('Square corners', 'वर्ग-कोने'), ref: '5' },
  { id: 'triangles', title: bi('Triangles', 'त्रिभुज'), ref: '5' },
  { id: 'circles', title: bi('Circles', 'वृत्त'), ref: '5' },
  { id: 'compare', title: bi('Same and different', 'समान और अलग'), ref: '5' },
];

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 5,
  topicId: 'class3.maths.5',
  title: chapterTitle(3, 'maths', 5),
  sections: SECTIONS,
  lessons: [rangoliLesson, boxes, faces, rectangle, square, joinSquares, corners, triangle, circle, compare],
};
