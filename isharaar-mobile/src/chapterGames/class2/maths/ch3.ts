/**
 * Chapter games for Class 2 Maths, chapter 3: Fun with Numbers. Book: Joyful Mathematics, bejm103.pdf /
 * bhjm103.pdf. Game ids start with `c2-maths-ch3-`. Test: __tests__/chapterGames/class2/maths/ch3.test.ts.
 * Every answer is computed with the lesson functions (`lineart/lessons/class2/maths/ch3.ts`).
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { JUMPS, STRIP, blocksIn, growing, land, lands, skip, windowAt, type Growth } from '@/lineart/lessons/class2/maths/ch3';

const signed = (moves: readonly number[]): Bi =>
  bi(moves.map(m => (m > 0 ? `${m} forward` : `${-m} back`)).join(', '), moves.map(m => (m > 0 ? `${m} आगे` : `${-m} पीछे`)).join(', '));

/** Start, moves: the book's strip animals first, then our own. */
const MOVES: Array<[number, number[]]> = [
  [STRIP.butterfly.start, [STRIP.butterfly.flower - STRIP.butterfly.start]],
  [STRIP.bee.start, [STRIP.bee.red - STRIP.bee.start, STRIP.bee.yellow - STRIP.bee.red]],
  [STRIP.squirrel.start, [...STRIP.squirrel.moves]],
  [STRIP.frog.start, [...STRIP.frog.moves]],
  [45, [10, -3]],
  [71, [-5, 2]],
];

const PATTERNS: Array<[number, number]> = [
  [1, 3],
  [40, 5],
  [50, 10],
  [40, -3],
  [70, -5],
  [100, -20],
];

const WINDOWS = [28, 53, 26, 74, 46];

/** Number sets to sort by "said when counting in fives from 0". */
const FIVES_SORT: number[][] = [
  [15, 22, 40, 33, 55, 9],
  [25, 31, 60, 48, 85, 12],
  [35, 44, 70, 18, 95, 27],
  [10, 13, 45, 66, 80, 51],
  [65, 21, 30, 79, 100, 38],
];

const COUNT_ORDER: Array<[number, number]> = [
  [100, -10],
  [40, -3],
  [70, -5],
  [100, -20],
  [20, -2],
];

