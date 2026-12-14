import type { Draw } from '@/lineart/draw';
import { fractionCircle, fractionLabel } from '@/lineart/gen/fractions';
import {
  addF,
  brace,
  cellText,
  child,
  cmpF,
  cross,
  cut,
  fr,
  fracRow,
  fromMixed,
  fs,
  gcd,
  lcm,
  lowest,
  ms,
  pie,
  segment,
  shade,
  strip,
  subF,
  tickLabel,
  toDen,
  toMixed,
  type Box,
  type Frac,
  type Tok,
} from '@/lineart/gen/fractionStrips';
import { jump, markValue, numberLine } from '@/lineart/gen/numberline';
import { arcPoints, polygonArea } from '@/lineart/geometry';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import { both, type Bi, type Move, type Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 7: Fractions (Hindi book `fhgp107`, "भिन्न"). Every number in a picture or a
 * sentence is computed with whole-number fraction arithmetic (`gen/fractionStrips.ts`) from the book's
 * own examples in `EX`; the chapter test checks them against the answers printed in the book.
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });

/** The worked examples of the book, in its order. */
export const EX = {
  /** Intro: 1 roti shared by 2 children, then by 4. */
  roti: { two: fr(1, 2), four: fr(1, 4) },
  /** 7.1: 1 roti shared by 5 or 9 children; 1/100 and 1/200. */
  fifthNinth: { a: fr(1, 5), b: fr(1, 9) },
  hundredths: { a: fr(1, 100), b: fr(1, 200) },
  /** 7.1: 3 guavas weigh 1 kg; 1 kg of rice in 4 packets. */
  guavas: 3,
  ricePackets: 4,
  /** 7.1: fraction words, as the book lists them (to be put in order). */
  words: [
    { f: fr(3, 2), w: cap('one and a half', 'एक और आधा') },
    { f: fr(3, 4), w: cap('three quarters', 'तीन चौथाई') },
    { f: fr(1, 4), w: cap('a quarter', 'एक चौथाई') },
    { f: fr(1, 2), w: cap('half', 'आधा') },
    { f: fr(5, 2), w: cap('two and a half', 'दो और आधा') },
  ],
  /** 7.2: the chikki breaks into a 1/4 piece and the rest; a whole chikki of 6 x 4 squares cut into sixths. */
  chikkiQuarters: 4,
  chikkiGrid: { cols: 6, rows: 4, parts: 6 },
  /** 7.3: folding a strip; counting eighths. */
  eighthsTable: [2, 4, 6, 8],
  halves: 5,
  readAs: fr(3, 4),
  terms: fr(5, 6),
  /** 7.4: blue and black lines on the number line. */
  lineThirds: [fr(1, 3), fr(2, 3)],
  lineFifths: fr(3, 5),
  lineHalves: { blue: fr(1, 2), black: fr(3, 2) },
  lineBlackFifths: fr(7, 5),
  /** 7.5: fractions bigger than 1 and mixed fractions. */
  sortMe: [fr(1, 2), fr(3, 2), fr(1, 3), fr(4, 3), fr(2, 3), fr(7, 5), fr(3, 5), fr(1, 5)],
  threeHalves: fr(3, 2),
  fiveHalves: fr(5, 2),
  sevenHalves: fr(7, 2),
  fourThirds: fr(4, 3),
  eightThirds: fr(8, 3),
  nineHalves: fr(9, 2),
  jaya: { whole: 3, rest: fr(3, 4) },
  /** 7.6: equivalent fractions. */
  wall: [fr(1, 2), fr(2, 4), fr(4, 8)],
  thirdSixth: [fr(1, 3), fr(2, 6)],
  halfIn: [fr(3, 6), fr(4, 8), fr(5, 10)],
  sharing: { rotis: 1, children: 4 },
  threeRotis: { rotis: 3, children: 4 },
  cakes: { a: fr(2, 5), b: fr(4, 10) },
  rotiShares: [fr(1, 2), fr(2, 4), fr(3, 6)],
  twoThirds: [fr(2, 3), fr(4, 6), fr(6, 9)],
  chikkiShare: { a: fr(1, 2), b: fr(5, 8) },
  sevenths: { a: fr(4, 7), b: fr(4, 8) },
  moreUnits: [
    [fr(1, 5), fr(2, 5)],
    [fr(3, 7), fr(4, 7)],
  ] as Array<[Frac, Frac]>,
  juice: { a: fr(3, 4), b: fr(7, 10) },
  lowest: fr(16, 20),
  steps: fr(36, 60),
  /** 7.7: comparing. */
  compare1: { a: fr(4, 5), b: fr(7, 9) },
  compare2: { a: fr(7, 9), b: fr(17, 21) },
  ascending: [fr(7, 10), fr(11, 15), fr(2, 5)],
  /** 7.8: adding and subtracting. */
  meena: { meena: fr(1, 2), brother: fr(1, 4) },
  addLike1: { a: fr(2, 5), b: fr(1, 5) },
  addLike2: { a: fr(4, 7), b: fr(6, 7) },
  addUnlike1: { a: fr(1, 4), b: fr(1, 3) },
  addUnlike2: { a: fr(2, 3), b: fr(1, 5) },
  addUnlike3: { a: fr(1, 6), b: fr(1, 3) },
  subLike: { a: fr(6, 7), b: fr(4, 7) },
  subUnlike: { a: fr(3, 4), b: fr(2, 3) },
  /** 7.9: unit fractions that add up to 1, and an Egyptian fraction. */
  threeUnits: [fr(1, 2), fr(1, 3), fr(1, 6)],
  egyptian: { total: fr(19, 24), parts: [fr(1, 2), fr(1, 6), fr(1, 8)] },
};

const ONE = fr(1, 1);

/** Sum of several fractions, reduced to lowest terms. */
export const sumAll = (fs_: readonly Frac[]): Frac => lowest(fs_.reduce((s, f) => addF(s, f), fr(0, 1)));

/** Divides top and bottom by the smallest prime they share, again and again (36/60 -> 18/30 -> 9/15 -> 3/5). */
export function reduceSteps(f: Frac): Array<{ by: number; f: Frac }> {
  const out: Array<{ by: number; f: Frac }> = [];
  let cur = f;
  for (let g = gcd(cur.n, cur.d); g > 1; g = gcd(cur.n, cur.d)) {
    let p = 2;
    while (g % p !== 0) {
      p++;
    }
    cur = { n: cur.n / p, d: cur.d / p };
    out.push({ by: p, f: cur });
  }
  return out;
}

/** The two fractions written with their lowest common denominator. */
export function commonUnit(a: Frac, b: Frac): [Frac, Frac] {
  const d = lcm(a.d, b.d);
  return [toDen(a, d), toDen(b, d)];
}

/** Fractions in ascending order (exact comparison). */
export const ascending = (list: readonly Frac[]): Frac[] => [...list].sort(cmpF);

/** Squares covered by one sixth of the 6 x 4 chikki: a 2 x 2 block, and half of a 2 x 4 column cut on its diagonal. */
export const SIXTH_PIECES = {
  block: Math.abs(polygonArea([[0, 0], [2, 0], [2, 2], [0, 2]])),
  triangle: Math.abs(polygonArea([[0, 0], [2, 4], [0, 4]])),
};

/** A quick question whose right answer is the option equal to `right` (computed by the caller). */
function pick(question: Bi, options: ReadonlyArray<string | Bi>, right: string | Bi, why: Bi): Check {
  const opts = options.map(o => (typeof o === 'string' ? both(o) : o));
  const r = typeof right === 'string' ? right : right.en;
  const answer = opts.findIndex(o => o.en === r);
  if (answer < 0) {
    throw new Error(`The right answer ${r} is not among the options`);
  }
  return { question, options: opts, answer, why };
}

const bigger = (a: Frac, b: Frac): Frac => (cmpF(a, b) >= 0 ? a : b);
const kg = (f: Frac | string): Bi => {
  const t = typeof f === 'string' ? f : fs(f);
  return { en: `${t} kg`, hi: `${t} किग्रा` };
};

/** One line of written working along the bottom of the picture. */
const workRow = (d: Draw, toks: readonly Tok[], at: number, size = 16): void => fracRow(d, toks, 160, 212, { at, size });

const FULL: Box = { x: 28, y: 0, w: 264, h: 0 };
const row = (y: number, h: number, x = FULL.x, w = FULL.w): Box => ({ x, y, w, h });

/** A strip whose first cells are shaded; returns its box. */
function filled(d: Draw, b: Box, parts: number, count: number, at: number, fill: 'primary' | 'accent' = 'primary', from = 0): Box {
  shade(d, b, parts, from, count, { at: at + 0.3, fill });
  strip(d, b, parts, { at });
  return b;
}

/** A shaded run of a strip as one block, under thin cell lines (for strips of many small cells). */
function fineStrip(d: Draw, b: Box, parts: number, count: number, at: number, group: number, fill: 'primary' | 'accent' = 'primary'): void {
  const x1 = cut(b, parts, count);
  d.rect([b.x, b.y], [x1, b.y + b.h], { fill, fillOpacity: 0.5, noStroke: true, at: at + 0.4, dur: 0.6 });
  strip(d, b, parts, { at, thin: true });
  for (let k = group; k < parts; k += group) {
    const x = cut(b, parts, k);
    d.line([x, b.y], [x, b.y + b.h], { role: 'ink', stroke: 2.5, at: at + 0.3, dur: 0.2 });
  }
}

const dashedDown = (d: Draw, x: number, y0: number, y1: number, at: number): void => {
  d.line([x, y0], [x, y1], { role: 'accent', stroke: 2.5, dash: true, at, dur: 0.5 });
};

const chikki = (d: Draw, pts: readonly Pt[], at: number, extra: { move?: Move; hideAt?: number } = {}): void => {
  d.poly(pts, { fill: 'glow', fillOpacity: 0.5, stroke: 2.5, at, dur: 0.5, ...extra });
};

// ---------------------------------------------------------------------------------------------------
// Introduction: sharing a roti

