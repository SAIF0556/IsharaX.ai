/**
 * Picture lessons for Class 4 Maths, chapter 9: Equal Groups (समान समूह). Book: Maths Mela, demm109.pdf / dhmm109.pdf.
 * Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch9-`.
 * Test: __tests__/lineart/class4/maths/chapter9.test.ts.
 *
 * Hindi words are the Hindi book's: गुणज, सार्व गुणज, गुणक (समूहों की संख्या), गुण्य (समूह का आकार), गुणनफल, गुणन कथन,
 * दुगुना, सम / विषम, पंक्ति / स्तंभ, शेष, सदैव सत्य / कभी-कभी सत्य / सदैव असत्य. Every product and quotient is worked out
 * in code from the same numbers the pictures use.
 */
import type { Draw } from '@/lineart/draw';
import { animal } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import { arrow, askAt, askNum, bi, box, dotArray, hop, jumpsLine, same, table } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Numbers used across the chapter.

/** The jump of each animal (p. 128-129). */
export const JUMP = { frog: 3, squirrel: 4, rabbit: 6, kangaroo: 8 } as const;
export type Jumper = keyof typeof JUMP;
export const NAME: Record<Jumper, Bi> = { frog: bi('frog', 'मेंढक'), squirrel: bi('squirrel', 'गिलहरी'), rabbit: bi('rabbit', 'खरगोश'), kangaroo: bi('kangaroo', 'कंगारू') };

export const lands = (k: number, n: number): boolean => n % k === 0;
export const jumpsTo = (k: number, n: number): number => n / k;
/** The smallest 3-digit number a jump of `k` lands on. */
export const firstThreeDigit = (k: number): number => Math.ceil(100 / k) * k;
/** Common multiples of a and b up to `upTo`. */
export const common = (a: number, b: number, upTo: number): number[] => Array.from({ length: upTo }, (_, i) => i + 1).filter(n => n % a === 0 && n % b === 0);

/** The cat on 6 jumps 3 and the rat on 12 jumps 2, at the same time (p. 130). Positions after each jump until they meet. */
export const CAT = { start: 6, jump: 3 } as const;
export const RAT = { start: 12, jump: 2 } as const;
export function chase(maxJumps = 20): Array<{ jump: number; cat: number; rat: number }> {
  const out: Array<{ jump: number; cat: number; rat: number }> = [{ jump: 0, cat: CAT.start, rat: RAT.start }];
  for (let j = 1; j <= maxJumps; j++) {
    const row = { jump: j, cat: CAT.start + j * CAT.jump, rat: RAT.start + j * RAT.jump };
    out.push(row);
    if (row.cat === row.rat) break;
  }
  return out;
}

/** n split into hundreds, tens and ones that are not zero: 174 -> [100, 70, 4]. */
export function parts(n: number): number[] {
  return [Math.floor(n / 100) * 100, Math.floor((n % 100) / 10) * 10, n % 10].filter(p => p > 0);
}

/**
 * Division by taking away easy groups (the book's way): each chunk is a number of groups taken out at once.
 * Returns each step (groups, things used, things left) and what remains.
 */
export function takeAway(total: number, size: number, chunks: readonly number[]): { steps: Array<{ groups: number; used: number; left: number }>; quotient: number; remainder: number } {
  let left = total;
  const steps = chunks.map(groups => {
    left -= groups * size;
    return { groups, used: groups * size, left };
  });
  return { steps, quotient: chunks.reduce((a, b) => a + b, 0), remainder: left };
}

const T = (n: number): string => String(n);

// ---------------------------------------------------------------------------------------------------
// Animal jumps (p. 128-130).

const frogJumps: Lesson = {
  id: 'c4-maths-ch9-frog-jumps',
  section: 'jumps',
  title: bi('The frog’s jumps', 'मेंढक की छलाँगें'),
  steps: [
    step(
      'frog',
      bi('The frog jumps 3 steps at a time: 3, 6, 9, 12 ... These numbers are multiples of 3.', 'मेंढक एक बार में 3 कदम कूदता है: 3, 6, 9, 12 ... ये संख्याएँ 3 के गुणज हैं।'),
      d => {
        animal(d, 'frog', { at: [160, 96], scale: 1.3, start: 0 });
        jumpsLine(d, 30, JUMP.frog, { at: 0.3, y: 150, every: 0.3 });
        d.text([160, 214], bi('multiples of 3', '3 के गुणज'), { size: 16, role: 'primary', at: 3.6 });
      },
      ['frog', 'jump', 'multiple'],
    ),
    step(
      'sixty-seven',
      bi('Will the frog touch 67? It lands on 66 and then on 69. It jumps over 67, so 67 is not a multiple of 3.', 'क्या मेंढक 67 को छूएगा? वह 66 पर और फिर 69 पर पहुँचता है। वह 67 को लाँघ जाता है, तो 67, 3 का गुणज नहीं है।'),
      d => {
        jumpsLine(d, 72, JUMP.frog, { at: 0.1, y: 140, min: 60, labelEvery: 1, every: 0.4 });
        const x = 24 + (272 * 7) / 12;
        d.line([x - 8, 112], [x + 8, 128], { role: 'accent', stroke: 3, at: 2.4 });
        d.line([x + 8, 112], [x - 8, 128], { role: 'accent', stroke: 3, at: 2.4 });
        d.text([160, 200], bi(`67 ÷ 3 leaves ${67 % 3}`, `67 ÷ 3 में ${67 % 3} शेष`), { size: 16, role: 'accent', at: 2.8 });
      },
      ['jump', 'number'],
      askAt(bi('Which number does the frog land on?', 'मेंढक किस संख्या पर पहुँचता है?'), same(66), [same(67), same(68)], 0, bi('66 = 22 × 3, so 66 is a multiple of 3.', '66 = 22 × 3, तो 66, 3 का गुणज है।')),
    ),
  ],
};

const moreJumps: Lesson = {
  id: 'c4-maths-ch9-more-jumps',
  section: 'jumps',
  title: bi('Squirrel, rabbit and kangaroo', 'गिलहरी, खरगोश और कंगारू'),
  steps: [
    step(
      'squirrel',
      bi(`The squirrel jumps 4 at a time. To reach 60 it jumps ${jumpsTo(JUMP.squirrel, 60)} times, because 15 × 4 = 60.`, `गिलहरी एक बार में 4 कूदती है। 60 तक पहुँचने में वह ${jumpsTo(JUMP.squirrel, 60)} बार कूदती है, क्योंकि 15 × 4 = 60।`),
      d => {
        jumpsLine(d, 60, JUMP.squirrel, { at: 0.1, y: 140, tick: 4, labelEvery: 12, every: 0.2, hopH: 14 });
        d.text([160, 200], bi(`${jumpsTo(JUMP.squirrel, 60)} jumps of 4 = 60`, `4 की ${jumpsTo(JUMP.squirrel, 60)} छलाँगें = 60`), { size: 16, role: 'accent', at: 3.8 });
      },
      ['squirrel', 'jump', 'multiple'],
    ),
    step(
      'rabbit',
      bi(`The rabbit jumps 6 at a time. It jumps over 100 and lands on ${firstThreeDigit(JUMP.rabbit)}, on jump number ${jumpsTo(JUMP.rabbit, firstThreeDigit(JUMP.rabbit))}.`, `खरगोश एक बार में 6 कूदता है। वह 100 को लाँघकर ${firstThreeDigit(JUMP.rabbit)} पर पहुँचता है, अपनी ${jumpsTo(JUMP.rabbit, firstThreeDigit(JUMP.rabbit))}वीं छलाँग में।`),
      d => {
        jumpsLine(d, 108, JUMP.rabbit, { at: 0.1, y: 140, min: 84, tick: 2, labelEvery: 6, every: 0.4 });
        const x = 24 + (272 * (100 - 84)) / 24;
        d.line([x, 120], [x, 160], { role: 'accent', stroke: 2, dash: true, at: 2 });
        d.text([x, 112], '100', { size: 14, role: 'accent', at: 2 });
        d.text([160, 204], bi(`17 × 6 = ${17 * 6}`, `17 × 6 = ${17 * 6}`), { size: 18, at: 2.6 });
      },
      ['jump', 'number'],
      askNum(bi('What is the smallest 3-digit number the rabbit lands on?', 'खरगोश किस सबसे छोटी 3-अंकीय संख्या पर पहुँचता है?'), firstThreeDigit(JUMP.rabbit), [100, 108], 2, bi('96 + 6 = 102. 100 is not a multiple of 6.', '96 + 6 = 102। 100, 6 का गुणज नहीं है।')),
    ),
    step(
      'kangaroo',
      bi('The kangaroo jumps 8 at a time: 8, 16, 24, 32, 40, 48. These are multiples of 8.', 'कंगारू एक बार में 8 कूदता है: 8, 16, 24, 32, 40, 48। ये 8 के गुणज हैं।'),
      d => {
        jumpsLine(d, 48, JUMP.kangaroo, { at: 0.1, y: 140, tick: 4, labelEvery: 8, every: 0.4 });
        d.text([160, 204], bi('multiples of 8', '8 के गुणज'), { size: 16, role: 'primary', at: 2.8 });
      },
      ['kangaroo', 'multiple'],
    ),
  ],
};

