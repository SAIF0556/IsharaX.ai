/**
 * Picture lessons for Class 4 Maths, chapter 13: The Transport Museum (परिवहन संग्रहालय). Book: Maths Mela, demm113.pdf /
 * dhmm113.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch13-`.
 * Test: __tests__/lineart/class4/maths/chapter13.test.ts.
 *
 * Every product is split the way the book splits it (tens and ones, hundreds, halves to double) and every division is
 * a chain of easy take-aways, all worked out in code from the numbers the pictures draw. Hindi words are the Hindi
 * book's: दहाई, सौ (this chapter says "2 सौ", not सैकड़ा), गुणनफल, शेषफल, पहाड़ा, विभक्त करना, दुगुना, डिब्बा, खिलौना
 * रेलगाड़ी, टेम्पो ट्रैवलर, छोटी बस, सर्प नौका, बोरी, गुच्छा. Where the Hindi book renames a child each language keeps its
 * own book's name.
 */
import type { Draw } from '@/lineart/draw';
import { askAt, askNum, bi, box, dotArray, multiples, same, table } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Helpers.

/** Ten-rods: `n` rods of 10 small squares from (x, y); `joined` packs them into a block (10 rods = 1 hundred). */
function rods(d: Draw, x: number, y: number, n: number, o: { at: number; joined?: boolean; s?: number; role?: Role }): void {
  const s = o.s ?? 6;
  const pitch = o.joined ? s : s + 4;
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < 10; j++) d.rect([x + k * pitch, y + j * s], [x + k * pitch + s, y + (j + 1) * s], { role: o.role ?? 'ink', stroke: 1, fill: 'primary', fillOpacity: 0.25, at: o.at + k * 0.08, dur: 0.05 });
  }
}

/** A product split into parts: the grid of part products, as the book draws it. */
export function partProducts(rowParts: readonly number[], colParts: readonly number[]): number[][] {
  return rowParts.map(r => colParts.map(c => r * c));
}
const sumAll = (parts: number[][]): number => parts.reduce((s, row) => s + row.reduce((a, b) => a + b, 0), 0);

function grid(d: Draw, x: number, y: number, rowParts: readonly number[], colParts: readonly number[], at: number, w = 64): void {
  const g = partProducts(rowParts, colParts);
  table(d, x, y, [40, ...colParts.map(() => w)], 28, [[same('×'), ...colParts.map(c => same(c))], ...rowParts.map((r, i) => [same(r), ...(g[i] ?? []).map(v => same(v))])], { head: 1, size: 15, at, every: 0.4 });
}

/** A division done as a chain of easy take-aways (the book's way): rows of [groups, amount, left]. */
export function divideChain(total: number, size: number, groups: readonly number[]): { rows: Array<[number, number, number]>; quotient: number; remainder: number } {
  let left = total;
  const rows: Array<[number, number, number]> = [];
  groups.forEach(g => {
    left -= g * size;
    rows.push([g, g * size, left]);
  });
  return { rows, quotient: groups.reduce((s, g) => s + g, 0), remainder: left };
}

function chainTable(d: Draw, head: [Bi, Bi, Bi], total: number, size: number, groups: readonly number[], at: number): void {
  const c = divideChain(total, size, groups);
  table(d, 24, 22, [90, 90, 92], 26, [head, [null, null, same(total)], ...c.rows.map(([g, amt, left]) => [same(g), same(amt), same(left)])], { head: 1, size: 14, at, every: 0.5, hot: [[c.rows.length + 1, 2]] });
}

// ---------------------------------------------------------------------------------------------------
// Times-10 and the times-15 table (p. 184-187).

export const TENS = [2, 5, 8, 10] as const;

