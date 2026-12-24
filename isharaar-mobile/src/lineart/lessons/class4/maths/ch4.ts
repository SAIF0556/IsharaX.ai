/**
 * Picture lessons for Class 4 Maths, chapter 4: Thousands Around Us (हमारे आस-पास हजार). Book: Maths Mela,
 * demm104.pdf / dhmm104.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c4-maths-ch4-`. Test: __tests__/lineart/class4/maths/chapter4.test.ts.
 *
 * Hindi words are the Hindi book's: हजार, सैकड़ा, दहाई, इकाई, लंगर, गुरुद्वारा, स्वयंसेवक, दान, डायन्स ब्लॉक,
 * टोकन, विस्तारित रूप, तीर-पत्रक, संख्या रेखा, बढ़ते क्रम, घटते क्रम, गैंडा, पर्वत शृंखला, चुनौती.
 */
import type { Draw } from '@/lineart/draw';
import { barChart } from '@/lineart/gen/charts';
import { numberLine } from '@/lineart/gen/numberline';
import { askAt, bi, box, hop, mark, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Place-value helpers.

export const PLACES = ['Th', 'H', 'T', 'O'] as const;
export const PLACE_NAME: Record<(typeof PLACES)[number], Bi> = {
  Th: bi('Thousands', 'हजार'),
  H: bi('Hundreds', 'सैकड़ा'),
  T: bi('Tens', 'दहाई'),
  O: bi('Ones', 'इकाई'),
};
const PLACE_SHORT: Record<(typeof PLACES)[number], Bi> = {
  Th: bi('Th', 'ह'),
  H: bi('H', 'सै'),
  T: bi('T', 'द'),
  O: bi('O', 'इ'),
};

/** Digits of n in Th H T O order (n below 10000). */
export const digitsOf = (n: number): [number, number, number, number] => [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
/** The number made from place counts (counts may be 10 or more, as in "11 Tens and 14 Ones"). */
export const fromPlaces = (th: number, h: number, t: number, o: number): number => th * 1000 + h * 100 + t * 10 + o;
export const expanded = (n: number): number[] => digitsOf(n).map((dg, i) => dg * 10 ** (3 - i)).filter(v => v > 0);

/** A Th H T O table at (x, y) top-left with 4 columns of width w; `hot` marks one column. */
function pvTable(d: Draw, x: number, y: number, n: number, at: number, o: { w?: number; hot?: number; heads?: boolean } = {}): void {
  const w = o.w ?? 44;
  const dg = digitsOf(n);
  PLACES.forEach((p, i) => {
    const cx = x + i * w + w / 2;
    if (o.heads !== false) {
      d.rect([x + i * w, y], [x + (i + 1) * w, y + 24], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.6, at });
      d.text([cx, y + 17], PLACE_SHORT[p], { size: 13, at });
    }
    const top = o.heads === false ? y : y + 24;
    d.rect([x + i * w, top], [x + (i + 1) * w, top + 34], { role: o.hot === i ? 'accent' : 'ink', stroke: o.hot === i ? 3 : 1.5, at: at + 0.1 });
    d.text([cx, top + 25], String(dg[i]), { size: 20, role: o.hot === i ? 'accent' : 'ink', at: at + 0.3 + i * 0.15 });
  });
}

/** Dienes-style blocks for a number up to 999: hundreds flats, tens rods and ones cubes, left to right. */
function htoBlocks(d: Draw, n: number, x: number, yBottom: number, at: number, u = 3.6): number {
  const [, h, t, o] = digitsOf(n);
  let cx = x;
  for (let k = 0; k < h; k++) {
    d.rect([cx, yBottom - 10 * u], [cx + 10 * u, yBottom], { role: 'ink', stroke: 1.5, fill: 'primary', fillOpacity: 0.35, at: at + k * 0.1 });
    for (let g = 1; g < 10; g += 3) {
      d.line([cx + g * u, yBottom - 10 * u], [cx + g * u, yBottom], { role: 'ink', stroke: 0.6, at: at + k * 0.1 });
      d.line([cx, yBottom - g * u], [cx + 10 * u, yBottom - g * u], { role: 'ink', stroke: 0.6, at: at + k * 0.1 });
    }
    cx += 10 * u + 4;
  }
  for (let k = 0; k < t; k++) {
    d.rect([cx, yBottom - 10 * u], [cx + u * 1.2, yBottom], { role: 'ink', stroke: 1.2, fill: 'accent', fillOpacity: 0.5, at: at + 0.5 + k * 0.06 });
    cx += u * 1.2 + 2.5;
  }
  if (t > 0) cx += 3;
  for (let k = 0; k < o; k++) {
    const col = Math.floor(k / 5);
    d.rect([cx + col * (u * 1.3 + 2), yBottom - (k % 5) * (u * 1.3 + 2) - u * 1.3], [cx + col * (u * 1.3 + 2) + u * 1.3, yBottom - (k % 5) * (u * 1.3 + 2)], {
      role: 'ink',
      stroke: 1,
      fill: 'tint',
      fillOpacity: 0.8,
      at: at + 0.9 + k * 0.05,
    });
  }
  return cx + (o > 0 ? (Math.floor((o - 1) / 5) + 1) * (u * 1.3 + 2) : 0);
}

/** A round token for 1000, 100, 10 or 1. */
function token(d: Draw, c: Pt, v: 1 | 10 | 100 | 1000, at: number): void {
  const r = v === 1000 ? 19 : v === 100 ? 16 : v === 10 ? 14 : 12;
  d.circle(c, r, { role: 'ink', stroke: 2, fill: v === 1000 ? 'accent' : v === 100 ? 'primary' : 'tint', fillOpacity: v === 1 ? 0.6 : 0.4, at });
  d.text([c[0], c[1] + 4.5], String(v), { size: 12, at });
}

// ---------------------------------------------------------------------------------------------------
// The langar (pp. 39-40).

export const VOLUNTEERS = 55;
export const DONATIONS = [
  { form: bi('7 Tens + 4 Ones', '7 दहाई + 4 इकाई'), value: fromPlaces(0, 0, 7, 4) },
  { form: same('100 − 7'), value: 100 - 7 },
  { form: same('10 + 10 + 10 + 10 + 10'), value: 10 * 5 },
  { form: bi('ten more than 312', '312 से दस अधिक'), value: 312 + 10 },
] as const;

const langar: Lesson = {
  id: 'c4-maths-ch4-langar',
  section: 'revise',
  title: bi('Numbers at the langar', 'लंगर की संख्याएँ'),
  steps: [
    step(
      'langar',
      bi(`Jaspreet and Gulnaz plan a langar at the gurudwara for about 1000 people. ${VOLUNTEERS} people offer to serve.`, `जसप्रीत और गुलनाज गुरुद्वारे में लगभग 1000 लोगों के लिए लंगर रखते हैं। ${VOLUNTEERS} लोग सेवा के लिए आते हैं।`),
      d => {
        for (let k = 0; k < 6; k++) {
          d.circle([40 + k * 48, 110], 16, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 + k * 0.1 });
          d.circle([40 + k * 48, 110], 9, { role: 'ink', stroke: 1.2, at: 0.2 + k * 0.1 });
        }
        d.text([160, 60], bi('about 1000 people', 'लगभग 1000 लोग'), { size: 18, role: 'accent', at: 1 });
        d.text([160, 170], bi(`${VOLUNTEERS} helpers`, `${VOLUNTEERS} स्वयंसेवक`), { size: 16, at: 1.4 });
      },
      ['gurudwara', 'lunch', 'people'],
    ),
    step(
      'donations',
      bi('Donations are written in many ways. 7 Tens and 4 Ones is 74. 100 take away 7 is 93. Five tens is 50.', 'दान अलग-अलग तरह से लिखा गया है। 7 दहाई और 4 इकाई = 74। 100 में से 7 कम = 93। पाँच दहाई = 50।'),
      d => {
        DONATIONS.slice(0, 3).forEach((x, i) => {
          box(d, 14, 26 + i * 56, 200, 40, x.form, { at: 0.2 + i * 0.6, size: 14 });
          d.text([268, 52 + i * 56], `= ${x.value}`, { size: 20, role: 'accent', at: 0.5 + i * 0.6 });
        });
      },
      ['donation', 'tens'],
    ),
    step(
      'ten-more',
      bi(`Ten more than 312: the tens digit goes up by one, so we get ${DONATIONS[3].value}.`, `312 से दस अधिक: दहाई का अंक एक बढ़ता है, इसलिए ${DONATIONS[3].value}।`),
      d => {
        pvTable(d, 30, 40, 312, 0.2, { hot: 2, w: 40 });
        d.text([160, 140], '+10', { size: 18, role: 'accent', at: 1 });
        pvTable(d, 30, 152, DONATIONS[3].value, 1.4, { hot: 2, w: 40, heads: false });
        d.text([250, 175], `= ${DONATIONS[3].value}`, { size: 18, role: 'accent', at: 2 });
      },
      ['tens', 'place value'],
      askAt(
        bi('What is 7 Tens and 4 Ones?', '7 दहाई और 4 इकाई कितना है?'),
        same(74),
        [same(47), same(704)],
        0,
        bi('7 Tens is 70; 70 + 4 = 74.', '7 दहाई = 70; 70 + 4 = 74।'),
      ),
    ),
  ],
};

