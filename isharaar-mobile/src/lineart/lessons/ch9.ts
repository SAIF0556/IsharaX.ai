import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints, dist, pt, reflectPoint, rotatePoint } from '@/lineart/geometry';
import { polar } from '@/lineart/gen/angles';
import { View, cornerNames, equation, regularPolygon } from '@/lineart/gen/shapes';
import {
  anglesOfSymmetry,
  axisEnds,
  drawFigure,
  ellipse,
  figureCentre,
  mirrorFigure,
  sameFigure,
  mirrorPts,
  petals,
  radialArms,
  symmetryAxes,
  turnPts,
  unfoldQuarter,
  type Figure,
} from '@/lineart/gen/symmetry';
import type { Cell } from '@/lineart/geometry';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import { both, type Bi, type Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 9: Symmetry (Hindi book `fhgp109`). Every count of lines or angles of symmetry
 * in a picture is found by `gen/symmetry.ts` (reflect or turn the figure and test that it lands on itself).
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
const C: Pt = [160, 105];
const V: Pt = [160, 0];
const VB: Pt = [160, 240];

/** "1 line" / "3 lines". */
const lines = (n: number): Bi => ({ en: `${n} ${n === 1 ? 'line' : 'lines'}`, hi: `${n} ${n === 1 ? 'रेखा' : 'रेखाएँ'}` });
const deg = (a: number): string => `${Math.round(a * 1000) / 1000}°`;
const degList = (as: readonly number[]): string => as.map(deg).join(', ');
/** Options for a quick check from numbers; the answer is the index of `right`. */
const numOptions = (values: readonly (number | string)[], right: number | string) => ({
  options: values.map(v => both(String(v))),
  answer: values.findIndex(v => v === right),
});
const yesNo = (yes: boolean) => ({ options: [cap('Yes', 'हाँ'), cap('No', 'नहीं')], answer: yes ? 0 : 1 });

/** A figure centred on `c`, scaled by `s`, from world points (y down). */
function placeAt(pts: ReadonlyArray<readonly [number, number]>, c: Pt, s: number): Pt[] {
  const xs = pts.map(p => p[0]);
  const ys = pts.map(p => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return pts.map(([x, y]) => [c[0] + (x - cx) * s, c[1] + (y - cy) * s] as Pt);
}

/** Every line of symmetry of `f`, dashed, drawn one after another, `extra` units past the shape. Returns how many. */
function drawAxes(d: Draw, f: Figure, at: number, o: Opts & { every?: number; extra?: number; numbers?: boolean } = {}): number {
  const axes = symmetryAxes(f);
  axes.forEach((axis, i) => {
    const [c, e] = axis;
    const u: Pt = [e[0] - c[0], e[1] - c[1]];
    const proj = f.flat().map(p => (p[0] - c[0]) * u[0] + (p[1] - c[1]) * u[1]);
    const lo = Math.min(...proj) - (o.extra ?? 10);
    const half = Math.max(...proj) + (o.extra ?? 10);
    const a: Pt = [c[0] + u[0] * lo, c[1] + u[1] * lo];
    const b: Pt = [c[0] + u[0] * half, c[1] + u[1] * half];
    d.line(a, b, { role: 'accent', stroke: 2.5, dash: true, at: at + i * (o.every ?? 0.5), dur: 0.4, ...o });
    if (o.numbers) {
      const [, tip] = axisEnds(axis, half + 11);
      d.text([tip[0], tip[1] + 5], String(i + 1), { size: 14, role: 'accent', at: at + i * (o.every ?? 0.5) + 0.3, dur: 0.2 });
    }
  });
  return axes.length;
}

/** A dashed fold line from a to b. */
function fold(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.line(a, b, { role: 'accent', stroke: 2.5, dash: true, dur: 0.4, ...o });
}

const isSymmetric = (f: Figure) => symmetryAxes(f).length > 0 || anglesOfSymmetry(f).length > 1;

// ---------------------------------------------------------------- 9 Symmetry around us

/** A flower of 4 petals and a butterfly-free cloud: the cloud's bumps never repeat. */
export const FLOWER4: Figure = [...petals(C, 4, 78, 40, 90)];

export const CLOUD: Pt[] = Array.from({ length: 60 }, (_, k) => {
  const t = (2 * Math.PI * k) / 60;
  const r = 1 + 0.16 * Math.sin(3 * t + 0.5) + 0.11 * Math.sin(5 * t + 1.3) + 0.05 * Math.sin(7 * t + 2.1);
  return [C[0] + 95 * r * Math.cos(t), C[1] - 52 * r * Math.sin(t)] as Pt;
});

const BUTTERFLY_LEFT: Figure = [
  [[155, 92], [128, 44], [84, 36], [66, 66], [86, 100], [155, 108]],
  [[155, 114], [108, 118], [84, 146], [98, 176], [134, 170], [155, 132]],
];

const aroundUs: Lesson = {
  id: 'ch9-around-us',
  section: 'around-us',
  title: cap('Symmetry around us', 'हमारे चारों ओर सममिति'),
  steps: [
    step(
      'flower',
      cap(
        'Look at this flower. Turn it a quarter turn about its centre. Each petal lands on a petal: the flower looks the same again.',
        'इस फूल को देखिए। इसे केंद्र के परितः चौथाई चक्कर (90 अंश) घुमाइए। हर पंखुड़ी दूसरी पंखुड़ी पर आ जाती है: फूल पहले जैसा दिखता है।',
      ),
      d => {
        drawFigure(d, FLOWER4, { role: 'grid', dash: true, stroke: 2, at: 0, dur: 0.4 });
        drawFigure(d, FLOWER4, { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: 0.4, dur: 0.8, move: { at: 2, dur: 2.5, rotate: { c: C, deg: 90 } } });
        d.circle(C, 9, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1, dur: 0.3 });
        d.path(arcPoints(C, 86, 80, 10, 16), { role: 'accent', stroke: 2.5, at: 2, dur: 2.5 });
        equation(d, { en: 'turn 90°: the same flower', hi: '90° घुमाने पर: वही फूल' }, 4.6);
      },
      ['flower', 'turn', 'centre'],
    ),
    step(
      'butterfly',
      cap(
        "A butterfly's right half is its left half, flipped over. One half repeats the other.",
        'तितली का दायाँ आधा भाग उसके बाएँ आधे भाग को पलटने से बनता है। एक आधा भाग दूसरे को दोहराता है।',
      ),
      d => {
        d.poly(ellipse([160, 112], 48, 7, 90, 16), { fill: 'ink', fillOpacity: 0.5, dur: 0.5 });
        d.path([[157, 68], [140, 36]], { at: 0.3, dur: 0.3 }).path([[163, 68], [180, 36]], { at: 0.3, dur: 0.3 });
        drawFigure(d, BUTTERFLY_LEFT, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2.5, at: 0.6, dur: 1 });
        drawFigure(d, BUTTERFLY_LEFT, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2.5, at: 2, dur: 0.1, move: { at: 2.4, dur: 2, flip: { a: V, b: VB } } });
        fold(d, [160, 26], [160, 186], { at: 2.2 });
      },
      ['butterfly', 'half', 'same'],
    ),
    (() => {
      const choices = [
        { name: cap('flower', 'फूल'), fig: FLOWER4 },
        { name: cap('butterfly', 'तितली'), fig: [...BUTTERFLY_LEFT, ...mirrorFigure(BUTTERFLY_LEFT, V, VB)] },
        { name: cap('cloud', 'बादल'), fig: [CLOUD] },
      ];
      return step(
        'cloud',
        cap(
          'A cloud has no part that repeats. The flower and the butterfly are symmetrical; the cloud is not.',
          'बादल में कोई भाग दोहराया नहीं जाता। फूल और तितली सममित हैं; बादल सममित नहीं है।',
        ),
        d => {
          d.poly(CLOUD, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 1.5 });
          equation(d, { en: 'no repeating part', hi: 'कोई दोहराव नहीं' }, 1.8);
        },
        ['cloud', 'symmetry', 'pattern'],
        {
          question: cap('Which one is not symmetrical?', 'इनमें से कौन सममित नहीं है?'),
          options: choices.map(c => c.name),
          answer: choices.findIndex(c => !isSymmetric(c.fig)),
          why: cap('Nothing in the cloud repeats in a fixed pattern.', 'बादल में कुछ भी किसी निश्चित पैटर्न में दोहराया नहीं जाता।'),
        },
      );
    })(),
  ],
};

