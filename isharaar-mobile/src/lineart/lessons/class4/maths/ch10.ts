/**
 * Picture lessons for Class 4 Maths, chapter 10: Elephants, Tigers, and Leopards (हाथी, बाघ और तेंदुए). Book: Maths Mela,
 * demm110.pdf / dhmm110.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch10-`.
 * Test: __tests__/lineart/class4/maths/chapter10.test.ts.
 *
 * Hindi words are the Hindi book's: निम खेल, लक्षित संख्या, योग / योगफल, उलटकर जोड़ना, अनुमान, हजार / सैकड़ा / दहाई /
 * इकाई (ह. सै. द. इ.), पुनर्समूहित, अधिक / कम, जमा पर्ची, अनानास / अमरूद / संतरा / कृष्णा फल. Every sum and difference is
 * worked out in code from the same numbers the pictures use.
 */
import type { Draw } from '@/lineart/draw';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, askNum, bi, box, columnSum, hop, opChart, same, table } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const T = (n: number): string => String(n);

// ---------------------------------------------------------------------------------------------------
// The NIM game (p. 149-150): add 1 or 2 each turn; whoever reaches the target first wins.

export const NIM_TARGET = 10;
/** The totals to land on to be sure of winning: the target, then every 3 back from it. */
export const safeNumbers = (target: number): number[] => Array.from({ length: Math.floor(target / 3) + 1 }, (_, k) => target - 3 * k).filter(n => n >= 1).reverse();
/** With the other player on `total` and your turn: the 1 or 2 to add that lands on a safe number, or null if none. */
export function winningMove(total: number, target = NIM_TARGET): 1 | 2 | null {
  const safe = safeNumbers(target);
  if (safe.includes(total + 1)) return 1;
  if (safe.includes(total + 2)) return 2;
  return null;
}
/** One played game, both players adding (the totals after each turn). */
export const SAMPLE_GAME = [2, 3, 5, 7, 8, 10] as const;

/** A track of squares 0..target, safe squares marked with a thick edge and a triangle below. Returns square centres. */
function track(d: Draw, target: number, y: number, at: number, o: { safe?: boolean; w?: number } = {}): (n: number) => Pt {
  const w = o.w ?? Math.min(26, 286 / (target + 1));
  const x0 = 160 - (w * (target + 1)) / 2;
  const safe = o.safe ? safeNumbers(target) : [];
  for (let n = 0; n <= target; n++) {
    const hot = safe.includes(n);
    box(d, x0 + n * w, y, w, w, T(n), { at: at + n * 0.05, size: 13, hot });
    if (hot) d.poly([[x0 + n * w + w / 2, y + w + 4], [x0 + n * w + w / 2 - 5, y + w + 12], [x0 + n * w + w / 2 + 5, y + w + 12]], { role: 'accent', fill: 'accent', fillOpacity: 0.9, stroke: 1, at: at + 0.8, dur: 0.1 });
  }
  return n => [x0 + n * w + w / 2, y];
}