export const SLOTS = [52, 145, 325, 508] as const;

const lunchTimes: Lesson = {
  id: 'c4-maths-ch4-lunch-times',
  section: 'revise',
  title: bi('Who came when?', 'कौन कब आया?'),
  steps: [
    step(
      'blocks',
      bi('People who ate in four time slots, shown with blocks: a flat is 100, a rod is 10 and a small cube is 1.', 'चार समयावधियों में भोजन करने वाले लोग, ब्लॉकों से: एक पट्टी 100, एक छड़ 10 और छोटा घन 1।'),
      d => {
        SLOTS.forEach((n, i) => {
          const y = 52 + i * 52;
          d.text([30, y - 8], String(n), { size: 15, at: 0.2 + i * 0.6 });
          htoBlocks(d, n, 62, y, 0.3 + i * 0.6, 3.6);
        });
      },
      ['hundreds', 'tens', 'people'],
    ),
    step(
      'most',
      bi(`The most people came in the slot with ${Math.max(...SLOTS)}. The fewest came in the slot with ${Math.min(...SLOTS)}.`, `सबसे अधिक लोग ${Math.max(...SLOTS)} वाली समयावधि में आए। सबसे कम ${Math.min(...SLOTS)} वाली में।`),
      d => {
        barChart(d, { x: 50, y: 30, w: 250, h: 160, values: [...SLOTS], labels: SLOTS.map(String), max: 600, step: 100, highlightMax: true, at: 0.2 });
      },
      ['people', 'compare'],
      askAt(
        bi('Which slot had the fewest people?', 'किस समयावधि में सबसे कम लोग आए?'),
        same(Math.min(...SLOTS)),
        [same(145), same(508)],
        2,
        bi('52 has no hundreds at all.', '52 में एक भी सैकड़ा नहीं है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 3-digit numbers from the digits 3 and 7 (p. 41).

export const THREE_SEVEN = [3, 7].flatMap(a => [3, 7].flatMap(b => [3, 7].map(c => a * 100 + b * 10 + c)));

const makeNumbers: Lesson = {
  id: 'c4-maths-ch4-digits-3-7',
  section: 'revise',
  title: bi('Numbers from 3 and 7', '3 और 7 से संख्याएँ'),
  steps: [
    step(
      'all',
      bi(`Using only 3 and 7 we can make ${THREE_SEVEN.length} three-digit numbers.`, `केवल 3 और 7 से ${THREE_SEVEN.length} तीन-अंकीय संख्याएँ बनती हैं।`),
      d => {
        THREE_SEVEN.forEach((n, i) => box(d, 20 + (i % 4) * 72, 50 + Math.floor(i / 4) * 70, 60, 40, String(n), { at: 0.2 + i * 0.25, size: 18 }));
      },
      ['digit', 'number'],
    ),
    step(
      'smallest',
      bi(`The smallest is ${Math.min(...THREE_SEVEN)} and the largest is ${Math.max(...THREE_SEVEN)}.`, `सबसे छोटी ${Math.min(...THREE_SEVEN)} और सबसे बड़ी ${Math.max(...THREE_SEVEN)} है।`),
      d => {
        THREE_SEVEN.forEach((n, i) => {
          const x = 20 + (i % 4) * 72;
          const y = 50 + Math.floor(i / 4) * 70;
          box(d, x, y, 60, 40, String(n), { at: 0.1, size: 18, hot: n === Math.min(...THREE_SEVEN) });
          if (n === Math.min(...THREE_SEVEN)) d.circle([x + 30, y + 20], 34, { role: 'accent', stroke: 3, at: 0.8 });
          if (n === Math.max(...THREE_SEVEN)) mark(d, [x + 30, y + 20], false, { at: 1.4, size: 22 });
        });
      },
      ['smallest', 'compare'],
      askAt(
        bi('Which is the largest number made from 3 and 7?', '3 और 7 से बनी सबसे बड़ी संख्या कौन-सी है?'),
        same(777),
        [same(773), same(737)],
        1,
        bi('Put the bigger digit, 7, in every place.', 'हर स्थान पर बड़ा अंक 7 रखो।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// One thousand (pp. 46-47).

const thousand: Lesson = {
  id: 'c4-maths-ch4-thousand',
  section: 'thousand',
  title: bi('Ten hundreds make a thousand', 'दस सैकड़े से एक हजार'),
  steps: [
    step(
      'tens',
      bi('10 Ones make 1 Ten. 10 Tens make 1 Hundred.', '10 इकाई से 1 दहाई। 10 दहाई से 1 सैकड़ा।'),
      d => {
        for (let k = 0; k < 10; k++) d.rect([20 + k * 9, 80], [27 + k * 9, 87], { role: 'ink', stroke: 1, fill: 'tint', fillOpacity: 0.8, at: 0.1 + k * 0.05 });
        d.text([150, 88], '=', { size: 20, at: 0.7 });
        d.rect([180, 44], [187, 114], { role: 'ink', stroke: 1.2, fill: 'accent', fillOpacity: 0.5, at: 0.8 });
        d.text([240, 88], '10', { size: 18, role: 'accent', at: 0.9 });
        for (let k = 0; k < 10; k++) d.rect([20 + k * 10, 140], [27 + k * 10, 210], { role: 'ink', stroke: 1, fill: 'accent', fillOpacity: 0.5, at: 1.2 + k * 0.05 });
        d.text([150, 182], '=', { size: 20, at: 1.8 });
        htoBlocks(d, 100, 170, 210, 1.9, 7);
        d.text([280, 182], '100', { size: 18, role: 'accent', at: 2.2 });
      },
      ['tens', 'hundreds'],
    ),
    step(
      'thousand',
      bi('10 Hundreds stacked up make 1 Thousand: a big cube. 1000 is written with a 1 and three zeros.', '10 सैकड़े एक के ऊपर एक रखने से 1 हजार बनता है: एक बड़ा घन। 1000 में 1 और तीन शून्य हैं।'),
      d => {
        for (let k = 0; k < 10; k++) {
          const y = 200 - k * 8;
          d.poly(
            [
              [30, y],
              [100, y],
              [130, y - 22],
              [60, y - 22],
            ],
            { role: 'ink', stroke: 1.2, fill: 'primary', fillOpacity: 0.35, at: 0.2 + k * 0.15 },
          );
        }
        d.text([170, 130], '=', { size: 22, at: 1.8 });
        d.text([250, 130], '1000', { size: 26, role: 'accent', at: 2 });
        d.text([250, 170], bi('1 Thousand', '1 हजार'), { size: 15, at: 2.2 });
      },
      ['thousands', 'zero'],
      askAt(
        bi('How many Hundreds make 1 Thousand?', 'कितने सैकड़े से 1 हजार बनता है?'),
        same(10),
        [same(100), same(1000)],
        0,
        bi('100 + 100 + … ten times = 1000.', '100 + 100 + … दस बार = 1000।'),
      ),
    ),
  ],
};

export const BREAKS = [900, 800, 850, 760] as const;
export const toThousand = (n: number): number => 1000 - n;

const breakUp: Lesson = {
  id: 'c4-maths-ch4-break-1000',
  section: 'thousand',
  title: bi('How much more to 1000?', '1000 तक कितना और?'),
  steps: [
    step(
      'hops',
      bi(`From 900, a hop of ${toThousand(900)} reaches 1000. From 800, a hop of ${toThousand(800)}.`, `900 से ${toThousand(900)} की छलाँग 1000 तक पहुँचती है। 800 से ${toThousand(800)} की।`),
      d => {
        const top = numberLine(d, { min: 0, max: 1000, step: 100, labelEvery: 2, y: 80, size: 12, at: 0.1 });
        hop(d, top.at(900), top.at(1000), { at: 0.8, label: same(toThousand(900)), height: 26 });
        const low = numberLine(d, { min: 0, max: 1000, step: 100, labelEvery: 2, y: 190, size: 12, at: 1.2 });
        hop(d, low.at(800), low.at(1000), { at: 1.6, label: same(toThousand(800)), height: 34, role: 'accent' });
      },
      ['number line', 'thousands'],
    ),
    step(
      'odd-hops',
      bi(`From 850 it is ${toThousand(850)} more. From 760 it is ${toThousand(760)} more: 40 to reach 800, then 200.`, `850 से ${toThousand(850)} और। 760 से ${toThousand(760)} और: 800 तक 40, फिर 200।`),
      d => {
        const top = numberLine(d, { min: 700, max: 1000, step: 50, labelEvery: 2, y: 80, size: 12, at: 0.1 });
        hop(d, top.at(850), top.at(1000), { at: 0.6, label: same(toThousand(850)), height: 30 });
        const low = numberLine(d, { min: 700, max: 1000, step: 50, labelEvery: 2, y: 190, size: 12, at: 1.2 });
        hop(d, low.at(760), low.at(800), { at: 1.6, label: same(40), height: 18, role: 'accent' });
        hop(d, low.at(800), low.at(1000), { at: 2.2, label: same(200), height: 36, role: 'accent' });
      },
      ['number line', 'thousands'],
      askAt(
        bi('850 + ___ = 1000. What is missing?', '850 + ___ = 1000। क्या छूटा है?'),
        same(toThousand(850)),
        [same(250), same(50)],
        1,
        bi('850 + 50 = 900, and 100 more makes 1000.', '850 + 50 = 900, और 100 से 1000।'),
      ),
    ),
  ],
};

export const REGROUP = [
  { th: 0, h: 0, t: 1, o: 27 },
  { th: 0, h: 0, t: 11, o: 14 },
  { th: 0, h: 1, t: 12, o: 14 },
  { th: 0, h: 2, t: 13, o: 7 },
] as const;

const regroup: Lesson = {
  id: 'c4-maths-ch4-regroup',
  section: 'thousand',
  title: bi('Make groups of ten', 'दस-दस के समूह बनाओ'),
  steps: [
    step(
      'ones',
      bi('1 Ten and 27 Ones: circle 20 Ones as 2 more Tens. Now it is 3 Tens and 7 Ones = 37.', '1 दहाई और 27 इकाई: 20 इकाई को 2 और दहाई बनाओ। अब 3 दहाई और 7 इकाई = 37।'),
      d => {
        d.rect([20, 50], [26, 120], { role: 'ink', stroke: 1.2, fill: 'accent', fillOpacity: 0.5, at: 0.1 });
        for (let k = 0; k < 27; k++) {
          const g = Math.floor(k / 10);
          const x = 44 + (k % 10) * 11;
          const y = 56 + g * 26;
          d.rect([x, y], [x + 8, y + 8], { role: 'ink', stroke: 1, fill: 'tint', fillOpacity: 0.8, at: 0.2 + k * 0.03 });
        }
        [0, 1].forEach(g => d.rect([40, 52 + g * 26], [156, 68 + g * 26], { role: 'accent', stroke: 2.5, at: 1.4 + g * 0.3 }));
        d.text([240, 100], `= ${fromPlaces(0, 0, 1, 27)}`, { size: 22, role: 'accent', at: 2.2 });
        d.text([160, 180], bi('3 Tens + 7 Ones', '3 दहाई + 7 इकाई'), { size: 16, at: 2.4 });
      },
      ['tens', 'place value'],
    ),
    step(
      'tens',
      bi(`11 Tens and 14 Ones: 10 Tens make a Hundred and 10 Ones make a Ten. So 1 Hundred, 2 Tens, 4 Ones = ${fromPlaces(0, 0, 11, 14)}.`, `11 दहाई और 14 इकाई: 10 दहाई से एक सैकड़ा और 10 इकाई से एक दहाई। यानी 1 सैकड़ा, 2 दहाई, 4 इकाई = ${fromPlaces(0, 0, 11, 14)}।`),
      d => {
        pvTable(d, 70, 30, fromPlaces(0, 0, 11, 14), 0.2, { w: 46, hot: 1 });
        d.text([160, 130], bi('11 Tens = 1 Hundred + 1 Ten', '11 दहाई = 1 सैकड़ा + 1 दहाई'), { size: 14, at: 1 });
        d.text([160, 156], bi('14 Ones = 1 Ten + 4 Ones', '14 इकाई = 1 दहाई + 4 इकाई'), { size: 14, at: 1.4 });
        d.text([160, 200], `100 + 20 + 4 = ${fromPlaces(0, 0, 11, 14)}`, { size: 18, role: 'accent', at: 2 });
      },
      ['hundreds', 'tens'],
      askAt(
        bi('What number is 2 Hundreds, 13 Tens and 7 Ones?', '2 सैकड़ा, 13 दहाई और 7 इकाई कौन-सी संख्या है?'),
        same(fromPlaces(0, 2, 13, 7)),
        [same(237), same(2137)],
        2,
        bi('13 Tens = 130, so 200 + 130 + 7 = 337.', '13 दहाई = 130, यानी 200 + 130 + 7 = 337।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Beyond 1000 (pp. 51-56).

const beyond: Lesson = {
  id: 'c4-maths-ch4-beyond',
  section: 'beyond',
  title: bi('Numbers after 1000', '1000 के बाद की संख्याएँ'),
  steps: [
    step(
      'tokens',
      bi('Tokens take the place of blocks. One 1000 token and one 1 token make 1001: one thousand one.', 'ब्लॉकों की जगह टोकन। 1000 का एक टोकन और 1 का एक टोकन: 1001, एक हजार एक।'),
      d => {
        ([1000, 100, 10, 1] as const).forEach((v, i) => token(d, [50 + i * 70, 50], v, 0.2 + i * 0.2));
        token(d, [70, 140], 1000, 1.2);
        token(d, [120, 140], 1, 1.4);
        pvTable(d, 150, 110, 1001, 1.6, { w: 40 });
      },
      ['thousands', 'place value'],
    ),
    step(
      'cards',
      bi('Arrow cards 3000, 400, 50 and 2 lie on top of each other to make 3452. So 3452 = 3000 + 400 + 50 + 2.', 'तीर-पत्रक 3000, 400, 50 और 2 एक के ऊपर एक रखने से 3452 बनता है। यानी 3452 = 3000 + 400 + 50 + 2।'),
      d => {
        expanded(3452).forEach((v, i) => {
          const s = String(v);
          const w = s.length * 15 + 10;
          box(d, 20 + ([0, 80, 150, 210][i] ?? 0), 40, w, 36, s, { at: 0.2 + i * 0.3, size: 20 });
        });
        const digits = String(3452).split('');
        box(d, 100, 120, 4 * 15 + 30, 44, '', { at: 1.6 });
        digits.forEach((g, i) => d.text([118 + i * 16, 150], g, { size: 22, role: 'accent', at: 1.8 + i * 0.2 }));
        d.text([160, 205], '3000 + 400 + 50 + 2', { size: 16, at: 2.6 });
      },
      ['thousands', 'place value'],
    ),
    step(
      'zero',
      bi('Ram’s answer was 724, but the number has 7 Thousands, no Hundreds, 2 Tens and 4 Ones. A 0 must sit in the Hundreds place: 7024.', 'राम का उत्तर 724 है, जबकि संख्या में 7 हजार, कोई सैकड़ा नहीं, 2 दहाई और 4 इकाई हैं। सैकड़े की जगह 0 लिखना ज़रूरी है: 7024।'),
      d => {
        d.text([80, 50], '724', { size: 26, at: 0.2 });
        mark(d, [140, 42], false, { at: 0.6, size: 12 });
        pvTable(d, 70, 80, fromPlaces(7, 0, 2, 4), 1, { w: 46, hot: 1 });
        mark(d, [270, 150], true, { at: 2, size: 12 });
        d.text([160, 205], '7000 + 0 + 20 + 4 = 7024', { size: 16, role: 'accent', at: 2.2 });
      },
      ['zero', 'place value'],
      askAt(
        bi('Richa means 5 Thousand 6 Hundreds 0 Tens 3 Ones. Which is right?', 'ऋचा 5 हजार 6 सैकड़ा 0 दहाई 3 इकाई लिखना चाहती है। सही कौन-सा है?'),
        same(fromPlaces(5, 6, 0, 3)),
        [same(563), same(5630)],
        1,
        bi('The 0 keeps the Tens place: 5603.', '0 दहाई का स्थान रखता है: 5603।'),
      ),
    ),
  ],
};

export const SLIDER = [
  { from: 1895, by: 1 },
  { from: 2785, by: 10 },
  { from: 3369, by: -2 },
  { from: 5648, by: -10 },
  { from: 6487, by: 20 },
] as const;

const slider: Lesson = {
  id: 'c4-maths-ch4-slider',
  section: 'beyond',
  title: bi('The place value slider', 'स्थानीय मान स्लाइडर'),
  steps: [
    step(
      'plus10',
      bi(`2785 and 10 more: only the Tens digit changes, 8 becomes 9. The answer is ${2785 + 10}.`, `2785 में 10 अधिक: केवल दहाई का अंक बदलता है, 8 से 9। उत्तर ${2785 + 10}।`),
      d => {
        pvTable(d, 70, 30, 2785, 0.2, { w: 46, hot: 2 });
        d.text([160, 120], '+10', { size: 18, role: 'accent', at: 1 });
        pvTable(d, 70, 130, 2785 + 10, 1.4, { w: 46, hot: 2, heads: false });
      },
      ['tens', 'increase'],
    ),
    step(
      'carry',
      bi(`6487 and 20 more: 8 Tens and 2 Tens make 10 Tens, which is 1 more Hundred. The answer is ${6487 + 20}.`, `6487 में 20 अधिक: 8 दहाई और 2 दहाई = 10 दहाई, यानी 1 और सैकड़ा। उत्तर ${6487 + 20}।`),
      d => {
        pvTable(d, 70, 30, 6487, 0.2, { w: 46, hot: 2 });
        d.text([160, 120], '+20', { size: 18, role: 'accent', at: 1 });
        pvTable(d, 70, 130, 6487 + 20, 1.4, { w: 46, hot: 1, heads: false });
      },
      ['hundreds', 'increase'],
      askAt(
        bi('What is 3369 take away 2?', '3369 में से 2 कम कितना?'),
        same(3369 - 2),
        [same(3349), same(3371)],
        0,
        bi('Only the Ones change: 9 − 2 = 7.', 'केवल इकाई बदलती है: 9 − 2 = 7।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Thousands around us (pp. 44-45).

export const RHINOS = { before: 200, now: 4000 } as const;
export const FACTS_1000 = { pillars: 1000, districts: 788, coastKm: 7500, historyYears: 5000 } as const;

const around: Lesson = {
  id: 'c4-maths-ch4-thousands-around',
  section: 'beyond',
  title: bi('Thousands around us', 'हमारे आस-पास हजारों'),
  steps: [
    step(
      'rhino',
      bi(`In the early 1900s only about ${RHINOS.before} Indian rhinoceroses were left. With care there are now about ${RHINOS.now}.`, `1900 के आरंभ में लगभग ${RHINOS.before} भारतीय गैंडे बचे थे। देखभाल से अब लगभग ${RHINOS.now} हैं।`),
      d => {
        barChart(d, { x: 70, y: 30, w: 220, h: 160, values: [RHINOS.before, RHINOS.now], labels: [bi('1900s', '1900 के आसपास'), bi('now', 'अब')], max: 4000, step: 1000, valueLabels: true, at: 0.2 });
      },
      ['rhinoceros', 'thousands'],
    ),
    step(
      'facts',
      bi(`A temple with ${FACTS_1000.pillars} pillars, ${FACTS_1000.districts} districts in India, and more than ${FACTS_1000.coastKm} km of coastline.`, `${FACTS_1000.pillars} स्तंभों वाला मंदिर, भारत में ${FACTS_1000.districts} जिले, और ${FACTS_1000.coastKm} किमी से अधिक लंबा समुद्रतट।`),
      d => {
        for (let k = 0; k < 7; k++) d.rect([22 + k * 18, 70], [32 + k * 18, 140], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at: 0.1 + k * 0.05 });
        d.line([16, 70], [150, 70], { role: 'ink', stroke: 3, at: 0.5 });
        d.text([84, 170], bi(`${FACTS_1000.pillars} pillars`, `${FACTS_1000.pillars} स्तंभ`), { size: 15, at: 0.7 });
        d.text([240, 80], bi(`${FACTS_1000.districts} districts`, `${FACTS_1000.districts} जिले`), { size: 15, at: 1.1 });
        d.text([240, 130], bi(`${FACTS_1000.coastKm} km coast`, `${FACTS_1000.coastKm} किमी समुद्रतट`), { size: 15, at: 1.4 });
      },
      ['temple', 'pillar', 'district'],
      askAt(
        bi('Which number is more than 1000?', 'कौन-सी संख्या 1000 से अधिक है?'),
        same(FACTS_1000.coastKm),
        [same(FACTS_1000.districts), same(RHINOS.before)],
        2,
        bi('7500 has 7 Thousands.', '7500 में 7 हजार हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing and ordering (pp. 57-61).

export const RUNS = [
  { name: bi('Hockley', 'हॉकले'), runs: 4064 },
  { name: bi('Bates', 'बेट्स'), runs: 5114 },
  { name: bi('Rolton', 'रोल्टन'), runs: 4814 },
  { name: bi('Mithali', 'मिताली'), runs: 7805 },
  { name: bi('Charlotte', 'शार्लोट'), runs: 6002 },
] as const;
export const PEAKS = [
  { name: bi('Kangchenjunga', 'कंचनजंगा'), m: 8586 },
  { name: bi('Mullayanagiri', 'मुल्लायनगिरी'), m: 1930 },
  { name: bi('Chaukhamba I', 'चौखंबा I'), m: 7138 },
  { name: bi('Bailadila', 'बैलाडिला'), m: 1276 },
  { name: bi('Nanda Devi', 'नंदा देवी'), m: 7816 },
  { name: bi('K2', 'K2'), m: 8611 },
  { name: bi('Kalsubai', 'कलसूबाई'), m: 1646 },
] as const;
export const BETWEEN_7000_8000 = 8000 - 7000 - 1;

const compare: Lesson = {
  id: 'c4-maths-ch4-compare',
  section: 'compare',
  title: bi('Which is bigger?', 'कौन-सी बड़ी है?'),
  steps: [
    step(
      'places',
      bi('3102 or 3012? Both have 3 Thousands. Then look at Hundreds: 1 is more than 0. So 3102 > 3012.', '3102 या 3012? दोनों में 3 हजार हैं। फिर सैकड़े देखो: 1, 0 से अधिक है। इसलिए 3102 > 3012।'),
      d => {
        pvTable(d, 70, 20, 3102, 0.2, { w: 46, hot: 1 });
        pvTable(d, 70, 86, 3012, 0.6, { w: 46, hot: 1, heads: false });
        d.text([160, 170], '3102 > 3012', { size: 22, role: 'accent', at: 1.6 });
      },
      ['compare', 'greater than'],
    ),
    step(
      'digits',
      bi('A 4-digit number is always bigger than a 3-digit one: 982 < 1024. February’s 1213 plates < March’s 2121.', '4-अंकीय संख्या हमेशा 3-अंकीय से बड़ी होती है: 982 < 1024। फरवरी की 1213 प्लेटें < मार्च की 2121।'),
      d => {
        d.text([160, 70], '982 < 1024', { size: 24, at: 0.3 });
        d.text([160, 150], '1213 < 2121', { size: 24, at: 1 });
        d.text([160, 180], bi('plates: Feb < Mar', 'प्लेटें: फरवरी < मार्च'), { size: 14, at: 1.3 });
      },
      ['less than', 'plate'],
    ),
    step(
      'between',
      bi(`Between 700 and 800 there are 99 numbers. Between 7000 and 8000 there are ${BETWEEN_7000_8000}: 7001 up to 7999.`, `700 और 800 के बीच 99 संख्याएँ हैं। 7000 और 8000 के बीच ${BETWEEN_7000_8000}: 7001 से 7999 तक।`),
      d => {
        const nl = numberLine(d, { min: 7000, max: 8000, step: 250, labelEvery: 4, y: 120, size: 13, at: 0.1 });
        d.line(nl.at(7001), nl.at(7999), { role: 'accent', stroke: 6, at: 0.8 });
        d.text([160, 80], bi(`${BETWEEN_7000_8000} numbers`, `${BETWEEN_7000_8000} संख्याएँ`), { size: 18, role: 'accent', at: 1.2 });
      },
      ['number line', 'thousands'],
      askAt(
        bi('Which sign fits: 7087 ___ 7088?', 'कौन-सा चिह्न: 7087 ___ 7088?'),
        same('<'),
        [same('>'), same('=')],
        0,
        bi('Only the Ones differ, and 7 is less than 8.', 'केवल इकाई अलग है, और 7, 8 से कम है।'),
      ),
    ),
  ],
};

const ordering: Lesson = {
  id: 'c4-maths-ch4-order',
  section: 'compare',
  title: bi('Put them in order', 'क्रम में लगाओ'),
  steps: [
    step(
      'runs',
      bi('Runs of five women cricketers, lowest to highest: Hockley, Rolton, Bates, Charlotte, Mithali.', 'पाँच महिला क्रिकेटरों के रन, सबसे कम से सबसे अधिक: हॉकले, रोल्टन, बेट्स, शार्लोट, मिताली।'),
      d => {
        const sorted = [...RUNS].sort((a, b) => a.runs - b.runs);
        barChart(d, { x: 46, y: 30, w: 264, h: 150, values: sorted.map(r => r.runs), labels: sorted.map(r => r.name), max: 8000, step: 2000, valueLabels: true, at: 0.2 });
      },
      ['cricket', 'ascending order'],
    ),
    step(
      'peaks',
      bi('Mountains from highest to lowest. K2 (8611 m) is just higher than Kangchenjunga (8586 m).', 'पर्वत सबसे ऊँचे से सबसे नीचे तक। K2 (8611 मी) कंचनजंगा (8586 मी) से थोड़ा ऊँचा है।'),
      d => {
        const sorted = [...PEAKS].sort((a, b) => b.m - a.m);
        sorted.forEach((p, i) => {
          const y = 34 + i * 27;
          d.text([118, y + 5], p.name, { size: 13, anchor: 'end', at: 0.2 + i * 0.25 });
          d.rect([124, y - 8], [124 + (p.m / 9000) * 150, y + 8], { role: 'ink', stroke: 1.5, fill: i === 0 ? 'accent' : 'primary', fillOpacity: 0.5, at: 0.3 + i * 0.25 });
          d.text([128 + (p.m / 9000) * 150, y + 5], String(p.m), { size: 12, anchor: 'start', at: 0.4 + i * 0.25 });
        });
      },
      ['mountain', 'descending order'],
      askAt(
        bi('Which is the lowest of these mountain ranges?', 'इनमें सबसे नीची पर्वत शृंखला कौन-सी है?'),
        bi('Bailadila (1276 m)', 'बैलाडिला (1276 मी)'),
        [bi('Kalsubai (1646 m)', 'कलसूबाई (1646 मी)'), bi('Mullayanagiri (1930 m)', 'मुल्लायनगिरी (1930 मी)')],
        2,
        bi('1276 has the smallest Hundreds digit of the three.', 'तीनों में 1276 का सैकड़े का अंक सबसे छोटा है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'revise', title: bi('Numbers up to 999', '999 तक की संख्याएँ'), ref: '4' },
  { id: 'thousand', title: bi('One thousand', 'एक हजार'), ref: '4' },
  { id: 'beyond', title: bi('Numbers beyond 1000', '1000 से आगे की संख्याएँ'), ref: '4' },
  { id: 'compare', title: bi('Comparing numbers', 'संख्याओं की तुलना'), ref: '4' },
];

export const CHAPTER_4: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 4,
  topicId: 'class4.maths.4',
  title: chapterTitle(4, 'maths', 4),
  sections,
  lessons: [langar, lunchTimes, makeNumbers, thousand, breakUp, regroup, beyond, slider, around, compare, ordering],
};