/** The pinwheel: a regular hexagon with the same leaning triangle stuck on every side. */
export const PINWHEEL: Figure = (() => {
  const hex = regularPolygon(6, 44, C[0], C[1]) as Pt[];
  const tris = hex.map((p, i) => {
    const q = pt(hex, (i + 1) % 6);
    const len = dist(p, q);
    const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    // Outward normal of side p-q.
    let nx = (q[1] - p[1]) / len;
    let ny = -(q[0] - p[0]) / len;
    if (nx * (mid[0] - C[0]) + ny * (mid[1] - C[1]) < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [p, q, [q[0] + nx * 34, q[1] + ny * 34] as Pt];
  });
  return [hex, ...tris];
})();

/** The Taj Mahal's left half; its right half is the mirror image in x = 160. */
const TAJ_LEFT: Figure = [
  [[160, 172], [52, 172], [52, 184], [160, 184]],
  [[160, 110], [100, 110], [100, 172], [160, 172]],
  [[160, 126], [150, 130], [143, 142], [143, 172], [160, 172]],
  [[160, 40], [151, 50], [134, 62], [123, 80], [125, 98], [132, 110], [160, 110]],
  [[66, 82], [76, 82], [76, 172], [66, 172]],
  [[64, 82], [71, 68], [78, 82]],
];

const repeats: Lesson = {
  id: 'ch9-repeats',
  section: 'around-us',
  title: cap('Parts that repeat', 'दोहराए गए भाग'),
  steps: [
    (() => {
      const times = anglesOfSymmetry(PINWHEEL, C).length;
      return step(
        'pinwheel',
        cap(
          'A pinwheel: start with the hexagon. The same triangle is stuck on every side. Go round the hexagon and the triangle repeats.',
          'फिरकी: पहले षट्भुज को देखिए। हर भुजा पर एक ही त्रिभुज चिपका है। षट्भुज के चारों ओर चलिए, त्रिभुज दोहराया जाता है।',
        ),
        d => {
          const [hex, ...tris] = PINWHEEL;
          d.poly(hex ?? [], { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
          tris.forEach((t, i) => {
            d.poly(t, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 2.5, at: 1 + i * 0.6, dur: 0.4 });
            const c = figureCentre([t]);
            d.text([c[0], c[1] + 5], String(i + 1), { size: 14, at: 1.2 + i * 0.6, dur: 0.2 });
          });
          equation(d, { en: `the triangle repeats ${times} times`, hi: `त्रिभुज ${times} बार दोहराया गया` }, 1.4 + times * 0.6);
        },
        ['hexagon', 'triangle', 'pattern'],
        {
          question: cap('How many times does the triangle repeat?', 'त्रिभुज कितनी बार दोहराया गया है?'),
          ...numOptions([3, times, 12], times),
          why: cap(`A hexagon has ${times} sides, one triangle on each.`, `षट्भुज की ${times} भुजाएँ हैं, हर भुजा पर एक त्रिभुज।`),
        },
      );
    })(),
    step(
      'taj',
      cap(
        'The Taj Mahal: its right half repeats its left half. Symmetry means a part of a shape repeats in a fixed pattern.',
        'ताजमहल: इसका दायाँ आधा भाग बाएँ आधे भाग को दोहराता है। सममिति का अर्थ है आकृति का कोई भाग किसी निश्चित पैटर्न में दोहराया जाए।',
      ),
      d => {
        drawFigure(d, TAJ_LEFT, { fill: 'tint', fillOpacity: 0.5, stroke: 2, dur: 1 });
        d.line([160, 28], [160, 40], { stroke: 2.5, at: 0.8, dur: 0.2 });
        drawFigure(d, TAJ_LEFT, { fill: 'tint', fillOpacity: 0.5, stroke: 2, at: 1.6, dur: 0.1, move: { at: 2, dur: 2, flip: { a: V, b: VB } } });
        fold(d, [160, 24], [160, 190], { at: 4.2 });
      },
      ['taj mahal', 'symmetry', 'half'],
    ),
  ],
};

// ---------------------------------------------------------------- 9.1 Line of symmetry

export const TRIANGLE_FOLD: Pt[] = [[160, 35], [90, 165], [230, 165]];
const TRI_RIGHT: Pt[] = [[160, 35], [230, 165], [160, 165]];
/** A shape whose dashed line is not a line of symmetry: a rectangle on the left, a triangle on the right. */
export const NOT_MIRROR: Pt[] = [[95, 60], [160, 60], [222, 160], [95, 160]];
const NOT_MIRROR_RIGHT: Pt[] = [[160, 60], [222, 160], [160, 160]];

const lineOfSymmetry: Lesson = {
  id: 'ch9-line-of-symmetry',
  section: 'line',
  title: cap('Line of symmetry', 'सममिति की रेखा'),
  steps: [
    step(
      'fold-triangle',
      cap(
        'Fold the triangle along the dashed line. One half covers the other half exactly. They are mirror halves.',
        'त्रिभुज को बिंदुकित रेखा के अनुदिश मोड़िए। एक आधा भाग दूसरे आधे भाग को पूर्णतया ढक लेता है। ये दर्पण के आधे भाग हैं।',
      ),
      d => {
        d.poly(TRIANGLE_FOLD, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
        fold(d, [160, 26], [160, 178], { at: 0.8 });
        d.poly(TRI_RIGHT, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 1.4, dur: 0.1, move: { at: 1.8, dur: 2.2, flip: { a: V, b: VB } } });
        equation(d, { en: 'the halves cover each other', hi: 'दोनों भाग एक दूसरे को ढक लेते हैं' }, 4.2);
      },
      ['triangle', 'half', 'mirror'],
    ),
    step(
      'not-covered',
      cap(
        'Now fold this shape along its dashed line. The two halves do not cover each other. This line is not a line of symmetry.',
        'अब इस आकृति को इसकी बिंदुकित रेखा के अनुदिश मोड़िए। दोनों भाग एक दूसरे को नहीं ढकते। यह सममिति की रेखा नहीं है।',
      ),
      d => {
        d.poly(NOT_MIRROR, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
        fold(d, [160, 46], [160, 176], { at: 0.8 });
        d.poly(NOT_MIRROR_RIGHT, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 1.4, dur: 0.1, move: { at: 1.8, dur: 2.2, flip: { a: V, b: VB } } });
        equation(d, { en: 'the halves do not match', hi: 'दोनों भाग मेल नहीं खाते' }, 4.2);
      },
      ['half', 'shape'],
    ),
    step(
      'name',
      cap(
        'A line that splits a shape into two parts that cover each other when folded is a line of symmetry of the shape.',
        'जो रेखा आकृति को ऐसे दो भागों में बाँटे कि मोड़ने पर वे एक दूसरे को पूर्णतया ढक लें, वह आकृति की सममिति की रेखा कहलाती है।',
      ),
      d => {
        d.poly(TRIANGLE_FOLD, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
        d.line([160, 26], [160, 178], { role: 'accent', stroke: 4, dash: true, at: 0.6, dur: 0.6 });
        equation(d, { en: 'line of symmetry', hi: 'सममिति की रेखा' }, 1.3, { role: 'accent' });
      },
      ['line of symmetry', 'line'],
      {
        question: cap('Was the dashed line of the second shape a line of symmetry?', 'क्या दूसरी आकृति की बिंदुकित रेखा सममिति की रेखा थी?'),
        ...yesNo(sameFigure([NOT_MIRROR], mirrorFigure([NOT_MIRROR], V, VB))),
        why: cap('Folded on it, the two halves did not cover each other.', 'उस पर मोड़ने से दोनों भाग एक दूसरे को नहीं ढकते थे।'),
      },
    ),
  ],
};

/** Four shapes to test (Figure it out 2): a kite, an L with equal arms, a right trapezium and a scalene triangle. */
export const FIND_SHAPES = {
  kite: [[0, -1], [0.6, -0.35], [0, 1], [-0.6, -0.35]] as Array<[number, number]>,
  ell: [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]] as Array<[number, number]>,
  trapezium: [[0, 0], [2, 0], [3, 2], [0, 2]] as Array<[number, number]>,
  scalene: [[0, 2], [3, 2], [0.8, 0]] as Array<[number, number]>,
};

const findTheLine: Lesson = {
  id: 'ch9-find-the-line',
  section: 'line',
  title: cap('Does it have a line of symmetry?', 'क्या इसमें सममिति की रेखा है?'),
  steps: [
    step(
      'kite',
      cap(
        'A kite: fold it along the line from top to bottom. The halves cover each other, so this is a line of symmetry.',
        'पतंग: इसे ऊपर से नीचे वाली रेखा के अनुदिश मोड़िए। दोनों भाग एक दूसरे को ढक लेते हैं, इसलिए यह सममिति की रेखा है।',
      ),
      d => {
        const k = placeAt(FIND_SHAPES.kite, [160, 102], 80);
        d.poly(k, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
        fold(d, [160, botY(k, -1) - 10], [160, botY(k, 1) + 10], { at: 0.8 });
        const right = k.filter(p => p[0] >= 160 - 1e-9);
        d.poly(right, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 1.4, dur: 0.1, move: { at: 1.8, dur: 2, flip: { a: V, b: VB } } });
      },
      ['kite', 'line of symmetry'],
    ),
    step(
      'ell',
      cap(
        'This L shape has equal arms. Its line of symmetry is slanting: fold along it and one arm lands on the other.',
        'इस L आकृति की दोनों भुजाएँ बराबर हैं। इसकी सममिति की रेखा तिरछी है: मोड़ने पर एक भुजा दूसरी पर आ जाती है।',
      ),
      d => {
        const l = placeAt(FIND_SHAPES.ell, [160, 102], 50);
        d.poly(l, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
        const a = pt(l, 5);
        const b = pt(l, 2);
        fold(d, polar(a, 225, 14), polar(b, 45, 26), { at: 0.8 });
        const arm = [pt(l, 2), pt(l, 3), pt(l, 4), pt(l, 5)];
        d.poly(arm, { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 1.4, dur: 0.1, move: { at: 1.8, dur: 2, flip: { a, b } } });
      },
      ['line of symmetry', 'shape'],
    ),
    (() => {
      const shapes = [FIND_SHAPES.kite, FIND_SHAPES.ell, FIND_SHAPES.trapezium, FIND_SHAPES.scalene];
      const scales = [38, 15, 17, 17];
      const counts = shapes.map(s => symmetryAxes([s.map(p => [p[0], p[1]] as Pt)]).length);
      const withLine = counts.filter(n => n > 0).length;
      return step(
        'all-four',
        cap(
          'Two more shapes: a trapezium with one slanting side and a triangle with three different sides. Fold them any way: no line of symmetry.',
          'दो और आकृतियाँ: एक तिरछी भुजा वाला समलंब और तीन अलग भुजाओं वाला त्रिभुज। इन्हें कैसे भी मोड़िए: कोई सममिति की रेखा नहीं।',
        ),
        d => {
          shapes.forEach((s, i) => {
            const c: Pt = [61 + i * 66, 96];
            const f = placeAt(s, c, scales[i] ?? 22);
            d.poly(f, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, at: i * 0.4, dur: 0.5 });
            const n = drawAxes(d, [f], 1.8 + i * 0.4, { extra: 6, stroke: 2 });
            d.text([c[0], 168], lines(n), { size: 14, at: 2.2 + i * 0.4, role: n > 0 ? 'accent' : 'ink' });
          });
        },
        ['line of symmetry', 'triangle', 'kite'],
        {
          question: cap('How many of these four shapes have a line of symmetry?', 'इन चार आकृतियों में से कितनी में सममिति की रेखा है?'),
          ...numOptions([0, 1, 2, 4], withLine),
          why: cap('Only the kite and the L shape fold into matching halves.', 'केवल पतंग और L आकृति ही मोड़ने पर मेल खाते आधे भागों में बँटती हैं।'),
        },
      );
    })(),
  ],
};

function botY(pts: readonly Pt[], side: 1 | -1): number {
  return side > 0 ? Math.max(...pts.map(p => p[1])) : Math.min(...pts.map(p => p[1]));
}

/** The square sheet that is folded four ways (side 130). */
export const SQUARE: Pt[] = [[95, 35], [225, 35], [225, 165], [95, 165]];

const squareFolds: Lesson = {
  id: 'ch9-square-folds',
  section: 'line',
  title: cap('A square has many lines of symmetry', 'वर्ग में अनेक सममिति की रेखाएँ'),
  steps: [
    step(
      'folds-1-2',
      cap(
        'Fold a square sheet in half from left to right, then open it. Now fold it in half from bottom to top. Each fold makes two halves that match.',
        'एक वर्गाकार कागज को आधा ऊर्ध्वाधर मोड़िए और खोलिए। फिर उसे आधा क्षैतिज मोड़िए। हर मोड़ दो मेल खाते आधे भाग बनाता है।',
      ),
      d => {
        d.poly(SQUARE, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
        d.poly([[160, 35], [225, 35], [225, 165], [160, 165]], { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 0.6, dur: 0.1, hideAt: 3.4, move: { at: 0.9, dur: 1.6, flip: { a: V, b: VB } } });
        fold(d, [160, 35], [160, 165], { at: 3.4 });
        d.text([160, 28], cap('fold 1', 'मोड़ 1'), { size: 14, role: 'accent', at: 3.4 });
        d.poly([[95, 100], [225, 100], [225, 165], [95, 165]], { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 3.8, dur: 0.1, hideAt: 6.6, move: { at: 4.1, dur: 1.6, flip: { a: [0, 100], b: [320, 100] } } });
        fold(d, [95, 100], [225, 100], { at: 6.6 });
        d.text([84, 105], cap('fold 2', 'मोड़ 2'), { size: 14, role: 'accent', anchor: 'end', at: 6.6 });
      },
      ['square', 'paper', 'half'],
    ),
    step(
      'folds-3-4',
      cap(
        'Fold it again along a diagonal, corner to corner, and open it. Then fold along the other diagonal. These folds match too.',
        'अब वर्ग को विकर्ण के अनुदिश आधा मोड़िए और खोलिए। फिर दूसरे विकर्ण के अनुदिश मोड़िए। ये मोड़ भी मेल खाते भाग बनाते हैं।',
      ),
      d => {
        const [a, b, c, dd] = [pt(SQUARE, 0), pt(SQUARE, 1), pt(SQUARE, 2), pt(SQUARE, 3)];
        d.poly(SQUARE, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
        d.poly([a, b, c], { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 0.6, dur: 0.1, hideAt: 3.4, move: { at: 0.9, dur: 1.6, flip: { a, b: c } } });
        d.line(a, c, { role: 'accent', stroke: 2.5, dash: true, at: 3.4, dur: 0.4 });
        d.text([c[0] + 8, c[1] + 16], cap('fold 3', 'मोड़ 3'), { size: 14, role: 'accent', anchor: 'start', at: 3.4 });
        d.poly([b, a, dd], { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 3.8, dur: 0.1, hideAt: 6.6, move: { at: 4.1, dur: 1.6, flip: { a: b, b: dd } } });
        d.line(b, dd, { role: 'accent', stroke: 2.5, dash: true, at: 6.6, dur: 0.4 });
        d.text([dd[0] - 8, dd[1] + 16], cap('fold 4', 'मोड़ 4'), { size: 14, role: 'accent', anchor: 'end', at: 6.6 });
      },
      ['square', 'diagonal', 'half'],
    ),
    (() => {
      const n = symmetryAxes([SQUARE]).length;
      return step(
        'four-lines',
        cap(
          `All the folds together: a square has ${n} lines of symmetry. A shape can have more than one line of symmetry.`,
          `सभी मोड़ एक साथ: वर्ग में ${n} सममिति की रेखाएँ हैं। किसी आकृति में एक से अधिक सममिति की रेखाएँ हो सकती हैं।`,
        ),
        d => {
          d.poly(SQUARE, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
          drawAxes(d, [SQUARE], 0.8, { every: 0.7, extra: 8, numbers: true });
          equation(d, lines(n), 0.8 + n * 0.7);
        },
        ['square', 'line of symmetry'],
        {
          question: cap('How many lines of symmetry does a square have?', 'वर्ग में कितनी सममिति की रेखाएँ होती हैं?'),
          ...numOptions([2, n, 8], n),
          why: cap('Two folds through the middles of the sides and two along the diagonals.', 'दो मोड़ भुजाओं के बीच से और दो विकर्णों के अनुदिश।'),
        },
      );
    })(),
  ],
};

/** A rectangle that is not a square (2 : 1). */
export const RECTANGLE: Pt[] = [[80, 73], [240, 73], [240, 153], [80, 153]];

const rectangleDiagonal: Lesson = {
  id: 'ch9-rectangle-diagonal',
  section: 'line',
  title: cap('Is the diagonal of a rectangle a line of symmetry?', 'क्या आयत का विकर्ण सममिति की रेखा है?'),
  steps: [
    step(
      'diagonal',
      cap(
        'Fold a rectangle that is not a square along its diagonal. The halves do not cover each other: two corners stick out.',
        'जो आयत वर्ग नहीं है, उसे विकर्ण के अनुदिश मोड़िए। दोनों भाग एक दूसरे को नहीं ढकते: दो कोने बाहर निकल जाते हैं।',
      ),
      d => {
        const [a, , c, dd] = [pt(RECTANGLE, 0), pt(RECTANGLE, 1), pt(RECTANGLE, 2), pt(RECTANGLE, 3)];
        d.poly(RECTANGLE, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
        d.line(a, c, { role: 'accent', stroke: 2.5, dash: true, at: 0.6, dur: 0.4 });
        d.poly([a, dd, c], { role: 'primary', fill: 'primary', fillOpacity: 0.45, stroke: 3, at: 1.2, dur: 0.1, move: { at: 1.6, dur: 2.2, flip: { a, b: c } } });
        equation(d, { en: 'the diagonal: not a line of symmetry', hi: 'विकर्ण: सममिति की रेखा नहीं' }, 4);
      },
      ['rectangle', 'diagonal'],
    ),
    (() => {
      const n = symmetryAxes([RECTANGLE]).length;
      return step(
        'two-lines',
        cap(
          `The rectangle folds into matching halves only through the middles of its sides. It has ${n} lines of symmetry.`,
          `आयत केवल भुजाओं के बीच से मोड़ने पर मेल खाते आधे भागों में बँटता है। इसमें ${n} सममिति की रेखाएँ हैं।`,
        ),
        d => {
          d.poly(RECTANGLE, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
          drawAxes(d, [RECTANGLE], 0.8, { every: 0.8, extra: 12, numbers: true });
          equation(d, lines(n), 2.6);
        },
        ['rectangle', 'line of symmetry'],
        {
          question: cap('How many lines of symmetry does this rectangle have?', 'इस आयत में कितनी सममिति की रेखाएँ हैं?'),
          ...numOptions([1, n, 4], n),
          why: cap('Its diagonals are not lines of symmetry, so only 2 are left.', 'इसके विकर्ण सममिति की रेखाएँ नहीं हैं, इसलिए केवल 2 बचती हैं।'),
        },
      );
    })(),
  ],
};

export const FLOWER5: Figure = petals(C, 5, 70, 36, 90);
export const STAR6: Pt[] = Array.from({ length: 12 }, (_, i) => polar(C, 90 + i * 30, i % 2 === 0 ? 76 : 42));

const manyLines: Lesson = {
  id: 'ch9-many-lines',
  section: 'line',
  title: cap('Shapes with many lines of symmetry', 'अनेक सममिति की रेखाओं वाली आकृतियाँ'),
  steps: [
    (() => {
      const n = symmetryAxes(FLOWER5).length;
      return step(
        'flower',
        cap(
          `This flower has ${n} equal petals. Each line through a petal and the middle of the opposite gap is a line of symmetry.`,
          `इस फूल में ${n} बराबर पंखुड़ियाँ हैं। एक पंखुड़ी और सामने के खाली स्थान के बीच से जाने वाली हर रेखा सममिति की रेखा है।`,
        ),
        d => {
          drawFigure(d, FLOWER5, { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, dur: 1 });
          drawAxes(d, FLOWER5, 1.2, { every: 0.6, extra: 6 });
          equation(d, lines(n), 1.4 + n * 0.6);
        },
        ['flower', 'line of symmetry'],
      );
    })(),
    (() => {
      const n = symmetryAxes([STAR6]).length;
      return step(
        'star',
        cap(
          'A star with 6 points. Find all its lines of symmetry: through opposite points, and through opposite gaps.',
          '6 नोकों वाला तारा। इसकी सभी सममिति की रेखाएँ ढूँढ़िए: आमने-सामने की नोकों से और आमने-सामने के खाँचों से।',
        ),
        d => {
          d.poly(STAR6, { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, dur: 1 });
          drawAxes(d, [STAR6], 1.2, { every: 0.6, extra: 6 });
          equation(d, lines(n), 1.4 + n * 0.6);
        },
        ['star', 'line of symmetry'],
        {
          question: cap('How many lines of symmetry does the star have?', 'तारे में कितनी सममिति की रेखाएँ हैं?'),
          ...numOptions([3, n, 12], n),
          why: cap('3 lines join opposite points and 3 join opposite gaps.', '3 रेखाएँ आमने-सामने की नोकों को और 3 खाँचों को मिलाती हैं।'),
        },
      );
    })(),
  ],
};

// ---------------------------------------------------------------- 9.1 Reflection

/** Square ABCD for reflection and turning (side 110, centre (160, 100)). */
export const ABCD: Pt[] = [[105, 45], [215, 45], [215, 155], [105, 155]];
const ABCD_C: Pt = [160, 100];
const NAMES = 'ABCD';
/** The middle of a letter written `by` units inside corner `p` (towards the centre `c`). */
const inside = (p: Pt, c: Pt = ABCD_C, by = 22): Pt => {
  const k = by / dist(p, c);
  return [p[0] + (c[0] - p[0]) * k, p[1] + (c[1] - p[1]) * k];
};
/** Text anchor (baseline) for a letter of size 16 whose middle is at `m`. */
const base = (m: Pt): Pt => [m[0], m[1] + 6];

/** The corner (by name) that corner `name` lands on after reflecting in the line a-b. */
export function reflectedCorner(name: string, a: Pt, b: Pt): string {
  const p = reflectPoint(pt(ABCD, NAMES.indexOf(name)), a, b);
  const i = ABCD.reduce((best, q, j) => (dist(q, p) < dist(pt(ABCD, best), p) ? j : best), 0);
  return NAMES[i] ?? '';
}

/** The corner that corner `name` lands on after turning the square clockwise by `deg`. */
export function turnedCorner(name: string, by: number): string {
  const p = rotatePoint(pt(ABCD, NAMES.indexOf(name)), ABCD_C, by);
  const i = ABCD.reduce((best, q, j) => (dist(q, p) < dist(pt(ABCD, best), p) ? j : best), 0);
  return NAMES[i] ?? '';
}

function reflectStep(id: string, caption: Bi, a: Pt, b: Pt, ends: [Pt, Pt], check?: Parameters<typeof step>[4]) {
  return step(
    id,
    caption,
    d => {
      d.poly(ABCD, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.5 });
      cornerNames(d, ABCD, NAMES, 14, { at: 0.2, size: 16 });
      d.line(ends[0], ends[1], { role: 'accent', stroke: 3, dash: true, at: 0.6, dur: 0.5 });
      ABCD.forEach((p, i) => {
        const m = inside(p);
        const to = reflectPoint(m, a, b);
        // A flip moves each point straight to its mirror image; the letter slides the same way (letters are not mirrored).
        d.circle(m, 12, { role: 'primary', fill: 'primary', fillOpacity: 0.15, stroke: 2, at: 1, dur: 0.3, move: { at: 1.8, dur: 2.2, flip: { a, b } } });
        d.text(base(m), NAMES[i] ?? '', { size: 16, role: 'primary', at: 1, move: { at: 1.8, dur: 2.2, translate: [to[0] - m[0], to[1] - m[1]] } });
      });
    },
    ['reflection', 'square', 'line of symmetry'],
    check,
  );
}

const reflection: Lesson = {
  id: 'ch9-reflection',
  section: 'reflection',
  title: cap('Reflection', 'प्रतिबिंब'),
  steps: [
    reflectStep(
      'vertical',
      cap(
        `Reflect square ABCD in its vertical line of symmetry. B goes to where ${reflectedCorner('B', [160, 0], [160, 1])} was and C to where ${reflectedCorner('C', [160, 0], [160, 1])} was. A and D swap with B and C.`,
        `वर्ग ABCD को उसकी ऊर्ध्वाधर सममिति रेखा में परावर्तित कीजिए। B, ${reflectedCorner('B', [160, 0], [160, 1])} का और C, ${reflectedCorner('C', [160, 0], [160, 1])} का स्थान ले लेता है। A और D, B और C का स्थान लेते हैं।`,
      ),
      [160, 0],
      [160, 1],
      [[160, 26], [160, 174]],
    ),
    reflectStep(
      'diagonal',
      cap(
        'Now reflect it in the diagonal through A and C. A and C stay where they are, because they lie on the line.',
        'अब इसे A और C से होकर जाने वाले विकर्ण में परावर्तित कीजिए। A और C अपनी जगह रहते हैं, क्योंकि वे रेखा पर हैं।',
      ),
      pt(ABCD, 0),
      pt(ABCD, 2),
      [pt(ABCD, 0), pt(ABCD, 2)],
      {
        question: cap('Where does B go?', 'बिंदु B कहाँ जाता है?'),
        options: ['A', 'C', 'D'].map(s => both(s)),
        answer: ['A', 'C', 'D'].indexOf(reflectedCorner('B', pt(ABCD, 0), pt(ABCD, 2))),
        why: cap('B and D are the same distance from the diagonal, on opposite sides.', 'B और D विकर्ण से बराबर दूरी पर, उसकी विपरीत ओर हैं।'),
      },
    ),
    reflectStep(
      'horizontal',
      cap(
        'Reflect it in the horizontal line: A and D swap, B and C swap. A shape with a line of symmetry has reflection symmetry.',
        'क्षैतिज रेखा में परावर्तित कीजिए: A और D, B और C आपस में स्थान बदलते हैं। सममिति की रेखा वाली आकृति में परावर्तीय सममिति होती है।',
      ),
      [0, 100],
      [1, 100],
      [[90, 100], [230, 100]],
    ),
  ],
};

/** Ink blots on the left of the fold (x = 160). */
function blob(c: Pt, r: number, seed: number): Pt[] {
  return Array.from({ length: 18 }, (_, k) => {
    const t = (2 * Math.PI * k) / 18;
    const rr = r * (1 + 0.25 * Math.sin(3 * t + seed) + 0.12 * Math.sin(5 * t + 2 * seed));
    return [c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)] as Pt;
  });
}
export const INK: Figure = [blob([122, 78], 18, 0.4), blob([130, 128], 20, 1.7), blob([92, 156], 11, 2.9), blob([88, 98], 9, 4.2)];

/** Fold twice, cut once: the quarter outline (right of and below the centre), in units from the centre. */
export const QUARTER_CUT: Array<readonly [number, number]> = [[0, 58], [22, 58], [22, 16], [52, 16], [52, 0]];
const FOLD_C: Pt = [160, 100];
export const TWICE_CUT: Pt[] = unfoldQuarter(FOLD_C, QUARTER_CUT);

const HEART_HALF: Pt[] = [[160, 78], [172, 58], [196, 52], [214, 68], [212, 98], [160, 156]];

const making: Lesson = {
  id: 'ch9-making-shapes',
  section: 'reflection',
  title: cap('Making symmetrical shapes', 'सममित आकार बनाना'),
  steps: [
    step(
      'ink-blot',
      cap(
        'Drop some ink on one half of a folded paper. Press the halves together and open it. The ink blot is symmetrical about the fold.',
        'मुड़े कागज के एक आधे भाग पर स्याही की कुछ बूँदें डालिए। दोनों भागों को दबाइए और कागज खोलिए। स्याही का धब्बा मोड़ के दोनों ओर सममित है।',
      ),
      d => {
        d.rect([60, 36], [260, 184], { fill: 'tint', fillOpacity: 0.4, stroke: 2, dur: 0.5 });
        fold(d, [160, 36], [160, 184], { at: 0.4 });
        drawFigure(d, INK, { role: 'ink', fill: 'ink', fillOpacity: 0.7, stroke: 1.5, at: 0.8, dur: 0.6 });
        drawFigure(d, INK, { role: 'ink', fill: 'ink', fillOpacity: 0.7, stroke: 1.5, at: 2, dur: 0.1, move: { at: 2.3, dur: 2, flip: { a: V, b: VB } } });
      },
      ['ink', 'paper', 'symmetry'],
    ),
    step(
      'fold-cut',
      cap(
        'Fold a paper and cut along a line that starts and ends on the fold. Open it: the fold is the line of symmetry of the hole.',
        'कागज को मोड़िए और ऐसी रेखा पर काटिए जो मोड़ से शुरू होकर मोड़ पर खत्म हो। खोलिए: मोड़ ही छेद की सममिति की रेखा है।',
      ),
      d => {
        d.rect([160, 36], [256, 184], { fill: 'tint', fillOpacity: 0.4, stroke: 2, dur: 0.5 });
        d.path(HEART_HALF, { role: 'accent', stroke: 3, at: 0.6, dur: 1.4 });
        d.poly(HEART_HALF, { role: 'accent', fill: 'glow', fillOpacity: 0.8, noStroke: true, at: 2, dur: 0.3 });
        const back: Pt[] = [[160, 36], [256, 36], [256, 184], [160, 184]];
        d.poly(back, { fill: 'tint', fillOpacity: 0.4, stroke: 2, at: 2.4, dur: 0.1, move: { at: 2.8, dur: 2, flip: { a: V, b: VB } } });
        d.poly(HEART_HALF, { role: 'accent', fill: 'glow', fillOpacity: 0.8, stroke: 3, at: 2.4, dur: 0.1, move: { at: 2.8, dur: 2, flip: { a: V, b: VB } } });
        fold(d, [160, 36], [160, 184], { at: 5 });
      },
      ['paper', 'cut', 'line of symmetry'],
    ),
    (() => {
      const n = symmetryAxes([TWICE_CUT]).length;
      const q = (u: number, v: number): Pt => [FOLD_C[0] + u, FOLD_C[1] + v];
      const quarterPaper: Pt[] = [q(0, 0), q(92, 0), q(92, 78), q(0, 78)];
      const quarterHole: Pt[] = [q(0, 0), ...QUARTER_CUT.map(([u, v]) => q(u, v))];
      const vFlip = { a: V, b: VB };
      const hFlip = { a: [0, FOLD_C[1]] as Pt, b: [320, FOLD_C[1]] as Pt };
      return step(
        'fold-twice',
        cap(
          'Fold a paper twice and make one cut across the corner where the folds meet. Open it: both folds are lines of symmetry.',
          'कागज को दो बार मोड़िए और जहाँ दोनों मोड़ मिलते हैं उस कोने पर एक कट लगाइए। खोलिए: दोनों मोड़ सममिति की रेखाएँ हैं।',
        ),
        d => {
          d.poly(quarterPaper, { fill: 'tint', fillOpacity: 0.4, stroke: 2, dur: 0.4 });
          d.path(QUARTER_CUT.map(([u, v]) => q(u, v)), { role: 'accent', stroke: 3, at: 0.5, dur: 1 });
          d.poly(quarterHole, { fill: 'glow', fillOpacity: 0.8, noStroke: true, at: 1.5, dur: 0.3 });
          [quarterPaper, quarterHole].forEach((p, i) => {
            const o: Opts = i === 0 ? { fill: 'tint', fillOpacity: 0.4, stroke: 2 } : { fill: 'glow', fillOpacity: 0.8, noStroke: true };
            d.poly(p, { ...o, at: 2, dur: 0.1, move: { at: 2.2, dur: 1.6, flip: vFlip } });
            d.poly(p, { ...o, at: 4, dur: 0.1, move: { at: 4.2, dur: 1.6, flip: hFlip } });
            d.poly(mirrorPts(p, V, VB), { ...o, at: 4, dur: 0.1, move: { at: 4.2, dur: 1.6, flip: hFlip } });
          });
          d.poly(TWICE_CUT, { role: 'accent', stroke: 3, at: 6, dur: 1 });
          fold(d, [160, 22], [160, 178], { at: 6.8, role: 'ink', stroke: 2 });
          fold(d, [68, 100], [252, 100], { at: 6.8, role: 'ink', stroke: 2 });
        },
        ['paper', 'cut', 'line of symmetry'],
        {
          question: cap('How many lines of symmetry does the opened hole have?', 'खुले हुए छेद में कितनी सममिति की रेखाएँ हैं?'),
          ...numOptions([1, n, 4], n),
          why: cap('Each of the two folds is a line of symmetry.', 'दोनों मोड़ों में से हर एक सममिति की रेखा है।'),
        },
      );
    })(),
  ],
};

/** The punching game: a square sheet (side 140). */
export const SHEET: Pt[] = [[90, 32], [230, 32], [230, 172], [90, 172]];
export const PUNCH = { hole: [205, 55] as Pt };
/** Candidate folds of the sheet, with their names. */
export const SHEET_FOLDS: Array<{ name: Bi; a: Pt; b: Pt }> = [
  { name: cap('vertical', 'ऊर्ध्वाधर'), a: [160, 32], b: [160, 172] },
  { name: cap('horizontal', 'क्षैतिज'), a: [90, 102], b: [230, 102] },
  { name: cap('diagonal', 'विकर्ण'), a: [90, 32], b: [230, 172] },
];
const SECOND_HOLE = reflectPoint(PUNCH.hole, [90, 32], [230, 172]);

const punching: Lesson = {
  id: 'ch9-punching',
  section: 'reflection',
  title: cap('The punching game', 'पंचिंग खेल'),
  steps: [
    step(
      'one-hole',
      cap(
        'Fold a square sheet in half and punch one hole. Open it: there are two holes, one on each side of the fold.',
        'एक वर्गाकार कागज को आधा मोड़िए और एक छेद कीजिए। खोलिए: दो छेद हैं, मोड़ के दोनों ओर एक-एक।',
      ),
      d => {
        const half: Pt[] = [[160, 32], [230, 32], [230, 172], [160, 172]];
        d.poly(half, { fill: 'tint', fillOpacity: 0.5, stroke: 2, dur: 0.4 });
        d.circle([200, 80], 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 0.8, dur: 0.3 });
        d.poly(half, { fill: 'tint', fillOpacity: 0.5, stroke: 2, at: 1.6, dur: 0.1, move: { at: 1.8, dur: 2, flip: { a: V, b: VB } } });
        d.circle([200, 80], 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 1.6, dur: 0.1, move: { at: 1.8, dur: 2, flip: { a: V, b: VB } } });
        fold(d, [160, 32], [160, 172], { at: 4 });
      },
      ['paper', 'line of symmetry'],
    ),
    step(
      'which-fold',
      cap(
        'These two holes came from one punch on a folded sheet. Which fold takes one hole exactly onto the other?',
        'ये दोनों छेद मुड़े कागज पर एक ही पंच से बने हैं। कौन-सा मोड़ एक छेद को ठीक दूसरे छेद पर ले जाता है?',
      ),
      d => {
        d.poly(SHEET, { fill: 'tint', fillOpacity: 0.5, stroke: 2, dur: 0.4 });
        d.circle(PUNCH.hole, 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 0.6, dur: 0.3 });
        d.circle(SECOND_HOLE, 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 0.9, dur: 0.3 });
      },
      ['paper', 'line of symmetry'],
      {
        question: cap('Along which line was the sheet folded?', 'कागज किस रेखा के अनुदिश मोड़ा गया था?'),
        options: SHEET_FOLDS.map(f => f.name),
        answer: SHEET_FOLDS.findIndex(f => dist(reflectPoint(PUNCH.hole, f.a, f.b), SECOND_HOLE) < 1e-6),
        why: cap('Reflected in the diagonal, one hole lands on the other.', 'विकर्ण में परावर्तित करने पर एक छेद दूसरे पर आ जाता है।'),
      },
    ),
    step(
      'find-hole',
      cap(
        'The line of symmetry of this circle is given. Fold the hole over the line to find where the other hole must be.',
        'इस वृत्त की सममिति की रेखा दी गई है। दूसरा छेद कहाँ होगा, यह जानने के लिए छेद को रेखा के पार मोड़िए।',
      ),
      d => {
        const a = polar(C, 30, 80);
        const b = polar(C, 210, 80);
        const hole = polar(C, 75, 50);
        d.circle(C, 76, { fill: 'tint', fillOpacity: 0.5, stroke: 2.5, dur: 0.4 });
        d.line(a, b, { role: 'accent', stroke: 3, dash: true, at: 0.4, dur: 0.4 });
        d.circle(hole, 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 0.8, dur: 0.3 });
        d.circle(hole, 9, { role: 'primary', stroke: 3, dash: true, at: 1.4, dur: 0.1, move: { at: 1.6, dur: 2, flip: { a, b } } });
        d.circle(reflectPoint(hole, a, b), 9, { role: 'ink', fill: 'glow', fillOpacity: 1, stroke: 2, at: 3.8, dur: 0.3 });
      },
      ['circle', 'line of symmetry'],
    ),
  ],
};