const times10: Lesson = {
  id: 'c4-maths-ch13-times-ten',
  section: 'tables',
  title: bi('Times 10', '10 का गुणा'),
  steps: [
    step(
      'rods',
      bi('2 × 10 is 2 tens, which is 20. 5 × 10 is 5 tens, 50. 8 × 10 is 8 tens, 80.', '2 × 10 यानी 2 दहाई, 20। 5 × 10 यानी 5 दहाई, 50। 8 × 10 यानी 8 दहाई, 80।'),
      d => {
        [2, 5, 8].forEach((n, i) => {
          const cx = [44, 140, 252][i] ?? 0;
          rods(d, cx - n * 5, 40, n, { at: 0.2 + i * 0.9 });
          d.text([cx, 128], `${n} × 10`, { size: 14, at: 0.5 + i * 0.9 });
          d.text([cx, 150], bi(`${n} tens`, `${n} दहाई`), { size: 13, role: 'primary', at: 0.7 + i * 0.9 });
          d.text([cx, 172], `= ${n * 10}`, { size: 15, role: 'primary', at: 0.8 + i * 0.9 });
        });
      },
      ['multiply', 'tens'],
      askNum(bi('8 × 10 = ?', '8 × 10 = ?'), 8 * 10, [18, 108], 1, bi('8 tens make 80.', '8 दहाई मिलकर 80।')),
    ),
    step(
      'hundred',
      bi(`10 × 10 is 10 tens. Put 10 rods together and you get 1 hundred: ${10 * 10}.`, `10 × 10 यानी 10 दहाई। 10 छड़ें साथ रखो तो 1 सौ बनता है: ${10 * 10}।`),
      d => {
        rods(d, 40, 50, 10, { at: 0.2 });
        d.text([70, 140], bi('10 tens', '10 दहाई'), { size: 13, at: 1.2 });
        d.text([150, 96], '=', { size: 22, at: 1.4 });
        rods(d, 190, 50, 10, { at: 1.6, joined: true });
        d.text([220, 140], bi('1 hundred = 100', '1 सौ = 100'), { size: 13, role: 'primary', at: 2.4 });
      },
      ['tens', 'hundreds'],
    ),
  ],
};

export const T15 = multiples(15, 10);
export const T5 = multiples(5, 10);

const times15: Lesson = {
  id: 'c4-maths-ch13-times-fifteen',
  section: 'tables',
  title: bi('Making the times-15 table', '15 का पहाड़ा बनाना'),
  steps: [
    step(
      'split',
      bi(`5 rows of 15 pebbles. Split each row into 10 and 5: 5 × 10 = 50 and 5 × 5 = 25, so 5 × 15 = ${5 * 15}.`, `15-15 कंकड़ों की 5 पंक्तियाँ। हर पंक्ति को 10 और 5 में बाँटो: 5 × 10 = 50 और 5 × 5 = 25, तो 5 × 15 = ${5 * 15}।`),
      d => {
        dotArray(d, 104, 80, 5, 10, 16, { at: 0.2, every: 0.01, r: 5 });
        dotArray(d, 256, 80, 5, 5, 16, { at: 1, every: 0.01, r: 5, role: 'accent', fill: true });
        d.line([212, 36], [212, 124], { role: 'accent', stroke: 2, dash: true, at: 1.4 });
        d.text([104, 148], `5 × 10 = ${5 * 10}`, { size: 15, at: 1.6 });
        d.text([256, 148], `5 × 5 = ${5 * 5}`, { size: 15, role: 'accent', at: 1.8 });
        d.text([160, 196], `5 × 15 = 50 + 25 = ${5 * 15}`, { size: 17, role: 'primary', at: 2.2 });
      },
      ['multiply', 'group'],
      askNum(bi('5 × 15 = 5 × 10 and 5 × 5. What is 5 × 15?', '5 × 15 = 5 × 10 और 5 × 5। 5 × 15 कितना है?'), 5 * 15, [55, 70], 2, bi('50 + 25 = 75.', '50 + 25 = 75।')),
    ),
    step(
      'compare',
      bi('Each line of the times-15 table is the times-5 line plus a times-10 line: 15 − 5 = 10, 30 − 10 = 20, 45 − 15 = 30.', '15 के पहाड़े की हर पंक्ति, 5 के पहाड़े की पंक्ति और 10 के पहाड़े की पंक्ति का जोड़ है: 15 − 5 = 10, 30 − 10 = 20।'),
      d => {
        table(
          d,
          30,
          8,
          [50, 70, 70, 70],
          20,
          [[same('n'), same('n × 5'), same('n × 15'), bi('difference', 'अंतर')], ...T15.map((v, i) => [same(i + 1), same(T5[i] ?? 0), same(v), same(v - (T5[i] ?? 0))])],
          { head: 1, size: 13, at: 0.2, every: 0.25 },
        );
      },
      ['pattern', 'multiply'],
      askNum(bi('4 × 5 = 20. What is 4 × 15?', '4 × 5 = 20। 4 × 15 कितना है?'), 4 * 15, [45, 50], 0, bi('4 × 15 = 4 × 5 + 4 × 10 = 20 + 40 = 60.', '4 × 15 = 4 × 5 + 4 × 10 = 20 + 40 = 60।')),
    ),
  ],
};

/** Tara's wheels: 3 rows (then 6 rows) of 14, split into two equal groups of 7. */
export const doubleHalf = (rows: number, n: number): number => 2 * (rows * (n / 2));

