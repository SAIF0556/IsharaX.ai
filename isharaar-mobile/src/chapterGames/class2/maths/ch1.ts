/**
 * Chapter games for Class 2 Maths, chapter 1: A Day at the Beach (Counting in Groups). Book: Joyful Mathematics,
 * bejm101.pdf / bhjm101.pdf. Game ids start with `c2-maths-ch1-`. Test: __tests__/chapterGames/class2/maths/ch1.test.ts.
 * Every answer is computed from the numbers of the lessons (`lineart/lessons/class2/maths/ch1.ts`).
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames, Scene } from '@/chapterGames/types';
import { CHIKOOS, MATCH_CHIKOOS, BLOCK_TABLE, WHO_AM_I, make, onesOf, tensOf } from '@/lineart/lessons/class2/maths/ch1';
import { counters, gridPts, tray } from '@/lineart/gen/class2/maths/kit';

/** Trays of ten chikoos and the loose ones, for a quiz picture. */
function trayScene(n: number): Scene {
  return picture(d => {
    const t = tensOf(n);
    const perRow = 3;
    const rows = Math.ceil(t / perRow);
    for (let i = 0; i < t; i++) {
      const col = i % perRow;
      const row = Math.floor(i / perRow);
      tray(d, 64 + col * 68, 110 + (row - (rows - 1) / 2) * 40, 60, { at: 0.2 + i * 0.2 });
    }
    counters(d, gridPts(onesOf(n), 3, 266, 110, 16), { at: 0.4 + t * 0.2, every: 0.08, r: 6, role: 'accent' });
  });
}

const tensOnes = (n: number): Bi => bi(`${tensOf(n)} tens ${onesOf(n)} ${onesOf(n) === 1 ? 'one' : 'ones'}`, `${tensOf(n)} दहाई ${onesOf(n)} इकाई`);

/** Four numbers taken from the book's "Mark by passing the path" grids. */
const PATHS: number[][] = [
  [65, 73, 92, 53],
  [20, 32, 53, 73],
  [34, 91, 76, 14],
  [11, 19, 23, 53],
  [51, 58, 63, 43],
  [75, 86, 29, 34],
];

const SORT_ROUNDS: number[][] = [
  [67, 35, 76, 53, 29, 92],
  [41, 58, 20, 86, 49, 63],
  [25, 72, 47, 91, 36, 55],
  [80, 14, 69, 32, 57, 43],
  [98, 10, 61, 44, 75, 28],
];

const PAIRS: number[][] = [
  [31, 93, 75, 29],
  [52, 27, 73, 25],
  [24, 36, 72, 69],
  [46, 80, 56, 28],
  [43, 34, 47, 58],
];

const COMPARE: Array<[number, number, 'more' | 'less']> = [
  [67, 76, 'more'],
  [53, 35, 'more'],
  [29, 20, 'more'],
  [47, 43, 'less'],
  [27, 72, 'less'],
  [94, 49, 'less'],
];