const RPOLY_R = 72;
const rpoly = (n: number, r: number, c: Pt): Pt[] => regularPolygon(n, 2 * r * Math.sin(Math.PI / n), c[0], c[1]) as Pt[];

const regularPolygons: Lesson = {
  id: 'ch9-regular-polygons',
  section: 'reflection',
  title: cap('Equal sides, equal angles', 'समान भुजाएँ, समान कोण'),
  steps: [
    (() => {
      const tri = rpoly(3, RPOLY_R, [160, 112]);
      const n = symmetryAxes([tri]).length;
      return step(
        'triangle',
        cap(
          `A triangle with equal sides and equal angles has ${n} lines of symmetry: one from each corner to the middle of the opposite side.`,
          `समान भुजाओं और समान कोणों वाले त्रिभुज में ${n} सममिति की रेखाएँ हैं: हर कोने से सामने की भुजा के बीच तक एक।`,
        ),
        d => {
          d.poly(tri, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
          drawAxes(d, [tri], 0.8, { every: 0.7, extra: 4 });
          equation(d, lines(n), 3);
        },
        ['equilateral triangle', 'line of symmetry'],
      );
    })(),
    (() => {
      const hex = rpoly(6, 70, [160, 105]);
      const n = symmetryAxes([hex]).length;
      return step(
        'hexagon',
        cap(
          `A hexagon with equal sides and equal angles has ${n} lines of symmetry: 3 through opposite corners and 3 through the middles of opposite sides.`,
          `समान भुजाओं और समान कोणों वाले षट्भुज में ${n} सममिति की रेखाएँ हैं: 3 आमने-सामने के कोनों से और 3 आमने-सामने की भुजाओं के बीच से।`,
        ),
        d => {
          d.poly(hex, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.6 });
          drawAxes(d, [hex], 0.8, { every: 0.6, extra: 8 });
          equation(d, lines(n), 4.6);
        },
        ['hexagon', 'line of symmetry'],
      );
    })(),
    (() => {
      const sides = [3, 4, 5, 6];
      const counts = sides.map(n => symmetryAxes([rpoly(n, 30, [0, 0])]).length);
      const eight = symmetryAxes([rpoly(8, 30, [0, 0])]).length;
      return step(
        'rule',
        cap(
          'Equal sides and equal angles: a triangle, a square, a pentagon, a hexagon. Each has as many lines of symmetry as it has sides.',
          'समान भुजाएँ और समान कोण: त्रिभुज, वर्ग, पंचभुज, षट्भुज। हर एक में जितनी भुजाएँ, उतनी ही सममिति की रेखाएँ।',
        ),
        d => {
          sides.forEach((n, i) => {
            const c: Pt = [61 + i * 66, 92];
            const p = rpoly(n, 27, c);
            d.poly(p, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, at: i * 0.5, dur: 0.4 });
            drawAxes(d, [p], 0.6 + i * 0.5, { every: 0.15, extra: 3, stroke: 1.5 });
            d.text([c[0], 150], { en: `${n} sides`, hi: `${n} भुजाएँ` }, { size: 15, at: 0.6 + i * 0.5 });
            d.text([c[0], 174], lines(counts[i] ?? 0), { size: 14, role: 'accent', at: 1 + i * 0.5 });
          });
          equation(d, { en: 'lines of symmetry = number of sides', hi: 'सममिति की रेखाएँ = भुजाओं की संख्या' }, 3);
        },
        ['polygon', 'pentagon', 'line of symmetry'],
        {
          question: cap('How many lines of symmetry does a regular octagon (8 equal sides) have?', 'समान भुजाओं वाले अष्टभुज (8 भुजाएँ) में कितनी सममिति की रेखाएँ हैं?'),
          ...numOptions([4, eight, 16], eight),
          why: cap('Equal sides and angles: as many lines as sides.', 'समान भुजाएँ और कोण: जितनी भुजाएँ उतनी रेखाएँ।'),
        },
      );
    })(),
  ],
};

