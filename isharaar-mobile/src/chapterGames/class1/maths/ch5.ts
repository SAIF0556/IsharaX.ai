/**
 * Chapter games for Class 1 Maths, chapter 5: How Many? (Addition and Subtraction of Single Digit Numbers)
 * (कितने? (एक अंक वाली संख्याओं का जोड़ और घटाव)). Book: Joyful Mathematics, aejm105.pdf / ahjm105.pdf.
 *
 * Adding two drawn groups, how many are left, matching sums, the book's "altogether" sentences, true or false sums,
 * and sorting pairs that make 8. Every answer is computed from the numbers the picture or sentence uses.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, nearNumbers, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { APPLE, BALL, BALLOON, COCONUT, LADDOO, POT, SHELL, TOP } from '@/lineart/gen/class1/maths/kit';
import { addPicture, takeAwayPicture, type Item } from '@/lineart/gen/class1/maths/pictures5';
import type { Bi } from '@/lineart/scene';

type Sum = { item: Item; a: number; b: number; word: Bi; feminine?: boolean };

/** Add rounds: two groups of the same thing (the book's 6 + 2 balls and 7 + 1 among them). */
export const ADD_ROUNDS: readonly Sum[] = [
  { item: BALL, a: 6, b: 2, word: bi('balls', 'गेंदें'), feminine: true },
  { item: APPLE, a: 7, b: 1, word: bi('apples', 'सेब') },
  { item: SHELL, a: 4, b: 5, word: bi('shells', 'शंख') },
  { item: COCONUT, a: 3, b: 4, word: bi('coconuts', 'नारियल') },
  { item: TOP, a: 5, b: 3, word: bi('tops', 'लट्टू') },
];

/** Take-away rounds: how many there were, how many went, and what went (the book's frogs, balloons, bananas ...). */
export const LEFT_ROUNDS: readonly Sum[] = [
  { item: 'frog', a: 6, b: 2, word: bi('frogs', 'मेंढक') },
  { item: BALLOON, a: 7, b: 2, word: bi('balloons', 'गुब्बारे') },
  { item: 'butterfly', a: 8, b: 5, word: bi('butterflies', 'तितलियाँ'), feminine: true },
  { item: LADDOO, a: 7, b: 4, word: bi('laddoos', 'लड्डू') },
  { item: POT, a: 3, b: 1, word: bi('pots', 'गमले') },
];

/** Match rounds: [left text, value]. Values are different inside a round. */
export const MATCH_ROUNDS: readonly (readonly (readonly [string, number])[])[] = [
  [
    ['1 + 4', 5],
    ['6 + 3', 9],
    ['5 + 2', 7],
    ['0 + 6', 6],
  ],
  [
    ['4 + 2', 6],
    ['3 + 4', 7],
    ['3 + 2', 5],
    ['5 + 4', 9],
  ],
  [
    ['7 + 1', 8],
    ['2 + 2', 4],
    ['6 + 4', 10],
    ['1 + 2', 3],
  ],
  [
    ['8 − 2', 6],
    ['7 − 3', 4],
    ['6 − 3', 3],
    ['4 − 2', 2],
  ],
  [
    ['9 − 5', 4],
    ['9 − 3', 6],
    ['5 + 0', 5],
    ['2 + 1', 3],
  ],
];

/** The book's "altogether" sentences. */
const SENTENCES: readonly { a: number; b: number; one: Bi; many: Bi; feminine?: boolean }[] = [
  { a: 4, b: 2, one: bi('child', 'बच्चा'), many: bi('children', 'बच्चे') },
  { a: 3, b: 1, one: bi('top', 'लट्टू'), many: bi('tops', 'लट्टू') },
  { a: 3, b: 2, one: bi('ant', 'चींटी'), many: bi('ants', 'चींटियाँ'), feminine: true },
  { a: 4, b: 3, one: bi('pencil', 'पेंसिल'), many: bi('pencils', 'पेंसिलें'), feminine: true },
  { a: 6, b: 2, one: bi('ball', 'गेंद'), many: bi('balls', 'गेंदें'), feminine: true },
];
const word = (n: number, s: (typeof SENTENCES)[number]): Bi => (n === 1 ? s.one : s.many);

/** True-or-false sums: [a, sign, b, the claimed result]. */
export const CLAIMS: readonly (readonly [number, '+' | '−', number, number])[] = [
  [7, '−', 4, 3],
  [5, '+', 3, 9],
  [9, '−', 3, 6],
  [4, '+', 4, 9],
  [6, '+', 3, 9],
  [8, '−', 5, 2],
];
const work = (a: number, sign: '+' | '−', b: number): number => (sign === '+' ? a + b : a - b);