const commonLesson: Lesson = {
  id: 'c4-maths-ch9-common',
  section: 'jumps',
  title: bi('Common multiples', 'सार्व गुणज'),
  steps: [
    step(
      'rabbit-kangaroo',
      bi(`The rabbit and the kangaroo both land on ${common(6, 8, 48).join(' and ')}. These are common multiples of 6 and 8.`, `खरगोश और कंगारू दोनों ${common(6, 8, 48).join(' और ')} पर पहुँचते हैं। ये 6 और 8 के सार्व गुणज हैं।`),
      d => {
        d.text([24, 52], NAME.rabbit, { size: 14, at: 0.1, anchor: 'start' });
        const p = jumpsLine(d, 48, JUMP.rabbit, { at: 0.1, y: 86, tick: 2, labelEvery: 6, every: 0.25, hopH: 16 });
        d.text([24, 140], NAME.kangaroo, { size: 14, at: 1.8, anchor: 'start' });
        jumpsLine(d, 48, JUMP.kangaroo, { at: 1.8, y: 174, tick: 2, labelEvery: 8, every: 0.25, role: 'accent', hopH: 16 });
        common(6, 8, 48).forEach((v, i) => {
          const [x] = p(v);
          d.rect([x - 12, 70], [x + 12, 202], { role: 'accent', stroke: 2.5, dash: true, at: 3.6 + i * 0.3 });
        });
      },
      ['jump', 'kangaroo', 'same'],
    ),
    step(
      'how-many',
      bi('Bigger jumps need fewer jumps. To reach 48, the rabbit jumps 8 times and the kangaroo 6 times.', 'बड़ी छलाँग हो तो कम छलाँगें लगती हैं। 48 तक खरगोश 8 बार और कंगारू 6 बार कूदता है।'),
      d => {
        table(
          d,
          20,
          40,
          [110, 70, 50, 50],
          32,
          [
            [bi('animal', 'जंतु'), bi('jump', 'छलाँग'), '48', '60'],
            [NAME.frog, T(JUMP.frog), T(jumpsTo(JUMP.frog, 48)), T(jumpsTo(JUMP.frog, 60))],
            [NAME.rabbit, T(JUMP.rabbit), T(jumpsTo(JUMP.rabbit, 48)), T(jumpsTo(JUMP.rabbit, 60))],
            [NAME.kangaroo, T(JUMP.kangaroo), T(jumpsTo(JUMP.kangaroo, 48)), bi('no', 'नहीं')],
          ],
          { at: 0.2, every: 0.6, head: 1, size: 15, hot: [[2, 2], [3, 2]] },
        );
        d.text([160, 200], bi('jumps needed to reach 48 and 60', '48 और 60 तक पहुँचने की छलाँगें'), { size: 14, role: 'primary', at: 2.6 });
      },
      ['jump', 'how many'],
    ),
    step(
      'frog-squirrel',
      bi(`The frog and the squirrel both land on ${common(3, 4, 36).join(', ')}. These are common multiples of 3 and 4.`, `मेंढक और गिलहरी दोनों ${common(3, 4, 36).join(', ')} पर पहुँचते हैं। ये 3 और 4 के सार्व गुणज हैं।`),
      d => {
        d.text([24, 52], NAME.frog, { size: 14, at: 0.1, anchor: 'start' });
        const p = jumpsLine(d, 36, JUMP.frog, { at: 0.1, y: 86, tick: 1, labelEvery: 3, every: 0.15, hopH: 14 });
        d.text([24, 140], NAME.squirrel, { size: 14, at: 2, anchor: 'start' });
        jumpsLine(d, 36, JUMP.squirrel, { at: 2, y: 174, tick: 1, labelEvery: 4, every: 0.2, role: 'accent', hopH: 14 });
        common(3, 4, 36).forEach((v, i) => {
          const [x] = p(v);
          d.rect([x - 10, 70], [x + 10, 202], { role: 'accent', stroke: 2.5, dash: true, at: 4 + i * 0.3 });
        });
      },
      ['jump', 'same'],
      askAt(bi('Which number do both the frog and the squirrel land on?', 'मेंढक और गिलहरी दोनों किस संख्या पर पहुँचते हैं?'), same(12), [same(9), same(16)], 1, bi('12 = 4 × 3 and 12 = 3 × 4.', '12 = 4 × 3 और 12 = 3 × 4।')),
    ),
  ],
};