/** Three triangles: two equal sides, three equal sides, no equal sides. */
export const TRIANGLES = {
  isosceles: [[0, 90], [76, 90], [38, 0]] as Pt[],
  equilateral: rpoly(3, 46, [0, 0]),
  scalene: [[0, 80], [80, 80], [18, 0]] as Pt[],
};
/** Every whole-number triangle on a small grid: none of them has exactly 2 lines of symmetry. */
export const TRIANGLE_LINE_COUNTS: number[] = (() => {
  const seen = new Set<number>();
  for (let x = -4; x <= 14; x++) {
    for (let y = 1; y <= 14; y++) {
      seen.add(symmetryAxes([[[0, 0], [10, 0], [x, -y]]]).length);
    }
  }
  seen.add(symmetryAxes([TRIANGLES.equilateral]).length);
  return [...seen].sort((a, b) => a - b);
})();

const triangles: Lesson = {
  id: 'ch9-triangles',
  section: 'reflection',
  title: cap('Lines of symmetry of triangles', 'त्रिभुजों की सममिति की रेखाएँ'),
  steps: [
    step(
      'three-kinds',
      cap(
        'Two equal sides: 1 line of symmetry. Three equal sides: 3 lines. No equal sides: no line of symmetry.',
        'दो बराबर भुजाएँ: 1 सममिति की रेखा। तीन बराबर भुजाएँ: 3 रेखाएँ। कोई भुजा बराबर नहीं: कोई सममिति की रेखा नहीं।',
      ),
      d => {
        [TRIANGLES.isosceles, TRIANGLES.equilateral, TRIANGLES.scalene].forEach((t, i) => {
          const c: Pt = [66 + i * 94, 92];
          const p = placeAt(t, c, 1);
          d.poly(p, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, at: i * 0.5, dur: 0.4 });
          const n = drawAxes(d, [p], 1.6 + i * 0.6, { every: 0.3, extra: 4, stroke: 2 });
          d.text([c[0], 172], lines(n), { size: 15, role: n > 0 ? 'accent' : 'ink', at: 1.8 + i * 0.6 });
        });
      },
      ['isosceles triangle', 'equilateral triangle', 'scalene triangle', 'line of symmetry'],
    ),
    (() => {
      const tri = rpoly(3, 74, [160, 112]);
      const [a, b, c] = [pt(tri, 2), pt(tri, 0), pt(tri, 1)];
      const tick = (d: Draw, p: Pt, q: Pt, at: number) => {
        const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        const len = dist(p, q);
        const n: Pt = [((q[1] - p[1]) / len) * 7, (-(q[0] - p[0]) / len) * 7];
        d.line([m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]], { role: 'primary', stroke: 3, at, dur: 0.2 });
      };
      const axes = symmetryAxes([tri]);
      return step(
        'not-two',
        cap(
          'Could a triangle have exactly 2 lines? Line 1 makes two sides equal, line 2 makes another two equal. Then all 3 sides are equal, and there is a 3rd line.',
          'क्या त्रिभुज में ठीक 2 रेखाएँ हो सकती हैं? रेखा 1 दो भुजाएँ बराबर करती है, रेखा 2 दो और। तब तीनों भुजाएँ बराबर हैं और तीसरी रेखा भी है।',
        ),
        d => {
          d.poly(tri, { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.5 });
          const through = (p: Pt) => axes.find(([o, e]) => Math.abs((e[0] - o[0]) * (p[1] - o[1]) - (e[1] - o[1]) * (p[0] - o[0])) < 1e-6);
          [a, b, c].forEach((p, i) => {
            const axis = through(p);
            if (axis) {
              const [e0, e1] = axisEnds(axis, 82);
              d.line(e0, e1, { role: 'accent', stroke: i === 2 ? 4 : 2.5, dash: true, at: 0.8 + i * 2, dur: 0.5 });
            }
          });
          tick(d, a, b, 1.4);
          tick(d, a, c, 1.4);
          tick(d, b, c, 3.4);
          equation(d, { en: 'all 3 sides equal: 3 lines', hi: 'तीनों भुजाएँ बराबर: 3 रेखाएँ' }, 5.4);
        },
        ['triangle', 'line of symmetry', 'equal'],
        {
          question: cap('Can a triangle have exactly 2 lines of symmetry?', 'क्या किसी त्रिभुज में ठीक 2 सममिति की रेखाएँ हो सकती हैं?'),
          ...yesNo(TRIANGLE_LINE_COUNTS.includes(2)),
          why: cap('Two lines would make all three sides equal, and that gives 3 lines.', 'दो रेखाएँ तीनों भुजाओं को बराबर कर देंगी, और तब 3 रेखाएँ होंगी।'),
        },
      );
    })(),
  ],
};

