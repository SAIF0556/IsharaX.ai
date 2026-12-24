/**
 * Picture lessons for Class 5 Maths, chapter 1: We the Travellers — I (हम हैं यात्री – 1). Book: Maths Mela,
 * eemm101.pdf / ehmm101.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c5-maths-ch1-`. Test: __tests__/lineart/class5/maths/chapter1.test.ts.
 *
 * Hindi words are the Hindi book's: स्थानीय मान सारणी, दस हजार (द.ह.), हजार, सैकड़ा, दहाई, इकाई, अल्पविराम, संकेत (tokens),
 * संख्या का नाम, प्रतिरूप, आरोही / अवरोही क्रम, विस्तारित रूप, निकटतम दहाई / सैकड़ा / हजार, छलाँग, नाविक, कंकड़ों का ढेर,
 * अंतर, अस्तबल, अश्वपाल. Every number below is computed from the same constants the pictures use.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, person, thing, type Glyph } from '@/lineart/gen/figures';
import { markValue, numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import {
  PLACES,
  arrow,
  askAt,
  askNum,
  bi,
  blob,
  box,
  bracket,
  digits5,
  ellipse,
  expanded,
  g,
  gs,
  hop,
  nameEn,
  nameHi,
  nearest,
  placeChart,
  same,
  token,
  tokenW,
} from '@/lineart/gen/class5/maths/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = bi;

/** A number name split before the hundreds, so a long name fits on two lines. */
export function nameLines(n: number): { en: [string, string]; hi: [string, string] } {
  const en = nameEn(n);
  const hi = nameHi(n);
  const ie = en.indexOf('thousand');
  const ih = hi.indexOf('हजार');
  const cut = (s: string, i: number, w: number): [string, string] => (i < 0 ? [s, ''] : [s.slice(0, i + w).trim(), s.slice(i + w).trim()]);
  return { en: cut(en, ie, 8), hi: cut(hi, ih, 4) };
}