const sharingRoti: Lesson = {
  id: 'ch7-sharing-roti',
  section: 'sharing',
  title: cap('Sharing a roti equally', 'रोटी को बराबर बाँटना'),
  steps: [
    step(
      'two',
      cap(
        'Share 1 roti equally between 2 children. Each child gets half the roti. We write half as 1/2 (one by two).',
        '1 रोटी को 2 बच्चों में बराबर बाँटिए। प्रत्येक बच्चे को आधी रोटी मिलती है। आधे को 1/2 लिखते हैं (एक बटा दो)।',
      ),
      d => {
        fractionCircle(d, { cx: 160, cy: 92, r: 62, parts: 2, shaded: 1, at: 0.2 });
        [52, 268].forEach(x => {
          child(d, x, 180, 60, { at: 1 });
          fracRow(d, [EX.roti.two], x, 92, { at: 1.6, role: 'primary' });
        });
        workRow(d, [cap('1 roti ÷ 2 =', '1 रोटी ÷ 2 ='), EX.roti.two], 2.2);
      },
      ['half', 'share', 'chapati roti'],
    ),
    step(
      'four',
      cap(
        'Now share 1 roti equally among 4 children. Each child gets 1/4 of the roti (a quarter).',
        'अब 1 रोटी को 4 बच्चों में बराबर बाँटिए। प्रत्येक बच्चे को 1/4 रोटी (एक चौथाई) मिलती है।',
      ),
      d => {
        fractionCircle(d, { cx: 160, cy: 92, r: 56, parts: 4, shaded: 1, at: 0.2 });
        [38, 80, 240, 282].forEach(x => {
          child(d, x, 180, 54, { at: 1.2 });
          fracRow(d, [EX.roti.four], x, 98, { at: 1.8, role: 'primary', size: 16 });
        });
        workRow(d, [cap('1 roti ÷ 4 =', '1 रोटी ÷ 4 ='), EX.roti.four], 2.4);
      },
      ['quarter', 'share', 'equal'],
    ),
    step(
      'compare',
      cap(
        'When more children share the same roti, each piece is smaller. So 1/2 roti is more than 1/4 roti.',
        'जब अधिक बच्चे एक ही रोटी बाँटते हैं, तो प्रत्येक को कम भाग मिलता है। अतः 1/2 रोटी, 1/4 रोटी से अधिक है।',
      ),
      d => {
        fractionCircle(d, { cx: 82, cy: 88, r: 56, parts: 2, shaded: 1, at: 0.2 });
        fractionCircle(d, { cx: 238, cy: 88, r: 56, parts: 4, shaded: 1, at: 0.6 });
        fracRow(d, [EX.roti.two], 82, 174, { at: 1.4 });
        fracRow(d, [EX.roti.four], 238, 174, { at: 1.4 });
        const sign = cmpF(EX.roti.two, EX.roti.four) > 0 ? '>' : '<';
        d.text([160, 184], sign, { size: 34, at: 1.9, role: 'accent' });
      },
      ['compare', 'greater than', 'half', 'quarter'],
      pick(
        cap('Which share is bigger?', 'कौन-सा भाग बड़ा है?'),
        [fs(EX.roti.two), fs(EX.roti.four)],
        fs(bigger(EX.roti.two, EX.roti.four)),
        cap('Fewer children share the roti, so each one gets more.', 'कम बच्चे रोटी बाँटते हैं, इसलिए प्रत्येक को अधिक मिलता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.1 Fractional units and equal shares

const unitFractions: Lesson = {
  id: 'ch7-unit-fractions',
  section: 'fractional-units',
  title: cap('Fractional units', 'भिन्नात्मक इकाइयाँ'),
  steps: [
    step(
      'fifth-ninth',
      cap(
        'Share a roti among 5 children, or among 9. With more children each piece is smaller. So 1/9 is less than 1/5, though 9 is more than 5.',
        'एक रोटी को 5 बच्चों में या 9 बच्चों में बाँटिए। अधिक बच्चों में प्रत्येक भाग छोटा होता है। अतः 1/9 < 1/5, जबकि 9 > 5 है।',
      ),
      d => {
        const { a, b } = EX.fifthNinth;
        filled(d, row(44, 36, 80, 210), a.d, 1, 0.2);
        filled(d, row(116, 36, 80, 210), b.d, 1, 1.2);
        fracRow(d, [a], 46, 62, { at: 0.4 });
        fracRow(d, [b], 46, 134, { at: 1.4 });
        workRow(d, [b, cmpF(b, a) < 0 ? '<' : '>', a], 2.4, 18);
      },
      ['fraction', 'share', 'less than'],
    ),
    step(
      'units',
      cap(
        'Cut 1 whole into equal parts. Each part is a fractional unit: 1/2, 1/3, 1/4, 1/5, 1/6 ... The more parts, the smaller the unit.',
        'एक पूर्ण को बराबर भागों में बाँटिए। प्रत्येक भाग एक भिन्नात्मक इकाई है: 1/2, 1/3, 1/4, 1/5, 1/6 ... जितने अधिक भाग, इकाई उतनी छोटी।',
      ),
      d => {
        [2, 3, 4, 5, 6].forEach((k, i) => {
          const y = 28 + i * 32;
          filled(d, row(y, 24, 80, 210), k, 1, 0.2 + i * 0.5);
          d.text([46, y + 18], `1/${k}`, { size: 16, at: 0.4 + i * 0.5 });
        });
      },
      ['fraction', 'unit', 'equal', 'part'],
      pick(
        cap(`Which is bigger: ${fs(EX.hundredths.a)} or ${fs(EX.hundredths.b)}?`, `कौन-सा बड़ा है: ${fs(EX.hundredths.a)} या ${fs(EX.hundredths.b)}?`),
        [fs(EX.hundredths.a), fs(EX.hundredths.b)],
        fs(bigger(EX.hundredths.a, EX.hundredths.b)),
        cap('Cut into 200 parts, each part is smaller than when cut into 100.', '200 भागों में बाँटने पर प्रत्येक भाग, 100 भागों से छोटा होता है।'),
      ),
    ),
  ],
};

const everyday: Lesson = {
  id: 'ch7-everyday-fractions',
  section: 'fractional-units',
  title: cap('Fractions around us', 'हमारे आस-पास भिन्न'),
  steps: [
    step(
      'guavas',
      cap(
        `${EX.guavas} guavas of about the same size weigh 1 kg. So each guava weighs about 1/${EX.guavas} kg.`,
        `लगभग समान आकार के ${EX.guavas} अमरूदों का भार 1 किग्रा है। अतः प्रत्येक अमरूद का भार लगभग 1/${EX.guavas} किग्रा है।`,
      ),
      d => {
        const n = EX.guavas;
        const xs = Array.from({ length: n }, (_, i) => 160 + (i - (n - 1) / 2) * 76);
        xs.forEach((x, i) => {
          d.circle([x, 100], 30, { fill: 'primary', fillOpacity: 0.35, stroke: 2.5, at: 0.2 + i * 0.3 });
          d.path([[x, 70], [x + 4, 60], [x + 14, 56]], { stroke: 2, at: 0.4 + i * 0.3 });
          d.text([x, 156], kg(fr(1, n)), { size: 16, at: 1.8, role: 'primary' });
        });
        brace(d, xs[0]! - 34, xs[n - 1]! + 34, 50, kg('1'), { at: 1.2 });
        workRow(d, [cap('1 kg ÷ 3 =', '1 किग्रा ÷ 3 ='), fr(1, n), cap('kg', 'किग्रा')], 2.4);
      },
      ['fraction', 'equal', 'divide'],
    ),
    step(
      'rice',
      cap(
        `A shopkeeper packs 1 kg of rice into ${EX.ricePackets} packets of equal weight. Each packet weighs 1/${EX.ricePackets} kg.`,
        `एक व्यापारी 1 किग्रा चावल को समान भार के ${EX.ricePackets} पैकेटों में भरता है। प्रत्येक पैकेट का भार 1/${EX.ricePackets} किग्रा है।`,
      ),
      d => {
        const n = EX.ricePackets;
        const b = row(70, 70);
        strip(d, b, n, { at: 0.2 });
        for (let i = 0; i < n; i++) {
          cellText(d, b, n, i, kg(fr(1, n)), { at: 1 + i * 0.25, size: 14 });
        }
        brace(d, b.x, b.x + b.w, 60, kg('1'), { at: 0.6 });
      },
      ['fraction', 'equal', 'part'],
      pick(
        cap('How heavy is one packet?', 'एक पैकेट का भार कितना है?'),
        [kg(fr(1, EX.ricePackets)), kg(fr(1, 2)), kg(String(EX.ricePackets))],
        kg(fr(1, EX.ricePackets)),
        cap('1 kg is cut into 4 equal parts.', '1 किग्रा को 4 बराबर भागों में बाँटा गया है।'),
      ),
    ),
    step(
      'words',
      cap(
        'Fraction words in order, smallest first: a quarter, half, three quarters, one and a half, two and a half. Compare the lengths.',
        'भिन्न शब्द छोटे से बड़े के क्रम में: एक चौथाई, आधा, तीन चौथाई, एक और आधा, दो और आधा। लंबाइयों की तुलना कीजिए।',
      ),
      d => {
        const unit = 52;
        const x0 = 136;
        const sorted = [...EX.words].sort((p, q2) => cmpF(p.f, q2.f));
        [1, 2].forEach(k => {
          d.line([x0 + k * unit, 26], [x0 + k * unit, 176], { role: 'grid', stroke: 1.5, dash: true, at: 0 });
          d.text([x0 + k * unit, 192], String(k), { size: 14, at: 0 });
        });
        d.text([x0, 192], '0', { size: 14, at: 0 });
        sorted.forEach((w, i) => {
          const y = 30 + i * 30;
          const len = (w.f.n * unit) / w.f.d;
          d.rect([x0, y], [x0 + len, y + 18], { fill: 'primary', fillOpacity: 0.5, stroke: 2, at: 0.4 + i * 0.5 });
          d.text([x0 - 8, y + 14], w.w, { size: 14, anchor: 'end', at: 0.5 + i * 0.5 });
          d.text([x0 + len + 6, y + 14], ms(w.f), { size: 14, anchor: 'start', at: 0.6 + i * 0.5, role: 'primary' });
        });
      },
      ['fraction', 'half', 'quarter', 'ascending order'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.2 Fractional units as parts of a whole

const chikkiPieces: Lesson = (() => {
  const L: Pt[] = [[80, 40], [160, 40], [160, 90], [240, 90], [240, 140], [80, 140]];
  const small: Pt[] = [[160, 40], [240, 40], [240, 90], [160, 90]];
  const slide: Pt = [36, -14];
  const moved: Pt[] = small.map(([x, y]) => [x + slide[0], y + slide[1]] as Pt);
  const big = fr(EX.chikkiQuarters - 1, EX.chikkiQuarters);
  const unit = fr(1, EX.chikkiQuarters);
  return {
    id: 'ch7-chikki-pieces',
    section: 'parts-of-whole',
    title: cap('Pieces of a chikki', 'चिक्की के टुकड़े'),
    steps: [
      step(
        'break',
        cap(
          `A whole chikki breaks into 2 pieces. ${EX.chikkiQuarters} pieces as big as the small one make the whole chikki, so the small piece is ${fs(unit)} of it.`,
          `एक संपूर्ण चिक्की 2 टुकड़ों में टूटती है। छोटे टुकड़े जैसे ${EX.chikkiQuarters} टुकड़े पूरी चिक्की बनाते हैं, अतः छोटा टुकड़ा ${fs(unit)} चिक्की है।`,
        ),
        d => {
          chikki(d, L, 0.2);
          chikki(d, small, 0.2, { move: { at: 1.2, dur: 0.8, translate: slide } });
          d.text([200, 71], fs(unit), { size: 18, at: 2.1, move: { at: 0, dur: 0, translate: slide } });
          d.text([160, 168], cap('one whole chikki', 'एक संपूर्ण चिक्की'), { size: 15, at: 0.6 });
        },
        ['fraction', 'piece', 'whole number'],
      ),
      step(
        'measure',
        cap(
          `Measure the big piece with the small one: it fits ${big.n} times. So the big piece is ${fs(big)} of the chikki.`,
          `बड़े टुकड़े को छोटे टुकड़े से मापिए: यह ${big.n} बार आता है। अतः बड़ा टुकड़ा ${fs(big)} चिक्की है।`,
        ),
        d => {
          chikki(d, L, 0);
          chikki(d, moved, 0);
          d.text([200 + slide[0], 71 + slide[1]], fs(unit), { size: 18, at: 0 });
          d.line([160, 90], [160, 140], { role: 'accent', stroke: 2.5, dash: true, at: 0.6 });
          d.line([80, 90], [160, 90], { role: 'accent', stroke: 2.5, dash: true, at: 0.6 });
          const mids: Pt[] = [[120, 65], [120, 115], [200, 115]];
          mids.forEach(([x, y], i) => d.text([x, y + 7], String(i + 1), { size: 20, at: 1.2 + i * 0.4, role: 'accent' }));
          workRow(d, [`${big.n} ×`, unit, '=', big], 2.6, 18);
        },
        ['fraction', 'piece', 'part'],
        pick(
          cap('What part of the chikki is the big piece?', 'बड़ा टुकड़ा चिक्की का कितना भाग है?'),
          [fs(big), fs(fr(1, 3)), fs(unit), fs(fr(4, 3))],
          fs(big),
          cap('It is 3 pieces, each 1/4 of the chikki.', 'यह 3 टुकड़े हैं, प्रत्येक 1/4 चिक्की।'),
        ),
      ),
    ],
  };
})();

const sixths: Lesson = (() => {
  const { cols, rows, parts } = EX.chikkiGrid;
  const cell = 20;
  const left: Box = { x: 30, y: 40, w: cols * cell, h: rows * cell };
  const right: Box = { x: 170, y: 40, w: cols * cell, h: rows * cell };
  const P = (b: Box, c: number, r: number): Pt => [b.x + c * cell, b.y + r * cell];
  const tri: Pt[] = [P(right, 0, 0), P(right, 2, 4), P(right, 0, 4)];
  const squares = (cols * rows) / parts;
  const draw = (d: Draw, gridLines: boolean) => {
    [left, right].forEach(b => chikki(d, [P(b, 0, 0), P(b, cols, 0), P(b, cols, rows), P(b, 0, rows)], 0.1));
    if (gridLines) {
      [left, right].forEach(b => {
        for (let c = 1; c < cols; c++) {
          d.line(P(b, c, 0), P(b, c, rows), { role: 'grid', stroke: 1, at: 0.4, dur: 0.2 });
        }
        for (let r = 1; r < rows; r++) {
          d.line(P(b, 0, r), P(b, cols, r), { role: 'grid', stroke: 1, at: 0.4, dur: 0.2 });
        }
      });
    }
    d.poly([P(left, 0, 0), P(left, 2, 0), P(left, 2, 2), P(left, 0, 2)], { fill: 'primary', fillOpacity: 0.5, stroke: 2, at: 1.4 });
    d.poly(tri, { fill: 'primary', fillOpacity: 0.5, stroke: 2, at: 1.4 });
    [2, 4].forEach(c => d.line(P(left, c, 0), P(left, c, rows), { stroke: 3, at: 0.6 }));
    d.line(P(left, 0, 2), P(left, cols, 2), { stroke: 3, at: 0.6 });
    [2, 4].forEach(c => d.line(P(right, c, 0), P(right, c, rows), { stroke: 3, at: 0.6 }));
    [0, 2, 4].forEach(c => d.line(P(right, c, 0), P(right, c + 2, rows), { stroke: 3, at: 0.8 }));
  };
  return {
    id: 'ch7-same-size-sixths',
    section: 'parts-of-whole',
    title: cap('Equal parts, different shapes', 'बराबर भाग, अलग आकार'),
    steps: [
      step(
        'two-ways',
        cap(
          'Cut a whole chikki into 6 equal parts in two ways. The pieces look different, but each one is 1/6 of the chikki.',
          'एक संपूर्ण चिक्की को दो तरीकों से 6 बराबर भागों में काटिए। टुकड़े अलग दिखते हैं, पर प्रत्येक 1/6 चिक्की है।',
        ),
        d => {
          draw(d, false);
          d.text([left.x + cell, left.y + 1 * cell + 6], `1/${parts}`, { size: 16, at: 1.8 });
          d.text([right.x + 0.65 * cell, right.y + 3.1 * cell + 5], `1/${parts}`, { size: 14, at: 1.8 - 0 });
          [left, right].forEach(b => d.text([b.x + b.w / 2, b.y + b.h + 24], cap(`${parts} equal parts`, `${parts} बराबर भाग`), { size: 15, at: 1.2 }));
        },
        ['fraction', 'equal', 'part', 'piece'],
      ),
      step(
        'same-size',
        cap(
          `Count the small squares: ${cols * rows} in all. Each 1/${parts} piece covers ${cols * rows} ÷ ${parts} = ${squares} squares, whatever its shape.`,
          `छोटे वर्ग गिनिए: कुल ${cols * rows}। प्रत्येक 1/${parts} टुकड़ा ${cols * rows} ÷ ${parts} = ${squares} वर्ग घेरता है, आकार चाहे जो हो।`,
        ),
        d => {
          draw(d, true);
          d.text([left.x + left.w / 2, left.y + left.h + 24], cap(`${SIXTH_PIECES.block} squares`, `${SIXTH_PIECES.block} वर्ग`), { size: 15, at: 2, role: 'primary' });
          d.text([right.x + right.w / 2, right.y + right.h + 24], cap(`${SIXTH_PIECES.triangle} squares`, `${SIXTH_PIECES.triangle} वर्ग`), { size: 15, at: 2.3, role: 'primary' });
          workRow(d, [cap(`${cols * rows} squares ÷ ${parts} = ${squares} squares`, `${cols * rows} वर्ग ÷ ${parts} = ${squares} वर्ग`)], 2.8);
        },
        ['equal', 'part', 'piece'],
      ),
      step(
        'name-unit',
        cap(
          'What fractional unit is this piece? It fits 3 times into the whole chikki, so it is 1/3 of the chikki.',
          'यह टुकड़ा कौन-सी भिन्नात्मक इकाई है? यह पूरी चिक्की में 3 बार आता है, अतः यह 1/3 चिक्की है।',
        ),
        d => {
          const b = row(60, 70, 40, 240);
          const n = 3;
          chikki(d, [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]], 0.1);
          shade(d, b, n, 0, 1, { at: 0.6, fill: 'primary' });
          for (let k = 1; k < n; k++) {
            d.line([cut(b, n, k), b.y], [cut(b, n, k), b.y + b.h], { role: 'accent', stroke: 2.5, dash: true, at: 1.2 + k * 0.5 });
          }
          for (let k = 0; k < n; k++) {
            cellText(d, b, n, k, String(k + 1), { size: 20, at: 1.2 + k * 0.5, role: 'accent' });
          }
          brace(d, b.x, cut(b, n, 1), b.y + b.h + 8, `1/${n}`, { below: true, at: 2.8, size: 18 });
        },
        ['fraction', 'unit', 'piece'],
        pick(
          cap('What part of the chikki is the shaded piece?', 'छायांकित टुकड़ा चिक्की का कितना भाग है?'),
          ['1/3', '1/2', '1/4', '3'],
          fs(fr(1, 3)),
          cap('3 such pieces make the whole chikki.', 'ऐसे 3 टुकड़े पूरी चिक्की बनाते हैं।'),
        ),
      ),
    ],
  };
})();

// ---------------------------------------------------------------------------------------------------
// 7.3 Measuring using fractional units

const paperStrip: Lesson = (() => {
  const b = row(84, 44, 40, 240);
  const mid = b.x + b.w / 2;
  return {
    id: 'ch7-paper-strip',
    section: 'measuring',
    title: cap('Folding a paper strip', 'कागज की पट्टी मोड़ना'),
    steps: [
      step(
        'fold-half',
        cap(
          'Take a paper strip 1 unit long. Fold it into two equal parts and open it. The crease cuts it into two parts, each 1/2 unit long.',
          'एक इकाई लंबी कागज की पट्टी लीजिए। इसे दो समान भागों में मोड़कर खोलिए। मोड़ का निशान इसे दो भागों में बाँटता है, प्रत्येक 1/2 इकाई।',
        ),
        d => {
          d.rect([b.x, b.y], [mid, b.y + b.h], { fill: 'tint', fillOpacity: 0.8, stroke: 2.5, at: 0.1 });
          d.rect([mid, b.y], [b.x + b.w, b.y + b.h], { fill: 'tint', fillOpacity: 0.8, stroke: 2.5, at: 0.1, hideAt: 2.4, move: { at: 0.9, dur: 1.1, flip: { a: [mid, 0], b: [mid, 240] } } });
          d.rect([mid, b.y], [b.x + b.w, b.y + b.h], { fill: 'tint', fillOpacity: 0.8, stroke: 2.5, at: 2.4, dur: 0.2 });
          d.line([mid, b.y], [mid, b.y + b.h], { role: 'accent', stroke: 3, dash: true, at: 2.6 });
          brace(d, b.x, b.x + b.w, b.y - 10, cap('1 unit', '1 इकाई'), { at: 0.3 });
          [0, 1].forEach(i => cellText(d, b, 2, i, '1/2', { size: 18, at: 3 }));
          workRow(d, [fr(1, 2), '+', fr(1, 2), '=', '1'], 3.4, 18);
        },
        ['paper', 'half', 'unit', 'length'],
      ),
      step(
        'fold-quarter',
        cap(
          'Fold the folded strip in half again and open it. Now there are 4 equal parts. Each part is 1/4 unit long.',
          'मुड़ी हुई पट्टी को फिर से आधा मोड़कर खोलिए। अब 4 समान भाग हैं। प्रत्येक भाग 1/4 इकाई लंबा है।',
        ),
        d => {
          d.rect([b.x, b.y], [b.x + b.w, b.y + b.h], { fill: 'tint', fillOpacity: 0.8, stroke: 2.5, at: 0 });
          d.line([mid, b.y], [mid, b.y + b.h], { role: 'accent', stroke: 3, dash: true, at: 0.1 });
          [1, 3].forEach(k => d.line([cut(b, 4, k), b.y], [cut(b, 4, k), b.y + b.h], { role: 'accent', stroke: 3, dash: true, at: 0.8 }));
          for (let i = 0; i < 4; i++) {
            cellText(d, b, 4, i, '1/4', { size: 18, at: 1.4 + i * 0.3 });
          }
          brace(d, b.x, b.x + b.w, b.y - 10, cap('1 unit', '1 इकाई'), { at: 0 });
        },
        ['paper', 'quarter', 'part', 'equal'],
      ),
      step(
        'count-quarters',
        cap(
          'Count the quarters: 2 times 1/4 is 2/4, 3 times 1/4 is 3/4, and 4 times 1/4 is 4/4, the whole strip.',
          'चौथाई गिनिए: 1/4 का 2 गुना = 2/4, 1/4 का 3 गुना = 3/4 और 1/4 का 4 गुना = 4/4, यानी पूरी पट्टी।',
        ),
        d => {
          [2, 3, 4].forEach((k, i) => {
            const y = 34 + i * 56;
            filled(d, row(y, 30, 28, 124), 4, k, 0.2 + i * 1.1);
            const toks: Tok[] = [`${k} ×`, fr(1, 4), '=', fr(k, 4)];
            if (k === 4) {
              toks.push('=', '1');
            }
            fracRow(d, toks, 230, y + 15, { size: 16, at: 0.9 + i * 1.1 });
          });
        },
        ['quarter', 'multiply', 'whole number'],
        pick(
          cap('How many 1/4 parts make the whole strip?', 'पूरी पट्टी बनाने में 1/4 के कितने भाग लगते हैं?'),
          ['4', '2', '3', '1/4'],
          String(fr(4, 4).n),
          cap('4 × 1/4 = 4/4 = 1 whole strip.', '4 × 1/4 = 4/4 = 1 पूरी पट्टी।'),
        ),
      ),
    ],
  };
})();

const eighths: Lesson = {
  id: 'ch7-eighths',
  section: 'measuring',
  title: cap('Eighths of a strip', 'पट्टी के आठवें भाग'),
  steps: [
    step(
      'fold-again',
      cap(
        'Fold the strip in half once more. Now it has 8 equal parts, and each part is 1/8 unit long.',
        'पट्टी को एक बार और आधा मोड़िए। अब इसमें 8 समान भाग हैं, और प्रत्येक भाग 1/8 इकाई लंबा है।',
      ),
      d => {
        const b = row(84, 44);
        d.rect([b.x, b.y], [b.x + b.w, b.y + b.h], { fill: 'tint', fillOpacity: 0.8, stroke: 2.5, at: 0 });
        for (let k = 1; k < 8; k++) {
          d.line([cut(b, 8, k), b.y], [cut(b, 8, k), b.y + b.h], { role: 'accent', stroke: 2.5, dash: true, at: k % 2 === 0 ? 0.2 : 0.9 });
        }
        for (let i = 0; i < 8; i++) {
          cellText(d, b, 8, i, '1/8', { size: 15, at: 1.5 + i * 0.15 });
        }
        brace(d, b.x, b.x + b.w, b.y - 10, cap('1 unit', '1 इकाई'), { at: 0 });
      },
      ['paper', 'part', 'equal', 'fraction'],
    ),
    step(
      'table',
      cap(
        'Collect eighths: 2 × 1/8 = 2/8, 4 × 1/8 = 4/8, 6 × 1/8 = 6/8, and 8 × 1/8 = 8/8 = 1, the whole strip.',
        'आठवें भाग इकट्ठे कीजिए: 2 × 1/8 = 2/8, 4 × 1/8 = 4/8, 6 × 1/8 = 6/8 और 8 × 1/8 = 8/8 = 1, पूरी पट्टी।',
      ),
      d => {
        EX.eighthsTable.forEach((k, i) => {
          const y = 26 + i * 44;
          filled(d, row(y, 26, 28, 136), 8, k, 0.2 + i * 1);
          const toks: Tok[] = [`${k} ×`, fr(1, 8), '=', fr(k, 8)];
          if (k === 8) {
            toks.push('=', '1');
          }
          fracRow(d, toks, 238, y + 13, { size: 15, at: 0.8 + i * 1 });
        });
      },
      ['fraction', 'multiply', 'whole number'],
      pick(
        cap('What is 6 × 1/8?', '6 × 1/8 कितना है?'),
        ['6/8', '6/48', '8/6', '1/48'],
        fs(fr(6 * 1, 8)),
        cap('6 parts, each 1/8 of the strip, make 6/8.', '6 भाग, प्रत्येक 1/8, मिलकर 6/8 बनाते हैं।'),
      ),
    ),
  ],
};

const reading: Lesson = {
  id: 'ch7-reading-fractions',
  section: 'measuring',
  title: cap('Reading fractions', 'भिन्नों को पढ़ना'),
  steps: [
    step(
      'halves',
      cap(
        'Put half rotis together: 1/2 + 1/2 + 1/2 + 1/2 + 1/2. That is 5 times half, written 5 × 1/2.',
        'आधी रोटियाँ एक साथ रखिए: 1/2 + 1/2 + 1/2 + 1/2 + 1/2। यह 5 गुना आधा है, जिसे 5 × 1/2 लिखते हैं।',
      ),
      d => {
        const n = EX.halves;
        for (let i = 0; i < n; i++) {
          const c: Pt = [48 + i * 56, 96];
          d.poly([c, ...arcPoints(c, 25, 0, 180, 12)], { fill: 'glow', fillOpacity: 0.55, stroke: 2.5, at: 0.2 + i * 0.4 });
          d.text([c[0], 120], String(i + 1), { size: 16, at: 0.3 + i * 0.4, role: 'accent' });
        }
        const toks: Tok[] = [];
        for (let i = 0; i < n; i++) {
          toks.push(fr(1, 2), i < n - 1 ? '+' : '=');
        }
        toks.push(`${n} ×`, fr(1, 2));
        fracRow(d, toks, 160, 160, { size: 16, at: 2.4 });
        d.text([160, 222], cap(`${n} times half`, `${n} गुना आधा`), { size: 18, at: 3 });
      },
      ['half', 'chapati roti', 'multiply'],
    ),
    step(
      'three-quarters',
      cap(
        'We read 3/4 as three quarters. Reading it as 3 times 1/4 shows its size: the unit is 1/4, and there are 3 of them.',
        '3/4 को तीन चौथाई पढ़ते हैं। इसे 1/4 का 3 गुना पढ़ने से इसका आकार समझ आता है: इकाई 1/4 है और ऐसी 3 इकाइयाँ हैं।',
      ),
      d => {
        const f = EX.readAs;
        const b = row(54, 50, 50, 220);
        filled(d, b, f.d, f.n, 0.2);
        for (let i = 0; i < f.d; i++) {
          cellText(d, b, f.d, i, `1/${f.d}`, { size: 15, at: 1.2 });
        }
        brace(d, b.x, cut(b, f.d, f.n), b.y + b.h + 8, cap(`${f.n} units of 1/${f.d}`, `1/${f.d} की ${f.n} इकाइयाँ`), { below: true, at: 1.8 });
        fracRow(d, [f, '=', `${f.n} ×`, fr(1, f.d)], 160, 172, { size: 20, at: 2.6 });
      },
      ['fraction', 'unit', 'quarter'],
    ),
    step(
      'terms',
      cap(
        'In the fraction 5/6, the top number 5 is the numerator and the bottom number 6 is the denominator. We read it five by six.',
        'भिन्न 5/6 में ऊपर की संख्या 5 अंश है और नीचे की संख्या 6 हर है। इसे पाँच बटा छह पढ़ते हैं।',
      ),
      d => {
        const f = EX.terms;
        fractionLabel(d, f.n, f.d, 100, 76, { size: 32, at: 0.2 });
        d.line([180, 56], [124, 56], { role: 'primary', stroke: 2, at: 0.8 });
        d.text([186, 62], cap('numerator', 'अंश'), { size: 18, anchor: 'start', at: 0.9, role: 'primary' });
        d.line([180, 98], [124, 98], { role: 'accent', stroke: 2, at: 1.4 });
        d.text([186, 104], cap('denominator', 'हर'), { size: 18, anchor: 'start', at: 1.5, role: 'accent' });
        filled(d, row(140, 36, 40, 240), f.d, f.n, 2);
      },
      ['numerator', 'denominator', 'fraction'],
      pick(
        cap('In 5/6, which number is the denominator?', '5/6 में हर कौन-सी संख्या है?'),
        [String(EX.terms.n), String(EX.terms.d)],
        String(EX.terms.d),
        cap('The denominator is the bottom number: the whole is cut into 6 equal parts.', 'हर नीचे की संख्या है: पूर्ण को 6 बराबर भागों में बाँटा गया है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.4 Marking fraction lengths on the number line

const numberLineLesson: Lesson = {
  id: 'ch7-number-line',
  section: 'number-line',
  title: cap('Fractions on the number line', 'संख्या रेखा पर भिन्न'),
  steps: [
    step(
      'half',
      cap(
        'From 0 to 1 is 1 unit. Here it is cut into 2 equal parts, so each part is 1/2 unit. The green line is 1/2 unit long.',
        '0 से 1 तक की दूरी 1 इकाई है। यह 2 बराबर भागों में बँटी है, अतः प्रत्येक भाग 1/2 इकाई है। हरी रेखा 1/2 इकाई लंबी है।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 2, step: 1 / 2, labelEvery: 2, x0: 40, x1: 280, y: 130, at: 0, tickHeight: 12 });
        const f = EX.lineHalves.blue;
        segment(d, nl.at(0)[0], nl.at(f.n / f.d)[0], 114, { at: 1 });
        fracRow(d, [f], nl.at(f.n / f.d / 2)[0], 82, { at: 1.6, role: 'primary' });
      },
      ['number line', 'half', 'length'],
    ),
    step(
      'thirds',
      cap(
        'Cut each unit into 3 equal parts. The short line is 1/3 unit long. The longer one covers 2 parts: it is 2/3 unit long.',
        'प्रत्येक इकाई को 3 बराबर भागों में बाँटिए। छोटी रेखा 1/3 इकाई लंबी है। लंबी रेखा 2 भाग घेरती है: यह 2/3 इकाई लंबी है।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 2, step: 1 / 3, label: tickLabel(3), x0: 40, x1: 280, y: 140, at: 0, tickHeight: 12 });
        EX.lineThirds.forEach((f, i) => {
          const y = 120 - i * 40;
          segment(d, nl.at(0)[0], nl.at(f.n / f.d)[0], y, { at: 1 + i * 1, role: i ? 'accent' : 'primary' });
          d.text([nl.at(f.n / f.d)[0] + 8, y + 6], fs(f), { size: 18, anchor: 'start', at: 1.5 + i, role: i ? 'accent' : 'primary' });
        });
      },
      ['number line', 'fraction', 'length'],
    ),
    step(
      'fifths',
      cap(
        'Now the unit is cut into 5 equal parts, each 1/5 long. Count the parts under the green line.',
        'अब इकाई 5 बराबर भागों में बँटी है, प्रत्येक 1/5 लंबा। हरी रेखा के नीचे के भाग गिनिए।',
      ),
      d => {
        const f = EX.lineFifths;
        const nl = numberLine(d, { min: 0, max: 1, step: 1 / f.d, label: tickLabel(f.d), x0: 40, x1: 280, y: 130, at: 0, tickHeight: 12 });
        segment(d, nl.at(0)[0], nl.at(f.n / f.d)[0], 112, { at: 1 });
        for (let k = 0; k < f.n; k++) {
          d.text([nl.at((k + 0.5) / f.d)[0], 98], String(k + 1), { size: 16, at: 1.6 + k * 0.3, role: 'primary' });
        }
      },
      ['number line', 'fraction', 'length'],
      pick(
        cap('How long is the green line?', 'हरी रेखा कितनी लंबी है?'),
        [fs(EX.lineFifths), fs(fr(EX.lineFifths.d, EX.lineFifths.n)), '3/6', '2/5'],
        fs(EX.lineFifths),
        cap('It covers 3 parts, and each part is 1/5.', 'यह 3 भाग घेरती है, प्रत्येक भाग 1/5 है।'),
      ),
    ),
    step(
      'eighths',
      cap(
        'Cut the unit into 8 parts: 1/8, 2/8, ... 7/8. Cut it into smaller parts and you find more and more fractions between 0 and 1.',
        'इकाई को 8 भागों में बाँटिए: 1/8, 2/8, ... 7/8। और छोटे भाग करने पर 0 और 1 के बीच और भी अधिक भिन्न मिलती हैं।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 1, step: 1 / 8, label: tickLabel(8), x0: 40, x1: 280, y: 120, at: 0, tickHeight: 12 });
        for (let k = 1; k < 8; k++) {
          markValue(d, nl, k / 8, { at: 1 + k * 0.3, r: 5, role: 'primary' });
        }
      },
      ['number line', 'fraction'],
    ),
  ],
};

const beyondOne: Lesson = {
  id: 'ch7-beyond-one',
  section: 'number-line',
  title: cap('Lengths longer than 1', '1 से लंबी रेखाएँ'),
  steps: [
    step(
      'halves',
      cap(
        'The green line is 1/2 unit. The longer line goes past 1: it covers 3 halves, so it is 3/2 units long.',
        'हरी रेखा 1/2 इकाई है। लंबी रेखा 1 से आगे जाती है: यह 3 आधे भाग घेरती है, अतः यह 3/2 इकाई लंबी है।',
      ),
      d => {
        const { blue, black } = EX.lineHalves;
        const nl = numberLine(d, { min: 0, max: 2, step: 1 / 2, label: tickLabel(2), x0: 40, x1: 280, y: 140, at: 0, tickHeight: 12 });
        segment(d, nl.at(0)[0], nl.at(blue.n / blue.d)[0], 122, { at: 1 });
        d.text([nl.at(blue.n / blue.d)[0] + 8, 128], fs(blue), { size: 18, anchor: 'start', at: 1.4, role: 'primary' });
        segment(d, nl.at(0)[0], nl.at(black.n / black.d)[0], 84, { at: 2, role: 'ink' });
        for (let k = 0; k < black.n; k++) {
          d.text([nl.at((k + 0.5) / black.d)[0], 72], String(k + 1), { size: 16, at: 2.6 + k * 0.3 });
        }
        d.text([nl.at(black.n / black.d)[0] + 8, 90], fs(black), { size: 18, anchor: 'start', at: 3.6 });
      },
      ['number line', 'half', 'length'],
      pick(
        cap('How long is the longer line?', 'लंबी रेखा कितनी लंबी है?'),
        [fs(EX.lineHalves.black), '2/3', '1/2', '3'],
        fs(EX.lineHalves.black),
        cap('It covers 3 parts, each 1/2 unit long.', 'यह 3 भाग घेरती है, प्रत्येक 1/2 इकाई।'),
      ),
    ),
    step(
      'fifths',
      cap(
        'Each unit is cut into 5 equal parts. This line covers 7 of them, so it is 7/5 units long: more than 1.',
        'प्रत्येक इकाई 5 बराबर भागों में बँटी है। यह रेखा उनमें से 7 भाग घेरती है, अतः यह 7/5 इकाई लंबी है: 1 से अधिक।',
      ),
      d => {
        const f = EX.lineBlackFifths;
        const nl = numberLine(d, { min: 0, max: 2, step: 1 / f.d, labelEvery: f.d, x0: 40, x1: 280, y: 140, at: 0, tickHeight: 12 });
        segment(d, nl.at(0)[0], nl.at(f.n / f.d)[0], 118, { at: 1, role: 'ink' });
        for (let k = 0; k < f.n; k++) {
          d.text([nl.at((k + 0.5) / f.d)[0], 104], String(k + 1), { size: 15, at: 1.6 + k * 0.3 });
        }
        fracRow(d, [f], nl.at(f.n / f.d)[0] + 26, 112, { at: 4, size: 18 });
        dashedDown(d, nl.at(1)[0], 108, 146, 0.6);
      },
      ['number line', 'fraction', 'length'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.5 Mixed fractions

/** Unit pieces of `f` in a row move down into groups of wholes; returns when the braces are drawn. */
function gather(d: Draw, f: Frac, o: { top?: number; bottom?: number } = {}): number {
  const { whole, rest } = toMixed(f);
  const top = o.top ?? 34;
  const bottom = o.bottom ?? 110;
  const h = 34;
  const gapTop = 5;
  const pw = Math.min(56, (264 - (f.n - 1) * gapTop) / f.n);
  const tx = 160 - (f.n * pw + (f.n - 1) * gapTop) / 2;
  const groups = whole + (rest.n ? 1 : 0);
  const gg = 16;
  const bx = 160 - (f.n * pw + (groups - 1) * gg) / 2;
  let end = 0;
  for (let i = 0; i < f.n; i++) {
    const x0 = tx + i * (pw + gapTop);
    const g = Math.floor(i / f.d);
    const k = i % f.d;
    const x1 = bx + g * (f.d * pw + gg) + k * pw;
    const move = { at: 1.4 + g * 0.6, dur: 0.8, translate: [x1 - x0, bottom - top] as Pt };
    end = Math.max(end, move.at + move.dur);
    const fill = g < whole ? 'primary' : 'accent';
    d.rect([x0, top], [x0 + pw, top + h], { fill, fillOpacity: 0.45, stroke: 2, at: 0.2 + i * 0.1, move });
    d.text([x0 + pw / 2, top + h / 2 + 5], `1/${f.d}`, { size: 14, at: 0.3 + i * 0.1, move });
  }
  for (let g = 0; g < groups; g++) {
    const gx = bx + g * (f.d * pw + gg);
    const count = g < whole ? f.d : rest.n;
    brace(d, gx, gx + count * pw, bottom + h + 6, g < whole ? '1' : fs(rest), { below: true, at: end + 0.2 + g * 0.3, size: 16 });
  }
  return end + 0.2 + groups * 0.3;
}

const moreThanOne: Lesson = {
  id: 'ch7-more-than-one',
  section: 'mixed',
  title: cap('Fractions bigger than 1', 'एक से बड़ी भिन्नें'),
  steps: [
    step(
      'sort',
      cap(
        'Sort the fractions. Below 1, the numerator is smaller than the denominator. Above 1, the numerator is bigger than the denominator.',
        'भिन्नों को छाँटिए। 1 से छोटी भिन्नों में अंश, हर से छोटा है। 1 से बड़ी भिन्नों में अंश, हर से बड़ा है।',
      ),
      d => {
        const less = EX.sortMe.filter(f => cmpF(f, ONE) < 0);
        const more = EX.sortMe.filter(f => cmpF(f, ONE) > 0);
        const boxes: Array<[number, Frac[], Bi]> = [
          [28, less, cap('less than 1', '1 से छोटी')],
          [168, more, cap('more than 1', '1 से बड़ी')],
        ];
        boxes.forEach(([x, list, title], bi) => {
          d.rect([x, 30], [x + 124, 184], { role: bi ? 'accent' : 'primary', stroke: 2.5, at: 0.2 + bi * 0.2 });
          d.text([x + 62, 54], title, { size: 16, at: 0.4 + bi * 0.2, role: bi ? 'accent' : 'primary' });
          list.forEach((f, i) => {
            const cx = x + 26 + (i % 3) * 36;
            const cy = 92 + Math.floor(i / 3) * 56;
            fracRow(d, [f], cx, cy, { size: 18, at: 1 + i * 0.3 + bi * 1.5 });
          });
        });
      },
      ['proper fraction', 'improper fraction', 'numerator', 'denominator'],
      pick(
        cap('Is 9/7 more than 1 or less than 1?', '9/7, 1 से बड़ी है या छोटी?'),
        [cap('more than 1', '1 से बड़ी'), cap('less than 1', '1 से छोटी')],
        cmpF(fr(9, 7), ONE) > 0 ? 'more than 1' : 'less than 1',
        cap('The numerator 9 is bigger than the denominator 7.', 'अंश 9, हर 7 से बड़ा है।'),
      ),
    ),
    step(
      'three-halves',
      cap(
        '3/2 is 1/2 + 1/2 + 1/2. Two halves make 1 whole, and one half is left: 3/2 = 1 + 1/2.',
        '3/2 = 1/2 + 1/2 + 1/2। दो आधे मिलकर 1 पूर्ण बनाते हैं, और एक आधा बचता है: 3/2 = 1 + 1/2।',
      ),
      d => {
        const f = EX.threeHalves;
        const t = gather(d, f);
        const { whole, rest } = toMixed(f);
        workRow(d, [f, '=', fr(1, 2), '+', fr(1, 2), '+', fr(1, 2), '=', `${whole} +`, rest], t);
      },
      ['improper fraction', 'half', 'whole number'],
    ),
    step(
      'five-halves',
      cap(
        '5/2 is five halves. Every two halves make 1 whole: 5/2 = 2 + 1/2. There are 2 whole units in it.',
        '5/2 पाँच आधे हैं। हर दो आधे मिलकर 1 पूर्ण बनाते हैं: 5/2 = 2 + 1/2। इसमें 2 पूर्ण इकाइयाँ हैं।',
      ),
      d => {
        const f = EX.fiveHalves;
        const t = gather(d, f);
        const { whole, rest } = toMixed(f);
        workRow(d, [f, '=', `${whole} +`, rest], t, 18);
      },
      ['improper fraction', 'half', 'whole number'],
      pick(
        cap('How many whole units are there in 7/2?', '7/2 में कितनी पूर्ण इकाइयाँ हैं?'),
        ['3', '7', '2', '4'],
        String(toMixed(EX.sevenHalves).whole),
        cap('7 halves = 6 halves (3 wholes) and 1 half more.', '7 आधे = 6 आधे (3 पूर्ण) और 1 आधा।'),
      ),
    ),
  ],
};

const mixedNumbers: Lesson = {
  id: 'ch7-mixed-fractions',
  section: 'mixed',
  title: cap('Mixed fractions', 'मिश्रित भिन्न'),
  steps: [
    step(
      'four-thirds',
      cap(
        '4/3 is four thirds. Three thirds make 1 whole (3 × 1/3 = 1), and one third is left: 4/3 = 1 + 1/3.',
        '4/3 चार तिहाई है। तीन तिहाई मिलकर 1 पूर्ण बनाते हैं (3 × 1/3 = 1), और एक तिहाई बचता है: 4/3 = 1 + 1/3।',
      ),
      d => {
        const f = EX.fourThirds;
        const t = gather(d, f);
        const { whole, rest } = toMixed(f);
        workRow(d, [f, '=', fr(1, 3), '+', fr(1, 3), '+', fr(1, 3), '+', fr(1, 3), '=', `${whole} +`, rest], t, 15);
      },
      ['improper fraction', 'whole number'],
    ),
    step(
      'eight-thirds',
      cap(
        '8/3 = 2 + 2/3. We write it as 2 2/3 and read it two and two-thirds. This is a mixed fraction.',
        '8/3 = 2 + 2/3। इसे 2 2/3 लिखते हैं और दो और दो-तिहाई पढ़ते हैं। यह एक मिश्रित भिन्न है।',
      ),
      d => {
        const f = EX.eightThirds;
        const t = gather(d, f);
        const { whole, rest } = toMixed(f);
        workRow(d, [f, '=', `${whole} +`, rest, '=', { whole, f: rest }], t, 18);
      },
      ['mixed fraction', 'improper fraction'],
    ),
    step(
      'parts',
      cap(
        'A mixed fraction has a whole number (the whole part) and a fraction less than 1 (the fractional part). For example 9/2 = 4 1/2.',
        'मिश्रित भिन्न में एक पूर्ण संख्या (पूर्ण भाग) और 1 से छोटी एक भिन्न (भिन्नात्मक भाग) होती है। जैसे 9/2 = 4 1/2।',
      ),
      d => {
        const f = EX.nineHalves;
        const { whole, rest } = toMixed(f);
        const w = 50;
        const gap = 8;
        const total = whole * (w + gap) + (w * rest.n) / rest.d;
        let x = 160 - total / 2;
        for (let g = 0; g < whole; g++) {
          filled(d, row(30, 30, x, w), 2, 2, 0.2 + g * 0.3);
          x += w + gap;
        }
        filled(d, row(30, 30, x, w / 2), 1, 1, 0.2 + whole * 0.3, 'accent');
        fracRow(d, [f, '=', { whole, f: rest }], 160, 112, { size: 26, at: 2 });
        d.line([110, 158], [168, 136], { role: 'primary', stroke: 2, at: 2.6 });
        d.text([96, 176], cap('whole part', 'पूर्ण भाग'), { size: 16, at: 2.7, role: 'primary' });
        d.line([222, 158], [206, 142], { role: 'accent', stroke: 2, at: 3.2 });
        d.text([226, 176], cap('fractional part', 'भिन्नात्मक भाग'), { size: 16, at: 3.3, role: 'accent' });
      },
      ['mixed fraction', 'whole number', 'fraction'],
      pick(
        cap('Write 9/2 as a mixed fraction.', '9/2 को मिश्रित भिन्न के रूप में लिखिए।'),
        ['4 1/2', '2 1/2', '9 1/2', '4 1/9'],
        ms(EX.nineHalves),
        cap('9 halves = 8 halves (4 wholes) and 1 half.', '9 आधे = 8 आधे (4 पूर्ण) और 1 आधा।'),
      ),
    ),
  ],
};

const mixedToFraction: Lesson = (() => {
  const { whole, rest } = EX.jaya;
  const total = fromMixed(whole, rest);
  const b = (i: number): Box => row(28 + i * 40, 30, 70, 180);
  const rowsOf = Array.from({ length: whole + 1 }, (_, i) => (i < whole ? rest.d : rest.n));
  const draw = (d: Draw, counting: boolean) => {
    rowsOf.forEach((count, i) => {
      filled(d, b(i), rest.d, count, 0.2 + i * 0.4, i < whole ? 'primary' : 'accent');
      d.text([44, b(i).y + 21], i < whole ? '1' : fs(rest), { size: 16, at: 0.4 + i * 0.4 });
      d.text([274, b(i).y + 21], `${count}/${rest.d}`, { size: 16, at: 0.5 + i * 0.4, role: i < whole ? 'primary' : 'accent' });
    });
    if (counting) {
      let k = 0;
      rowsOf.forEach((count, i) => {
        for (let c = 0; c < count; c++) {
          k++;
          cellText(d, b(i), rest.d, c, String(k), { size: 15, at: 2 + k * 0.25 });
        }
      });
    }
  };
  return {
    id: 'ch7-mixed-to-fraction',
    section: 'mixed',
    title: cap('From a mixed fraction to a fraction', 'मिश्रित भिन्न से भिन्न'),
    steps: [
      step(
        'wholes',
        cap(
          `Jaya: 3 3/4 means 1 + 1 + 1 + 3/4. Each 1 is 4 quarters: 1 = 1/4 + 1/4 + 1/4 + 1/4.`,
          `जया: 3 3/4 का अर्थ है 1 + 1 + 1 + 3/4। प्रत्येक 1 चार चौथाई है: 1 = 1/4 + 1/4 + 1/4 + 1/4।`,
        ),
        d => {
          draw(d, false);
          workRow(d, [{ whole, f: rest }, '=', '1 + 1 + 1 +', rest], 2.2, 18);
        },
        ['mixed fraction', 'quarter'],
      ),
      step(
        'count',
        cap(
          `Count all the quarters: 4 + 4 + 4 + 3 = ${total.n}. So 3 3/4 = ${fs(total)}.`,
          `सभी चौथाई गिनिए: 4 + 4 + 4 + 3 = ${total.n}। अतः 3 3/4 = ${fs(total)}।`,
        ),
        d => {
          draw(d, true);
          workRow(d, [{ whole, f: rest }, '=', { n: `${whole} × ${rest.d} + ${rest.n}`, d: rest.d }, '=', total], 6.4, 16);
        },
        ['mixed fraction', 'improper fraction'],
        pick(
          cap('How many quarters make 3 3/4?', '3 3/4 में कितने चौथाई हैं?'),
          [String(total.n), '12', '7', '9'],
          String(total.n),
          cap('3 wholes are 12 quarters, and 3 more make 15.', '3 पूर्ण = 12 चौथाई, और 3 मिलाकर 15।'),
        ),
      ),
    ],
  };
})();

// ---------------------------------------------------------------------------------------------------
// 7.6 Equivalent fractions

const fractionWall: Lesson = {
  id: 'ch7-fraction-wall',
  section: 'equivalent',
  title: cap('The fraction wall', 'भिन्न दीवार'),
  steps: [
    step(
      'strips',
      cap(
        '1/2, 2/4 and 4/8 cover the same length of the strip. They are equivalent fractions: 1/2 = 2/4 = 4/8.',
        '1/2, 2/4 और 4/8 पट्टी की समान लंबाई घेरती हैं। ये तुल्य भिन्न हैं: 1/2 = 2/4 = 4/8।',
      ),
      d => {
        const x = 70;
        const w = 220;
        filled(d, row(28, 30, x, w), 1, 0, 0);
        d.text([42, 49], '1', { size: 18, at: 0.1 });
        EX.wall.forEach((f, i) => {
          const y = 68 + i * 40;
          filled(d, row(y, 30, x, w), f.d, f.n, 0.5 + i * 0.7);
          d.text([42, y + 21], fs(f), { size: 18, at: 0.7 + i * 0.7 });
        });
        const first = EX.wall[0] ?? fr(1, 2);
        dashedDown(d, x + (w * first.n) / first.d, 22, 186, 2.8);
      },
      ['equivalent fractions', 'half', 'paper'],
    ),
    step(
      'wall',
      cap(
        'A fraction wall: each row is 1 whole cut into equal parts. Look at the outlined parts: 1/3 is as long as 2/6.',
        'भिन्न दीवार: प्रत्येक पंक्ति 1 पूर्ण है, जो बराबर भागों में बँटी है। घेरे गए भाग देखिए: 1/3 और 2/6 बराबर लंबे हैं।',
      ),
      d => {
        const [third, sixth2] = EX.thirdSixth as [Frac, Frac];
        for (let k = 1; k <= 6; k++) {
          const b = row(22 + (k - 1) * 28, 24);
          const on = k === third.d ? third.n : k === sixth2.d ? sixth2.n : 0;
          shade(d, b, k, 0, on, { at: 1.6, fill: 'primary' });
          strip(d, b, k, { at: 0.1 + k * 0.15 });
          for (let i = 0; i < k; i++) {
            cellText(d, b, k, i, k === 1 ? '1' : `1/${k}`, { size: 14, at: 0.4 + k * 0.15 });
          }
        }
        // Outline the equal lengths (a dashed line down the wall would cross the labels).
        const x1 = FULL.x + (FULL.w * third.n) / third.d;
        [third.d, sixth2.d].forEach((k, i) => {
          const y = 22 + (k - 1) * 28;
          d.rect([FULL.x - 3, y - 3], [x1 + 3, y + 27], { role: 'accent', stroke: 3.5, at: 2.2 + i * 0.4 });
        });
      },
      ['equivalent fractions', 'fraction', 'equal'],
      pick(
        cap('Look at the wall. How many 1/6 pieces make 1/2?', 'दीवार देखिए। 1/6 के कितने टुकड़ों से 1/2 बनता है?'),
        ['3', '2', '6', '4'],
        String(toDen(fr(1, 2), 6).n),
        cap('1/2 = 3/6: three sixths are as long as one half.', '1/2 = 3/6: तीन छठे भाग एक आधे जितने लंबे हैं।'),
      ),
    ),
    step(
      'tenths',
      cap(
        '3/6, 4/8 and 5/10 all reach the middle of the whole. They are equivalent fractions: each is equal to 1/2.',
        '3/6, 4/8 और 5/10 सभी पूर्ण के बीच तक पहुँचती हैं। ये तुल्य भिन्न हैं: प्रत्येक 1/2 के बराबर है।',
      ),
      d => {
        const x = 76;
        const w = 214;
        const all = [fr(1, 2), ...EX.halfIn];
        all.forEach((f, i) => {
          const y = 28 + i * 42;
          filled(d, row(y, 30, x, w), f.d, f.n, 0.2 + i * 0.6, i ? 'primary' : 'accent');
          d.text([44, y + 21], fs(f), { size: 18, at: 0.4 + i * 0.6 });
        });
        dashedDown(d, x + w / 2, 22, 190, 2.8);
      },
      ['equivalent fractions', 'half'],
    ),
  ],
};

const sharingWays: Lesson = {
  id: 'ch7-sharing-ways',
  section: 'equivalent',
  title: cap('Dividing, adding, multiplying', 'भाग, योग और गुणन'),
  steps: [
    step(
      'one-roti',
      cap(
        '1 roti shared equally by 4 children: each gets 1/4. Write it by dividing, by adding, and by multiplying.',
        '1 रोटी 4 बच्चों में बराबर बाँटी गई: प्रत्येक को 1/4 मिला। इसे भाग विधि, योग विधि और गुणन विधि से लिखिए।',
      ),
      d => {
        const { rotis, children } = EX.sharing;
        const u = fr(rotis, children);
        fractionCircle(d, { cx: 62, cy: 100, r: 44, parts: children, shaded: 1, at: 0.2 });
        fracRow(d, [`${rotis} ÷ ${children} =`, u], 205, 50, { size: 16, at: 1.2 });
        const sum: Tok[] = ['1 ='];
        for (let i = 0; i < children; i++) {
          sum.push(u);
          if (i < children - 1) {
            sum.push('+');
          }
        }
        fracRow(d, sum, 205, 110, { size: 16, at: 2 });
        fracRow(d, ['1 =', `${children} ×`, u], 205, 170, { size: 16, at: 2.8 });
      },
      ['divide', 'add', 'multiply', 'quarter'],
    ),
    step(
      'three-rotis',
      cap(
        '3 rotis shared equally by 4 children. Cut each roti into 4. Each child gets 1/4 of every roti: 3 × 1/4 = 3/4.',
        '3 रोटियाँ 4 बच्चों में बराबर बाँटी गईं। प्रत्येक रोटी के 4 भाग कीजिए। प्रत्येक बच्चे को हर रोटी का 1/4 मिलता है: 3 × 1/4 = 3/4।',
      ),
      d => {
        const { rotis, children } = EX.threeRotis;
        for (let i = 0; i < rotis; i++) {
          fractionCircle(d, { cx: 160 + (i - (rotis - 1) / 2) * 100, cy: 70, r: 40, parts: children, shaded: 1, at: 0.2 + i * 0.5 });
        }
        const u = fr(1, children);
        const toks: Tok[] = [];
        for (let i = 0; i < rotis; i++) {
          toks.push(u, i < rotis - 1 ? '+' : '=');
        }
        toks.push(`${rotis} ×`, u, '=', fr(rotis, children));
        fracRow(d, toks, 160, 148, { size: 16, at: 2 });
        workRow(d, [`${rotis} ÷ ${children} =`, fr(rotis, children)], 2.8, 18);
      },
      ['divide', 'share', 'chapati roti'],
      pick(
        cap('How much roti does each child get?', 'प्रत्येक बच्चे को कितनी रोटी मिलती है?'),
        ['3/4', '4/3', '1/4', '1/3'],
        fs(fr(EX.threeRotis.rotis, EX.threeRotis.children)),
        cap('1/4 from each of the 3 rotis makes 3/4.', '3 रोटियों में से प्रत्येक का 1/4 मिलकर 3/4 बनता है।'),
      ),
    ),
  ],
};

const equalShares: Lesson = {
  id: 'ch7-equal-shares',
  section: 'equivalent',
  title: cap('Same share, different numbers', 'समान हिस्सा, अलग संख्याएँ'),
  steps: [
    step(
      'cakes',
      cap(
        'Group 1: 2 cakes for 5 children. Group 2: 4 cakes for 10 children, which is two copies of group 1. Each child gets the same: 2/5 = 4/10.',
        'समूह 1: 2 केक, 5 बच्चे। समूह 2: 4 केक, 10 बच्चे, यानी समूह 1 की दो प्रतियाँ। प्रत्येक बच्चे का हिस्सा समान है: 2/5 = 4/10।',
      ),
      d => {
        const { a, b } = EX.cakes;
        const copies = b.d / a.d;
        const block = (x: number, y: number, at: number) => {
          for (let i = 0; i < a.n; i++) {
            d.rect([x + 20 + i * 36, y], [x + 50 + i * 36, y + 24], { fill: 'glow', fillOpacity: 0.6, stroke: 2, at });
          }
          for (let k = 0; k < a.d; k++) {
            child(d, x + 8 + k * 21, y + 72, 40, { at: at + 0.3 });
          }
        };
        d.text([40, 72], cap('group 1', 'समूह 1'), { size: 15, at: 0 });
        d.text([40, 160], cap('group 2', 'समूह 2'), { size: 15, at: 1 });
        block(80, 24, 0.2);
        for (let c = 0; c < copies; c++) {
          block(80 + c * 112, 112, 1.2 + c * 0.6);
        }
        d.line([186, 108], [186, 188], { role: 'grid', stroke: 2, dash: true, at: 1.8 });
        fracRow(d, [a], 250, 60, { at: 2.6, role: 'primary' });
        workRow(d, [a, '=', b], 3, 18);
      },
      ['equivalent fraction', 'share', 'group'],
    ),
    step(
      'rotis',
      cap(
        '1 roti for 2 children, 2 rotis for 4, 3 rotis for 6: look at one child\'s pieces. Each share is the same: 1/2 = 2/4 = 3/6.',
        '1 रोटी 2 बच्चों में, 2 रोटियाँ 4 में, 3 रोटियाँ 6 में: एक बच्चे के टुकड़े देखिए। हर हिस्सा समान है: 1/2 = 2/4 = 3/6।',
      ),
      d => {
        EX.rotiShares.forEach((f, i) => {
          const y = 44 + i * 58;
          for (let r = 0; r < f.n; r++) {
            fractionCircle(d, { cx: 50 + r * 48, cy: y, r: 22, parts: f.d, shaded: 1, at: 0.2 + i * 0.8 + r * 0.2 });
          }
          d.text([226, y + 6], cap(`${f.n} ÷ ${f.d} =`, `${f.n} ÷ ${f.d} =`), { size: 16, at: 0.8 + i * 0.8 });
          fracRow(d, [f], 272, y, { size: 18, at: 0.9 + i * 0.8, role: 'primary' });
        });
        workRow(d, [EX.rotiShares[0] ?? fr(1, 2), '=', EX.rotiShares[1] ?? fr(2, 4), '=', EX.rotiShares[2] ?? fr(3, 6)], 3, 18);
      },
      ['equivalent fractions', 'share', 'chapati roti'],
      pick(
        cap('4 rotis are shared equally by 8 children. Each share equals?', '4 रोटियाँ 8 बच्चों में बराबर बाँटी गईं। हिस्सा किसके बराबर है?'),
        ['1/2', '1/4', '2', '4/12'],
        fs(lowest(fr(4, 8))),
        cap('4/8 = 1/2: each child gets half a roti.', '4/8 = 1/2: प्रत्येक बच्चे को आधी रोटी मिलती है।'),
      ),
    ),
    step(
      'simplest',
      cap(
        '2 rotis for 3 children, 4 for 6, 6 for 9: the share is the same, 2/3 = 4/6 = 6/9. 2/3 is the simplest form of 4/6 and 6/9.',
        '2 रोटियाँ 3 बच्चों में, 4 रोटियाँ 6 में, 6 रोटियाँ 9 में: हिस्सा समान है, 2/3 = 4/6 = 6/9। 2/3, भिन्न 4/6 और 6/9 का सरलतम रूप है।',
      ),
      d => {
        const x = 76;
        const w = 214;
        EX.twoThirds.forEach((f, i) => {
          const y = 34 + i * 50;
          filled(d, row(y, 32, x, w), f.d, f.n, 0.2 + i * 0.7);
          d.text([44, y + 22], fs(f), { size: 18, at: 0.4 + i * 0.7 });
        });
        const first = EX.twoThirds[0] ?? fr(2, 3);
        dashedDown(d, x + (w * first.n) / first.d, 26, 186, 2.4);
      },
      ['equivalent fractions', 'fraction'],
      pick(
        cap('What is the simplest form of 10/15?', '10/15 का सरलतम रूप क्या है?'),
        ['2/3', '5/3', '1/3', '3/2'],
        fs(lowest(fr(10, 15))),
        cap('Divide 10 and 15 by 5: 10/15 = 2/3.', '10 और 15 को 5 से भाग दीजिए: 10/15 = 2/3।'),
      ),
    ),
  ],
};

const whoGetsMore: Lesson = {
  id: 'ch7-who-gets-more',
  section: 'equivalent',
  title: cap('Who gets more?', 'किसे अधिक मिलता है?'),
  steps: [
    step(
      'five-eighths',
      cap(
        'Group 1: 1 chikki for 2 children, each gets 1/2 = 4/8. Group 2: 5 chikkis for 8 children, each gets 5/8. 5/8 is more than 4/8.',
        'समूह 1: 1 चिक्की 2 बच्चों में, प्रत्येक को 1/2 = 4/8। समूह 2: 5 चिक्की 8 बच्चों में, प्रत्येक को 5/8। 5/8, 4/8 से अधिक है।',
      ),
      d => {
        const { a, b } = EX.chikkiShare;
        const a8 = toDen(a, b.d);
        filled(d, row(40, 36, 116, 174), b.d, a8.n, 0.2);
        fracRow(d, [a, '=', a8], 62, 58, { size: 16, at: 0.6 });
        filled(d, row(116, 36, 116, 174), b.d, b.n, 1.4, 'accent');
        fracRow(d, [b], 62, 134, { size: 16, at: 1.8 });
        dashedDown(d, cut(row(0, 0, 116, 174), b.d, a8.n), 30, 160, 2.6);
      },
      ['compare', 'equivalent fractions', 'greater than'],
      pick(
        cap('In which group does each child get more?', 'किस समूह में प्रत्येक बच्चे को अधिक मिलता है?'),
        [cap('group 1 (1/2)', 'समूह 1 (1/2)'), cap('group 2 (5/8)', 'समूह 2 (5/8)')],
        cmpF(EX.chikkiShare.b, EX.chikkiShare.a) > 0 ? 'group 2 (5/8)' : 'group 1 (1/2)',
        cap('1/2 = 4/8, and 5/8 is more than 4/8.', '1/2 = 4/8, और 5/8, 4/8 से अधिक है।'),
      ),
    ),
    step(
      'fewer-children',
      cap(
        '4 chikkis shared by 7 children or by 8 children? The same chikkis, fewer children: a bigger share. 4/7 > 4/8, and 4/8 = 1/2.',
        '4 चिक्की 7 बच्चों में या 8 बच्चों में? वही चिक्की, कम बच्चे: बड़ा हिस्सा। 4/7 > 4/8, और 4/8 = 1/2।',
      ),
      d => {
        const { a, b } = EX.sevenths;
        filled(d, row(40, 36, 90, 200), a.d, a.n, 0.2, 'accent');
        d.text([52, 64], fs(a), { size: 18, at: 0.4 });
        filled(d, row(116, 36, 90, 200), b.d, b.n, 1.2);
        d.text([52, 140], fs(b), { size: 18, at: 1.4 });
        dashedDown(d, 190, 30, 162, 2.2);
        workRow(d, [a, '>', b, '=', lowest(b)], 2.8, 18);
      },
      ['compare', 'greater than', 'half'],
    ),
    step(
      'more-chikkis',
      cap(
        'The same number of children and more chikkis: each share grows. So 1/5 < 2/5 and 3/7 < 4/7.',
        'बच्चों की संख्या वही और चिक्की अधिक: प्रत्येक हिस्सा बढ़ता है। अतः 1/5 < 2/5 और 3/7 < 4/7।',
      ),
      d => {
        EX.moreUnits.forEach(([p, q2], i) => {
          [p, q2].forEach((f, j) => {
            const y = 26 + (i * 2 + j) * 40;
            filled(d, row(y, 30, 90, 200), f.d, f.n, 0.2 + (i * 2 + j) * 0.6, j ? 'accent' : 'primary');
            d.text([52, y + 21], fs(f), { size: 18, at: 0.4 + (i * 2 + j) * 0.6 });
          });
        });
        d.line([28, 102], [292, 102], { role: 'grid', stroke: 1.5, dash: true, at: 1.4 });
      },
      ['compare', 'less than'],
    ),
    step(
      'same-unit',
      cap(
        '3/4 or 7/10? Use the same fractional unit: 3/4 = 15/20 and 7/10 = 14/20. 15 parts are more than 14 parts, so 3/4 > 7/10.',
        '3/4 या 7/10? समान भिन्नात्मक इकाई लीजिए: 3/4 = 15/20 और 7/10 = 14/20। 15 भाग, 14 भागों से अधिक हैं, अतः 3/4 > 7/10।',
      ),
      d => {
        const { a, b } = EX.juice;
        const [a2, b2] = commonUnit(a, b);
        const x = 120;
        const w = 170;
        fineStrip(d, row(40, 36, x, w), a2.d, a2.n, 0.2, a2.d / a.d);
        fracRow(d, [a, '=', a2], 66, 58, { size: 16, at: 0.6 });
        fineStrip(d, row(118, 36, x, w), b2.d, b2.n, 1.4, b2.d / b.d, 'accent');
        fracRow(d, [b, '=', b2], 66, 136, { size: 16, at: 1.8 });
        workRow(d, [a2, cmpF(a2, b2) > 0 ? '>' : '<', b2, cap('so', 'अतः'), a, cmpF(a, b) > 0 ? '>' : '<', b], 2.6, 16);
      },
      ['compare', 'equivalent fractions', 'common multiple'],
      pick(
        cap('Which is more: 3/4 or 7/10?', 'कौन अधिक है: 3/4 या 7/10?'),
        [fs(EX.juice.a), fs(EX.juice.b)],
        fs(bigger(EX.juice.a, EX.juice.b)),
        cap('3/4 = 15/20 is more than 7/10 = 14/20.', '3/4 = 15/20, 7/10 = 14/20 से अधिक है।'),
      ),
    ),
  ],
};

const lowestTerms: Lesson = {
  id: 'ch7-lowest-terms',
  section: 'equivalent',
  title: cap('Lowest terms', 'न्यूनतम पद'),
  steps: [
    step(
      'sixteen-twentieths',
      cap(
        '16 and 20 have the common factor 4. Group the 20 small parts in 4s: 4 of the 5 groups are shaded. So 16/20 = 4/5, its lowest terms.',
        '16 और 20 का उभयनिष्ठ गुणनखंड 4 है। 20 छोटे भागों के 4-4 के समूह बनाइए: 5 में से 4 समूह छायांकित हैं। अतः 16/20 = 4/5, न्यूनतम पदों में।',
      ),
      d => {
        const f = EX.lowest;
        const g = gcd(f.n, f.d);
        const low = lowest(f);
        const b = row(50, 46);
        fineStrip(d, b, f.d, f.n, 0.2, f.d + 1);
        for (let k = g; k < f.d; k += g) {
          d.line([cut(b, f.d, k), b.y - 6], [cut(b, f.d, k), b.y + b.h + 6], { role: 'accent', stroke: 3.5, at: 1.2 + k * 0.05 });
        }
        for (let i = 0; i < low.d; i++) {
          d.text([cut(b, low.d, i) + b.w / low.d / 2, b.y + b.h + 22], String(i + 1), { size: 15, at: 1.8 + i * 0.2, role: 'accent' });
        }
        fracRow(d, [f, '=', { n: `${f.n} ÷ ${g}`, d: `${f.d} ÷ ${g}` }, '=', low], 160, 162, { size: 20, at: 2.8 });
      },
      ['common factor', 'equivalent fraction', 'divide'],
    ),
    step(
      'in-steps',
      cap(
        '36/60 in steps: divide by 2, by 2 again, then by 3, to get 3/5. Or divide once by 12, the highest common factor. Same answer: 3/5.',
        '36/60 को चरणों में: 2 से, फिर 2 से, फिर 3 से भाग दीजिए: 3/5। या एक बार में 12 (उच्चतम उभयनिष्ठ गुणनखंड) से भाग दीजिए। उत्तर वही: 3/5।',
      ),
      d => {
        const f = EX.steps;
        const chain = reduceSteps(f);
        const xs = [40, 120, 200, 280];
        const y = 70;
        fracRow(d, [f], xs[0] ?? 40, y, { size: 20, at: 0.2 });
        chain.forEach((s, i) => {
          const x0 = (xs[i] ?? 0) + 22;
          const x1 = (xs[i + 1] ?? 0) - 22;
          const at = 0.8 + i * 0.9;
          d.line([x0, y], [x1, y], { role: 'accent', stroke: 2.5, at });
          d.path([[x1 - 6, y - 5], [x1, y], [x1 - 6, y + 5]], { role: 'accent', stroke: 2.5, at: at + 0.2, dur: 0.2 });
          d.text([(x0 + x1) / 2, y - 10], `÷ ${s.by}`, { size: 15, role: 'accent', at });
          fracRow(d, [s.f], xs[i + 1] ?? 0, y, { size: 20, at: at + 0.4 });
        });
        const g = gcd(f.n, f.d);
        const low = lowest(f);
        const y2 = 150;
        fracRow(d, [f], 40, y2, { size: 20, at: 4 });
        d.line([62, y2], [258, y2], { role: 'primary', stroke: 2.5, at: 4.4 });
        d.path([[252, y2 - 5], [258, y2], [252, y2 + 5]], { role: 'primary', stroke: 2.5, at: 4.6, dur: 0.2 });
        d.text([160, y2 - 10], `÷ ${g}`, { size: 16, role: 'primary', at: 4.4 });
        fracRow(d, [low], 280, y2, { size: 20, at: 5 });
      },
      ['highest common factor hcf', 'divide', 'equivalent fraction'],
      pick(
        cap('What is 36/60 in lowest terms?', '36/60 न्यूनतम पदों में क्या है?'),
        ['18/30', '9/15', '3/5', '6/10'],
        fs(lowest(EX.steps)),
        cap('3 and 5 have no common factor except 1.', '3 और 5 का 1 के अतिरिक्त कोई उभयनिष्ठ गुणनखंड नहीं है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.7 Comparing fractions

const comparing: Lesson = {
  id: 'ch7-compare-fractions',
  section: 'comparing',
  title: cap('Comparing fractions', 'भिन्नों की तुलना'),
  steps: [
    step(
      'four-fifths',
      cap(
        'Which is bigger, 4/5 or 7/9? 45 is a common multiple of 5 and 9. 4/5 = 36/45 and 7/9 = 35/45. 36 > 35, so 4/5 > 7/9.',
        'कौन बड़ा है, 4/5 या 7/9? 5 और 9 का उभयनिष्ठ गुणज 45 है। 4/5 = 36/45 और 7/9 = 35/45। 36 > 35, अतः 4/5 > 7/9।',
      ),
      d => {
        const { a, b } = EX.compare1;
        const [a2, b2] = commonUnit(a, b);
        const x = 128;
        const w = 162;
        filled(d, row(40, 34, x, w), a.d, a.n, 0.2);
        fracRow(d, [a, '=', a2], 66, 57, { size: 16, at: 0.6 });
        filled(d, row(116, 34, x, w), b.d, b.n, 1.2, 'accent');
        fracRow(d, [b, '=', b2], 66, 133, { size: 16, at: 1.6 });
        workRow(d, [a2, cmpF(a2, b2) > 0 ? '>' : '<', b2, cap('so', 'अतः'), a, cmpF(a, b) > 0 ? '>' : '<', b], 2.6, 16);
      },
      ['compare', 'common multiple', 'greater than'],
    ),
    step(
      'common-multiple',
      cap(
        '7/9 or 17/21? 63 is a common multiple of 9 and 21. Multiply 7/9 by 7/7 and 17/21 by 3/3: 49/63 < 51/63, so 7/9 < 17/21.',
        '7/9 या 17/21? 9 और 21 का उभयनिष्ठ गुणज 63 है। 7/9 के अंश-हर को 7 से और 17/21 के अंश-हर को 3 से गुणा कीजिए: 49/63 < 51/63, अतः 7/9 < 17/21।',
      ),
      d => {
        const { a, b } = EX.compare2;
        const [a2, b2] = commonUnit(a, b);
        const ka = a2.d / a.d;
        const kb = b2.d / b.d;
        fracRow(d, [a, '=', { n: `${a.n} × ${ka}`, d: `${a.d} × ${ka}` }, '=', a2], 160, 56, { size: 20, at: 0.2 });
        fracRow(d, [b, '=', { n: `${b.n} × ${kb}`, d: `${b.d} × ${kb}` }, '=', b2], 160, 130, { size: 20, at: 1.2 });
        workRow(d, [a2, cmpF(a2, b2) > 0 ? '>' : '<', b2, cap('so', 'अतः'), a, cmpF(a, b) > 0 ? '>' : '<', b], 2.4, 16);
      },
      ['compare', 'lowest common multiple lcm', 'less than'],
      pick(
        cap('Which is bigger: 7/9 or 17/21?', 'कौन बड़ा है: 7/9 या 17/21?'),
        [fs(EX.compare2.a), fs(EX.compare2.b)],
        fs(bigger(EX.compare2.a, EX.compare2.b)),
        cap('In 63rds: 49 parts against 51 parts.', '63वें भागों में: 49 भाग और 51 भाग।'),
      ),
    ),
    step(
      'order',
      cap(
        'Put 7/10, 11/15 and 2/5 in ascending order. In 30ths they are 21/30, 22/30 and 12/30. So 2/5 < 7/10 < 11/15.',
        '7/10, 11/15 और 2/5 को आरोही क्रम में लिखिए। 30वें भागों में ये 21/30, 22/30 और 12/30 हैं। अतः 2/5 < 7/10 < 11/15।',
      ),
      d => {
        const list = EX.ascending;
        const den = list.reduce((m, f) => lcm(m, f.d), 1);
        const nl = numberLine(d, { min: 0, max: 1, step: 1 / den, labelEvery: den, x0: 40, x1: 280, y: 110, at: 0, tickHeight: 6 });
        const sorted = ascending(list);
        sorted.forEach((f, i) => {
          const v = f.n / f.d;
          const above = i !== 1;
          markValue(d, nl, v, { at: 1 + i * 0.6, r: 5, role: i === 1 ? 'accent' : 'primary' });
          const y = above ? (i === 2 ? 50 : 66) : 166;
          d.line([nl.at(v)[0], above ? y + 22 : y - 22], [nl.at(v)[0], 110], { role: 'grid', stroke: 1.5, at: 1 + i * 0.6 });
          fracRow(d, [f], nl.at(v)[0], y, { size: 16, at: 1.1 + i * 0.6 });
        });
        workRow(d, sorted.flatMap((f, i) => (i ? ['<', f] : [f])), 3, 18);
      },
      ['ascending order', 'compare', 'number line'],
      pick(
        cap('Which of 7/10, 11/15, 2/5 is the smallest?', '7/10, 11/15, 2/5 में सबसे छोटी कौन-सी है?'),
        EX.ascending.map(fs),
        fs(ascending(EX.ascending)[0] ?? fr(0, 1)),
        cap('2/5 = 12/30, the fewest thirtieths.', '2/5 = 12/30, सबसे कम तीसवें भाग।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.8 Adding and subtracting fractions

const chikkiEaten: Lesson = (() => {
  const { meena, brother } = EX.meena;
  const total = addF(meena, brother);
  const b = row(70, 50, 40, 240);
  const qd = total.d;
  const mq = toDen(meena, qd).n;
  const bq = toDen(brother, qd).n;
  return {
    id: 'ch7-chikki-eaten',
    section: 'add-subtract',
    title: cap('How much chikki was eaten?', 'कितनी चिक्की खाई गई?'),
    steps: [
      step(
        'meena',
        cap('Meena\'s father made a chikki. Meena ate 1/2 of it.', 'मीना के पिता ने चिक्की बनाई। मीना ने इसका 1/2 भाग खाया।'),
        d => {
          strip(d, b, meena.d, { at: 0.1 });
          shade(d, b, meena.d, 0, meena.n, { at: 0.8 });
          brace(d, b.x, cut(b, meena.d, meena.n), b.y + b.h + 8, cap(`Meena ${fs(meena)}`, `मीना ${fs(meena)}`), { below: true, at: 1.4 });
        },
        ['half', 'fraction'],
      ),
      step(
        'brother',
        cap(
          'Cut the rest into two equal parts. Each is 1/4 of the whole chikki. Her little brother ate one of them: 1/4.',
          'बचे हुए भाग के दो बराबर हिस्से कीजिए। प्रत्येक पूरी चिक्की का 1/4 है। उसके छोटे भाई ने उनमें से एक खाया: 1/4।',
        ),
        d => {
          strip(d, b, meena.d, { at: 0 });
          shade(d, b, meena.d, 0, meena.n, { at: 0 });
          d.line([cut(b, qd, mq + bq), b.y], [cut(b, qd, mq + bq), b.y + b.h], { role: 'ink', stroke: 2, dash: true, at: 0.6 });
          shade(d, b, qd, mq, bq, { at: 1.2, fill: 'accent' });
          brace(d, b.x, cut(b, meena.d, meena.n), b.y + b.h + 8, cap(`Meena ${fs(meena)}`, `मीना ${fs(meena)}`), { below: true, at: 0 });
          brace(d, cut(b, qd, mq), cut(b, qd, mq + bq), b.y - 8, cap(`brother ${fs(brother)}`, `भाई ${fs(brother)}`), { at: 1.6, role: 'accent' });
        },
        ['quarter', 'part'],
      ),
      step(
        'total',
        cap(
          'Together they ate 1/2 + 1/4. Half is two quarters, so it is 1/4 + 1/4 + 1/4 = 3 × 1/4 = 3/4 of the chikki.',
          'दोनों ने मिलकर 1/2 + 1/4 खाया। आधा दो चौथाई है, अतः यह 1/4 + 1/4 + 1/4 = 3 × 1/4 = 3/4 चिक्की है।',
        ),
        d => {
          strip(d, b, qd, { at: 0 });
          shade(d, b, qd, 0, mq, { at: 0 });
          shade(d, b, qd, mq, bq, { at: 0, fill: 'accent' });
          for (let i = 0; i < total.n; i++) {
            cellText(d, b, qd, i, String(i + 1), { size: 20, at: 0.6 + i * 0.4 });
          }
          workRow(d, [meena, '+', brother, '=', fr(1, qd), '+', fr(1, qd), '+', fr(1, qd), '=', total], 2, 16);
        },
        ['add', 'sum', 'quarter'],
        pick(
          cap('How much of the chikki is left?', 'चिक्की का कितना भाग बचा?'),
          ['1/4', '3/4', '1/2', '2/4'],
          fs(subF(ONE, total)),
          cap('3/4 was eaten, so 1 − 3/4 = 1/4 is left.', '3/4 खाई गई, अतः 1 − 3/4 = 1/4 बचा।'),
        ),
      ),
    ],
  };
})();

const addLike: Lesson = {
  id: 'ch7-add-like',
  section: 'add-subtract',
  title: cap('Adding fractions with the same unit', 'समान भिन्नात्मक इकाई वाले भिन्नों का योग'),
  steps: [
    step(
      'fifths',
      cap(
        '2/5 + 1/5: both are counted in fifths. Count all the shaded parts: 2 + 1 = 3 fifths. So 2/5 + 1/5 = 3/5.',
        '2/5 + 1/5: दोनों पाँचवें भागों में हैं। सभी छायांकित भाग गिनिए: 2 + 1 = 3 पाँचवें भाग। अतः 2/5 + 1/5 = 3/5।',
      ),
      d => {
        const { a, b } = EX.addLike1;
        const s = addF(a, b);
        filled(d, row(28, 32, 80, 210), a.d, a.n, 0.2);
        d.text([46, 50], fs(a), { size: 18, at: 0.4 });
        filled(d, row(76, 32, 80, 210), b.d, b.n, 0.9, 'accent');
        d.text([46, 98], fs(b), { size: 18, at: 1.1 });
        const r = row(136, 32, 80, 210);
        shade(d, r, s.d, 0, a.n, { at: 2 });
        shade(d, r, s.d, a.n, b.n, { at: 2.4, fill: 'accent' });
        strip(d, r, s.d, { at: 1.8 });
        d.text([46, 158], fs(s), { size: 18, at: 2.8 });
        d.line([28, 124], [292, 124], { role: 'grid', stroke: 1.5, at: 1.6 });
        workRow(d, [a, '+', b, '=', s], 3, 18);
      },
      ['add', 'like fraction', 'sum'],
    ),
    step(
      'sevenths',
      cap(
        '4/7 + 6/7: count the sevenths, 4 + 6 = 10. So the sum is 10/7. Seven sevenths fill a whole, so 10/7 = 1 3/7.',
        '4/7 + 6/7: सातवें भाग गिनिए, 4 + 6 = 10। अतः योग 10/7 है। सात सातवें भाग एक पूर्ण बनाते हैं, अतः 10/7 = 1 3/7।',
      ),
      d => {
        const { a, b } = EX.addLike2;
        const s = addF(a, b);
        const { whole, rest } = toMixed(s);
        const w = 105;
        filled(d, row(28, 30, 70, w), a.d, a.n, 0.2);
        d.text([42, 49], fs(a), { size: 18, at: 0.4 });
        filled(d, row(74, 30, 70, w), b.d, b.n, 0.9, 'accent');
        d.text([42, 95], fs(b), { size: 18, at: 1.1 });
        d.line([28, 118], [292, 118], { role: 'grid', stroke: 1.5, at: 1.6 });
        const r1 = row(132, 30, 70, w);
        const r2 = row(132, 30, 70 + w + 12, w);
        shade(d, r1, s.d, 0, a.n, { at: 2 });
        shade(d, r1, s.d, a.n, s.d - a.n, { at: 2.4, fill: 'accent' });
        shade(d, r2, s.d, 0, b.n - (s.d - a.n), { at: 3, fill: 'accent' });
        strip(d, r1, s.d, { at: 1.8 });
        strip(d, r2, s.d, { at: 1.8 });
        d.text([42, 153], fs(s), { size: 18, at: 3.4 });
        workRow(d, [a, '+', b, '=', s, '=', { whole, f: rest }], 3.6, 18);
      },
      ['add', 'like fraction', 'mixed fraction'],
      pick(
        cap('What is 4/7 + 6/7?', '4/7 + 6/7 कितना है?'),
        ['10/7', '10/14', '24/7', '2/7'],
        fs(addF(EX.addLike2.a, EX.addLike2.b)),
        cap('Add the numerators and keep the unit 1/7: 4 + 6 = 10 sevenths.', 'अंश जोड़िए, इकाई 1/7 वही रहेगी: 4 + 6 = 10 सातवें भाग।'),
      ),
    ),
    step(
      'number-line',
      cap(
        'On the number line: jump 4/7 from 0, then jump 6/7 more. You land on 10/7, which is 1 and 3/7.',
        'संख्या रेखा पर: 0 से 4/7 की छलांग, फिर 6/7 और। आप 10/7 पर पहुँचते हैं, जो 1 और 3/7 है।',
      ),
      d => {
        const { a, b } = EX.addLike2;
        const s = addF(a, b);
        const nl = numberLine(d, { min: 0, max: 2, step: 1 / a.d, labelEvery: a.d, x0: 40, x1: 280, y: 140, at: 0, tickHeight: 10 });
        jump(d, nl, 0, a.n / a.d, { at: 1, label: fs(a), height: 30 });
        jump(d, nl, a.n / a.d, s.n / s.d, { at: 2.2, label: fs(b), role: 'accent', height: 44 });
        markValue(d, nl, s.n / s.d, { at: 3.2, role: 'ink', r: 6 });
        fracRow(d, [s], nl.at(s.n / s.d)[0], 182, { size: 16, at: 3.4 });
      },
      ['number line', 'add'],
    ),
  ],
};

const addUnlike: Lesson = {
  id: 'ch7-add-unlike',
  section: 'add-subtract',
  title: cap('Adding fractions with different units', 'विभिन्न भिन्नात्मक इकाई वाले भिन्नों का योग'),
  steps: [
    step(
      'twelfths',
      cap(
        '1/4 + 1/3: the units are different. Cut both strips into twelfths (3 × 4 = 12): 1/4 = 3/12 and 1/3 = 4/12. Now add: 7/12.',
        '1/4 + 1/3: इकाइयाँ अलग हैं। दोनों पट्टियों को 12 भागों में बाँटिए (3 × 4 = 12): 1/4 = 3/12 और 1/3 = 4/12। अब जोड़िए: 7/12।',
      ),
      d => {
        const { a, b } = EX.addUnlike1;
        const [a2, b2] = commonUnit(a, b);
        const s = addF(a, b);
        const x = 112;
        const w = 178;
        fineStrip(d, row(28, 30, x, w), a2.d, a2.n, 0.2, a2.d / a.d);
        fracRow(d, [a, '=', a2], 60, 43, { size: 15, at: 0.6 });
        fineStrip(d, row(76, 30, x, w), b2.d, b2.n, 1, b2.d / b.d, 'accent');
        fracRow(d, [b, '=', b2], 60, 91, { size: 15, at: 1.4 });
        const r = row(136, 30, x, w);
        shade(d, r, s.d, 0, a2.n, { at: 2.4, stroke: 1 });
        shade(d, r, s.d, a2.n, b2.n, { at: 2.8, fill: 'accent', stroke: 1 });
        strip(d, r, s.d, { at: 2.2, thin: true });
        fracRow(d, [s], 60, 151, { size: 15, at: 3.4 });
        workRow(d, [a, '+', b, '=', a2, '+', b2, '=', s], 3.6, 16);
      },
      ['add', 'unlike fraction', 'equivalent fractions'],
    ),
    step(
      'brahmagupta',
      cap(
        'Brahmagupta\'s method: make the fractional units the same, then add the numerators. 2/3 = 10/15 and 1/5 = 3/15, so 2/3 + 1/5 = 13/15.',
        'ब्रह्मगुप्त विधि: भिन्नात्मक इकाइयाँ समान कीजिए, फिर अंश जोड़िए। 2/3 = 10/15 और 1/5 = 3/15, अतः 2/3 + 1/5 = 13/15।',
      ),
      d => {
        const { a, b } = EX.addUnlike2;
        const [a2, b2] = commonUnit(a, b);
        const s = addF(a, b);
        const ka = a2.d / a.d;
        const kb = b2.d / b.d;
        fracRow(d, [a, '=', { n: `${a.n} × ${ka}`, d: `${a.d} × ${ka}` }, '=', a2], 160, 48, { size: 20, at: 0.2 });
        fracRow(d, [b, '=', { n: `${b.n} × ${kb}`, d: `${b.d} × ${kb}` }, '=', b2], 160, 122, { size: 20, at: 1.2 });
        workRow(d, [a, '+', b, '=', a2, '+', b2, '=', s], 2.4, 18);
      },
      ['add', 'common multiple', 'unlike fraction'],
    ),
    step(
      'simplify',
      cap(
        '1/6 + 1/3: 6 is a multiple of 3, so 1/3 = 2/6. Then 1/6 + 2/6 = 3/6. Divide top and bottom by 3: the sum is 1/2.',
        '1/6 + 1/3: 6, 3 का गुणज है, अतः 1/3 = 2/6। तब 1/6 + 2/6 = 3/6। अंश और हर को 3 से भाग दीजिए: योग 1/2 है।',
      ),
      d => {
        const { a, b } = EX.addUnlike3;
        const [a2, b2] = commonUnit(a, b);
        const s = addF(a, b);
        const low = lowest(s);
        const x = 100;
        const w = 190;
        filled(d, row(30, 30, x, w), a2.d, a2.n, 0.2);
        d.text([56, 51], fs(a), { size: 18, at: 0.4 });
        filled(d, row(76, 30, x, w), b2.d, b2.n, 0.9, 'accent');
        d.line([cut(row(76, 30, x, w), b.d, 1), 70], [cut(row(76, 30, x, w), b.d, 1), 112], { stroke: 4, at: 1.3 });
        fracRow(d, [b, '=', b2], 56, 91, { size: 15, at: 1.2 });
        const r = row(132, 30, x, w);
        shade(d, r, s.d, 0, a2.n, { at: 2 });
        shade(d, r, s.d, a2.n, b2.n, { at: 2.3, fill: 'accent' });
        strip(d, r, s.d, { at: 1.8 });
        fracRow(d, [s, '=', low], 56, 147, { size: 15, at: 2.8 });
        dashedDown(d, x + w / 2, 124, 172, 3);
        workRow(d, [a, '+', b2, '=', s, '=', low], 3.2, 18);
      },
      ['add', 'equivalent fraction', 'common factor'],
      pick(
        cap('What is 1/6 + 1/3 in lowest terms?', '1/6 + 1/3 न्यूनतम पदों में कितना है?'),
        ['1/2', '2/9', '2/6', '1/3'],
        fs(lowest(addF(EX.addUnlike3.a, EX.addUnlike3.b))),
        cap('1/6 + 2/6 = 3/6, and 3/6 = 1/2.', '1/6 + 2/6 = 3/6, और 3/6 = 1/2।'),
      ),
    ),
  ],
};

const subtracting: Lesson = {
  id: 'ch7-subtract',
  section: 'add-subtract',
  title: cap('Subtracting fractions', 'भिन्नों को घटाना'),
  steps: [
    step(
      'like',
      cap(
        '6/7 − 4/7: show 6/7 on a strip. Take away 4 of the shaded sevenths. 2 shaded parts are left: 6/7 − 4/7 = 2/7.',
        '6/7 − 4/7: पट्टी पर 6/7 दिखाइए। छायांकित सातवें भागों में से 4 हटाइए। 2 छायांकित भाग बचे: 6/7 − 4/7 = 2/7।',
      ),
      d => {
        const { a, b } = EX.subLike;
        const diff = subF(a, b);
        const r = row(70, 50);
        filled(d, r, a.d, a.n, 0.2);
        cross(d, r, a.d, diff.n, b.n, { at: 1.8, every: 0.3 });
        brace(d, cut(r, a.d, diff.n), cut(r, a.d, a.n), r.y - 8, cap(`take away ${fs(b)}`, `${fs(b)} हटाइए`), { at: 2.2 });
        brace(d, r.x, cut(r, a.d, diff.n), r.y + r.h + 8, cap(`left ${fs(diff)}`, `बचा ${fs(diff)}`), { below: true, at: 3.4, role: 'primary' });
        workRow(d, [a, '−', b, '=', diff], 3.8, 18);
      },
      ['subtract', 'like fraction'],
    ),
    step(
      'unlike',
      cap(
        '3/4 − 2/3: change both to twelfths. 3/4 = 9/12 and 2/3 = 8/12. Take 8 twelfths from 9 twelfths: 1/12 is left.',
        '3/4 − 2/3: दोनों को बारहवें भागों में बदलिए। 3/4 = 9/12 और 2/3 = 8/12। 9 बारहवें भागों से 8 हटाइए: 1/12 बचा।',
      ),
      d => {
        const { a, b } = EX.subUnlike;
        const [a2, b2] = commonUnit(a, b);
        const diff = subF(a, b);
        const x = 112;
        const w = 178;
        fineStrip(d, row(30, 30, x, w), a2.d, a2.n, 0.2, a2.d / a.d);
        fracRow(d, [a, '=', a2], 60, 45, { size: 15, at: 0.6 });
        fineStrip(d, row(78, 30, x, w), b2.d, b2.n, 1, b2.d / b.d, 'accent');
        fracRow(d, [b, '=', b2], 60, 93, { size: 15, at: 1.4 });
        const r = row(136, 30, x, w);
        shade(d, r, a2.d, 0, a2.n, { at: 2.2, stroke: 1, every: 0.05 });
        strip(d, r, a2.d, { at: 2, thin: true });
        cross(d, r, a2.d, diff.n, b2.n, { at: 2.8, every: 0.12 });
        fracRow(d, [diff], 60, 151, { size: 15, at: 4.2 });
        workRow(d, [a2, '−', b2, '=', diff], 4.4, 18);
      },
      ['subtract', 'unlike fraction', 'equivalent fractions'],
      pick(
        cap('What is 3/4 − 2/3?', '3/4 − 2/3 कितना है?'),
        ['1/12', '1/1', '1/7', '5/12'],
        fs(subF(EX.subUnlike.a, EX.subUnlike.b)),
        cap('9/12 − 8/12 = 1/12.', '9/12 − 8/12 = 1/12।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 7.9 A pinch of history: unit fractions that add up to 1

const unitPuzzle: Lesson = {
  id: 'ch7-unit-fraction-puzzle',
  section: 'history',
  title: cap('Puzzle: unit fractions that make 1', 'पहेली: भिन्नात्मक इकाइयाँ जिनका योग 1 हो'),
  steps: [
    step(
      'same-units',
      cap(
        'Equal fractional units easily make 1: 1/2 + 1/2 = 1, 1/3 + 1/3 + 1/3 = 1, 1/4 + 1/4 + 1/4 + 1/4 = 1.',
        'समान भिन्नात्मक इकाइयों से 1 बनाना आसान है: 1/2 + 1/2 = 1, 1/3 + 1/3 + 1/3 = 1, 1/4 + 1/4 + 1/4 + 1/4 = 1।',
      ),
      d => {
        [2, 3, 4].forEach((k, i) => {
          const cx = 62 + i * 98;
          pie(
            d,
            [cx, 90],
            42,
            Array.from({ length: k }, (_, j) => ({ f: fr(1, k), fill: j % 2 ? ('accent' as const) : ('primary' as const), label: `1/${k}` })),
            { at: 0.3 + i * 1.2, every: 0.25 },
          );
          const s = sumAll(Array.from({ length: k }, () => fr(1, k)));
          d.text([cx, 164], `${k} × 1/${k} = ${s.n}`, { size: 16, at: 1 + i * 1.2 });
        });
      },
      ['fraction', 'unit', 'circle'],
    ),
    step(
      'two-different',
      cap(
        'Two different unit fractions never make 1. 1/2 is the biggest unit fraction, and 1/2 + 1/3 is already less than 1.',
        'दो विभिन्न भिन्नात्मक इकाइयों का योग 1 नहीं हो सकता। 1/2 सबसे बड़ी भिन्नात्मक इकाई है, और 1/2 + 1/3 भी 1 से कम है।',
      ),
      d => {
        const a = fr(1, 2);
        const b = fr(1, 3);
        const s = sumAll([a, b]);
        const gap = subF(ONE, s);
        pie(d, [86, 96], 58, [{ f: a, fill: 'primary', label: fs(a) }, { f: b, fill: 'accent', label: fs(b) }, { f: gap, label: '?' }], { at: 0.3 });
        fracRow(d, [a, '+', b, '=', s, cmpF(s, ONE) < 0 ? '<' : '>', '1'], 228, 96, { size: 16, at: 1.8 });
      },
      ['add', 'less than', 'unit'],
    ),
    step(
      'three-different',
      cap(
        'Three different unit fractions can make 1, in only one way: 1/2 + 1/3 + 1/6 = 1. Look at how they fill the circle.',
        'तीन विभिन्न भिन्नात्मक इकाइयों से 1 केवल एक तरीके से बनता है: 1/2 + 1/3 + 1/6 = 1। देखिए वे वृत्त को कैसे भरती हैं।',
      ),
      d => {
        const fills = ['primary', 'accent', 'glow'] as const;
        pie(d, [86, 96], 58, EX.threeUnits.map((f, i) => ({ f, fill: fills[i % 3], label: fs(f) })), { at: 0.3, every: 0.6 });
        const s = sumAll(EX.threeUnits);
        fracRow(d, [...EX.threeUnits.flatMap((f, i) => (i ? ['+', f] : [f])), '=', String(s.n)], 228, 96, { size: 16, at: 2.2 });
      },
      ['add', 'fraction', 'circle'],
      pick(
        cap('1/2 + 1/3 + ? = 1. Which unit fraction is missing?', '1/2 + 1/3 + ? = 1। कौन-सी भिन्नात्मक इकाई छूटी है?'),
        ['1/6', '1/4', '1/5', '1/7'],
        fs(subF(subF(ONE, fr(1, 2)), fr(1, 3))),
        cap('1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6.', '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6।'),
      ),
    ),
    step(
      'egyptian',
      cap(
        'Long ago in Egypt, people wrote fractions as sums of different unit fractions. For example 19/24 = 1/2 + 1/6 + 1/8.',
        'प्राचीन मिस्र में भिन्नों को विभिन्न भिन्नात्मक इकाइयों के योग के रूप में लिखते थे। जैसे 19/24 = 1/2 + 1/6 + 1/8।',
      ),
      d => {
        const { total, parts } = EX.egyptian;
        const fills = ['primary', 'accent', 'glow'] as const;
        const rest = subF(ONE, sumAll(parts));
        pie(d, [84, 96], 58, [...parts.map((f, i) => ({ f, fill: fills[i % 3], label: fs(f) })), { f: lowest(rest) }], { at: 0.3, every: 0.6 });
        fracRow(d, [total, '=', ...parts.flatMap((f, i) => (i ? ['+', f] : [f]))], 228, 96, { size: 16, at: 2.4 });
      },
      ['fraction', 'add', 'unit'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'sharing', title: cap('Sharing equally', 'बराबर बाँटना'), ref: '7' },
  { id: 'fractional-units', title: cap('Fractional units and equal shares', 'भिन्नात्मक इकाइयाँ और समान भाग'), ref: '7.1' },
  { id: 'parts-of-whole', title: cap('Fractional units as parts of a whole', 'संपूर्ण के हिस्सों के रूप में भिन्नात्मक इकाइयाँ'), ref: '7.2' },
  { id: 'measuring', title: cap('Measuring using fractional units', 'भिन्नात्मक इकाइयों द्वारा मापना'), ref: '7.3' },
  { id: 'number-line', title: cap('Fractions on the number line', 'संख्या रेखा पर भिन्नों की माप अंकित करना'), ref: '7.4' },
  { id: 'mixed', title: cap('Mixed fractions', 'मिश्रित भिन्न'), ref: '7.5' },
  { id: 'equivalent', title: cap('Equivalent fractions', 'तुल्य भिन्न'), ref: '7.6' },
  { id: 'comparing', title: cap('Comparing fractions', 'भिन्नों की तुलना'), ref: '7.7' },
  { id: 'add-subtract', title: cap('Adding and subtracting fractions', 'भिन्नों को जोड़ना और घटाना'), ref: '7.8' },
  { id: 'history', title: cap('A pinch of history', 'एक चुटकी इतिहास'), ref: '7.9' },
];

/**
 * Class 6 Maths chapter 7: Fractions (Hindi book `fhgp107`). Picture lessons are written here:
 * add sections, then lessons whose `section` is one of their ids (see docs/line-art-lessons.md, section 3.4).
 */
export const CHAPTER_7: Chapter = {
  number: 7,
  subject: 'maths',
  topicId: 'class6.maths.7',
  title: { en: 'Fractions', hi: 'भिन्न' },
  sections: SECTIONS,
  lessons: [
    sharingRoti,
    unitFractions,
    everyday,
    chikkiPieces,
    sixths,
    paperStrip,
    eighths,
    reading,
    numberLineLesson,
    beyondOne,
    moreThanOne,
    mixedNumbers,
    mixedToFraction,
    fractionWall,
    sharingWays,
    equalShares,
    whoGetsMore,
    lowestTerms,
    comparing,
    chikkiEaten,
    addLike,
    addUnlike,
    subtracting,
    unitPuzzle,
  ],
};