/** Completing a figure on squared paper so the blue line is a line of symmetry (cells: [column, row]). */
export const GRID_ONE: Cell[] = [[1, 1], [2, 1], [3, 1], [3, 2], [2, 3], [3, 3], [3, 4], [1, 4], [0, 2]];
export const GRID_QUARTER: Cell[] = [[3, 3], [2, 3], [1, 3], [0, 3], [3, 2], [2, 1], [3, 0]];

const completeGrid: Lesson = {
  id: 'ch9-complete-grid',
  section: 'reflection',
  title: cap('Complete the figure', 'आकृति पूरी कीजिए'),
  steps: [
    (() => {
      const total = GRID_ONE.length * 2;
      return step(
        'one-line',
        cap(
          'The thick line must be a line of symmetry. Reflect each shaded square across it: same row, same distance on the other side.',
          'मोटी रेखा सममिति की रेखा होनी चाहिए। हर रंगे वर्ग को उसके पार परावर्तित कीजिए: वही पंक्ति, दूसरी ओर उतनी ही दूरी।',
        ),
        d => {
          const v = new View(8, 6, { x: 60, y: 24, w: 200, h: 150 });
          d.grid(v, 0, 0, 8, 6);
          d.cells(v, GRID_ONE, { at: 0.4, every: 0.1, fill: 'primary', fillOpacity: 0.5, role: 'ink' });
          const axis: [Pt, Pt] = [v.p(4, 0), v.p(4, 6)];
          d.line(v.p(4, -0.3), v.p(4, 6.3), { role: 'accent', stroke: 4, at: 0.3 });
          d.cells(v, GRID_ONE, { at: 1.6, every: 0, fill: 'primary', fillOpacity: 0.5, role: 'ink', move: { at: 2, dur: 2, flip: { a: axis[0], b: axis[1] } } });
          equation(d, { en: `${GRID_ONE.length} + ${GRID_ONE.length} = ${total} squares`, hi: `${GRID_ONE.length} + ${GRID_ONE.length} = ${total} वर्ग` }, 4.2);
        },
        ['line of symmetry', 'square'],
        {
          question: cap(`One side has ${GRID_ONE.length} shaded squares. How many are shaded when the figure is complete?`, `एक ओर ${GRID_ONE.length} रंगे वर्ग हैं। आकृति पूरी होने पर कितने वर्ग रंगे होंगे?`),
          ...numOptions([GRID_ONE.length, total, total + 2], total),
          why: cap('Each square gets one mirror square on the other side.', 'हर वर्ग का दूसरी ओर एक प्रतिबिंब वर्ग बनता है।'),
        },
      );
    })(),
    (() => {
      const n = GRID_QUARTER.length;
      const total = 4 * n;
      return step(
        'two-lines',
        cap(
          'Now both thick lines must be lines of symmetry. Reflect across the upright line first, then reflect everything across the flat line.',
          'अब दोनों मोटी रेखाएँ सममिति की रेखाएँ होनी चाहिए। पहले ऊर्ध्वाधर रेखा के पार परावर्तित कीजिए, फिर सब कुछ क्षैतिज रेखा के पार।',
        ),
        d => {
          const v = new View(8, 8, { x: 70, y: 22, w: 180, h: 168 });
          d.grid(v, 0, 0, 8, 8);
          d.line(v.p(4, -0.3), v.p(4, 8.3), { role: 'accent', stroke: 4, at: 0.3 });
          d.line(v.p(-0.3, 4), v.p(8.3, 4), { role: 'accent', stroke: 4, at: 0.3 });
          const vf = { a: v.p(4, 0), b: v.p(4, 8) };
          const hf = { a: v.p(0, 4), b: v.p(8, 4) };
          const mirrored: Cell[] = GRID_QUARTER.map(([c, r]) => [7 - c, r] as const);
          const style = { fill: 'primary' as const, fillOpacity: 0.5, role: 'ink' as const };
          d.cells(v, GRID_QUARTER, { at: 0.5, every: 0.1, ...style });
          d.cells(v, GRID_QUARTER, { at: 1.6, every: 0, ...style, move: { at: 1.9, dur: 1.6, flip: vf } });
          d.cells(v, GRID_QUARTER, { at: 3.8, every: 0, ...style, move: { at: 4.1, dur: 1.6, flip: hf } });
          d.cells(v, mirrored, { at: 3.8, every: 0, ...style, move: { at: 4.1, dur: 1.6, flip: hf } });
        },
        ['line of symmetry', 'square'],
        {
          question: cap(`The quarter has ${n} squares. How many squares are in the finished figure?`, `एक चौथाई भाग में ${n} वर्ग हैं। पूरी आकृति में कितने वर्ग होंगे?`),
          ...numOptions([2 * n, total, 8 * n], total),
          why: cap('Two lines of symmetry make 4 copies of the quarter.', 'दो सममिति की रेखाएँ चौथाई भाग की 4 प्रतियाँ बनाती हैं।'),
        },
      );
    })(),
  ],
};

