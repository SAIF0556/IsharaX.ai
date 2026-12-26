/**
 * Chapter games for Class 1 Maths, chapter 8: Fun with Numbers (Numbers 21 to 99) (संख्याओं के साथ खेल (21 से 99
 * तक की संख्याएँ)). Book: Joyful Mathematics, aejm108.pdf / ahjm108.pdf.
 *
 * Counting groups of 10 and some more, making numbers from groups, number names, missing milestones, small to big,
 * and true or false. Every answer is worked out from the numbers drawn.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, nearNumbers, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { groupsSentence, milestonesPicture, numberName, tensOnesPicture, type TenKind } from '@/lineart/gen/class1/maths/pictures8';
import type { Bi } from '@/lineart/scene';

const swapped = (n: number): number => (n % 10) * 10 + Math.floor(n / 10);
/** The answer, its digits swapped (a common slip) and one more, smallest first. */
export const groupOptions = (n: number): number[] => {
  const s = swapped(n);
  const opts = s !== n && s > 0 && s < 100 ? [n, s, n + 1] : nearNumbers(n, 1, 1, 100);
  return [...new Set(opts)].sort((a, b) => a - b);
};

/** How-many rounds: the number and how its groups of 10 are drawn. */
export const COUNT_ROUNDS: readonly { n: number; kind: TenKind }[] = [
  { n: 25, kind: 'box' },
  { n: 37, kind: 'garland' },
  { n: 42, kind: 'bundle' },
  { n: 31, kind: 'garland' },
  { n: 64, kind: 'bundle' },
  { n: 86, kind: 'bundle' },
];

/** Make-a-number rounds: groups of 10 and loose ones. */
export const MAKE_ROUNDS: readonly (readonly [number, number])[] = [
  [3, 6],
  [5, 2],
  [7, 0],
  [4, 9],
  [8, 1],
];

/** Number-name rounds, four numbers each (the book's 21 to 99 tables). */
export const NAME_ROUNDS: readonly (readonly number[])[] = [
  [21, 24, 29, 30],
  [33, 36, 38, 40],
  [45, 47, 49, 50],
  [56, 65, 70, 99],
  [72, 81, 88, 94],
];

/** Missing milestones: the first stone and the hidden one (the book's 34 to 46 road first). */
export const STONE_ROUNDS: readonly (readonly [number, number])[] = [
  [34, 37],
  [39, 42],
  [43, 46],
  [57, 60],
  [76, 79],
];

/** Small-to-big rounds, written smallest first. */
export const ORDER_ROUNDS: readonly (readonly number[])[] = [
  [23, 32, 41],
  [19, 29, 39, 49],
  [45, 54, 60, 72],
  [38, 47, 83],
  [66, 69, 90, 96],
];

/** Claims "a groups and b more is n"; the truth is worked out. */
export const CLAIMS: readonly (readonly [number, number, number])[] = [
  [2, 3, 23],
  [3, 2, 23],
  [5, 0, 50],
  [4, 7, 47],
  [6, 1, 16],
  [9, 9, 99],
];

const sentence = (a: number, b: number): Bi =>
  b ? bi(`${a} bundles of 10 and ${b} sticks`, `10-10 के ${a} गट्ठर और ${b} दातुन`) : bi(`${a} bundles of 10`, `10-10 के ${a} गट्ठर`);

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 8,
  topicId: 'class1.maths.8',
  games: [
    {
      id: 'c1-maths-ch8-how-many',
      kind: 'quiz',
      title: bi('Count the tens', 'दस-दस करके गिनो'),
      intro: bi('Every box, garland or bundle has 10. Count them, then the rest.', 'हर डिब्बे, माला या गट्ठर में 10 हैं। उन्हें गिनो, फिर बाक़ी।'),
      rounds: COUNT_ROUNDS.map(({ n, kind }) =>
        numberQuiz(bi('How many in all?', 'कुल कितने हैं?'), n, groupOptions(n), groupsSentence(n, kind), picture(d => tensOnesPicture(d, n, kind))),
      ),
    },
    {
      id: 'c1-maths-ch8-make',
      kind: 'fill_blank',
      title: bi('Make the number', 'संख्या बनाओ'),
      intro: bi('Groups of 10 first, then the loose ones.', 'पहले 10 के समूह, फिर खुले।'),
      rounds: MAKE_ROUNDS.map(([a, b]) => {
        const n = 10 * a + b;
        return fillNumber(
          bi(`${sentence(a, b).en} make ___.`, `${sentence(a, b).hi} = ___`),
          n,
          groupOptions(n),
          bi(`${a} bundles make ${10 * a}${b ? `, and ${b} more make ${n}` : ''}.`, `${a} गट्ठर = ${10 * a}${b ? `, और ${b} = ${n}` : ''}।`),
        );
      }),
    },
    {
      id: 'c1-maths-ch8-names',
      kind: 'match',
      title: bi('Number names', 'संख्याओं के नाम'),
      intro: bi('Join each number to its name.', 'हर संख्या को उसके नाम से मिलाओ।'),
      rounds: NAME_ROUNDS.map(r => ({
        prompt: bi('Join the number and its name.', 'संख्या और उसका नाम मिलाओ।'),
        pairs: r.map(n => ({ left: bi(String(n), String(n)), right: numberName(n) })),
        why: bi(r.map(n => `${n} is ${numberName(n).en.toLowerCase()}`).join(', ') + '.', r.map(n => `${n} = ${numberName(n).hi}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch8-milestones',
      kind: 'quiz',
      title: bi('Missing milestone', 'छूटा पत्थर'),
      intro: bi('Count along the road. Which number is hidden?', 'सड़क पर आगे गिनो। कौन-सी संख्या छिपी है?'),
      rounds: STONE_ROUNDS.map(([start, gap], i) =>
        numberQuiz(
          bi('Which number is hidden?', 'कौन-सी संख्या छिपी है?'),
          gap,
          nearNumbers(gap, i, 1, 100),
          bi(`${gap - 1}, ${gap}, ${gap + 1}.`, `${gap - 1}, ${gap}, ${gap + 1}।`),
          picture(d => milestonesPicture(d, start, 6, [gap])),
        ),
      ),
    },
    {
      id: 'c1-maths-ch8-small-to-big',
      kind: 'order',
      title: bi('Small to big', 'छोटी से बड़ी'),
      intro: bi('Put the smallest number first.', 'सबसे छोटी संख्या पहले रखो।'),
      rounds: ORDER_ROUNDS.map(r => ({
        prompt: bi('Smallest first.', 'सबसे छोटी पहले।'),
        items: r.map(n => bi(String(n), String(n))),
        why: bi('Fewer tens means smaller. Same tens: look at the rest.', 'कम दस = छोटी संख्या। दस बराबर हों तो बाक़ी देखो।'),
      })),
    },
    {
      id: 'c1-maths-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Bundles of 10 first, then the sticks.', 'पहले 10 के गट्ठर, फिर दातुन।'),
      rounds: CLAIMS.map(([a, b, n]) => {
        const real = 10 * a + b;
        return {
          statement: bi(`${sentence(a, b).en} make ${n}.`, `${sentence(a, b).hi} = ${n}`),
          isTrue: real === n,
          why: real === n ? bi(`${a} tens is ${10 * a}${b ? `, and ${b} more is ${n}` : ''}.`, `${a} गट्ठर = ${10 * a}${b ? `, और ${b} = ${n}` : ''}।`) : bi(`They make ${real}, not ${n}.`, `इनसे ${real} बनता है, ${n} नहीं।`),
        };
      }),
    },
  ],
};
