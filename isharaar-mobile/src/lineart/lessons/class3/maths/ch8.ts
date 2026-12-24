/**
 * Picture lessons for Class 3 Maths, chapter 8: Fair Share (उचित हिस्सा). Book: Maths Mela, cemm108.pdf / chmm108.pdf.
 * Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch8-`.
 * Test: __tests__/lineart/class3/maths/chapter8.test.ts.
 *
 * Hindi words are the Hindi book's: उचित हिस्सा, समान रूप से विभाजित, आधा, दोगुना, एक-चौथाई, तीन-चौथाई, पूरा,
 * पराठा, चिक्की, कंचे, पक्षी, पुष्प, पिरोया, आम का वृक्ष, सौर लैंप, ऊनी कंबल, शीतकाल, ग्रीष्मकाल, संख्या-रेखा.
 * The book calls the fraction "one half" / "one quarter", never "1 out of 2" (teacher's note), and so do we.
 */
import type { Draw } from '@/lineart/draw';
import { arc, glyph, person, thing, type Glyph } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import {
  askAt,
  bi,
  cross,
  cut,
  ellipse,
  marbleRows,
  paratha,
  partsOf,
  pieces,
  piecesLeft,
  same,
  tag,
  tick,
  type PieceTest,
} from '@/lineart/gen/class3/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Words for parts of a whole, from how many of `total` equal parts are taken.

export const HALVES_IN_WHOLE = 2;
export const QUARTERS_IN_WHOLE = 4;

export type PartName = 'quarter' | 'half' | 'three-quarters' | 'whole' | 'other';

/** The name of `taken` parts out of `total` equal parts, as the book names them. */
export function partName(taken: number, total: number): PartName {
  if (taken === total) {
    return 'whole';
  }
  if (taken * 2 === total) {
    return 'half';
  }
  if (taken * 4 === total) {
    return 'quarter';
  }
  if (taken * 4 === total * 3) {
    return 'three-quarters';
  }
  return 'other';
}

export const PART_WORD: Record<Exclude<PartName, 'other'>, Bi> = {
  quarter: bi('a quarter', 'एक-चौथाई'),
  half: bi('half', 'आधा'),
  'three-quarters': bi('three quarters', 'तीन-चौथाई'),
  whole: bi('the whole', 'पूरा'),
};

/** "1 quarter", "2 quarters" / "1 चौथाई", "2 चौथाई" (the book's labels under the circles, p. 114). */
export const quarters = (n: number): Bi => bi(`${n} quarter${n === 1 ? '' : 's'}`, `${n} चौथाई`);

/** How much of a whole is left: less than half, half or more than half. */
export type VsHalf = 'less' | 'half' | 'more';
export const vsHalf = (part: number, total: number): VsHalf => (part * 2 < total ? 'less' : part * 2 === total ? 'half' : 'more');
export const VS_HALF_WORD: Record<VsHalf, Bi> = {
  less: bi('Less than half', 'आधे से कम'),
  half: bi('Half', 'आधा'),
  more: bi('More than half', 'आधे से अधिक'),
};

// ---------------------------------------------------------------------------------------------------
// Small drawings used across the chapter.

/** A chocolate bar of `cols` x `rows` squares; the columns from `split` on slide right by `gap` at `at`. */
function chocolate(
  d: Draw,
  x: number,
  y: number,
  cols: number,
  rows: number,
  cell: number,
  o: { split?: number; gap?: number; at?: number; moveAt?: number } = {},
): void {
  const at = o.at ?? d.t;
  for (let c = 0; c < cols; c++) {
    const right = o.split !== undefined && c >= o.split;
    const move = right && o.moveAt !== undefined ? { at: o.moveAt, dur: 0.6, translate: [o.gap ?? 24, 0] as Pt } : undefined;
    for (let r = 0; r < rows; r++) {
      const x0 = x + c * cell;
      const y0 = y + r * cell;
      d.rect([x0, y0], [x0 + cell, y0 + cell], {
        role: 'ink',
        stroke: 2,
        fill: 'accent',
        fillOpacity: 0.3,
        at: at + c * 0.05,
        dur: 0.3,
        move,
      });
      d.rect([x0 + 5, y0 + 5], [x0 + cell - 5, y0 + cell - 5], {
        role: 'ink',
        stroke: 1,
        at: at + c * 0.05,
        dur: 0.3,
        move,
      });
    }
  }
}

/** Shabnam (left) and Mukta (right), small, standing at the sides of the picture. */
function twoGirls(d: Draw, at: number): void {
  person(d, {
    at: [38, 200],
    pose: 'stand',
    look: 'girl',
    height: 96,
    start: at,
  });
  person(d, {
    at: [282, 200],
    pose: 'stand',
    look: 'girl',
    height: 96,
    facing: 'left',
    start: at,
  });
  d.text([38, 222], bi('Shabnam', 'शबनम'), { size: 13, at });
  d.text([282, 222], bi('Mukta', 'मुक्ता'), { size: 13, at });
}

/** The two parts of a round paratha cut by an upright line `off` units right of its centre: [left part, right part]. */
function parathaParts(c: Pt, r: number, off: number): [Pt[], Pt[]] {
  const a = (Math.acos(off / r) * 180) / Math.PI;
  return [arc(c, r, a, 360 - a, 28), arc(c, r, -a, a, 16)];
}

/** A paratha drawn as its two parts (the right one folds over the cut line at `foldAt` if given). */
function cutParatha(d: Draw, c: Pt, r: number, off: number, o: { at?: number; foldAt?: number } = {}): void {
  const at = o.at ?? d.t;
  const [left, right] = parathaParts(c, r, off);
  const lineA: Pt = [c[0] + off, c[1] - r - 6];
  const lineB: Pt = [c[0] + off, c[1] + r + 6];
  d.poly(left, {
    role: 'ink',
    stroke: 2.5,
    fill: 'glow',
    fillOpacity: 0.45,
    at,
    dur: 0.4,
  });
  d.poly(right, {
    role: 'ink',
    stroke: 2.5,
    fill: 'glow',
    fillOpacity: 0.7,
    at,
    dur: 0.4,
    move: o.foldAt !== undefined ? { at: o.foldAt, dur: 1.2, flip: { a: lineA, b: lineB } } : undefined,
  });
  d.line(lineA, lineB, {
    role: 'primary',
    stroke: 2,
    dash: true,
    at: at + 0.4,
    dur: 0.3,
  });
  if (o.foldAt !== undefined) {
    // where the folded part was, so the finished picture still shows the fold
    d.path(right, {
      role: 'ink',
      stroke: 1.2,
      dash: true,
      at: o.foldAt,
      dur: 0.2,
    });
  }
}

// ---------------------------------------------------------------------------------------------------
// Fair share (p. 107).

export const CHOCOLATE = { cols: 4, rows: 2 } as const;
/** The first, unfair break leaves this many columns on the left; the fair break is in the middle. */
export const UNFAIR_SPLIT = 3;
export const FAIR_SPLIT = CHOCOLATE.cols / 2;
const piecesOf = (columns: number) => columns * CHOCOLATE.rows;

/** Where the paratha of p. 107 is cut: how far right of the centre, as a share of the radius (0 is the middle). */
export const FOLD_OFFSETS: { readonly fair: number; readonly unfair: number } = { fair: 0, unfair: 0.4 };