/** "other player is here": a word and an arrow under a square of the track. */
function otherMark(d: Draw, p: Pt, at: number): void {
  arrow(d, [p[0], 178], [p[0], 162], { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.text([p[0], 192], bi('other player', 'दूसरा खिलाड़ी'), { size: 12, at });
}

function safeLegend(d: Draw, y: number, at: number): void {
  d.poly([[120, y - 10], [115, y - 2], [125, y - 2]], { role: 'accent', fill: 'accent', fillOpacity: 0.9, stroke: 1, at, dur: 0.1 });
  d.text([132, y - 1], bi('safe number', 'सुरक्षित संख्या'), { size: 13, at, anchor: 'start' });
}

const nim: Lesson = {
  id: 'c4-maths-ch10-nim',
  section: 'games',
  title: bi('The NIM game', 'निम खेल'),
  steps: [
    step(
      'rules',
      bi('Two players take turns. Each adds 1 or 2 to the total. Whoever reaches 10 first wins.', 'दो खिलाड़ी बारी-बारी से खेलते हैं। हर एक योग में 1 या 2 जोड़ता है। जो पहले 10 पर पहुँचे, वह जीतता है।'),
      d => {
        const at = track(d, NIM_TARGET, 110, 0.1);
        let prev = 0;
        SAMPLE_GAME.forEach((n, i) => {
          hop(d, at(prev), at(n), { at: 1 + i * 0.5, label: `+${n - prev}`, height: 22, role: i % 2 === 0 ? 'primary' : 'accent' });
          prev = n;
        });
        d.text([160, 168], bi('player 1: 2, 5, 8', 'खिलाड़ी 1: 2, 5, 8'), { size: 14, role: 'primary', at: 4 });
        d.text([160, 190], bi('player 2: 3, 7, 10 (wins)', 'खिलाड़ी 2: 3, 7, 10 (जीता)'), { size: 14, role: 'accent', at: 4.3 });
      },
      ['game', 'add'],
    ),
    step(
      'win-from',
      bi('The other player reached 6. Add 1 to land on 7. Now they reach 8 or 9, and you reach 10.', 'दूसरा खिलाड़ी 6 पर पहुँचा। 1 जोड़कर 7 पर पहुँचो। अब वह 8 या 9 पर पहुँचेगा, और तुम 10 पर।'),
      d => {
        const at = track(d, NIM_TARGET, 120, 0.1, { safe: true });
        otherMark(d, at(6), 0.8);
        hop(d, at(6), at(7), { at: 1.2, label: '+1', height: 22 });
        hop(d, at(7), at(8), { at: 2, height: 14, role: 'accent' });
        hop(d, at(7), at(9), { at: 2.2, height: 30, role: 'accent' });
        hop(d, at(8), at(10), { at: 3, height: 40 });
        hop(d, at(9), at(10), { at: 3.2, height: 22 });
        safeLegend(d, 218, 3.6);
      },
      ['game', 'win'],
      askAt(bi('The other player reached 8. What do you add?', 'दूसरा खिलाड़ी 8 पर पहुँचा। तुम क्या जोड़ोगे?'), same(`+ ${winningMove(8) ?? 0}`), [same('+ 1')], 1, bi('8 + 2 = 10. You reach 10 first and win.', '8 + 2 = 10। तुम पहले 10 पर पहुँचकर जीतते हो।')),
    ),
    step(
      'trap',
      bi('The other player reached 7. If you add 1, they add 2. If you add 2, they add 1. They reach 10, not you.', 'दूसरा खिलाड़ी 7 पर पहुँचा। तुम 1 जोड़ो तो वह 2 जोड़ेगा। तुम 2 जोड़ो तो वह 1। 10 पर वह पहुँचेगा, तुम नहीं।'),
      d => {
        const at = track(d, NIM_TARGET, 120, 0.1, { safe: true });
        otherMark(d, at(7), 0.8);
        hop(d, at(7), at(8), { at: 1.2, height: 18 });
        hop(d, at(7), at(9), { at: 1.4, height: 40 });
        d.text([160, 40], bi('you add 1: 8, then they add 2: 10', 'तुम 1 जोड़ो: 8, फिर वह 2 जोड़े: 10'), { size: 13, at: 1.6 });
        d.text([160, 60], bi('you add 2: 9, then they add 1: 10', 'तुम 2 जोड़ो: 9, फिर वह 1 जोड़े: 10'), { size: 13, at: 2 });
        hop(d, at(8), at(10), { at: 2.2, height: 30, role: 'accent' });
        hop(d, at(9), at(10), { at: 2.4, height: 16, role: 'accent' });
        safeLegend(d, 218, 2.8);
      },
      ['game', 'win'],
    ),
    step(
      'safe',
      bi('Land on the safe numbers: count back 3 at a time from the target. For 10: 1, 4, 7. For 12: 3, 6, 9.', 'सुरक्षित संख्याओं पर पहुँचो: लक्षित संख्या से 3-3 पीछे गिनो। 10 के लिए: 1, 4, 7। 12 के लिए: 3, 6, 9।'),
      d => {
        table(
          d,
          40,
          40,
          [100, 140],
          36,
          [[bi('target', 'लक्षित संख्या'), bi('safe numbers', 'सुरक्षित संख्याएँ')], ...[10, 11, 12].map(t => [T(t), safeNumbers(t).slice(0, -1).join(', ')])],
          { at: 0.2, every: 0.7, head: 1, size: 15 },
        );
        d.text([160, 200], bi('each is 3 less than the next', 'हर एक अगली से 3 कम'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['number', 'win'],
      askNum(bi('Target 11. Which number should you land on just before 11?', 'लक्षित संख्या 11। 11 से ठीक पहले किस संख्या पर पहुँचना चाहिए?'), 11 - 3, [9, 10], 0, bi('From 8 the other adds 1 or 2 (9 or 10). Then you reach 11.', '8 से दूसरा 1 या 2 जोड़ेगा (9 या 10)। फिर तुम 11 पर पहुँचोगे।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The addition chart (p. 150-151).

const UPTO = 9;
const SPAN = Array.from({ length: UPTO + 1 }, (_, i) => i);
/** How many cells of the 0..9 addition chart hold n. */
export const timesInChart = (n: number): number => SPAN.flatMap(r => SPAN.map(c => r + c)).filter(v => v === n).length;
/** The book's red window: rows 5-6 and columns 5-6 of the chart. */
export const WINDOW = [
  [5 + 5, 5 + 6],
  [6 + 5, 6 + 6],
] as const;
const w = WINDOW;
export const windowSums = { rows: [w[0][0] + w[0][1], w[1][0] + w[1][1]], cols: [w[0][0] + w[1][0], w[0][1] + w[1][1]], diagonals: [w[0][0] + w[1][1], w[0][1] + w[1][0]] };
/** The blue window: rows 0-2 and columns 7-9. */
export const BLUE = [0, 1, 2].map(r => [7, 8, 9].map(c => r + c));

const additionChart: Lesson = {
  id: 'c4-maths-ch10-addition-chart',
  section: 'games',
  title: bi('The addition chart', 'योग सारणी'),
  steps: [
    step(
      'nines',
      bi(`Each square is row + column. 9 is in ${timesInChart(9)} squares: 0 + 9, 1 + 8 ... 9 + 0. Rows take turns: odd, even, odd.`, `हर खाना = पंक्ति + स्तंभ। 9, ${timesInChart(9)} खानों में है: 0 + 9, 1 + 8 ... 9 + 0। पंक्ति में सम, विषम बारी-बारी से आते हैं।`),
      d => opChart(d, 17, 20, '+', SPAN, SPAN, (r, c) => r + c, { at: 0.2, every: 0.12, mark: (r, c) => r + c === 9 }),
      ['chart', 'addition'],
      askNum(bi('How many squares of this chart hold 9?', 'इस सारणी के कितने खानों में 9 है?'), timesInChart(9), [9, 8], 2, bi('0 + 9, 1 + 8, 2 + 7 ... up to 9 + 0: ten squares.', '0 + 9, 1 + 8, 2 + 7 ... 9 + 0 तक: दस खाने।')),
    ),
    step(
      'window',
      bi(`In the window 10, 11, 11, 12: the rows make ${windowSums.rows.join(' and ')}, the columns too. Both diagonals make ${windowSums.diagonals[0]}.`, `खिड़की 10, 11, 11, 12 में: पंक्तियों का योग ${windowSums.rows.join(' और ')}, स्तंभों का भी। दोनों विकर्णों का योग ${windowSums.diagonals[0]}।`),
      d => {
        const c = table(d, 100, 50, [56, 56], 50, WINDOW.map(r => r.map(T)), { at: 0.2, every: 0.4, size: 22 });
        WINDOW.forEach((_, i) => d.text([240, (c[i]?.[0]?.[1] ?? 0) + 6], `= ${windowSums.rows[i]}`, { size: 16, role: 'primary', at: 1.2 + i * 0.3, anchor: 'start' }));
        [0, 1].forEach(j => d.text([c[1]?.[j]?.[0] ?? 0, 172], `${windowSums.cols[j]}`, { size: 16, role: 'primary', at: 2 + j * 0.3 }));
        arrow(d, [84, 34], [100, 50], { role: 'accent', stroke: 2.5, at: 2.8 });
        arrow(d, [228, 34], [212, 50], { role: 'accent', stroke: 2.5, at: 3 });
        d.text([160, 204], bi(`diagonals: 10 + 12 = ${windowSums.diagonals[0]}, 11 + 11 = ${windowSums.diagonals[1]}`, `विकर्ण: 10 + 12 = ${windowSums.diagonals[0]}, 11 + 11 = ${windowSums.diagonals[1]}`), { size: 14, role: 'accent', at: 3.2 });
      },
      ['sum', 'pattern'],
    ),
    step(
      'blue',
      bi('In the blue window, 9 is in the middle. Numbers across the middle add to 18: 7 + 11, 8 + 10, 9 + 9.', 'नीली खिड़की के बीच में 9 है। बीच के आर-पार की संख्याओं का योग 18: 7 + 11, 8 + 10, 9 + 9।'),
      d => {
        const c = table(d, 85, 40, [50, 50, 50], 44, BLUE.map(r => r.map(T)), { at: 0.2, every: 0.4, size: 20, hot: [[1, 1]] });
        const mid = c[1]?.[1] ?? [160, 106];
        d.text([mid[0], 186 - 20], bi('9 in the middle', 'बीच में 9'), { size: 14, role: 'accent', at: 1.4 });
        d.text([160, 196], bi('7 + 11 = 8 + 10 = 9 + 9 = 18', '7 + 11 = 8 + 10 = 9 + 9 = 18'), { size: 16, role: 'primary', at: 3 });
      },
      ['pattern', 'sum'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Reverse and add; counting on (p. 151).

export const reverse = (n: number): number => Number(String(n).split('').reverse().join(''));
/** 2-digit numbers (not ending in 0) that give `sum` when added to their reverse. */
export const reverseTo = (sum: number): number[] => Array.from({ length: 90 }, (_, i) => i + 10).filter(n => n % 10 !== 0 && n + reverse(n) === sum);
/** The smallest 3-digit sum a 2-digit number and its reverse can make. */
export const smallestThreeDigit = (): number => Math.min(...Array.from({ length: 90 }, (_, i) => i + 10).filter(n => n % 10 !== 0).map(n => n + reverse(n)).filter(s => s >= 100));
/** The book's counting-on row: from 7645 to 7745 in equal steps, with 7670 second. */
export const STEP_ROW = { first: 7645, second: 7670, last: 7745 } as const;
export const stepRow = (): number[] => {
  const gap = STEP_ROW.second - STEP_ROW.first;
  return Array.from({ length: (STEP_ROW.last - STEP_ROW.first) / gap + 1 }, (_, i) => STEP_ROW.first + i * gap);
};

const reverseAdd: Lesson = {
  id: 'c4-maths-ch10-reverse-add',
  section: 'games',
  title: bi('Reverse and add', 'उलटकर जोड़ो'),
  steps: [
    step(
      'reverse',
      bi(`Take 27 and reverse its digits: 72. Add them: ${27 + reverse(27)}. 14 gives ${14 + reverse(14)} and 35 gives ${35 + reverse(35)}.`, `27 लो और उसके अंक उलटो: 72। जोड़ो: ${27 + reverse(27)}। 14 से ${14 + reverse(14)} और 35 से ${35 + reverse(35)}।`),
      d => {
        [27, 14, 35].forEach((n, i) => {
          const y = 60 + i * 50;
          d.text([70, y], T(n), { size: 22, at: 0.2 + i * 0.8 });
          arrow(d, [92, y - 7], [128, y - 7], { role: 'accent', stroke: 2, at: 0.4 + i * 0.8 });
          d.text([150, y], T(reverse(n)), { size: 22, role: 'accent', at: 0.5 + i * 0.8 });
          d.text([246, y], `${n} + ${reverse(n)} = ${n + reverse(n)}`, { size: 16, role: 'primary', at: 0.7 + i * 0.8 });
        });
        d.text([160, 204], bi('every sum is in the 11 times table', 'हर योग 11 का गुणज है'), { size: 14, role: 'accent', at: 3 });
      },
      ['reverse', 'add'],
    ),
    step(
      'lists',
      bi(`Sum 55: ${reverseTo(55).join(', ')}. Sum 88: ${reverseTo(88).join(', ')}. The two digits add to 5 or to 8.`, `योग 55: ${reverseTo(55).join(', ')}। योग 88: ${reverseTo(88).join(', ')}। दोनों अंकों का योग 5 या 8।`),
      d => {
        table(d, 20, 50, [60, 220], 44, [[same('55'), same(reverseTo(55).join(', '))], [same('88'), same(reverseTo(88).join(', '))]], { at: 0.2, every: 0.8, size: 15 });
        d.text([160, 172], bi(`smallest 3-digit sum: 19 + 91 = ${smallestThreeDigit()}`, `सबसे छोटा 3-अंकीय योग: 19 + 91 = ${smallestThreeDigit()}`), { size: 15, role: 'accent', at: 2 });
      },
      ['reverse', 'sum'],
      askNum(bi('Which 3-digit sum is the smallest you can get?', 'सबसे छोटा 3-अंकीय योग कौन-सा मिल सकता है?'), smallestThreeDigit(), [100, 121], 1, bi('The digits must add to 10: 19 + 91 = 110, 28 + 82 = 110.', 'अंकों का योग 10 होना चाहिए: 19 + 91 = 110, 28 + 82 = 110।')),
    ),
    step(
      'count-on',
      bi(`7645, 7670 ... 7745: each number is ${STEP_ROW.second - STEP_ROW.first} more. The missing ones are ${stepRow().slice(2, -1).join(' and ')}.`, `7645, 7670 ... 7745: हर संख्या ${STEP_ROW.second - STEP_ROW.first} अधिक है। छूटी संख्याएँ ${stepRow().slice(2, -1).join(' और ')} हैं।`),
      d => {
        const row = stepRow();
        row.forEach((n, i) => {
          const missing = i > 1 && i < row.length - 1;
          box(d, 12 + i * 60, 90, 56, 40, T(n), { at: missing ? 2 + i * 0.4 : 0.2 + i * 0.2, size: 15, hot: missing });
          if (i > 0) d.text([12 + i * 60 - 2, 80], '+25', { size: 12, role: 'primary', at: 1.2 + i * 0.2 });
        });
      },
      ['pattern', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How many animals? (p. 152-156)

export const ELEPHANTS = { karnataka: 6049, kerala: 3054 } as const;
export const LEOPARDS = { gujarat: 1355, karnataka: 1131, madhyaPradesh: 1817 } as const;
export const TIGERS = { maharashtra: 444, mpMore: 341, ukMore: 116 } as const;
export const tigersMP = TIGERS.maharashtra + TIGERS.mpMore;
export const tigersUK = TIGERS.maharashtra + TIGERS.ukMore;
export const ASSAM = { elephants: 5719, moreThanMeghalaya: 3965 } as const;
export const LEOPARDS_2022 = { count: 8820, increase: 749 } as const;
/** Sum of each place without carrying (thousands first), as the book writes it before regrouping. */
export const placeSums = (nums: readonly number[]): number[] => [1000, 100, 10, 1].map(p => nums.reduce((s, n) => s + (Math.floor(n / p) % 10), 0));
const roundTo = (n: number, p: number): number => Math.round(n / p) * p;

const elephants: Lesson = {
  id: 'c4-maths-ch10-elephants',
  section: 'animals',
  title: bi('Elephants in two states', 'दो राज्यों के हाथी'),
  steps: [
    step(
      'estimate',
      bi(`Karnataka has 6049 elephants and Kerala 3054. First estimate: about ${roundTo(ELEPHANTS.karnataka, 1000)} + ${roundTo(ELEPHANTS.kerala, 1000)} = ${roundTo(ELEPHANTS.karnataka, 1000) + roundTo(ELEPHANTS.kerala, 1000)}.`, `कर्नाटक में 6049 और केरल में 3054 हाथी हैं। पहले अनुमान: लगभग ${roundTo(ELEPHANTS.karnataka, 1000)} + ${roundTo(ELEPHANTS.kerala, 1000)} = ${roundTo(ELEPHANTS.karnataka, 1000) + roundTo(ELEPHANTS.kerala, 1000)}।`),
      d => {
        box(d, 20, 50, 130, 60, bi('Karnataka 6049', 'कर्नाटक 6049'), { at: 0.2, size: 15, fill: 'tint' });
        box(d, 170, 50, 130, 60, bi('Kerala 3054', 'केरल 3054'), { at: 0.6, size: 15, fill: 'tint' });
        d.text([85, 140], bi('about 6000', 'लगभग 6000'), { size: 15, role: 'primary', at: 1.2 });
        d.text([235, 140], bi('about 3000', 'लगभग 3000'), { size: 15, role: 'primary', at: 1.4 });
        equation(d, bi('estimate: 6000 + 3000 = 9000', 'अनुमान: 6000 + 3000 = 9000'), 2);
      },
      ['elephant', 'state'],
    ),
    step(
      'add',
      bi(`Add by place: 9 Th + 9 T + 13 O. 13 ones = 1 ten 3 ones, 10 tens = 1 hundred. So ${ELEPHANTS.karnataka + ELEPHANTS.kerala} elephants.`, `स्थान के अनुसार जोड़ो: 9 ह. + 9 द. + 13 इ.। 13 इकाई = 1 दहाई 3 इकाई, 10 दहाई = 1 सैकड़ा। तो ${ELEPHANTS.karnataka + ELEPHANTS.kerala} हाथी।`),
      d => {
        columnSum(d, 14, 30, [ELEPHANTS.karnataka, ELEPHANTS.kerala], '+', { at: 0.2 });
        const s = placeSums([ELEPHANTS.karnataka, ELEPHANTS.kerala]);
        d.text([244, 70], bi(`${s[0]} Th + ${s[2]} T`, `${s[0]} ह. + ${s[2]} द.`), { size: 14, at: 2.8 });
        d.text([244, 92], bi(`+ ${s[3]} O`, `+ ${s[3]} इ.`), { size: 14, at: 2.9 });
        d.text([244, 124], bi('13 O = 1 T 3 O', '13 इ. = 1 द. 3 इ.'), { size: 13, role: 'accent', at: 3.2 });
        d.text([244, 146], bi('10 T = 1 H', '10 द. = 1 सै.'), { size: 13, role: 'accent', at: 3.4 });
        equation(d, same(`6049 + 3054 = ${ELEPHANTS.karnataka + ELEPHANTS.kerala}`), 4.4);
      },
      ['elephant', 'addition'],
      askNum(bi('How many elephants are in Karnataka and Kerala together?', 'कर्नाटक और केरल में कुल कितने हाथी हैं?'), ELEPHANTS.karnataka + ELEPHANTS.kerala, [9093, 9003], 2, bi('6049 + 3054 = 9103. Close to our estimate of 9000.', '6049 + 3054 = 9103। हमारे अनुमान 9000 के पास।')),
    ),
  ],
};

const leopards: Lesson = {
  id: 'c4-maths-ch10-leopards',
  section: 'animals',
  title: bi('Leopards in three states', 'तीन राज्यों के तेंदुए'),
  steps: [
    step(
      'three',
      bi('Gujarat has 1355 leopards, Karnataka 1131 and Madhya Pradesh 1817. Estimate: about 1000 + 1000 + 2000 = 4000.', 'गुजरात में 1355, कर्नाटक में 1131 और मध्य प्रदेश में 1817 तेंदुए। अनुमान: लगभग 1000 + 1000 + 2000 = 4000।'),
      d => {
        const list: Array<[Bi, number]> = [
          [bi('Gujarat', 'गुजरात'), LEOPARDS.gujarat],
          [bi('Karnataka', 'कर्नाटक'), LEOPARDS.karnataka],
          [bi('Madhya Pradesh', 'मध्य प्रदेश'), LEOPARDS.madhyaPradesh],
        ];
        table(d, 30, 40, [150, 70, 60], 36, list.map(([name, n]) => [name, T(n), bi(`~${roundTo(n, 1000)}`, `~${roundTo(n, 1000)}`)]), { at: 0.2, every: 0.6, size: 15 });
        equation(d, bi('estimate: about 4000', 'अनुमान: लगभग 4000'), 2.4);
      },
      ['state', 'total'],
    ),
    step(
      'add',
      bi(`By place: 3 Th + 12 H + 9 T + 13 O. Regroup the ones, the tens and the hundreds: ${LEOPARDS.gujarat + LEOPARDS.karnataka + LEOPARDS.madhyaPradesh} leopards.`, `स्थान के अनुसार: 3 ह. + 12 सै. + 9 द. + 13 इ.। इकाई, दहाई और सैकड़े पुनर्समूहित करो: ${LEOPARDS.gujarat + LEOPARDS.karnataka + LEOPARDS.madhyaPradesh} तेंदुए।`),
      d => {
        const nums = [LEOPARDS.gujarat, LEOPARDS.karnataka, LEOPARDS.madhyaPradesh];
        columnSum(d, 14, 20, nums, '+', { at: 0.2, rowH: 24 });
        const s = placeSums(nums);
        d.text([244, 70], bi(`${s[0]} Th + ${s[1]} H`, `${s[0]} ह. + ${s[1]} सै.`), { size: 14, at: 3 });
        d.text([244, 92], bi(`+ ${s[2]} T + ${s[3]} O`, `+ ${s[2]} द. + ${s[3]} इ.`), { size: 14, at: 3.1 });
        equation(d, same(`1355 + 1131 + 1817 = ${nums.reduce((a, b) => a + b, 0)}`), 4.6, { size: 17 });
      },
      ['addition', 'total'],
      askNum(bi('How many leopards are in the three states in all?', 'तीनों राज्यों में कुल कितने तेंदुए हैं?'), LEOPARDS.gujarat + LEOPARDS.karnataka + LEOPARDS.madhyaPradesh, [4203, 4313], 1, bi('13 ones, 10 tens and 13 hundreds are regrouped: 4303.', '13 इकाई, 10 दहाई और 13 सैकड़े पुनर्समूहित: 4303।')),
    ),
  ],
};

/** Bars from x 20: a base part and, if given, an extra dashed part after it, each with its number written inside. */
function bars(d: Draw, scale: number, rows: ReadonlyArray<{ name: Bi; base: number; extra?: number; role?: Role }>, y0: number, at: number): void {
  rows.forEach((r, i) => {
    const y = y0 + i * 46;
    const x0 = 100;
    const x1 = x0 + r.base * scale;
    d.text([94, y + 20], r.name, { size: 13, at: at + i * 0.6, anchor: 'end' });
    d.rect([x0, y], [x1, y + 30], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: at + i * 0.6, dur: 0.3 });
    d.text([(x0 + x1) / 2, y + 21], T(r.base), { size: 14, at: at + i * 0.6 + 0.2 });
    if (r.extra) {
      const x2 = x1 + r.extra * scale;
      d.rect([x1, y], [x2, y + 30], { role: r.role ?? 'accent', stroke: 2, dash: true, fill: r.role ?? 'accent', fillOpacity: 0.2, at: at + i * 0.6 + 0.3, dur: 0.3 });
      const narrow = x2 - x1 < 44;
      d.text([narrow ? x2 + 6 : (x1 + x2) / 2, y + 21], `+${r.extra}`, { size: 13, role: r.role ?? 'accent', at: at + i * 0.6 + 0.4, anchor: narrow ? 'start' : 'middle' });
    }
  });
}

const tigers: Lesson = {
  id: 'c4-maths-ch10-tigers',
  section: 'animals',
  title: bi('Tigers: more than Maharashtra', 'बाघ: महाराष्ट्र से अधिक'),
  steps: [
    step(
      'more',
      bi(`Maharashtra has 444 tigers. Madhya Pradesh has 341 more: ${tigersMP}. Uttarakhand has 116 more: ${tigersUK}.`, `महाराष्ट्र में 444 बाघ। मध्य प्रदेश में 341 अधिक: ${tigersMP}। उत्तराखंड में 116 अधिक: ${tigersUK}।`),
      d => {
        bars(
          d,
          0.24,
          [
            { name: bi('Maharashtra', 'महाराष्ट्र'), base: TIGERS.maharashtra },
            { name: bi('Madhya Pr.', 'म. प्रदेश'), base: TIGERS.maharashtra, extra: TIGERS.mpMore },
            { name: bi('Uttarakhand', 'उत्तराखंड'), base: TIGERS.maharashtra, extra: TIGERS.ukMore, role: 'primary' },
          ],
          40,
          0.2,
        );
        d.text([160, 190], same(`444 + 341 = ${tigersMP}`), { size: 15, at: 2.4 });
        d.text([160, 214], same(`444 + 116 = ${tigersUK}`), { size: 15, role: 'primary', at: 2.6 });
      },
      ['more', 'state'],
    ),
    step(
      'totals',
      bi(`Madhya Pradesh and Uttarakhand: ${tigersMP} + ${tigersUK} = ${tigersMP + tigersUK}. All three states: ${tigersMP + tigersUK} + 444 = ${tigersMP + tigersUK + TIGERS.maharashtra}.`, `मध्य प्रदेश और उत्तराखंड: ${tigersMP} + ${tigersUK} = ${tigersMP + tigersUK}। तीनों राज्य: ${tigersMP + tigersUK} + 444 = ${tigersMP + tigersUK + TIGERS.maharashtra}।`),
      d => {
        columnSum(d, 8, 30, [tigersMP, tigersUK], '+', { at: 0.2, w: 28 });
        columnSum(d, 168, 30, [tigersMP + tigersUK, TIGERS.maharashtra], '+', { at: 3.6, w: 28 });
      },
      ['total', 'addition'],
      askNum(bi('How many tigers are in the three states in all?', 'तीनों राज्यों में कुल कितने बाघ हैं?'), tigersMP + tigersUK + TIGERS.maharashtra, [1345, 1689], 2, bi('785 + 560 = 1345. 1345 + 444 = 1789.', '785 + 560 = 1345। 1345 + 444 = 1789।')),
    ),
  ],
};

const fewer: Lesson = {
  id: 'c4-maths-ch10-take-away',
  section: 'animals',
  title: bi('How many fewer?', 'कितने कम?'),
  steps: [
    step(
      'assam',
      bi(`Assam has 5719 elephants, 3965 more than Meghalaya. So Meghalaya has 5719 − 3965 = ${ASSAM.elephants - ASSAM.moreThanMeghalaya}.`, `असम में 5719 हाथी हैं, मेघालय से 3965 अधिक। तो मेघालय में 5719 − 3965 = ${ASSAM.elephants - ASSAM.moreThanMeghalaya}।`),
      d => {
        bars(
          d,
          0.03,
          [
            { name: bi('Assam', 'असम'), base: ASSAM.elephants - ASSAM.moreThanMeghalaya, extra: ASSAM.moreThanMeghalaya },
            { name: bi('Meghalaya', 'मेघालय'), base: ASSAM.elephants - ASSAM.moreThanMeghalaya },
          ],
          60,
          0.2,
        );
        d.text([160, 46], bi('Assam: 5719 in all', 'असम: कुल 5719'), { size: 14, at: 0.2 });
        d.text([160, 186], bi('Meghalaya = Assam − 3965', 'मेघालय = असम − 3965'), { size: 15, role: 'accent', at: 1.8 });
      },
      ['elephant', 'subtract'],
    ),
    step(
      'regroup',
      bi('9 − 5 = 4. 1 ten is less than 6 tens: regroup 1 hundred as 10 tens, 11 − 6 = 5. Then 16 − 9 = 7 and 4 − 3 = 1.', '9 − 5 = 4। 1 दहाई, 6 से कम है: 1 सैकड़ा = 10 दहाई, 11 − 6 = 5। फिर 16 − 9 = 7 और 4 − 3 = 1।'),
      d => {
        columnSum(d, 60, 30, [ASSAM.elephants, ASSAM.moreThanMeghalaya], '−', { at: 0.2, w: 34 });
        equation(d, same(`5719 − 3965 = ${ASSAM.elephants - ASSAM.moreThanMeghalaya}`), 4.4);
      },
      ['subtraction', 'hundreds'],
    ),
    step(
      'leopards-2018',
      bi(`In 2022 there were 8820 leopards, 749 more than in 2018. So in 2018: 8820 − 749 = ${LEOPARDS_2022.count - LEOPARDS_2022.increase}.`, `2022 में 8820 तेंदुए थे, 2018 से 749 अधिक। तो 2018 में: 8820 − 749 = ${LEOPARDS_2022.count - LEOPARDS_2022.increase}।`),
      d => {
        columnSum(d, 60, 30, [LEOPARDS_2022.count, LEOPARDS_2022.increase], '−', { at: 0.2, w: 34 });
        equation(d, same(`8820 − 749 = ${LEOPARDS_2022.count - LEOPARDS_2022.increase}`), 4.4);
      },
      ['subtraction', 'wildlife'],
      askNum(bi('How many leopards were there in 2018?', '2018 में कितने तेंदुए थे?'), LEOPARDS_2022.count - LEOPARDS_2022.increase, [9569, 8171], 0, bi('The number grew by 749, so take 749 away: 8820 − 749 = 8071.', 'संख्या 749 बढ़ी, तो 749 घटाओ: 8820 − 749 = 8071।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us do (p. 157-160).

export const VISITORS = { december: 8591, november: 6415, novMoreThanOct: 1587 } as const;
export const october = VISITORS.november - VISITORS.novMoreThanOct;
export const JUICE = { pineapple: 1348, guavaMore: 759, orangeMoreThanGuava: 1257, passion: 4781, orangeLessThanPassion: 1417 } as const;
export const guava = JUICE.pineapple + JUICE.guavaMore;
export const orange = guava + JUICE.orangeMoreThanGuava;
export const VEHICLES = { jeeps: 6304, busesMore: 253, tractorsLess: 5247, taxisMore: 1579 } as const;
export const buses = VEHICLES.jeeps + VEHICLES.busesMore;
export const tractors = buses - VEHICLES.tractorsLess;
export const taxis = tractors + VEHICLES.taxisMore;

const kaziranga: Lesson = {
  id: 'c4-maths-ch10-kaziranga',
  section: 'solve',
  title: bi('Visitors to Kaziranga', 'काजीरंगा के पर्यटक'),
  steps: [
    step(
      'board',
      bi(`The ticket board: 8591 visitors in December, 6415 in November. December had ${VISITORS.december - VISITORS.november} more.`, `टिकटघर का पट्ट: दिसंबर में 8591, नवंबर में 6415 पर्यटक। दिसंबर में ${VISITORS.december - VISITORS.november} अधिक आए।`),
      d => {
        table(d, 50, 40, [120, 100], 34, [[bi('month', 'माह'), bi('visitors', 'पर्यटक')], [bi('December', 'दिसंबर'), T(VISITORS.december)], [bi('November', 'नवंबर'), T(VISITORS.november)], [bi('October', 'अक्टूबर'), '?']], { at: 0.2, every: 0.5, head: 1, size: 15 });
        equation(d, same(`8591 − 6415 = ${VISITORS.december - VISITORS.november}`), 2.4);
      },
      ['ticket', 'month'],
    ),
    step(
      'october',
      bi(`November had 1587 more visitors than October. So October had 6415 − 1587 = ${october}.`, `नवंबर में अक्टूबर से 1587 अधिक पर्यटक थे। तो अक्टूबर में 6415 − 1587 = ${october}।`),
      d => {
        columnSum(d, 60, 30, [VISITORS.november, VISITORS.novMoreThanOct], '−', { at: 0.2, w: 34 });
        equation(d, bi(`October: ${october} visitors`, `अक्टूबर: ${october} पर्यटक`), 4.4);
      },
      ['october', 'subtract'],
      askNum(bi('How many visitors came in October?', 'अक्टूबर में कितने पर्यटक आए?'), october, [8002, 4838], 1, bi('November is 1587 more than October, so take 1587 away from 6415.', 'नवंबर, अक्टूबर से 1587 अधिक है, तो 6415 में से 1587 घटाओ।')),
    ),
  ],
};

const juice: Lesson = {
  id: 'c4-maths-ch10-juice',
  section: 'solve',
  title: bi('The juice factory', 'रस का उद्योग'),
  steps: [
    step(
      'guava',
      bi(`Pineapple: 1348 bottles. Guava is 759 more: ${guava}. Orange is 1257 more than guava: ${orange}.`, `अनानास: 1348 बोतलें। अमरूद 759 अधिक: ${guava}। संतरा, अमरूद से 1257 अधिक: ${orange}।`),
      d => {
        table(
          d,
          30,
          30,
          [120, 140],
          34,
          [
            [bi('juice', 'रस'), bi('bottles', 'बोतलें')],
            [bi('pineapple', 'अनानास'), T(JUICE.pineapple)],
            [bi('guava', 'अमरूद'), `1348 + 759 = ${guava}`],
            [bi('orange', 'संतरा'), `${guava} + 1257 = ${orange}`],
            [bi('passion fruit', 'कृष्णा फल'), T(JUICE.passion)],
          ],
          { at: 0.2, every: 0.6, head: 1, size: 14, hot: [[2, 1], [3, 1]] },
        );
      },
      ['juice', 'bottle'],
    ),
    step(
      'check',
      bi(`Check orange another way: 4781 − 1417 = ${JUICE.passion - JUICE.orangeLessThanPassion}. Guava and orange: ${guava + orange}, which is ${guava + orange - JUICE.passion} more than passion fruit.`, `संतरे को दूसरी तरह जाँचो: 4781 − 1417 = ${JUICE.passion - JUICE.orangeLessThanPassion}। अमरूद और संतरा: ${guava + orange}, कृष्णा फल से ${guava + orange - JUICE.passion} अधिक।`),
      d => {
        d.text([160, 50], same(`4781 − 1417 = ${JUICE.passion - JUICE.orangeLessThanPassion}`), { size: 18, at: 0.2 });
        d.text([160, 80], bi('the same as before', 'पहले जैसा ही'), { size: 14, role: 'primary', at: 0.8 });
        d.text([160, 130], same(`${guava} + ${orange} = ${guava + orange}`), { size: 18, at: 1.4 });
        d.text([160, 170], same(`${guava + orange} − 4781 = ${guava + orange - JUICE.passion}`), { size: 18, role: 'accent', at: 2.2 });
      },
      ['orange', 'compare'],
      askAt(bi('Guava and orange together, compared with passion fruit?', 'अमरूद और संतरा मिलकर, कृष्णा फल की तुलना में?'), bi('690 more', '690 अधिक'), [bi('690 less', '690 कम'), bi('the same', 'बराबर')], 0, bi('2107 + 3364 = 5471 and 5471 − 4781 = 690.', '2107 + 3364 = 5471 और 5471 − 4781 = 690।')),
    ),
  ],
};

const vehicles: Lesson = {
  id: 'c4-maths-ch10-vehicles',
  section: 'solve',
  title: bi('Vehicles in a town', 'नगर के वाहन'),
  steps: [
    step(
      'chain',
      bi(`Jeeps: 6304. Buses: 253 more = ${buses}. Tractors: 5247 fewer than buses = ${tractors}. Taxis: 1579 more than tractors = ${taxis}.`, `जीप: 6304। बसें: 253 अधिक = ${buses}। ट्रैक्टर: बसों से 5247 कम = ${tractors}। टैक्सी: ट्रैक्टरों से 1579 अधिक = ${taxis}।`),
      d => {
        const items: Array<[Bi, number]> = [
          [bi('jeeps', 'जीप'), VEHICLES.jeeps],
          [bi('buses', 'बसें'), buses],
          [bi('tractors', 'ट्रैक्टर'), tractors],
          [bi('taxis', 'टैक्सी'), taxis],
        ];
        const ops = [`+${VEHICLES.busesMore}`, `−${VEHICLES.tractorsLess}`, `+${VEHICLES.taxisMore}`];
        items.forEach(([name, n], i) => {
          const x = 8 + i * 78;
          box(d, x, 80, 70, 56, '', { at: 0.2 + i * 0.9, fill: 'tint' });
          d.text([x + 35, 102], name, { size: 13, at: 0.3 + i * 0.9 });
          d.text([x + 35, 126], T(n), { size: 16, role: 'primary', at: 0.5 + i * 0.9 });
          if (i < ops.length) {
            arrow(d, [x + 52, 70], [x + 96, 70], { role: 'accent', stroke: 2, at: 0.7 + i * 0.9 });
            d.text([x + 74, 60], ops[i] ?? '', { size: 13, role: 'accent', at: 0.8 + i * 0.9 });
          }
        });
      },
      ['bus', 'tractor'],
    ),
    step(
      'order',
      bi(`From fewest to most: tractors ${tractors}, taxis ${taxis}, jeeps ${VEHICLES.jeeps}, buses ${buses}.`, `सबसे कम से सबसे अधिक: ट्रैक्टर ${tractors}, टैक्सी ${taxis}, जीप ${VEHICLES.jeeps}, बसें ${buses}।`),
      d => {
        const sorted: Array<[Bi, number]> = (
          [
            [bi('jeeps', 'जीप'), VEHICLES.jeeps],
            [bi('buses', 'बसें'), buses],
            [bi('tractors', 'ट्रैक्टर'), tractors],
            [bi('taxis', 'टैक्सी'), taxis],
          ] as Array<[Bi, number]>
        ).sort((a, b) => a[1] - b[1]);
        sorted.forEach(([name, n], i) => {
          const h = n * 0.022;
          const x = 30 + i * 70;
          d.rect([x, 180 - h], [x + 50, 180], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 + i * 0.5, dur: 0.3 });
          d.text([x + 25, 172 - h], T(n), { size: 13, at: 0.4 + i * 0.5 });
          d.text([x + 25, 200], name, { size: 13, at: 0.4 + i * 0.5 });
        });
      },
      ['taxi', 'jeep'],
      askAt(bi('Which vehicle does the town have the fewest of?', 'नगर में कौन-सा वाहन सबसे कम है?'), bi('tractors', 'ट्रैक्टर'), [bi('taxis', 'टैक्सी'), bi('jeeps', 'जीप')], 2, bi('Tractors: 6557 − 5247 = 1310, the smallest number.', 'ट्रैक्टर: 6557 − 5247 = 1310, सबसे छोटी संख्या।')),
    ),
  ],
};

/** Notes and coins for a deposit slip: [value, how many]. Raju's is the book's; Rani's and Roja's are ours. */
export const SLIPS: Record<'raju' | 'rani' | 'roja', { amount: number; notes: ReadonlyArray<readonly [number, number]> }> = {
  raju: { amount: 2045, notes: [[500, 3], [100, 3], [50, 2], [10, 14], [5, 1], [2, 0], [1, 0]] },
  rani: { amount: 3578, notes: [[500, 7], [100, 0], [50, 1], [10, 2], [5, 1], [2, 1], [1, 1]] },
  roja: { amount: 1240, notes: [[500, 2], [100, 2], [50, 0], [10, 4], [5, 0], [2, 0], [1, 0]] },
};
export const slipTotal = (k: keyof typeof SLIPS): number => SLIPS[k].notes.reduce((s, [v, n]) => s + v * n, 0);

function slip(d: Draw, k: keyof typeof SLIPS, name: Bi, at: number): void {
  const s = SLIPS[k];
  d.text([20, 24], bi(`Deposit slip: ${name.en}, ₹${s.amount}`, `जमा पर्ची: ${name.hi}, ₹${s.amount}`), { size: 14, role: 'primary', at, anchor: 'start' });
  table(
    d,
    40,
    32,
    [80, 80, 90],
    20,
    [[bi('note / coin', 'नोट / सिक्का'), bi('how many', 'कितने'), bi('amount', 'राशि')], ...s.notes.map(([v, n]) => [`₹${v}`, T(n), T(v * n)]), [bi('total', 'कुल'), '', T(slipTotal(k))]],
    { at: at + 0.2, every: 0.3, head: 1, size: 13, hot: [[s.notes.length + 1, 2]] },
  );
}

const bank: Lesson = {
  id: 'c4-maths-ch10-deposit',
  section: 'solve',
  title: bi('The School Panchayat Bank', 'विद्यालय पंचायत बैंक'),
  steps: [
    step(
      'raju',
      bi(`Raju deposits ₹2045: three ₹500 notes, three ₹100, two ₹50, fourteen ₹10 and one ₹5 coin. Total ₹${slipTotal('raju')}.`, `राजू ₹2045 जमा करता है: ₹500 के तीन, ₹100 के तीन, ₹50 के दो, ₹10 के चौदह नोट और ₹5 का एक सिक्का। कुल ₹${slipTotal('raju')}।`),
      d => slip(d, 'raju', bi('Raju', 'राजू'), 0.1),
      ['deposit', 'slip'],
    ),
    step(
      'rani',
      bi(`Rani has ₹3578. One way: seven ₹500 notes make 3500; then 50 + 20 + 5 + 2 + 1. Total ₹${slipTotal('rani')}.`, `रानी के पास ₹3578। एक तरीका: ₹500 के सात नोट = 3500; फिर 50 + 20 + 5 + 2 + 1। कुल ₹${slipTotal('rani')}।`),
      d => slip(d, 'rani', bi('Rani', 'रानी'), 0.1),
      ['bank', 'coin'],
      askNum(bi('Roja deposits two ₹500, two ₹100 and four ₹10 notes. How much is that?', 'रोजा ₹500 के दो, ₹100 के दो और ₹10 के चार नोट जमा करती है। कितने रुपये?'), slipTotal('roja'), [1204, 1420], 2, bi('1000 + 200 + 40 = 1240.', '1000 + 200 + 40 = 1240।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Easy ways (p. 162).

export const EASY = [
  { a: 8787, op: '−', b: 99 },
  { a: 4596, op: '+', b: 104 },
  { a: 3459, op: '+', b: 21 },
  { a: 5010, op: '+', b: 95 },
  { a: 4990, op: '+', b: 310 },
  { a: 7844, op: '−', b: 15 },
  { a: 260, op: '+', b: 240 },
  { a: 1575, op: '−', b: 125 },
  { a: 3999, op: '+', b: 290 },
] as const;
export const easyAnswer = (e: (typeof EASY)[number]): number => (e.op === '+' ? e.a + e.b : e.a - e.b);
/** The book's comparisons, written left, right; the sign is worked out. */
export const COMPARE = [
  ['54 + 97', '54 + 90', 54 + 97, 54 + 90],
  ['84 − 68', '90 − 68', 84 - 68, 90 - 68],
  ['76 + 85', '80 + 86', 76 + 85, 80 + 86],
  ['73 − 54', '73 − 56', 73 - 54, 73 - 56],
] as const;
export const sign = (l: number, r: number): '<' | '=' | '>' => (l < r ? '<' : l > r ? '>' : '=');

const easy: Lesson = {
  id: 'c4-maths-ch10-easy-ways',
  section: 'easy',
  title: bi('Easy ways to add and subtract', 'जोड़ने-घटाने के सरल तरीके'),
  steps: [
    step(
      'ninety-nine',
      bi(`8787 − 99: take away 100, then add 1 back. 8787 − 100 = 8687, and 8687 + 1 = ${8787 - 99}.`, `8787 − 99: 100 घटाओ, फिर 1 जोड़ो। 8787 − 100 = 8687, और 8687 + 1 = ${8787 - 99}।`),
      d => {
        const spot: Record<number, number> = { 8687: 60, 8688: 130, 8787: 270 };
        const x = (v: number) => spot[v] ?? 0;
        d.line([20, 140], [300, 140], { role: 'ink', stroke: 2.5, at: 0.1 });
        [8687, 8688, 8787].forEach(v => {
          d.line([x(v), 134], [x(v), 146], { role: 'ink', stroke: 2, at: 0.2 });
          d.text([x(v), 164], T(v), { size: 13, at: 0.3 });
        });
        hop(d, [x(8787), 140], [x(8687), 140], { at: 0.8, label: '−100', height: 50, role: 'accent' });
        hop(d, [x(8687), 140], [x(8688), 140], { at: 1.8, height: 18 });
        d.text([(x(8687) + x(8688)) / 2, 188], '+1', { size: 14, role: 'primary', at: 2 });
        equation(d, same(`8787 − 99 = ${8787 - 99}`), 2.6);
      },
      ['subtract', 'add'],
    ),
    step(
      'round',
      bi('Make a round number first. 4596 + 4 = 4600, so 4596 + 104 = 4700. 3999 + 290 is 4000 + 290 − 1 = 4289.', 'पहले पूर्ण संख्या बनाओ। 4596 + 4 = 4600, तो 4596 + 104 = 4700। 3999 + 290 = 4000 + 290 − 1 = 4289।'),
      d => {
        table(
          d,
          20,
          30,
          [130, 150],
          32,
          EASY.slice(1, 6).map(e => [`${e.a} ${e.op} ${e.b}`, T(easyAnswer(e))]),
          { at: 0.2, every: 0.5, size: 15 },
        );
        d.text([160, 214], same(`3999 + 290 = ${3999 + 290}`), { size: 15, role: 'primary', at: 3 });
      },
      ['sum', 'number'],
      askNum(bi('What is 1575 − 125?', '1575 − 125 कितना है?'), 1575 - 125, [1550, 1350], 1, bi('1575 − 75 = 1500, then 1500 − 50 = 1450.', '1575 − 75 = 1500, फिर 1500 − 50 = 1450।')),
    ),
    step(
      'compare',
      bi('Compare without working out. 54 + 97 is more than 54 + 90. 73 − 54 is more than 73 − 56: less is taken away.', 'बिना हल किए तुलना करो। 54 + 97, 54 + 90 से अधिक है। 73 − 54, 73 − 56 से अधिक है: कम घटाया गया।'),
      d => {
        COMPARE.forEach(([l, r, lv, rv], i) => {
          const y = 40 + i * 44;
          box(d, 20, y, 110, 34, l, { at: 0.2 + i * 0.6, size: 15 });
          box(d, 140, y, 40, 34, sign(lv, rv), { at: 0.5 + i * 0.6, size: 18, hot: true });
          box(d, 190, y, 110, 34, r, { at: 0.2 + i * 0.6, size: 15 });
        });
      },
      ['compare', 'greater than'],
    ),
    step(
      'known',
      bi('Use what you know. 139 + 175 = 314, so 314 − 175 = 139. 354 + 167 = 521, so 354 + 168 = 522.', 'जो पता है उसका उपयोग करो। 139 + 175 = 314, तो 314 − 175 = 139। 354 + 167 = 521, तो 354 + 168 = 522।'),
      d => {
        const rows: Array<[string, string]> = [
          ['139 + 175 = 314', `314 − 175 = ${314 - 175}`],
          ['845 − 394 = 451', `845 − 395 = ${845 - 395}`],
          ['354 + 167 = 521', `354 + 168 = ${354 + 168}`],
          ['456 + 209 = 665', `446 + 219 = ${446 + 219}`],
        ];
        table(d, 14, 40, [146, 146], 36, rows, { at: 0.2, every: 0.6, size: 14, hot: [[0, 1], [1, 1], [2, 1], [3, 1]] });
      },
      ['equal', 'subtraction'],
      askNum(bi('456 + 209 = 665. What is 446 + 219?', '456 + 209 = 665। 446 + 219 कितना है?'), 446 + 219, [675, 655], 0, bi('10 less on one side and 10 more on the other: the sum stays 665.', 'एक ओर 10 कम और दूसरी ओर 10 अधिक: योग 665 ही रहता है।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'games', title: bi('Number games', 'संख्याओं के खेल'), ref: '10' },
  { id: 'animals', title: bi('How many animals?', 'कितने पशु हैं?'), ref: '10' },
  { id: 'solve', title: bi('Let us do', 'आइए करते हैं'), ref: '10' },
  { id: 'easy', title: bi('Easy ways', 'सरल तरीके'), ref: '10' },
];

export const CHAPTER_10: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 10,
  topicId: 'class4.maths.10',
  title: chapterTitle(4, 'maths', 10),
  sections,
  lessons: [nim, additionChart, reverseAdd, elephants, leopards, tigers, fewer, kaziranga, juice, vehicles, bank, easy],
};