// ---------------------------------------------------------------- 9.2 Rotational symmetry

/** The paper windmill: 4 leaning blades round the centre. */
const windmill = (c: Pt, r: number): Figure =>
  [0, 1, 2, 3].map(k => [c, polar(c, 90 - 90 * k, r), polar(c, 45 - 90 * k, r * 0.72)]);
export const WINDMILL = windmill(C, 70);

const windmillLesson: Lesson = {
  id: 'ch9-windmill',
  section: 'rotation',
  title: cap('The paper windmill', 'कागज की पवन-चक्की'),
  steps: [
    step(
      'no-line',
      cap(
        'This paper windmill looks symmetrical, but it has no line of symmetry. Fold it: the mirror image does not cover it.',
        'यह कागज की पवन-चक्की सममित लगती है, परंतु इसमें कोई सममिति की रेखा नहीं है। मोड़िए: दोनों भाग एक दूसरे को नहीं ढकते।',
      ),
      d => {
        drawFigure(d, WINDMILL, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2.5, dur: 1 });
        fold(d, [160, 24], [160, 186], { at: 1 });
        drawFigure(d, WINDMILL, { role: 'accent', stroke: 3, dash: true, at: 1.6, dur: 0.1, move: { at: 2, dur: 2, flip: { a: V, b: VB } } });
        equation(d, { en: `lines of symmetry: ${symmetryAxes(WINDMILL).length}`, hi: `सममिति की रेखाएँ: ${symmetryAxes(WINDMILL).length}` }, 4.2);
      },
      ['windmill', 'line of symmetry'],
    ),
    step(
      'quarter-turn',
      cap(
        'Turn it 90° about the centre point. It looks exactly as before. The windmill has rotational symmetry; the point is the centre of rotation.',
        'इसे केंद्र बिंदु के परितः 90° घुमाइए। यह ठीक पहले जैसी दिखती है। पवन-चक्की में घूर्णन सममिति है; यह बिंदु घूर्णन का केंद्र है।',
      ),
      d => {
        drawFigure(d, WINDMILL, { role: 'grid', dash: true, stroke: 2, dur: 0.4 });
        drawFigure(d, WINDMILL, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2.5, at: 0.4, dur: 0.6, move: { at: 1.6, dur: 2.4, rotate: { c: C, deg: 90 } } });
        d.circle(C, 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1, dur: 0.3 });
        d.path(arcPoints(C, 84, 80, 10, 16), { role: 'accent', stroke: 2.5, at: 1.6, dur: 2.4 });
        equation(d, { en: 'turn 90°: the same windmill', hi: '90° घुमाने पर: वही पवन-चक्की' }, 4.2);
      },
      ['windmill', 'rotation', 'centre'],
    ),
    step(
      'smaller',
      cap(
        'Turn it by less, say 45°: it does not match. An angle that makes a shape look exactly the same is an angle of symmetry.',
        'कम घुमाइए, जैसे 45°: यह मेल नहीं खाती। जिस कोण पर घुमाने से आकृति ठीक पहले जैसी दिखे, वह सममिति का कोण कहलाता है।',
      ),
      d => {
        drawFigure(d, WINDMILL, { role: 'grid', dash: true, stroke: 2, dur: 0.4 });
        drawFigure(d, WINDMILL, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2.5, at: 0.4, dur: 0.6, move: { at: 1.6, dur: 1.6, rotate: { c: C, deg: 45 } } });
        d.circle(C, 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1, dur: 0.3 });
        equation(d, { en: 'turn 45°: not the same', hi: '45° घुमाने पर: पहले जैसी नहीं' }, 3.4);
      },
      ['windmill', 'angle', 'rotation'],
    ),
    (() => {
      const angles = anglesOfSymmetry(WINDMILL, C);
      return step(
        'four-angles',
        cap(
          `Its angles of symmetry are ${degList(angles)}. A full turn, 360°, always brings a shape back, so 360° is always one.`,
          `इसके सममिति के कोण ${degList(angles)} हैं। पूरा चक्कर (360°) आकृति को सदा वापस ले आता है, इसलिए 360° सदैव सममिति का कोण है।`,
        ),
        d => {
          angles.forEach((a, i) => {
            const c: Pt = [61 + i * 66, 98];
            const w = windmill(c, 28);
            drawFigure(d, w, { role: 'grid', dash: true, stroke: 1.5, at: 0, dur: 0.3 });
            w.forEach((blade, k) =>
              d.poly(blade, { role: 'primary', fill: k === 0 ? 'accent' : 'primary', fillOpacity: k === 0 ? 0.8 : 0.35, stroke: 2, at: 0.3, dur: 0.4, move: { at: 1 + i * 1.6, dur: 1.4, rotate: { c, deg: a } } }),
            );
            d.text([c[0], 158], deg(a), { size: 16, at: 1 + i * 1.6 });
          });
        },
        ['windmill', 'angle', 'rotation', 'degree'],
        {
          question: cap('How many angles of symmetry does the windmill have?', 'पवन-चक्की के सममिति के कितने कोण हैं?'),
          ...numOptions([2, angles.length, 8], angles.length),
          why: cap('90°, 180°, 270° and 360° all bring it back to the same look.', '90°, 180°, 270° और 360° सभी पर यह पहले जैसी दिखती है।'),
        },
      );
    })(),
  ],
};

const squareTurns: Lesson = {
  id: 'ch9-square-turns',
  section: 'rotation',
  title: cap('Turning a square', 'वर्ग का घूर्णन'),
  steps: [
    step(
      'quarter',
      cap(
        `Turn square ABCD 90° clockwise about its centre. A goes to ${turnedCorner('A', 90)}'s place, B to ${turnedCorner('B', 90)}'s, C to ${turnedCorner('C', 90)}'s, D to ${turnedCorner('D', 90)}'s. The square covers itself.`,
        `वर्ग ABCD को केंद्र के परितः घड़ी की दिशा में 90° घुमाइए। A, ${turnedCorner('A', 90)} के स्थान पर, B, ${turnedCorner('B', 90)} पर, C, ${turnedCorner('C', 90)} पर और D, ${turnedCorner('D', 90)} पर जाता है।`,
      ),
      d => {
        d.poly(ABCD, { role: 'grid', dash: true, stroke: 2, dur: 0.4 });
        cornerNames(d, ABCD, NAMES, 14, { at: 0.2, size: 16 });
        const turn = { at: 1.6, dur: 2.4, rotate: { c: ABCD_C, deg: 90 } };
        d.poly(ABCD, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2.5, at: 0.4, dur: 0.5, move: turn });
        d.line(ABCD_C, [160, 45], { role: 'accent', stroke: 4, at: 0.8, dur: 0.4, move: turn });
        ABCD.forEach((p, i) => {
          // Turn the letter's anchor, then slide it so the letter stays upright over its turned middle.
          const off = rotatePoint([0, 6], [0, 0], 90);
          d.text(base(inside(p)), NAMES[i] ?? '', { size: 16, role: 'primary', at: 1, move: { ...turn, translate: [0 - off[0], 6 - off[1]] } });
        });
        d.circle(ABCD_C, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8, dur: 0.2 });
        equation(d, { en: 'the gold reference line turns 90°', hi: 'सुनहरी संदर्भ रेखा 90° घूमती है' }, 4.2);
      },
      ['square', 'rotation', 'centre'],
    ),
    (() => {
      const angles = anglesOfSymmetry([ABCD], ABCD_C);
      const topLeftAfter180 = NAMES.split('').find(n => turnedCorner(n, 180) === 'A') ?? '';
      return step(
        'all-turns',
        cap(
          `Keep turning, 90° at a time. The square looks the same at ${degList(angles)}: it has ${angles.length} angles of symmetry.`,
          `90° करके घुमाते रहिए। वर्ग ${degList(angles)} पर पहले जैसा दिखता है: इसके सममिति के ${angles.length} कोण हैं।`,
        ),
        d => {
          angles.forEach((a, i) => {
            const c: Pt = [61 + i * 66, 92];
            const s = 22;
            const sq: Pt[] = [[c[0] - s, c[1] - s], [c[0] + s, c[1] - s], [c[0] + s, c[1] + s], [c[0] - s, c[1] + s]];
            d.poly(sq, { fill: 'tint', fillOpacity: 0.5, stroke: 2, at: i * 0.6, dur: 0.4 });
            sq.forEach((p, k) => {
              const m = inside(rotatePoint(p, c, a), c, 10);
              d.text([m[0], m[1] + 5], NAMES[k] ?? '', { size: 14, role: k === 0 ? 'accent' : 'primary', at: 0.3 + i * 0.6 });
            });
            d.line(c, rotatePoint([c[0], c[1] - s], c, a), { role: 'accent', stroke: 3, at: 0.3 + i * 0.6, dur: 0.3 });
            d.text([c[0], 148], deg(a), { size: 16, at: 0.4 + i * 0.6 });
          });
        },
        ['square', 'rotation', 'angle'],
        {
          question: cap('After a 180° turn, which letter is at the top-left corner?', '180° घुमाने के बाद ऊपर बाएँ कोने पर कौन-सा अक्षर है?'),
          options: ['A', 'B', 'C', 'D'].map(s => both(s)),
          answer: NAMES.indexOf(topLeftAfter180),
          why: cap('A half turn sends each corner to the opposite corner.', 'आधा चक्कर हर कोने को सामने वाले कोने पर ले जाता है।'),
        },
      );
    })(),
  ],
};

