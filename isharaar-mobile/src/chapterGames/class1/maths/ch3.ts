/**
 * Chapter games for Class 1 Maths, chapter 3: Mango Treat (Numbers 1 to 9) (स्वादिष्ट आम (1 से 9 तक की संख्याएँ)).
 * Book: Joyful Mathematics, aejm103.pdf / ahjm103.pdf.
 *
 * Counting drawn things, comparing two groups, one more, order, number names, and less or more than 5. The counting
 * and comparing rounds carry pictures; every number in them comes from the same constant the picture draws.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, nearNumbers, numberQuiz, wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { APPLE, BALL, BANANA, BIRD, CHILD_FACE, CRAYON, CUP, LOTUS, MANGO, PENCIL, SPOON, STAR, UMBRELLA, type Glyph } from '@/lineart/gen/class1/maths/kit';
import { countPicture, twoGroupsPicture } from '@/lineart/gen/class1/maths/pictures3';
import type { Bi } from '@/lineart/scene';

/** Count rounds: what is drawn and how many (the book's "colour 8 stars, 5 flowers, 6 balls" among them). */
export const COUNT_ROUNDS: readonly { g: Glyph; n: number; word: Bi; cols: number; feminine?: boolean }[] = [
  { g: MANGO, n: 4, word: bi('mangoes', 'आम'), cols: 4 },
  { g: BIRD, n: 7, word: bi('birds', 'पक्षी'), cols: 4 },
  { g: STAR, n: 8, word: bi('stars', 'तारे'), cols: 4 },
  { g: LOTUS, n: 5, word: bi('flowers', 'फूल'), cols: 5 },
  { g: BALL, n: 6, word: bi('balls', 'गेंदें'), cols: 3, feminine: true },
  { g: UMBRELLA, n: 3, word: bi('umbrellas', 'छाते'), cols: 3 },
];

type Group = { g: Glyph; n: number; word: Bi };
/** Compare rounds: two groups, and whether the question asks which is more or which is less. */
export const COMPARE_ROUNDS: readonly { a: Group; b: Group; ask: 'more' | 'less' }[] = [
  { a: { g: APPLE, n: 6, word: bi('Apples', 'सेब') }, b: { g: BANANA, n: 4, word: bi('Bananas', 'केले') }, ask: 'more' },
  { a: { g: CUP, n: 5, word: bi('Cups', 'कप') }, b: { g: SPOON, n: 3, word: bi('Spoons', 'चम्मच') }, ask: 'less' },
  { a: { g: CHILD_FACE, n: 4, word: bi('Children', 'बच्चे') }, b: { g: BALL, n: 6, word: bi('Balls', 'गेंदें') }, ask: 'less' },
  { a: { g: PENCIL, n: 3, word: bi('Pencils', 'पेंसिलें') }, b: { g: CRAYON, n: 3, word: bi('Crayons', 'क्रेयॉन') }, ask: 'more' },
  { a: { g: MANGO, n: 5, word: bi('Mangoes', 'आम') }, b: { g: BIRD, n: 7, word: bi('Birds', 'पक्षी') }, ask: 'more' },
];

const SAME = bi('Same', 'बराबर');

/** The right option of a compare round: the group with more (or less), or "Same". */
export function compareAnswer(r: (typeof COMPARE_ROUNDS)[number]): Bi {
  if (r.a.n === r.b.n) {
    return SAME;
  }
  const aWins = r.ask === 'more' ? r.a.n > r.b.n : r.a.n < r.b.n;
  return aWins ? r.a.word : r.b.word;
}

const ONE_MORE_FROM = [4, 7, 2, 8, 5];
const ORDER_ROUNDS: readonly (readonly number[])[] = [
  [2, 3, 5, 7],
  [1, 4, 6, 9],
  [3, 4, 8, 9],
  [2, 5, 6, 8],
  [1, 3, 7],
];
const NAMES: readonly Bi[] = [
  bi('Zero', 'शून्य'),
  bi('One', 'एक'),
  bi('Two', 'दो'),
  bi('Three', 'तीन'),
  bi('Four', 'चार'),
  bi('Five', 'पाँच'),
  bi('Six', 'छह'),
  bi('Seven', 'सात'),
  bi('Eight', 'आठ'),
  bi('Nine', 'नौ'),
];
const NAME_ROUNDS: readonly (readonly number[])[] = [
  [3, 7, 5, 9],
  [1, 4, 6, 8],
  [2, 9, 3, 6],
  [5, 8, 1, 7],
  [4, 2, 9, 6],
];
export const FIVE_ROUNDS: readonly (readonly number[])[] = [
  [2, 7, 4, 9, 1, 8],
  [3, 6, 1, 9, 4],
  [8, 2, 6, 3, 7],
  [4, 9, 1, 6, 3, 8],
  [7, 2, 9, 4, 6],
];