const catRat: Lesson = {
  id: 'c4-maths-ch9-cat-rat',
  section: 'jumps',
  title: bi('Will the cat catch the rat?', 'क्या बिल्ली चूहे को पकड़ेगी?'),
  steps: [
    step(
      'start',
      bi('The cat is on 6 and the rat is on 12. Each time the cat jumps 3, the rat jumps 2.', 'बिल्ली 6 पर है और चूहा 12 पर। हर बार बिल्ली 3 और चूहा 2 कूदता है।'),
      d => {
        jumpsLine(d, 30, 30, { at: 0.1, y: 150, tick: 1, labelEvery: 3, hops: false });
        const x = (v: number) => 24 + (272 * v) / 30;
        animal(d, 'cat', { at: [x(CAT.start), 112], scale: 0.6, start: 0.6 });
        d.text([x(CAT.start), 52], bi('cat', 'बिल्ली'), { size: 14, at: 0.8 });
        d.circle([x(RAT.start), 104], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 0.9 });
        d.line([x(RAT.start) + 6, 104], [x(RAT.start) + 18, 98], { role: 'accent', stroke: 2, at: 0.9 });
        d.text([x(RAT.start), 84], bi('rat', 'चूहा'), { size: 14, role: 'accent', at: 1 });
        arrow(d, [x(CAT.start), 118], [x(CAT.start), 138], { role: 'ink', stroke: 2, at: 1.1 });
        arrow(d, [x(RAT.start), 114], [x(RAT.start), 138], { role: 'accent', stroke: 2, at: 1.2 });
        hop(d, [x(CAT.start), 150], [x(CAT.start + CAT.jump), 150], { at: 1.6, height: 18 });
        hop(d, [x(RAT.start), 150], [x(RAT.start + RAT.jump), 150], { at: 2, height: 14, role: 'accent' });
        d.text([90, 202], bi('cat: + 3 each time', 'बिल्ली: हर बार + 3'), { size: 14, role: 'primary', at: 2.4 });
        d.text([234, 202], bi('rat: + 2 each time', 'चूहा: हर बार + 2'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['cat', 'jump'],
    ),
    step(
      'chase',
      bi(`Write where each one lands. After ${chase().length - 1} jumps both are on ${chase().at(-1)?.cat}. The cat catches the rat there.`, `हर एक कहाँ पहुँचता है, लिखो। ${chase().length - 1} छलाँगों के बाद दोनों ${chase().at(-1)?.cat} पर हैं। बिल्ली चूहे को वहीं पकड़ लेती है।`),
      d => {
        const rows = chase();
        table(
          d,
          70,
          20,
          [60, 60, 60],
          23,
          [[bi('jump', 'छलाँग'), bi('cat', 'बिल्ली'), bi('rat', 'चूहा')], ...rows.map(r => [T(r.jump), T(r.cat), T(r.rat)])],
          { at: 0.2, every: 0.4, head: 1, size: 14, hot: [[rows.length, 1], [rows.length, 2]] },
        );
      },
      ['jump', 'same'],
      askNum(bi('On which number does the cat catch the rat?', 'बिल्ली चूहे को किस संख्या पर पकड़ती है?'), chase().at(-1)?.cat ?? 0, [18, 30], 1, bi('After 6 jumps: 6 + 18 = 24 and 12 + 12 = 24.', '6 छलाँगों के बाद: 6 + 18 = 24 और 12 + 12 = 24।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Gulabo's garden (p. 131-133).

export const LILY = { petals: 3, flowers: 12 } as const;
export const HIBISCUS = { petals: 5, seen: 80 } as const;

/** A small flower with `n` petals around a centre. */
function flower(d: Draw, c: Pt, r: number, n: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    d.circle([c[0] + r * 0.62 * Math.cos(a), c[1] + r * 0.62 * Math.sin(a)], r * 0.45, { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.15 });
  }
  d.circle(c, r * 0.25, { role: 'ink', stroke: 1.2, fill: 'primary', fillOpacity: 0.7, at: at + 0.05, dur: 0.1 });
}

const garden: Lesson = {
  id: 'c4-maths-ch9-petals',
  section: 'garden',
  title: bi('Petals in Gulabo’s garden', 'गुलाबो के उद्यान की पंखुड़ियाँ'),
  steps: [
    step(
      'lilies',
      bi(`Each lily has 3 petals. 12 lilies: 10 × 3 = 30 and 2 × 3 = 6. In all ${LILY.flowers * LILY.petals} petals.`, `हर कुमुदिनी में 3 पंखुड़ियाँ। 12 कुमुदिनी: 10 × 3 = 30 और 2 × 3 = 6। कुल ${LILY.flowers * LILY.petals} पंखुड़ियाँ।`),
      d => {
        for (let i = 0; i < LILY.flowers; i++) {
          const x = i < 10 ? 34 + (i % 5) * 44 : 266;
          const y = i < 10 ? 60 + Math.floor(i / 5) * 54 : 60 + (i - 10) * 54;
          flower(d, [x, y], 18, LILY.petals, 0.2 + i * 0.15);
        }
        d.rect([10, 30], [226, 140], { role: 'primary', stroke: 2, dash: true, at: 2.2 });
        d.rect([240, 30], [292, 140], { role: 'accent', stroke: 2, dash: true, at: 2.4 });
        d.text([118, 162], '10 × 3 = 30', { size: 16, role: 'primary', at: 2.6 });
        d.text([266, 162], '2 × 3 = 6', { size: 16, role: 'accent', at: 2.8 });
        equation(d, same(`12 × 3 = 30 + 6 = ${LILY.flowers * LILY.petals}`), 3.2);
      },
      ['garden', 'flower', 'multiplication'],
    ),
    step(
      'words',
      bi('In 12 × 3 = 36, 12 is the number of groups (multiplier). 3 is the group size (multiplicand). 36 is the product.', '12 × 3 = 36 में 12 समूहों की संख्या (गुणक) है। 3 समूह का आकार (गुण्य) है। 36 गुणनफल है।'),
      d => {
        d.text([160, 116], `${LILY.flowers} × ${LILY.petals} = ${LILY.flowers * LILY.petals}`, { size: 34, at: 0.2 });
        arrow(d, [100, 82], [70, 52], { role: 'primary', stroke: 2.5, at: 0.8 });
        d.text([70, 40], bi('number of groups', 'समूहों की संख्या'), { size: 14, role: 'primary', at: 0.9 });
        arrow(d, [150, 130], [124, 168], { role: 'accent', stroke: 2.5, at: 1.4 });
        d.text([110, 186], bi('group size', 'समूह का आकार'), { size: 14, role: 'accent', at: 1.5 });
        arrow(d, [232, 82], [250, 52], { role: 'ink', stroke: 2.5, at: 2 });
        d.text([250, 40], bi('product', 'गुणनफल'), { size: 14, at: 2.1 });
        d.text([160, 222], bi('multiplication statement', 'गुणन कथन'), { size: 15, at: 2.6 });
      },
      ['multiplication', 'product', 'group'],
    ),
    step(
      'hibiscus',
      bi(`A hibiscus has 5 petals. Gulabo counts 80 petals. 50 petals are 10 flowers, 30 petals are 6. So ${HIBISCUS.seen / HIBISCUS.petals} flowers.`, `गुड़हल में 5 पंखुड़ियाँ। गुलाबो 80 पंखुड़ियाँ गिनती है। 50 पंखुड़ियाँ = 10 पुष्प, 30 = 6। तो ${HIBISCUS.seen / HIBISCUS.petals} पुष्प।`),
      d => {
        const n = HIBISCUS.seen / HIBISCUS.petals;
        for (let i = 0; i < n; i++) {
          const x = i < 10 ? 30 + (i % 5) * 40 : 236 + ((i - 10) % 2) * 40;
          const y = i < 10 ? 56 + Math.floor(i / 5) * 46 : 56 + Math.floor((i - 10) / 2) * 46;
          flower(d, [x, y], 15, HIBISCUS.petals, 0.2 + i * 0.12);
        }
        d.text([110, 186], bi('50 petals: 10 flowers', '50 पंखुड़ियाँ: 10 पुष्प'), { size: 14, role: 'primary', at: 2.4 });
        d.text([256, 186], bi('30 petals: 6', '30 पंखुड़ियाँ: 6'), { size: 14, role: 'accent', at: 2.6 });
        equation(d, same(`80 ÷ 5 = 10 + 6 = ${n}`), 3);
      },
      ['flower', 'division'],
      askNum(bi('How many hibiscus flowers have 80 petals in all?', 'कुल 80 पंखुड़ियाँ कितने गुड़हल पुष्पों में हैं?'), HIBISCUS.seen / HIBISCUS.petals, [40, 15], 0, bi('16 × 5 = 80.', '16 × 5 = 80।')),
    ),
  ],
};

/** Gulabo's marigold box and the supermarket's strawberry tray, counted from the book's pictures (p. 132). */
export const SAPLINGS = { rows: 3, perRow: 12 } as const;
export const STRAWBERRIES = { columns: 16, perColumn: 6 } as const;

const arrays: Lesson = {
  id: 'c4-maths-ch9-rows-columns',
  section: 'garden',
  title: bi('Rows and columns', 'पंक्तियाँ और स्तंभ'),
  steps: [
    step(
      'saplings',
      bi(`Gulabo plants marigold saplings in ${SAPLINGS.rows} rows of ${SAPLINGS.perRow}. So ${SAPLINGS.rows} × ${SAPLINGS.perRow} = ${SAPLINGS.rows * SAPLINGS.perRow} saplings.`, `गुलाबो गेंदे के पौधे ${SAPLINGS.perRow}-${SAPLINGS.perRow} की ${SAPLINGS.rows} पंक्तियों में लगाती है। ${SAPLINGS.rows} × ${SAPLINGS.perRow} = ${SAPLINGS.rows * SAPLINGS.perRow} पौधे।`),
      d => {
        d.rect([24, 60], [296, 150], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.1 });
        for (let r = 0; r < SAPLINGS.rows; r++) {
          for (let c = 0; c < SAPLINGS.perRow; c++) {
            const x = 42 + c * 21.5;
            const y = 88 + r * 26;
            d.path([[x, y + 6], [x, y - 6]], { role: 'primary', stroke: 2, at: 0.4 + r * 0.5 + c * 0.03, dur: 0.1 });
            d.path([[x, y - 2], [x - 6, y - 8]], { role: 'primary', stroke: 2, at: 0.45 + r * 0.5 + c * 0.03, dur: 0.1 });
            d.path([[x, y - 2], [x + 6, y - 8]], { role: 'primary', stroke: 2, at: 0.45 + r * 0.5 + c * 0.03, dur: 0.1 });
          }
          d.text([300, 92 + r * 26], String(SAPLINGS.perRow), { size: 12, at: 0.6 + r * 0.5, anchor: 'start' });
        }
        d.text([160, 44], bi(`${SAPLINGS.perRow} in each row`, `हर पंक्ति में ${SAPLINGS.perRow}`), { size: 15, at: 2 });
        equation(d, same(`${SAPLINGS.rows} × ${SAPLINGS.perRow} = ${SAPLINGS.rows * SAPLINGS.perRow}`), 2.4);
      },
      ['plough', 'line', 'multiplication'],
    ),
    step(
      'strawberries',
      bi(`The tray has ${STRAWBERRIES.columns} columns of ${STRAWBERRIES.perColumn} boxes. 10 columns make 60 and 6 columns make 36: ${STRAWBERRIES.columns * STRAWBERRIES.perColumn} boxes.`, `ट्रे में ${STRAWBERRIES.perColumn}-${STRAWBERRIES.perColumn} डिब्बों के ${STRAWBERRIES.columns} स्तंभ हैं। 10 स्तंभ = 60, 6 स्तंभ = 36: कुल ${STRAWBERRIES.columns * STRAWBERRIES.perColumn} डिब्बे।`),
      d => {
        const s = 15;
        const x0 = 160 - (STRAWBERRIES.columns * s) / 2;
        for (let c = 0; c < STRAWBERRIES.columns; c++) {
          for (let r = 0; r < STRAWBERRIES.perColumn; r++) {
            d.rect([x0 + c * s + 1, 50 + r * s + 1], [x0 + (c + 1) * s - 1, 50 + (r + 1) * s - 1], { role: 'ink', stroke: 1.2, fill: c < 10 ? 'accent' : 'primary', fillOpacity: 0.3, at: 0.2 + c * 0.08, dur: 0.1 });
          }
        }
        const xs = x0 + 10 * s;
        d.line([xs, 40], [xs, 150], { role: 'ink', stroke: 2.5, dash: true, at: 1.8 });
        d.text([(x0 + xs) / 2, 172], '10 × 6 = 60', { size: 15, role: 'accent', at: 2 });
        d.text([xs + 45, 172], '6 × 6 = 36', { size: 15, role: 'primary', at: 2.2 });
        equation(d, same(`60 + 36 = ${STRAWBERRIES.columns * STRAWBERRIES.perColumn}`), 2.6);
      },
      ['multiplication', 'group'],
      askNum(bi('How many strawberry boxes are in the tray?', 'ट्रे में स्ट्रॉबेरी के कितने डिब्बे हैं?'), STRAWBERRIES.columns * STRAWBERRIES.perColumn, [22, 90], 1, bi('16 columns × 6 boxes = 60 + 36 = 96.', '16 स्तंभ × 6 डिब्बे = 60 + 36 = 96।')),
    ),
  ],
};

/** Radha's trays: 3 rows of 6 cupcakes; two trays at a time; 108 cupcakes; a square tray of 6 × 6 (p. 132-133). */
export const TRAY = { rows: 3, cols: 6 } as const;
export const perTray = TRAY.rows * TRAY.cols;
export const ORDER = 108;
export const SQUARE = 6;
/** Every way to put n things in equal rows: [rows, in each row]. */
export const arrangements = (n: number): Array<[number, number]> =>
  Array.from({ length: n }, (_, i) => i + 1)
    .filter(r => n % r === 0)
    .map(r => [r, n / r]);

function tray(d: Draw, cx: number, cy: number, rows: number, cols: number, gap: number, at: number): void {
  const w = cols * gap + 12;
  const h = rows * gap + 12;
  d.rect([cx - w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at, dur: 0.2 });
  dotArray(d, cx, cy, rows, cols, gap, { at: at + 0.2, every: 0.15, role: 'accent' });
}

const cupcakes: Lesson = {
  id: 'c4-maths-ch9-cupcakes',
  section: 'garden',
  title: bi('Radha’s cupcake trays', 'राधा की कपकेक की थालियाँ'),
  steps: [
    step(
      'trays',
      bi(`One tray holds ${TRAY.rows} rows of ${TRAY.cols}: ${perTray} cupcakes. Two trays fit in the oven: ${2 * perTray} at a time.`, `एक थाली में ${TRAY.cols}-${TRAY.cols} की ${TRAY.rows} पंक्तियाँ: ${perTray} कपकेक। ओवन में दो थालियाँ आती हैं: एक बार में ${2 * perTray}।`),
      d => {
        tray(d, 88, 90, TRAY.rows, TRAY.cols, 20, 0.2);
        tray(d, 232, 90, TRAY.rows, TRAY.cols, 20, 1);
        d.text([88, 150], `${TRAY.rows} × ${TRAY.cols} = ${perTray}`, { size: 15, at: 1.8 });
        d.text([232, 150], `${TRAY.rows} × ${TRAY.cols} = ${perTray}`, { size: 15, at: 1.8 });
        equation(d, same(`${perTray} + ${perTray} = ${2 * perTray}`), 2.2);
      },
      ['bake', 'group'],
    ),
    step(
      'order',
      bi(`A special order of ${ORDER} cupcakes needs ${ORDER / perTray} trays, because ${ORDER / perTray} × ${perTray} = ${ORDER}.`, `${ORDER} कपकेक के विशेष ऑर्डर के लिए ${ORDER / perTray} थालियाँ लगती हैं, क्योंकि ${ORDER / perTray} × ${perTray} = ${ORDER}।`),
      d => {
        for (let i = 0; i < ORDER / perTray; i++) {
          box(d, 22 + (i % 3) * 96, 36 + Math.floor(i / 3) * 70, 84, 54, same(perTray), { at: 0.2 + i * 0.35, size: 18, fill: 'tint' });
        }
        d.text([160, 194], bi(`${ORDER / perTray} trays of ${perTray}`, `${perTray} की ${ORDER / perTray} थालियाँ`), { size: 15, role: 'accent', at: 2.6 });
        equation(d, same(`${perTray} + ${perTray} + ${perTray} + ${perTray} + ${perTray} + ${perTray} = ${ORDER}`), 3, { size: 15 });
      },
      ['group', 'how many'],
    ),
    step(
      'square',
      bi(`A square tray holds ${SQUARE} columns of ${SQUARE} mini cupcakes: ${SQUARE} × ${SQUARE} = ${SQUARE * SQUARE}.`, `चौकोर थाली में ${SQUARE}-${SQUARE} छोटे कपकेक के ${SQUARE} स्तंभ हैं: ${SQUARE} × ${SQUARE} = ${SQUARE * SQUARE}।`),
      d => {
        tray(d, 160, 104, SQUARE, SQUARE, 22, 0.2);
        equation(d, same(`${SQUARE} × ${SQUARE} = ${SQUARE * SQUARE}`), 1.8);
      },
      ['square', 'multiplication'],
    ),
    step(
      'ways',
      bi(`12 cupcakes can sit in rows in more than one way: ${arrangements(12).slice(0, 3).map(([r, c]) => `${r} × ${c}`).join(', ')} ...`, `12 कपकेक कई तरह से पंक्तियों में रख सकते हैं: ${arrangements(12).slice(0, 3).map(([r, c]) => `${r} × ${c}`).join(', ')} ...`),
      d => {
        const show = arrangements(12).slice(0, 3);
        show.forEach(([r, c], i) => {
          const cy = 40 + i * 62 + (r - 1) * 6;
          dotArray(d, 184, cy, r, c, 18, { at: 0.2 + i * 0.8, every: 0.1, role: 'accent' });
          d.text([16, cy + 5], `${r} × ${c}`, { size: 15, at: 0.5 + i * 0.8, anchor: 'start' });
        });
      },
      ['line', 'same'],
      askAt(bi('Which of these is a way to arrange 12 cupcakes?', '12 कपकेक रखने का इनमें से कौन-सा तरीका है?'), bi('3 rows of 4', '4-4 की 3 पंक्तियाँ'), [bi('5 rows of 2', '2-2 की 5 पंक्तियाँ'), bi('4 rows of 4', '4-4 की 4 पंक्तियाँ')], 2, bi('3 × 4 = 12. 5 × 2 = 10 and 4 × 4 = 16.', '3 × 4 = 12। 5 × 2 = 10 और 4 × 4 = 16।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The doubling magic (p. 133-134).

export const BEFORE = [23, 10, 51, 95, 150, 199, 425, 500] as const;
export const AFTER_ONLY = [46, 222, 410, 500] as const;
export const DOUBLE_ME = [32, 14, 26, 17, 39, 45] as const;
export const ONES_ME = [28, 56, 45, 17] as const;
/** The ones digits a doubled number can end in. */
export const doubleEnds = (): number[] => [...new Set(Array.from({ length: 10 }, (_, i) => (2 * i) % 10))].sort((a, b) => a - b);

const doubling: Lesson = {
  id: 'c4-maths-ch9-doubling',
  section: 'doubling',
  title: bi('The doubling magic', 'दुगुने का जादू'),
  steps: [
    step(
      'magic',
      bi(`Magician Anvi takes out 23 flowers. After her magic there are ${2 * 23}. Her magic doubles the flowers.`, `जादूगर अन्वी 23 पुष्प निकालती है। जादू के बाद ${2 * 23} पुष्प हैं। उसका जादू पुष्पों को दुगुना करता है।`),
      d => {
        dotArray(d, 160, 54, 1, 23, 11.5, { at: 0.2, every: 0, r: 4.5, role: 'accent' });
        d.text([160, 34], bi('23 flowers', '23 पुष्प'), { size: 14, at: 0.4 });
        arrow(d, [160, 68], [160, 100], { role: 'primary', stroke: 3, at: 1 });
        d.text([214, 90], bi('double', 'दुगुना'), { size: 15, role: 'primary', at: 1.1 });
        dotArray(d, 160, 132, 2, 23, 11.5, { at: 1.6, every: 0.4, r: 4.5, role: 'accent' });
        equation(d, same(`23 + 23 = ${2 * 23}`), 2.4);
      },
      ['magic', 'double'],
    ),
    step(
      'table',
      bi('Double each number: 10 becomes 20 and 150 becomes 300. To go back, take half: 222 came from 111.', 'हर संख्या दुगुनी करो: 10 से 20 और 150 से 300। पीछे जाने के लिए आधा करो: 222, 111 से आया।'),
      d => {
        const head: Array<string | Bi> = [bi('before', 'पहले')];
        const tail: Array<string | Bi> = [bi('after', 'बाद में')];
        const shown = [10, 51, 95, 150, 199];
        table(d, 14, 34, [70, 46, 46, 46, 46, 46], 34, [head.concat(shown.map(T)), tail.concat(shown.map(v => T(2 * v)))], { at: 0.2, every: 0.8, size: 14 });
        table(d, 14, 128, [70, 46, 46, 46], 34, [head.concat(AFTER_ONLY.slice(1).map(v => T(v / 2))), tail.concat(AFTER_ONLY.slice(1).map(T))], { at: 2, every: 0.8, size: 14, hot: [[0, 1], [0, 2], [0, 3]] });
        d.text([270, 150], bi('half', 'आधा'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['double', 'half'],
    ),
    step(
      'even',
      bi(`Double 28 is 56 and double 17 is 34. A double always ends in ${doubleEnds().join(', ')}. Doubles are even numbers.`, `28 का दुगुना 56 और 17 का दुगुना 34। दुगुनी संख्या के इकाई में सदा ${doubleEnds().join(', ')} आता है। दुगुनी संख्याएँ सम होती हैं।`),
      d => {
        table(d, 40, 30, [80, 80, 80], 30, [[bi('number', 'संख्या'), bi('double', 'दुगुना'), bi('ones', 'इकाई')], ...ONES_ME.map(n => [T(n), T(2 * n), T((2 * n) % 10)])], { at: 0.2, every: 0.5, head: 1, size: 15 });
        d.text([160, 200], bi(`ones digit: ${doubleEnds().join(', ')} only`, `इकाई अंक: केवल ${doubleEnds().join(', ')}`), { size: 15, role: 'accent', at: 2.8 });
      },
      ['digit', 'number'],
      askAt(bi('Can a doubled number end in 7?', 'क्या किसी दुगुनी संख्या के इकाई में 7 आ सकता है?'), doubleEnds().includes(7) ? bi('Yes', 'हाँ') : bi('No', 'नहीं'), [doubleEnds().includes(7) ? bi('No', 'नहीं') : bi('Yes', 'हाँ')], 1, bi('Doubles end in 0, 2, 4, 6 or 8. They are even.', 'दुगुनी संख्या के इकाई में 0, 2, 4, 6 या 8। वह सम होती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The multiplication chart (p. 135-136).

/** Ones digits of row r (r × 1 ... r × 10). */
export const onesOfRow = (r: number): number[] => Array.from({ length: 10 }, (_, i) => (r * (i + 1)) % 10);
/** Rows of the chart in which every product is even. */
export const evenRows = (): number[] => Array.from({ length: 10 }, (_, i) => i + 1).filter(r => Array.from({ length: 10 }, (_, c) => r * (c + 1)).every(p => p % 2 === 0));
/** Rows in which all ten digits 0..9 appear as ones digits. */
export const allDigitRows = (): number[] => Array.from({ length: 10 }, (_, i) => i + 1).filter(r => new Set(onesOfRow(r)).size === 10);

/** The chart: header row and column, then r × c. `mark` picks cells to mark (thick edge), as [row, column] from 1. */
function chart(d: Draw, at: number, mark: (r: number, c: number) => boolean, every = 0.18): void {
  const w = 26;
  const h = 16.5;
  const x0 = 17;
  const y0 = 20;
  const rows: Array<Array<string | null>> = [['×', ...Array.from({ length: 10 }, (_, c) => T(c + 1))]];
  for (let r = 1; r <= 10; r++) rows.push([T(r), ...Array.from({ length: 10 }, (_, c) => T(r * (c + 1)))]);
  const hot: Array<[number, number]> = [];
  for (let r = 1; r <= 10; r++) for (let c = 1; c <= 10; c++) if (mark(r, c)) hot.push([r, c]);
  table(d, x0, y0, Array.from({ length: 11 }, () => w), h, rows, { at, every, head: 1, size: 12, hot });
}

const chartLesson: Lesson = {
  id: 'c4-maths-ch9-chart',
  section: 'chart',
  title: bi('The multiplication chart', 'गुणन तालिका'),
  steps: [
    step(
      'fill',
      bi('Fill each square with row number × column number. Row 4 and column 6 give 4 × 6 = 24.', 'हर खाने में पंक्ति-संख्या × स्तंभ-संख्या भरो। पंक्ति 4 और स्तंभ 6 से 4 × 6 = 24।'),
      d => chart(d, 0.2, (r, c) => r === 4 && c === 6),
      ['chart', 'multiplication'],
    ),
    step(
      'same',
      bi('Row 7 and column 7 have the same numbers: 7 × 3 = 3 × 7 = 21. The order does not change the product.', 'पंक्ति 7 और स्तंभ 7 में एक जैसी संख्याएँ हैं: 7 × 3 = 3 × 7 = 21। क्रम बदलने से गुणनफल नहीं बदलता।'),
      d => chart(d, 0.2, (r, c) => r === 7 || c === 7, 0.1),
      ['column', 'same'],
    ),
    step(
      'even',
      bi(`Rows ${evenRows().join(', ')} have only even products. No row has only odd products.`, `पंक्तियाँ ${evenRows().join(', ')} में केवल सम गुणनफल हैं। किसी पंक्ति में केवल विषम गुणनफल नहीं हैं।`),
      d => chart(d, 0.2, r => evenRows().includes(r), 0.1),
      ['number', 'line'],
    ),
    step(
      'row-8',
      bi(`Row 8 ends in ${onesOfRow(8).slice(0, 5).join(', ')} again and again. So 11 × 8 ends in 8, 12 × 8 in 6, 13 × 8 in 4.`, `पंक्ति 8 के इकाई अंक ${onesOfRow(8).slice(0, 5).join(', ')} बार-बार आते हैं। तो 11 × 8 का इकाई 8, 12 × 8 का 6, 13 × 8 का 4।`),
      d => chart(d, 0.2, r => r === 8, 0.1),
      ['digit', 'pattern'],
      askNum(bi('What is the ones digit of 12 × 8?', '12 × 8 का इकाई अंक क्या है?'), (12 * 8) % 10, [2, 8], 0, bi('12 × 8 = 96. The pattern 8, 6, 4, 2, 0 starts again.', '12 × 8 = 96। 8, 6, 4, 2, 0 फिर से आता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Multiples of 10 and 100 (p. 137, 142-143).

/** A small wheeled thing (tricycle, car or bike) with `wheels` wheels, centred on c. */
function vehicle(d: Draw, c: Pt, wheels: number, at: number): void {
  const w = 34;
  d.rect([c[0] - w / 2, c[1] - 16], [c[0] + w / 2, c[1]], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at, dur: 0.2 });
  for (let i = 0; i < wheels; i++) {
    const x = c[0] - w / 2 + ((i + 0.5) * w) / wheels;
    d.circle([x, c[1] + 5], 5, { role: 'ink', stroke: 2, at: at + 0.1, dur: 0.1 });
  }
}

/** Groups of ten vehicles drawn as one vehicle with "× 10" beside it, and the wheels written under each group. */
function groupsOfTen(d: Draw, groups: number, wheels: number, y: number, at: number): void {
  for (let g = 0; g < groups; g++) {
    const x = 50 + g * 90;
    box(d, x - 40, y - 26, 80, 58, '', { at: at + g * 0.5, fill: 'tint', fillOpacity: 0.3 });
    vehicle(d, [x - 12, y], wheels, at + g * 0.5 + 0.1);
    d.text([x + 22, y - 2], '× 10', { size: 13, at: at + g * 0.5 + 0.2 });
    d.text([x, y + 50], bi(`${10 * wheels} wheels`, `${10 * wheels} पहिये`), { size: 13, role: 'primary', at: at + g * 0.5 + 0.3 });
  }
}

const tens: Lesson = {
  id: 'c4-maths-ch9-tens-hundreds',
  section: 'tens',
  title: bi('Multiplying by tens and hundreds', 'दहाई और सैकड़े से गुणा'),
  steps: [
    step(
      'tricycles',
      bi(`10 tricycles have 10 × 3 = 30 wheels. 20 tricycles have 30 + 30 = ${20 * 3} wheels.`, `10 तिपहिया साइकिलों में 10 × 3 = 30 पहिये। 20 में 30 + 30 = ${20 * 3} पहिये।`),
      d => {
        groupsOfTen(d, 2, 3, 80, 0.2);
        equation(d, same(`20 × 3 = 30 + 30 = ${20 * 3}`), 1.8);
      },
      ['wheel', 'multiplication'],
    ),
    step(
      'cars',
      bi(`10 cars have 10 × 4 = 40 wheels. 30 cars have 40 + 40 + 40 = ${30 * 4} wheels. 30 × 4 is 3 times 10 × 4.`, `10 कारों में 10 × 4 = 40 पहिये। 30 कारों में 40 + 40 + 40 = ${30 * 4} पहिये। 30 × 4, 10 × 4 का 3 गुना है।`),
      d => {
        groupsOfTen(d, 3, 4, 80, 0.2);
        equation(d, same(`30 × 4 = 40 + 40 + 40 = ${30 * 4}`), 2.2);
      },
      ['wheel', 'vehicle'],
    ),
    step(
      'hundreds',
      bi('Look at the pattern: 4 × 3 = 12, 40 × 3 = 120, 400 × 3 = 1200. 100 cars with 4 people carry 400 people.', 'प्रतिरूप देखो: 4 × 3 = 12, 40 × 3 = 120, 400 × 3 = 1200। 4-4 लोगों वाली 100 कारों में 400 लोग।'),
      d => {
        const rows = [
          [1, 3],
          [10, 3],
          [100, 3],
        ].map(([a, b]) => [`${a} × ${b}`, T((a ?? 0) * (b ?? 0))]);
        const rows2 = [
          [4, 3],
          [40, 3],
          [400, 3],
        ].map(([a, b]) => [`${a} × ${b}`, T((a ?? 0) * (b ?? 0))]);
        table(d, 20, 40, [76, 56], 36, rows, { at: 0.2, every: 0.6, size: 15 });
        table(d, 168, 40, [76, 60], 36, rows2, { at: 1.6, every: 0.6, size: 15 });
        d.text([160, 182], bi('a zero more each time', 'हर बार एक शून्य अधिक'), { size: 15, role: 'accent', at: 3.2 });
      },
      ['100 hundred', 'pattern'],
      askNum(bi('500 cars each carry 4 people. How many people is that?', '500 कारों में 4-4 लोग हैं। कुल कितने लोग?'), 500 * 4, [200, 20000], 0, bi('5 × 4 = 20, so 500 × 4 = 2000.', '5 × 4 = 20, तो 500 × 4 = 2000।')),
    ),
  ],
};

/** A "split the multiplier" table like the book's: × k, then each part with its product, then the total. */
function splitTable(d: Draw, n: number, k: number, at: number, x = 70): void {
  const ps = parts(n);
  table(d, x, 30, [70, 110], 32, [['×', T(k)], ...ps.map(p => [T(p), `${p} × ${k} = ${p * k}`]), [T(n), T(n * k)]], { at, every: 0.6, head: 1, size: 15, hot: [[ps.length + 1, 1]] });
  equation(d, same(`${n} × ${k} = ${ps.map(p => p * k).join(' + ')} = ${n * k}`), at + 0.6 * (ps.length + 2), { size: 16 });
}

export const BOXES = { boxes: 18, each: 4 } as const;
export const CARTS = { carts: 23, rods: 8 } as const;
export const POND = { geese: 25, sheep: 12 } as const;
export const pondLegs = POND.geese * 2 + POND.sheep * 4;

const splitTens: Lesson = {
  id: 'c4-maths-ch9-split-tens',
  section: 'tens',
  title: bi('Break the number into tens', 'संख्या को दहाइयों में तोड़ो'),
  steps: [
    step(
      'boxes',
      bi(`Radha packs 18 boxes of 4 cupcakes. 10 boxes hold 40 and 8 boxes hold 32. In all ${BOXES.boxes * BOXES.each}.`, `राधा 4-4 कपकेक के 18 डिब्बे भरती है। 10 डिब्बों में 40 और 8 में 32। कुल ${BOXES.boxes * BOXES.each}।`),
      d => splitTable(d, BOXES.boxes, BOXES.each, 0.2),
      ['box', 'multiplication'],
    ),
    step(
      'carts',
      bi(`A bullock cart needs 8 bamboo rods. 23 carts: 20 × 8 = 160 and 3 × 8 = 24. In all ${CARTS.carts * CARTS.rods} rods.`, `एक बैलगाड़ी में बाँस के 8 डंडे। 23 गाड़ियाँ: 20 × 8 = 160 और 3 × 8 = 24। कुल ${CARTS.carts * CARTS.rods} डंडे।`),
      d => splitTable(d, CARTS.carts, CARTS.rods, 0.2),
      ['rods', 'multiplication'],
    ),
    step(
      'legs',
      bi(`Chippi sees 25 geese and 12 sheep. Geese: 25 × 2 = 50 legs. Sheep: 12 × 4 = 48 legs. In all ${pondLegs} legs.`, `चिप्पी 25 हंस और 12 भेड़ें देखती है। हंस: 25 × 2 = 50 पैर। भेड़ें: 12 × 4 = 48 पैर। कुल ${pondLegs} पैर।`),
      d => {
        table(d, 30, 40, [90, 80, 90], 36, [[bi('animal', 'जंतु'), bi('legs', 'पैर'), bi('all legs', 'कुल पैर')], [bi(`${POND.geese} geese`, `${POND.geese} हंस`), '2', `${POND.geese} × 2 = ${POND.geese * 2}`], [bi(`${POND.sheep} sheep`, `${POND.sheep} भेड़ें`), '4', `${POND.sheep} × 4 = ${POND.sheep * 4}`]], { at: 0.2, every: 0.7, head: 1, size: 14 });
        equation(d, same(`${POND.geese * 2} + ${POND.sheep * 4} = ${pondLegs}`), 2.2);
      },
      ['how many', 'multiplication'],
      askNum(bi('How many legs does Chippi see in all?', 'चिप्पी को कुल कितने पैर दिखते हैं?'), pondLegs, [74, 37], 2, bi('50 legs of geese and 48 legs of sheep: 98.', 'हंसों के 50 और भेड़ों के 48 पैर: 98।')),
    ),
  ],
};

export const AUTOS = { autos: 125, seats: 8 } as const;
export const KULHADS = { boxes: 174, each: 6 } as const;
export const PENCILS = { students: 465, each: 2 } as const;
export const MELA = { children: 234, rupees: 5 } as const;

const bigMultiply: Lesson = {
  id: 'c4-maths-ch9-big-multiply',
  section: 'tens',
  title: bi('Bigger multiplications', 'बड़े गुणा'),
  steps: [
    step(
      'autos',
      bi(`An electric auto carries 8 people. 125 autos: 800 + 160 + 40 = ${AUTOS.autos * AUTOS.seats} people in one round.`, `एक इलेक्ट्रिक ऑटो में 8 यात्री। 125 ऑटो: 800 + 160 + 40 = एक बार में ${AUTOS.autos * AUTOS.seats} यात्री।`),
      d => splitTable(d, AUTOS.autos, AUTOS.seats, 0.2),
      ['autorickshaw', 'passenger'],
    ),
    step(
      'kulhads',
      bi(`Kahlu and Rabia pack 6 kulhads in a box. 174 boxes: 600 + 420 + 24 = ${KULHADS.boxes * KULHADS.each} kulhads.`, `कहलू और राबिया एक डिब्बे में 6 कुल्हड़ रखते हैं। 174 डिब्बे: 600 + 420 + 24 = ${KULHADS.boxes * KULHADS.each} कुल्हड़।`),
      d => splitTable(d, KULHADS.boxes, KULHADS.each, 0.2),
      ['box', 'multiplication'],
    ),
    step(
      'pencils',
      bi(`465 students get 2 pencils each: 800 + 120 + 10 = ${PENCILS.students * PENCILS.each} pencils.`, `465 विद्यार्थियों को 2-2 पेंसिलें: 800 + 120 + 10 = ${PENCILS.students * PENCILS.each} पेंसिलें।`),
      d => splitTable(d, PENCILS.students, PENCILS.each, 0.2),
      ['multiplication', 'product'],
      askNum(bi('How many pencils does the school need?', 'विद्यालय को कितनी पेंसिलें चाहिए?'), PENCILS.students * PENCILS.each, [467, 865], 1, bi('465 × 2 = 800 + 120 + 10 = 930.', '465 × 2 = 800 + 120 + 10 = 930।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Division by taking away groups (p. 140-141, 145-147).

export const TEMPOS = takeAway(58, 3, [10, 5, 3, 1]);
export const COWS = takeAway(88, 4, [10, 10, 2]);
export const SHUTTLES = takeAway(50, 4, [10, 2]);
export const BOATS = takeAway(108, 9, [5, 5, 2]);

/** The book's take-away table: what is used, for how many groups, and what is left. */
function takeAwayTable(d: Draw, total: number, size: number, steps: ReturnType<typeof takeAway>['steps'], used: Bi, groups: Bi, at: number): void {
  table(
    d,
    24,
    38,
    [92, 92, 88],
    28,
    [[used, groups, bi('left', 'शेष')], ...steps.map(s => [`− ${s.used}`, T(s.groups), T(s.left)])],
    { at, every: 0.6, head: 1, size: 14 },
  );
  d.text([24, 28], `${total} ÷ ${size}`, { size: 15, role: 'primary', at, anchor: 'start' });
}

const takeAwayLesson: Lesson = {
  id: 'c4-maths-ch9-take-away',
  section: 'division',
  title: bi('Share by taking away groups', 'समूह घटाकर बाँटना'),
  steps: [
    step(
      'tempos',
      bi(`58 wheels, 3 on each tempo. Take away 30, 15, 9, 3: ${TEMPOS.quotient} tempos, and ${TEMPOS.remainder} wheel is left.`, `58 पहिये, हर टेम्पो में 3। 30, 15, 9, 3 घटाओ: ${TEMPOS.quotient} टेम्पो, और ${TEMPOS.remainder} पहिया शेष।`),
      d => {
        takeAwayTable(d, 58, 3, TEMPOS.steps, bi('wheels used', 'लगे पहिये'), bi('tempos', 'टेम्पो'), 0.2);
        equation(d, bi(`10 + 5 + 3 + 1 = ${TEMPOS.quotient} tempos`, `10 + 5 + 3 + 1 = ${TEMPOS.quotient} टेम्पो`), 3);
      },
      ['wheel', 'division'],
    ),
    step(
      'cows',
      bi(`Chippi sees 88 legs of cows. A cow has 4 legs. Take away 40, 40, 8: ${COWS.quotient} cows.`, `चिप्पी को गायों के 88 पैर दिखते हैं। एक गाय के 4 पैर। 40, 40, 8 घटाओ: ${COWS.quotient} गायें।`),
      d => {
        takeAwayTable(d, 88, 4, COWS.steps, bi('legs used', 'लगे पैर'), bi('cows', 'गायें'), 0.2);
        equation(d, bi(`10 + 10 + 2 = ${COWS.quotient} cows`, `10 + 10 + 2 = ${COWS.quotient} गायें`), 2.4);
      },
      ['cow', 'division'],
      askNum(bi('How many cows have 88 legs in all?', 'कुल 88 पैर कितनी गायों के हैं?'), COWS.quotient, [44, 20], 2, bi('22 × 4 = 88.', '22 × 4 = 88।')),
    ),
    step(
      'shuttlecocks',
      bi(`50 shuttlecocks go in boxes of 4. ${SHUTTLES.quotient} boxes are full and ${SHUTTLES.remainder} shuttlecocks are left.`, `50 शटलकॉक 4-4 के डिब्बों में। ${SHUTTLES.quotient} डिब्बे भरते हैं और ${SHUTTLES.remainder} शटलकॉक शेष।`),
      d => {
        takeAwayTable(d, 50, 4, SHUTTLES.steps, bi('used', 'लगे'), bi('boxes', 'डिब्बे'), 0.2);
        equation(d, bi(`12 × 4 = 48, ${SHUTTLES.remainder} left`, `12 × 4 = 48, ${SHUTTLES.remainder} शेष`), 1.8);
      },
      ['division', 'box'],
    ),
  ],
};

/** Shares of money (p. 146). */
export const MONEY = [
  { total: 30, among: 3 },
  { total: 900, among: 3 },
] as const;
export const TRUCKS = { tyres: 60, each: 6 } as const;
export const ANTS = { legs: 600, each: 6 } as const;
export const BANDS = { bands: 800, each: 4 } as const;

const shareLesson: Lesson = {
  id: 'c4-maths-ch9-share',
  section: 'division',
  title: bi('Sharing equally', 'बराबर बाँटना'),
  steps: [
    step(
      'boats',
      bi(`9 boats carry 108 people, the same in each. Put 5 in each, then 5 more, then 2 more: ${BOATS.quotient} in each boat.`, `9 नावें 108 व्यक्तियों को ले जाती हैं, हर नाव में बराबर। हर नाव में 5, फिर 5 और, फिर 2 और: हर नाव में ${BOATS.quotient}।`),
      d => {
        for (let b = 0; b < 9; b++) {
          const x = 22 + b * 34;
          d.path([[x - 14, 120], [x + 14, 120], [x + 9, 132], [x - 9, 132]], { role: 'ink', stroke: 2, at: 0.1 + b * 0.05, dur: 0.2 });
          let filled = 0;
          BOATS.steps.forEach((s, k) => {
            for (let i = 0; i < s.groups; i++) {
              const n = filled + i;
              d.circle([x - 6 + (n % 2) * 12, 112 - Math.floor(n / 2) * 10], 4, { role: k === 2 ? 'accent' : 'primary', fill: k === 2 ? 'accent' : 'primary', fillOpacity: k === 1 ? 0.2 : 0.7, stroke: 1.2, at: 0.6 + k * 1 + b * 0.04, dur: 0.1 });
            }
            filled += s.groups;
          });
        }
        d.text([160, 160], bi('5 + 5 + 2 = 12 in each boat', 'हर नाव में 5 + 5 + 2 = 12'), { size: 15, role: 'accent', at: 3.4 });
        equation(d, same(`9 × 12 = ${9 * 12}`), 3.8);
      },
      ['boat', 'share'],
    ),
    step(
      'money',
      bi(`₹30 shared by 3 children: ₹${MONEY[0].total / MONEY[0].among} each. ₹900 shared by 3: ₹${MONEY[1].total / MONEY[1].among} each.`, `₹30, 3 बच्चों में: हर एक को ₹${MONEY[0].total / MONEY[0].among}। ₹900, 3 में: हर एक को ₹${MONEY[1].total / MONEY[1].among}।`),
      d => {
        const rows = [1, 10, 100].map(t => [3, 9].map(b => `${b * t} ÷ 3 = ${(b * t) / 3}`));
        table(d, 50, 36, [110, 110], 34, rows, { at: 0.2, every: 0.8, size: 15, hot: [[1, 0], [2, 1]] });
        d.text([160, 182], bi('ten times as much to share, ten times each share', 'दस गुना बाँटो, तो हर हिस्सा दस गुना'), { size: 13, role: 'accent', at: 2.8 });
      },
      ['share', 'coin'],
    ),
    step(
      'chippi',
      bi(`A truck has 6 tyres: 60 tyres are ${TRUCKS.tyres / TRUCKS.each} trucks. An ant has 6 legs: 600 legs are ${ANTS.legs / ANTS.each} ants.`, `एक ट्रक में 6 पहिये: 60 पहिये = ${TRUCKS.tyres / TRUCKS.each} ट्रक। एक चींटी के 6 पैर: 600 पैर = ${ANTS.legs / ANTS.each} चींटियाँ।`),
      d => {
        table(d, 40, 40, [120, 120], 40, [[bi('60 ÷ 6', '60 ÷ 6'), T(TRUCKS.tyres / TRUCKS.each)], [bi('600 ÷ 6', '600 ÷ 6'), T(ANTS.legs / ANTS.each)], [bi('800 ÷ 4', '800 ÷ 4'), T(BANDS.bands / BANDS.each)]], { at: 0.2, every: 0.8, size: 16 });
        d.text([160, 194], bi('6 ÷ 6 = 1, so 60 ÷ 6 = 10 and 600 ÷ 6 = 100', '6 ÷ 6 = 1, तो 60 ÷ 6 = 10 और 600 ÷ 6 = 100'), { size: 13, role: 'primary', at: 2.8 });
      },
      ['truck', 'ant', 'division'],
      askNum(bi('800 rubber bands go 4 in a packet. How many packets?', '800 रबर बैंड, हर थैली में 4। कितनी थैलियाँ?'), BANDS.bands / BANDS.each, [20, 400], 1, bi('8 ÷ 4 = 2, so 800 ÷ 4 = 200.', '8 ÷ 4 = 2, तो 800 ÷ 4 = 200।')),
    ),
  ],
};

export const BUSES = { children: 245, buses: 7 } as const;
export const TOY_TRAIN = { km: 88, days: 7 } as const;
export const RAFTS = { people: 259, each: 7 } as const;
export const ANU = { save: 45, months: 6 } as const;
export const anuTotal = ANU.save * ANU.months;
export const RAJU = { tripsADay: 8 } as const;

const stories: Lesson = {
  id: 'c4-maths-ch9-stories',
  section: 'division',
  title: bi('Trips, rafts and savings', 'यात्राएँ, राफ्ट और बचत'),
  steps: [
    step(
      'buses',
      bi(`245 children ride in 7 buses, the same in each. ${BUSES.children / BUSES.buses} children in each bus, because 7 × 35 = 245.`, `245 विद्यार्थी 7 बसों में, हर बस में बराबर। हर बस में ${BUSES.children / BUSES.buses}, क्योंकि 7 × 35 = 245।`),
      d => {
        for (let b = 0; b < BUSES.buses; b++) box(d, 14 + b * 42, 70, 38, 50, same(BUSES.children / BUSES.buses), { at: 0.2 + b * 0.3, size: 14, fill: 'tint' });
        d.text([160, 60], bi('7 buses', '7 बसें'), { size: 15, at: 0.2 });
        equation(d, same(`245 ÷ 7 = ${BUSES.children / BUSES.buses}`), 2.6);
      },
      ['bus', 'division'],
    ),
    step(
      'toy-train',
      bi(`The Toy Train in Darjeeling runs ${TOY_TRAIN.km} km every day. In a week it runs 88 × 7 = ${TOY_TRAIN.km * TOY_TRAIN.days} km.`, `दार्जिलिंग की टॉय ट्रेन हर दिन ${TOY_TRAIN.km} कि.मी. चलती है। एक सप्ताह में 88 × 7 = ${TOY_TRAIN.km * TOY_TRAIN.days} कि.मी.।`),
      d => splitTable(d, TOY_TRAIN.km, TOY_TRAIN.days, 0.2),
      ['train', 'journey'],
    ),
    step(
      'rafts',
      bi(`259 people go rafting, 7 in each raft. They need ${RAFTS.people / RAFTS.each} rafts, because 37 × 7 = 259.`, `259 व्यक्ति राफ्टिंग करते हैं, हर राफ्ट में 7। ${RAFTS.people / RAFTS.each} राफ्ट लगते हैं, क्योंकि 37 × 7 = 259।`),
      d => {
        const t = takeAway(RAFTS.people, RAFTS.each, [30, 5, 2]);
        takeAwayTable(d, RAFTS.people, RAFTS.each, t.steps, bi('people', 'व्यक्ति'), bi('rafts', 'राफ्ट'), 0.2);
        equation(d, bi(`30 + 5 + 2 = ${t.quotient} rafts`, `30 + 5 + 2 = ${t.quotient} राफ्ट`), 2.4);
      },
      ['raft', 'division'],
    ),
    step(
      'anu',
      bi(`Anu saves ₹45 a month. In 6 months she has ₹${anuTotal}. Shared by 6 friends: ₹${anuTotal / 6} each. By 3: ₹${anuTotal / 3} each.`, `अनु हर महीने ₹45 बचाती है। 6 महीने में ₹${anuTotal}। 6 मित्रों में: हर एक को ₹${anuTotal / 6}। 3 में: ₹${anuTotal / 3}।`),
      d => {
        table(d, 30, 40, [150, 110], 40, [[bi('6 months', '6 महीने'), `45 × 6 = ${anuTotal}`], [bi('6 friends', '6 मित्र'), `${anuTotal} ÷ 6 = ${anuTotal / 6}`], [bi('3 friends', '3 मित्र'), `${anuTotal} ÷ 3 = ${anuTotal / 3}`]], { at: 0.2, every: 0.8, size: 15 });
        d.text([160, 196], bi('fewer friends, bigger share', 'कम मित्र, बड़ा हिस्सा'), { size: 14, role: 'accent', at: 2.8 });
      },
      ['coin', 'share'],
      askAt(bi('Anu shares her ₹270 among 3 friends. How much does each get?', 'अनु ₹270 को 3 मित्रों में बाँटती है। हर एक को कितना मिलेगा?'), same(`₹${anuTotal / 3}`), [same(`₹${anuTotal / 6}`), same('₹30')], 0, bi('3 × 90 = 270.', '3 × 90 = 270।')),
    ),
    step(
      'raju',
      bi(`Raju makes 8 auto trips a day. So 7 days give ${RAJU.tripsADay * 7} trips and 4 weeks give ${RAJU.tripsADay * 28}. His money and time cannot be found.`, `राजू दिन में 8 चक्कर लगाता है। 7 दिनों में ${RAJU.tripsADay * 7} और 4 सप्ताह में ${RAJU.tripsADay * 28} चक्कर। उसकी कमाई और समय पता नहीं चलते।`),
      d => {
        table(d, 20, 36, [190, 90], 34, [[bi('trips in 7 days', '7 दिनों में चक्कर'), `8 × 7 = ${RAJU.tripsADay * 7}`], [bi('trips in 4 weeks', '4 सप्ताह में चक्कर'), `8 × 28 = ${RAJU.tripsADay * 28}`], [bi('money in a day', 'एक दिन की कमाई'), '?'], [bi('time for one trip', 'एक चक्कर का समय'), '?']], { at: 0.2, every: 0.6, size: 14 });
        d.text([160, 200], bi('? : the book does not tell us', '? : किताब यह नहीं बताती'), { size: 14, role: 'accent', at: 2.8 });
      },
      ['autorickshaw', 'question'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Always, sometimes or never true (p. 148).

export type Truth = 'always' | 'sometimes' | 'never';
/** The book's six statements, each with the answer checked on the numbers 1 to 100. */
export const STATEMENTS: ReadonlyArray<{ text: Bi; test: (n: number) => boolean }> = [
  { text: bi('× 10 gives 0 in the ones place', '10 से गुणा करने पर इकाई में 0'), test: n => (n * 10) % 10 === 0 },
  { text: bi('× 2 gives an odd number', '2 से गुणा करने पर विषम संख्या'), test: n => (n * 2) % 2 === 1 },
  { text: bi('× 5 gives 5 in the ones place', '5 से गुणा करने पर इकाई में 5'), test: n => (n * 5) % 10 === 5 },
  { text: bi('after an odd number comes an even one', 'विषम संख्या के बाद सम संख्या'), test: n => n % 2 === 0 || (n + 1) % 2 === 0 },
  { text: bi('half of a number is even', 'किसी संख्या का आधा सम होता है'), test: n => n % 2 === 0 && (n / 2) % 2 === 0 },
  { text: bi('adding 0 makes a number 1 more', '0 जोड़ने पर संख्या 1 बढ़ती है'), test: n => n + 0 === n + 1 },
];
export function truthOf(test: (n: number) => boolean): Truth {
  const results = Array.from({ length: 100 }, (_, i) => test(i + 1));
  return results.every(Boolean) ? 'always' : results.some(Boolean) ? 'sometimes' : 'never';
}
export const TRUTH: Record<Truth, Bi> = { always: bi('always true', 'सदैव सत्य'), sometimes: bi('sometimes true', 'कभी-कभी सत्य'), never: bi('never true', 'सदैव असत्य') };

const examples: Record<number, Bi> = {
  0: same('4 × 10 = 40, 13 × 10 = 130'),
  1: same('3 × 2 = 6, 7 × 2 = 14'),
  2: same('3 × 5 = 15, 4 × 5 = 20'),
  3: same('7 → 8, 15 → 16'),
  4: same('8 → 4, 10 → 5'),
  5: same('7 + 0 = 7'),
};

function truthBoard(d: Draw, which: Truth, at: number): void {
  const list = STATEMENTS.map((s, i) => ({ ...s, i })).filter(s => truthOf(s.test) === which);
  d.text([160, 34], TRUTH[which], { size: 20, role: which === 'never' ? 'accent' : 'primary', at });
  list.forEach((s, k) => {
    const y = 64 + k * 74;
    box(d, 16, y, 288, 60, '', { at: at + 0.3 + k * 0.8, fill: 'tint', fillOpacity: 0.3 });
    d.text([160, y + 24], s.text, { size: 15, at: at + 0.4 + k * 0.8 });
    d.text([160, y + 48], examples[s.i] ?? same(''), { size: 14, role: 'primary', at: at + 0.7 + k * 0.8 });
  });
}

const always: Lesson = {
  id: 'c4-maths-ch9-always',
  section: 'true',
  title: bi('Always, sometimes or never true?', 'सदैव, कभी-कभी या कभी नहीं?'),
  steps: [
    step('always', bi('Some statements are always true. Every example works.', 'कुछ कथन सदैव सत्य होते हैं। हर उदाहरण में सही।'), d => truthBoard(d, 'always', 0.2), ['statement', 'true']),
    step('sometimes', bi('Some are sometimes true. One example works and another does not.', 'कुछ कथन कभी-कभी सत्य होते हैं। एक उदाहरण में सही, दूसरे में नहीं।'), d => truthBoard(d, 'sometimes', 0.2), ['statement', 'sometimes']),
    step(
      'never',
      bi('Some are never true. No example works.', 'कुछ कथन सदैव असत्य होते हैं। किसी उदाहरण में सही नहीं।'),
      d => truthBoard(d, 'never', 0.2),
      ['statement', 'never'],
      askAt(bi('“× 5 gives 5 in the ones place.” Which is it?', '“5 से गुणा करने पर इकाई में 5।” यह कैसा कथन है?'), TRUTH[truthOf(STATEMENTS[2]?.test ?? (() => false))], [TRUTH.always, TRUTH.never], 1, bi('3 × 5 = 15 has 5, but 4 × 5 = 20 has 0.', '3 × 5 = 15 में 5 है, पर 4 × 5 = 20 में 0।')),
    ),
  ],
};

const sections: Section[] = [
  { id: 'jumps', title: bi('Animal jumps', 'जंतुओं की छलाँग'), ref: '9' },
  { id: 'garden', title: bi('Gulabo’s garden', 'गुलाबो का उद्यान'), ref: '9' },
  { id: 'doubling', title: bi('The doubling magic', 'दुगुने का जादू'), ref: '9' },
  { id: 'chart', title: bi('The multiplication chart', 'गुणन तालिका'), ref: '9' },
  { id: 'tens', title: bi('Multiplying with tens and hundreds', 'दहाई और सैकड़े से गुणा'), ref: '9' },
  { id: 'division', title: bi('Division', 'विभाजन (भाग)'), ref: '9' },
  { id: 'true', title: bi('Always, sometimes, never', 'सदैव, कभी-कभी, कभी नहीं'), ref: '9' },
];

export const CHAPTER_9: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 9,
  topicId: 'class4.maths.9',
  title: chapterTitle(4, 'maths', 9),
  sections,
  lessons: [frogJumps, moreJumps, commonLesson, catRat, garden, arrays, cupcakes, doubling, chartLesson, tens, splitTens, bigMultiply, takeAwayLesson, shareLesson, stories, always],
};
