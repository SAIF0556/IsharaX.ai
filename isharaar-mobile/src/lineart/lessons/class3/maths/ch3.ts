/**
 * Picture lessons for Class 3 Maths, chapter 3: Double Century (दोहरा शतक). Book: Maths Mela, cemm103.pdf /
 * chmm103.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c3-maths-ch3-`.
 * Test: __tests__/lineart/class3/maths/chapter3.test.ts.
 *
 * Hindi words are the Hindi book's: बड़बोला मटका (talking pot), बंडल, तीलियाँ, गिनलड़ी, ताली / चुटकी / थपकी,
 * पत्थर, छलाँग, संख्या-रेखा, "100 और 1 मिलकर हुए 101".
 */
import type { Draw } from '@/lineart/draw';
import { arc, ground, person } from '@/lineart/gen/figures';
import { jump, markValue, numberLine } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, bi, box, bundle, ellipse, ginladi, marks, nameEn, nameHi, pipsOn, plate, same, sticksFor, sweet } from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Hundreds, tens and ones of a number. */
export const hto = (n: number) => ({ h: Math.floor(n / 100), t: Math.floor((n % 100) / 10), o: n % 10 });
export const numberNameBi = (n: number): Bi => ({ en: nameEn(n), hi: nameHi(n) });

// ---------------------------------------------------------------------------------------------------
// The story of our numbers (p. 16).

/** Oranges in our estimation picture: guess "about 20", then count. */
export const ORANGES = 21;
export const ESTIMATES = [5, 20, 50] as const;
export const nearest = (n: number, list: readonly number[]) => list.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));