const nameOf = (n: number): Bi => NAMES[n] ?? bi(String(n), String(n));

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 3,
  topicId: 'class1.maths.3',
  games: [
    {
      id: 'c1-maths-ch3-how-many',
      kind: 'quiz',
      title: bi('How many?', 'कितने हैं?'),
      intro: bi('Count the things in the picture.', 'चित्र की चीज़ें गिनो।'),
      rounds: COUNT_ROUNDS.map((r, i) =>
        numberQuiz(
          bi(`How many ${r.word.en}?`, `${r.feminine ? 'कितनी' : 'कितने'} ${r.word.hi} हैं?`),
          r.n,
          nearNumbers(r.n, i, 1),
          bi(`Count each one once: ${r.n} ${r.word.en}.`, `हर एक को एक बार गिनो: ${r.n} ${r.word.hi}।`),
          picture(d => countPicture(d, r.g, r.n, { cols: r.cols, size: 18 })),
        ),
      ),
    },
    {
      id: 'c1-maths-ch3-more-less',
      kind: 'quiz',
      title: bi('More or less?', 'अधिक या कम?'),
      intro: bi('Look at the two groups. Compare them.', 'दोनों समूह देखो। तुलना करो।'),
      rounds: COMPARE_ROUNDS.map(r =>
        wordQuiz(
          r.ask === 'more' ? bi('Which are more?', 'कौन अधिक हैं?') : bi('Which are less?', 'कौन कम हैं?'),
          [r.a.word, r.b.word, SAME],
          compareAnswer(r),
          r.a.n === r.b.n
            ? bi(`${r.a.n} and ${r.b.n}: the same.`, `${r.a.n} और ${r.b.n}: बराबर।`)
            : bi(`${r.a.word.en}: ${r.a.n}. ${r.b.word.en}: ${r.b.n}.`, `${r.a.word.hi}: ${r.a.n}। ${r.b.word.hi}: ${r.b.n}।`),
          picture(d => twoGroupsPicture(d, r.a, r.b)),
        ),
      ),
    },
    {
      id: 'c1-maths-ch3-one-more',
      kind: 'fill_blank',
      title: bi('One more', 'एक और'),
      intro: bi('Find the number that is 1 more.', '1 अधिक वाली संख्या ढूँढ़ो।'),
      rounds: ONE_MORE_FROM.map((n, i) =>
        fillNumber(
          bi(`1 more than ${n} is ___.`, `${n} से 1 अधिक ___ है।`),
          n + 1,
          nearNumbers(n + 1, i + 1, 1),
          bi(`Count on 1 from ${n}: ${n + 1}.`, `${n} से 1 आगे गिनो: ${n + 1}।`),
        ),
      ),
    },
    {
      id: 'c1-maths-ch3-small-to-big',
      kind: 'order',
      title: bi('Smallest to biggest', 'छोटी से बड़ी'),
      intro: bi('Put the numbers in order.', 'संख्याएँ क्रम से लगाओ।'),
      rounds: ORDER_ROUNDS.map(r => ({
        prompt: bi('Smallest first, biggest last.', 'सबसे छोटी पहले, सबसे बड़ी आख़िर में।'),
        items: r.map(n => bi(String(n), String(n))),
        why: bi(`Count up: ${r.join(', ')}.`, `ऊपर की ओर गिनो: ${r.join(', ')}।`),
      })),
    },
    {
      id: 'c1-maths-ch3-number-names',
      kind: 'match',
      title: bi('Numbers and names', 'संख्या और नाम'),
      intro: bi('Join each number to its name.', 'हर संख्या को उसके नाम से मिलाओ।'),
      rounds: NAME_ROUNDS.map(r => ({
        prompt: bi('Match the number to its name.', 'संख्या को उसके नाम से मिलाओ।'),
        pairs: r.map(n => ({ left: bi(String(n), String(n)), right: nameOf(n) })),
        why: bi(r.map(n => `${n} is ${nameOf(n).en}`).join('. ') + '.', r.map(n => `${n} = ${nameOf(n).hi}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch3-less-more-5',
      kind: 'sort',
      title: bi('Less or more than 5', '5 से कम या अधिक'),
      intro: bi('Put each number in the right box.', 'हर संख्या सही डिब्बे में रखो।'),
      rounds: FIVE_ROUNDS.map(r => ({
        prompt: bi('Is it less than 5 or more than 5?', 'यह 5 से कम है या 5 से अधिक?'),
        bins: [bi('Less than 5', '5 से कम'), bi('More than 5', '5 से अधिक')],
        items: r.map(n => ({ text: bi(String(n), String(n)), bin: n < 5 ? 0 : 1 })),
        why: bi('1, 2, 3 and 4 come before 5. 6, 7, 8 and 9 come after it.', '1, 2, 3, 4 पाँच से पहले आते हैं। 6, 7, 8, 9 बाद में।'),
      })),
    },
  ],
};