function wheels(d: Draw, rows: number, at: number): void {
  const gap = 18;
  const top = 110 - ((rows - 1) * gap) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < 14; c++) {
      const x = 160 + (c - 6.5) * gap + (c >= 7 ? 8 : -8);
      d.circle([x, top + r * gap], 6.5, { role: c >= 7 ? 'accent' : 'ink', stroke: 2, at: at + r * 0.15, dur: 0.1 });
      d.circle([x, top + r * gap], 1.5, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: at + r * 0.15, dur: 0.1 });
    }
  }
  d.line([160, top - 14], [160, top + (rows - 1) * gap + 14], { role: 'accent', stroke: 2, dash: true, at: at + 1 });
}

const doubling: Lesson = {
  id: 'c4-maths-ch13-split-double',
  section: 'tables',
  title: bi('Split in half, then double', 'आधा बाँटो, फिर दुगुना करो'),
  steps: [
    step(
      'three',
      bi(`Tara splits 3 rows of 14 wheels into two equal groups: 3 × 7 = 21 each. Double 21: 3 × 14 = ${doubleHalf(3, 14)}.`, `तारा 14-14 पहियों की 3 पंक्तियों को दो समान समूहों में बाँटती है: हर एक 3 × 7 = 21। 21 का दुगुना: 3 × 14 = ${doubleHalf(3, 14)}।`),
      d => {
        wheels(d, 3, 0.2);
        d.text([96, 170], `3 × 7 = ${3 * 7}`, { size: 15, at: 1.4 });
        d.text([224, 170], `3 × 7 = ${3 * 7}`, { size: 15, role: 'accent', at: 1.6 });
        d.text([160, 206], `21 + 21 = ${doubleHalf(3, 14)}`, { size: 17, role: 'primary', at: 2 });
      },
      ['wheel', 'double'],
    ),
    step(
      'six',
      bi(`6 × 14 is double 6 × 7: 42 + 42 = ${doubleHalf(6, 14)}. Any even number can be split in half and doubled back.`, `6 × 14, 6 × 7 का दुगुना है: 42 + 42 = ${doubleHalf(6, 14)}। किसी भी सम संख्या को आधा करके फिर दुगुना कर सकते हैं।`),
      d => {
        wheels(d, 6, 0.2);
        d.text([96, 186], `6 × 7 = ${6 * 7}`, { size: 15, at: 1.6 });
        d.text([224, 186], `6 × 7 = ${6 * 7}`, { size: 15, role: 'accent', at: 1.8 });
        d.text([160, 220], `42 + 42 = ${doubleHalf(6, 14)}`, { size: 17, role: 'primary', at: 2.2 });
      },
      ['double', 'equal'],
      askNum(bi('6 × 7 = 42. What is 6 × 14?', '6 × 7 = 42। 6 × 14 कितना है?'), doubleHalf(6, 14), [56, 48], 1, bi('14 is double 7, so 6 × 14 is double 42: 84.', '14, 7 का दुगुना है, तो 6 × 14, 42 का दुगुना: 84।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiples of 10 (p. 188-190).

export const TEMPO = { vans: 26, seats: 10 };
export const BUSES = { buses: 12, seats: 20 };

const tensLesson: Lesson = {
  id: 'c4-maths-ch13-groups-of-ten',
  section: 'tens',
  title: bi('Many groups of 10', '10 के कई समूह'),
  steps: [
    step(
      'fourteen',
      bi(`14 × 10 is 14 tens: 10 tens and 4 tens, which is 100 + 40 = ${14 * 10}.`, `14 × 10 यानी 14 दहाई: 10 दहाई और 4 दहाई, यानी 100 + 40 = ${14 * 10}।`),
      d => {
        rods(d, 40, 50, 10, { at: 0.2, joined: true });
        rods(d, 200, 50, 4, { at: 1.2 });
        d.text([70, 136], bi('10 tens = 100', '10 दहाई = 100'), { size: 13, at: 1 });
        d.text([218, 136], bi('4 tens = 40', '4 दहाई = 40'), { size: 13, at: 1.6 });
        d.text([160, 196], `14 × 10 = 100 + 40 = ${14 * 10}`, { size: 17, role: 'primary', at: 2.2 });
      },
      ['tens', 'multiply'],
    ),
    step(
      'tempo',
      bi(`A tempo traveller carries 10 people. 26 of them carry 26 tens: 20 tens + 6 tens = 200 + 60 = ${TEMPO.vans * TEMPO.seats}.`, `एक टेम्पो ट्रैवलर में 10 व्यक्ति। 26 टेम्पो ट्रैवलर में 26 दहाई: 20 दहाई + 6 दहाई = 200 + 60 = ${TEMPO.vans * TEMPO.seats}।`),
      d => {
        for (let k = 0; k < TEMPO.vans; k++) {
          const x = 20 + (k % 13) * 22;
          const y = 40 + Math.floor(k / 13) * 50;
          d.rect([x, y], [x + 18, y + 12], { role: 'ink', stroke: 1.5, fill: k < 20 ? 'tint' : 'primary', fillOpacity: k < 20 ? 0.9 : 0.3, at: 0.2 + k * 0.04, dur: 0.1 });
          d.text([x + 9, y + 26], '10', { size: 12, at: 0.3 + k * 0.04 });
        }
        d.text([160, 160], bi('20 tens + 6 tens', '20 दहाई + 6 दहाई'), { size: 15, at: 1.6 });
        d.text([160, 196], `26 × 10 = 200 + 60 = ${TEMPO.vans * TEMPO.seats}`, { size: 17, role: 'primary', at: 2 });
      },
      ['bus', 'people'],
      askNum(bi('19 × 10 = ?', '19 × 10 = ?'), 19 * 10, [109, 29], 0, bi('19 tens = 10 tens + 9 tens = 100 + 90 = 190.', '19 दहाई = 10 दहाई + 9 दहाई = 100 + 90 = 190।')),
    ),
    step(
      'twenty',
      bi(`12 small buses seat 20 each. 12 × 20 = 12 × 2 tens = 24 tens = ${BUSES.buses * BUSES.seats}. Or 10 × 20 and 2 × 20: 200 + 40.`, `12 छोटी बसों में 20-20 सीटें। 12 × 20 = 12 × 2 दहाई = 24 दहाई = ${BUSES.buses * BUSES.seats}। या 10 × 20 और 2 × 20: 200 + 40।`),
      d => {
        d.text([160, 50], `12 × 20 = 10 × 20 + 2 × 20 = 200 + 40 = ${BUSES.buses * BUSES.seats}`, { size: 14, at: 0.2 });
        d.text([160, 100], `12 × 20 = 12 × 10 + 12 × 10 = 120 + 120 = ${BUSES.buses * BUSES.seats}`, { size: 14, at: 1 });
        d.text([160, 150], bi(`12 × 20 = 12 × 2 tens = 24 tens = ${BUSES.buses * BUSES.seats}`, `12 × 20 = 12 × 2 दहाई = 24 दहाई = ${BUSES.buses * BUSES.seats}`), { size: 14, at: 1.8 });
        d.text([160, 206], bi('3 ways, 1 answer', '3 तरीके, 1 उत्तर'), { size: 16, role: 'primary', at: 2.6 });
      },
      ['bus', 'seat'],
      askNum(bi('13 × 30 = 13 × 3 tens. What is it?', '13 × 30 = 13 × 3 दहाई। यह कितना है?'), 13 * 30, [39, 330], 1, bi('13 × 3 = 39, so 39 tens = 390.', '13 × 3 = 39, तो 39 दहाई = 390।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A day at the Transport Museum (p. 190-197).

export const TOY_TRAIN = { coaches: 15, seats: 14 };
export const SCHOOL = { children: 324, groups: [10, 10, 1, 2] };
export const school = divideChain(SCHOOL.children, TOY_TRAIN.seats, SCHOOL.groups);

const toyTrain: Lesson = {
  id: 'c4-maths-ch13-toy-train',
  section: 'museum',
  title: bi('The toy train', 'खिलौना रेलगाड़ी'),
  steps: [
    step(
      'grid',
      bi(`15 coaches of 14 children: split 15 into 10 + 5 and 14 into 10 + 4. Add the 4 parts: 100 + 40 + 50 + 20 = ${TOY_TRAIN.coaches * TOY_TRAIN.seats}.`, `15 डिब्बे, हर एक में 14 बच्चे: 15 को 10 + 5 और 14 को 10 + 4 में बाँटो। 4 भाग जोड़ो: 100 + 40 + 50 + 20 = ${TOY_TRAIN.coaches * TOY_TRAIN.seats}।`),
      d => {
        grid(d, 70, 30, [10, 5], [10, 4], 0.2, 70);
        d.text([160, 160], `15 × 14 = 100 + 40 + 50 + 20 = ${sumAll(partProducts([10, 5], [10, 4]))}`, { size: 15, role: 'primary', at: 2.2 });
      },
      ['train', 'coach'],
      askNum(bi('How many children can sit in 15 coaches of 14?', '14-14 बच्चों वाले 15 डिब्बों में कितने बच्चे बैठ सकते हैं?'), TOY_TRAIN.coaches * TOY_TRAIN.seats, [150, 200], 2, bi('100 + 40 + 50 + 20 = 210.', '100 + 40 + 50 + 20 = 210।')),
    ),
    step(
      'coaches',
      bi(`324 children, 14 in a coach. Take away 10 coaches (140) twice, then 1 coach, then 2: ${school.quotient} coaches and ${school.remainder} children left.`, `324 बच्चे, एक डिब्बे में 14। 10 डिब्बे (140) दो बार घटाओ, फिर 1 डिब्बा, फिर 2: ${school.quotient} डिब्बे और ${school.remainder} बच्चे बचे।`),
      d => chainTable(d, [bi('coaches', 'डिब्बे'), bi('children', 'बच्चे'), bi('left', 'शेष')], SCHOOL.children, TOY_TRAIN.seats, SCHOOL.groups, 0.2),
      ['coach', 'divide'],
    ),
    step(
      'remainder',
      bi(`The ${school.remainder} children left over are the remainder. They still need a seat, so the school needs ${school.quotient + 1} coaches.`, `बचे हुए ${school.remainder} बच्चे शेषफल हैं। उन्हें भी सीट चाहिए, इसलिए विद्यालय को ${school.quotient + 1} डिब्बे चाहिए।`),
      d => {
        d.text([160, 60], `324 ÷ 14 = ${school.quotient}`, { size: 18, at: 0.2 });
        d.text([160, 90], bi(`remainder ${school.remainder}`, `शेषफल ${school.remainder}`), { size: 16, role: 'accent', at: 0.6 });
        for (let k = 0; k < school.remainder; k++) d.circle([150 + k * 20, 130], 7, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 1 + k * 0.2 });
        d.text([160, 186], `${school.quotient} + 1 = ${school.quotient + 1}`, { size: 17, role: 'primary', at: 1.6 });
      },
      ['remainder', 'seat'],
      askNum(bi('324 children, 14 in each coach. How many children are left after 23 full coaches?', '324 बच्चे, हर डिब्बे में 14। 23 भरे डिब्बों के बाद कितने बच्चे बचे?'), school.remainder, [4, 0], 0, bi('23 × 14 = 322, and 324 − 322 = 2.', '23 × 14 = 322, और 324 − 322 = 2।')),
    ),
  ],
};

export const HUNDREDS = [3, 10, 11, 20] as const;

const hundredsLesson: Lesson = {
  id: 'c4-maths-ch13-hundreds',
  section: 'tens',
  title: bi('Multiples of 100', '100 के गुणज'),
  steps: [
    step(
      'eleven',
      bi(`10 hundreds make 1000. 11 × 100 = 10 hundreds + 1 hundred = 1000 + 100 = ${11 * 100}.`, `10 सौ से 1000 बनता है। 11 × 100 = 10 सौ + 1 सौ = 1000 + 100 = ${11 * 100}।`),
      d => {
        for (let k = 0; k < 11; k++) box(d, 12 + k * 27, 80, 25, 30, '100', { size: 12, hot: k === 10, at: 0.2 + k * 0.15 });
        d.text([148, 140], bi('10 hundreds = 1000', '10 सौ = 1000'), { size: 14, at: 2 });
        d.text([160, 190], `11 × 100 = 1000 + 100 = ${11 * 100}`, { size: 17, role: 'primary', at: 2.4 });
      },
      ['hundreds', 'multiply'],
      askNum(bi('27 × 100 = 27 hundreds. What is it?', '27 × 100 = 27 सौ। यह कितना है?'), 27 * 100, [270, 2007], 1, bi('20 hundreds + 7 hundreds = 2000 + 700 = 2700.', '20 सौ + 7 सौ = 2000 + 700 = 2700।')),
    ),
    step(
      'two-hundred',
      bi(`11 × 200 = 11 × 2 hundreds = 22 hundreds = ${11 * 200}. Double the group size and the answer doubles.`, `11 × 200 = 11 × 2 सौ = 22 सौ = ${11 * 200}। समूह का माप दुगुना करो तो उत्तर भी दुगुना।`),
      d => {
        d.text([160, 50], `11 × 100 = ${11 * 100}`, { size: 16, at: 0.2 });
        d.text([160, 84], `11 × 200 = ${11 * 200}`, { size: 16, role: 'primary', at: 0.6 });
        d.text([160, 134], `22 × 100 = ${22 * 100}`, { size: 16, at: 1 });
        d.text([160, 168], `22 × 200 = ${22 * 200}`, { size: 16, role: 'primary', at: 1.4 });
        d.text([160, 214], bi('200 is double 100', '200, 100 का दुगुना है'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['double', 'hundreds'],
    ),
  ],
};

export const VANDE = { flights: 64, people: 152 };
export const BOATS = { people: 960, perBoat: 64, groups: [10, 5] };
export const boats = divideChain(BOATS.people, BOATS.perBoat, BOATS.groups);

const vande: Lesson = {
  id: 'c4-maths-ch13-flights',
  section: 'museum',
  title: bi('Flights home', 'घर वापसी की उड़ानें'),
  steps: [
    step(
      'grid',
      bi(`In one week, 64 flights carried 152 people each. Split 64 into 60 + 4 and 152 into 100 + 50 + 2.`, `एक सप्ताह में 64 उड़ानों में 152-152 व्यक्ति आए। 64 को 60 + 4 और 152 को 100 + 50 + 2 में बाँटो।`),
      d => {
        grid(d, 50, 30, [60, 4], [100, 50, 2], 0.2, 70);
        d.text([160, 160], `6400 + 3200 + 128 = ${sumAll(partProducts([60, 4], [100, 50, 2]))}`, { size: 16, role: 'primary', at: 2.6 });
      },
      ['aeroplane', 'flight'],
      askNum(bi('How many people travelled on 64 flights of 152?', '152-152 व्यक्तियों वाली 64 उड़ानों में कितने व्यक्ति आए?'), VANDE.flights * VANDE.people, [9628, 8728], 2, bi('6000 + 3000 + 120 + 400 + 200 + 8 = 9728.', '6000 + 3000 + 120 + 400 + 200 + 8 = 9728।')),
    ),
    step(
      'boats',
      bi(`960 people race snake boats, 64 to a boat. Take away 10 boats (640), then 5 boats (320): ${boats.quotient} boats, nothing left.`, `960 व्यक्ति सर्प नौका दौड़ में, एक नौका में 64। 10 नौकाएँ (640) घटाओ, फिर 5 (320): ${boats.quotient} नौकाएँ, कुछ शेष नहीं।`),
      d => chainTable(d, [bi('boats', 'नौकाएँ'), bi('people', 'व्यक्ति'), bi('left', 'शेष')], BOATS.people, BOATS.perBoat, BOATS.groups, 0.2),
      ['boat', 'divide'],
      askNum(bi('960 people, 64 in each boat. How many boats?', '960 व्यक्ति, हर नौका में 64। कितनी नौकाएँ?'), boats.quotient, [10, 16], 0, bi('10 boats take 640 and 5 boats take 320: 15 boats, remainder 0.', '10 नौकाओं में 640 और 5 में 320: 15 नौकाएँ, शेषफल 0।')),
    ),
  ],
};

export const RICE = [
  { kg: 60, sack: 10 },
  { kg: 600, sack: 10 },
  { kg: 600, sack: 100 },
] as const;
export const BANANAS = { bananas: 870, bunch: 10 };

const divide10: Lesson = {
  id: 'c4-maths-ch13-divide-ten-hundred',
  section: 'tens',
  title: bi('Dividing by 10 and 100', '10 और 100 से भाग'),
  steps: [
    step(
      'rice',
      bi('A farmer packs rice in 10 kg sacks. 60 kg fills 6 sacks and 600 kg fills 60. In 100 kg sacks, 600 kg fills 6.', 'किसान चावल 10 कि.ग्रा. की बोरियों में भरता है। 60 कि.ग्रा. से 6 बोरियाँ, 600 से 60। 100 कि.ग्रा. की बोरियों में 600 से 6।'),
      d => {
        RICE.forEach((r, i) => {
          const y = 50 + i * 56;
          d.text([30, y], bi(`${r.kg} kg in ${r.sack} kg sacks`, `${r.kg} कि.ग्रा., ${r.sack} कि.ग्रा. की बोरियाँ`), { size: 13, anchor: 'start', at: 0.2 + i * 0.8 });
          d.text([290, y], `${r.kg} ÷ ${r.sack} = ${r.kg / r.sack}`, { size: 15, role: 'primary', anchor: 'end', at: 0.5 + i * 0.8 });
        });
        d.text([160, 214], bi('÷ 10 takes one 0 away; ÷ 100 takes two', '÷ 10 से एक 0 हटता है; ÷ 100 से दो'), { size: 13, role: 'accent', at: 2.6 });
      },
      ['rice', 'divide'],
    ),
    step(
      'bananas',
      bi(`Manku the monkey sees 870 bananas in bunches of 10: 870 ÷ 10 = ${BANANAS.bananas / BANANAS.bunch} bunches.`, `मंकू बंदर 870 केले देखता है, 10-10 के गुच्छे: 870 ÷ 10 = ${BANANAS.bananas / BANANAS.bunch} गुच्छे।`),
      d => {
        rods(d, 30, 50, 10, { at: 0.2, role: 'accent' });
        d.text([75, 140], bi('1 bunch = 10', '1 गुच्छा = 10'), { size: 13, at: 1 });
        d.text([220, 90], '870 ÷ 10', { size: 18, at: 1.2 });
        d.text([220, 124], bi(`= ${BANANAS.bananas / BANANAS.bunch} bunches`, `= ${BANANAS.bananas / BANANAS.bunch} गुच्छे`), { size: 16, role: 'primary', at: 1.6 });
        d.text([160, 196], bi('87 tens = 870', '87 दहाई = 870'), { size: 15, role: 'accent', at: 2 });
      },
      ['monkey', 'banana'],
      askNum(bi('870 bananas in bunches of 10. How many bunches?', '870 केले, 10-10 के गुच्छे। कितने गुच्छे?'), BANANAS.bananas / BANANAS.bunch, [870, 8], 2, bi('870 is 87 tens, so 87 bunches.', '870 यानी 87 दहाई, तो 87 गुच्छे।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chinnu's coins and a pattern (p. 201).

export const TICKET = 750;
export const PAYERS = [
  { name: bi('Bujji', 'भुवन'), unit: 200, coin: false },
  { name: bi('Munna', 'मुन्ना'), unit: 50, coin: false },
  { name: bi('Balu', 'बलदेव'), unit: 20, coin: false },
  { name: bi('Chinnu', 'चिन्नू'), unit: 5, coin: true },
  { name: bi('Sansu', 'सिद्धार्थ'), unit: 2, coin: true },
] as const;
export const piecesFor = (unit: number): number => Math.ceil(TICKET / unit);
export const changeFor = (unit: number): number => piecesFor(unit) * unit - TICKET;

const coins: Lesson = {
  id: 'c4-maths-ch13-ticket',
  section: 'puzzles',
  title: bi("Chinnu's coins", 'चिन्नू के सिक्के'),
  steps: [
    step(
      'pieces',
      bi('A ticket costs ₹750. Each friend pays with one kind of note or coin. How many of each, and is there change?', 'टिकट ₹750 का है। हर मित्र एक ही तरह के नोट या सिक्के से देता है। कितने लगेंगे, और क्या कुछ वापस मिलेगा?'),
      d => {
        table(
          d,
          14,
          20,
          [86, 56, 72, 78],
          28,
          [[bi('friend', 'मित्र'), bi('pays in', 'किससे'), bi('how many', 'कितने'), bi('change', 'वापसी')], ...PAYERS.map(p => [p.name, same(`₹${p.unit}`), same(piecesFor(p.unit)), same(`₹${changeFor(p.unit)}`)])],
          { head: 1, size: 14, at: 0.2, every: 0.45, hot: PAYERS.map((p, i) => [i + 1, 3] as [number, number]).filter((_, i) => changeFor(PAYERS[i]?.unit ?? 1) === 0) },
        );
      },
      ['ticket', 'coin'],
    ),
    step(
      'balu',
      bi(`Balu pays in ₹20 notes. 37 notes make ₹740, ₹10 short, so he gives ${piecesFor(20)} notes and gets ₹${changeFor(20)} back.`, `बलदेव ₹20 के नोट देता है। 37 नोट ₹740, ₹10 कम, तो वह ${piecesFor(20)} नोट देता है और ₹${changeFor(20)} वापस पाता है।`),
      d => {
        d.text([160, 50], `37 × 20 = ${37 * 20}`, { size: 17, at: 0.2 });
        d.text([160, 80], bi(`₹${TICKET - 37 * 20} short`, `₹${TICKET - 37 * 20} कम`), { size: 14, role: 'accent', at: 0.6 });
        d.text([160, 130], `${piecesFor(20)} × 20 = ${piecesFor(20) * 20}`, { size: 17, at: 1 });
        d.text([160, 160], bi(`₹${changeFor(20)} back`, `₹${changeFor(20)} वापस`), { size: 14, role: 'primary', at: 1.4 });
        d.text([160, 210], bi(`Chinnu: 750 ÷ 5 = ${piecesFor(5)} coins, no change`, `चिन्नू: 750 ÷ 5 = ${piecesFor(5)} सिक्के, कुछ वापस नहीं`), { size: 14, at: 1.8 });
      },
      ['change', 'cashier'],
      askAt(bi('Who gets change back from the cashier?', 'खजांची से किसे पैसे वापस मिलेंगे?'), bi('Bujji and Balu', 'भुवन और बलदेव'), [bi('Munna and Chinnu', 'मुन्ना और चिन्नू'), bi('nobody', 'किसी को नहीं')], 0, bi('4 × ₹200 = ₹800 and 38 × ₹20 = ₹760 are more than ₹750.', '4 × ₹200 = ₹800 और 38 × ₹20 = ₹760, ₹750 से अधिक हैं।')),
    ),
  ],
};

/** 1x × 1y: 100 + 10 × (x + y) + x × y, which reads as the digits 1, x + y, x × y when both stay below 10. */
export const quick = (a: number, b: number): number => 100 + 10 * ((a % 10) + (b % 10)) + (a % 10) * (b % 10);
export const PATTERN = [
  [12, 13],
  [11, 14],
  [13, 13],
  [11, 12],
] as const;

const pattern: Lesson = {
  id: 'c4-maths-ch13-pattern',
  section: 'puzzles',
  title: bi('A pattern in the products', 'गुणनफल में एक पैटर्न'),
  steps: [
    step(
      'digits',
      bi('12 × 13 = 156: the digits are 1, then 2 + 3 = 5, then 2 × 3 = 6. 11 × 14 = 154 works the same way.', '12 × 13 = 156: अंक हैं 1, फिर 2 + 3 = 5, फिर 2 × 3 = 6। 11 × 14 = 154 भी ऐसे ही।'),
      d => {
        PATTERN.forEach(([a, b], i) => {
          const y = 40 + i * 44;
          d.text([60, y], `${a} × ${b}`, { size: 16, at: 0.2 + i * 0.6 });
          d.text([150, y], `1 | ${(a % 10) + (b % 10)} | ${(a % 10) * (b % 10)}`, { size: 15, role: 'accent', at: 0.4 + i * 0.6 });
          d.text([250, y], `= ${a * b}`, { size: 16, role: 'primary', at: 0.6 + i * 0.6 });
        });
        d.text([160, 222], bi('1 | add the ones | multiply the ones', '1 | इकाइयाँ जोड़ो | इकाइयाँ गुणा करो'), { size: 13, at: 2.8 });
      },
      ['pattern', 'product'],
      askNum(bi('Use the pattern: 12 × 14 = ?', 'पैटर्न से: 12 × 14 = ?'), 12 * 14, [148, 186], 1, bi('1, then 2 + 4 = 6, then 2 × 4 = 8: 168.', '1, फिर 2 + 4 = 6, फिर 2 × 4 = 8: 168।')),
    ),
    step(
      'why',
      bi('It works because 12 × 13 = 10 × 10 + 10 × 2 + 10 × 3 + 2 × 3 = 100 + 50 + 6. It breaks once a part reaches 10.', 'यह इसलिए होता है क्योंकि 12 × 13 = 10 × 10 + 10 × 2 + 10 × 3 + 2 × 3 = 100 + 50 + 6। कोई भाग 10 पहुँचे तो यह टूट जाता है।'),
      d => {
        grid(d, 90, 30, [10, 2], [10, 3], 0.2, 56);
        d.text([160, 160], `100 + 30 + 20 + 6 = ${quick(12, 13)}`, { size: 16, role: 'primary', at: 2 });
      },
      ['multiply', 'pattern'],
    ),
  ],
};

const sections: Section[] = [
  { id: 'tables', title: bi('Making tables', 'पहाड़े बनाना'), ref: '13' },
  { id: 'tens', title: bi('Tens and hundreds', 'दहाई और सौ'), ref: '13' },
  { id: 'museum', title: bi('A day at the museum', 'संग्रहालय में एक दिन'), ref: '13' },
  { id: 'puzzles', title: bi('Coins and patterns', 'सिक्के और पैटर्न'), ref: '13' },
];

export const CHAPTER_13: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 13,
  topicId: 'class4.maths.13',
  title: chapterTitle(4, 'maths', 13),
  sections,
  lessons: [times10, times15, doubling, tensLesson, hundredsLesson, divide10, toyTrain, vande, coins, pattern],
};