const story: Lesson = {
  id: 'c3-maths-ch3-story',
  section: 'story',
  title: bi('The story of our numbers', 'संख्याओं की कहानी'),
  steps: [
    step(
      'marks',
      bi('Long ago, people kept count with marks. They made marks on cave walls and on tree bark.', 'बहुत पहले लोग चिह्नों से गिनती रखते थे। वे गुफा की दीवारों और पेड़ों की छाल पर चिह्न बनाते थे।'),
      d => {
        ground(d, 196);
        d.path(arc([96, 196], 80, 180, 360, 24, 120), { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.6, at: 0.2 });
        marks(d, 52, 130, 8, { at: 0.8, every: 0.15, h: 26, pitch: 9, gap: 14 });
        d.rect([232, 96], [258, 196], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8, at: 0.4 });
        d.circle([245, 70], 40, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at: 0.4 });
        for (let i = 0; i < 5; i++) {
          d.line([238, 120 + i * 12], [252, 120 + i * 12], { role: 'accent', stroke: 3, at: 2.2 + i * 0.2 });
        }
        d.text([96, 222], bi('cave wall', 'गुफा की दीवार'), { size: 14, role: 'primary', at: 1.2 });
        d.text([245, 222], bi('tree bark', 'पेड़ की छाल'), { size: 14, role: 'primary', at: 2.4 });
      },
      ['cave', 'tree', 'record'],
    ),
    step(
      'groups',
      bi('Later, people made groups of marks: groups of 5, and groups of 10.', 'बाद में लोग चिह्नों के समूह बनाने लगे: 5 के समूह और 10 के समूह।'),
      d => {
        d.text([20, 40], bi('groups of 5', '5 के समूह'), { size: 15, anchor: 'start', role: 'primary', at: 0.2 });
        marks(d, 30, 56, 20, { at: 0.4, every: 0.05, h: 30, pitch: 8, gap: 24 });
        d.text([20, 130], bi('groups of 10', '10 के समूह'), { size: 15, anchor: 'start', role: 'primary', at: 1.6 });
        marks(d, 30, 146, 20, { at: 1.8, every: 0.05, h: 30, pitch: 8, gap: 24, group: 10 });
      },
      ['group'],
    ),
    step(
      'symbols',
      bi('In India, people made ten symbols: 0 to 9. With them we can write any number, however big.', 'भारत में लोगों ने दस प्रतीक बनाए: 0 से 9 तक। इनसे हम कोई भी संख्या लिख सकते हैं, चाहे वह कितनी भी बड़ी हो।'),
      d => {
        for (let i = 0; i < 10; i++) {
          box(d, 22 + (i % 5) * 58, 30 + Math.floor(i / 5) * 62, 44, 48, String(i), { at: 0.2 + i * 0.25, size: 26, hot: i === 0 });
        }
        equation(d, same('7   70   700   7000'), 3);
      },
      ['digit', 'symbol', 'zero'],
      askAt(
        bi('How many symbols do we need to write every number?', 'सभी संख्याएँ लिखने के लिए कितने प्रतीक चाहिए?'),
        same(10),
        [same(9), same(100)],
        1,
        bi('Ten symbols, 0 to 9, are enough.', 'दस प्रतीक, 0 से 9 तक, काफ़ी हैं।'),
      ),
    ),
    step(
      'zero',
      bi('The symbol 0 means nothing. A plate with no laddoos has 0 laddoos.', 'प्रतीक 0 का अर्थ है "कुछ नहीं"। जिस थाली में कोई लड्डू नहीं, उसमें 0 लड्डू हैं।'),
      d => {
        plate(d, [90, 120], 54, { at: 0.2 });
        plate(d, [230, 120], 54, { at: 0.4 });
        const laddoos: Pt[] = [
          [214, 112],
          [246, 112],
          [230, 132],
        ];
        laddoos.forEach((c, i) => sweet(d, 'laddoo', c, 11, { at: 0.8 + i * 0.3 }));
        d.text([90, 200], same('0'), { size: 30, role: 'accent', at: 1.8 });
        d.text([230, 200], same('3'), { size: 30, role: 'primary', at: 1.8 });
      },
      ['zero'],
    ),
    step(
      'estimate',
      bi('Do not count one by one. Look and guess: about how many oranges are in the heap?', 'एक-एक करके मत गिनो। देखो और अनुमान लगाओ: ढेर में लगभग कितने संतरे हैं?'),
      d => {
        ground(d, 200);
        let k = 0;
        for (let r = 0; r < 6 && k < ORANGES; r++) {
          const inRow = 6 - r;
          for (let c = 0; c < inRow && k < ORANGES; c++, k++) {
            const cx = 160 - (inRow - 1) * 15 + c * 30;
            const cy = 186 - r * 26;
            d.circle([cx, cy], 13, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, at: 0.2 + k * 0.05 });
            d.line([cx, cy - 13], [cx + 3, cy - 17], { role: 'ink', stroke: 1.5, at: 0.2 + k * 0.05 });
          }
        }
      },
      ['orange'],
      askAt(
        bi('About how many oranges are there?', 'लगभग कितने संतरे हैं?'),
        bi(`About ${nearest(ORANGES, ESTIMATES)}`, `लगभग ${nearest(ORANGES, ESTIMATES)}`),
        ESTIMATES.filter(e => e !== nearest(ORANGES, ESTIMATES)).map(e => bi(`About ${e}`, `लगभग ${e}`)),
        1,
        bi(`There are ${ORANGES}. That is close to ${nearest(ORANGES, ESTIMATES)}.`, `${ORANGES} संतरे हैं। यह ${nearest(ORANGES, ESTIMATES)} के पास है।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The snakes and ladders board (p. 17): rows go left to right, then right to left; 100 is at the top left.

const CELL = { w: 24, h: 19.6, x: 40, y: 218 } as const;
export function boardCell(n: number): Pt {
  const r = Math.floor((n - 1) / 10);
  const k = (n - 1) % 10;
  const c = r % 2 === 0 ? k : 9 - k;
  return [CELL.x + c * CELL.w + CELL.w / 2, CELL.y - r * CELL.h - CELL.h / 2];
}
/** The book's snake from 25 down to 2, and the snake whose mouth is at 99 (its tail is ours). */
export const SNAKES: ReadonlyArray<{ head: number; tail: number }> = [
  { head: 25, tail: 2 },
  { head: 99, tail: 63 },
];
/** Our own ladder (the book's ladder from 13 is not clear on the page, so we do not use it). */
export const LADDER = { foot: 8, top: 31 } as const;
export const START_96 = 96;
export const dieToReach = (from: number, to: number) => to - from;

function snake(d: Draw, head: number, tail: number, at: number): void {
  // head and tail sit in the corners of their cells, so the numbers stay readable
  const a: Pt = [boardCell(head)[0] - 9, boardCell(head)[1] - 5];
  const b: Pt = [boardCell(tail)[0] + 9, boardCell(tail)[1] + 5];
  const n = 24;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = -(b[1] - a[1]) / len;
  const ny = (b[0] - a[0]) / len;
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const wave = Math.sin(t * Math.PI * 3) * 7;
    return [a[0] + (b[0] - a[0]) * t + nx * wave, a[1] + (b[1] - a[1]) * t + ny * wave];
  });
  d.path(pts, { role: 'accent', stroke: 3, at, dur: 0.8 });
  d.circle(a, 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 0.8, dur: 0.2 });
}

function ladder(d: Draw, foot: number, top: number, at: number): void {
  const a = boardCell(foot);
  const b = boardCell(top);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = (-(b[1] - a[1]) / len) * 5;
  const ny = ((b[0] - a[0]) / len) * 5;
  d.line([a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], { role: 'primary', stroke: 2.5, at });
  d.line([a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], { role: 'primary', stroke: 2.5, at });
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const p: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    d.line([p[0] + nx, p[1] + ny], [p[0] - nx, p[1] - ny], { role: 'primary', stroke: 2, at: at + 0.1 });
  }
}

function board(d: Draw, o: { at?: number; hot?: readonly number[] } = {}): void {
  const at = o.at ?? 0.1;
  for (let i = 0; i <= 10; i++) {
    d.line([CELL.x + i * CELL.w, CELL.y], [CELL.x + i * CELL.w, CELL.y - 10 * CELL.h], { role: 'grid', stroke: 1, at, dur: 0.3 });
    d.line([CELL.x, CELL.y - i * CELL.h], [CELL.x + 10 * CELL.w, CELL.y - i * CELL.h], { role: 'grid', stroke: 1, at, dur: 0.3 });
  }
  o.hot?.forEach(n => {
    const [x, y] = boardCell(n);
    d.rect([x - CELL.w / 2, y - CELL.h / 2], [x + CELL.w / 2, y + CELL.h / 2], { role: 'accent', stroke: 2.5, fill: 'glow', fillOpacity: 0.6, at: at + 0.2 });
  });
  ladder(d, LADDER.foot, LADDER.top, at + 0.2);
  SNAKES.forEach((s, i) => snake(d, s.head, s.tail, at + 0.2 + i * 0.3));
  for (let n = 1; n <= 100; n++) {
    const [x, y] = boardCell(n);
    d.text([x, y + 4.5], String(n), { size: 12, role: o.hot?.includes(n) ? 'accent' : 'ink', at: at + 0.2 });
  }
}

const boardLesson: Lesson = {
  id: 'c3-maths-ch3-board',
  section: 'board',
  title: bi('Snakes and ladders: 1 to 100', 'साँप-सीढ़ी: 1 से 100'),
  steps: [
    step(
      'rows',
      bi('The board has 1 to 100. The first row goes left to right. The next row comes back, right to left.', 'बोर्ड पर 1 से 100 तक हैं। पहली पंक्ति बाएँ से दाएँ चलती है। अगली पंक्ति दाएँ से बाएँ लौटती है।'),
      d => {
        board(d, { hot: [1, 10, 11, 20, 100] });
        d.text([20, CELL.y - 6], bi('start', 'आरंभ'), { size: 12, role: 'primary', at: 1 });
        d.text([20, CELL.y - 9.5 * CELL.h], bi('end', 'समाप्त'), { size: 12, role: 'primary', at: 1 });
      },
      ['board', 'game', 'snake', 'ladder'],
    ),
    step(
      'snake',
      bi(`Land on the snake’s head at ${SNAKES[0]?.head} and you slide down to its tail at ${SNAKES[0]?.tail}.`, `${SNAKES[0]?.head} पर साँप के सिर पर पहुँचे तो उसकी पूँछ ${SNAKES[0]?.tail} तक फिसल जाओगे।`),
      d => {
        board(d, { at: 0, hot: [SNAKES[0]?.head ?? 0, SNAKES[0]?.tail ?? 0] });
        const a = boardCell(SNAKES[0]?.head ?? 1);
        const b = boardCell(SNAKES[0]?.tail ?? 1);
        d.circle(a, 7, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 1, hideAt: 3, move: { at: 1.6, dur: 1.2, translate: [b[0] - a[0], b[1] - a[1]] } });
        d.circle(b, 7, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 3 });
      },
      ['snake', 'board'],
      askAt(
        bi(`You land on the snake at ${SNAKES[0]?.head}. Where do you end up?`, `आप ${SNAKES[0]?.head} वाले साँप पर पहुँचे। आप कहाँ पहुँचोगे?`),
        same(SNAKES[0]?.tail ?? 0),
        [same(15), same(52)],
        0,
        bi('The snake takes you down to its tail.', 'साँप आपको अपनी पूँछ तक नीचे ले जाता है।'),
      ),
    ),
    step(
      'die',
      bi(`You are on ${START_96}. The snake’s mouth is at ${SNAKES[1]?.head}. Count on: 97, 98, 99. A ${dieToReach(START_96, SNAKES[1]?.head ?? 0)} on the die takes you there.`, `आप ${START_96} पर हो। साँप का मुँह ${SNAKES[1]?.head} पर है। आगे गिनो: 97, 98, 99। पासे पर ${dieToReach(START_96, SNAKES[1]?.head ?? 0)} आने पर आप वहाँ पहुँचोगे।`),
      d => {
        board(d, { at: 0, hot: [START_96, SNAKES[1]?.head ?? 0] });
        for (let v = START_96; v < (SNAKES[1]?.head ?? 0); v++) {
          const a = boardCell(v);
          const b = boardCell(v + 1);
          d.path(
            Array.from({ length: 9 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / 8, a[1] - Math.sin((Math.PI * i) / 8) * 10] as Pt),
            { role: 'primary', stroke: 2.5, at: 1 + (v - START_96) * 0.6, dur: 0.5 },
          );
        }
        d.rect([290, 100], [314, 124], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: 2.8 });
        pipsOn(d, [[290, 100], [314, 100], [314, 124], [290, 124]], dieToReach(START_96, SNAKES[1]?.head ?? 0), { at: 3, r: 2.5 });
      },
      ['die', 'snake'],
      askAt(
        bi(`You are on ${START_96}. Which die number takes you to ${SNAKES[1]?.head}?`, `आप ${START_96} पर हो। पासे की कौन-सी संख्या आपको ${SNAKES[1]?.head} तक ले जाएगी?`),
        same(dieToReach(START_96, SNAKES[1]?.head ?? 0)),
        [same(2), same(4)],
        1,
        bi('96 and 3 more is 99.', '96 और 3 मिलकर 99।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The talking pot and 100 (pp. 18-19).

/** Bholu's numbers and the pot's answers (p. 18): the pot always shows one more. */
export const potSays = (n: number) => n + 1;
export const POT_ROUNDS = [42, 39, 63] as const;

function pot(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.circle([x, y], 28, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at });
  d.rect([x - 13, y - 40], [x + 13, y - 25], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at });
  d.poly(ellipse([x, y - 40], 17, 5), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
  d.circle([x - 9, y - 6], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.3 });
  d.circle([x + 9, y - 6], 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.3 });
  d.path(arc([x, y + 3], 10, 20, 160, 10, 6), { role: 'ink', stroke: 2.5, at: at + 0.3 });
}

/** Bholu's number, an arrow marked +1, and the pot's number, as one row of cards. */
function potRow(d: Draw, y: number, n: number, at: number): void {
  box(d, 62, y, 64, 32, String(n), { at, size: 20 });
  arrow(d, [134, y + 16], [188, y + 16], { role: 'primary', stroke: 2.5, at: at + 0.3 });
  d.text([161, y + 8], '+1', { size: 14, role: 'primary', at: at + 0.3 });
  box(d, 196, y, 64, 32, String(potSays(n)), { at: at + 0.6, size: 20, hot: true });
}

function potScene(d: Draw, rows: readonly number[]): void {
  ground(d, 200);
  person(d, { at: [28, 200], pose: 'point', look: 'boy', height: 76 });
  pot(d, [284, 168], 0.2);
  d.text([94, 22], bi('Bholu', 'भोलू'), { size: 14, role: 'primary', at: 0.2 });
  d.text([228, 22], bi('Pot', 'मटका'), { size: 14, role: 'primary', at: 0.2 });
  rows.forEach((n, i) => potRow(d, 32 + i * 42, n, 0.6 + i * 1));
}

const talkingPot: Lesson = {
  id: 'c3-maths-ch3-talking-pot',
  section: 'hundred',
  title: bi('The talking pot', 'बड़बोला मटका'),
  steps: [
    step(
      'one-more',
      bi('The talking pot always shows one more. Bholu shows 42. The pot shows 43.', 'बड़बोला मटका हमेशा एक अधिक बताता है। भोलू 42 दिखाता है। मटका 43 दिखाता है।'),
      d => potScene(d, POT_ROUNDS),
      ['next', 'more'],
    ),
    step(
      'hundred',
      bi('Bholu shows 99. The pot shows 100. One more than 99 is 100.', 'भोलू 99 दिखाता है। मटका 100 दिखाता है। 99 से एक अधिक 100 है।'),
      d => potScene(d, [99]),
      ['more', 'next'],
      askAt(
        bi('Bholu shows 89. What does the pot show?', 'भोलू 89 दिखाता है। मटका क्या दिखाएगा?'),
        same(potSays(89)),
        [same(88), same(99)],
        1,
        bi('The pot shows one more: 89 and 1 more is 90.', 'मटका एक अधिक बताता है: 89 और 1 मिलकर 90।'),
      ),
    ),
  ],
};

const tensLabels = (d: Draw, xs: readonly number[], y: number, at: number) =>
  xs.forEach((x, i) => d.text([x, y], String((i + 1) * 10), { size: 12, role: 'primary', at: at + i * 0.2 }));

const hundred: Lesson = {
  id: 'c3-maths-ch3-hundred',
  section: 'hundred',
  title: bi('What is 100?', '100 क्या है?'),
  steps: [
    step(
      'bundles',
      bi('Tie 10 sticks into a bundle of ten. 10 bundles of ten make 100 sticks.', '10 तीलियों का एक बंडल बनाओ। दस-दस के 10 बंडल मिलकर 100 तीलियाँ बनते हैं।'),
      d => {
        const xs: number[] = [];
        for (let i = 0; i < 10; i++) {
          bundle(d, 22 + i * 28, 60, 60, { at: 0.3 + i * 0.3 });
          xs.push(33 + i * 28);
        }
        tensLabels(d, xs, 142, 0.5);
        equation(d, bi('10 bundles of 10 = 100 sticks', 'दस-दस के 10 बंडल = 100 तीलियाँ'), 3.6);
      },
      ['stick', 'tens', 'century'],
    ),
    step(
      'bindis',
      bi('10 packets with 10 bindis each also make 100.', 'दस-दस बिंदियों वाले 10 पैकेट भी 100 बनाते हैं।'),
      d => {
        for (let p = 0; p < 10; p++) {
          const x = 22 + (p % 5) * 58;
          const y = 26 + Math.floor(p / 5) * 82;
          d.rect([x, y], [x + 46, y + 66], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.2 + p * 0.25 });
          for (let i = 0; i < 10; i++) {
            d.circle([x + 14 + (i % 2) * 18, y + 10 + Math.floor(i / 2) * 11.5], 3.6, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.3 + p * 0.25 });
          }
        }
        equation(d, bi('10 packets of 10 = 100 bindis', 'दस-दस के 10 पैकेट = 100 बिंदियाँ'), 3);
      },
      ['bindi'],
    ),
    step(
      'beads',
      bi('These beads are also 100. The beads change after every 10, so count the tens: 10, 20 ... 100.', 'ये मोती भी 100 हैं। हर 10 मोतियों के बाद मोती बदलते हैं, तो दहाइयाँ गिनो: 10, 20 ... 100।'),
      d => {
        ginladi(d, 24, 296, 80, 1, 50, { at: 0.2, r: 2.6 });
        ginladi(d, 24, 296, 160, 51, 100, { at: 0.8, r: 2.6 });
      },
      ['tens'],
      askAt(
        bi('How many tens make 100?', 'कितनी दहाइयाँ मिलकर 100 बनती हैं?'),
        same(10),
        [same(5), same(100)],
        0,
        bi('10, 20, 30 ... 100: that is 10 tens.', '10, 20, 30 ... 100: यह 10 दहाइयाँ हैं।'),
      ),
    ),
  ],
};

/** Ways of making 100 from the book (p. 19) and our flower petals. */
export const MAKE_100 = [
  [70, 30],
  [65, 35],
  [60, 40],
  [45, 55],
  [75, 25],
  [15, 85],
] as const;
export const PETALS = [
  [60, 40],
  [9, 91],
  [25, 75],
  [81, 19],
  [50, 50],
  [37, 63],
] as const;
export const partner = (a: number) => 100 - a;

const makeHundred: Lesson = {
  id: 'c3-maths-ch3-make-100',
  section: 'hundred',
  title: bi('Making 100', '100 बनाना'),
  steps: [
    step(
      'seventy',
      bi('Jump to 70. Then jump 30 more. You reach 100. So 70 and 30 make 100.', '70 तक छलाँग लगाओ। फिर 30 और। आप 100 पर पहुँचे। यानी 70 और 30 मिलकर 100।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 100, step: 10, y: 140, at: 0.1, size: 13 });
        jump(d, nl, 0, 70, { at: 0.8, label: '70', height: 40 });
        jump(d, nl, 70, 100, { at: 1.8, label: '30', role: 'accent' });
        equation(d, bi('70 and 30 make 100', '70 और 30 मिलकर 100'), 2.6);
      },
      ['jump', 'number line'],
    ),
    step(
      'bholu',
      bi('Bholu jumps to 65. Then he jumps 35 more and lands on 100.', 'भोलू 65 पर कूदता है। फिर वह 35 और कूदकर 100 पर पहुँचता है।'),
      d => {
        const nl = numberLine(d, { min: 0, max: 100, step: 10, y: 140, at: 0.1, size: 13 });
        jump(d, nl, 0, 65, { at: 0.8, label: '65', height: 40 });
        jump(d, nl, 65, 100, { at: 1.8, label: String(partner(65)), role: 'accent' });
        markValue(d, nl, 65, { at: 1.6 });
        equation(d, same(`65 + ${partner(65)} = 100`), 2.6);
      },
      ['jump', 'number line'],
    ),
    step(
      'pairs',
      bi('Each bar is 100 long. The two parts of a bar make 100 together.', 'हर पट्टी 100 लंबी है। एक पट्टी के दोनों भाग मिलकर 100 बनाते हैं।'),
      d => {
        MAKE_100.slice(2).forEach(([a, b], i) => {
          const y = 26 + i * 46;
          const x0 = 40;
          const w = 240;
          const xa = x0 + (w * a) / 100;
          d.rect([x0, y], [xa, y + 26], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.4, at: 0.3 + i * 0.6 });
          d.rect([xa, y], [x0 + w, y + 26], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.6 });
          d.text([(x0 + xa) / 2, y + 19], String(a), { size: 15, at: 0.4 + i * 0.6 });
          d.text([(xa + x0 + w) / 2, y + 19], String(b), { size: 15, role: 'accent', at: 0.6 + i * 0.6 });
        });
      },
      ['add'],
      askAt(
        bi('45 and how many make 100?', '45 और कितने मिलकर 100 बनते हैं?'),
        same(partner(45)),
        [same(45), same(65)],
        1,
        bi('45 and 55 make 100.', '45 और 55 मिलकर 100।'),
      ),
    ),
    step(
      'petals',
      bi('Each petal of this flower holds two numbers. They add up to 100, the number in the middle.', 'इस फूल की हर पंखुड़ी में दो संख्याएँ हैं। उनका जोड़ बीच वाली संख्या 100 है।'),
      d => {
        const c: Pt = [160, 116];
        PETALS.forEach(([a, b], i) => {
          const ang = (i * Math.PI * 2) / PETALS.length - Math.PI / 2;
          const p: Pt = [c[0] + Math.cos(ang) * 74, c[1] + Math.sin(ang) * 66];
          d.poly(ellipse(p, 42, 22), { role: 'primary', stroke: 2, fill: 'glow', fillOpacity: 0.35, at: 0.2 + i * 0.4 });
          d.text([p[0], p[1] + 5], `${a} + ${b}`, { size: 14, at: 0.4 + i * 0.4 });
        });
        d.circle(c, 24, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 2.8 });
        d.text([c[0], c[1] + 6], '100', { size: 17, role: 'accent', at: 2.9 });
      },
      ['flower'],
      askAt(
        bi('9 and how many make 100?', '9 और कितने मिलकर 100 बनते हैं?'),
        same(partner(9)),
        [same(81), same(19)],
        2,
        bi('9 and 91 make 100.', '9 और 91 मिलकर 100।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Beyond 100 (pp. 21-24).

/** Places hundreds, tens and ones labels under a sticks picture drawn from x. */
function htoLabels(d: Draw, n: number, x: number, y: number, at: number): void {
  const { h, t, o } = hto(n);
  const parts: Bi[] = [];
  if (h) {
    parts.push(bi(`${h} hundred`, `${h} सौ`));
  }
  parts.push(bi(`${t} ten${t === 1 ? '' : 's'}`, `${t} दहाई`));
  parts.push(bi(`${o} one${o === 1 ? '' : 's'}`, `${o} इकाई`));
  d.text([x, y], { en: parts.map(p => p.en).join(', '), hi: parts.map(p => p.hi).join(', ') }, { size: 15, anchor: 'start', role: 'primary', at });
}

const beyond: Lesson = {
  id: 'c3-maths-ch3-beyond-100',
  section: 'beyond',
  title: bi('Numbers after 100', '100 के आगे की संख्याएँ'),
  steps: [
    step(
      'hundred-and',
      bi('100 and 1 make 101. 100 and 2 make 102. 100 and 10 make 110.', '100 और 1 मिलकर 101। 100 और 2 मिलकर 102। 100 और 10 मिलकर 110।'),
      d => {
        [101, 102, 110].forEach((n, i) => {
          const y = 18 + i * 66;
          const right = sticksFor(d, n, 18, y, { at: 0.3 + i * 1, len: 44 });
          d.text([right + 14, y + 26], String(n), { size: 20, anchor: 'start', role: 'accent', at: 0.8 + i * 1 });
          d.text([right + 14, y + 46], numberNameBi(n), { size: 12, anchor: 'start', at: 0.9 + i * 1 });
        });
      },
      ['stick', 'hundreds'],
    ),
    step(
      'bundles',
      bi('Look at 123: 1 bundle of a hundred, 2 bundles of ten and 3 loose sticks.', '123 को देखो: सौ का 1 बंडल, दस के 2 बंडल और 3 खुली तीलियाँ।'),
      d => {
        sticksFor(d, 123, 70, 40, { at: 0.3, every: 0.3, len: 70 });
        htoLabels(d, 123, 40, 150, 1.8);
        equation(d, bi(`123: ${nameEn(123)}`, `123: ${nameHi(123)}`), 2.4, { size: 15 });
      },
      ['hundreds', 'tens', 'place value'],
      askAt(
        bi('1 hundred, 0 tens and 4 ones make which number?', '1 सौ, 0 दहाई और 4 इकाई से कौन-सी संख्या बनती है?'),
        same(104),
        [same(140), same(14)],
        0,
        bi('100 and 4 more is 104. There are no tens.', '100 और 4 मिलकर 104। कोई दहाई नहीं है।'),
      ),
    ),
    step(
      'line',
      bi('On this number line each small step is 1. Look for 112, 125, 137 and 149.', 'इस संख्या-रेखा पर हर छोटा कदम 1 है। 112, 125, 137 और 149 को खोजो।'),
      d => {
        const nl = numberLine(d, { min: 100, max: 150, step: 1, labelEvery: 10, y: 140, at: 0.1, size: 13, tickHeight: 6 });
        [112, 125, 137, 149].forEach((v, i) => markValue(d, nl, v, { at: 1 + i * 0.5, label: String(v), above: 18 + (i % 2) * 22 }));
      },
      ['number line'],
      askAt(
        bi('Which number comes just after 149?', '149 के ठीक बाद कौन-सी संख्या आती है?'),
        same(150),
        [same(148), same(140)],
        2,
        bi('One more than 149 is 150.', '149 से एक अधिक 150 है।'),
      ),
    ),
  ],
};

/** The clap, snap and pat game (p. 24), shown as hand pictures: a clap is 100, a snap 10, a pat 1. */
export const CLAP = 100;
export const SNAP = 10;
export const PAT = 1;
export const fromActions = (claps: number, snaps: number, pats: number) => claps * CLAP + snaps * SNAP + pats * PAT;

type Action = 'clap' | 'snap' | 'pat';
/** A small picture of a hand action, about 40 wide, centred on c. */
function action(d: Draw, kind: Action, c: Pt, at: number): void {
  const [x, y] = c;
  const o = { role: 'ink' as const, stroke: 2.2, fill: 'tint' as const, fillOpacity: 1, at };
  if (kind === 'clap') {
    d.line([x - 10, y + 14], [x - 22, y + 30], { role: 'ink', stroke: 6, at });
    d.line([x + 10, y + 14], [x + 22, y + 30], { role: 'ink', stroke: 6, at });
    d.poly(ellipse([x - 7, y], 7, 16).map(([px, py]) => [px + (py - y) * 0.25, py] as Pt), o);
    d.poly(ellipse([x + 7, y], 7, 16).map(([px, py]) => [px - (py - y) * 0.25, py] as Pt), o);
    [-1, 1].forEach(s => [-8, 0, 8].forEach(dy => d.line([x + s * 18, y + dy - 6], [x + s * 25, y + dy - 9], { role: 'accent', stroke: 2, at: at + 0.2 })));
  } else if (kind === 'snap') {
    d.line([x - 6, y + 14], [x - 10, y + 30], { role: 'ink', stroke: 6, at });
    d.circle([x - 4, y + 4], 11, o);
    d.poly(ellipse([x + 6, y - 9], 4, 9), o);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      d.line([x + 12 + Math.cos(a) * 6, y - 16 + Math.sin(a) * 6], [x + 12 + Math.cos(a) * 12, y - 16 + Math.sin(a) * 12], { role: 'accent', stroke: 2, at: at + 0.2 });
    }
  } else {
    // a knee, and a flat hand coming down on it
    d.path(arc([x, y + 30], 20, 180, 360, 12, 14), { role: 'ink', stroke: 3, at });
    d.line([x, y - 26], [x, y + 2], { role: 'ink', stroke: 6, at });
    d.poly(ellipse([x, y + 6], 15, 6), o);
    [-1, 1].forEach(s2 => [0, 8].forEach(dy => d.line([x + s2 * 12, y - 12 + dy], [x + s2 * 20, y - 16 + dy], { role: 'accent', stroke: 2, at: at + 0.2 })));
  }
}
const ACTIONS: ReadonlyArray<{ kind: Action; value: number; name: Bi }> = [
  { kind: 'clap', value: CLAP, name: bi('clap', 'ताली') },
  { kind: 'snap', value: SNAP, name: bi('snap', 'चुटकी') },
  { kind: 'pat', value: PAT, name: bi('pat', 'थपकी') },
];

const clapSnapPat: Lesson = {
  id: 'c3-maths-ch3-clap-snap-pat',
  section: 'beyond',
  title: bi('Clap, snap and pat', 'ताली, चुटकी और थपकी'),
  steps: [
    step(
      'actions',
      bi('In this game, hands show a number. A clap is 100. A snap is 10. A pat is 1. Watch the hands.', 'इस खेल में हाथ संख्या दिखाते हैं। ताली 100 है। चुटकी 10 है। थपकी 1 है। हाथों को देखो।'),
      d => {
        ACTIONS.forEach((a, i) => {
          const x = 60 + i * 100;
          action(d, a.kind, [x, 90], 0.3 + i * 0.8);
          d.text([x, 146], a.name, { size: 16, at: 0.5 + i * 0.8 });
          d.text([x, 176], `= ${a.value}`, { size: 20, role: 'accent', at: 0.6 + i * 0.8 });
        });
      },
      ['hand', 'hundreds', 'tens'],
    ),
    step(
      'read',
      bi('Clap, snap snap, pat pat pat: 100 and 20 and 3. That is 123.', 'ताली, चुटकी चुटकी, थपकी थपकी थपकी: 100 और 20 और 3। यानी 123।'),
      d => {
        const row: Action[] = ['clap', 'snap', 'snap', 'pat', 'pat', 'pat'];
        row.forEach((k, i) => {
          action(d, k, [34 + i * 50, 80], 0.3 + i * 0.6);
          const a = ACTIONS.find(x => x.kind === k);
          d.text([34 + i * 50, 136], a?.name ?? '', { size: 13, at: 0.4 + i * 0.6 });
          d.text([34 + i * 50, 160], String(a?.value ?? ''), { size: 16, role: 'accent', at: 0.5 + i * 0.6 });
        });
        equation(d, same(`100 + 20 + 3 = ${fromActions(1, 2, 3)}`), 4);
      },
      ['hand'],
      askAt(
        bi('1 clap, 4 snaps and 2 pats show which number?', '1 ताली, 4 चुटकी और 2 थपकी कौन-सी संख्या दिखाती हैं?'),
        same(fromActions(1, 4, 2)),
        [same(124), same(106)],
        1,
        bi('100 + 40 + 2 = 142.', '100 + 40 + 2 = 142।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Up to 200 (pp. 24-28).

/** The stones of p. 25, in order. */
export const STONES = [150, 158, 163, 167, 177, 182, 189, 199] as const;

const toTwoHundred: Lesson = {
  id: 'c3-maths-ch3-to-200',
  section: 'two-hundred',
  title: bi('Counting to 200', '200 तक गिनना'),
  steps: [
    step(
      'fifty-three',
      bi(`153 is 1 hundred, 5 tens and 3 ones. Its name is ${nameEn(153)}.`, `153 में 1 सौ, 5 दहाई और 3 इकाई हैं। इसका नाम ${nameHi(153)} है।`),
      d => {
        sticksFor(d, 153, 24, 40, { at: 0.3, every: 0.2, len: 64 });
        htoLabels(d, 153, 24, 150, 2);
        equation(d, same('100 + 50 + 3 = 153'), 2.4);
      },
      ['hundreds', 'tens', 'place value'],
    ),
    step(
      'two-hundred',
      bi('150 and 50 make 200. 140 and 60 also make 200.', '150 और 50 मिलकर 200। 140 और 60 भी मिलकर 200।'),
      d => {
        const a = numberLine(d, { min: 0, max: 200, step: 20, y: 86, at: 0.1, size: 12 });
        jump(d, a, 0, 150, { at: 0.6, label: '150', height: 36 });
        jump(d, a, 150, 200, { at: 1.5, label: '50', role: 'accent' });
        const b = numberLine(d, { min: 0, max: 200, step: 20, y: 186, at: 2.2, size: 12 });
        jump(d, b, 0, 140, { at: 2.6, label: '140', height: 36 });
        jump(d, b, 140, 200, { at: 3.5, label: '60', role: 'accent' });
      },
      ['jump', 'number line'],
    ),
    step(
      'stones',
      bi('Put the numbers on the stones in order, from small to big.', 'पत्थरों पर संख्याएँ क्रम से लिखो, छोटी से बड़ी।'),
      d => {
        STONES.forEach((n, i) => {
          const c: Pt = [36 + i * 36, i % 2 === 0 ? 150 : 106];
          d.poly(ellipse(c, 22, 15), { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: 0.2 + i * 0.35 });
          d.text([c[0], c[1] + 5], String(n), { size: 14, at: 0.3 + i * 0.35 });
        });
        arrow3(d, 0.2 + STONES.length * 0.35);
      },
      ['stone', 'order'],
      askAt(
        bi('Which stone comes just after 167?', '167 के ठीक बाद कौन-सा पत्थर आता है?'),
        same(STONES[STONES.indexOf(167) + 1] ?? 0),
        [same(163), same(182)],
        2,
        bi('167, then 177: no number on the stones lies between them.', '167, फिर 177: पत्थरों पर इनके बीच कोई संख्या नहीं।'),
      ),
    ),
  ],
};

/** A "small to big" arrow under the stones. */
function arrow3(d: Draw, at: number): void {
  d.line([30, 200], [290, 200], { role: 'primary', stroke: 2.5, at });
  d.path([[282, 194], [292, 200], [282, 206]], { role: 'primary', stroke: 2.5, at });
  d.text([160, 222], bi('small to big', 'छोटी से बड़ी'), { size: 14, role: 'primary', at });
}

/** The table of p. 26: one less and one more. */
export const LESS_MORE = [160, 129, 187, 134, 158] as const;

const jumps: Lesson = {
  id: 'c3-maths-ch3-jumps',
  section: 'two-hundred',
  title: bi('Jumps, one less and one more', 'छलाँगें, एक कम और एक अधिक'),
  steps: [
    step(
      'fives',
      bi('Jump in fives from 100: 105, 110, 115 ... up to 150.', '100 से पाँच-पाँच की छलाँग: 105, 110, 115 ... 150 तक।'),
      d => {
        const nl = numberLine(d, { min: 100, max: 150, step: 5, labelEvery: 2, y: 150, at: 0.1, size: 13 });
        for (let v = 100; v < 150; v += 5) {
          jump(d, nl, v, v + 5, { at: 0.6 + ((v - 100) / 5) * 0.4, height: 16 });
        }
      },
      ['jump', 'number line'],
    ),
    step(
      'twenties',
      bi('Now jump in twenties from 100: 120, 140, 160, 180, 200.', 'अब 100 से बीस-बीस की छलाँग: 120, 140, 160, 180, 200।'),
      d => {
        const nl = numberLine(d, { min: 100, max: 200, step: 10, labelEvery: 2, y: 150, at: 0.1, size: 13 });
        for (let v = 100; v < 200; v += 20) {
          jump(d, nl, v, v + 20, { at: 0.6 + ((v - 100) / 20) * 0.5, label: '20', height: 28 });
        }
      },
      ['jump', 'number line'],
      askAt(
        bi('100, 120, 140, then which number?', '100, 120, 140, फिर कौन-सी संख्या?'),
        same(160),
        [same(150), same(141)],
        0,
        bi('Each jump adds 20: 140 and 20 is 160.', 'हर छलाँग में 20 जुड़ते हैं: 140 और 20 मिलकर 160।'),
      ),
    ),
    step(
      'less-more',
      bi('One less is the number just before. One more is the number just after.', 'एक कम यानी ठीक पहले वाली संख्या। एक अधिक यानी ठीक बाद वाली संख्या।'),
      d => {
        d.text([70, 30], bi('1 less', '1 कम'), { size: 15, role: 'primary', at: 0.2 });
        d.text([160, 30], bi('number', 'संख्या'), { size: 15, at: 0.2 });
        d.text([250, 30], bi('1 more', '1 अधिक'), { size: 15, role: 'primary', at: 0.2 });
        LESS_MORE.slice(0, 4).forEach((n, i) => {
          const y = 44 + i * 44;
          box(d, 40, y, 60, 32, String(n - 1), { at: 0.8 + i * 0.6, size: 18 });
          box(d, 130, y, 60, 32, String(n), { at: 0.4 + i * 0.6, size: 18, hot: true });
          box(d, 220, y, 60, 32, String(n + 1), { at: 0.8 + i * 0.6, size: 18 });
        });
      },
      ['before', 'after'],
      askAt(
        bi('What is one more than 187?', '187 से एक अधिक क्या है?'),
        same(188),
        [same(186), same(197)],
        1,
        bi('The number just after 187 is 188.', '187 के ठीक बाद 188 आता है।'),
      ),
    ),
    step(
      'thirty-more',
      bi('30 more than 150: jump 10, 10 and 10 from 150. You land on 180.', '150 से 30 अधिक: 150 से 10, 10 और 10 की छलाँग। आप 180 पर पहुँचे।'),
      d => {
        const nl = numberLine(d, { min: 140, max: 200, step: 10, y: 150, at: 0.1, size: 13 });
        [150, 160, 170].forEach((v, i) => jump(d, nl, v, v + 10, { at: 0.6 + i * 0.6, label: '10', height: 26 }));
        markValue(d, nl, 180, { at: 2.6, label: '180', above: 46 });
        equation(d, same('150 + 30 = 180'), 2.8);
      },
      ['jump', 'more'],
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'story', title: bi('The story of our numbers', 'संख्याओं की कहानी'), ref: '3' },
  { id: 'board', title: bi('Snakes and ladders', 'साँप-सीढ़ी'), ref: '3' },
  { id: 'hundred', title: bi('One hundred', 'सौ'), ref: '3' },
  { id: 'beyond', title: bi('After 100', '100 के बाद'), ref: '3' },
  { id: 'two-hundred', title: bi('Up to 200', '200 तक'), ref: '3' },
];

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 3,
  topicId: 'class3.maths.3',
  title: chapterTitle(3, 'maths', 3),
  sections: SECTIONS,
  lessons: [story, boardLesson, talkingPot, hundred, makeHundred, beyond, clapSnapPat, toTwoHundred, jumps],
};
