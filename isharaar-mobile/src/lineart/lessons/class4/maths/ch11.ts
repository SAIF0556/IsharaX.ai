/**
 * Picture lessons for Class 4 Maths, chapter 11: Fun with Symmetry (सममिति के साथ आनंद). Book: Maths Mela, demm111.pdf /
 * dhmm111.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch11-`.
 * Test: __tests__/lineart/class4/maths/chapter11.test.ts.
 *
 * Hindi words are the Hindi book's: सममिति, सममित आकृति, सममित रेखा, असममित, दर्पण, प्रतिबिंब, परावर्तन रेखा, छिद्र एवं
 * कट, भुजा, टाइल, दोहराई जाने वाली इकाई, खाली जगह. Every count of lines of symmetry is found in code by testing whether
 * the mirrored shape lands on itself (gen/symmetry.ts); every hole is found by unfolding the cut.
 */
import type { Draw } from '@/lineart/draw';
import { regularPolygon } from '@/lineart/gen/shapes';
import { axisEnds, drawFigure, ellipse, mirrorPts, symmetryAxes, unfoldQuarter, type Figure } from '@/lineart/gen/symmetry';
import { arrow, askAt, askNum, bi, same } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';


/** A figure moved to centre `c` and scaled by `k`. */
export const place = (f: Figure, c: Pt, k: number): Figure => f.map(p => p.map(([x, y]) => [c[0] + x * k, c[1] + y * k] as Pt));
/** How many lines of symmetry a figure has. */
export const lines = (f: Figure): number => symmetryAxes(f).length;

