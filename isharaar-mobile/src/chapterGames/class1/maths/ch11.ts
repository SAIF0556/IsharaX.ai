/**
 * Chapter games for Class 1 Maths, chapter 11: How Many Times? (Multiplication) (कितनी बार? (गुणा)).
 * Book: Joyful Mathematics, aejm111.pdf / ahjm111.pdf.
 *
 * Totals of equal groups from pictures, "times" matched to repeated adding, how many groups, sorting by what they
 * make, and true or false. Every total is worked out from the group numbers; all stay within 20.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { GROUP_WORDS, groupsPicture, repeatSum, type GroupKind } from '@/lineart/gen/class1/maths/pictures11';
import type { Bi } from '@/lineart/scene';

type Groups = readonly [number, number];

/** Picture rounds: groups, size and how they are drawn (our own numbers; the cycles come from the project). */
export const COUNT_ROUNDS: readonly { g: Groups; kind: GroupKind }[] = [
  { g: [3, 2], kind: 'cycle' },
  { g: [4, 3], kind: 'bogie' },
  { g: [2, 5], kind: 'crate' },
  { g: [5, 2], kind: 'pack' },
  { g: [3, 4], kind: 'cabin' },
  { g: [4, 4], kind: 'basket' },
];

/** "times" to repeated adding, three or four to a round, all totals different inside a round. */
export const MATCH_ROUNDS: readonly (readonly Groups[])[] = [
  [
    [2, 2],
    [3, 3],
    [4, 2],
  ],
  [
    [2, 5],
    [3, 2],
    [4, 3],
    [5, 1],
  ],
  [
    [3, 4],
    [2, 3],
    [5, 2],
  ],
  [
    [4, 4],
    [2, 4],
    [3, 5],
    [6, 1],
  ],
  [
    [5, 3],
    [2, 6],
    [4, 5],
  ],
];

/** How-many-groups rounds: the size and the number of groups to find. */
export const GROUP_ROUNDS: readonly Groups[] = [
  [5, 2],
  [3, 3],
  [4, 2],
  [2, 5],
  [6, 3],
];

/** Sort rounds: two totals and the "times" that make each. */
export const SORT_ROUNDS: readonly { targets: readonly [number, number]; items: readonly Groups[] }[] = [
  {
    targets: [6, 8],
    items: [
      [3, 2],
      [2, 4],
      [2, 3],
      [4, 2],
    ],
  },
  {
    targets: [10, 12],
    items: [
      [5, 2],
      [3, 4],
      [2, 5],
      [4, 3],
      [6, 2],
    ],
  },
  {
    targets: [9, 12],
    items: [
      [3, 3],
      [2, 6],
      [4, 3],
    ],
  },
  {
    targets: [8, 10],
    items: [
      [4, 2],
      [2, 5],
      [2, 4],
      [5, 2],
    ],
  },
  {
    targets: [15, 16],
    items: [
      [5, 3],
      [4, 4],
      [3, 5],
      [2, 8],
    ],
  },
];

/** True-or-false claims "a times b is n". */
export const CLAIMS: readonly (readonly [number, number, number])[] = [
  [4, 2, 8],
  [3, 3, 6],
  [5, 4, 20],
  [2, 5, 7],
  [6, 3, 18],
  [3, 2, 5],
];

const times = ([a, b]: Groups): Bi => bi(`${a} times ${b}`, `${a} बार ${b}`);
const adds = ([a, b]: Groups): string => Array.from({ length: a }, () => String(b)).join(' + ');

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 11,
  topicId: 'class1.maths.11',
  games: [
    {
      id: 'c1-maths-ch11-in-all',
      kind: 'quiz',
      title: bi('How many in all?', 'कुल कितने?'),
      intro: bi('Every group has the same number. Add them up.', 'हर समूह में बराबर हैं। सबको जोड़ो।'),
      rounds: COUNT_ROUNDS.map(({ g: [a, b], kind }) => {
        const w = GROUP_WORDS[kind];
        return numberQuiz(
          bi(`How many ${w.thing.en} in all?`, `कुल ${w.feminine ? 'कितनी' : 'कितने'} ${w.thing.hi}?`),
          a * b,
          [b * (a - 1), a * b, b * (a + 1)],
          bi(`${repeatSum(a, b)}.`, `${repeatSum(a, b)}।`),
          picture(d => groupsPicture(d, a, b, kind)),
        );
      }),
    },
    {
      id: 'c1-maths-ch11-match',
      kind: 'match',
      title: bi('Times and adding', 'बार और जोड़'),
      intro: bi('"3 times 2" means 2 + 2 + 2. Join the pairs.', '"3 बार 2" मतलब 2 + 2 + 2। जोड़े मिलाओ।'),
      rounds: MATCH_ROUNDS.map(r => ({
        prompt: bi('Join each one to its adding.', 'हर एक को उसके जोड़ से मिलाओ।'),
        pairs: r.map(g => ({ left: times(g), right: bi(adds(g), adds(g)) })),
        why: bi(r.map(([a, b]) => `${a} times ${b} = ${a * b}`).join(', ') + '.', r.map(([a, b]) => `${a} बार ${b} = ${a * b}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch11-how-many-times',
      kind: 'fill_blank',
      title: bi('How many times?', 'कितनी बार?'),
      intro: bi('Count how many times the number is added.', 'गिनो कि संख्या कितनी बार जुड़ी है।'),
      rounds: GROUP_ROUNDS.map(([a, b]) =>
        fillNumber(
          bi(`${adds([a, b])} is ___ times ${b}.`, `${adds([a, b])} = ___ बार ${b}`),
          a,
          a > 1 ? [a - 1, a, a + 1] : [a, a + 1, a + 2],
          bi(`${b} is added ${a} times.`, `${b} को ${a} बार जोड़ा गया।`),
        ),
      ),
    },
    {
      id: 'c1-maths-ch11-makes',
      kind: 'sort',
      title: bi('What does it make?', 'कितना बनता है?'),
      intro: bi('Work out each one. Put it with its total.', 'हर एक हल करो। उसके कुल के साथ रखो।'),
      rounds: SORT_ROUNDS.map(({ targets, items }) => ({
        prompt: bi('Which total?', 'कौन-सा कुल?'),
        bins: targets.map(t => bi(`Makes ${t}`, `${t} बनता है`)),
        items: items.map(g => ({ text: times(g), bin: targets.indexOf(g[0] * g[1]) })),
        why: bi(items.map(([a, b]) => `${a} times ${b} = ${a * b}`).join(', ') + '.', items.map(([a, b]) => `${a} बार ${b} = ${a * b}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Add the groups. Is the total right?', 'समूह जोड़ो। क्या कुल सही है?'),
      rounds: CLAIMS.map(([a, b, n]) => ({
        statement: bi(`${a} times ${b} is ${n}.`, `${a} बार ${b} = ${n}`),
        isTrue: a * b === n,
        why: a * b === n ? bi(`${repeatSum(a, b)}.`, `${repeatSum(a, b)}।`) : bi(`${repeatSum(a, b)}, not ${n}.`, `${repeatSum(a, b)}, ${n} नहीं।`),
      })),
    },
  ],
};