/** The strip of the worked example: a trapezium, wider at the bottom. */
export const STRIP: Pt[] = [[70, 88], [250, 88], [282, 124], [38, 124]];
const STRIP_C: Pt = [160, 106];

const strip: Lesson = {
  id: 'ch9-strip',
  section: 'rotation',
  title: cap('A shape with no rotational symmetry', 'घूर्णन सममिति के बिना आकृति'),
  steps: [
    step(
      'half-turn',
      cap(
        'Turn this strip 180° clockwise about its centre. Now it is wider at the top: it does not look the same.',
        'इस पट्टी को इसके केंद्र के परितः घड़ी की दिशा में 180° घुमाइए। अब यह ऊपर से चौड़ी है: पहले जैसी नहीं दिखती।',
      ),
      d => {
        d.poly(STRIP, { role: 'grid', dash: true, stroke: 2, dur: 0.4 });
        d.poly(STRIP, { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: 0.4, dur: 0.6, move: { at: 1.4, dur: 2.4, rotate: { c: STRIP_C, deg: 180 } } });
        d.circle(STRIP_C, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8, dur: 0.2 });
        equation(d, { en: 'turn 180°: not the same', hi: '180° घुमाने पर: पहले जैसी नहीं' }, 4);
      },
      ['rotation', 'centre'],
    ),
    (() => {
      const angles = anglesOfSymmetry([STRIP], STRIP_C);
      return step(
        'full-turn',
        cap(
          'Turn another 180°: now it is back. Only a full turn of 360° brings it back, so this strip has no rotational symmetry.',
          'और 180° घुमाइए: अब यह वापस आ गई। केवल 360° का पूरा चक्कर ही इसे वापस लाता है, इसलिए इस पट्टी में घूर्णन सममिति नहीं है।',
        ),
        d => {
          d.poly(STRIP, { role: 'grid', dash: true, stroke: 2, dur: 0.4 });
          d.poly(turnPts(STRIP, STRIP_C, 180), { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: 0.4, dur: 0.6, move: { at: 1.4, dur: 2.4, rotate: { c: STRIP_C, deg: 180 } } });
          d.circle(STRIP_C, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8, dur: 0.2 });
          equation(d, '180° + 180° = 360°', 4);
        },
        ['rotation', 'full'],
        {
          question: cap('Does this strip have rotational symmetry?', 'क्या इस पट्टी में घूर्णन सममिति है?'),
          ...yesNo(angles.length > 1),
          why: cap('Its only angle of symmetry is 360°.', 'इसका सममिति का कोण केवल 360° है।'),
        },
      );
    })(),
  ],
};

/** Radial arms (length 75, width 18) about the centre. */
const ARM = { len: 72, w: 18 };
export const arms = (dirs: readonly number[], c: Pt = C, len = ARM.len, w = ARM.w): Pt[] => radialArms(c, dirs, len, w);
export const FOUR_ARMS = arms([0, 90, 180, 270]);
/** The four arms with a hook on the top and bottom arms, pointing opposite ways: only 180° and 360° work. */
export const HOOKED: Figure = [
  FOUR_ARMS,
  [[169, 33], [199, 33], [199, 49], [169, 49]],
  [[151, 161], [121, 161], [121, 177], [151, 177]],
];
export const THREE_UNEVEN = arms([90, 200, 320]);
export const THREE_EVEN = arms([90, 210, 330]);

function armLines(d: Draw, dirs: readonly number[], at: number, c: Pt = C, len = ARM.len): void {
  dirs.forEach(a => d.line(c, polar(c, a, len), { role: 'ink', stroke: 1.5, dash: true, at, dur: 0.3 }));
}

function turnTest(d: Draw, f: Figure, c: Pt, by: number, at: number): void {
  drawFigure(d, f, { role: 'grid', dash: true, stroke: 2, at, dur: 0.3 });
  drawFigure(d, f, { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2.5, at: at + 0.3, dur: 0.5, move: { at: at + 1.2, dur: 2.2, rotate: { c, deg: by } } });
  d.circle(c, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 0.6, dur: 0.2 });
}

const radialArmsLesson: Lesson = {
  id: 'ch9-radial-arms',
  section: 'rotation',
  title: cap('Figures with radial arms', 'किरण-संबंधी भुजाओं वाली आकृतियाँ'),
  steps: [
    (() => {
      const angles = anglesOfSymmetry([FOUR_ARMS], C);
      return step(
        'four',
        cap(
          `This figure has 4 radial arms, 90° apart. Turn it 90°: it matches. Its angles of symmetry are ${degList(angles)}.`,
          `इस आकृति में 4 किरण-संबंधी भुजाएँ हैं, 90° के अंतर पर। 90° घुमाइए: यह मेल खाती है। इसके सममिति के कोण ${degList(angles)} हैं।`,
        ),
        d => {
          turnTest(d, [FOUR_ARMS], C, 90, 0);
          armLines(d, [0, 90, 180, 270], 0.6);
          d.path(arcPoints(C, 30, 0, 90, 10), { role: 'accent', stroke: 2.5, at: 0.8, dur: 0.4 });
          d.text(polar(C, 45, 48), '90°', { size: 15, role: 'accent', at: 1 });
          equation(d, degList(angles), 3.6);
        },
        ['ray', 'rotation', 'angle'],
      );
    })(),
    (() => {
      const angles = anglesOfSymmetry(HOOKED, C);
      return step(
        'two',
        cap(
          `Add a hook to the top and bottom arms, pointing opposite ways. Now 90° does not work, but 180° does: ${degList(angles)}.`,
          `ऊपर और नीचे की भुजाओं पर उल्टी दिशाओं में एक हुक जोड़िए। अब 90° काम नहीं करता, पर 180° करता है: ${degList(angles)}।`,
        ),
        d => {
          turnTest(d, HOOKED, C, 180, 0);
          equation(d, { en: `angles of symmetry: ${degList(angles)}`, hi: `सममिति के कोण: ${degList(angles)}` }, 3.6);
        },
        ['rotation', 'angle'],
      );
    })(),
    (() => {
      const angles = anglesOfSymmetry([THREE_UNEVEN], C);
      return step(
        'three-uneven',
        cap(
          'Three arms with unequal angles between them. Turn it: only a full turn of 360° brings it back. No rotational symmetry.',
          'तीन भुजाएँ, जिनके बीच के कोण बराबर नहीं हैं। घुमाइए: केवल 360° का पूरा चक्कर ही इसे वापस लाता है। कोई घूर्णन सममिति नहीं।',
        ),
        d => {
          turnTest(d, [THREE_UNEVEN], C, 120, 0);
          equation(d, { en: `only ${degList(angles)}`, hi: `केवल ${degList(angles)}` }, 3.6);
        },
        ['ray', 'angle'],
      );
    })(),
    (() => {
      const each = 360 / 3;
      const angles = anglesOfSymmetry([THREE_EVEN], C);
      return step(
        'three-even',
        cap(
          `For a turn to match, ∠A = ∠B = ∠C. A full turn is 360°, so each is 360° ÷ 3 = ${each}°. Angles of symmetry: ${degList(angles)}.`,
          `घुमाने पर मेल के लिए ∠A = ∠B = ∠C। पूरा चक्कर 360° है, इसलिए हर कोण 360° ÷ 3 = ${each}°। सममिति के कोण: ${degList(angles)}।`,
        ),
        d => {
          turnTest(d, [THREE_EVEN], C, each, 0);
          [150, 30, 270].forEach((a, i) => d.text(polar(C, a, 40), ['A', 'B', 'C'][i] ?? '', { size: 16, role: 'accent', at: 0.8 + i * 0.2 }));
          equation(d, `360° ÷ 3 = ${each}°`, 3.6);
        },
        ['ray', 'angle', 'equal'],
        {
          question: cap('What must each angle between the 3 arms be?', '3 भुजाओं के बीच का हर कोण कितना होना चाहिए?'),
          ...numOptions(['90°', `${each}°`, '180°'], `${each}°`),
          why: cap('360° shared equally among 3 angles is 120° each.', '360° को 3 कोणों में बराबर बाँटने पर हर कोण 120° है।'),
        },
      );
    })(),
  ],
};

/** The smallest angle of symmetry of n equal radial arms, as text: 72°, 60°, 51 3/7°. */
export function smallestAngleText(n: number): string {
  const whole = Math.floor(360 / n);
  const rest = 360 - whole * n;
  return rest === 0 ? `${whole}°` : `${whole} ${rest}/${n}°`;
}