const blockScene = (kind: Growth, shown: number) =>
  picture(d => {
    let x = 30;
    const s = kind === 'twoRows' ? 18 : 15;
    for (let n = 1; n <= shown; n++) {
      const w = growing(d, kind, n, x, 180, s, { at: 0.2 + (n - 1) * 0.6 });
      d.text([x + w / 2, 206], String(blocksIn(kind, n)), { size: 16, at: 0.5 + (n - 1) * 0.6 });
      x += w + 24;
    }
    d.text([x + 20, 140], '?', { size: 28, role: 'accent', at: 0.4 + shown * 0.6 });
  });

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch3-strip-moves',
    kind: 'quiz',
    title: bi('Where do you land?', 'कहाँ पहुँचोगे?'),
    intro: bi('Forward adds, back takes away. Move one step at a time.', 'आगे जाने पर जुड़ता है, पीछे जाने पर घटता है।'),
    rounds: MOVES.map(([start, moves], i) => {
      const end = land(start, moves);
      return numQuiz(
        bi(`Start on ${start}. Move ${signed(moves).en}.`, `${start} से शुरू करो। ${signed(moves).hi} चलो।`),
        end,
        [end + 2, end - 2, start],
        bi(`${[start, ...moves.map((_, k) => land(start, moves.slice(0, k + 1)))].join(' → ')}`, `${[start, ...moves.map((_, k) => land(start, moves.slice(0, k + 1)))].join(' → ')}`),
        i,
      );
    }),
  },
  {
    id: 'c2-maths-ch3-next-number',
    kind: 'fill_blank',
    title: bi('What comes next?', 'आगे क्या आएगा?'),
    rounds: PATTERNS.map(([start, by], i) => {
      const seq = skip(start, by, 4);
      const next = seq[3] ?? 0;
      return numFill(
        bi(`${seq.slice(0, 3).join(', ')}, ___`, `${seq.slice(0, 3).join(', ')}, ___`),
        next,
        [next + (by > 0 ? 1 : -1), next - by * 2],
        bi(by > 0 ? `Each number is ${by} more.` : `Each number is ${-by} less.`, by > 0 ? `हर संख्या ${by} अधिक है।` : `हर संख्या ${-by} कम है।`),
        i,
      );
    }),
  },
  {
    id: 'c2-maths-ch3-will-you-land',
    kind: 'true_false',
    title: bi('Will you land on it?', 'क्या उस पर पहुँचोगे?'),
    rounds: [
      ...JUMPS.map(j => {
        const yes = lands(j.start, j.by, j.target);
        const near = skip(j.start, j.by, Math.floor((j.target - j.start) / j.by) + 2).filter(v => Math.abs(v - j.target) <= j.by).slice(0, 3);
        return tf(
          bi(`Start at ${j.start}, jump in ${j.by}s. You land on ${j.target}.`, `${j.start} से ${j.by}-${j.by} कूदो। तुम ${j.target} पर पहुँचोगे।`),
          yes,
          bi(`You land on ${near.join(', ')}.`, `तुम ${near.join(', ')} पर पहुँचते हो।`),
        );
      }),
      tf(bi('Chavi counts in twos from 10. She says 43.', 'छवि 10 से दो-दो गिनती है। वह 43 बोलेगी।'), lands(10, 2, 43), bi('10, 12, 14 ... 42, 44. She jumps over 43.', '10, 12, 14 ... 42, 44। 43 छूट जाता है।')),
    ],
  },
  {
    id: 'c2-maths-ch3-number-window',
    kind: 'match',
    title: bi('Number window', 'संख्या खिड़की'),
    intro: bi('On the 1 to 100 chart: up is 10 less, down 10 more, left 1 less, right 1 more.', 'चार्ट पर: ऊपर 10 कम, नीचे 10 अधिक, बाएँ 1 कम, दाएँ 1 अधिक।'),
    rounds: WINDOWS.map(n => {
      const w = windowAt(n);
      return {
        prompt: bi(`The window is on ${n}. Match each box.`, `खिड़की ${n} पर है। हर खाना मिलाओ।`),
        pairs: [
          { left: bi(`above ${n}`, `${n} के ऊपर`), right: num(w.above) },
          { left: bi(`below ${n}`, `${n} के नीचे`), right: num(w.below) },
          { left: bi(`left of ${n}`, `${n} के बाएँ`), right: num(w.left) },
          { left: bi(`right of ${n}`, `${n} के दाएँ`), right: num(w.right) },
        ],
        why: bi(`${w.above} and ${w.below} are 10 away; ${w.left} and ${w.right} are 1 away.`, `${w.above} और ${w.below} में 10 का अंतर है; ${w.left} और ${w.right} में 1 का।`),
      };
    }),
  },
  {
    id: 'c2-maths-ch3-count-back',
    kind: 'order',
    title: bi('Count back', 'उल्टी गिनती'),
    rounds: COUNT_ORDER.map(([start, by]) => ({
      prompt: bi(`Count back in ${-by}s from ${start}.`, `${start} से ${-by}-${-by} पीछे गिनो।`),
      items: skip(start, by, 4).map(n => num(n)),
      why: bi(`Each time take away ${-by}.`, `हर बार ${-by} घटाओ।`),
    })),
  },
  {
    id: 'c2-maths-ch3-fives',
    kind: 'sort',
    title: bi('Counting in fives', 'पाँच-पाँच की गिनती'),
    intro: bi('Count 5, 10, 15, 20 ... Which numbers do you say?', '5, 10, 15, 20 ... गिनो। कौन-सी संख्याएँ बोलोगे?'),
    rounds: FIVES_SORT.map(set => ({
      prompt: bi('Do you say it counting in fives?', 'क्या पाँच-पाँच की गिनती में आती है?'),
      bins: [bi('Said in fives', 'गिनती में आती है'), bi('Not said', 'नहीं आती')],
      items: set.map(n => ({ text: num(n), bin: lands(0, 5, n) ? 0 : 1 })),
      why: bi('Counting in fives says numbers ending in 0 or 5.', 'पाँच-पाँच की गिनती में अंत में 0 या 5 वाली संख्याएँ आती हैं।'),
    })),
  },
  {
    id: 'c2-maths-ch3-blocks-next',
    kind: 'quiz',
    title: bi('Growing blocks', 'बढ़ते ब्लॉक'),
    rounds: (
      [
        ['stairs', 3, [9, 8]],
        ['square', 3, [12, 13]],
        ['twoRows', 2, [10, 12]],
        ['stairs', 2, [5, 4]],
        ['square', 2, [6, 8]],
      ] as Array<[Growth, number, number[]]>
    ).map(([kind, shown, wrongs], i) =>
      numQuiz(
        bi('How many blocks will the next shape have?', 'अगली आकृति में कितने ब्लॉक होंगे?'),
        blocksIn(kind, shown + 1),
        wrongs,
        bi(`${Array.from({ length: shown + 1 }, (_, k) => blocksIn(kind, k + 1)).join(', ')}`, `${Array.from({ length: shown + 1 }, (_, k) => blocksIn(kind, k + 1)).join(', ')}`),
        i + 1,
        blockScene(kind, shown),
      ),
    ),
  },
];

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 3,
  topicId: 'class2.maths.3',
  games: GAMES,
};