const fairShare: Lesson = {
  id: 'c3-maths-ch8-fair-share',
  section: 'fair',
  title: bi('A fair share', 'उचित हिस्सा'),
  steps: [
    step(
      'unfair',
      bi(
        `Shabnam breaks a chocolate. One part has ${piecesOf(UNFAIR_SPLIT)} pieces. The other has ${piecesOf(
          CHOCOLATE.cols - UNFAIR_SPLIT,
        )}. This is not fair.`,
        `शबनम चॉकलेट तोड़ती है। एक भाग में ${piecesOf(UNFAIR_SPLIT)} टुकड़े हैं। दूसरे में ${piecesOf(CHOCOLATE.cols - UNFAIR_SPLIT)}। यह उचित नहीं है।`,
      ),
      d => {
        twoGirls(d, 0);
        chocolate(d, 100, 50, CHOCOLATE.cols, CHOCOLATE.rows, 28, {
          split: UNFAIR_SPLIT,
          gap: 26,
          at: 0.3,
          moveAt: 1.2,
        });
        d.text([142, 136], bi(`${piecesOf(UNFAIR_SPLIT)} pieces`, `${piecesOf(UNFAIR_SPLIT)} टुकड़े`), { size: 14, at: 2 });
        d.text([224, 136], bi(`${piecesOf(CHOCOLATE.cols - UNFAIR_SPLIT)} pieces`, `${piecesOf(CHOCOLATE.cols - UNFAIR_SPLIT)} टुकड़े`), { size: 14, at: 2 });
        cross(d, [160, 168], 14, { at: 2.4 });
        equation(d, bi('Not equal', 'बराबर नहीं'), 2.6);
      },
      ['chocolate', 'piece', 'fair'],
    ),
    step(
      'equal',
      bi(
        `Break it in the middle. Now each part has ${piecesOf(FAIR_SPLIT)} pieces. The parts are equal. This is a fair share.`,
        `इसे बीच से तोड़ो। अब हर भाग में ${piecesOf(FAIR_SPLIT)} टुकड़े हैं। दोनों भाग बराबर हैं। यह उचित हिस्सा है।`,
      ),
      d => {
        twoGirls(d, 0);
        chocolate(d, 100, 50, CHOCOLATE.cols, CHOCOLATE.rows, 28, {
          split: FAIR_SPLIT,
          gap: 26,
          at: 0.3,
          moveAt: 1.2,
        });
        d.text([128, 136], bi(`${piecesOf(FAIR_SPLIT)} pieces`, `${piecesOf(FAIR_SPLIT)} टुकड़े`), { size: 14, at: 2 });
        d.text([210, 136], bi(`${piecesOf(CHOCOLATE.cols - FAIR_SPLIT)} pieces`, `${piecesOf(CHOCOLATE.cols - FAIR_SPLIT)} टुकड़े`), { size: 14, at: 2 });
        tick(d, [168, 168], 14, { at: 2.4 });
        equation(d, bi('Equal: a fair share', 'बराबर: उचित हिस्सा'), 2.6);
      },
      ['chocolate', 'share', 'equal'],
    ),
    step(
      'fold',
      bi(
        'How can we check? Fold one part over the other. The two parts match exactly. So they are equal.',
        'जाँच कैसे करें? एक भाग को दूसरे के ऊपर मोड़ो। दोनों भाग पूरे मिल जाते हैं। तो वे बराबर हैं।',
      ),
      d => {
        cutParatha(d, [160, 105], 62, FOLD_OFFSETS.fair * 62, {
          at: 0.2,
          foldAt: 1.2,
        });
        d.text([160, 194], bi('fold', 'मोड़ो'), {
          size: 14,
          role: 'primary',
          at: 0.8,
        });
        tick(d, [250, 100], 16, { at: 2.6 });
        equation(d, bi('The parts match', 'दोनों भाग मिल गए'), 2.7);
      },
      ['paratha', 'equal', 'show'],
    ),
    step(
      'no-match',
      bi(
        'Here the cut is not in the middle. Fold it. The small part does not cover the big part. The parts are not equal.',
        'यहाँ रेखा बीच में नहीं है। मोड़ो। छोटा भाग बड़े भाग को नहीं ढकता। भाग बराबर नहीं हैं।',
      ),
      d => {
        cutParatha(d, [160, 105], 62, FOLD_OFFSETS.unfair * 62, {
          at: 0.2,
          foldAt: 1.2,
        });
        d.text([185, 194], bi('fold', 'मोड़ो'), {
          size: 14,
          role: 'primary',
          at: 0.8,
        });
        d.text([82, 60], bi('sticks out', 'बाहर निकला'), {
          size: 13,
          role: 'accent',
          at: 2.6,
        });
        cross(d, [262, 100], 16, { at: 2.6 });
        equation(d, bi('Not equal', 'बराबर नहीं'), 2.8);
      },
      ['paratha', 'piece'],
      askAt(
        bi('The small part does not cover the big part. Is this a fair share?', 'छोटा भाग बड़े भाग को नहीं ढकता। क्या यह उचित हिस्सा है?'),
        FOLD_OFFSETS.unfair === 0 ? bi('Yes', 'हाँ') : bi('No', 'नहीं'),
        [FOLD_OFFSETS.unfair === 0 ? bi('No', 'नहीं') : bi('Yes', 'हाँ')],
        1,
        bi('Fair parts match exactly when we fold them. These do not.', 'उचित भाग मोड़ने पर पूरे मिल जाते हैं। ये नहीं मिलते।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Half (p. 108).

/** The three parathas of "Tick the paratha that has been cut equally": how far each cut is from the middle. */
export const PARATHA_CUTS: ReadonlyArray<{
  label: string;
  off: number;
  across: boolean;
}> = [
  { label: 'A', off: -0.4, across: false },
  { label: 'B', off: 0, across: false },
  { label: 'C', off: 0.35, across: true },
];
export const equalCut = PARATHA_CUTS.findIndex(p => p.off === 0);

const half: Lesson = {
  id: 'c3-maths-ch8-half',
  section: 'half',
  title: bi('Half', 'आधा'),
  steps: [
    step(
      'which',
      bi(
        'Three parathas are cut. Only one is cut into two equal parts. Its line goes through the middle.',
        'तीन पराठे काटे गए हैं। केवल एक दो बराबर भागों में कटा है। उसकी रेखा ठीक बीच से जाती है।',
      ),
      d => {
        PARATHA_CUTS.forEach((p, i) => {
          const c: Pt = [60 + i * 100, 100];
          const r = 40;
          paratha(d, c, r, { at: 0.2 + i * 0.3 });
          const o = p.off * r;
          if (p.across) {
            const h = Math.sqrt(r * r - o * o);
            d.line([c[0] - h, c[1] + o], [c[0] + h, c[1] + o], {
              role: 'ink',
              stroke: 3,
              at: 0.8 + i * 0.3,
            });
          } else {
            const h = Math.sqrt(r * r - o * o);
            d.line([c[0] + o, c[1] - h], [c[0] + o, c[1] + h], {
              role: 'ink',
              stroke: 3,
              at: 0.8 + i * 0.3,
            });
          }
          d.text([c[0], 168], p.label, { size: 18, at: 0.4 + i * 0.3 });
        });
        const best = PARATHA_CUTS[equalCut];
        if (best) {
          d.circle([60 + equalCut * 100, 100], 48, {
            role: 'primary',
            stroke: 3.5,
            dash: true,
            at: 2,
          });
          tick(d, [60 + equalCut * 100, 192], 12, { at: 2.2 });
        }
        equation(d, bi(`${PARATHA_CUTS[equalCut]?.label ?? ''} is cut equally`, `${PARATHA_CUTS[equalCut]?.label ?? ''} बराबर कटा है`), 2.4, { size: 17 });
      },
      ['paratha', 'equal'],
      askAt(
        bi('Which paratha is cut into two equal parts?', 'कौन-सा पराठा दो बराबर भागों में कटा है?'),
        same(PARATHA_CUTS[equalCut]?.label ?? ''),
        PARATHA_CUTS.filter((_, i) => i !== equalCut).map(p => same(p.label)),
        equalCut,
        bi('Its cut goes through the middle, so both parts are the same size.', 'उसकी रेखा बीच से जाती है, इसलिए दोनों भाग एक जैसे हैं।'),
      ),
    ),
    step(
      'half',
      bi('Share 1 whole equally between 2 people. Each share is called a half.', 'एक पूरे को 2 लोगों में बराबर बाँटो। हर हिस्सा आधा कहलाता है।'),
      d => {
        d.text([160, 34], bi('1 whole', '1 पूरा'), { size: 16, at: 0.2 });
        partsOf(d, cut.strips(70, 50, 180, 90, HALVES_IN_WHOLE), [0], {
          at: 0.3,
        });
        d.text([115, 101], PART_WORD.half, { size: 17, at: 1.2 });
        d.text([205, 101], PART_WORD.half, { size: 17, at: 1.4 });
        person(d, {
          at: [115, 228],
          pose: 'stand',
          look: 'girl',
          height: 70,
          start: 1.6,
        });
        person(d, {
          at: [205, 228],
          pose: 'stand',
          look: 'girl',
          height: 70,
          facing: 'left',
          start: 1.6,
        });
      },
      ['half', 'share', 'equal'],
    ),
    step(
      'two-halves',
      bi(`Put the two halves together. ${HALVES_IN_WHOLE} halves make 1 whole.`, `दोनों आधे भाग साथ रखो। ${HALVES_IN_WHOLE} आधे मिलकर 1 पूरा बनाते हैं।`),
      d => {
        // the halves start apart and slide together
        const [left, right] = parathaParts([160, 100], 60, 0);
        const shift = (pts: Pt[], dx: number) => pts.map(([x, y]) => [x + dx, y] as Pt);
        d.poly(shift(left, -40), {
          role: 'ink',
          stroke: 2.5,
          fill: 'glow',
          fillOpacity: 0.45,
          at: 0.2,
          move: { at: 1.2, dur: 1, translate: [40, 0] },
        });
        d.poly(shift(right, 40), {
          role: 'ink',
          stroke: 2.5,
          fill: 'glow',
          fillOpacity: 0.7,
          at: 0.4,
          move: { at: 1.2, dur: 1, translate: [-40, 0] },
        });
        d.text([90, 100], PART_WORD.half, { size: 15, at: 0.4, hideAt: 1.2 });
        d.text([230, 100], PART_WORD.half, { size: 15, at: 0.6, hideAt: 1.2 });
        equation(d, bi(`${HALVES_IN_WHOLE} halves = 1 whole`, `${HALVES_IN_WHOLE} आधे = 1 पूरा`), 2.2);
      },
      ['half', 'paratha'],
      askAt(
        bi('How many halves make one whole?', 'कितने आधे मिलकर एक पूरा बनाते हैं?'),
        same(HALVES_IN_WHOLE),
        [same(1), same(4), same(3)],
        1,
        bi('Two equal parts make the whole. Each part is a half.', 'दो बराबर भाग मिलकर पूरा बनाते हैं। हर भाग आधा है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Different ways to make a half (p. 108-110).

/** Shapes of "Circle the shapes where half is coloured", our own: parts and how many are shaded. */
export const HALF_SHAPES: ReadonlyArray<{
  label: string;
  parts: number;
  shaded: number;
  kind: 'square' | 'bar' | 'circle';
}> = [
  { label: 'A', parts: 2, shaded: 1, kind: 'square' },
  { label: 'B', parts: 3, shaded: 1, kind: 'bar' },
  { label: 'C', parts: 2, shaded: 1, kind: 'circle' },
  { label: 'D', parts: 4, shaded: 3, kind: 'bar' },
];
export const halfShapes = HALF_SHAPES.filter(s => partName(s.shaded, s.parts) === 'half').map(s => s.label);

const waysToHalf: Lesson = {
  id: 'c3-maths-ch8-ways-to-half',
  section: 'half',
  title: bi('Ways to make a half', 'आधा बनाने के तरीके'),
  steps: [
    step(
      'rectangle',
      bi(
        'A paper rectangle can be cut into 2 equal parts in different ways. Here are 3 ways. Each part is a half.',
        'आयताकार कागज को अलग-अलग तरह से 2 बराबर भागों में बाँट सकते हैं। यहाँ 3 तरीके हैं। हर भाग आधा है।',
      ),
      d => {
        const w = 76;
        const h = 52;
        [cut.strips(20, 70, w, h, 2), cut.bands(122, 70, w, h, 2), cut.diagonal(224, 70, w, h)].forEach((parts, i) =>
          partsOf(d, parts, [0], { at: 0.3 + i * 0.8 }),
        );
        [58, 160, 262].forEach((x, i) => d.text([x, 150], String(i + 1), { size: 16, at: 0.5 + i * 0.8 }));
        equation(d, bi('3 ways, each a half', '3 तरीके, हर एक में आधा'), 2.8);
      },
      ['paper', 'rectangle', 'half'],
    ),
    step(
      'square',
      bi(
        'A square can be folded in half in 4 ways: up and down, side to side, and corner to corner twice.',
        'वर्ग को 4 तरह से आधा मोड़ सकते हैं: ऊपर-नीचे, दाएँ-बाएँ, और दो बार कोने से कोने तक।',
      ),
      d => {
        const s = 56;
        const xs = [22, 96, 170, 244];
        partsOf(d, cut.strips(xs[0] ?? 0, 70, s, s, 2), [0], { at: 0.3 });
        partsOf(d, cut.bands(xs[1] ?? 0, 70, s, s, 2), [0], { at: 1 });
        partsOf(d, cut.diagonal(xs[2] ?? 0, 70, s, s), [0], { at: 1.7 });
        const x3 = xs[3] ?? 0;
        partsOf(
          d,
          [
            [
              [x3 + s, 70],
              [x3 + s, 70 + s],
              [x3, 70 + s],
            ],
            [
              [x3, 70],
              [x3 + s, 70],
              [x3, 70 + s],
            ],
          ],
          [0],
          { at: 2.4 },
        );
        xs.forEach((x, i) =>
          d.text([x + s / 2, 150], String(i + 1), {
            size: 16,
            at: 0.5 + i * 0.7,
          }),
        );
        equation(d, bi('4 ways to make a half', 'आधा बनाने के 4 तरीके'), 3.2);
      },
      ['square', 'half', 'paper'],
    ),
    step(
      'is-it-half',
      bi(
        `Which shapes are half shaded? ${halfShapes.join(' and ')}: 2 equal parts, 1 shaded.`,
        `किन आकृतियों का आधा भाग छायांकित है? ${halfShapes.join(' और ')}: 2 बराबर भाग, 1 छायांकित।`,
      ),
      d => {
        HALF_SHAPES.forEach((s, i) => {
          const x = 18 + i * 76;
          const y = 60;
          const parts =
            s.kind === 'circle'
              ? cut.wedges(x + 32, y + 32, 32, s.parts)
              : s.kind === 'square'
              ? cut.diagonal(x, y, 64, 64)
              : cut.strips(x, y + 12, 64, 40, s.parts);
          partsOf(
            d,
            parts,
            Array.from({ length: s.shaded }, (_, k) => k),
            { at: 0.2 + i * 0.4 },
          );
          d.text([x + 32, 150], s.label, { size: 18, at: 0.3 + i * 0.4 });
          if (halfShapes.includes(s.label)) {
            tick(d, [x + 32, 176], 12, { at: 2.4 });
          } else {
            cross(d, [x + 32, 176], 12, { at: 2.4 });
          }
        });
      },
      ['half', 'circle', 'square'],
      askAt(
        bi('Shape B has 3 equal parts. 1 is shaded. Is half of it shaded?', 'आकृति B में 3 बराबर भाग हैं। 1 छायांकित है। क्या इसका आधा छायांकित है?'),
        halfShapes.includes('B') ? bi('Yes', 'हाँ') : bi('No', 'नहीं'),
        [halfShapes.includes('B') ? bi('No', 'नहीं') : bi('Yes', 'हाँ')],
        0,
        bi('A half is 1 of 2 equal parts. B has 3 parts.', 'आधा मतलब 2 बराबर भागों में से एक। B में 3 भाग हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The chikki (p. 109).

export const CHIKKI = { cols: 6, rows: 4 } as const;
export const CHIKKI_TOTAL = CHIKKI.cols * CHIKKI.rows;
/** What is left after Shabnam ate from 3 sides, read from the book's picture (p. 109, question 3). */
export const leftAfterThreeSides: PieceTest = (c, r) => (r === 0 ? c <= 3 : r === CHIKKI.rows - 1 ? c <= 1 : c >= 1 && c <= 3);
/** Half eaten from 2 sides (question 4, our own answer): the top row and the two left columns. */
export const leftAfterTwoSides: PieceTest = (c, r) => r >= 1 && c >= 2;

const CHIKKI_CELL = 26;
const chikkiAt = (d: Draw, left: PieceTest, o: { at?: number; eatenAt?: number } = {}) =>
  pieces(d, 160 - (CHIKKI.cols * CHIKKI_CELL) / 2, 44, CHIKKI.cols, CHIKKI.rows, CHIKKI_CELL, left, o);

const threeLeft = piecesLeft(CHIKKI.cols, CHIKKI.rows, leftAfterThreeSides);
const twoLeft = piecesLeft(CHIKKI.cols, CHIKKI.rows, leftAfterTwoSides);

const chikki: Lesson = {
  id: 'c3-maths-ch8-chikki',
  section: 'half',
  title: bi('How much chikki is left?', 'कितनी चिक्की बची?'),
  steps: [
    step(
      'whole',
      bi(
        `This chikki has ${CHIKKI.rows} rows of ${CHIKKI.cols} pieces. That is ${CHIKKI_TOTAL} pieces in all.`,
        `इस चिक्की में ${CHIKKI.cols}-${CHIKKI.cols} टुकड़ों की ${CHIKKI.rows} पंक्तियाँ हैं। कुल ${CHIKKI_TOTAL} टुकड़े।`,
      ),
      d => {
        chikkiAt(d, () => true, { at: 0.2 });
        equation(d, same(`${CHIKKI.cols} + ${CHIKKI.cols} + ${CHIKKI.cols} + ${CHIKKI.cols} = ${CHIKKI_TOTAL}`), 1.2);
      },
      ['piece'],
    ),
    step(
      'three-sides',
      bi(
        `Shabnam eats from 3 sides. Count what is left: ${threeLeft} pieces. ${threeLeft} + ${threeLeft} = ${CHIKKI_TOTAL}. So half is left.`,
        `शबनम तीन ओर से खाती है। बचे टुकड़े गिनो: ${threeLeft}। ${threeLeft} + ${threeLeft} = ${CHIKKI_TOTAL}। तो आधी चिक्की बची है।`,
      ),
      d => {
        chikkiAt(d, leftAfterThreeSides, { at: 0.2, eatenAt: 1 });
        d.text([160, 172], bi(`left: ${threeLeft} of ${CHIKKI_TOTAL}`, `बचे: ${CHIKKI_TOTAL} में से ${threeLeft}`), { size: 15, at: 2 });
        d.text([160, 194], bi('dashed = eaten', 'टूटी रेखा = खाया हुआ'), {
          size: 13,
          at: 1.6,
        });
        equation(d, bi(`${threeLeft} + ${threeLeft} = ${CHIKKI_TOTAL}: half is left`, `${threeLeft} + ${threeLeft} = ${CHIKKI_TOTAL}: आधी बची`), 2.6);
      },
      ['half', 'piece'],
      askAt(
        bi('How much chikki is left?', 'कितनी चिक्की बची है?'),
        VS_HALF_WORD[vsHalf(threeLeft, CHIKKI_TOTAL)],
        (['less', 'more'] as const).map(k => VS_HALF_WORD[k]),
        1,
        bi(
          `${threeLeft} pieces are left and ${CHIKKI_TOTAL - threeLeft} are eaten. Both are the same, so half is left.`,
          `${threeLeft} टुकड़े बचे और ${CHIKKI_TOTAL - threeLeft} खाए गए। दोनों बराबर हैं, तो आधी बची।`,
        ),
      ),
    ),
    step(
      'two-sides',
      bi(
        `Another chikki is eaten from 2 sides: the top and the left. ${CHIKKI_TOTAL - twoLeft} pieces are eaten. That is half.`,
        `दूसरी चिक्की दो ओर से खाई गई: ऊपर से और बाईं ओर से। ${CHIKKI_TOTAL - twoLeft} टुकड़े खाए गए। यह आधा है।`,
      ),
      d => {
        chikkiAt(d, leftAfterTwoSides, { at: 0.2, eatenAt: 1 });
        d.text([160, 174], bi(`eaten: ${CHIKKI_TOTAL - twoLeft} of ${CHIKKI_TOTAL}`, `खाए: ${CHIKKI_TOTAL} में से ${CHIKKI_TOTAL - twoLeft}`), {
          size: 15,
          at: 2,
        });
        equation(d, bi(`${CHIKKI_TOTAL - twoLeft} eaten, ${twoLeft} left: half each`, `${CHIKKI_TOTAL - twoLeft} खाए, ${twoLeft} बचे: दोनों आधे`), 2.4);
      },
      ['half', 'piece'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The old man's gifts (p. 110).

const lamp: Glyph = p => {
  p.line(
    [
      [-0.3, 1],
      [-0.3, -0.7],
    ],
    'ink',
    3,
  );
  p.line(
    [
      [-0.3, -0.7],
      [0.5, -0.7],
    ],
    'ink',
    3,
  );
  p.line(
    [
      [0.25, -0.7],
      [0.75, -0.7],
      [0.6, -0.45],
      [0.4, -0.45],
    ],
    'accent',
    2.5,
    true,
    'accent',
  );
  p.line(
    [
      [-0.95, -0.95],
      [-0.35, -0.95],
      [-0.45, -0.55],
      [-1, -0.55],
    ],
    'primary',
    2.5,
    true,
    'primary',
  );
  p.line(
    [
      [-0.6, 1],
      [0, 1],
    ],
    'ink',
    3,
  );
};

const blanket: Glyph = p => {
  p.line(
    [
      [-0.95, -0.55],
      [0.95, -0.55],
      [0.95, 0.55],
      [-0.95, 0.55],
    ],
    'ink',
    3,
    true,
    'tint',
  );
  [-0.2, 0.2].forEach(y =>
    p.line(
      [
        [-0.95, y],
        [0.95, y],
      ],
      'primary',
      2,
    ),
  );
};

/** A mango: a tilted oval. */
function mango(d: Draw, c: Pt, s: number, at: number): void {
  d.poly(
    ellipse(c, s, s * 0.7, 14).map(([x, y]) => [c[0] + (x - c[0]) * 0.95 - (y - c[1]) * 0.3, c[1] + (y - c[1]) + (x - c[0]) * 0.25] as Pt),
    { role: 'accent', stroke: 2, fill: 'glow', fillOpacity: 0.8, at, dur: 0.2 },
  );
}

/** Mango tree, solar lamp and blanket of the story. */
export const GIFTS = ['tree', 'lamp', 'blanket'] as const;
/** Mangoes shared between two children (our own number; the book's picture shows a few in a bowl). */
export const MANGOES = 6;

const oldMan: Lesson = {
  id: 'c3-maths-ch8-old-man',
  section: 'sharing',
  title: bi('Amit and Bala share', 'अमित और बाला का बँटवारा'),
  steps: [
    step(
      'gifts',
      bi(
        `An old man gives his two sons ${GIFTS.length} things: a mango tree, a solar lamp and a woollen blanket. They must share them.`,
        `एक बूढ़ा व्यक्ति अपने दो बेटों को ${GIFTS.length} चीज़ें देता है: आम का वृक्ष, सौर लैंप और ऊनी कंबल। उन्हें ये बाँटनी हैं।`,
      ),
      d => {
        person(d, {
          at: [44, 200],
          pose: 'stand',
          look: 'adult',
          height: 110,
          start: 0.1,
        });
        thing(d, 'tree', { at: [130, 200], size: 46, start: 0.5 });
        const onTree: Pt[] = [
          [118, 120],
          [140, 110],
          [128, 135],
          [150, 130],
        ];
        onTree.forEach((c, i) => mango(d, c, 5, 0.9 + i * 0.1));
        glyph(d, lamp, { at: [212, 160], size: 40, start: 1.2 });
        glyph(d, blanket, { at: [278, 184], size: 26, start: 1.6 });
        d.text([130, 222], bi('tree', 'वृक्ष'), { size: 13, at: 0.6 });
        d.text([212, 222], bi('lamp', 'लैंप'), { size: 13, at: 1.3 });
        d.text([278, 222], bi('blanket', 'कंबल'), { size: 13, at: 1.7 });
      },
      ['old', 'son', 'mango', 'tree'],
    ),
    step(
      'amit',
      bi(
        'Amit says: I keep the mangoes, you keep the tree. I keep the lamp at night, you keep it by day. I keep the blanket in winter.',
        'अमित कहता है: फल मेरे, वृक्ष तुम्हारा। लैंप रात में मेरे पास, दिन में तुम्हारे पास। कंबल शीतकाल में मेरे पास।',
      ),
      d => {
        d.text([110, 34], bi('Amit', 'अमित'), { size: 16, at: 0.1 });
        d.text([240, 34], bi('Bala', 'बाला'), { size: 16, at: 0.1 });
        d.line([175, 24], [175, 196], { role: 'grid', stroke: 1.5, at: 0.1 });
        // row 1: mangoes / tree without fruit
        [0, 1, 2].forEach(i => mango(d, [92 + i * 18, 64], 7, 0.3 + i * 0.1));
        thing(d, 'tree', { at: [240, 90], size: 18, start: 0.5 });
        // row 2: lamp at night / by day
        glyph(d, lamp, { at: [94, 122], size: 20, start: 1.2 });
        thing(d, 'moon', { at: [128, 112], size: 11, start: 1.3 });
        glyph(d, lamp, { at: [226, 122], size: 20, start: 1.4 });
        thing(d, 'sun', { at: [262, 112], size: 12, start: 1.5 });
        // row 3: blanket in winter / in summer
        glyph(d, blanket, { at: [96, 176], size: 18, start: 2 });
        d.text([120, 181], bi('winter', 'शीतकाल'), {
          size: 13,
          anchor: 'start',
          at: 2.1,
        });
        glyph(d, blanket, { at: [222, 176], size: 18, start: 2.2 });
        d.text([246, 181], bi('summer', 'ग्रीष्मकाल'), {
          size: 13,
          anchor: 'start',
          at: 2.3,
        });
      },
      ['mango', 'lamp', 'night', 'winter'],
    ),
    step(
      'fair',
      bi(
        'Bala gets a tree with no fruit. He gets the lamp when there is sunlight, and the blanket when it is hot. This is not fair.',
        'बाला को बिना फल का वृक्ष मिला। लैंप तब मिला जब धूप है, और कंबल तब जब गर्मी है। यह उचित नहीं है।',
      ),
      d => {
        thing(d, 'tree', { at: [80, 190], size: 40, start: 0.1 });
        glyph(d, lamp, { at: [170, 160], size: 32, start: 0.4 });
        thing(d, 'sun', { at: [206, 110], size: 14, start: 0.5 });
        glyph(d, blanket, { at: [260, 180], size: 24, start: 0.8 });
        thing(d, 'sun', { at: [290, 140], size: 12, start: 0.9 });
        d.text([160, 40], bi('Bala gets:', 'बाला को मिला:'), {
          size: 16,
          at: 0.1,
        });
        cross(d, [80, 212], 12, { at: 1.6 });
        cross(d, [170, 212], 12, { at: 1.8 });
        cross(d, [260, 212], 12, { at: 2 });
      },
      ['fair', 'son'],
      askAt(
        bi('Is Amit’s way of sharing fair?', 'क्या अमित का बाँटने का तरीका उचित है?'),
        bi('No', 'नहीं'),
        [bi('Yes', 'हाँ')],
        1,
        bi(
          'Bala gets the tree without fruit, the lamp by day and the blanket in summer.',
          'बाला को बिना फल का वृक्ष, दिन में लैंप और गर्मी में कंबल मिलता है।',
        ),
      ),
    ),
    step(
      'mangoes',
      bi(
        `A fair way: share the mangoes too. ${MANGOES} mangoes between 2 children: ${MANGOES / 2} each.`,
        `उचित तरीका: आम भी बाँटो। 2 बच्चों में ${MANGOES} आम: हर एक को ${MANGOES / 2}।`,
      ),
      d => {
        for (let i = 0; i < MANGOES; i++) {
          mango(d, [140 + (i % 3) * 20, 50 + Math.floor(i / 3) * 18], 8, 0.2 + i * 0.05);
        }
        [70, 210].forEach((x, j) => {
          d.poly(ellipse([x + 20, 160], 46, 14), {
            role: 'ink',
            stroke: 2.5,
            fill: 'tint',
            fillOpacity: 0.5,
            at: 0.6,
          });
          for (let k = 0; k < MANGOES / 2; k++) {
            mango(d, [x + k * 20, 150], 8, 1.4 + j * 0.6 + k * 0.15);
          }
        });
        d.text([90, 194], same(MANGOES / 2), { size: 16, at: 2.6 });
        d.text([230, 194], same(MANGOES / 2), { size: 16, at: 2.6 });
        equation(d, same(`${MANGOES / 2} + ${MANGOES / 2} = ${MANGOES}`), 2.8);
      },
      ['mango', 'share', 'half'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Half and double (p. 111).

/** A bracket under the number labels of a line at y 120, from x a to x b, with the distance written under it. */
function gapBracket(d: Draw, a: number, b: number, label: Bi, at: number): void {
  const y = 150;
  d.path(
    [
      [a, y - 6],
      [a, y],
      [b, y],
      [b, y - 6],
    ],
    { role: 'accent', stroke: 2.5, at, dur: 0.3 },
  );
  d.text([(a + b) / 2, y + 20], label, {
    size: 16,
    role: 'accent',
    at: at + 0.2,
  });
}

/** The rounds of marbles (p. 111): [fewer, more]; the fewer is half of the more. */
export const MARBLE_ROUNDS: ReadonlyArray<readonly [number, number]> = [
  [3, 6],
  [4, 8],
  [5, 10],
  [6, 12],
];
export const double = (n: number) => n * 2;
export const halfOf = (n: number) => n / 2;
/** "On a number line, how far is 13 from the double of 7? How far is 5 from half of 14?" */
export const FAR = {
  double: { of: 7, from: 13 },
  half: { of: 14, from: 5 },
} as const;
export const farFromDouble = Math.abs(FAR.double.from - double(FAR.double.of));
export const farFromHalf = Math.abs(FAR.half.from - halfOf(FAR.half.of));

const halfDouble: Lesson = {
  id: 'c3-maths-ch8-half-double',
  section: 'half-double',
  title: bi('Half and double', 'आधा और दोगुना'),
  steps: [
    step(
      'marbles',
      bi(
        `One child has ${MARBLE_ROUNDS[0]?.[0] ?? 0} marbles. The other has ${MARBLE_ROUNDS[0]?.[1] ?? 0}. ${MARBLE_ROUNDS[0]?.[0] ?? 0} is half of ${
          MARBLE_ROUNDS[0]?.[1] ?? 0
        }. ${MARBLE_ROUNDS[0]?.[1] ?? 0} is double of ${MARBLE_ROUNDS[0]?.[0] ?? 0}.`,
        `एक बच्चे के पास ${MARBLE_ROUNDS[0]?.[0] ?? 0} कंचे हैं। दूसरे के पास ${MARBLE_ROUNDS[0]?.[1] ?? 0}। ${MARBLE_ROUNDS[0]?.[0] ?? 0}, ${
          MARBLE_ROUNDS[0]?.[1] ?? 0
        } का आधा है। ${MARBLE_ROUNDS[0]?.[1] ?? 0}, ${MARBLE_ROUNDS[0]?.[0] ?? 0} का दोगुना है।`,
      ),
      d => {
        const [a, b] = MARBLE_ROUNDS[0] ?? [0, 0];
        marbleRows(d, 60, 80, a, { perRow: 3, gap: 22, r: 9, at: 0.2 });
        marbleRows(d, 190, 80, b, { perRow: 3, gap: 22, r: 9, at: 0.8 });
        // the double is the same row twice: a dashed line splits it into two equal halves
        d.line([178, 91], [256, 91], {
          role: 'ink',
          stroke: 1.5,
          dash: true,
          at: 1.8,
        });
        d.text([82, 150], same(a), { size: 20, at: 0.4 });
        d.text([212, 150], same(b), { size: 20, at: 1 });
        d.text([82, 176], PART_WORD.half, { size: 15, role: 'primary', at: 2 });
        d.text([212, 176], bi('double', 'दोगुना'), {
          size: 15,
          role: 'primary',
          at: 2.2,
        });
        equation(d, same(`${a} + ${a} = ${double(a)}`), 2.6);
      },
      ['half', 'double'],
    ),
    step(
      'rounds',
      bi(
        'More rounds. In each row, the left number is half of the right one. The right one is double the left.',
        'और बारियाँ। हर पंक्ति में बाईं संख्या दाईं की आधी है। दाईं संख्या बाईं की दोगुनी है।',
      ),
      d => {
        d.text([80, 34], PART_WORD.half, {
          size: 15,
          role: 'primary',
          at: 0.1,
        });
        d.text([240, 34], bi('double', 'दोगुना'), {
          size: 15,
          role: 'primary',
          at: 0.1,
        });
        MARBLE_ROUNDS.slice(1).forEach(([a, b], i) => {
          const y = 66 + i * 52;
          marbleRows(d, 30, y, a, {
            perRow: 6,
            gap: 15,
            r: 6,
            at: 0.3 + i * 0.8,
          });
          marbleRows(d, 170, y - 8, b, {
            perRow: a,
            gap: 15,
            r: 6,
            at: 0.5 + i * 0.8,
          });
          d.text([132, y + 6], same(a), { size: 17, at: 0.6 + i * 0.8 });
          d.text([290, y + 6], same(b), { size: 17, at: 0.8 + i * 0.8 });
        });
      },
      ['half', 'double', 'number'],
      askAt(
        bi('6 marbles are ___ of 12 marbles.', '6 कंचे 12 कंचों के ___ हैं।'),
        bi('half', 'आधे'),
        [bi('double', 'दोगुने')],
        0,
        bi(`${halfOf(12)} + ${halfOf(12)} = 12, so 6 is half of 12.`, `${halfOf(12)} + ${halfOf(12)} = 12, तो 6, 12 का आधा है।`),
      ),
    ),
    step(
      'far-double',
      bi(
        `How far is ${FAR.double.from} from the double of ${FAR.double.of}? The double of ${FAR.double.of} is ${double(
          FAR.double.of,
        )}. It is ${farFromDouble} away.`,
        `${FAR.double.of} के दोगुने से ${FAR.double.from} कितनी दूर है? ${FAR.double.of} का दोगुना ${double(FAR.double.of)} है। दूरी ${farFromDouble} है।`,
      ),
      d => {
        const nl = numberLine(d, {
          min: 0,
          max: 17,
          x0: 24,
          x1: 296,
          y: 120,
          size: 12,
          at: 0.1,
        });
        const p7 = nl.at(FAR.double.of);
        const p14 = nl.at(double(FAR.double.of));
        const p13 = nl.at(FAR.double.from);
        d.path(arc([(nl.at(0)[0] + p7[0]) / 2, 120], (p7[0] - nl.at(0)[0]) / 2, 180, 360, 16, 26), { role: 'primary', stroke: 2.5, at: 1 });
        d.path(arc([(p7[0] + p14[0]) / 2, 120], (p14[0] - p7[0]) / 2, 180, 360, 16, 26), { role: 'primary', stroke: 2.5, at: 1.6 });
        d.text([(nl.at(0)[0] + p7[0]) / 2, 86], same(FAR.double.of), {
          size: 15,
          role: 'primary',
          at: 1.2,
        });
        d.text([(p7[0] + p14[0]) / 2, 86], same(FAR.double.of), {
          size: 15,
          role: 'primary',
          at: 1.8,
        });
        d.circle(p14, 6, {
          role: 'accent',
          fill: 'accent',
          fillOpacity: 1,
          at: 2.2,
        });
        d.circle(p13, 6, { role: 'ink', stroke: 2.5, at: 2.4 });
        gapBracket(d, p13[0], p14[0], same(farFromDouble), 2.8);
        equation(
          d,
          bi(
            `${FAR.double.of} + ${FAR.double.of} = ${double(FAR.double.of)}; ${double(FAR.double.of)} − ${FAR.double.from} = ${farFromDouble}`,
            `${FAR.double.of} + ${FAR.double.of} = ${double(FAR.double.of)}; ${double(FAR.double.of)} − ${FAR.double.from} = ${farFromDouble}`,
          ),
          3.2,
        );
      },
      ['double', 'number line'],
      askAt(
        bi(`How far is ${FAR.double.from} from the double of ${FAR.double.of}?`, `${FAR.double.of} के दोगुने से ${FAR.double.from} कितनी दूर है?`),
        same(farFromDouble),
        [same(FAR.double.from - FAR.double.of), same(FAR.double.of)],
        0,
        bi(
          `Double of ${FAR.double.of} is ${double(FAR.double.of)}. From ${FAR.double.from} to ${double(FAR.double.of)} is ${farFromDouble}.`,
          `${FAR.double.of} का दोगुना ${double(FAR.double.of)} है। ${FAR.double.from} से ${double(FAR.double.of)} तक ${farFromDouble} है।`,
        ),
      ),
    ),
    step(
      'far-half',
      bi(
        `How far is ${FAR.half.from} from half of ${FAR.half.of}? Half of ${FAR.half.of} is ${halfOf(FAR.half.of)}. It is ${farFromHalf} away.`,
        `${FAR.half.of} के आधे से ${FAR.half.from} कितनी दूर है? ${FAR.half.of} का आधा ${halfOf(FAR.half.of)} है। दूरी ${farFromHalf} है।`,
      ),
      d => {
        const nl = numberLine(d, {
          min: 0,
          max: 17,
          x0: 24,
          x1: 296,
          y: 120,
          size: 12,
          at: 0.1,
        });
        const h = halfOf(FAR.half.of);
        const p0 = nl.at(0);
        const ph = nl.at(h);
        const pf = nl.at(FAR.half.of);
        const p5 = nl.at(FAR.half.from);
        d.line([p0[0], 74], [pf[0], 74], { role: 'ink', stroke: 2, at: 0.8 });
        d.text([(p0[0] + pf[0]) / 2, 64], same(FAR.half.of), {
          size: 15,
          at: 0.9,
        });
        d.line([ph[0], 70], [ph[0], 116], {
          role: 'primary',
          stroke: 2.5,
          dash: true,
          at: 1.4,
        });
        d.text([(p0[0] + ph[0]) / 2, 96], PART_WORD.half, {
          size: 14,
          role: 'primary',
          at: 1.6,
        });
        d.text([(ph[0] + pf[0]) / 2, 96], PART_WORD.half, {
          size: 14,
          role: 'primary',
          at: 1.6,
        });
        d.circle(ph, 6, {
          role: 'accent',
          fill: 'accent',
          fillOpacity: 1,
          at: 2,
        });
        d.circle(p5, 6, { role: 'ink', stroke: 2.5, at: 2.2 });
        gapBracket(d, p5[0], ph[0], same(farFromHalf), 2.6);
        equation(d, same(`${h} − ${FAR.half.from} = ${farFromHalf}`), 3);
      },
      ['half', 'number line'],
      askAt(
        bi(`How far is ${FAR.half.from} from half of ${FAR.half.of}?`, `${FAR.half.of} के आधे से ${FAR.half.from} कितनी दूर है?`),
        same(farFromHalf),
        [same(halfOf(FAR.half.of)), same(FAR.half.of - FAR.half.from)],
        2,
        bi(
          `Half of ${FAR.half.of} is ${halfOf(FAR.half.of)}. From ${FAR.half.from} to ${halfOf(FAR.half.of)} is ${farFromHalf}.`,
          `${FAR.half.of} का आधा ${halfOf(FAR.half.of)} है। ${FAR.half.from} से ${halfOf(FAR.half.of)} तक ${farFromHalf} है।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Guess who am I? (p. 112)

/** "I have less than the double of `lessThanDoubleOf`. I have more than the half of `moreThanHalfOf`." */
export const GUESS: ReadonlyArray<{
  lessThanDoubleOf: number;
  moreThanHalfOf: number;
  options: readonly number[];
}> = [
  { lessThanDoubleOf: 3, moreThanHalfOf: 8, options: [4, 5, 6] },
  { lessThanDoubleOf: 4, moreThanHalfOf: 10, options: [8, 6, 3] },
];
export const guess = (g: (typeof GUESS)[number]): number[] => g.options.filter(n => n < double(g.lessThanDoubleOf) && n > halfOf(g.moreThanHalfOf));

function guessStep(id: string, g: (typeof GUESS)[number], withCheck: boolean) {
  const answer = guess(g)[0] ?? 0;
  const lo = halfOf(g.moreThanHalfOf);
  const hi = double(g.lessThanDoubleOf);
  return step(
    id,
    bi(
      `Clues: less than double of ${g.lessThanDoubleOf}, that is less than ${hi}. More than half of ${g.moreThanHalfOf}, that is more than ${lo}. So: ${answer}.`,
      `संकेत: ${g.lessThanDoubleOf} के दोगुने से कम, यानी ${hi} से कम। ${g.moreThanHalfOf} के आधे से अधिक, यानी ${lo} से अधिक। तो: ${answer}।`,
    ),
    d => {
      d.text([160, 30], bi(`less than ${hi}, more than ${lo}`, `${hi} से कम, ${lo} से अधिक`), { size: 15, at: 0.1 });
      g.options.forEach((n, i) => {
        const cx = 60 + i * 100;
        d.poly(ellipse([cx, 100], 44, 22), {
          role: 'ink',
          stroke: 2,
          fill: 'tint',
          fillOpacity: 0.5,
          at: 0.3 + i * 0.3,
        });
        const perRow = Math.ceil(n / 2);
        marbleRows(d, cx - ((perRow - 1) * 13) / 2, 92, n, {
          perRow,
          gap: 13,
          r: 5.5,
          at: 0.4 + i * 0.3,
        });
        d.text([cx, 146], bi(`${n} marbles`, `${n} कंचे`), {
          size: 14,
          at: 0.5 + i * 0.3,
        });
        if (n === answer) {
          d.poly(ellipse([cx, 100], 50, 29), {
            role: 'primary',
            stroke: 3.5,
            dash: true,
            at: 2.2,
          });
          tick(d, [cx, 172], 12, { at: 2.4 });
        } else {
          cross(d, [cx, 172], 12, { at: 1.8 });
          d.text([cx, 196], n >= hi ? bi(`not less than ${hi}`, `${hi} से कम नहीं`) : bi(`not more than ${lo}`, `${lo} से अधिक नहीं`), {
            size: 12,
            role: 'accent',
            at: 1.9,
          });
        }
      });
    },
    ['double', 'half', 'number'],
    withCheck
      ? askAt(
          bi(
            `Less than double of ${g.lessThanDoubleOf}. More than half of ${g.moreThanHalfOf}. Who am I?`,
            `${g.lessThanDoubleOf} के दोगुने से कम। ${g.moreThanHalfOf} के आधे से अधिक। मैं कौन हूँ?`,
          ),
          bi(`${answer} marbles`, `${answer} कंचे`),
          g.options.filter(n => n !== answer).map(n => bi(`${n} marbles`, `${n} कंचे`)),
          g.options.indexOf(answer),
          bi(`${answer} is less than ${hi} and more than ${lo}.`, `${answer}, ${hi} से कम और ${lo} से अधिक है।`),
        )
      : undefined,
  );
}

const guessWho: Lesson = {
  id: 'c3-maths-ch8-guess-who',
  section: 'half-double',
  title: bi('Guess who I am', 'पहचानो, मैं कौन हूँ?'),
  steps: GUESS.map((g, i) => guessStep(i === 0 ? 'first' : 'second', g, i === GUESS.length - 1)),
};

// ---------------------------------------------------------------------------------------------------
// Quarter (p. 112-113).

const quarter: Lesson = {
  id: 'c3-maths-ch8-quarter',
  section: 'quarter',
  title: bi('A quarter', 'एक-चौथाई'),
  steps: [
    step(
      'four',
      bi(
        'A chikki is shared equally among 4 children. Each share is called a quarter.',
        'एक चिक्की 4 बच्चों में बराबर बाँटी जाती है। हर हिस्सा एक-चौथाई कहलाता है।',
      ),
      d => {
        const s = 40;
        const x = 160 - s;
        const y = 40;
        const moves: Pt[] = [
          [-70, -4],
          [70, -4],
          [70, 40],
          [-70, 40],
        ];
        cut.grid4(x, y, 2 * s, 2 * s).forEach((p, i) => {
          d.poly(p, {
            role: 'accent',
            stroke: 2.5,
            fill: 'glow',
            fillOpacity: 0.6,
            at: 0.2,
            move: { at: 1, dur: 0.8, translate: moves[i] ?? [0, 0] },
          });
        });
        // under each piece once it has moved: piece centre + half a piece + a gap
        cut.grid4(x, y, 2 * s, 2 * s).forEach((p, i) => {
          const m = moves[i] ?? [0, 0];
          const cx = (p[0]?.[0] ?? 0) + s / 2 + m[0];
          const bottom = (p[2]?.[1] ?? 0) + m[1];
          tag(d, [cx, bottom + 19], PART_WORD.quarter, {
            size: 13,
            at: 1.9 + i * 0.15,
          });
        });
        equation(d, bi('4 equal shares: each is a quarter', '4 बराबर हिस्से: हर एक, एक-चौथाई'), 2.6);
      },
      ['quarter', 'share'],
    ),
    step(
      'half-of-half',
      bi(
        'Fold a paper in half. Fold it in half again. Open it: 4 equal parts. A quarter is half of a half.',
        'कागज को आधा मोड़ो। फिर से आधा मोड़ो। खोलो: 4 बराबर भाग। एक-चौथाई, आधे का आधा है।',
      ),
      d => {
        partsOf(
          d,
          [
            [
              [20, 70],
              [100, 70],
              [100, 150],
              [20, 150],
            ],
          ],
          [],
          { at: 0.1 },
        );
        partsOf(d, cut.strips(120, 70, 80, 80, 2), [0], { at: 0.8 });
        partsOf(d, cut.grid4(220, 70, 80, 80), [0], { at: 1.6 });
        d.text([60, 170], bi('whole', 'पूरा'), { size: 14, at: 0.3 });
        d.text([160, 170], PART_WORD.half, { size: 14, at: 1 });
        d.text([260, 170], PART_WORD.quarter, { size: 14, at: 1.8 });
        d.text([110, 114], '→', { size: 16, at: 0.7 });
        d.text([210, 114], '→', { size: 16, at: 1.5 });
        equation(d, bi('half of a half = a quarter', 'आधे का आधा = एक-चौथाई'), 2.4);
      },
      ['paper', 'half', 'quarter'],
    ),
    step(
      'four-quarters',
      bi(
        `Put the quarters together. ${QUARTERS_IN_WHOLE} quarters make 1 whole.`,
        `चौथाई भागों को साथ रखो। ${QUARTERS_IN_WHOLE} एक-चौथाई मिलकर 1 पूरा बनाते हैं।`,
      ),
      d => {
        const moves: Pt[] = [
          [26, -26],
          [26, 26],
          [-26, 26],
          [-26, -26],
        ];
        cut.wedges(160, 105, 58, QUARTERS_IN_WHOLE).forEach((p, i) => {
          const m = moves[i] ?? [0, 0];
          d.poly(
            p.map(([x, y]) => [x + m[0], y + m[1]] as Pt),
            {
              role: 'ink',
              stroke: 2.5,
              fill: 'glow',
              fillOpacity: 0.5,
              at: 0.2 + i * 0.2,
              move: { at: 1.4, dur: 1, translate: [-m[0], -m[1]] },
            },
          );
        });
        equation(d, bi(`${QUARTERS_IN_WHOLE} quarters = 1 whole`, `${QUARTERS_IN_WHOLE} एक-चौथाई = 1 पूरा`), 2.6);
      },
      ['quarter', 'one fourth'],
      askAt(
        bi('How many quarters make a whole?', 'एक पूरे में कितने एक-चौथाई होते हैं?'),
        same(QUARTERS_IN_WHOLE),
        [same(2), same(3)],
        2,
        bi('A whole shared by 4 gives 4 quarters.', 'पूरे को 4 में बाँटने पर 4 एक-चौथाई बनते हैं।'),
      ),
    ),
    step(
      'ways',
      bi(
        'There are many ways to make quarters. Each way has 4 equal parts. One part is a quarter.',
        'चौथाई बनाने के कई तरीके हैं। हर तरीके में 4 बराबर भाग हैं। एक भाग एक-चौथाई है।',
      ),
      d => {
        partsOf(d, cut.grid4(24, 64, 76, 76), [0], { at: 0.2 });
        partsOf(d, cut.strips(122, 64, 76, 76, 4), [0], { at: 0.9 });
        partsOf(d, cut.crossDiagonals(220, 64, 76, 76), [0], { at: 1.6 });
        [62, 160, 258].forEach((x, i) => d.text([x, 164], PART_WORD.quarter, { size: 14, at: 0.5 + i * 0.7 }));
      },
      ['quarter', 'square'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Half or quarter? (p. 114)

export const BIRDS = { total: 8, shabnam: 4, mukta: 2 } as const;
export const FLOWERS = { total: 16, lakshanya: 4, peehu: 8 } as const;

/**
 * A small bird facing right, centred on `c`. A coloured bird has a filled, thick-edged body; a plain one is a thin
 * outline (dashed when `dash`), so the two differ without colour.
 */
function bird(d: Draw, c: Pt, s: number, coloured: boolean, at: number, dash = false): void {
  const [x, y] = c;
  const body = {
    role: coloured ? 'accent' : 'ink',
    stroke: coloured ? 2.5 : 1.5,
    at,
    dur: 0.3,
    dash,
  } as const;
  d.poly(ellipse([x - s * 0.15, y + s * 0.1], s * 0.6, s * 0.38, 16), {
    ...body,
    fill: coloured ? 'accent' : undefined,
    fillOpacity: coloured ? 0.55 : undefined,
  });
  d.circle([x + s * 0.55, y - s * 0.25], s * 0.24, {
    ...body,
    fill: coloured ? 'accent' : undefined,
    fillOpacity: coloured ? 0.55 : undefined,
  });
  d.poly(
    [
      [x + s * 0.76, y - s * 0.32],
      [x + s, y - s * 0.22],
      [x + s * 0.76, y - s * 0.14],
    ],
    { ...body, stroke: 1.5 },
  );
  d.path(
    [
      [x - s * 0.5, y],
      [x - s * 0.15, y - s * 0.35],
      [x + s * 0.15, y + s * 0.05],
    ],
    { ...body, stroke: 1.5 },
  );
}

/** A card of `total` birds in two rows; the first `coloured` are filled. */
function birdCard(d: Draw, x: number, y: number, total: number, coloured: number, at: number): void {
  d.rect([x, y], [x + 136, y + 74], {
    role: 'ink',
    stroke: 2,
    fill: 'tint',
    fillOpacity: 0.4,
    at,
  });
  for (let i = 0; i < total; i++) {
    bird(d, [x + 20 + (i % 4) * 32, y + 20 + Math.floor(i / 4) * 34], 13, i < coloured, at + 0.2 + i * 0.08);
  }
}

/** A string of flowers hanging down from (x, y), `n` flowers, `gap` apart. */
function garland(d: Draw, x: number, y: number, n: number, gap: number, at: number): void {
  d.line([x, y], [x, y + (n + 0.3) * gap], {
    role: 'ink',
    stroke: 1.5,
    at,
    dur: 0.3,
  });
  for (let i = 0; i < n; i++) {
    thing(d, 'flower', {
      at: [x, y + (i + 0.8) * gap],
      size: 7,
      start: at + 0.2 + i * 0.1,
    });
  }
}

const halfOrQuarter: Lesson = {
  id: 'c3-maths-ch8-half-or-quarter',
  section: 'quarter',
  title: bi('Half or a quarter?', 'आधा या एक-चौथाई?'),
  steps: [
    step(
      'birds',
      bi(
        `Each card has ${BIRDS.total} birds. Shabnam colours ${BIRDS.shabnam}: half. Mukta colours ${BIRDS.mukta}: a quarter.`,
        `हर पत्रक पर ${BIRDS.total} पक्षी हैं। शबनम ${BIRDS.shabnam} रंगती है: आधे। मुक्ता ${BIRDS.mukta} रंगती है: एक-चौथाई।`,
      ),
      d => {
        d.text([84, 40], bi('Shabnam', 'शबनम'), { size: 15, at: 0.1 });
        d.text([236, 40], bi('Mukta', 'मुक्ता'), { size: 15, at: 0.1 });
        birdCard(d, 16, 54, BIRDS.total, BIRDS.shabnam, 0.2);
        birdCard(d, 168, 54, BIRDS.total, BIRDS.mukta, 1);
        const a = partName(BIRDS.shabnam, BIRDS.total);
        const b = partName(BIRDS.mukta, BIRDS.total);
        d.text([84, 154], bi(`${BIRDS.shabnam} of ${BIRDS.total}`, `${BIRDS.total} में से ${BIRDS.shabnam}`), { size: 15, at: 2.2 });
        d.text([236, 154], bi(`${BIRDS.mukta} of ${BIRDS.total}`, `${BIRDS.total} में से ${BIRDS.mukta}`), { size: 15, at: 2.4 });
        if (a !== 'other') {
          d.text([84, 178], PART_WORD[a], {
            size: 16,
            role: 'primary',
            at: 2.6,
          });
        }
        if (b !== 'other') {
          d.text([236, 178], PART_WORD[b], {
            size: 16,
            role: 'primary',
            at: 2.8,
          });
        }
      },
      ['birds', 'half', 'quarter'],
    ),
    step(
      'double',
      bi(
        `Shabnam coloured ${BIRDS.shabnam}. Mukta coloured ${BIRDS.mukta}. ${BIRDS.mukta} + ${BIRDS.mukta} = ${BIRDS.shabnam}, so Shabnam coloured double.`,
        `शबनम ने ${BIRDS.shabnam} रंगे। मुक्ता ने ${BIRDS.mukta} रंगे। ${BIRDS.mukta} + ${BIRDS.mukta} = ${BIRDS.shabnam}, तो शबनम ने दोगुने रंगे।`,
      ),
      d => {
        for (let i = 0; i < BIRDS.shabnam; i++) {
          bird(d, [80 + i * 44, 66], 17, true, 0.2 + i * 0.1);
        }
        for (let i = 0; i < BIRDS.mukta; i++) {
          bird(d, [80 + i * 44, 136], 17, true, 0.8 + i * 0.1);
          bird(d, [80 + (i + BIRDS.mukta) * 44, 136], 17, false, 1.6 + i * 0.1, true);
        }
        d.text([40, 72], same(BIRDS.shabnam), { size: 18, at: 0.4 });
        d.text([40, 142], same(BIRDS.mukta), { size: 18, at: 1 });
        d.text([270, 72], bi('Shabnam', 'शबनम'), { size: 13, at: 0.4 });
        d.text([270, 142], bi('Mukta', 'मुक्ता'), { size: 13, at: 1 });
        equation(d, same(`${BIRDS.mukta} + ${BIRDS.mukta} = ${BIRDS.shabnam}`), 2.2);
      },
      ['birds', 'double'],
      askAt(
        bi('Shabnam coloured ___ the number of birds that Mukta coloured.', 'शबनम ने मुक्ता की तुलना में ___ पक्षी रंगे।'),
        double(BIRDS.mukta) === BIRDS.shabnam ? bi('double', 'दोगुने') : bi('half', 'आधे'),
        [double(BIRDS.mukta) === BIRDS.shabnam ? bi('half', 'आधे') : bi('double', 'दोगुने')],
        1,
        bi(`${BIRDS.shabnam} is double of ${BIRDS.mukta}.`, `${BIRDS.shabnam}, ${BIRDS.mukta} का दोगुना है।`),
      ),
    ),
    step(
      'flowers',
      bi(
        `Lakshanya and Peehu have ${FLOWERS.total} flowers each. Lakshanya ties ${FLOWERS.lakshanya}: a quarter. Peehu ties ${FLOWERS.peehu}: half.`,
        `लक्षण्या और पीहू के पास ${FLOWERS.total}-${FLOWERS.total} पुष्प हैं। लक्षण्या ${FLOWERS.lakshanya} पिरोती है: एक-चौथाई। पीहू ${FLOWERS.peehu} पिरोती है: आधे।`,
      ),
      d => {
        d.text([84, 30], bi('Lakshanya', 'लक्षण्या'), { size: 14, at: 0.1 });
        d.text([236, 30], bi('Peehu', 'पीहू'), { size: 14, at: 0.1 });
        // flowers left in the plate as a grid, the tied ones on the string
        [
          { x: 16, tied: FLOWERS.lakshanya },
          { x: 168, tied: FLOWERS.peehu },
        ].forEach(({ x, tied }, j) => {
          garland(d, x + 14, 42, tied, 17, 0.3 + j * 0.8);
          const rest = FLOWERS.total - tied;
          for (let i = 0; i < rest; i++) {
            thing(d, 'flower', {
              at: [x + 46 + (i % 4) * 22, 56 + Math.floor(i / 4) * 22],
              size: 8,
              start: 0.4 + j * 0.8 + i * 0.03,
            });
          }
          const name = partName(tied, FLOWERS.total);
          d.text([x + 80, 196], bi(`tied ${tied} of ${FLOWERS.total}`, `${FLOWERS.total} में से ${tied} पिरोए`), { size: 13, at: 2 + j * 0.3 });
          if (name !== 'other') {
            d.text([x + 80, 218], PART_WORD[name], {
              size: 15,
              role: 'primary',
              at: 2.2 + j * 0.3,
            });
          }
        });
      },
      ['flower', 'garland', 'quarter'],
      askAt(
        bi(
          `Lakshanya tied ${FLOWERS.lakshanya} of her ${FLOWERS.total} flowers. What part did she tie?`,
          `लक्षण्या ने ${FLOWERS.total} में से ${FLOWERS.lakshanya} पुष्प पिरोए। कितना भाग पिरोया?`,
        ),
        bi('A quarter', 'एक-चौथाई'),
        [bi('Half', 'आधा')],
        0,
        bi(
          `${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} = ${FLOWERS.total}. So ${FLOWERS.lakshanya} is a quarter.`,
          `${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} + ${FLOWERS.lakshanya} = ${FLOWERS.total}। तो ${FLOWERS.lakshanya} एक-चौथाई है।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Quarters and whole, three-quarters (p. 114-116).

/** Shapes of "Tick the shapes that show three-quarters", our own. */
export const THREE_Q_SHAPES: ReadonlyArray<{
  label: string;
  parts: number;
  shaded: number;
  kind: 'circle' | 'bar' | 'square';
}> = [
  { label: 'A', parts: 4, shaded: 2, kind: 'bar' },
  { label: 'B', parts: 4, shaded: 3, kind: 'circle' },
  { label: 'C', parts: 4, shaded: 1, kind: 'square' },
];
export const threeQuarterShape = THREE_Q_SHAPES.find(s => partName(s.shaded, s.parts) === 'three-quarters')?.label ?? '';

const quartersWhole: Lesson = {
  id: 'c3-maths-ch8-quarters-whole',
  section: 'three-quarters',
  title: bi('Quarters and the whole', 'चौथाई और पूरा'),
  steps: [
    step(
      'count-up',
      bi('Shade one quarter at a time. 2 quarters make a half. 4 quarters make the whole.', 'एक-एक चौथाई छायांकित करो। 2 चौथाई मिलकर आधा। 4 चौथाई मिलकर पूरा।'),
      d => {
        [1, 2, 3, 4].forEach((n, i) => {
          const cx = 46 + i * 76;
          partsOf(
            d,
            cut.wedges(cx, 96, 32, QUARTERS_IN_WHOLE),
            Array.from({ length: n }, (_, k) => k),
            { at: 0.2 + i * 0.7, every: 0.1 },
          );
          d.text([cx, 150], quarters(n), { size: 13, at: 0.5 + i * 0.7 });
          const name = partName(n, QUARTERS_IN_WHOLE);
          if (name === 'half' || name === 'whole') {
            d.text([cx, 170], name === 'half' ? bi('(half)', '(आधा)') : bi('(whole)', '(पूरा)'), { size: 13, role: 'primary', at: 0.6 + i * 0.7 });
          }
        });
      },
      ['quarter', 'half', 'circle'],
    ),
    step(
      'three',
      bi(
        'Three quarters: 3 of the 4 equal parts are shaded. Only one quarter is not shaded.',
        'तीन-चौथाई: 4 बराबर भागों में से 3 छायांकित हैं। केवल एक चौथाई छायांकित नहीं है।',
      ),
      d => {
        partsOf(d, cut.grid4(30, 56, 100, 100), [0, 1, 2], { at: 0.2 });
        partsOf(d, cut.strips(170, 76, 120, 60, 4), [0, 1, 2], { at: 1.2 });
        d.text([80, 180], PART_WORD['three-quarters'], { size: 15, at: 1 });
        d.text([230, 180], PART_WORD['three-quarters'], { size: 15, at: 2 });
      },
      ['quarter', 'square'],
    ),
    step(
      'which',
      bi(
        'Which shape shows three quarters? Each shape has 4 equal parts. Count the shaded parts.',
        'कौन-सी आकृति तीन-चौथाई दिखाती है? हर आकृति में 4 बराबर भाग हैं। छायांकित भाग गिनो।',
      ),
      d => {
        THREE_Q_SHAPES.forEach((s, i) => {
          const cx = 60 + i * 100;
          const parts =
            s.kind === 'circle'
              ? cut.wedges(cx, 96, 38, s.parts)
              : s.kind === 'square'
              ? cut.grid4(cx - 36, 60, 72, 72)
              : cut.strips(cx - 40, 76, 80, 40, s.parts);
          partsOf(
            d,
            parts,
            Array.from({ length: s.shaded }, (_, k) => k),
            { at: 0.2 + i * 0.4, every: 0.1 },
          );
          d.text([cx, 162], s.label, { size: 18, at: 0.3 + i * 0.4 });
          if (s.label === threeQuarterShape) {
            tick(d, [cx, 186], 12, { at: 2.2 });
          }
        });
      },
      ['quarter'],
      askAt(
        bi('Which shape shows three quarters?', 'कौन-सी आकृति तीन-चौथाई दिखाती है?'),
        same(threeQuarterShape),
        THREE_Q_SHAPES.filter(s => s.label !== threeQuarterShape).map(s => same(s.label)),
        THREE_Q_SHAPES.findIndex(s => s.label === threeQuarterShape),
        bi('It has 4 equal parts and 3 of them are shaded.', 'इसमें 4 बराबर भाग हैं और उनमें से 3 छायांकित हैं।'),
      ),
    ),
  ],
};

const sections: Section[] = [
  { id: 'fair', title: bi('Fair share', 'उचित हिस्सा'), ref: '8' },
  { id: 'half', title: bi('Half', 'आधा'), ref: '8' },
  { id: 'sharing', title: bi('Sharing fairly', 'उचित बँटवारा'), ref: '8' },
  {
    id: 'half-double',
    title: bi('Half and double', 'आधा और दोगुना'),
    ref: '8',
  },
  { id: 'quarter', title: bi('Quarter', 'एक-चौथाई'), ref: '8' },
  {
    id: 'three-quarters',
    title: bi('Quarters and whole', 'चौथाई और पूरा'),
    ref: '8',
  },
];

export const CHAPTER_8: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 8,
  topicId: 'class3.maths.8',
  title: chapterTitle(3, 'maths', 8),
  sections,
  lessons: [fairShare, half, chikki, waysToHalf, oldMan, halfDouble, guessWho, quarter, halfOrQuarter, quartersWhole],
};