/** Writes a number's name on one or two lines centred at x, from y down. */
function writeName(d: Draw, n: number, x: number, y: number, at: number, size = 14): void {
  const l = nameLines(n);
  if (!l.en[1] || !l.hi[1]) {
    d.text([x, y], T(nameEn(n), nameHi(n)), { size, role: 'primary', at });
    return;
  }
  d.text([x, y], T(l.en[0], l.hi[0]), { size, role: 'primary', at });
  d.text([x, y + size + 6], T(l.en[1], l.hi[1]), { size, role: 'primary', at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Ten thousand and the place-value chart (p. 1-2).

export const THOUSANDS = Array.from({ length: 10 }, (_, i) => (i + 1) * 1000);

const tenThousand: Lesson = {
  id: 'c5-maths-ch1-ten-thousand',
  section: 'large',
  title: T('Ten thousand', 'दस हजार'),
  steps: [
    step(
      'thousands',
      T('Keep adding 1,000: 1,000, 2,000 … 9,000. Add one more thousand to 9,000 and you get 10,000, ten thousand.', '1,000 जोड़ते जाओ: 1,000, 2,000 … 9,000। 9,000 में एक हजार और जोड़ो तो 10,000 मिलता है, यानी दस हजार।'),
      d => {
        THOUSANDS.forEach((v, i) => {
          const x = 22 + (i % 5) * 56;
          const y = i < 5 ? 50 : 130;
          box(d, x, y, 50, 36, g(v), { at: 0.3 + i * 0.5, size: v === 10000 ? 15 : 14, hot: v === 10000 });
          if (i % 5 !== 4) d.text([x + 53, y - 6], '+1,000', { size: 12, role: 'primary', at: 0.5 + i * 0.5 });
        });
        d.text([160, 196], T('ten thousand', 'दस हजार'), { size: 16, role: 'accent', at: 5.2 });
      },
      ['thousands', 'ten thousands'],
    ),
    step(
      'chart',
      T('Look at the chart. Each place is 10 times the place on its right. The new place on the left is TTh, ten thousands.', 'सारणी देखो। हर स्थान अपने दाएँ वाले स्थान का 10 गुना है। बाईं ओर नया स्थान द.ह. है, यानी दस हजार।'),
      d => {
        const rows = [1, 10, 100, 1000, 10000];
        placeChart(d, 40, 22, rows, { at: 0.2, rh: 28, every: 0.6, hot: 0 });
        rows.slice(1).forEach((v, i) => {
          const y = 22 + 28 * (i + 2) + 14;
          d.text([252, y + 5], '×10', { size: 14, role: 'primary', at: 1.2 + i * 0.6 });
          d.text([286, y + 5], g(v), { size: 13, at: 1.3 + i * 0.6 });
        });
      },
      ['place value', 'ten thousands'],
      askNum(T('How many thousands make 10,000?', '10,000 में कितने हजार होते हैं?'), 10, [100, 1000], 1, T('10 thousands make 10,000.', '10 हजार मिलकर 10,000 बनते हैं।')),
    ),
    step(
      'comma',
      T('Ten tokens of 1,000 make one 10,000. The comma after the thousands helps us read a big number.', '1,000 के दस संकेत मिलकर 10,000 बनाते हैं। हजार के बाद लगा अल्पविराम बड़ी संख्या पढ़ने में मदद करता है।'),
      d => {
        for (let i = 0; i < 10; i++) token(d, 40 + (i % 5) * 50, i < 5 ? 26 : 54, 1000, { at: 0.2 + i * 0.25 });
        d.text([150, 110], '=', { size: 22, at: 2.8 });
        box(d, 168, 88, 70, 32, '10,000', { at: 2.9, size: 16, hot: true });
        d.text([150, 168], '10', { size: 34, anchor: 'end', at: 3.6 });
        d.text([158, 168], ',', { size: 34, role: 'accent', at: 3.6 });
        d.text([166, 168], '000', { size: 34, anchor: 'start', at: 3.6 });
        d.circle([158, 162], 13, { role: 'accent', stroke: 3, at: 4.2, dur: 0.3 });
        d.text([160, 204], T('the comma comes after the thousands', 'अल्पविराम हजार के बाद आता है'), { size: 14, role: 'accent', at: 4.4 });
      },
      ['thousands'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Building numbers from tokens (p. 2-4).

/** Draws the tokens of n in groups by place, left to right, each group labelled with its count; returns the end time. */
function tokensFor(d: Draw, n: number, x0: number, y0: number, at: number, every = 0.15): number {
  let x = x0;
  let t = at;
  PLACES.forEach((p, pi) => {
    const k = digits5(n)[pi] ?? 0;
    if (p.value > n) return;
    const w = tokenW(p.value);
    const perCol = 5;
    for (let i = 0; i < k; i++) {
      token(d, x + Math.floor(i / perCol) * (w + 3), y0 + (i % perCol) * 25, p.value, { at: t });
      t += every;
    }
    const cols = Math.max(1, Math.ceil(k / perCol));
    const gw = cols * (w + 3);
    d.text([x + gw / 2 - 2, y0 + 5 * 25 + 16], T(`${k} ${p.short.en}`, `${k} ${p.short.hi}`), { size: 13, role: 'primary', at: t });
    x += gw + 8;
  });
  return t;
}

export const TOKEN_NUMBERS = { first: 1380, second: 9123, big: 10458 } as const;

const tokens: Lesson = {
  id: 'c5-maths-ch1-tokens',
  section: 'large',
  title: T('Numbers from tokens', 'संकेतों से संख्याएँ'),
  steps: [
    step(
      'small',
      T(`Count the tokens: 1 thousand, 3 hundreds, 8 tens and 0 ones. Together they make ${g(TOKEN_NUMBERS.first)}.`, `संकेत गिनो: 1 हजार, 3 सैकड़ा, 8 दहाई और 0 इकाई। सब मिलकर ${g(TOKEN_NUMBERS.first)} बनते हैं।`),
      d => {
        const t = tokensFor(d, TOKEN_NUMBERS.first, 40, 34, 0.2, 0.2);
        equation(d, same(`${expanded(TOKEN_NUMBERS.first)} = ${g(TOKEN_NUMBERS.first)}`), t + 0.3);
      },
      ['thousands', 'hundreds', 'tens'],
    ),
    step(
      'nine',
      T(`9 thousands, 1 hundred, 2 tens and 3 ones make ${g(TOKEN_NUMBERS.second)}.`, `9 हजार, 1 सैकड़ा, 2 दहाई और 3 इकाई मिलकर ${g(TOKEN_NUMBERS.second)} बनते हैं।`),
      d => {
        const t = tokensFor(d, TOKEN_NUMBERS.second, 30, 34, 0.2, 0.18);
        equation(d, same(`${expanded(TOKEN_NUMBERS.second)} = ${g(TOKEN_NUMBERS.second)}`), t + 0.3);
      },
      ['thousands', 'number'],
    ),
    step(
      'chart',
      T(`Beyond 10,000 we write numbers the same way. ${g(TOKEN_NUMBERS.big)} has 1 ten thousand, 0 thousands, 4 hundreds, 5 tens and 8 ones.`, `10,000 से आगे भी हम ऐसे ही लिखते हैं। ${g(TOKEN_NUMBERS.big)} में 1 दस हजार, 0 हजार, 4 सैकड़ा, 5 दहाई और 8 इकाई हैं।`),
      d => {
        placeChart(d, 60, 30, [TOKEN_NUMBERS.big], { at: 0.2, rh: 34 });
        d.text([160, 132], g(TOKEN_NUMBERS.big), { size: 26, at: 1.4 });
        writeName(d, TOKEN_NUMBERS.big, 160, 166, 2);
      },
      ['ten thousands', 'place value'],
      askAt(
        T(`Which digit is in the hundreds place of ${g(TOKEN_NUMBERS.big)}?`, `${g(TOKEN_NUMBERS.big)} में सैकड़े के स्थान पर कौन-सा अंक है?`),
        same(digits5(TOKEN_NUMBERS.big)[2] ?? 0),
        [same(digits5(TOKEN_NUMBERS.big)[3] ?? 0), same(digits5(TOKEN_NUMBERS.big)[1] ?? 0)],
        2,
        T('Count from the right: ones, tens, then hundreds.', 'दाएँ से गिनो: इकाई, दहाई, फिर सैकड़ा।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Number names (p. 3-5).

export const NAMED = { read: 20869, long: 45867, write: 56491, zeros: 90009 } as const;

const names: Lesson = {
  id: 'c5-maths-ch1-names',
  section: 'large',
  title: T('Reading big numbers', 'बड़ी संख्याएँ पढ़ना'),
  steps: [
    step(
      'read',
      T(`To read ${g(NAMED.read)}, read the part before the comma and say "thousand". Then read the last three digits.`, `${g(NAMED.read)} पढ़ने के लिए अल्पविराम से पहले का भाग पढ़ो और "हजार" कहो। फिर आख़िरी तीन अंक पढ़ो।`),
      d => {
        const head = Math.floor(NAMED.read / 1000);
        const tail = NAMED.read % 1000;
        d.text([110, 90], String(head), { size: 40, at: 0.2 });
        d.text([146, 90], ',', { size: 40, at: 0.2 });
        d.text([200, 90], String(tail).padStart(3, '0'), { size: 40, at: 0.2 });
        bracket(d, 84, 136, 104, T(`${nameEn(head * 1000)}`, `${nameHi(head * 1000)}`), { at: 1 });
        bracket(d, 162, 240, 140, T(nameEn(tail).toLowerCase(), nameHi(tail)), { at: 2 });
        d.text([160, 200], T(nameEn(NAMED.read), nameHi(NAMED.read)), { size: 14, role: 'accent', at: 3 });
      },
      ['number', 'thousands'],
    ),
    step(
      'long',
      T(`${g(NAMED.long)}: 45 before the comma, so "forty-five thousand". Then 867: "eight hundred sixty-seven".`, `${g(NAMED.long)}: अल्पविराम से पहले 45, तो "पैंतालीस हजार"। फिर 867: "आठ सौ सड़सठ"।`),
      d => {
        placeChart(d, 60, 24, [NAMED.long], { at: 0.2, rh: 32 });
        d.text([160, 124], g(NAMED.long), { size: 26, at: 1.2 });
        writeName(d, NAMED.long, 160, 160, 1.8, 15);
      },
      ['number'],
    ),
    step(
      'write',
      T(`From name to number: "${nameEn(NAMED.zeros)}" has no hundreds and no tens, so write 0 in those places: ${g(NAMED.zeros)}.`, `नाम से संख्या: "${nameHi(NAMED.zeros)}" में सैकड़ा और दहाई नहीं हैं, तो वहाँ 0 लिखो: ${g(NAMED.zeros)}।`),
      d => {
        d.text([160, 40], T(nameEn(NAMED.zeros), nameHi(NAMED.zeros)), { size: 16, role: 'primary', at: 0.2 });
        placeChart(d, 60, 60, [NAMED.zeros], { at: 0.8, rh: 32 });
        [2, 3].forEach(c => d.circle([60 + c * 40 + 20, 60 + 32 + 16], 14, { role: 'accent', stroke: 3, at: 2 + c * 0.3, dur: 0.3 }));
        d.text([160, 170], g(NAMED.zeros), { size: 28, role: 'accent', at: 3 });
      },
      ['digit', 'number'],
      askAt(
        T(`Which number is "${nameEn(NAMED.write)}"?`, `"${nameHi(NAMED.write)}" कौन-सी संख्या है?`),
        gs(NAMED.write),
        [gs(56941), gs(5491)],
        1,
        T('56 thousands, then 4 hundreds, 9 tens and 1 one.', '56 हजार, फिर 4 सैकड़ा, 9 दहाई और 1 इकाई।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns in number sequences (p. 5, Let Us Do 1).

export const SEQ_ADD = { start: 456, by: 111 } as const;
export const SEQ_BIG = { start: 1050, by: 1050 } as const;
export const SEQ_DOWN = { start: 73005, by: -1001 } as const;
export const run = (s: { start: number; by: number }, n = 5): number[] => Array.from({ length: n }, (_, i) => s.start + i * s.by);
const jumpText = (by: number): string => (by < 0 ? `−${g(-by)}` : `+${g(by)}`);

function sequenceRow(d: Draw, s: { start: number; by: number }, y: number, at: number, shown: number): void {
  const xs = run(s).map((_, i) => 14 + i * 60);
  run(s).forEach((v, i) => {
    box(d, xs[i] ?? 0, y, 54, 32, g(v), { at: i < shown ? at : at + 1 + i * 0.6, size: 13, hot: i >= shown });
    if (i > 0) hop(d, [(xs[i - 1] ?? 0) + 34, y - 2], [(xs[i] ?? 0) + 20, y - 2], { at: at + 0.4 + i * 0.4, label: jumpText(s.by), height: 14, size: 12 });
  });
}

const patterns: Lesson = {
  id: 'c5-maths-ch1-patterns',
  section: 'large',
  title: T('Number patterns', 'संख्याओं के प्रतिरूप'),
  steps: [
    step(
      'add',
      T(`Find the jump between neighbours. 456 to 567 is +111, and so is 567 to 678. So the next numbers are ${g(run(SEQ_ADD)[3] ?? 0)} and ${g(run(SEQ_ADD)[4] ?? 0)}.`, `पड़ोसी संख्याओं के बीच की छलाँग ढूँढ़ो। 456 से 567 तक +111, और 567 से 678 तक भी। तो आगे ${g(run(SEQ_ADD)[3] ?? 0)} और ${g(run(SEQ_ADD)[4] ?? 0)} आएँगे।`),
      d => {
        sequenceRow(d, SEQ_ADD, 100, 0.2, 3);
      },
      ['pattern', 'number'],
    ),
    step(
      'thousands',
      T('Here each jump is +1,050. 1,050, 2,100, 3,150, 4,200, 5,250.', 'यहाँ हर छलाँग +1,050 की है। 1,050, 2,100, 3,150, 4,200, 5,250।'),
      d => {
        sequenceRow(d, SEQ_BIG, 100, 0.2, 1);
      },
      ['pattern', 'thousands'],
    ),
    step(
      'down',
      T('A pattern can go down too. 73,005 to 72,004 is 1,001 less each time.', 'प्रतिरूप घट भी सकता है। 73,005 से 72,004: हर बार 1,001 कम।'),
      d => {
        sequenceRow(d, SEQ_DOWN, 100, 0.2, 2);
      },
      ['pattern'],
      askNum(
        T(`What comes after ${g(run(SEQ_DOWN)[4] ?? 0)}?`, `${g(run(SEQ_DOWN)[4] ?? 0)} के बाद क्या आएगा?`),
        run(SEQ_DOWN, 6)[5] ?? 0,
        [69000, 70001],
        0,
        T('Take away 1,001 again.', 'फिर से 1,001 घटाओ।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Comparing and ordering (p. 6-7 and 13).

export const ORDER_ME = [40347, 34407, 40473, 34740, 73404, 74430, 47340, 18926] as const;
export const CARS = { ravi: 56987, sheetal: 67543 } as const;

const compare: Lesson = {
  id: 'c5-maths-ch1-compare',
  section: 'large',
  title: T('Which number is bigger?', 'कौन-सी संख्या बड़ी है?'),
  steps: [
    step(
      'places',
      T('A student says 9,990 is bigger than 49,014, because 9 is more than 4. Look at the chart: 49,014 has a ten thousand. 9,990 has none.', 'एक विद्यार्थी कहता है कि 9,990 बड़ी है, क्योंकि 9, 4 से बड़ा है। सारणी देखो: 49,014 में एक दस हजार है, 9,990 में नहीं।'),
      d => {
        placeChart(d, 60, 30, [9990, 49014], { at: 0.2, rh: 34, hot: 0 });
        d.text([160, 178], T('49,014 is bigger', '49,014 बड़ी है'), { size: 18, role: 'accent', at: 2.2 });
        d.text([160, 204], T('more places, bigger number', 'अधिक स्थान, बड़ी संख्या'), { size: 14, role: 'primary', at: 2.8 });
      },
      ['compare', 'greater than', 'place value'],
      askAt(T('Is the student right?', 'क्या विद्यार्थी सही है?'), T('No', 'नहीं'), [T('Yes', 'हाँ')], 1, T('A 5-digit number is bigger than a 4-digit number.', '5 अंकों की संख्या 4 अंकों की संख्या से बड़ी होती है।')),
    ),
    step(
      'same-start',
      T('40,347 and 40,473 start the same: 4 ten thousands, 0 thousands. Then compare the hundreds: 3 is less than 4.', '40,347 और 40,473 की शुरुआत एक जैसी है: 4 दस हजार, 0 हजार। फिर सैकड़े देखो: 3, 4 से छोटा है।'),
      d => {
        placeChart(d, 60, 30, [40347, 40473], { at: 0.2, rh: 34, hot: 2 });
        d.text([160, 182], '40,347 < 40,473', { size: 20, role: 'accent', at: 2.2 });
      },
      ['compare', 'less than'],
    ),
    step(
      'order',
      T('Put the numbers in increasing order, smallest first. Compare from the left, one place at a time.', 'संख्याओं को आरोही (बढ़ते) क्रम में रखो, सबसे छोटी पहले। बाईं ओर से एक-एक स्थान की तुलना करो।'),
      d => {
        const up = [...ORDER_ME].sort((a, b) => a - b);
        up.forEach((v, i) => box(d, 16 + (i % 4) * 76, i < 4 ? 50 : 120, 62, 36, g(v), { at: 0.3 + i * 0.45, size: 15, hot: i === 0 }));
        for (let i = 0; i < 3; i++) d.text([16 + i * 76 + 69, 74], '<', { size: 14, role: 'primary', at: 0.6 + i * 0.45 });
        for (let i = 0; i < 3; i++) d.text([16 + i * 76 + 69, 144], '<', { size: 14, role: 'primary', at: 2.4 + i * 0.45 });
        d.text([160, 196], T('smallest first', 'सबसे छोटी पहले'), { size: 14, role: 'accent', at: 4 });
      },
      ['ascending order', 'order'],
      askNum(T('Which number comes first?', 'सबसे पहले कौन-सी संख्या आएगी?'), Math.min(...ORDER_ME), [34407, 40347], 2, T('18,926 has the smallest ten-thousands digit, 1.', '18,926 में दस हजार का अंक सबसे छोटा है, 1।')),
    ),
    step(
      'cars',
      T(`Ravi’s car has gone ${g(CARS.ravi)} km. Sheetal’s car has gone ${g(CARS.sheetal)} km. 6 ten thousands beat 5, so Sheetal’s car has gone more.`, `रवि की कार ${g(CARS.ravi)} कि.मी. चली है। शीतल की कार ${g(CARS.sheetal)} कि.मी.। 6 दस हजार, 5 से अधिक है, तो शीतल की कार अधिक चली है।`),
      d => {
        placeChart(d, 110, 30, [CARS.ravi, CARS.sheetal], { at: 0.2, rh: 34, cw: 38, hot: 0 });
        d.text([100, 30 + 34 + 23], T('Ravi', 'रवि'), { size: 15, anchor: 'end', at: 0.6 });
        d.text([100, 30 + 68 + 23], T('Sheetal', 'शीतल'), { size: 15, anchor: 'end', role: 'accent', at: 0.9 });
        d.text([160, 172], T(`${g(CARS.sheetal)} km > ${g(CARS.ravi)} km`, `${g(CARS.sheetal)} कि.मी. > ${g(CARS.ravi)} कि.मी.`), { size: 18, role: 'accent', at: 2 });
        d.text([160, 202], T('Sheetal’s car has gone more', 'शीतल की कार अधिक चली है'), { size: 14, at: 2.6 });
      },
      ['car', 'distance', 'kilometre'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Digit swap (p. 7).

/** Every number made by swapping two digits of n (no leading zero), with the two places swapped. */
export function swaps(n: number): Array<{ value: number; i: number; j: number }> {
  const s = String(n).split('');
  const out: Array<{ value: number; i: number; j: number }> = [];
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j < s.length; j++) {
      if (s[i] === s[j]) continue;
      const t = [...s];
      [t[i], t[j]] = [t[j] ?? '', t[i] ?? ''];
      if (t[0] !== '0') out.push({ value: Number(t.join('')), i, j });
    }
  }
  return out;
}

const swapExtreme = (n: number, pick: (a: number, b: number) => boolean) => swaps(n).reduce((best, s) => (pick(s.value, best.value) ? s : best));
export const SWAP = { base: 1478, between: 10593, extremes: 48247 } as const;
export const smallestSwap = swapExtreme(SWAP.extremes, (a, b) => a < b);
export const biggestSwap = swapExtreme(SWAP.extremes, (a, b) => a > b);
/** The swaps of 10,593 the lesson shows: one between 11,000 and 15,000, one above 35,000. */
export const BETWEEN_SWAP = swaps(SWAP.between).find(s => s.value > 11000 && s.value < 15000);
export const ABOVE_SWAP = swaps(SWAP.between).find(s => s.value > 35000);

function digitRow(d: Draw, n: number, y: number, at: number, swap?: { i: number; j: number }, after?: number): void {
  const s = String(n);
  const x0 = 160 - (s.length * 34) / 2;
  s.split('').forEach((ch, k) => box(d, x0 + k * 34, y, 30, 34, ch, { at, size: 18, hot: !!swap && (k === swap.i || k === swap.j) }));
  if (swap) {
    const a: Pt = [x0 + swap.i * 34 + 15, y + 38];
    const b: Pt = [x0 + swap.j * 34 + 15, y + 38];
    const mid = (a[0] + b[0]) / 2;
    d.path(ellipse([mid, y + 38], (b[0] - a[0]) / 2, 12, 24).slice(0, 13), { role: 'accent', stroke: 2, at: at + 0.5, dur: 0.5 });
    if (after !== undefined) {
      d.text([160, y + 76], g(after), { size: 22, role: 'accent', at: at + 1.1 });
    }
  }
}

const digitSwap: Lesson = {
  id: 'c5-maths-ch1-digit-swap',
  section: 'large',
  title: T('Digit swap', 'अंकों को बदलना'),
  steps: [
    step(
      'swap',
      T('Swap the 4 and the 7 in 1,478 and you get 1,748. Swap the 1 and the 8 and you get 8,471, which is more than 5,500.', '1,478 में 4 और 7 की जगह बदलो, 1,748 मिलेगा। 1 और 8 की जगह बदलो, 8,471 मिलेगा, जो 5,500 से अधिक है।'),
      d => {
        digitRow(d, SWAP.base, 24, 0.2, { i: 1, j: 2 }, 1748);
        digitRow(d, SWAP.base, 128, 2.4, { i: 0, j: 3 }, 8471);
      },
      ['digit'],
    ),
    step(
      'between',
      T(`Swap the 0 and 3 of 10,593: ${g(BETWEEN_SWAP?.value ?? 0)} is between 11,000 and 15,000. Swap the 1 and 5: ${g(ABOVE_SWAP?.value ?? 0)} is more than 35,000.`, `10,593 में 0 और 3 बदलो: ${g(BETWEEN_SWAP?.value ?? 0)}, 11,000 और 15,000 के बीच है। 1 और 5 बदलो: ${g(ABOVE_SWAP?.value ?? 0)}, 35,000 से अधिक है।`),
      d => {
        digitRow(d, SWAP.between, 24, 0.2, BETWEEN_SWAP, BETWEEN_SWAP?.value);
        digitRow(d, SWAP.between, 128, 2.4, ABOVE_SWAP, ABOVE_SWAP?.value);
        d.text([160, 232], T('more than 35,000', '35,000 से अधिक'), { size: 13, role: 'primary', at: 3.8 });
      },
      ['digit', 'greater than'],
    ),
    step(
      'extremes',
      T(`From 48,247: move the 2 to the front for the smallest, ${g(smallestSwap.value)}. Move the 8 to the front for the biggest, ${g(biggestSwap.value)}.`, `48,247 से: सबसे छोटी के लिए 2 को आगे लाओ, ${g(smallestSwap.value)}। सबसे बड़ी के लिए 8 को आगे लाओ, ${g(biggestSwap.value)}।`),
      d => {
        digitRow(d, SWAP.extremes, 24, 0.2, smallestSwap, smallestSwap.value);
        digitRow(d, SWAP.extremes, 128, 2.4, biggestSwap, biggestSwap.value);
      },
      ['digit', 'small', 'big'],
      askNum(T('One swap of 48,247 makes the biggest number. Which?', '48,247 में एक बदलाव से सबसे बड़ी संख्या कौन-सी बनेगी?'), biggestSwap.value, [78244, 48742], 1, T('Put the biggest digit, 8, in the ten-thousands place.', 'सबसे बड़ा अंक 8 दस हजार के स्थान पर रखो।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The hungry rabbit: nearest ten, hundred and thousand (p. 7-8).

export const RABBIT_AT = 2346;
export const NEAREST_TABLE = [3176, 4017, 5789, 8203] as const;
export const VIJAY_SUMA = [7126, 7835, 7030, 6999] as const;
export const sameRound = (n: number): boolean => nearest(n, 100) === nearest(n, 1000);

/** A sitting rabbit facing left, in the unit box. */
export const RABBIT: Glyph = p => {
  p.line(ellipse([0.2, 0.35], 0.55, 0.42, 20) as Pt[], 'ink', 2.5, true);
  p.ring([-0.42, -0.05], 0.27, 'ink', 2.5);
  p.line(ellipse([-0.55, -0.62], 0.1, 0.34, 12) as Pt[], 'ink', 2, true);
  p.line(ellipse([-0.3, -0.64], 0.1, 0.34, 12) as Pt[], 'ink', 2, true);
  p.ring([0.8, 0.28], 0.1, 'ink', 2);
  p.ring([-0.5, -0.08], 0.04, 'ink', 2, true);
};

function rabbitOn(d: Draw, at: Pt, start: number): void {
  glyph(d, RABBIT, { at: [at[0], 80], size: 20, start });
}

function rabbitLine(d: Draw, unit: number, at: number): { x: (v: number) => number } {
  const lo = Math.floor(RABBIT_AT / unit) * unit;
  const hi = lo + unit;
  const nl = numberLine(d, { min: lo, max: hi, step: unit / 10, y: 140, at, labelEvery: 5, label: v => g(v), size: 13 });
  thing(d, 'carrot', { at: [nl.at(lo)[0], 104], size: 13, start: at + 0.6 });
  thing(d, 'carrot', { at: [nl.at(hi)[0], 104], size: 13, start: at + 0.6 });
  markValue(d, nl, RABBIT_AT, { at: at + 0.8, r: 5 });
  d.text([nl.at(RABBIT_AT)[0], 180], g(RABBIT_AT), { size: 13, role: 'accent', at: at + 0.9 });
  return { x: v => nl.at(v)[0] };
}

const rabbit: Lesson = {
  id: 'c5-maths-ch1-nearest',
  section: 'nearest',
  title: T('The hungry rabbit', 'भूखा खरगोश'),
  steps: [
    step(
      'ten',
      T(`The rabbit is at 2,346. Food is at 2,340 and 2,350. 2,350 is only ${nearest(RABBIT_AT, 10) - RABBIT_AT} jumps away. So 2,350 is the nearest ten.`, `खरगोश 2,346 पर है। भोजन 2,340 और 2,350 पर है। 2,350 सिर्फ़ ${nearest(RABBIT_AT, 10) - RABBIT_AT} छलाँग दूर है। तो 2,350 निकटतम दहाई है।`),
      d => {
        const l = rabbitLine(d, 10, 0.2);
        rabbitOn(d, [l.x(RABBIT_AT), 136], 1);
        for (let v = RABBIT_AT; v < nearest(RABBIT_AT, 10); v++) hop(d, [l.x(v), 134], [l.x(v + 1), 134], { at: 1.8 + (v - RABBIT_AT) * 0.5, height: 12 });
        equation(d, T(`nearest ten: ${g(nearest(RABBIT_AT, 10))}`, `निकटतम दहाई: ${g(nearest(RABBIT_AT, 10))}`), 4.2);
      },
      ['round', 'jump', 'tens'],
    ),
    step(
      'hundred',
      T(`Now food is at 2,300 and 2,400. 2,346 is before the middle, 2,350. So the nearest hundred is ${g(nearest(RABBIT_AT, 100))}, ${RABBIT_AT - nearest(RABBIT_AT, 100)} jumps back.`, `अब भोजन 2,300 और 2,400 पर है। 2,346 बीच वाली 2,350 से पहले है। तो निकटतम सैकड़ा ${g(nearest(RABBIT_AT, 100))} है, ${RABBIT_AT - nearest(RABBIT_AT, 100)} छलाँग पीछे।`),
      d => {
        const l = rabbitLine(d, 100, 0.2);
        rabbitOn(d, [l.x(RABBIT_AT), 136], 1);
        hop(d, [l.x(RABBIT_AT), 128], [l.x(nearest(RABBIT_AT, 100)), 128], { at: 2, height: 22, label: String(RABBIT_AT - nearest(RABBIT_AT, 100)), size: 14 });
        d.line([l.x(2350), 118], [l.x(2350), 146], { role: 'accent', stroke: 2, dash: true, at: 1.6 });
        equation(d, T(`nearest hundred: ${g(nearest(RABBIT_AT, 100))}`, `निकटतम सैकड़ा: ${g(nearest(RABBIT_AT, 100))}`), 3);
      },
      ['round', 'hundreds'],
      askNum(
        T('How many jumps back to 2,300?', '2,300 तक पीछे कितनी छलाँग?'),
        RABBIT_AT - nearest(RABBIT_AT, 100),
        [54, 4],
        0,
        T('2,346 − 2,300 = 46.', '2,346 − 2,300 = 46।'),
      ),
    ),
    step(
      'thousand',
      T(`Food at 2,000 and 3,000. 2,346 is before 2,500, the middle. So the nearest thousand is ${g(nearest(RABBIT_AT, 1000))}.`, `भोजन 2,000 और 3,000 पर है। 2,346 बीच वाली 2,500 से पहले है। तो निकटतम हजार ${g(nearest(RABBIT_AT, 1000))} है।`),
      d => {
        const l = rabbitLine(d, 1000, 0.2);
        rabbitOn(d, [l.x(RABBIT_AT), 136], 1);
        d.line([l.x(2500), 118], [l.x(2500), 146], { role: 'accent', stroke: 2, dash: true, at: 1.6 });
        hop(d, [l.x(RABBIT_AT), 128], [l.x(nearest(RABBIT_AT, 1000)), 128], { at: 2, height: 20, label: String(RABBIT_AT - nearest(RABBIT_AT, 1000)), size: 14 });
        equation(d, T(`nearest thousand: ${g(nearest(RABBIT_AT, 1000))}`, `निकटतम हजार: ${g(nearest(RABBIT_AT, 1000))}`), 3);
      },
      ['round', 'thousands'],
    ),
    step(
      'table',
      T('The same idea for more numbers. Look at the digit just after the place you round to: 5 or more goes up.', 'और संख्याओं के लिए भी यही तरीका। जिस स्थान तक निकटतम लेना है, उसके ठीक बाद का अंक देखो: 5 या अधिक हो तो ऊपर।'),
      d => {
        const xs = [14, 88, 162, 236];
        const head: Bi[] = [T('Number', 'संख्या'), T('Ten', 'दहाई'), T('Hundred', 'सैकड़ा'), T('Thousand', 'हजार')];
        head.forEach((h, i) => box(d, xs[i] ?? 0, 24, 72, 28, h, { at: 0.2, size: 13, role: 'primary' }));
        NEAREST_TABLE.forEach((n, r) => {
          const y = 56 + r * 34;
          [n, nearest(n, 10), nearest(n, 100), nearest(n, 1000)].forEach((v, i) => box(d, xs[i] ?? 0, y, 72, 30, g(v), { at: 0.8 + r * 0.9 + i * 0.2, size: 15, hot: i === 0 }));
        });
      },
      ['round', 'number'],
      askNum(T('What is the nearest thousand of 5,789?', '5,789 का निकटतम हजार क्या है?'), nearest(5789, 1000), [5000, 5800], 1, T('7 hundreds is 5 or more, so go up to 6,000.', '7 सैकड़ा, 5 या अधिक है, तो 6,000।')),
    ),
    step(
      'same',
      T('Vijay rounds to the nearest hundred. Suma rounds to the nearest thousand. For 7,030 and 6,999 they both get 7,000.', 'विजय निकटतम सैकड़े तक ले जाता है। सुमा निकटतम हजार तक। 7,030 और 6,999 के लिए दोनों को 7,000 मिलता है।'),
      d => {
        const head: Bi[] = [T('Number', 'संख्या'), T('Vijay', 'विजय'), T('Suma', 'सुमा')];
        const xs = [40, 124, 208];
        head.forEach((h, i) => box(d, xs[i] ?? 0, 24, 80, 28, h, { at: 0.2, size: 13, role: 'primary' }));
        VIJAY_SUMA.forEach((n, r) => {
          const y = 56 + r * 34;
          const ok = sameRound(n);
          [n, nearest(n, 100), nearest(n, 1000)].forEach((v, i) => box(d, xs[i] ?? 0, y, 80, 30, g(v), { at: 0.8 + r * 0.8 + i * 0.2, size: 15, hot: ok && i > 0 }));
          d.text([302, y + 21], ok ? '=' : '≠', { size: 18, role: ok ? 'accent' : 'ink', at: 1.4 + r * 0.8 });
        });
      },
      ['round', 'equal'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Travelling, now and then (p. 9-10).

export const SPEEDS: ReadonlyArray<{ name: Bi; lo: number; hi: number }> = [
  { name: T('On foot', 'पैदल'), lo: 3, hi: 5 },
  { name: T('Horse', 'घोड़े पर'), lo: 10, hi: 15 },
  { name: T('Cycle', 'साइकिल'), lo: 12, hi: 20 },
  { name: T('Motorbike', 'मोटरसाइकिल'), lo: 40, hi: 60 },
  { name: T('Train', 'रेलगाड़ी'), lo: 40, hi: 160 },
  { name: T('Ship', 'समुद्री जहाज'), lo: 25, hi: 45 },
];
export const AIR = { lo: 750, hi: 920 } as const;
export const SPACE_MIN = 28000;
export const CYCLIST = { perHour: 15, hours: 4 } as const;
export const cyclistKm = CYCLIST.perHour * CYCLIST.hours;
export const BOOK = { pages: 200, wordsPerPage: 50 } as const;
export const bookWords = BOOK.pages * BOOK.wordsPerPage;

const travel: Lesson = {
  id: 'c5-maths-ch1-travel',
  section: 'travel',
  title: T('How far in one hour?', 'एक घंटे में कितनी दूर?'),
  steps: [
    step(
      'speeds',
      T('In one hour, a person on foot goes 3 to 5 km. A train goes 40 to 160 km. Look at the bars: longer means farther.', 'एक घंटे में पैदल व्यक्ति 3 से 5 कि.मी. जाता है। रेलगाड़ी 40 से 160 कि.मी.। पट्टियाँ देखो: लंबी यानी अधिक दूर।'),
      d => {
        const x0 = 112;
        const sx = (km: number) => x0 + km * (150 / 160);
        SPEEDS.forEach((s, i) => {
          const y = 28 + i * 23;
          d.text([x0 - 8, y + 5], s.name, { size: 13, anchor: 'end', at: 0.2 + i * 0.4 });
          d.rect([sx(s.lo), y - 7], [Math.max(sx(s.hi), sx(s.lo) + 4), y + 7], { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 1.5, at: 0.3 + i * 0.4 });
          d.text([Math.max(sx(s.hi), sx(s.lo) + 4) + 4, y + 5], `${s.lo}–${s.hi}`, { size: 12, anchor: 'start', at: 0.4 + i * 0.4 });
        });
        d.line([x0, 160], [sx(160), 160], { role: 'ink', stroke: 1.5, at: 2.6 });
        [0, 40, 80, 120, 160].forEach(v => d.text([sx(v), 176], String(v), { size: 12, at: 2.6 }));
        d.text([x0 - 8, 176], T('km', 'कि.मी.'), { size: 12, anchor: 'end', role: 'primary', at: 2.6 });
        d.text([x0 - 8, 204], T('Aeroplane', 'हवाई जहाज'), { size: 13, anchor: 'end', role: 'accent', at: 3.2 });
        d.text([x0 + 4, 204], T(`${AIR.lo}–${AIR.hi} km`, `${AIR.lo}–${AIR.hi} कि.मी.`), { size: 13, anchor: 'start', role: 'accent', at: 3.2 });
        d.text([x0 - 8, 226], T('Spacecraft', 'अंतरिक्ष यान'), { size: 13, anchor: 'end', role: 'accent', at: 3.6 });
        d.text([x0 + 4, 226], T(`${g(SPACE_MIN)} km or more`, `${g(SPACE_MIN)} कि.मी. या अधिक`), { size: 13, anchor: 'start', role: 'accent', at: 3.6 });
      },
      ['speed', 'kilometre', 'hour', 'travel'],
      askAt(T('In one hour, which goes farthest?', 'एक घंटे में सबसे दूर कौन जाता है?'), T('Motorbike', 'मोटरसाइकिल'), [T('Cycle', 'साइकिल'), T('On foot', 'पैदल')], 2, T('A motorbike goes 40 to 60 km, a cycle only 12 to 20 km.', 'मोटरसाइकिल 40 से 60 कि.मी. जाती है, साइकिल केवल 12 से 20 कि.मी.।')),
    ),
    step(
      'cyclist',
      T(`A cyclist goes ${CYCLIST.perHour} km in one hour. At the same speed, in ${CYCLIST.hours} hours she goes ${CYCLIST.perHour} + ${CYCLIST.perHour} + ${CYCLIST.perHour} + ${CYCLIST.perHour} = ${cyclistKm} km.`, `एक साइकिल सवार एक घंटे में ${CYCLIST.perHour} कि.मी. जाती है। उसी चाल से ${CYCLIST.hours} घंटे में ${CYCLIST.perHour} + ${CYCLIST.perHour} + ${CYCLIST.perHour} + ${CYCLIST.perHour} = ${cyclistKm} कि.मी.।`),
      d => {
        const nl = numberLine(d, { min: 0, max: cyclistKm, step: CYCLIST.perHour, y: 140, at: 0.2, size: 14 });
        for (let h = 0; h < CYCLIST.hours; h++) {
          hop(d, nl.at(h * CYCLIST.perHour), nl.at((h + 1) * CYCLIST.perHour), { at: 0.8 + h * 0.7, height: 26, label: T(`hour ${h + 1}`, `घंटा ${h + 1}`), size: 12 });
        }
        d.text([160, 182], T('km', 'कि.मी.'), { size: 13, role: 'primary', at: 0.6 });
        equation(d, T(`${CYCLIST.perHour} × ${CYCLIST.hours} = ${cyclistKm} km`, `${CYCLIST.perHour} × ${CYCLIST.hours} = ${cyclistKm} कि.मी.`), 3.8);
      },
      ['cycle', 'distance', 'hour'],
      askNum(T(`How far does she go in ${CYCLIST.hours} hours?`, `${CYCLIST.hours} घंटे में वह कितनी दूर जाती है?`), cyclistKm, [CYCLIST.perHour + CYCLIST.hours, 45], 2, T('15 km each hour, for 4 hours: 15 × 4 = 60.', 'हर घंटे 15 कि.मी., 4 घंटे तक: 15 × 4 = 60।')),
    ),
    step(
      'book',
      T(`Big numbers are all around us. A book of about ${BOOK.pages} pages, with about ${BOOK.wordsPerPage} words on a page, has about ${g(bookWords)} words.`, `बड़ी संख्याएँ हमारे आस-पास हैं। लगभग ${BOOK.pages} पृष्ठ की किताब में, हर पृष्ठ पर लगभग ${BOOK.wordsPerPage} शब्द हों, तो लगभग ${g(bookWords)} शब्द।`),
      d => {
        thing(d, 'book', { at: [80, 100], size: 44, start: 0.2 });
        d.text([210, 70], T(`${BOOK.pages} pages`, `${BOOK.pages} पृष्ठ`), { size: 17, at: 0.8 });
        d.text([210, 110], T(`${BOOK.wordsPerPage} words on each`, `हर पृष्ठ पर ${BOOK.wordsPerPage} शब्द`), { size: 15, at: 1.4 });
        d.text([210, 160], T(`about ${g(bookWords)} words`, `लगभग ${g(bookWords)} शब्द`), { size: 17, role: 'accent', at: 2.2 });
        equation(d, same(`${BOOK.pages} × ${BOOK.wordsPerPage} = ${g(bookWords)}`), 2.8);
      },
      ['book', 'word', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The school trip (p. 10, Let Us Do 2).

export const SCHOOL = { girls: 461, boys: 439 } as const;
export const children = SCHOOL.girls + SCHOOL.boys;
export const VEHICLES: ReadonlyArray<{ name: Bi; seats: number }> = [
  { name: T('Bicycle', 'साइकिल'), seats: 2 },
  { name: T('Autorickshaw', 'ऑटोरिक्शा'), seats: 3 },
  { name: T('Car', 'कार'), seats: 4 },
  { name: T('Big car', 'बड़ी कार'), seats: 6 },
  { name: T('Tempo traveller', 'टैंपो ट्रेवलर'), seats: 10 },
  { name: T('Boat', 'नाव'), seats: 20 },
  { name: T('Minibus', 'छोटी बस'), seats: 25 },
  { name: T('Aeroplane', 'हवाई जहाज'), seats: 180 },
];
export const vehiclesNeeded = (seats: number): number => Math.ceil(children / seats);
const MINIBUS = VEHICLES[6] ?? { name: T('Minibus', 'छोटी बस'), seats: 25 };

const trip: Lesson = {
  id: 'c5-maths-ch1-trip',
  section: 'travel',
  title: T('The school trip', 'विद्यालय की यात्रा'),
  steps: [
    step(
      'children',
      T(`A school has ${SCHOOL.girls} girls and ${SCHOOL.boys} boys. All ${children} children go on a trip.`, `एक विद्यालय में ${SCHOOL.girls} छात्राएँ और ${SCHOOL.boys} छात्र हैं। सभी ${children} बच्चे यात्रा पर जाते हैं।`),
      d => {
        person(d, { at: [70, 150], look: 'girl', pose: 'wave', height: 80, start: 0.2 });
        person(d, { at: [250, 150], look: 'boy', pose: 'wave', height: 80, start: 0.2, facing: 'left' });
        box(d, 110, 60, 100, 36, T(`${SCHOOL.girls} girls`, `${SCHOOL.girls} छात्राएँ`), { at: 0.6, size: 15 });
        box(d, 110, 104, 100, 36, T(`${SCHOOL.boys} boys`, `${SCHOOL.boys} छात्र`), { at: 1, size: 15 });
        equation(d, T(`${SCHOOL.girls} + ${SCHOOL.boys} = ${children} children`, `${SCHOOL.girls} + ${SCHOOL.boys} = ${children} बच्चे`), 1.8);
      },
      ['girl', 'boy', 'school', 'student'],
    ),
    step(
      'vehicles',
      T(`How many vehicles do ${children} children need? Share ${children} by the seats in one vehicle. A minibus seats ${MINIBUS.seats}, so ${vehiclesNeeded(MINIBUS.seats)} minibuses.`, `${children} बच्चों को कितने वाहन चाहिए? ${children} को एक वाहन की सीटों से बाँटो। छोटी बस में ${MINIBUS.seats} सीटें, तो ${vehiclesNeeded(MINIBUS.seats)} छोटी बसें।`),
      d => {
        const head: Bi[] = [T('Vehicle', 'वाहन'), T('Seats', 'सीटें'), T('Needed', 'कितने')];
        [30, 200, 268].forEach((x, i) => d.text([x, 26], head[i] ?? T('', ''), { size: 13, role: 'primary', anchor: i === 0 ? 'start' : 'middle', at: 0.2 }));
        VEHICLES.forEach((v, i) => {
          const y = 48 + i * 20;
          const hot = v.seats === MINIBUS.seats;
          d.text([30, y], v.name, { size: 13, anchor: 'start', role: hot ? 'accent' : 'ink', at: 0.5 + i * 0.4 });
          d.text([200, y], String(v.seats), { size: 13, role: hot ? 'accent' : 'ink', at: 0.5 + i * 0.4 });
          d.text([268, y], g(vehiclesNeeded(v.seats)), { size: 13, role: hot ? 'accent' : 'ink', at: 0.7 + i * 0.4 });
        });
        d.rect([22, 48 + 6 * 20 - 15], [298, 48 + 6 * 20 + 5], { role: 'accent', stroke: 2.5, at: 3.6 });
        equation(d, same(`${children} ÷ ${MINIBUS.seats} = ${vehiclesNeeded(MINIBUS.seats)}`), 4);
      },
      ['vehicle', 'bus', 'how many'],
      askNum(T(`How many cars (4 seats each) for ${children} children?`, `${children} बच्चों के लिए कितनी कारें (हर कार में 4 सीटें)?`), vehiclesNeeded(4), [vehiclesNeeded(6), 904], 1, T(`${children} ÷ 4 = ${vehiclesNeeded(4)}.`, `${children} ÷ 4 = ${vehiclesNeeded(4)}।`)),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pastime mathematics: the river crossing (p. 11).

export type Cargo = 'lion' | 'sheep' | 'grass';
const CARGO: readonly Cargo[] = ['lion', 'sheep', 'grass'];
const CARGO_NAME: Record<Cargo, Bi> = { lion: T('Lion', 'शेर'), sheep: T('Sheep', 'भेड़'), grass: T('Grass', 'घास') };

/** The fewest crossings that bring all three across safely (breadth-first search). Each entry: what the boat carries (null = the boatman alone). */
export function solveRiver(): Array<Cargo | null> {
  type State = { boat: 0 | 1; at: Record<Cargo, 0 | 1> };
  const key = (s: State) => `${s.boat}${s.at.lion}${s.at.sheep}${s.at.grass}`;
  const safe = (s: State) => {
    const alone = (c: Cargo) => s.at[c] !== s.boat;
    return !(alone('sheep') && alone('grass') && s.at.sheep === s.at.grass) && !(alone('sheep') && alone('lion') && s.at.sheep === s.at.lion);
  };
  const start: State = { boat: 0, at: { lion: 0, sheep: 0, grass: 0 } };
  const queue: Array<{ s: State; path: Array<Cargo | null> }> = [{ s: start, path: [] }];
  const seen = new Set([key(start)]);
  while (queue.length) {
    const cur = queue.shift();
    if (!cur) break;
    if (cur.s.boat === 1 && CARGO.every(c => cur.s.at[c] === 1)) return cur.path;
    for (const take of [null, ...CARGO] as Array<Cargo | null>) {
      if (take && cur.s.at[take] !== cur.s.boat) continue;
      const nb: 0 | 1 = cur.s.boat === 0 ? 1 : 0;
      const next: State = { boat: nb, at: { ...cur.s.at, ...(take ? { [take]: nb } : {}) } };
      if (safe(next) && !seen.has(key(next))) {
        seen.add(key(next));
        queue.push({ s: next, path: [...cur.path, take] });
      }
    }
  }
  return [];
}

export const RIVER_TRIPS = solveRiver();

/** Where everyone is after the first `k` trips. */
function afterTrips(k: number): { boat: 0 | 1; at: Record<Cargo, 0 | 1> } {
  const at: Record<Cargo, 0 | 1> = { lion: 0, sheep: 0, grass: 0 };
  let boat: 0 | 1 = 0;
  RIVER_TRIPS.slice(0, k).forEach(c => {
    boat = boat === 0 ? 1 : 0;
    if (c) at[c] = boat;
  });
  return { boat, at };
}

function riverScene(d: Draw, from: number, to: number, at: number): void {
  d.rect([0, 20], [74, 200], { role: 'grid', fill: 'tint', fillOpacity: 0.3, stroke: 1, at });
  d.rect([246, 20], [320, 200], { role: 'grid', fill: 'tint', fillOpacity: 0.3, stroke: 1, at });
  [24, 196].forEach(y => d.path(Array.from({ length: 13 }, (_, i) => [84 + i * 13, y - (i % 2) * 5] as Pt), { role: 'primary', stroke: 1.5, at }));
  const s = afterTrips(to);
  CARGO.forEach((c, i) => box(d, s.at[c] === 0 ? 6 : 252, 40 + i * 44, 62, 32, CARGO_NAME[c], { at: at + 0.3, size: 14 }));
  box(d, s.boat === 0 ? 6 : 252, 172, 62, 22, T('boat', 'नाव'), { at: at + 0.3, size: 12, role: 'primary' });
  RIVER_TRIPS.slice(from, to).forEach((c, k) => {
    const n = from + k;
    const rightward = n % 2 === 0;
    const y = 40 + k * 36;
    const label = c ? CARGO_NAME[c] : T('alone', 'अकेले');
    d.text([160, y], T(`${n + 1}. ${label.en}`, `${n + 1}. ${label.hi}`), { size: 14, at: at + 0.6 + k * 0.7 });
    arrow(d, rightward ? [120, y + 10] : [200, y + 10], rightward ? [200, y + 10] : [120, y + 10], { at: at + 0.8 + k * 0.7, role: 'accent' });
  });
}

const river: Lesson = {
  id: 'c5-maths-ch1-river',
  section: 'puzzles',
  title: T('The river crossing', 'नदी पार करने की पहेली'),
  steps: [
    step(
      'rules',
      T('A boatman must take a lion, a sheep and grass across, one at a time. Left alone, the sheep eats the grass and the lion eats the sheep.', 'नाविक को शेर, भेड़ और घास पार ले जानी है। नाव में एक बार में एक ही जा सकता है। अकेले छोड़ो तो भेड़ घास खाएगी और शेर भेड़ को।'),
      d => {
        riverScene(d, 0, 0, 0.2);
        arrow(d, [72, 56], [72, 92], { at: 1.4, role: 'accent' });
        arrow(d, [72, 100], [72, 136], { at: 1.8, role: 'accent' });
        d.text([160, 80], T('lion eats sheep', 'शेर भेड़ को खाएगा'), { size: 13, role: 'accent', at: 1.6 });
        d.text([160, 124], T('sheep eats grass', 'भेड़ घास खाएगी'), { size: 13, role: 'accent', at: 2 });
      },
      ['boat', 'lion', 'sheep', 'grass'],
    ),
    step(
      'first',
      T('Take the sheep over first. Come back alone. Then take the lion over.', 'पहले भेड़ को पार ले जाओ। अकेले लौटो। फिर शेर को ले जाओ।'),
      d => {
        riverScene(d, 0, 3, 0.2);
      },
      ['boat', 'river'],
    ),
    step(
      'last',
      T(`Bring the sheep back. Take the grass over. Come back alone and take the sheep. That is ${RIVER_TRIPS.length} trips in all.`, `भेड़ को वापस लाओ। घास को पार ले जाओ। अकेले लौटकर भेड़ को ले जाओ। कुल ${RIVER_TRIPS.length} चक्कर।`),
      d => {
        riverScene(d, 3, RIVER_TRIPS.length, 0.2);
      },
      ['boat', 'puzzle'],
      askNum(T('How many trips does the boat make?', 'नाव कुल कितने चक्कर लगाती है?'), RIVER_TRIPS.length, [3, 5], 2, T('The sheep goes over, comes back, and goes over again.', 'भेड़ पार जाती है, लौटती है, फिर पार जाती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pile of pebbles and Mira's 9 puzzle (p. 12-13).

export const PILE = 7;
export const nineChain = (a: number, b: number): number[] => {
  const out: number[] = [];
  let x = Math.max(a, b) * 10 + Math.min(a, b);
  let y = Math.min(a, b) * 10 + Math.max(a, b);
  for (let k = 0; k < 10; k++) {
    const diff = Math.abs(x - y);
    out.push(diff);
    if (diff < 10) break;
    const t = Math.floor(diff / 10);
    const o = diff % 10;
    x = Math.max(t, o) * 10 + Math.min(t, o);
    y = Math.min(t, o) * 10 + Math.max(t, o);
  }
  return out;
};
export const MIRA_TABLE: ReadonlyArray<readonly [number, number]> = [
  [3, 7],
  [1, 9],
  [2, 8],
  [4, 5],
];
export const firstDiff = (a: number, b: number): number => Math.abs((a * 10 + b) - (b * 10 + a));

function pile(d: Draw, cx: number, n: number, at: number, gone = 0, goneAt = 0): void {
  for (let i = 0; i < n; i++) {
    const c: Pt = [cx + ((i % 3) - 1) * 16, 150 - Math.floor(i / 3) * 15];
    const taken = i >= n - gone;
    blob(d, c, 7, { at: at + i * 0.05, role: 'primary', hideAt: taken ? goneAt : undefined });
    if (taken) d.circle(c, 7, { role: 'grid', stroke: 1.5, dash: true, at: goneAt, dur: 0.2 });
  }
}

const pebbles: Lesson = {
  id: 'c5-maths-ch1-pebbles',
  section: 'puzzles',
  title: T('The pile of pebbles', 'कंकड़ों का ढेर'),
  steps: [
    step(
      'rules',
      T(`Two piles with ${PILE} pebbles each. On your turn, take as many as you like from one pile. Whoever takes the last pebble wins.`, `दो ढेर, हर एक में ${PILE} कंकड़। अपनी बारी में किसी एक ढेर से जितने चाहो उतने उठाओ। जो आख़िरी कंकड़ उठाए, वह जीतता है।`),
      d => {
        pile(d, 90, PILE, 0.2, 3, 1.6);
        pile(d, 230, PILE, 0.2, 3, 3);
        d.text([90, 190], T('Sanju takes 3', 'संजू 3 उठाता है'), { size: 13, at: 1.6 });
        d.text([230, 190], T('Mira takes 3', 'मीरा 3 उठाती है'), { size: 13, role: 'accent', at: 3 });
        d.text([160, 40], T('4 and 4: equal again', '4 और 4: फिर बराबर'), { size: 15, role: 'accent', at: 3.6 });
      },
      ['stone', 'game'],
    ),
    step(
      'win',
      T('Mira always makes the two piles equal after her turn. Then Sanju can never take the last pebble. Mira wins.', 'मीरा अपनी बारी के बाद दोनों ढेर हमेशा बराबर कर देती है। तब संजू आख़िरी कंकड़ कभी नहीं उठा पाता। मीरा जीतती है।'),
      d => {
        pile(d, 90, 4, 0.2, 4, 1.2);
        pile(d, 230, 4, 0.2, 4, 2.6);
        d.text([90, 190], T('Sanju takes 4', 'संजू 4 उठाता है'), { size: 13, at: 1.2 });
        d.text([230, 190], T('Mira takes the last 4', 'मीरा आख़िरी 4 उठाती है'), { size: 13, role: 'accent', at: 2.6 });
        d.text([160, 60], T('Mira wins', 'मीरा जीती'), { size: 18, role: 'accent', at: 3.2 });
      },
      ['win', 'equal'],
      askNum(T('The piles are 5 and 2. How many do you take from the 5?', 'ढेर 5 और 2 हैं। 5 वाले ढेर से कितने उठाओगे?'), 5 - 2, [2, 5], 0, T('Take 3, so both piles have 2.', '3 उठाओ, ताकि दोनों ढेरों में 2 बचें।')),
    ),
  ],
};

const nine: Lesson = {
  id: 'c5-maths-ch1-nine',
  section: 'puzzles',
  title: T('Mira’s puzzle always ends at 9', 'मीरा की पहेली: अंत में 9'),
  steps: [
    step(
      'chain',
      T('Take 3 and 7. Make 73 and 37 and subtract: 36. Do the same with the digits of 36, and so on, until one digit is left: 9.', '3 और 7 लो। 73 और 37 बनाकर घटाओ: 36। फिर 36 के अंकों से यही करो, ऐसे ही आगे, जब तक एक अंक न बचे: 9।'),
      d => {
        const chain = nineChain(3, 7);
        let a = 3;
        let b = 7;
        chain.forEach((diff, i) => {
          const big = Math.max(a, b) * 10 + Math.min(a, b);
          const small = Math.min(a, b) * 10 + Math.max(a, b);
          d.text([160, 46 + i * 40], `${big} − ${small} = ${diff}`, { size: 20, role: diff < 10 ? 'accent' : 'ink', at: 0.3 + i * 1 });
          a = Math.floor(diff / 10);
          b = diff % 10;
        });
      },
      ['puzzle', 'subtraction', '9 nine'],
    ),
    step(
      'table',
      T('Look at Mira’s table. The answer is always 9 times the difference of the two digits.', 'मीरा की तालिका देखो। उत्तर हमेशा दोनों अंकों के अंतर का 9 गुना होता है।'),
      d => {
        const head: Bi[] = [T('Digits', 'अंक'), T('Digit gap', 'अंकों में अंतर'), T('Answer', 'उत्तर')];
        const xs = [24, 116, 208];
        head.forEach((h, i) => box(d, xs[i] ?? 0, 24, 88, 28, h, { at: 0.2, size: 12, role: 'primary' }));
        MIRA_TABLE.forEach(([a, b], r) => {
          const y = 56 + r * 32;
          box(d, xs[0] ?? 0, y, 88, 28, `${a}, ${b}`, { at: 0.6 + r * 0.8, size: 15 });
          box(d, xs[1] ?? 0, y, 88, 28, String(b - a), { at: 0.8 + r * 0.8, size: 15 });
          box(d, xs[2] ?? 0, y, 88, 28, `9 × ${b - a} = ${firstDiff(a, b)}`, { at: 1 + r * 0.8, size: 15, hot: true });
        });
      },
      ['puzzle', '9 nine', 'pattern'],
      askNum(T('Digits 2 and 5. What is 52 − 25?', 'अंक 2 और 5। 52 − 25 कितना है?'), firstDiff(2, 5), [33, 23], 1, T('The digits differ by 3, and 9 × 3 = 27.', 'अंकों में 3 का अंतर है, और 9 × 3 = 27।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Notes in a big amount, expanded form and regrouping (p. 13-15).

export const AMOUNTS = [7934, 65342] as const;
export const notesOf = (amount: number, value: number): number => Math.floor(amount / value);

const notes: Lesson = {
  id: 'c5-maths-ch1-notes',
  section: 'more',
  title: T('Notes in a big amount', 'बड़ी राशि में नोट'),
  steps: [
    step(
      'tens',
      T(`In ₹7,934 there are ${notesOf(7934, 10)} tens, so ${notesOf(7934, 10)} notes of ₹10, and ₹4 left. Cover the last digit to see it.`, `₹7,934 में ${notesOf(7934, 10)} दहाई हैं, तो ₹10 के ${notesOf(7934, 10)} नोट, और ₹4 बचते हैं। आख़िरी अंक ढककर देखो।`),
      d => {
        const s = '7934';
        s.split('').forEach((ch, k) => box(d, 92 + k * 34, 50, 30, 40, ch, { at: 0.2, size: 22 }));
        bracket(d, 92, 92 + 3 * 34 - 4, 100, T(`${notesOf(7934, 10)} notes of ₹10`, `₹10 के ${notesOf(7934, 10)} नोट`), { at: 1 });
        d.rect([92 + 3 * 34 - 2, 46], [92 + 4 * 34, 94], { role: 'accent', stroke: 3, dash: true, at: 0.8 });
        bracket(d, 92, 92 + 2 * 34 - 4, 150, T(`${notesOf(7934, 100)} notes of ₹100`, `₹100 के ${notesOf(7934, 100)} नोट`), { at: 2 });
        bracket(d, 92, 92 + 30, 194, T(`${notesOf(7934, 1000)} thousands`, `${notesOf(7934, 1000)} हजार`), { at: 3 });
      },
      ['10 ten', '100 hundred', 'thousands'],
    ),
    step(
      'five-hundreds',
      T(`Two ₹500 notes make ₹1,000. 7 thousands give 14 notes, and 934 has one more 500. So ₹7,934 has ${notesOf(7934, 500)} notes of ₹500.`, `₹500 के दो नोट मिलकर ₹1,000। 7 हजार से 14 नोट, और 934 में एक 500 और। तो ₹7,934 में ₹500 के ${notesOf(7934, 500)} नोट।`),
      d => {
        for (let i = 0; i < notesOf(7934, 500); i++) {
          const col = Math.floor(i / 2);
          const x = 8 + col * 38;
          const y = 40 + (i % 2) * 30;
          box(d, x, y, 34, 24, '500', { at: 0.3 + i * 0.2, size: 12, role: 'primary', hot: i === notesOf(7934, 500) - 1 });
          if (i % 2 === 1) d.text([x + 17, 116], '1,000', { size: 12, role: 'primary', at: 0.5 + i * 0.2 });
        }
        d.text([8 + 7 * 38 + 17, 116], '500', { size: 12, role: 'accent', at: 3.2 });
        d.text([160, 156], T('7 thousands: 7 × 2 = 14 notes of ₹500', '7 हजार: 7 × 2 = ₹500 के 14 नोट'), { size: 14, at: 3.5 });
        d.text([160, 184], T('934 has one more 500', '934 में एक 500 और'), { size: 14, at: 3.9 });
        equation(d, same(`14 + 1 = ${notesOf(7934, 500)}`), 4.4);
      },
      ['thousands', 'number'],
    ),
    step(
      'bigger',
      T(`In ₹65,342: ${g(notesOf(65342, 10))} notes of ₹10, ${notesOf(65342, 100)} of ₹100, ${notesOf(65342, 1000)} thousands and ${notesOf(65342, 500)} notes of ₹500.`, `₹65,342 में: ₹10 के ${g(notesOf(65342, 10))} नोट, ₹100 के ${notesOf(65342, 100)}, ${notesOf(65342, 1000)} हजार और ₹500 के ${notesOf(65342, 500)} नोट।`),
      d => {
        const rows: Array<[Bi, number]> = [
          [T('notes of ₹10', '₹10 के नोट'), notesOf(65342, 10)],
          [T('notes of ₹100', '₹100 के नोट'), notesOf(65342, 100)],
          [T('thousands', 'हजार'), notesOf(65342, 1000)],
          [T('notes of ₹500', '₹500 के नोट'), notesOf(65342, 500)],
        ];
        d.text([160, 40], '₹65,342', { size: 24, at: 0.2 });
        rows.forEach(([label, v], i) => {
          d.text([150, 82 + i * 32], label, { size: 15, anchor: 'end', at: 0.8 + i * 0.7 });
          d.text([200, 82 + i * 32], g(v), { size: 18, role: 'accent', at: 1 + i * 0.7 });
        });
      },
      ['100 hundred', 'thousands'],
      askNum(T('How many ₹100 notes are there in ₹65,342?', '₹65,342 में ₹100 के कितने नोट हैं?'), notesOf(65342, 100), [65, 6534], 2, T('Cover the last two digits: 653.', 'आख़िरी दो अंक ढक दो: 653।')),
    ),
  ],
};

export const EXPAND = [783, 8062, 23004, 70405] as const;
/** The book's regrouping sums: each row's parts add back to the number. */
export const REGROUP: ReadonlyArray<{ n: number; parts: ReadonlyArray<readonly [number, number]> }> = [
  { n: 983, parts: [[90, 10], [83, 1]] },
  { n: 607, parts: [[4, 100], [207, 1]] },
  { n: 5621, parts: [[4, 1000], [16, 100], [2, 10], [1, 1]] },
  { n: 7069, parts: [[5, 1000], [20, 100], [69, 1]] },
  { n: 43001, parts: [[3, 10000], [13, 1000], [0, 100], [1, 1]] },
];
const PLACE_OF: Record<number, Bi> = { 10000: T('TTh', 'द.ह.'), 1000: T('Th', 'ह.'), 100: T('H', 'सै.'), 10: T('T', 'द.'), 1: T('O', 'इ.') };
const partsText = (r: (typeof REGROUP)[number]): Bi => ({
  en: `${g(r.n)} = ${r.parts.map(([k, v]) => `${k} ${PLACE_OF[v]?.en ?? ''}`).join(' + ')}`,
  hi: `${g(r.n)} = ${r.parts.map(([k, v]) => `${k} ${PLACE_OF[v]?.hi ?? ''}`).join(' + ')}`,
});

const expandedForm: Lesson = {
  id: 'c5-maths-ch1-expanded',
  section: 'more',
  title: T('Expanded form and regrouping', 'विस्तारित रूप और पुनः समूहन'),
  steps: [
    step(
      'expand',
      T('In expanded form, write each digit with its place value and add. Places with 0 add nothing.', 'विस्तारित रूप में हर अंक को उसके स्थानीय मान के साथ लिखकर जोड़ो। 0 वाले स्थान कुछ नहीं जोड़ते।'),
      d => {
        EXPAND.forEach((n, i) => d.text([160, 50 + i * 40], `${g(n)} = ${expanded(n)}`, { size: 18, role: i === 0 ? 'primary' : 'ink', at: 0.3 + i * 1 }));
      },
      ['place value', 'number'],
      askNum(T('10,304 = 10,000 + 300 + ___', '10,304 = 10,000 + 300 + ___'), 4, [40, 3], 0, T('The ones digit is 4. The tens digit is 0.', 'इकाई का अंक 4 है। दहाई का अंक 0 है।')),
    ),
    step(
      'regroup',
      T('A number can be split in other ways too. 90 tens is 900, so 983 is 90 tens and 83 ones.', 'किसी संख्या को और तरीकों से भी बाँट सकते हैं। 90 दहाई यानी 900, तो 983 = 90 दहाई और 83 इकाई।'),
      d => {
        REGROUP.forEach((r, i) => d.text([160, 40 + i * 34], partsText(r), { size: 15, role: i === 0 ? 'primary' : 'ink', at: 0.3 + i * 0.9 }));
      },
      ['tens', 'hundreds'],
      askNum(T('68 = ___ tens + 18 ones', '68 = ___ दहाई + 18 इकाई'), (68 - 18) / 10, [6, 18], 1, T('68 − 18 = 50, and 50 is 5 tens.', '68 − 18 = 50, और 50 यानी 5 दहाई।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The King's horses (p. 15-16). Our own arrangements; the stable is a ring of 4 x 4 rooms.

/** Horses in each room of the 4 x 4 ring (the middle four rooms are the empty yard). */
export type Stable = ReadonlyArray<readonly [number, number, number, number]>;
export const STABLE_20: Stable = [
  [0, 2, 3, 0],
  [3, 0, 0, 2],
  [2, 0, 0, 3],
  [0, 3, 2, 0],
];
export const STABLE_19: Stable = [
  [0, 2, 2, 1],
  [2, 0, 0, 1],
  [3, 0, 0, 3],
  [0, 3, 2, 0],
];
export const STABLE_18: Stable = [
  [1, 2, 2, 0],
  [3, 0, 0, 2],
  [1, 0, 0, 2],
  [0, 1, 3, 1],
];
export const STABLE_10: Stable = [
  [3, 0, 0, 2],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [2, 0, 0, 3],
];
const at = (s: Stable, r: number, c: number): number => s[r]?.[c] ?? 0;
export const horsesIn = (s: Stable): number => s.reduce((t, row) => t + row.reduce((a, b) => a + b, 0), 0);
export const sideCounts = (s: Stable): number[] => [
  [0, 1, 2, 3].reduce((t, c) => t + at(s, 0, c), 0),
  [0, 1, 2, 3].reduce((t, r) => t + at(s, r, 3), 0),
  [0, 1, 2, 3].reduce((t, c) => t + at(s, 3, c), 0),
  [0, 1, 2, 3].reduce((t, r) => t + at(s, r, 0), 0),
];
/** The fewest horses that still show `perSide` on every side: each side's count adds the corner rooms again. */
export function fewestHorses(perSide: number): number {
  let best = Infinity;
  for (let a = 0; a <= perSide; a++)
    for (let b = 0; a + b <= perSide; b++)
      for (let c = 0; b + c <= perSide; c++)
        for (let dd = 0; c + dd <= perSide && dd + a <= perSide; dd++) best = Math.min(best, 4 * perSide - (a + b + c + dd));
  return best;
}

const ROOM = 34;
const SX = 92;
const SY = 34;
const OFFS: Record<number, Pt[]> = {
  1: [[0, 0]],
  2: [[-7, 0], [7, 0]],
  3: [[-8, -6], [8, -6], [0, 7]],
  4: [[-7, -7], [7, -7], [-7, 7], [7, 7]],
  5: [[-8, -8], [8, -8], [0, 0], [-8, 8], [8, 8]],
};

function stable(d: Draw, s: Stable, at0: number, o: { sides?: boolean; corners?: boolean } = {}): void {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (r > 0 && r < 3 && c > 0 && c < 3) continue;
      const x = SX + c * ROOM;
      const y = SY + r * ROOM;
      const corner = (r === 0 || r === 3) && (c === 0 || c === 3);
      d.rect([x, y], [x + ROOM, y + ROOM], { role: corner && o.corners ? 'accent' : 'ink', stroke: corner && o.corners ? 3 : 1.5, fill: corner && o.corners ? 'glow' : undefined, fillOpacity: 0.3, at: at0, dur: 0.3 });
      (OFFS[at(s, r, c)] ?? []).forEach(([dx, dy], k) => blob(d, [x + ROOM / 2 + dx, y + ROOM / 2 + dy], 5, { at: at0 + 0.4 + k * 0.05 }));
    }
  }
  if (o.sides) {
    const n = sideCounts(s);
    const right = SX + 4 * ROOM;
    const bottom = SY + 4 * ROOM;
    d.text([SX + 2 * ROOM, SY - 8], String(n[0]), { size: 16, role: 'primary', at: at0 + 1 });
    d.text([right + 14, SY + 2 * ROOM + 6], String(n[1]), { size: 16, role: 'primary', at: at0 + 1.3 });
    d.text([SX + 2 * ROOM, bottom + 20], String(n[2]), { size: 16, role: 'primary', at: at0 + 1.6 });
    d.text([SX - 14, SY + 2 * ROOM + 6], String(n[3]), { size: 16, role: 'primary', at: at0 + 1.9 });
  }
}

const horses: Lesson = {
  id: 'c5-maths-ch1-horses',
  section: 'horses',
  title: T('The King’s horses', 'राजा के घोड़े'),
  steps: [
    step(
      'twenty',
      T(`The king has ${horsesIn(STABLE_20)} horses in a square stable. Count the horses along each side: 5 on every side.`, `राजा के पास वर्गाकार अस्तबल में ${horsesIn(STABLE_20)} घोड़े हैं। हर ओर के घोड़े गिनो: हर ओर 5।`),
      d => {
        stable(d, STABLE_20, 0.2, { sides: true });
      },
      ['king', 'horse', 'stable', 'side'],
    ),
    step(
      'nineteen',
      T(`A thief steals one horse. The caretaker moves the rest. Each side still shows ${sideCounts(STABLE_19)[0]}, so the king thinks 5 × 4 = 20.`, `एक चोर एक घोड़ा चुरा लेता है। अश्वपाल बाकी घोड़ों को इधर-उधर करता है। हर ओर अब भी ${sideCounts(STABLE_19)[0]}, तो राजा सोचता है 5 × 4 = 20।`),
      d => {
        stable(d, STABLE_19, 0.2, { sides: true, corners: true });
        equation(d, T(`count one by one: ${horsesIn(STABLE_19)}`, `एक-एक कर गिनो: ${horsesIn(STABLE_19)}`), 3);
      },
      ['thief', 'caretaker', 'horse'],
      askNum(T('How many horses are really in the stable?', 'अस्तबल में सच में कितने घोड़े हैं?'), horsesIn(STABLE_19), [20, 16], 1, T('A horse in a corner room is counted on two sides.', 'कोने के कमरे का घोड़ा दो ओर गिना जाता है।')),
    ),
    step(
      'eighteen',
      T(`Another horse goes. With ${horsesIn(STABLE_18)} horses, more of them stand in the corners, and each side still shows 5.`, `एक और घोड़ा गया। ${horsesIn(STABLE_18)} घोड़ों में से अब और घोड़े कोनों में हैं, और हर ओर अब भी 5 दिखते हैं।`),
      d => {
        stable(d, STABLE_18, 0.2, { sides: true, corners: true });
      },
      ['horse', 'side'],
    ),
    step(
      'fewest',
      T(`With every horse in a corner, just ${fewestHorses(5)} horses show 5 on each side. So the thief could take ${horsesIn(STABLE_18) - fewestHorses(5)} more before the trick fails.`, `सभी घोड़े कोनों में हों, तो सिर्फ़ ${fewestHorses(5)} घोड़ों से हर ओर 5 दिखते हैं। तो चोर ${horsesIn(STABLE_18) - fewestHorses(5)} घोड़े और ले जा सकता है।`),
      d => {
        stable(d, STABLE_10, 0.2, { sides: true, corners: true });
        equation(d, T(`${horsesIn(STABLE_10)} horses, 5 on each side`, `${horsesIn(STABLE_10)} घोड़े, हर ओर 5`), 2.6);
      },
      ['horse', 'secret'],
      askNum(T('What is the fewest horses that still shows 5 on each side?', 'कम से कम कितने घोड़ों से हर ओर 5 दिख सकते हैं?'), fewestHorses(5), [12, 15], 2, T('Corner horses count twice, so 4 corners can show 20 with only 10.', 'कोने के घोड़े दो बार गिने जाते हैं, तो 10 घोड़े ही 20 जैसे दिखते हैं।')),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'large', title: T('Reading and writing large numbers', 'बड़ी संख्याओं को पढ़ना और लिखना'), ref: '1' },
  { id: 'nearest', title: T('Nearest tens, hundreds and thousands', 'निकटतम दहाई, सैकड़ा और हजार'), ref: '1' },
  { id: 'travel', title: T('Travelling, now and then', 'यात्रा — पहले और अब'), ref: '1' },
  { id: 'puzzles', title: T('Pastime mathematics', 'मनोरंजक गणित'), ref: '1' },
  { id: 'more', title: T('More with large numbers', 'बड़ी संख्याओं के साथ और'), ref: '1' },
  { id: 'horses', title: T('King’s horses', 'राजा के घोड़े'), ref: '1' },
];

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'maths',
  number: 1,
  topicId: 'class5.maths.1',
  title: chapterTitle(5, 'maths', 1),
  sections: SECTIONS,
  lessons: [tenThousand, tokens, names, patterns, compare, digitSwap, rabbit, travel, trip, river, pebbles, nine, notes, expandedForm, horses],
};