/** Sort rounds: pairs, sorted by whether they make 8. */
export const EIGHT_ROUNDS: readonly (readonly (readonly [number, number])[])[] = [
  [
    [7, 1],
    [4, 3],
    [5, 3],
    [6, 1],
  ],
  [
    [2, 6],
    [4, 5],
    [3, 5],
    [2, 5],
    [8, 0],
  ],
  [
    [1, 7],
    [3, 4],
    [6, 2],
    [5, 2],
  ],
  [
    [4, 4],
    [3, 6],
    [6, 2],
    [1, 6],
    [5, 3],
  ],
  [
    [2, 7],
    [7, 1],
    [4, 2],
    [3, 5],
  ],
];

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 5,
  topicId: 'class1.maths.5',
  games: [
    {
      id: 'c1-maths-ch5-altogether',
      kind: 'quiz',
      title: bi('How many altogether?', 'कुल कितने?'),
      intro: bi('Put the two groups together. Count them all.', 'दोनों समूह मिलाओ। सब गिनो।'),
      rounds: ADD_ROUNDS.map((r, i) =>
        numberQuiz(
          bi(`How many ${r.word.en} altogether?`, `कुल ${r.feminine ? 'कितनी' : 'कितने'} ${r.word.hi}?`),
          r.a + r.b,
          nearNumbers(r.a + r.b, i, 1),
          bi(`${r.a} + ${r.b} = ${r.a + r.b}.`, `${r.a} + ${r.b} = ${r.a + r.b}।`),
          picture(d => addPicture(d, r.item, r.a, r.b)),
        ),
      ),
    },
    {
      id: 'c1-maths-ch5-how-many-left',
      kind: 'quiz',
      title: bi('How many are left?', 'कितने बचे?'),
      intro: bi('Some go away. Count the ones that stay.', 'कुछ चले गए। जो बचे उन्हें गिनो।'),
      rounds: LEFT_ROUNDS.map((r, i) =>
        numberQuiz(
          bi(`How many ${r.word.en} are left?`, `${r.feminine ? 'कितनी' : 'कितने'} ${r.word.hi} ${r.feminine ? 'बचीं' : 'बचे'}?`),
          r.a - r.b,
          nearNumbers(r.a - r.b, i + 1, 0),
          bi(`${r.a} − ${r.b} = ${r.a - r.b}.`, `${r.a} − ${r.b} = ${r.a - r.b}।`),
          picture(d => takeAwayPicture(d, r.item, r.a, r.b)),
        ),
      ),
    },
    {
      id: 'c1-maths-ch5-match-sums',
      kind: 'match',
      title: bi('Work it out and match', 'हल करो और मिलाओ'),
      intro: bi('Join each sum to its answer.', 'हर प्रश्न को उसके उत्तर से मिलाओ।'),
      rounds: MATCH_ROUNDS.map(r => ({
        prompt: bi('Match each one to its answer.', 'हर एक को उसके उत्तर से मिलाओ।'),
        pairs: r.map(([text, value]) => ({ left: bi(text, text), right: bi(String(value), String(value)) })),
        why: bi(r.map(([t, v]) => `${t} = ${v}`).join(', ') + '.', r.map(([t, v]) => `${t} = ${v}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch5-make-sentences',
      kind: 'fill_blank',
      title: bi('Put them together', 'मिलाकर देखो'),
      intro: bi('How many do the two groups make?', 'दोनों समूह मिलकर कितने हुए?'),
      rounds: SENTENCES.map((s, i) =>
        fillNumber(
          bi(`${s.a} ${word(s.a, s).en} and ${s.b} ${word(s.b, s).en} make ___ ${s.many.en}.`, `${s.a} ${word(s.a, s).hi} और ${s.b} ${word(s.b, s).hi} मिलकर ___ ${s.many.hi}।`),
          s.a + s.b,
          nearNumbers(s.a + s.b, i + 2, 1),
          bi(`${s.a} + ${s.b} = ${s.a + s.b}.`, `${s.a} + ${s.b} = ${s.a + s.b}।`),
        ),
      ),
    },
    {
      id: 'c1-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('Right or wrong?', 'सही या गलत?'),
      intro: bi('Check each sum.', 'हर प्रश्न जाँचो।'),
      rounds: CLAIMS.map(([a, sign, b, claim]) => {
        const real = work(a, sign, b);
        const text = `${a} ${sign} ${b} = ${claim}`;
        return {
          statement: bi(text, text),
          isTrue: real === claim,
          why: real === claim ? bi(`Yes, ${a} ${sign} ${b} is ${real}.`, `हाँ, ${a} ${sign} ${b} = ${real}।`) : bi(`No, ${a} ${sign} ${b} is ${real}.`, `नहीं, ${a} ${sign} ${b} = ${real}।`),
        };
      }),
    },
    {
      id: 'c1-maths-ch5-makes-8',
      kind: 'sort',
      title: bi('Does it make 8?', 'क्या यह 8 बनाता है?'),
      intro: bi('Add each pair. Is it 8?', 'हर जोड़ा जोड़ो। क्या 8 बना?'),
      rounds: EIGHT_ROUNDS.map(r => ({
        prompt: bi('Sort the pairs.', 'जोड़ों को छाँटो।'),
        bins: [bi('Makes 8', '8 बनता है'), bi('Not 8', '8 नहीं')],
        items: r.map(([a, b]) => ({ text: bi(`${a} + ${b}`, `${a} + ${b}`), bin: a + b === 8 ? 0 : 1 })),
        why: bi(`${r.filter(([a, b]) => a + b === 8).map(([a, b]) => `${a} + ${b}`).join(', ')} make 8.`, `${r.filter(([a, b]) => a + b === 8).map(([a, b]) => `${a} + ${b}`).join(', ')} से 8 बनता है।`),
      })),
    },
  ],
};