const word = { more: bi('more', 'अधिक'), less: bi('less', 'कम') };

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch1-count-trays',
    kind: 'quiz',
    title: bi('Count the chikoos', 'चीकू गिनो'),
    intro: bi('Each tray has 10 chikoos. Count the trays, then the loose ones.', 'हर थाल में 10 चीकू हैं। पहले थाल गिनो, फिर खुले चीकू।'),
    rounds: [...CHIKOOS, ...MATCH_CHIKOOS.slice(0, 2)].map((n, i) =>
      numQuiz(
        bi('How many chikoos are there?', 'कुल कितने चीकू हैं?'),
        n,
        [make(onesOf(n), tensOf(n)), tensOf(n) + onesOf(n)],
        bi(`${tensOf(n)} trays are ${tensOf(n) * 10}. ${tensOf(n) * 10} and ${onesOf(n)} make ${n}.`, `${tensOf(n)} थाल ${tensOf(n) * 10} हैं। ${tensOf(n) * 10} और ${onesOf(n)} मिलकर ${n}।`),
        i,
        trayScene(n),
      ),
    ),
  },
  {
    id: 'c2-maths-ch1-tens-fill',
    kind: 'fill_blank',
    title: bi('Tens and ones', 'दहाई और इकाई'),
    rounds: [...BLOCK_TABLE.slice(1), ...MATCH_CHIKOOS.slice(2)].map((n, i) =>
      numFill(
        bi(`${n} = ___ tens and ${onesOf(n)} ones`, `${n} = ___ दहाई और ${onesOf(n)} इकाई`),
        tensOf(n),
        [onesOf(n), tensOf(n) + 1],
        bi(`The first digit of ${n} tells the tens.`, `${n} का पहला अंक दहाई बताता है।`),
        i + 1,
      ),
    ),
  },
  {
    id: 'c2-maths-ch1-match-numbers',
    kind: 'match',
    title: bi('Match the number', 'संख्या मिलाओ'),
    rounds: PAIRS.map(set => ({
      prompt: bi('Match the tens and ones to the number.', 'दहाई-इकाई को संख्या से मिलाओ।'),
      pairs: set.map(n => ({ left: tensOnes(n), right: num(n) })),
      why: bi('The tens digit comes first, then the ones digit.', 'पहले दहाई का अंक आता है, फिर इकाई का।'),
    })),
  },
  {
    id: 'c2-maths-ch1-more-less',
    kind: 'true_false',
    title: bi('More or less?', 'अधिक या कम?'),
    intro: bi('Look at the tens first.', 'पहले दहाई देखो।'),
    rounds: COMPARE.map(([a, b, w]) => {
      const isTrue = w === 'more' ? a > b : a < b;
      const why =
        tensOf(a) === tensOf(b)
          ? bi(`Same tens. ${a} has ${onesOf(a)} ones, ${b} has ${onesOf(b)} ones.`, `दहाई बराबर हैं। ${a} में ${onesOf(a)} इकाई, ${b} में ${onesOf(b)} इकाई।`)
          : bi(`${a} has ${tensOf(a)} tens. ${b} has ${tensOf(b)} tens.`, `${a} में ${tensOf(a)} दहाई हैं। ${b} में ${tensOf(b)} दहाई हैं।`);
      return tf(bi(`${a} is ${word[w].en} than ${b}.`, `${a}, ${b} से ${word[w].hi} है।`), isTrue, why);
    }),
  },
  {
    id: 'c2-maths-ch1-big-to-small',
    kind: 'order',
    title: bi('Biggest to smallest', 'बड़ी से छोटी'),
    rounds: PATHS.map(set => ({
      prompt: bi('Put the numbers from biggest to smallest.', 'संख्याओं को बड़ी से छोटी के क्रम में रखो।'),
      items: [...set].sort((a, b) => b - a).map(n => num(n)),
      why: bi('More tens means bigger. Same tens: look at the ones.', 'अधिक दहाई, बड़ी संख्या। दहाई बराबर हों तो इकाई देखो।'),
    })),
  },
  {
    id: 'c2-maths-ch1-more-than-50',
    kind: 'sort',
    title: bi('More than 50 or less?', '50 से अधिक या कम?'),
    rounds: SORT_ROUNDS.map(set => ({
      prompt: bi('Sort the numbers.', 'संख्याओं को छाँटो।'),
      bins: [bi('More than 50', '50 से अधिक'), bi('Less than 50', '50 से कम')],
      items: set.map(n => ({ text: num(n), bin: n > 50 ? 0 : 1 })),
      why: bi('50 has 5 tens. Compare the tens with 5.', '50 में 5 दहाई हैं। दहाई की तुलना 5 से करो।'),
    })),
  },
  {
    id: 'c2-maths-ch1-who-am-i',
    kind: 'quiz',
    title: bi('Who am I?', 'मैं कौन हूँ?'),
    intro: bi('Each answer is a two-digit number.', 'हर उत्तर दो अंकों की संख्या है।'),
    rounds: [
      numQuiz(bi('I am the biggest two-digit number.', 'मैं दो अंकों की सबसे बड़ी संख्या हूँ।'), WHO_AM_I.largest, [100, 90], bi('After 99 comes 100, which has three digits.', '99 के बाद 100 आता है, उसमें तीन अंक हैं।'), 0),
      numQuiz(bi('I am the biggest two-digit number. My digits are different.', 'मैं अलग अंकों वाली दो अंकों की सबसे बड़ी संख्या हूँ।'), WHO_AM_I.largestNoRepeat, [WHO_AM_I.largest, 89], bi('99 has the same digit twice. 98 does not.', '99 में एक ही अंक दो बार है। 98 में नहीं।'), 1),
      numQuiz(bi('I am the smallest two-digit number.', 'मैं दो अंकों की सबसे छोटी संख्या हूँ।'), WHO_AM_I.smallest, [1, 11], bi('9 has one digit. 10 is the first with two.', '9 में एक अंक है। 10 पहली दो अंकों की संख्या है।'), 2),
      numQuiz(bi('I am the smallest two-digit number with the same digit twice.', 'मैं दो अंकों की सबसे छोटी संख्या हूँ, मेरे दोनों अंक एक जैसे हैं।'), WHO_AM_I.smallestRepeated, [WHO_AM_I.smallest, 22], bi('11 has 1 and 1.', '11 में 1 और 1 हैं।'), 1),
      numQuiz(bi('I am the smallest two-digit number with 3 tens.', 'मैं 3 दहाई वाली सबसे छोटी संख्या हूँ।'), WHO_AM_I.smallestThreeTens, [WHO_AM_I.smallestThreeTens + 9, 13], bi('3 tens and 0 ones make 30.', '3 दहाई और 0 इकाई से 30 बनता है।'), 0),
      numQuiz(bi('I am the biggest two-digit number with 2 ones.', 'मैं 2 इकाई वाली सबसे बड़ी संख्या हूँ।'), WHO_AM_I.largestTwoOnes, [29, 99], bi('9 tens and 2 ones make 92.', '9 दहाई और 2 इकाई से 92 बनता है।'), 2),
    ],
  },
];

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 1,
  topicId: 'class2.maths.1',
  games: GAMES,
};