/** Draws a figure at `c` (scale `k`) and, from `at + 0.6`, every line of symmetry as a dashed gold line. */
function withAxes(d: Draw, f: Figure, c: Pt, k: number, at: number, o: { half?: number; fill?: boolean } = {}): void {
  const g = place(f, c, k);
  drawFigure(d, g, { role: 'ink', stroke: 2.5, fill: o.fill === false ? undefined : 'tint', fillOpacity: 0.7, at, dur: 0.4 });
  symmetryAxes(g).forEach((axis, i) => {
    const [a, b] = axisEnds(axis, o.half ?? k * 2.1);
    d.line(a, b, { role: 'accent', stroke: 2, dash: true, at: at + 0.6 + i * 0.3, dur: 0.3 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Shapes (p. 167, 170), in units round (0, 0).

const reg = (n: number, side: number): Pt[] => regularPolygon(n, side, 0, 0).map(([x, y]) => [x, y] as Pt);
export const SHAPES = {
  square: { name: bi('square', 'वर्ग'), fig: [[[-1, -1], [1, -1], [1, 1], [-1, 1]]] as Figure },
  rectangle: { name: bi('rectangle', 'आयत'), fig: [[[-1.5, -0.9], [1.5, -0.9], [1.5, 0.9], [-1.5, 0.9]]] as Figure },
  equal3: { name: bi('triangle, 3 equal sides', 'त्रिभुज, 3 बराबर भुजाएँ'), fig: [reg(3, 2.4)] as Figure },
  equal2: { name: bi('triangle, 2 equal sides', 'त्रिभुज, 2 बराबर भुजाएँ'), fig: [[[0, -1.4], [1, 1], [-1, 1]]] as Figure },
  uneven3: { name: bi('triangle, no equal sides', 'त्रिभुज, कोई भुजा बराबर नहीं'), fig: [[[-1.2, -1], [-1.2, 1], [1.4, 1]]] as Figure },
  kite: { name: bi('kite', 'पतंग'), fig: [[[0, -1.3], [0.9, -0.4], [0, 1.5], [-0.9, -0.4]]] as Figure },
  rhombus: { name: bi('rhombus', 'समचतुर्भुज'), fig: [[[0, -1.4], [1, 0], [0, 1.4], [-1, 0]]] as Figure },
  slanted: { name: bi('parallelogram', 'समांतर चतुर्भुज'), fig: [[[-1, -0.8], [1.6, -0.8], [1, 0.8], [-1.6, 0.8]]] as Figure },
  trapezium: { name: bi('trapezium', 'समलंब'), fig: [[[-0.8, -0.8], [0.8, -0.8], [1.5, 0.8], [-1.5, 0.8]]] as Figure },
  hexagon: { name: bi('hexagon', 'षट्भुज'), fig: [reg(6, 1.2)] as Figure },
} as const;
export type ShapeName = keyof typeof SHAPES;
export const sides = (k: ShapeName): number => SHAPES[k].fig[0]?.length ?? 0;
export const linesOf = (k: ShapeName): number => lines(SHAPES[k].fig);

/** Our own ink blot: a wobbly right half and its mirror image in the fold x = 0. */
const HALF_BLOT: Pt[] = [
  [0, -1.6],
  [0.6, -1.4],
  [0.9, -0.7],
  [1.6, -0.9],
  [1.4, -0.2],
  [0.8, 0.1],
  [1.5, 0.7],
  [1.1, 1.3],
  [0.4, 1],
  [0, 1.5],
];
const mirrorX = (pts: readonly Pt[]): Pt[] => mirrorPts(pts, [0, -1], [0, 1]);
export const BLOT: Figure = [[...HALF_BLOT, ...mirrorX(HALF_BLOT.slice(1, -1)).reverse()]];
/** A paper plane seen from above (Fig. 8). */
export const PLANE: Figure = [
  [
    [0, -2],
    [1.6, 1.2],
    [0.3, 0.8],
    [0, 1.4],
    [-0.3, 0.8],
    [-1.6, 1.2],
  ],
];
/** A butterfly: two wings each side, mirrored in the body. */
export const BUTTERFLY: Figure = [ellipse([0.9, -0.5], 0.9, 0.55, 30, 16), ellipse([0.7, 0.6], 0.6, 0.4, -30, 16), ellipse([-0.9, -0.5], 0.9, 0.55, 150, 16), ellipse([-0.7, 0.6], 0.6, 0.4, 210, 16), ellipse([0, 0], 0.12, 0.9, 0, 12)];

const lineLesson: Lesson = {
  id: 'c4-maths-ch11-lines',
  section: 'fold',
  title: bi('The line of symmetry', 'सममित रेखा'),
  steps: [
    step(
      'ink',
      bi('Fold a paper, put drops of colour on the fold and press. Open it: both halves match. The fold is the line of symmetry.', 'कागज मोड़ो, मोड़ पर रंग की बूँदें डालो और दबाओ। खोलो: दोनों आधे भाग मिलते हैं। मोड़ ही सममित रेखा है।'),
      d => {
        d.rect([60, 30], [260, 200], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.4, at: 0.1 });
        const g = place(BLOT, [160, 115], 48);
        drawFigure(d, g, { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 0.6, dur: 0.6 });
        d.line([160, 30], [160, 200], { role: 'accent', stroke: 2.5, dash: true, at: 1.6 });
        d.text([160, 222], bi(`lines of symmetry: ${lines(BLOT)}`, `सममित रेखाएँ: ${lines(BLOT)}`), { size: 15, role: 'accent', at: 2 });
      },
      ['symmetry', 'paper'],
    ),
    step(
      'plane',
      bi(`A paper plane has ${lines(PLANE)} line of symmetry, down its middle. A mirror on that line shows the other half the same.`, `कागज के विमान में बीच से ${lines(PLANE)} सममित रेखा है। उस रेखा पर दर्पण रखो तो दूसरा आधा भाग वैसा ही दिखता है।`),
      d => {
        withAxes(d, PLANE, [160, 104], 44, 0.2, { half: 68 });
        d.text([160, 222], bi(`lines of symmetry: ${lines(PLANE)}`, `सममित रेखाएँ: ${lines(PLANE)}`), { size: 15, role: 'accent', at: 1.4 });
      },
      ['aeroplane', 'line of symmetry'],
      askNum(bi('How many lines of symmetry does the paper plane have?', 'कागज के विमान में कितनी सममित रेखाएँ हैं?'), lines(PLANE), [2, 0], 0, bi('Only the middle line makes two halves that match.', 'केवल बीच की रेखा से दोनों आधे भाग मिलते हैं।')),
    ),
    step(
      'nature',
      bi('A butterfly and many leaves are symmetrical too. Look for the line that makes two matching halves.', 'तितली और कई पत्तियाँ भी सममित होती हैं। वह रेखा खोजो जिससे दो मिलते हुए आधे भाग बनें।'),
      d => {
        withAxes(d, BUTTERFLY, [96, 112], 44, 0.2, { half: 80 });
        const leaf: Figure = [[[0, -1.6], [0.5, -1], [0.7, 0], [0.5, 0.9], [0, 1.6], [-0.5, 0.9], [-0.7, 0], [-0.5, -1]]];
        withAxes(d, leaf, [236, 112], 48, 1.4, { half: 82 });
        d.text([96, 214], bi('butterfly', 'तितली'), { size: 14, at: 1 });
        d.text([236, 214], bi('leaf', 'पत्ती'), { size: 14, at: 2 });
      },
      ['butterfly', 'leaf'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Holes and cuts (p. 166): Rani folds a square twice, cuts the open corner and two notches on the folds.

export const RANI = { half: 60, corner: 22, notch: { from: 16, size: 14, depth: 10 } } as const;
const R = RANI;
/** The opened outline: the corner cut repeated in the four corners. */
export const raniOutline = (c: Pt): Pt[] =>
  unfoldQuarter(c, [
    [0, R.half],
    [R.half - R.corner, R.half],
    [R.half, R.half - R.corner],
    [R.half, 0],
  ]);
/** The opened holes: each notch on a fold becomes a hole across that fold, then the other fold doubles it. */
export function raniHoles(c: Pt): Pt[][] {
  const { from, size, depth } = R.notch;
  const box = (x0: number, y0: number, x1: number, y1: number): Pt[] => [
    [c[0] + x0, c[1] + y0],
    [c[0] + x1, c[1] + y0],
    [c[0] + x1, c[1] + y1],
    [c[0] + x0, c[1] + y1],
  ];
  return [box(-depth, from, depth, from + size), box(-depth, -from - size, depth, -from), box(from, -depth, from + size, depth), box(-from - size, -depth, -from, depth)];
}
/** One straight cut across the folded centre corner, `t` from it on both folds: the hole when opened. */
export const centreHole = (c: Pt, t: number): Pt[] => [
  [c[0], c[1] - t],
  [c[0] + t, c[1]],
  [c[0], c[1] + t],
  [c[0] - t, c[1]],
];

const holes: Lesson = {
  id: 'c4-maths-ch11-holes-cuts',
  section: 'fold',
  title: bi('Holes and cuts', 'छिद्र एवं कट'),
  steps: [
    step(
      'fold',
      bi('Rani folds a square paper in half, and then in half again. Now it has 4 layers.', 'रानी वर्गाकार कागज को आधा मोड़ती है, फिर दोबारा आधा। अब उसमें 4 परतें हैं।'),
      d => {
        d.rect([14, 70], [94, 150], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.1 });
        d.line([54, 70], [54, 150], { role: 'accent', stroke: 2, dash: true, at: 0.5 });
        arrow(d, [100, 110], [124, 110], { role: 'ink', stroke: 2, at: 0.8 });
        d.rect([130, 70], [170, 150], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 1 });
        d.line([130, 110], [170, 110], { role: 'accent', stroke: 2, dash: true, at: 1.4 });
        arrow(d, [176, 110], [200, 110], { role: 'ink', stroke: 2, at: 1.7 });
        d.rect([210, 90], [250, 130], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 1.9 });
        d.text([54, 176], bi('square', 'वर्ग'), { size: 13, at: 0.3 });
        d.text([150, 176], bi('fold 1', 'मोड़ 1'), { size: 13, at: 1.1 });
        d.text([230, 156], bi('fold 2', 'मोड़ 2'), { size: 13, at: 2 });
      },
      ['paper', 'half'],
    ),
    step(
      'cut',
      bi('She cuts off the open corner and cuts a small square out of each folded side.', 'वह खुला कोना काट देती है और मुड़ी हुई दोनों भुजाओं से एक-एक छोटा वर्ग काटती है।'),
      d => {
        const o: Pt = [110, 50];
        const k = 2;
        const { from, size, depth } = R.notch;
        const q: Pt[] = [
          [0, 0],
          [0, from],
          [depth, from],
          [depth, from + size],
          [0, from + size],
          [0, R.half],
          [R.half - R.corner, R.half],
          [R.half, R.half - R.corner],
          [R.half, 0],
          [from + size, 0],
          [from + size, depth],
          [from, depth],
          [from, 0],
        ];
        d.poly(
          q.map(([u, v]) => [o[0] + u * k, o[1] + v * k] as Pt),
          { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.2, dur: 0.8 },
        );
        d.line([o[0], o[1]], [o[0], o[1] + R.half * k], { role: 'accent', stroke: 3, dash: true, at: 1.2 });
        d.line([o[0], o[1]], [o[0] + R.half * k, o[1]], { role: 'accent', stroke: 3, dash: true, at: 1.2 });
        d.text([o[0] - 8, o[1] + R.half + 4], bi('fold', 'मोड़'), { size: 13, role: 'accent', at: 1.4, anchor: 'end' });
        d.text([o[0] + R.half, o[1] - 10], bi('fold', 'मोड़'), { size: 13, role: 'accent', at: 1.4 });
      },
      ['cut', 'corner'],
    ),
    step(
      'open',
      bi(`Open it: the corner cut shows in all 4 corners, and the ${raniHoles([0, 0]).length / 2} cuts become ${raniHoles([0, 0]).length} holes.`, `खोलो: कोने का कट चारों कोनों में दिखता है, और ${raniHoles([0, 0]).length / 2} कट ${raniHoles([0, 0]).length} छिद्र बन जाते हैं।`),
      d => {
        const c: Pt = [160, 112];
        const k = 1.5;
        const scale = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k] as Pt);
        d.poly(scale(raniOutline(c)), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.2, dur: 0.6 });
        raniHoles(c).forEach((h, i) => d.poly(scale(h), { role: 'ink', stroke: 2, fill: 'glow', fillOpacity: 0.9, at: 1 + i * 0.3, dur: 0.2 }));
        d.line([c[0], c[1] - 95], [c[0], c[1] + 95], { role: 'accent', stroke: 1.5, dash: true, at: 2.4 });
        d.line([c[0] - 95, c[1]], [c[0] + 95, c[1]], { role: 'accent', stroke: 1.5, dash: true, at: 2.4 });
      },
      ['paper', 'symmetry'],
      askNum(bi('Rani made 2 cuts on the folds. How many holes are there when she opens it?', 'रानी ने मोड़ों पर 2 कट लगाए। खोलने पर कितने छिद्र होंगे?'), raniHoles([0, 0]).length, [2, 8], 1, bi('Each cut is on a fold, so it opens into 2 holes: 2 × 2 = 4.', 'हर कट एक मोड़ पर है, तो खुलकर 2 छिद्र: 2 × 2 = 4।')),
    ),
    step(
      'centre',
      bi(`For a square hole in the middle, fold twice and make 1 straight cut across the folded corner. The hole has ${lines([centreHole([0, 0], 1)])} lines of symmetry.`, `बीच में वर्गाकार छिद्र के लिए दो बार मोड़ो और मुड़े कोने पर 1 सीधा कट लगाओ। छिद्र में ${lines([centreHole([0, 0], 1)])} सममित रेखाएँ हैं।`),
      d => {
        d.rect([30, 70], [90, 130], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.1 });
        d.line([30, 92], [52, 70], { role: 'accent', stroke: 3, at: 0.6 });
        d.text([60, 156], bi('1 cut', '1 कट'), { size: 13, role: 'accent', at: 0.8 });
        arrow(d, [104, 100], [140, 100], { role: 'ink', stroke: 2, at: 1 });
        const c: Pt = [228, 100];
        d.rect([c[0] - 70, c[1] - 70], [c[0] + 70, c[1] + 70], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 1.2 });
        withAxes(d, [centreHole([0, 0], 1)], c, 26, 1.6, { half: 66, fill: false });
      },
      ['square', 'cut'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Games with a mirror (p. 168-169).

/** Shape A is two squares in a row. A mirror stood `m` squares from its left end shows 2 × m squares (up to 4). */
export const squaresSeen = (m: number): number => 2 * Math.min(m, 2);
export const MIRROR_SPOTS = [0.5, 1, 1.5, 2] as const;

function mirrorSquares(d: Draw, m: number, y: number, at: number, show = true, s = 28, x0 = 40): void {
  for (let i = 0; i < 2; i++) d.rect([x0 + i * s, y], [x0 + (i + 1) * s, y + s], { role: 'ink', stroke: 1.5, dash: true, at, dur: 0.2 });
  const mx = x0 + m * s;
  d.rect([x0, y], [mx, y + s], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.1, dur: 0.2 });
  if (m > 1) d.line([x0 + s, y], [x0 + s, y + s], { role: 'ink', stroke: 2, at: at + 0.1 });
  d.line([mx, y - 10], [mx, y + s + 10], { role: 'accent', stroke: 4, at: at + 0.3 });
  if (show) {
    d.rect([mx, y], [mx + Math.min(m, 2) * s, y + s], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.2, at: at + 0.6, dur: 0.3 });
    const n = squaresSeen(m);
    d.text([290, y + 20], bi(`${n} square${n === 1 ? '' : 's'}`, `${n} वर्ग`), { size: 14, role: 'primary', at: at + 0.8, anchor: 'end' });
  }
}

const mirrorSquaresLesson: Lesson = {
  id: 'c4-maths-ch11-mirror-squares',
  section: 'mirror',
  title: bi('Where is the mirror?', 'दर्पण कहाँ है?'),
  steps: [
    step(
      'how',
      bi('Shape A is 2 squares. Stand a mirror after 1 square: you see that square and its reflection, so 2 squares.', 'आकृति A में 2 वर्ग हैं। 1 वर्ग के बाद दर्पण खड़ा करो: वह वर्ग और उसका प्रतिबिंब, तो 2 वर्ग दिखते हैं।'),
      d => {
        d.text([54, 60], 'A', { size: 16, at: 0.1 });
        mirrorSquares(d, 1, 90, 0.2);
        d.text([96, 160], bi('mirror', 'दर्पण'), { size: 13, role: 'accent', at: 0.8 });
        d.text([160, 204], bi('dashed: behind the mirror, not seen', 'डैश वाला भाग: दर्पण के पीछे, नहीं दिखता'), { size: 13, at: 1.4 });
      },
      ['mirror', 'reflection'],
    ),
    step(
      'spots',
      bi(`Move the mirror: after half a square you see ${squaresSeen(0.5)} square, after 1½ squares ${squaresSeen(1.5)}, at the end ${squaresSeen(2)}.`, `दर्पण खिसकाओ: आधे वर्ग के बाद ${squaresSeen(0.5)} वर्ग, 1½ वर्ग के बाद ${squaresSeen(1.5)}, अंत में ${squaresSeen(2)} वर्ग दिखते हैं।`),
      d => MIRROR_SPOTS.forEach((m, i) => mirrorSquares(d, m, 20 + i * 52, 0.2 + i * 0.8)),
      ['mirror', 'square'],
      askNum(bi('Where the mirror stands after 1½ squares, how many squares do you see?', 'दर्पण 1½ वर्ग के बाद हो तो कितने वर्ग दिखेंगे?'), squaresSeen(1.5), [2, 4], 2, bi('1½ squares in front and 1½ in the mirror: 3 squares.', '1½ वर्ग सामने और 1½ दर्पण में: 3 वर्ग।')),
    ),
  ],
};

/** Digits drawn with 7 straight bars (a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle). */
const SEGS: Record<number, string> = { 0: 'abcdef', 1: 'm', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const SIDE_FLIP: Record<string, string> = { a: 'a', b: 'f', c: 'e', d: 'd', e: 'c', f: 'b', g: 'g', m: 'm' };
const BELOW_FLIP: Record<string, string> = { a: 'd', b: 'c', c: 'b', d: 'a', e: 'f', f: 'e', g: 'g', m: 'm' };
const flipSegs = (s: string, map: Record<string, string>): string =>
  s
    .split('')
    .map(ch => map[ch] ?? ch)
    .sort()
    .join('');
const norm = (s: string): string => s.split('').sort().join('');
/**
 * A digit in the mirror: itself if its bars land on themselves, otherwise null. (In bars a mirrored 2 looks like a 5,
 * but in print it is a back-to-front 2, so only digits that match themselves count.)
 */
const mirrorDigit = (dg: number, where: 'side' | 'below'): number | null => (flipSegs(SEGS[dg] ?? '', where === 'side' ? SIDE_FLIP : BELOW_FLIP) === norm(SEGS[dg] ?? '') ? dg : null);
/** What a number shows in a mirror at its side (order reverses) or below it (order stays); null if not a number. */
export function inMirror(n: number, where: 'side' | 'below'): number | null {
  const digits = String(n).split('').map(Number);
  const order = where === 'side' ? [...digits].reverse() : digits;
  const out = order.map(dg => mirrorDigit(dg, where));
  return out.some(v => v === null) ? null : Number(out.join(''));
}
export const sameInMirror = (n: number, where: 'side' | 'below'): boolean => inMirror(n, where) === n;
export const sameDigits = (where: 'side' | 'below'): number[] => Array.from({ length: 10 }, (_, i) => i).filter(i => sameInMirror(i, where));
/** 4-digit numbers that read the same in the mirror. */
export const fourDigitSame = (where: 'side' | 'below'): number[] => Array.from({ length: 9000 }, (_, i) => i + 1000).filter(n => sameInMirror(n, where));
/** The 3-digit number nearest to 120 that reads the same in the mirror. */
export const guessNear120 = (where: 'side' | 'below'): number =>
  Array.from({ length: 900 }, (_, i) => i + 100)
    .filter(n => sameInMirror(n, where))
    .sort((a, b) => Math.abs(a - 120) - Math.abs(b - 120) || a - b)[0] ?? 0;

/** Draws a 7-bar digit in a box w × h with its top-left at (x, y); `flip` draws its mirror image. */
function sevenSeg(d: Draw, digit: number, x: number, y: number, w: number, h: number, at: number, flip?: 'side' | 'below', role: 'ink' | 'primary' = 'ink'): void {
  let segs = SEGS[digit] ?? '';
  if (flip) segs = flipSegs(segs, flip === 'side' ? SIDE_FLIP : BELOW_FLIP);
  const P: Record<string, [Pt, Pt]> = {
    a: [[x, y], [x + w, y]],
    b: [[x + w, y], [x + w, y + h / 2]],
    c: [[x + w, y + h / 2], [x + w, y + h]],
    d: [[x, y + h], [x + w, y + h]],
    e: [[x, y + h / 2], [x, y + h]],
    f: [[x, y], [x, y + h / 2]],
    g: [[x, y + h / 2], [x + w, y + h / 2]],
    m: [[x + w / 2, y], [x + w / 2, y + h]],
  };
  segs.split('').forEach(sg => {
    const seg = P[sg];
    if (seg) d.line(seg[0], seg[1], { role, stroke: 3.5, at, dur: 0.15 });
  });
}

function numberWithMirror(d: Draw, n: number, where: 'side' | 'below', cx: number, cy: number, at: number): void {
  const w = 14;
  const h = 26;
  const gap = 8;
  const digits = String(n).split('').map(Number);
  const width = digits.length * w + (digits.length - 1) * gap;
  if (where === 'below') {
    const x0 = cx - width / 2;
    digits.forEach((dg, i) => sevenSeg(d, dg, x0 + i * (w + gap), cy - h - 6, w, h, at));
    d.line([x0 - 10, cy], [x0 + width + 10, cy], { role: 'accent', stroke: 3, at: at + 0.3 });
    digits.forEach((dg, i) => sevenSeg(d, dg, x0 + i * (w + gap), cy + 6, w, h, at + 0.6, 'below', 'primary'));
  } else {
    const x0 = cx - width - 10;
    digits.forEach((dg, i) => sevenSeg(d, dg, x0 + i * (w + gap), cy - h / 2, w, h, at));
    d.line([cx, cy - h / 2 - 10], [cx, cy + h / 2 + 10], { role: 'accent', stroke: 3, at: at + 0.3 });
    [...digits].reverse().forEach((dg, i) => sevenSeg(d, dg, cx + 10 + i * (w + gap), cy - h / 2, w, h, at + 0.6, 'side', 'primary'));
  }
}

const mirrorNumbers: Lesson = {
  id: 'c4-maths-ch11-mirror-numbers',
  section: 'mirror',
  title: bi('Numbers in a mirror', 'दर्पण में संख्याएँ'),
  steps: [
    step(
      'digits',
      bi(`With a mirror at the side, only ${sameDigits('side').join(', ')} look the same. With a mirror below, ${sameDigits('below').join(', ')} do.`, `दर्पण बगल में हो तो केवल ${sameDigits('side').join(', ')} वैसे ही दिखते हैं। दर्पण नीचे हो तो ${sameDigits('below').join(', ')}।`),
      d => {
        d.text([80, 30], bi('mirror at the side', 'दर्पण बगल में'), { size: 13, at: 0.1 });
        d.text([240, 30], bi('mirror below', 'दर्पण नीचे'), { size: 13, at: 0.1 });
        [0, 1, 8, 3].forEach((dg, i) => {
          const y = 52 + i * 42;
          sevenSeg(d, dg, 50, y, 14, 26, 0.3 + i * 0.4);
          d.line([76, y - 4], [76, y + 30], { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.4 });
          sevenSeg(d, dg, 88, y, 14, 26, 0.6 + i * 0.4, 'side', sameInMirror(dg, 'side') ? 'primary' : 'ink');
          d.text([122, y + 20], sameInMirror(dg, 'side') ? bi('same', 'वही') : bi('not', 'नहीं'), { size: 12, at: 0.7 + i * 0.4, anchor: 'start' });
        });
        [0, 1, 8, 3].forEach((dg, i) => {
          const x = 196 + i * 30;
          sevenSeg(d, dg, x, 60, 14, 26, 2 + i * 0.3);
          d.line([x - 4, 92], [x + 18, 92], { role: 'accent', stroke: 2.5, at: 2.1 + i * 0.3 });
          sevenSeg(d, dg, x, 98, 14, 26, 2.3 + i * 0.3, 'below', 'primary');
        });
        d.text([240, 150], bi('all 4 the same', 'चारों वही'), { size: 12, at: 3.4 });
      },
      ['digit', 'mirror image'],
    ),
    step(
      'which',
      bi(`181 looks the same in both mirrors. 686 does not: its 6s turn the wrong way.`, `181 दोनों दर्पणों में वैसी ही दिखती है। 686 नहीं: उसके 6 उलटे दिखते हैं।`),
      d => {
        numberWithMirror(d, 181, 'below', 90, 80, 0.2);
        numberWithMirror(d, 181, 'side', 250, 70, 1);
        numberWithMirror(d, 686, 'side', 250, 160, 1.8);
        d.text([90, 160], bi(`181: ${sameInMirror(181, 'below') ? 'same' : 'not same'}`, `181: ${sameInMirror(181, 'below') ? 'वही' : 'अलग'}`), { size: 13, role: 'primary', at: 2.4 });
        d.text([250, 208], bi(`686: ${sameInMirror(686, 'side') ? 'same' : 'not same'}`, `686: ${sameInMirror(686, 'side') ? 'वही' : 'अलग'}`), { size: 13, at: 2.6 });
      },
      ['number', 'mirror'],
      askAt(bi('Which number looks the same in a mirror at its side?', 'बगल के दर्पण में कौन-सी संख्या वैसी ही दिखती है?'), same('181'), [same('686'), same('123')], 0, bi('181 is made of 1 and 8 and reads the same both ways.', '181 में 1 और 8 हैं, और यह दोनों ओर से एक जैसी पढ़ी जाती है।')),
    ),
    step(
      'four-digit',
      bi(`4-digit numbers the same in a side mirror use 0, 1, 8 and read the same both ways: ${fourDigitSame('side').join(', ')}.`, `बगल के दर्पण में वैसी ही 4-अंकीय संख्याएँ 0, 1, 8 से बनती हैं और दोनों ओर से एक जैसी: ${fourDigitSame('side').join(', ')}।`),
      d => {
        [1001, 1881, 8008].forEach((n, i) => numberWithMirror(d, n, 'side', 170, 50 + i * 64, 0.2 + i * 0.8));
      },
      ['number', 'same'],
    ),
    step(
      'guess',
      bi(`Guess my number: 3 digits, near 120, the same in the mirror. With the mirror below: ${guessNear120('below')}. At the side: ${guessNear120('side')}.`, `मेरी संख्या बूझो: 3 अंक, 120 के पास, दर्पण में वही। दर्पण नीचे हो तो: ${guessNear120('below')}। बगल में: ${guessNear120('side')}।`),
      d => {
        numberWithMirror(d, guessNear120('below'), 'below', 90, 100, 0.2);
        numberWithMirror(d, guessNear120('side'), 'side', 240, 100, 1.2);
        d.text([90, 170], bi('mirror below', 'दर्पण नीचे'), { size: 13, role: 'accent', at: 0.8 });
        d.text([240, 170], bi('mirror at the side', 'दर्पण बगल में'), { size: 13, role: 'accent', at: 1.8 });
      },
      ['number', 'mirror'],
      askNum(bi('A 3-digit number near 120 looks the same with a mirror below it. Which?', '120 के पास की 3-अंकीय संख्या, नीचे दर्पण में वैसी ही। कौन-सी?'), guessNear120('below'), [120, 112], 1, bi('118 uses only 1 and 8, which look the same upside down in a mirror.', '118 में केवल 1 और 8 हैं, जो नीचे के दर्पण में वैसे ही दिखते हैं।')),
    ),
  ],
};

/** Capital letters that look the same in a mirror at their side (in plain print). */
export const SIDE_LETTERS = 'AHIMOTUVWXY';
export const readsSameInSideMirror = (w: string): boolean => w.split('').every(ch => SIDE_LETTERS.includes(ch)) && w === w.split('').reverse().join('');

const mirrorWords: Lesson = {
  id: 'c4-maths-ch11-mirror-words',
  section: 'mirror',
  title: bi('Letters and words in a mirror', 'दर्पण में अक्षर और शब्द'),
  steps: [
    step(
      'letters',
      bi('A, H, M, O, T, U, V, W and Y have a line of symmetry down the middle. In a side mirror they look the same.', 'A, H, M, O, T, U, V, W और Y के बीच से सममित रेखा जाती है। बगल के दर्पण में ये वैसे ही दिखते हैं।'),
      d => {
        const show = 'AHMOTUVWY'.split('');
        show.forEach((ch, i) => {
          const x = 26 + i * 33;
          d.text([x, 90], ch, { size: 26, at: 0.2 + i * 0.15 });
          d.line([x, 58], [x, 100], { role: 'accent', stroke: 1.5, dash: true, at: 0.4 + i * 0.15 });
        });
        'BCDEKR'.split('').forEach((ch, i) => d.text([60 + i * 40, 170], ch, { size: 26, role: 'primary', at: 2 + i * 0.15 }));
        d.text([160, 204], bi('these change in a side mirror', 'ये बगल के दर्पण में बदल जाते हैं'), { size: 13, at: 3 });
      },
      ['letter', 'line of symmetry'],
    ),
    step(
      'wow',
      bi(`WOW reads the same in a side mirror: its letters are symmetrical and it reads the same backwards. CAT does not.`, `WOW बगल के दर्पण में वैसा ही पढ़ा जाता है: इसके अक्षर सममित हैं और उलटे क्रम में भी वही। CAT नहीं।`),
      d => {
        d.text([110, 90], 'WOW', { size: 30, at: 0.2 });
        d.line([160, 56], [160, 104], { role: 'accent', stroke: 3, at: 0.6 });
        d.text([210, 90], 'WOW', { size: 30, role: 'primary', at: 1 });
        d.text([160, 140], bi(`WOW: ${readsSameInSideMirror('WOW') ? 'same' : 'changes'}`, `WOW: ${readsSameInSideMirror('WOW') ? 'वही' : 'बदलता है'}`), { size: 15, role: 'primary', at: 1.4 });
        d.text([160, 170], bi(`CAT: ${readsSameInSideMirror('CAT') ? 'same' : 'changes'}`, `CAT: ${readsSameInSideMirror('CAT') ? 'वही' : 'बदलता है'}`), { size: 15, at: 1.8 });
      },
      ['word', 'mirror'],
      askAt(bi('Which word reads the same in a side mirror?', 'कौन-सा शब्द बगल के दर्पण में वैसा ही पढ़ा जाता है?'), same('MOM'), [same('CAN'), same('PAT')], 2, bi('M and O are symmetrical, and MOM reads the same backwards.', 'M और O सममित हैं, और MOM उलटा भी वही है।')),
    ),
    step(
      'ambulance',
      bi('On an ambulance the word is written in mirror writing. A driver in front sees it the right way in the rear-view mirror.', 'एंबुलेंस पर शब्द दर्पण-लिपि में लिखा होता है। आगे वाला चालक पीछे देखने वाले दर्पण में उसे सीधा पढ़ता है।'),
      d => {
        d.rect([20, 60], [140, 160], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.2 });
        d.text([80, 54], bi('ambulance', 'एंबुलेंस'), { size: 13, at: 0.3 });
        d.text([80, 112], bi('mirror writing', 'दर्पण-लिपि'), { size: 13, role: 'accent', at: 0.6 });
        arrow(d, [148, 110], [190, 110], { role: 'ink', stroke: 2, at: 1 });
        d.rect([196, 84], [304, 136], { role: 'ink', stroke: 3, at: 1.2 });
        d.text([250, 116], 'AMBULANCE', { size: 13, role: 'primary', at: 1.6 });
        d.text([250, 158], bi('in the driver’s mirror', 'चालक के दर्पण में'), { size: 13, at: 1.8 });
      },
      ['ambulance', 'rear view mirror'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Shapes and their lines of symmetry (p. 167, 170).

function shapeRow(d: Draw, keys: readonly ShapeName[], at: number): void {
  keys.forEach((k, i) => {
    const cx = 54 + i * 106;
    withAxes(d, SHAPES[k].fig, [cx, 92], 24, at + i * 1, { half: 50 });
    d.text([cx, 158], bi(`${sides(k)} sides`, `${sides(k)} भुजाएँ`), { size: 13, at: at + i * 1 + 0.3 });
    d.text([cx, 180], bi(`${linesOf(k)} line${linesOf(k) === 1 ? '' : 's'}`, `${linesOf(k)} ${linesOf(k) === 1 ? 'रेखा' : 'रेखाएँ'}`), { size: 13, role: 'accent', at: at + i * 1 + 0.6 });
  });
}

const shapesLesson: Lesson = {
  id: 'c4-maths-ch11-shapes',
  section: 'shapes',
  title: bi('Sides and lines of symmetry', 'भुजाएँ और सममित रेखाएँ'),
  steps: [
    step(
      'four-sides',
      bi(`A square has ${linesOf('square')} lines of symmetry, a rectangle ${linesOf('rectangle')}. A parallelogram has ${linesOf('slanted')}: no fold makes its halves match.`, `वर्ग में ${linesOf('square')} सममित रेखाएँ, आयत में ${linesOf('rectangle')}। समांतर चतुर्भुज में ${linesOf('slanted')}: किसी मोड़ से आधे भाग नहीं मिलते।`),
      d => shapeRow(d, ['square', 'rectangle', 'slanted'], 0.2),
      ['square', 'rectangle'],
      askNum(bi('How many lines of symmetry does a rectangle have?', 'आयत में कितनी सममित रेखाएँ होती हैं?'), linesOf('rectangle'), [4, 1], 0, bi('Fold it top to bottom or side to side. The slanting folds do not match.', 'ऊपर से नीचे या बगल से बगल मोड़ो। तिरछे मोड़ से भाग नहीं मिलते।')),
    ),
    step(
      'triangles',
      bi(`Triangles: 3 equal sides give ${linesOf('equal3')} lines, 2 equal sides give ${linesOf('equal2')}, no equal sides give ${linesOf('uneven3')}.`, `त्रिभुज: 3 बराबर भुजाएँ तो ${linesOf('equal3')} रेखाएँ, 2 बराबर तो ${linesOf('equal2')}, कोई बराबर नहीं तो ${linesOf('uneven3')}।`),
      d => shapeRow(d, ['equal3', 'equal2', 'uneven3'], 0.2),
      ['triangle', 'side'],
    ),
    step(
      'more',
      bi(`A kite has ${linesOf('kite')} line, a rhombus ${linesOf('rhombus')}, a hexagon with equal sides ${linesOf('hexagon')}.`, `पतंग में ${linesOf('kite')} रेखा, समचतुर्भुज में ${linesOf('rhombus')}, बराबर भुजाओं वाले षट्भुज में ${linesOf('hexagon')}।`),
      d => shapeRow(d, ['kite', 'rhombus', 'hexagon'], 0.2),
      ['kite', 'hexagon'],
      askNum(bi('How many lines of symmetry does a hexagon with equal sides have?', 'बराबर भुजाओं वाले षट्भुज में कितनी सममित रेखाएँ हैं?'), linesOf('hexagon'), [3, 2], 2, bi('3 lines join opposite corners and 3 join the middles of opposite sides.', '3 रेखाएँ आमने-सामने के कोनों को और 3 आमने-सामने की भुजाओं के बीच को जोड़ती हैं।')),
    ),
  ],
};

/** Our own half designs on a dot grid, to be completed in the dashed line x = 0 (units of one grid step). */
export const HALF_HOUSE: Pt[] = [
  [0, -3],
  [3, 0],
  [2, 0],
  [2, 3],
  [0, 3],
];
export const HALF_ARROW: Pt[] = [
  [0, -3],
  [3, 0],
  [1, 0],
  [1, 3],
  [0, 3],
];
/** Completes a half design: the half and its mirror image in x = 0, as one closed outline. */
export const complete = (half: readonly Pt[]): Pt[] => [...half, ...mirrorX(half.slice(1, -1)).reverse()];

function gridDesign(d: Draw, half: readonly Pt[], cx: number, at: number): void {
  const g = 14;
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) d.circle([cx + i * g, 110 + j * g], 1.3, { role: 'grid', fill: 'grid', fillOpacity: 1, stroke: 0.5, at, dur: 0.05 });
  const toPx = (p: Pt): Pt => [cx + p[0] * g, 110 + p[1] * g];
  d.path(half.map(toPx), { role: 'ink', stroke: 3, at: at + 0.4, dur: 0.5 });
  d.line([cx, 46], [cx, 174], { role: 'accent', stroke: 2, dash: true, at: at + 0.3 });
  d.path(mirrorX(half).map(toPx), { role: 'primary', stroke: 3, dash: true, at: at + 1.4, dur: 0.6 });
}

const completeLesson: Lesson = {
  id: 'c4-maths-ch11-complete',
  section: 'shapes',
  title: bi('Complete the design', 'आकृति पूरी करो'),
  steps: [
    step(
      'house',
      bi('Half a house is drawn on the dots. Copy each corner the same number of dots across the line. Now the house is symmetrical.', 'बिंदुओं पर आधा घर बना है। हर कोने को रेखा के उस पार उतने ही बिंदु दूर बनाओ। अब घर सममित है।'),
      d => {
        gridDesign(d, HALF_HOUSE, 160, 0.2);
        d.text([160, 214], bi(`lines of symmetry: ${lines([complete(HALF_HOUSE)])}`, `सममित रेखाएँ: ${lines([complete(HALF_HOUSE)])}`), { size: 14, role: 'accent', at: 2.4 });
      },
      ['symmetry', 'half'],
    ),
    step(
      'arrow',
      bi('Do the same with half an arrow. Each corner is as far from the line on one side as on the other.', 'आधे तीर के साथ भी ऐसा ही करो। हर कोना रेखा से दोनों ओर बराबर दूरी पर है।'),
      d => {
        gridDesign(d, HALF_ARROW, 160, 0.2);
        d.text([160, 214], bi(`lines of symmetry: ${lines([complete(HALF_ARROW)])}`, `सममित रेखाएँ: ${lines([complete(HALF_ARROW)])}`), { size: 14, role: 'accent', at: 2.4 });
      },
      ['line of symmetry', 'equal'],
      askAt(bi('A corner is 3 dots left of the line. Where is its partner?', 'एक कोना रेखा से 3 बिंदु बाईं ओर है। उसका जोड़ीदार कहाँ है?'), bi('3 dots right of the line', 'रेखा से 3 बिंदु दाईं ओर'), [bi('6 dots right of the line', 'रेखा से 6 बिंदु दाईं ओर'), bi('on the line', 'रेखा पर')], 0, bi('A mirror line keeps each point and its partner at the same distance.', 'दर्पण रेखा से हर बिंदु और उसका जोड़ीदार बराबर दूरी पर रहते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Tiling the tiles (p. 170-173).

/** The corner of a regular shape with n sides, in degrees, and how many such corners fill the space round a point. */
export const cornerOf = (n: number): number => 180 - 360 / n;
export const fitRound = (n: number): number | null => (Number.isInteger(360 / cornerOf(n)) ? 360 / cornerOf(n) : null);

/** Copies of a regular n-sided tile with one corner on `p`, side `s`, placed round `p` as many times as fit (or 3). */
function roundPoint(d: Draw, n: number, p: Pt, s: number, at: number): void {
  const corner = cornerOf(n);
  const copies = fitRound(n) ?? Math.floor(360 / corner);
  for (let k = 0; k < copies; k++) {
    const pts: Pt[] = [p];
    let dir = (k * corner * Math.PI) / 180;
    let cur = p;
    for (let i = 1; i < n; i++) {
      cur = [cur[0] + s * Math.cos(dir), cur[1] + s * Math.sin(dir)];
      pts.push(cur);
      dir += (2 * Math.PI) / n;
    }
    d.poly(pts, { role: 'ink', stroke: 2, fill: k % 2 === 0 ? 'tint' : 'primary', fillOpacity: k % 2 === 0 ? 0.8 : 0.25, at: at + k * 0.3, dur: 0.3 });
  }
}

const tiles: Lesson = {
  id: 'c4-maths-ch11-tiles',
  section: 'tiles',
  title: bi('Tiling the tiles', 'टाइलें लगाना'),
  steps: [
    step(
      'repeat',
      bi('In a tile pattern one tile repeats again and again. The tiles leave no gaps and do not overlap.', 'टाइल के पैटर्न में एक टाइल बार-बार दोहराई जाती है। टाइलों के बीच खाली जगह नहीं रहती और वे एक-दूसरे पर नहीं चढ़तीं।'),
      d => {
        const w = 48;
        const h = 24;
        for (let r = 0; r < 6; r++) {
          for (let c = -1; c < 7; c++) {
            const x0 = 16 + c * w + (r % 2) * (w / 2);
            const xa = Math.max(16, x0);
            const xb = Math.min(304, x0 + w);
            if (xb - xa < 4) continue;
            const hot = r === 2 && c === 2;
            d.rect([xa, 40 + r * h], [xb, 40 + (r + 1) * h], { role: hot ? 'accent' : 'ink', stroke: hot ? 3.5 : 1.5, fill: hot ? 'glow' : 'tint', fillOpacity: hot ? 0.6 : 0.5, at: 0.2 + r * 0.3, dur: 0.2 });
          }
        }
        d.text([160, 208], bi('the repeating tile has a thick edge', 'दोहराई जाने वाली टाइल का किनारा मोटा है'), { size: 13, role: 'accent', at: 2.4 });
      },
      ['pattern', 'floor'],
    ),
    step(
      'round-a-point',
      bi(`Round one point fit ${fitRound(3)} triangles, ${fitRound(4)} squares or ${fitRound(6)} hexagons. Pentagons leave a gap.`, `एक बिंदु के चारों ओर ${fitRound(3)} त्रिभुज, ${fitRound(4)} वर्ग या ${fitRound(6)} षट्भुज आते हैं। पंचभुज से खाली जगह बचती है।`),
      d => {
        const panels: Array<[number, Pt, number]> = [
          [3, [46, 96], 30],
          [4, [124, 96], 28],
          [5, [202, 106], 24],
          [6, [280, 96], 18],
        ];
        panels.forEach(([n, p, s], i) => {
          roundPoint(d, n, p, s, 0.2 + i * 1.2);
          const f = fitRound(n);
          d.text([p[0], 178], f === null ? bi('gap', 'खाली जगह') : bi(`${f} fit`, `${f} आए`), { size: 13, role: f === null ? 'accent' : 'primary', at: 0.8 + i * 1.2 });
        });
      },
      ['triangle', 'hexagon'],
      askNum(bi('How many squares fit round one point?', 'एक बिंदु के चारों ओर कितने वर्ग आते हैं?'), fitRound(4) ?? 0, [3, 6], 1, bi('4 square corners make a full turn round the point.', 'वर्ग के 4 कोने मिलकर बिंदु का पूरा चक्कर बनाते हैं।')),
    ),
    step(
      'cut-slide',
      bi('Make your own tile: cut a piece from the top of a square and slide it to the bottom. The new tiles still fit with no gaps.', 'अपनी टाइल बनाओ: वर्ग के ऊपर से एक टुकड़ा काटकर नीचे खिसका दो। नई टाइलें अब भी बिना खाली जगह के बैठती हैं।'),
      d => {
        const s = 40;
        const tile = (x: number, y: number): Pt[] => [
          [x, y],
          [x + 12, y],
          [x + 20, y + 12],
          [x + 28, y],
          [x + s, y],
          [x + s, y + s],
          [x + 28, y + s],
          [x + 20, y + s + 12],
          [x + 12, y + s],
          [x, y + s],
        ];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) d.poly(tile(60 + c * s, 40 + r * s), { role: 'ink', stroke: 2, fill: (r + c) % 2 === 0 ? 'tint' : 'primary', fillOpacity: (r + c) % 2 === 0 ? 0.8 : 0.25, at: 0.2 + (r * 5 + c) * 0.12, dur: 0.2 });
        d.text([160, 208], bi('cut, slide and tape', 'काटो, खिसकाओ और चिपकाओ'), { size: 14, role: 'accent', at: 2.4 });
      },
      ['wall', 'cut'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'fold', title: bi('Fold and cut', 'मोड़ो और काटो'), ref: '11' },
  { id: 'mirror', title: bi('Games with a mirror', 'दर्पण के साथ खेल'), ref: '11' },
  { id: 'shapes', title: bi('Symmetry in shapes', 'आकृतियों में सममिति'), ref: '11' },
  { id: 'tiles', title: bi('Tiling the tiles', 'टाइलें लगाना'), ref: '11' },
];

export const CHAPTER_11: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 11,
  topicId: 'class4.maths.11',
  title: chapterTitle(4, 'maths', 11),
  sections,
  lessons: [lineLesson, holes, mirrorSquaresLesson, mirrorNumbers, mirrorWords, shapesLesson, completeLesson, tiles],
};

/** For the games: a shape's name. */
export const shapeName = (k: ShapeName): Bi => SHAPES[k].name;
/** For the games: draw a shape with no lines (the child counts them). */
export function drawShape(d: Draw, k: ShapeName, c: Pt, scale: number, at: number): void {
  drawFigure(d, place(SHAPES[k].fig, c, scale), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at, dur: 0.4 });
}
export { mirrorSquares as drawMirrorSquares, sevenSeg as drawDigit };