const moreArms: Lesson = {
  id: 'ch9-more-arms',
  section: 'rotation',
  title: cap('More arms, smaller angles', 'अधिक भुजाएँ, छोटे कोण'),
  steps: [
    (() => {
      const five = anglesOfSymmetry([arms([90, 162, 234, 306, 18], [88, 102], 58, 14)], [88, 102])[0] ?? 0;
      const six = anglesOfSymmetry([arms([90, 150, 210, 270, 330, 30], [232, 102], 58, 14)], [232, 102])[0] ?? 0;
      return step(
        'five-six',
        cap(
          `5 equal arms: the smallest angle of symmetry is 360° ÷ 5 = ${deg(five)}. 6 equal arms: 360° ÷ 6 = ${deg(six)}.`,
          `5 बराबर भुजाएँ: सममिति का न्यूनतम कोण 360° ÷ 5 = ${deg(five)}। 6 बराबर भुजाएँ: 360° ÷ 6 = ${deg(six)}।`,
        ),
        d => {
          ([[5, [88, 102]], [6, [232, 102]]] as Array<[number, Pt]>).forEach(([n, c], k) => {
            const dirs = Array.from({ length: n }, (_, i) => 90 + (360 * i) / n);
            d.poly(arms(dirs, c, 58, 14), { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, at: k * 0.8, dur: 0.6 });
            d.path(arcPoints(c, 26, 90, 90 + 360 / n, 10), { role: 'accent', stroke: 2.5, at: 0.6 + k * 0.8, dur: 0.4 });
            d.text(polar(c, 90 + 180 / n, 40), smallestAngleText(n), { size: 14, role: 'accent', at: 0.9 + k * 0.8 });
          });
          equation(d, `360° ÷ 5 = ${deg(five)},  360° ÷ 6 = ${deg(six)}`, 2.4);
        },
        ['ray', 'angle', 'degree'],
        {
          question: cap('With 6 equal arms, what is the smallest angle of symmetry?', '6 बराबर भुजाओं में सममिति का न्यूनतम कोण क्या है?'),
          ...numOptions(['45°', deg(six), deg(five)], deg(six)),
          why: cap('360° ÷ 6 = 60°.', '360° ÷ 6 = 60°।'),
        },
      );
    })(),
    step(
      'seven',
      cap(
        `7 equal arms: 360° ÷ 7 is not a whole number. The smallest angle of symmetry is ${smallestAngleText(7)}, a mixed fraction.`,
        `7 बराबर भुजाएँ: 360° ÷ 7 पूर्ण संख्या नहीं है। सममिति का न्यूनतम कोण ${smallestAngleText(7)} है, एक मिश्रित भिन्न।`,
      ),
      d => {
        const dirs = Array.from({ length: 7 }, (_, i) => 90 + (360 * i) / 7);
        d.poly(arms(dirs, C, 72, 14), { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, dur: 0.8 });
        d.path(arcPoints(C, 28, 90, 90 + 360 / 7, 10), { role: 'accent', stroke: 2.5, at: 1, dur: 0.4 });
        equation(d, `360° ÷ 7 = ${smallestAngleText(7)}`, 1.6);
      },
      ['angle', 'degree'],
    ),
    (() => {
      const rows = [2, 3, 4].map(n => ({ n, angles: anglesOfSymmetry([arms(Array.from({ length: n }, (_, i) => 90 + (360 * i) / n), C)], C) }));
      const options = [90, 150, 240];
      return step(
        'multiples',
        cap(
          'Each angle of symmetry is a multiple of the smallest one: 180° steps, 120° steps, 90° steps. 360° is always on the list.',
          'सममिति का हर कोण न्यूनतम कोण का गुणज है: 180° के, 120° के, 90° के गुणज। 360° सदैव सूची में होता है।',
        ),
        d => {
          rows.forEach((r, i) => {
            const c: Pt = [58, 50 + i * 58];
            const dirs = Array.from({ length: r.n }, (_, k) => 90 + (360 * k) / r.n);
            d.poly(arms(dirs, c, 22, 7), { fill: 'tint', fillOpacity: 0.6, stroke: 2, at: i * 0.8, dur: 0.4 });
            d.text([100, c[1] + 6], degList(r.angles), { size: 16, anchor: 'start', at: 0.4 + i * 0.8 });
          });
        },
        ['angle', 'multiple'],
        {
          question: cap('The smallest angle of symmetry of a shape is 60°. Which is also an angle of symmetry?', 'किसी आकृति का सममिति का न्यूनतम कोण 60° है। इनमें से कौन-सा भी सममिति का कोण है?'),
          options: options.map(a => both(`${a}°`)),
          answer: options.findIndex(a => a % 60 === 0),
          why: cap('240° = 4 × 60°: a multiple of the smallest angle.', '240° = 4 × 60°: न्यूनतम कोण का गुणज।'),
        },
      );
    })(),
  ],
};

// ---------------------------------------------------------------- 9.2 The circle, and both kinds

/** Every diameter is a line of symmetry: a point on the circle reflects to a point on the circle. */
export const DIAMETERS_WORK = Array.from({ length: 36 }, (_, i) => i * 5).every(a =>
  Array.from({ length: 24 }, (_, k) => polar(C, k * 15, 70)).every(p => Math.abs(dist(reflectPoint(p, C, polar(C, a, 10)), C) - 70) < 1e-9),
);

export const FAN = petals(C, 3, 74, 28, 90, 16);

const circle: Lesson = {
  id: 'ch9-circle',
  section: 'circle',
  title: cap('The symmetries of a circle', 'एक वृत्त की सममितियाँ'),
  steps: [
    step(
      'any-angle',
      cap(
        'Turn a circle about its centre by any angle. It still covers itself: every angle is an angle of symmetry of a circle.',
        'वृत्त को उसके केंद्र के परितः किसी भी कोण पर घुमाइए। वह स्वयं के साथ संपाती रहता है: वृत्त के लिए हर कोण सममिति का कोण है।',
      ),
      d => {
        d.circle(C, 72, { role: 'grid', dash: true, stroke: 2, dur: 0.3 });
        const turn = { at: 1.2, dur: 3, rotate: { c: C, deg: 130 } };
        d.circle(C, 72, { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 3, at: 0.3, dur: 0.4, move: turn });
        d.line(C, [160, 33], { role: 'accent', stroke: 3, at: 0.6, dur: 0.3, move: turn });
        d.circle([160, 33], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.8, dur: 0.2, move: turn });
        d.circle(C, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.6, dur: 0.2 });
        equation(d, { en: 'any angle: the same circle', hi: 'कोई भी कोण: वही वृत्त' }, 4.4);
      },
      ['circle', 'rotation', 'angle'],
    ),
    step(
      'diameters',
      cap(
        'Join a point on the circle to the centre and extend it to a diameter. Every diameter is a line of symmetry of the circle.',
        'वृत्त की परिसीमा पर एक बिंदु को केंद्र से मिलाइए और बढ़ाकर व्यास बनाइए। प्रत्येक व्यास वृत्त की एक सममित रेखा है।',
      ),
      d => {
        d.circle(C, 72, { fill: 'tint', fillOpacity: 0.5, stroke: 2.5, dur: 0.4 });
        for (let i = 0; i < 8; i++) {
          const a = 90 + i * 22.5;
          d.line(polar(C, a, 82), polar(C, a + 180, 82), { role: 'accent', stroke: 2, dash: true, at: 0.6 + i * 0.4, dur: 0.3 });
        }
        equation(d, { en: 'and more, without end', hi: 'और भी, अनगिनत' }, 4);
      },
      ['circle', 'diameter', 'line of symmetry'],
      {
        question: cap('How many lines of symmetry does a circle have?', 'वृत्त में कितनी सममिति की रेखाएँ हैं?'),
        options: [both('1'), both('4'), cap('endless', 'अनगिनत')],
        answer: DIAMETERS_WORK ? 2 : 0,
        why: cap('Every diameter is a line of symmetry, and there is no end to diameters.', 'हर व्यास सममिति की रेखा है, और व्यास अनगिनत हैं।'),
      },
    ),
    (() => {
      const fanAngle = anglesOfSymmetry(FAN, C)[0] ?? 0;
      return step(
        'fan',
        cap(
          `Things around us have rotational symmetry too. This fan looks the same after every ${deg(fanAngle)} turn.`,
          `हमारे आस-पास की वस्तुओं में भी घूर्णन सममिति होती है। यह पंखा हर ${deg(fanAngle)} घुमाने पर पहले जैसा दिखता है।`,
        ),
        d => {
          drawFigure(d, FAN, { role: 'grid', dash: true, stroke: 2, dur: 0.3 });
          drawFigure(d, FAN, { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: 0.3, dur: 0.6, move: { at: 1.4, dur: 2.6, rotate: { c: C, deg: fanAngle } } });
          d.circle(C, 12, { fill: 'ink', fillOpacity: 0.6, at: 0.8, dur: 0.3 });
          equation(d, degList(anglesOfSymmetry(FAN, C)), 4.2);
        },
        ['fan', 'wheel', 'rotation'],
      );
    })(),
  ],
};

/** Three shapes for "both kinds": a triangle with two equal sides, the windmill and a rectangle. */
export const BOTH_KINDS = [
  { name: cap('triangle', 'त्रिभुज'), make: (c: Pt): Figure => [placeAt(TRIANGLES.isosceles, c, 0.8)] },
  { name: cap('windmill', 'पवन-चक्की'), make: (c: Pt): Figure => windmill(c, 34) },
  { name: cap('rectangle', 'आयत'), make: (c: Pt): Figure => [placeAt([[0, 0], [80, 0], [80, 46], [0, 46]], c, 1)] },
];

const bothKinds: Lesson = {
  id: 'ch9-both-kinds',
  section: 'circle',
  title: cap('Lines and turns', 'रेखाएँ और घूर्णन'),
  steps: [
    (() => {
      const facts = BOTH_KINDS.map((k, i) => {
        const c: Pt = [66 + i * 94, 84];
        const f = k.make(c);
        return { ...k, c, f, lines: symmetryAxes(f).length, angles: anglesOfSymmetry(f, figureCentre(f)).length };
      });
      return step(
        'compare',
        cap(
          'The triangle has a line of symmetry but no rotational symmetry. The windmill has only rotational symmetry. The rectangle has both.',
          'त्रिभुज में सममिति की रेखा है पर घूर्णन सममिति नहीं। पवन-चक्की में केवल घूर्णन सममिति है। आयत में दोनों हैं।',
        ),
        d => {
          facts.forEach((k, i) => {
            drawFigure(d, k.f, { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2.5, at: i * 0.6, dur: 0.5 });
            drawAxes(d, k.f, 1.6 + i * 0.4, { every: 0.2, extra: 4, stroke: 2 });
            d.text([k.c[0], 150], lines(k.lines), { size: 14, at: 2 + i * 0.4 });
            d.text([k.c[0], 172], k.angles > 1 ? cap('turns: yes', 'घूर्णन: हाँ') : cap('turns: no', 'घूर्णन: नहीं'), { size: 14, role: 'accent', at: 2.2 + i * 0.4 });
          });
        },
        ['line of symmetry', 'rotation', 'rectangle', 'windmill'],
        {
          question: cap('Which shape has both kinds of symmetry?', 'किस आकृति में दोनों प्रकार की सममिति है?'),
          options: facts.map(k => k.name),
          answer: facts.findIndex(k => k.lines > 0 && k.angles > 1),
          why: cap('The rectangle has 2 lines of symmetry and looks the same after 180°.', 'आयत में 2 सममिति की रेखाएँ हैं और 180° पर वह पहले जैसा दिखता है।'),
        },
      );
    })(),
  ],
};

export const CHAPTER_9: Chapter = {
  number: 9,
  subject: 'maths',
  topicId: 'class6.maths.9',
  title: { en: 'Symmetry', hi: 'सममिति' },
  sections: [
    { id: 'around-us', title: cap('Symmetry around us', 'हमारे चारों ओर सममिति'), ref: '9' },
    { id: 'line', title: cap('Line of symmetry', 'सममिति की रेखा'), ref: '9.1' },
    { id: 'reflection', title: cap('Reflection and making symmetrical shapes', 'परावर्तन और सममित आकार बनाना'), ref: '9.1' },
    { id: 'rotation', title: cap('Rotational symmetry', 'घूर्णन सममिति'), ref: '9.2' },
    { id: 'circle', title: cap('The circle, and both kinds', 'वृत्त, और दोनों प्रकार'), ref: '9.2' },
  ],
  lessons: [
    aroundUs,
    repeats,
    lineOfSymmetry,
    findTheLine,
    squareFolds,
    rectangleDiagonal,
    manyLines,
    reflection,
    making,
    punching,
    regularPolygons,
    triangles,
    completeGrid,
    windmillLesson,
    squareTurns,
    strip,
    radialArmsLesson,
    moreArms,
    circle,
    bothKinds,
  ],
};
