/**
 * Picture lessons for Class 5 Maths, chapter 10: Symmetrical Designs (सममितीय अभिकल्पनाएँ). Book: Maths Mela,
 * eemm110.pdf / ehmm110.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch10-`. Test: __tests__/lineart/class5/maths/chapter10.test.ts.
 *
 * Hindi words are the Hindi book's: परावर्तन सममिति, सममिति रेखा, ऊर्ध्वाधर, क्षैतिज, घूर्णन सममिति, घुमाव,
 * फिरकी (पवन-चक्की), अभिकल्पना, अक्षर, अंक, कटआउट, ठप्पा छपाई, लकड़ी का ब्लॉक.
 * Letters and digits are drawn as blocks of square cells, so every line of symmetry and every turn that lands a
 * shape on itself is found by the kit (`symmetryAxes`, `anglesOfSymmetry`), never typed.
 */
import type { Draw } from '@/lineart/draw';
import { polar } from '@/lineart/gen/angles';
import { anglesOfSymmetry, axisEnds, drawFigure, symmetryAxes, turnFigure, type Figure } from '@/lineart/gen/symmetry';
import { T, ask } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Block letters and digits: '#' is a filled cell.

export const LETTERS: Record<string, readonly string[]> = {
  A: [' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  C: [' ####', '#    ', '#    ', '#    ', '#    ', '#    ', ' ####'],
  D: ['#### ', '#   #', '#   #', '#   #', '#   #', '#   #', '#### '],
  E: ['#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  H: ['#   #', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  I: ['#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '#####'],
  K: ['#   #', '#  # ', '# #  ', '##   ', '# #  ', '#  # ', '#   #'],
  M: ['#   #', '## ##', '# # #', '#   #', '#   #', '#   #', '#   #'],
  N: ['#   #', '##  #', '##  #', '# # #', '#  ##', '#  ##', '#   #'],
  O: [' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  S: [' ####', '#    ', '#    ', ' ### ', '    #', '    #', '#### '],
  T: ['#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '  #  '],
  U: ['#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  V: ['#   #', '#   #', '#   #', ' # # ', ' # # ', '  #  ', '  #  '],
  X: ['#   #', '#   #', ' # # ', '  #  ', ' # # ', '#   #', '#   #'],
  Y: ['#   #', '#   #', ' # # ', '  #  ', '  #  ', '  #  ', '  #  '],
  Z: ['#####', '    #', '   # ', '  #  ', ' #   ', '#    ', '#####'],
};

export const DIGITS: readonly (readonly string[])[] = [
  ['###', '# #', '# #', '# #', '###'],
  [' # ', ' # ', ' # ', ' # ', ' # '],
  ['## ', '  #', ' # ', '#  ', '###'],
  ['###', '  #', '###', '  #', '###'],
  ['# #', '# #', '###', '  #', '  #'],
  ['###', '#  ', '## ', '  #', '## '],
  ['###', '#  ', '###', '# #', '###'],
  ['###', '  #', '  #', '  #', '  #'],
  ['###', '# #', '###', '# #', '###'],
  ['###', '# #', '###', '  #', '###'],
];

/** The filled cells of a glyph as unit squares, cell size `s`, top-left corner at (x, y). */
export function cellsFigure(rows: readonly string[], x = 0, y = 0, s = 1): Figure {
  const out: Figure = [];
  rows.forEach((row, r) =>
    row.split('').forEach((ch, c) => {
      if (ch === '#') {
        const x0 = x + c * s;
        const y0 = y + r * s;
        out.push([
          [x0, y0],
          [x0 + s, y0],
          [x0 + s, y0 + s],
          [x0, y0 + s],
        ]);
      }
    }),
  );
  return out;
}

/** A number written in block digits side by side, one blank column between digits. */
export function numberRows(num: string): string[] {
  return [0, 1, 2, 3, 4].map(r =>
    num
      .split('')
      .map(ch => DIGITS[Number(ch)]?.[r] ?? '   ')
      .join(' '),
  );
}

export type LineKind = 'vertical' | 'horizontal';
/** The lines of symmetry of a figure, named vertical or horizontal (others, such as diagonals, are counted too). */
export function lineKinds(f: Figure): { vertical: boolean; horizontal: boolean; count: number } {
  const axes = symmetryAxes(f);
  const dirs = axes.map(([c, b]) => Math.abs(Math.atan2(b[1] - c[1], b[0] - c[0])));
  return {
    vertical: dirs.some(a => Math.abs(a - Math.PI / 2) < 1e-6),
    horizontal: dirs.some(a => a < 1e-6 || Math.abs(a - Math.PI) < 1e-6),
    count: axes.length,
  };
}
/** The smallest turn (as a fraction of a full turn, in degrees) after which a figure looks the same; 360 if none. */
export const smallestTurn = (f: Figure): number => Math.round(anglesOfSymmetry(f)[0] ?? 360);
/** Every turn (whole degrees) after which a figure looks the same, about `c`. */
export const turnsOf = (f: Figure, c: Pt): number[] => anglesOfSymmetry(f, c).map(a => Math.round(a));
export const letterFig = (ch: string): Figure => cellsFigure(LETTERS[ch] ?? []);
export const digitFig = (k: number): Figure => cellsFigure(DIGITS[k] ?? []);

/** Turn names for degrees 90, 180, 270, 360. */
export const TURN_NAME: Record<number, Bi> = {
  90: T('1/4 turn', '1/4 घुमाव'),
  180: T('1/2 turn', '1/2 घुमाव'),
  270: T('3/4 turn', '3/4 घुमाव'),
  360: T('full turn', 'पूर्ण घुमाव'),
};

// ---------------------------------------------------------------------------------------------------
// Drawing.

interface GlyphOpts {
  at?: number;
  role?: Role;
  opacity?: number;
  hideAt?: number;
  turn?: { at: number; deg: number };
  flip?: { at: number; a: Pt; b: Pt };
  dot?: boolean;
}

/** Draws a glyph's cells as filled squares (no outline), optionally turning or folding them, with a marker dot. */
export function drawGlyph(d: Draw, rows: readonly string[], x: number, y: number, s: number, o: GlyphOpts = {}): Figure {
  const f = cellsFigure(rows, x, y, s);
  const c = figureCentreOf(rows, x, y, s);
  const at = o.at ?? d.t;
  const move = o.turn ? { at: o.turn.at, dur: 0.8, rotate: { c, deg: o.turn.deg } } : o.flip ? { at: o.flip.at, dur: 0.8, flip: { a: o.flip.a, b: o.flip.b } } : undefined;
  f.forEach(p => d.poly(p, { role: o.role ?? 'ink', fill: o.role ?? 'ink', fillOpacity: o.opacity ?? 0.8, noStroke: true, at, dur: 0.3, hideAt: o.hideAt, move }));
  if (o.dot) {
    const first = f[0]?.[0] ?? c;
    d.circle([first[0] + s / 2, first[1] + s / 2], Math.max(2.5, s * 0.28), { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move });
  }
  return f;
}

/** The centre of a glyph's box (the turning point). */
export function figureCentreOf(rows: readonly string[], x: number, y: number, s: number): Pt {
  const w = Math.max(...rows.map(r => r.length));
  return [x + (w * s) / 2, y + (rows.length * s) / 2];
}

/** Draws every line of symmetry of `f` as a dashed line, `half` units each side of the centre. */
function drawAxes(d: Draw, f: Figure, half: number, at: number): number {
  const axes = symmetryAxes(f);
  axes.forEach((axis, i) => {
    const [a, b] = axisEnds(axis, half);
    d.line(a, b, { role: 'accent', stroke: 2.5, dash: true, at: at + i * 0.4, dur: 0.4 });
  });
  return axes.length;
}

/** A firki (pinwheel): four blades, each a triangle turned a quarter turn from the last. */
export function firki(c: Pt, r: number): Figure {
  const blade: Pt[] = [c, polar(c, 90, r), polar(c, 45, r * 0.72)];
  return [0, 90, 180, 270].map(a => blade.map(p => turnFigure([[p]], c, a)[0]?.[0] ?? p));
}

// ---------------------------------------------------------------------------------------------------
// Designs (p. 139-141), built from triangles, squares and circles.

const tri = (c: Pt, r: number, dir: number): Pt[] => [polar(c, dir, r), polar(c, dir + 120, r), polar(c, dir + 240, r)];
const circ = (c: Pt, r: number): Pt[] => Array.from({ length: 12 }, (_, i) => polar(c, i * 30, r));

/**
 * The book's design and two changed ones, centred on `c`: (a) triangles above and below point in, a circle on
 * the left, a triangle on the right points out; (b) both side triangles point out; (c) all four arms alike.
 */
export function designs(c: Pt, k = 1): Figure[] {
  const [x, y] = c;
  const centre = circ(c, 12 * k);
  const up = tri([x, y - 40 * k], 16 * k, -90);
  const down = tri([x, y + 40 * k], 16 * k, 90);
  const rightOut = tri([x + 40 * k, y], 16 * k, 0);
  const leftOut = tri([x - 40 * k, y], 16 * k, 180);
  const leftCircle = circ([x - 40 * k, y], 12 * k);
  const upOut = tri([x, y - 40 * k], 16 * k, 90);
  const downOut = tri([x, y + 40 * k], 16 * k, -90);
  return [
    [centre, up, down, leftCircle, rightOut],
    [centre, up, down, leftOut, rightOut],
    [centre, upOut, downOut, leftOut, rightOut],
  ];
}

/** A 2 by 2 square with two shaded cells on a diagonal: the shaded figure (p. 139). */
export const twoByTwo = (x: number, y: number, s: number): Figure => [
  [
    [x, y],
    [x + s, y],
    [x + s, y + s],
    [x, y + s],
  ],
  [
    [x + s, y + s],
    [x + 2 * s, y + s],
    [x + 2 * s, y + 2 * s],
    [x + s, y + 2 * s],
  ],
];

/** A square cut by its two diagonals and two middle lines into 8 triangles; every other one shaded (p. 139). */
export function eightTriangles(c: Pt, h: number): { all: Figure; shaded: Figure } {
  const ring: Pt[] = [
    [c[0] + h, c[1]],
    [c[0] + h, c[1] + h],
    [c[0], c[1] + h],
    [c[0] - h, c[1] + h],
    [c[0] - h, c[1]],
    [c[0] - h, c[1] - h],
    [c[0], c[1] - h],
    [c[0] + h, c[1] - h],
  ];
  const all = ring.map((p, i) => [c, p, ring[(i + 1) % 8] ?? p]);
  return { all, shaded: all.filter((_, i) => i % 2 === 0) };
}

/** Squares-and-triangles designs: both kinds of symmetry, only reflection, only rotational (p. 139-140). */
export function squareTriangle(c: Pt, s: number): Record<'both' | 'reflection' | 'rotational', Figure> {
  const [x, y] = c;
  const h = s / 2;
  const sq: Pt[] = [
    [x - h, y - h],
    [x + h, y - h],
    [x + h, y + h],
    [x - h, y + h],
  ];
  const onSide = (a: Pt, b: Pt, size: number): Pt[] => {
    // An equilateral triangle on a-b, outside the square.
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const nx = (b[1] - a[1]) / size;
    const ny = -(b[0] - a[0]) / size;
    const tip: Pt = [mx + nx * ((size * Math.sqrt(3)) / 2), my + ny * ((size * Math.sqrt(3)) / 2)];
    return [a, tip, b];
  };
  const sides: Array<[Pt, Pt]> = sq.map((p, i) => [p, sq[(i + 1) % 4] ?? p]);
  const both = [sq, ...sides.map(([a, b]) => onSide(a, b, s))];
  const reflection = [sq, onSide(sq[0] ?? c, sq[1] ?? c, s)];
  const rotational = [sq, ...sides.map(([a, b]) => onSide(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], h))];
  return { both, reflection, rotational };
}

/** A curved leaf (not the same on both sides of its middle), and the print made by stamping it 4 times. */
export function leafPrint(c: Pt, r: number): Figure {
  const leaf: Pt[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    leaf.push([c[0] + r * 0.2 + r * 0.8 * t, c[1] - Math.sin(Math.PI * t) * r * 0.28 - t * r * 0.1]);
  }
  for (let i = 7; i >= 1; i--) {
    const t = i / 8;
    leaf.push([c[0] + r * 0.2 + r * 0.8 * t, c[1] + Math.sin(Math.PI * t) * r * 0.12 - t * r * 0.1]);
  }
  return [0, 90, 180, 270].map(a => turnFigure([leaf], c, a)[0] ?? leaf);
}

/** A heart (the same on both sides of its middle), stamped 4 times about `c`. */
export function heartPrint(c: Pt, r: number): Figure {
  const heart: Pt[] = [];
  for (let i = 0; i < 24; i++) {
    const t = (i / 24) * 2 * Math.PI;
    const hx = 16 * Math.sin(t) ** 3;
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    heart.push([c[0] + (hx / 17) * r * 0.42, c[1] - r * 0.55 - (hy / 17) * r * 0.42]);
  }
  return [0, 90, 180, 270].map(a => turnFigure([heart], c, a)[0] ?? heart);
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const S = 9;

const cutoutLesson: Lesson = {
  id: 'c5-maths-ch10-cutout',
  section: 'cutouts',
  title: T('Cut out letters by folding', 'मोड़कर अक्षर काटो'),
  steps: [
    step(
      'half',
      T('A has a vertical line of symmetry. Fold the paper, draw half of A at the fold, cut, and open: the other half appears.', 'A में एक ऊर्ध्वाधर सममिति रेखा है। कागज़ मोड़ो, मोड़ पर A का आधा बनाओ, काटो और खोलो: दूसरा आधा दिख जाता है।'),
      d => {
        const s = 18;
        const x = 160 - 2.5 * s;
        const y = 50;
        d.rect([60, 30], [260, 196], { role: 'grid', stroke: 1.5, at: 0.1 });
        d.line([160, 30], [160, 196], { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        d.text([160, 214], T('fold', 'मोड़'), { size: 13, role: 'accent', at: 0.4 });
        const halfRows = (LETTERS.A ?? []).map(r => `${r.slice(0, 2)}`);
        drawGlyph(d, halfRows, x, y, s, { at: 0.6 });
        const mid = (LETTERS.A ?? []).map(r => (r[2] === '#' ? '#' : ' '));
        mid.forEach((ch, r) => {
          if (ch === '#') d.rect([x + 2 * s, y + r * s], [160, y + (r + 1) * s], { role: 'ink', fill: 'ink', fillOpacity: 0.8, noStroke: true, at: 0.6 });
        });
        drawGlyph(d, halfRows, x, y, s, { at: 1.6, role: 'primary', flip: { at: 1.8, a: [160, 0], b: [160, 240] } });
        mid.forEach((ch, r) => {
          if (ch === '#') d.rect([x + 2 * s, y + r * s], [160, y + (r + 1) * s], { role: 'primary', fill: 'primary', fillOpacity: 0.8, noStroke: true, at: 1.6, move: { at: 1.8, dur: 0.8, flip: { a: [160, 0], b: [160, 240] } } });
        });
      },
      ['letter', 'line of symmetry', 'paper'],
    ),
    step(
      'quarter',
      T('H has two lines of symmetry. Fold the paper into quarters and draw one quarter of H. Open it once, then again.', 'H में दो सममिति रेखाएँ हैं। कागज़ को चौथाई में मोड़ो और H का एक चौथाई बनाओ। एक बार खोलो, फिर दोबारा।'),
      d => {
        const s = 18;
        const x = 160 - 2.5 * s;
        const y = 113 - 3.5 * s;
        const cx = 160;
        const cy = 113;
        d.rect([60, 30], [260, 196], { role: 'grid', stroke: 1.5, at: 0.1 });
        d.line([cx, 30], [cx, 196], { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        d.line([60, cy], [260, cy], { role: 'accent', stroke: 2.5, dash: true, at: 0.3 });
        // The top-left quarter: columns 0-1 and half of column 2; rows 0-2 and half of row 3.
        const q: Array<[Pt, Pt]> = [];
        (LETTERS.H ?? []).forEach((row, r) =>
          row.split('').forEach((ch, c) => {
            if (ch !== '#' || c > 2 || r > 3) return;
            const x0 = x + c * s;
            const y0 = y + r * s;
            q.push([
              [x0, y0],
              [Math.min(x0 + s, cx), Math.min(y0 + s, cy)],
            ]);
          }),
        );
        const put = (a: Pt, b: Pt, role: Role, at: number, flips: Array<{ at: number; a: Pt; b: Pt }>) => {
          const m = flips[0];
          d.rect(a, b, { role, fill: role, fillOpacity: 0.8, noStroke: true, at, move: m ? { at: m.at, dur: 0.8, flip: { a: m.a, b: m.b } } : undefined });
        };
        q.forEach(([a, b]) => put(a, b, 'ink', 0.6, []));
        q.forEach(([a, b]) => put(a, b, 'primary', 1.4, [{ at: 1.6, a: [0, cy], b: [320, cy] }]));
        q.forEach(([a, b]) => put(a, b, 'primary', 2.8, [{ at: 3, a: [cx, 0], b: [cx, 240] }]));
        q.forEach(([a, b]) => put([a[0], 2 * cy - b[1]], [b[0], 2 * cy - a[1]], 'primary', 2.8, [{ at: 3, a: [cx, 0], b: [cx, 240] }]));
      },
      ['letter', 'one fourth', 'mirror image'],
      ask(T('To cut out H, how many times do you fold the paper?', 'H काटने के लिए कागज़ कितनी बार मोड़ते हो?'), T('2 times', '2 बार'), [T('1 time', '1 बार'), T('4 times', '4 बार')], 1, T('H has 2 lines of symmetry: one fold for each line.', 'H में 2 सममिति रेखाएँ हैं: हर रेखा के लिए एक मोड़।')),
    ),
  ],
};

export const BOOK_LETTERS = ['E', 'N', 'X', 'T', 'K', 'V', 'O'] as const;
const kindsOf = (ch: string) => lineKinds(letterFig(ch));

/** Draws letters in a row with their lines of symmetry. */
function letterRow(d: Draw, chars: readonly string[], y: number, at: number, labels = true): void {
  const gap = 320 / chars.length;
  chars.forEach((ch, i) => {
    const rows = LETTERS[ch] ?? [];
    const x0 = gap * i + gap / 2 - 2.5 * S * 1.4;
    const s = S * 1.4;
    const f = drawGlyph(d, rows, x0, y, s, { at: at + i * 0.3 });
    drawAxes(d, f, 3.9 * s, at + 0.8 + i * 0.3);
    if (labels) {
      const k = lineKinds(cellsFigure(rows));
      d.text([gap * i + gap / 2, y + 7 * s + 26], String(k.count), { size: 15, role: 'accent', at: at + 1 + i * 0.3 });
    }
  });
}

const lettersLesson: Lesson = {
  id: 'c5-maths-ch10-letters',
  section: 'cutouts',
  title: T('Lines of symmetry in letters', 'अक्षरों में सममिति रेखाएँ'),
  steps: [
    step(
      'vertical',
      T(`T and V have a vertical line of symmetry. Each half is the mirror image of the other.`, `T और V में ऊर्ध्वाधर सममिति रेखा है। हर आधा भाग दूसरे का दर्पण प्रतिबिंब है।`),
      d => {
        letterRow(d, BOOK_LETTERS.filter(ch => kindsOf(ch).vertical && !kindsOf(ch).horizontal), 50, 0.2, false);
        d.text([160, 196], T('vertical line', 'ऊर्ध्वाधर रेखा'), { size: 15, role: 'accent', at: 1.8 });
      },
      ['vertical line', 'line of symmetry'],
    ),
    step(
      'horizontal',
      T('E and K have a horizontal line of symmetry: the top half matches the bottom half.', 'E और K में क्षैतिज सममिति रेखा है: ऊपर का आधा नीचे वाले आधे से मेल खाता है।'),
      d => {
        letterRow(d, BOOK_LETTERS.filter(ch => kindsOf(ch).horizontal && !kindsOf(ch).vertical), 50, 0.2, false);
        d.text([160, 196], T('horizontal line', 'क्षैतिज रेखा'), { size: 15, role: 'accent', at: 1.8 });
      },
      ['horizontal line', 'line of symmetry'],
    ),
    step(
      'both',
      T('X and O have both a vertical and a horizontal line. N has no line of symmetry at all.', 'X और O में ऊर्ध्वाधर और क्षैतिज दोनों रेखाएँ हैं। N में कोई सममिति रेखा नहीं है।'),
      d => {
        letterRow(d, [...BOOK_LETTERS.filter(ch => kindsOf(ch).vertical && kindsOf(ch).horizontal), ...BOOK_LETTERS.filter(ch => kindsOf(ch).count === 0)], 40, 0.2);
        d.text([160, 214], T('lines of symmetry', 'सममिति रेखाएँ'), { size: 13, role: 'accent', at: 2.2 });
      },
      ['letter', 'line of symmetry'],
      ask(T('Which letter has no line of symmetry?', 'किस अक्षर में कोई सममिति रेखा नहीं है?'), { en: 'N', hi: 'N' }, [{ en: 'T', hi: 'T' }, { en: 'O', hi: 'O' }], 2, T('No fold of N makes its two halves match.', 'N को किसी भी तरह मोड़ो, दोनों आधे मेल नहीं खाते।')),
    ),
  ],
};

const FIRKI_C: Pt = [160, 100];
export const FIRKI = firki(FIRKI_C, 60);

const firkiLesson: Lesson = {
  id: 'c5-maths-ch10-firki',
  section: 'turns',
  title: T("Lali's firki", 'लाली की फिरकी'),
  steps: [
    step(
      'make',
      T('Fold a square paper along both diagonals. Cut each fold halfway to the centre. Bring every other corner to the centre and pin it.', 'वर्गाकार कागज़ को दोनों विकर्णों पर मोड़ो। हर मोड़ को केंद्र तक आधा काटो। हर दूसरे कोने को केंद्र पर लाकर पिन लगाओ।'),
      d => {
        const c: Pt = [80, 100];
        const h = 50;
        d.rect([c[0] - h, c[1] - h], [c[0] + h, c[1] + h], { role: 'ink', stroke: 2, at: 0.2 });
        d.line([c[0] - h, c[1] - h], [c[0] + h, c[1] + h], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        d.line([c[0] + h, c[1] - h], [c[0] - h, c[1] + h], { role: 'grid', stroke: 1.5, dash: true, at: 0.8 });
        [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ].forEach(([sx, sy], i) => d.line([c[0] + (sx ?? 0) * h, c[1] + (sy ?? 0) * h], [c[0] + (sx ?? 0) * h * 0.5, c[1] + (sy ?? 0) * h * 0.5], { role: 'accent', stroke: 2.5, at: 1.2 + i * 0.2 }));
        d.text([80, 176], T('cut halfway', 'आधा काटो'), { size: 13, role: 'accent', at: 1.6 });
        drawFigure(d, firki([236, 100], 50), { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.25, at: 2.2 });
        d.circle([236, 100], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 2.6 });
        d.line([236, 104], [236, 206], { role: 'ink', stroke: 3, at: 2.6 });
      },
      ['windmill', 'paper'],
    ),
    step(
      'turns',
      T('Watch the dot. Turn the firki a quarter turn at a time. After 1/4, 1/2 and 3/4 of a turn it looks just the same.', 'बिंदु देखो। फिरकी को हर बार चौथाई घुमाओ। 1/4, 1/2 और 3/4 घुमाव के बाद भी यह बिल्कुल वैसी ही दिखती है।'),
      d => {
        drawFigure(d, FIRKI, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.25, at: 0.2, move: { at: 1, dur: 4, rotate: { c: FIRKI_C, deg: 360 } } });
        const tip = polar(FIRKI_C, 90, 60);
        d.circle([tip[0], tip[1] + 10], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4, move: { at: 1, dur: 4, rotate: { c: FIRKI_C, deg: 360 } } });
        const angles = turnsOf(FIRKI, FIRKI_C);
        angles.forEach((a, i) => d.text([40 + i * 80, 196], TURN_NAME[a] ?? T(`${a}°`, `${a}°`), { size: 13, role: 'accent', at: 1 + (4 * a) / 360 }));
      },
      ['turn', 'windmill', 'same'],
      ask(T('How many times does the firki look the same in one full turn?', 'एक पूर्ण घुमाव में फिरकी कितनी बार वैसी ही दिखती है?'), { en: String(turnsOf(FIRKI, FIRKI_C).length), hi: String(turnsOf(FIRKI, FIRKI_C).length) }, [{ en: '2', hi: '2' }, { en: '1', hi: '1' }], 0, T('At 1/4, 1/2, 3/4 and the full turn: 4 times.', '1/4, 1/2, 3/4 और पूर्ण घुमाव पर: 4 बार।')),
    ),
  ],
};

export const TURN_LETTERS = ['H', 'I', 'X', 'Y'] as const;

const turnLettersLesson: Lesson = {
  id: 'c5-maths-ch10-letter-turns',
  section: 'turns',
  title: T('Letters that look the same when turned', 'घुमाने पर एक जैसे दिखने वाले अक्षर'),
  steps: [
    step(
      'half',
      T('Turn each letter half a turn. Watch the dot. H, I and X look the same again. They have rotational symmetry.', 'हर अक्षर को आधा घुमाओ। बिंदु देखो। H, I और X फिर वैसे ही दिखते हैं। इनमें घूर्णन सममिति है।'),
      d => {
        TURN_LETTERS.forEach((ch, i) => {
          const rows = LETTERS[ch] ?? [];
          const s = 10;
          const x = 46 + i * 76 - 2.5 * s;
          drawGlyph(d, rows, x, 50, s, { at: 0.2 + i * 0.2, dot: true, turn: { at: 1.4 + i * 0.3, deg: 180 } });
          const same = smallestTurn(letterFig(ch)) === 180;
          d.text([46 + i * 76, 170], same ? T('same', 'वैसा ही') : T('not same', 'अलग'), { size: 13, role: same ? 'primary' : 'accent', at: 2.6 + i * 0.3 });
        });
        d.text([160, 204], T('after a 1/2 turn', '1/2 घुमाव के बाद'), { size: 14, at: 3.6 });
      },
      ['turn', 'letter', 'same'],
    ),
    step(
      'y',
      T('Y does not look the same until a full turn. So Y has no rotational symmetry, but it has a vertical line of symmetry.', 'Y पूर्ण घुमाव तक वैसा नहीं दिखता। अतः Y में घूर्णन सममिति नहीं है, पर उसमें ऊर्ध्वाधर सममिति रेखा है।'),
      d => {
        const rows = LETTERS.Y ?? [];
        [0, 90, 180, 270].forEach((deg, i) => {
          const s = 9;
          const x = 40 + i * 80 - 2.5 * s;
          const y = 60;
          const c = figureCentreOf(rows, x, y, s);
          const f = turnFigure(cellsFigure(rows, x, y, s), c, deg);
          drawFigure(d, f, { role: 'ink', fill: 'ink', fillOpacity: 0.8, noStroke: true, at: 0.2 + i * 0.4 });
          d.text([40 + i * 80, 150], deg === 0 ? T('start', 'शुरू') : (TURN_NAME[deg] ?? T('', '')), { size: 12, at: 0.3 + i * 0.4 });
        });
        d.text([160, 196], T(`Y: smallest turn = ${TURN_NAME[smallestTurn(letterFig('Y'))]?.en ?? ''}`, `Y: सबसे छोटा घुमाव = ${TURN_NAME[smallestTurn(letterFig('Y'))]?.hi ?? ''}`), { size: 14, role: 'accent', at: 2 });
      },
      ['turn', 'letter'],
      ask(T('Which letter looks the same after a half turn?', 'कौन-सा अक्षर आधे घुमाव के बाद वैसा ही दिखता है?'), { en: 'H', hi: 'H' }, [{ en: 'Y', hi: 'Y' }, { en: 'T', hi: 'T' }], 1, T('H turned upside down is still H.', 'H उल्टा करने पर भी H ही रहता है।')),
    ),
  ],
};

export const digitInfo = DIGITS.map((_, k) => {
  const f = digitFig(k);
  return { k, reflection: lineKinds(f).count > 0, rotational: smallestTurn(f) < 360 };
});

const digitsLesson: Lesson = {
  id: 'c5-maths-ch10-digits',
  section: 'turns',
  title: T('Symmetry in digits and numbers', 'अंकों और संख्याओं में सममिति'),
  steps: [
    step(
      'digits',
      T(`Look at the digits. ${digitInfo.filter(x => x.reflection).map(x => x.k).join(', ')} have a line of symmetry. ${digitInfo.filter(x => x.rotational).map(x => x.k).join(', ')} look the same after a half turn.`, `अंक देखो। ${digitInfo.filter(x => x.reflection).map(x => x.k).join(', ')} में सममिति रेखा है। ${digitInfo.filter(x => x.rotational).map(x => x.k).join(', ')} आधे घुमाव के बाद वैसे ही दिखते हैं।`),
      d => {
        DIGITS.forEach((rows, k) => {
          const s = 7;
          const x = 14 + k * 30;
          const info = digitInfo[k];
          drawGlyph(d, rows, x, 50, s, { at: 0.2 + k * 0.1, role: info?.reflection ? 'primary' : 'ink', opacity: info?.reflection ? 0.85 : 0.45 });
          if (info?.reflection) d.text([x + 10, 112], '|', { size: 14, role: 'primary', at: 1.6 });
          if (info?.rotational) d.text([x + 10, 136], '↻', { size: 15, role: 'accent', at: 2 });
        });
        d.text([160, 172], T('| line of symmetry   ↻ looks same after 1/2 turn', '| सममिति रेखा   ↻ 1/2 घुमाव पर वैसा ही'), { size: 12, at: 2.4 });
      },
      ['reflection', 'turn'],
    ),
    step(
      'numbers',
      T('Numbers made of these digits can have both kinds of symmetry: 11, 88 and 1001.', 'इन अंकों से बनी संख्याओं में दोनों सममितियाँ हो सकती हैं: 11, 88 और 1001।'),
      d => {
        ['11', '88', '1001'].forEach((num, i) => {
          const rows = numberRows(num);
          const s = 6;
          const w = rows[0]?.length ?? 0;
          const x = [50, 140, 250][i] ?? 0;
          const f = drawGlyph(d, rows, x - (w * s) / 2, 60, s, { at: 0.2 + i * 0.6 });
          drawAxes(d, f, Math.max(w, 5) * s * 0.6 + 6, 0.6 + i * 0.6);
          d.text([x, 150], num, { size: 15, at: 0.4 + i * 0.6 });
        });
      },
      ['reflection', 'symmetry'],
      ask(T('Which digit looks the same after a half turn?', 'कौन-सा अंक आधे घुमाव के बाद वैसा ही दिखता है?'), { en: '8', hi: '8' }, [{ en: '3', hi: '3' }, { en: '7', hi: '7' }], 0, T('8 upside down is still 8. 3 has a line of symmetry but does not turn onto itself.', '8 उल्टा करने पर भी 8 है। 3 में सममिति रेखा है, पर घुमाने पर वैसा नहीं दिखता।')),
    ),
  ],
};

const DES_C: Pt = [160, 100];
export const DESIGNS = designs(DES_C, 1.05);

const designsLesson: Lesson = {
  id: 'c5-maths-ch10-designs',
  section: 'designs',
  title: T('Change a design to make it turn', 'अभिकल्पना बदलकर घूर्णन सममिति बनाओ'),
  steps: DESIGNS.map((f, i) => {
    const turn = smallestTurn(f);
    const caps: Bi[] = [
      T('This design does not look the same after any turn less than a full turn. It has no rotational symmetry.', 'यह अभिकल्पना पूर्ण घुमाव से पहले कभी वैसी नहीं दिखती। इसमें घूर्णन सममिति नहीं है।'),
      T('Change the left circle to a triangle pointing out. Now the design looks the same after a 1/2 turn.', 'बाएँ वृत्त को बाहर की ओर इंगित त्रिभुज से बदलो। अब अभिकल्पना 1/2 घुमाव के बाद वैसी ही दिखती है।'),
      T('Make all four arms alike. Now it looks the same after every 1/4 turn, and it has 4 lines of symmetry.', 'चारों भुजाएँ एक जैसी बनाओ। अब यह हर 1/4 घुमाव के बाद वैसी ही दिखती है, और इसमें 4 सममिति रेखाएँ हैं।'),
    ];
    return step(
      ['book', 'half', 'quarter'][i] ?? `d${i}`,
      caps[i] ?? T('', ''),
      d => {
        drawFigure(d, f, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.2 });
        if (turn < 360) {
          drawFigure(d, f, { role: 'accent', stroke: 2, dash: true, at: 1.2, move: { at: 1.4, dur: 1, rotate: { c: DES_C, deg: turn } } });
        }
        d.text([160, 200], turn < 360 ? T(`same after a ${TURN_NAME[turn]?.en ?? ''}`, `${TURN_NAME[turn]?.hi ?? ''} के बाद वैसी ही`) : T('no rotational symmetry', 'घूर्णन सममिति नहीं'), { size: 15, role: turn < 360 ? 'accent' : 'ink', at: 2.6 });
      },
      i === 0 ? ['symmetrical design', 'turn'] : ['symmetrical design', 'same'],
      i === 2
        ? ask(T('After which turn does the last design first look the same?', 'आखिरी अभिकल्पना पहली बार किस घुमाव के बाद वैसी दिखती है?'), TURN_NAME[turn] ?? T('', ''), [TURN_NAME[180] ?? T('', ''), TURN_NAME[360] ?? T('', '')], 2, T('All four arms are alike, so a quarter turn puts each arm where the next one was.', 'चारों भुजाएँ एक जैसी हैं, अतः चौथाई घुमाव से हर भुजा अगली की जगह आ जाती है।'))
        : undefined,
    );
  }),
};

export const TWO_BY_TWO = twoByTwo(110, 50, 50);
export const EIGHT = eightTriangles([160, 105], 60);
export const SQ_TRI = squareTriangle([160, 110], 44);

const squaresLesson: Lesson = {
  id: 'c5-maths-ch10-squares',
  section: 'designs',
  title: T('Shaded squares, squares and triangles', 'छायांकित वर्ग, वर्ग और त्रिभुज'),
  steps: [
    step(
      'two',
      T(`Two corner squares are shaded. After a 1/2 turn the design looks the same. After a 1/4 turn the shading moves to the other corners.`, `कोने के दो वर्ग छायांकित हैं। 1/2 घुमाव पर अभिकल्पना वैसी ही दिखती है। 1/4 घुमाव पर छाया दूसरे कोनों में चली जाती है।`),
      d => {
        d.rect([110, 50], [210, 150], { role: 'ink', stroke: 2, at: 0.2 });
        d.line([160, 50], [160, 150], { role: 'ink', stroke: 1.5, at: 0.2 });
        d.line([110, 100], [210, 100], { role: 'ink', stroke: 1.5, at: 0.2 });
        drawFigure(d, TWO_BY_TWO, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 1.5, at: 0.4 });
        const angles = turnsOf(TWO_BY_TWO, [160, 100]);
        d.text([160, 182], T(`same after: ${angles.map(a => TURN_NAME[a]?.en ?? '').join(', ')}`, `इनके बाद वैसा ही: ${angles.map(a => TURN_NAME[a]?.hi ?? '').join(', ')}`), { size: 14, role: 'accent', at: 1 });
      },
      ['square', 'turn'],
    ),
    step(
      'eight',
      T('Shade every other triangle of this square. Now it looks the same after every 1/4 turn: 4 times in a full turn.', 'इस वर्ग के हर दूसरे त्रिभुज को छायांकित करो। अब यह हर 1/4 घुमाव के बाद वैसा दिखता है: एक पूर्ण घुमाव में 4 बार।'),
      d => {
        drawFigure(d, EIGHT.all, { role: 'ink', stroke: 1.5, at: 0.2 });
        EIGHT.shaded.forEach((p, i) => d.poly(p, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 1.5, at: 0.6 + i * 0.2 }));
        const k = turnsOf(EIGHT.shaded, [160, 105]).length;
        d.text([160, 190], T(`looks the same ${k} times`, `${k} बार वैसा ही दिखता है`), { size: 14, role: 'accent', at: 1.6 });
      },
      ['square', 'triangle', 'turn'],
    ),
    step(
      'sort',
      T('Designs from squares and triangles: one has both kinds of symmetry, one only a line, one only turns.', 'वर्ग और त्रिभुज से बनी अभिकल्पनाएँ: एक में दोनों सममितियाँ, एक में केवल रेखा, एक में केवल घूर्णन।'),
      d => {
        const xs = [56, 160, 264];
        (['both', 'reflection', 'rotational'] as const).forEach((key, i) => {
          const f = squareTriangle([xs[i] ?? 0, 100], 30)[key];
          drawFigure(d, f, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.25, at: 0.2 + i * 0.6 });
          const lines = symmetryAxes(f).length;
          const turns = smallestTurn(f) < 360;
          d.text([xs[i] ?? 0, 172], T(`lines: ${lines}`, `रेखाएँ: ${lines}`), { size: 13, at: 0.6 + i * 0.6 });
          d.text([xs[i] ?? 0, 192], turns ? T('turns: yes', 'घूर्णन: हाँ') : T('turns: no', 'घूर्णन: नहीं'), { size: 13, role: turns ? 'accent' : 'ink', at: 0.7 + i * 0.6 });
        });
      },
      ['square', 'triangle', 'symmetrical design'],
      ask(T('The middle design (a house shape) has which symmetry?', 'बीच वाली अभिकल्पना (घर जैसी) में कौन-सी सममिति है?'), T('only a line of symmetry', 'केवल सममिति रेखा'), [T('only rotational', 'केवल घूर्णन'), T('both', 'दोनों')], 0, T('It has one vertical line, but turned it would stand on its side.', 'इसमें एक ऊर्ध्वाधर रेखा है, पर घुमाने पर यह करवट ले लेती है।')),
    ),
  ],
};

export const PRINT_A = leafPrint([110, 105], 70);
export const PRINT_B = heartPrint([250, 105], 70);

const printLesson: Lesson = {
  id: 'c5-maths-ch10-block-print',
  section: 'prints',
  title: T('Wooden block prints', 'लकड़ी के ब्लॉक की छपाई'),
  steps: [
    step(
      'stamp',
      T('Block printing is a craft of Rajasthan. Stamp one carved block, turn it a quarter turn, and stamp again, 4 times.', 'ठप्पा छपाई राजस्थान का शिल्प है। एक नक्काशीदार ब्लॉक से छापो, उसे चौथाई घुमाओ, फिर छापो, 4 बार।'),
      d => {
        d.rect([40, 35], [180, 175], { role: 'grid', stroke: 1.5, at: 0.1 });
        PRINT_A.forEach((p, i) => d.poly(p, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.4 + i * 0.7 }));
        d.circle([110, 105], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.3 });
        const [first] = PRINT_A;
        if (first) d.poly(first.map(([x, y]) => [x + 130, y] as Pt), { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 });
        d.text([250, 150], T('block', 'ब्लॉक'), { size: 13, at: 0.3 });
        d.text([110, 200], T('print A', 'छाप A'), { size: 14, role: 'primary', at: 3.2 });
      },
      ['block', 'print', 'rajasthan'],
    ),
    step(
      'compare',
      T(`Print A looks the same after every 1/4 turn. Print B does too, and it also has ${symmetryAxes(PRINT_B).length} lines of symmetry.`, `छाप A हर 1/4 घुमाव के बाद वैसी ही दिखती है। छाप B भी, और उसमें ${symmetryAxes(PRINT_B).length} सममिति रेखाएँ भी हैं।`),
      d => {
        drawFigure(d, PRINT_A, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.2 });
        drawFigure(d, PRINT_B, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 0.6 });
        drawAxes(d, PRINT_B, 62, 1.4);
        d.text([110, 196], T(`A: lines ${symmetryAxes(PRINT_A).length}`, `A: रेखाएँ ${symmetryAxes(PRINT_A).length}`), { size: 14, at: 1 });
        d.text([250, 196], T(`B: lines ${symmetryAxes(PRINT_B).length}`, `B: रेखाएँ ${symmetryAxes(PRINT_B).length}`), { size: 14, role: 'accent', at: 2.2 });
        d.text([110, 216], TURN_NAME[smallestTurn(PRINT_A)] ?? T('', ''), { size: 13, role: 'accent', at: 1.2 });
        d.text([250, 216], TURN_NAME[smallestTurn(PRINT_B)] ?? T('', ''), { size: 13, role: 'accent', at: 2.4 });
      },
      ['print', 'symmetry', 'turn'],
      ask(T('After which smallest turn does print B look the same?', 'छाप B सबसे छोटे किस घुमाव के बाद वैसी दिखती है?'), TURN_NAME[smallestTurn(PRINT_B)] ?? T('', ''), [TURN_NAME[180] ?? T('', ''), TURN_NAME[360] ?? T('', '')], 1, T('The block was turned a quarter turn before each stamp.', 'हर छाप से पहले ब्लॉक को चौथाई घुमाया गया था।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'cutouts', title: T('Alphabet cutouts', 'अक्षर कटआउट'), ref: '10' },
  { id: 'turns', title: T('Rotational symmetry', 'घूर्णन सममिति'), ref: '10' },
  { id: 'designs', title: T('Making designs', 'अभिकल्पना बनाना'), ref: '10' },
  { id: 'prints', title: T('Wooden block print', 'लकड़ी का ब्लॉक छाप'), ref: '10' },
];

export const CHAPTER_10: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 10,
  topicId: 'class5.maths.10',
  title: chapterTitle(5, 'maths', 10),
  sections,
  lessons: [cutoutLesson, lettersLesson, firkiLesson, turnLettersLesson, digitsLesson, designsLesson, squaresLesson, printLesson],
};
