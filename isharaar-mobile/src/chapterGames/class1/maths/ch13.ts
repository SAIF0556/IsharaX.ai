/**
 * Chapter games for Class 1 Maths, chapter 13: So Many Toys (Data Handling) (खिलौने ही खिलौने (आँकड़ों के साथ कार्य)).
 * Book: Joyful Mathematics, aejm113.pdf / ahjm113.pdf.
 *
 * Reading picture rows, more than / less than / equal to, Gillu's 8, "Who am I?" number riddles, pairs that make a
 * total, and true or false about the puzzles. Our own toy and flower numbers; the riddles and the make-15 wheel are
 * the book's, in our words. Every answer is worked out in code.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillWord, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import {
  COLOUR_WORDS,
  evalSum,
  flowerRow,
  pictograph,
  relation,
  RELATION_WORDS,
  TOY_WORDS,
  toyRow,
  type FlowerColour,
  type Toy,
} from '@/lineart/gen/class1/maths/pictures13';
import type { Bi } from '@/lineart/scene';

/** Picture-row rounds: the rows and which row to count. */
export const ROW_ROUNDS: readonly { toys?: Partial<Record<Toy, number>>; flowers?: Partial<Record<FlowerColour, number>>; ask: Toy | FlowerColour }[] = [
  { toys: { teddy: 4, car: 6, doll: 3 }, ask: 'car' },
  { flowers: { red: 5, blue: 2, orange: 6 }, ask: 'red' },
  { toys: { elephant: 2, doll: 7, teddy: 5 }, ask: 'teddy' },
  { flowers: { purple: 3, orange: 4, blue: 6 }, ask: 'purple' },
  { toys: { car: 5, elephant: 3, doll: 4 }, ask: 'doll' },
];

/** More / less / equal rounds (our numbers). */
export const COMPARE_ROUNDS: readonly (readonly [Toy, number, Toy, number])[] = [
  ['teddy', 6, 'car', 4],
  ['doll', 3, 'elephant', 5],
  ['car', 4, 'doll', 4],
  ['elephant', 7, 'teddy', 2],
  ['doll', 2, 'car', 6],
  ['teddy', 5, 'elephant', 5],
];

/** Gillu's sort: sums to check against 8. */
export const GILLU_ROUNDS: readonly (readonly string[])[] = [
  ['5 + 3', '6 + 3', '10 − 2', '7 − 1'],
  ['4 + 4', '9 − 2', '8 + 0', '2 + 5'],
  ['7 + 1', '3 + 3', '9 − 1', '4 + 5'],
  ['6 + 2', '10 − 3', '2 + 6', '5 + 2'],
  ['8 − 0', '1 + 6', '3 + 5', '10 − 1'],
];

/** "Who am I?" riddles (the book's, in our words) and their answers. */
export const RIDDLES: readonly { clue: Bi; answer: number; options: readonly number[] }[] = [
  { clue: bi('I am between 5 and 10. Upside down, I am 3 more.', 'मैं 5 और 10 के बीच हूँ। उलटा करो तो 3 ज़्यादा।'), answer: 6, options: [6, 8, 9] },
  { clue: bi('I am 3 more than 8 and 3 less than 14.', 'मैं 8 से 3 ज़्यादा और 14 से 3 कम हूँ।'), answer: 11, options: [10, 11, 12] },
  { clue: bi('I come after 50 and before 54. My digits add up to 7.', 'मैं 50 के बाद, 54 से पहले। मेरे अंकों का जोड़ 7।'), answer: 52, options: [51, 52, 53] },
  { clue: bi('I come just before 40.', 'मैं 40 से ठीक पहले आता हूँ।'), answer: 39, options: [39, 41, 30] },
  { clue: bi('Add 5 to me and you get 24.', 'मुझमें 5 जोड़ो तो 24 बनता है।'), answer: 19, options: [29, 19, 20] },
  { clue: bi('I come just after 35.', 'मैं 35 के ठीक बाद आता हूँ।'), answer: 36, options: [34, 36, 45] },
  { clue: bi('Take 8 from me and 14 is left.', 'मुझमें से 8 घटाओ तो 14 बचता है।'), answer: 22, options: [6, 22, 21] },
];

/** Pairs that make a total: the total and the left numbers (the right number is worked out). */
export const PAIR_ROUNDS: readonly { total: number; lefts: readonly number[] }[] = [
  { total: 15, lefts: [3, 8, 10] },
  { total: 15, lefts: [2, 7, 4] },
  { total: 17, lefts: [16, 13, 10] },
  { total: 17, lefts: [15, 9, 12, 4] },
  { total: 10, lefts: [6, 1, 3, 8] },
];

/** True-or-false facts from the puzzles. */
export const CLAIMS: readonly { statement: Bi; isTrue: boolean; why: Bi }[] = [
  { statement: bi('A 6 turned upside down looks like 9.', '6 को उलटा करो तो 9 दिखता है।'), isTrue: true, why: bi('6 and 9 are the same shape, turned round.', '6 और 9 एक ही आकार हैं, बस उलटे।') },
  { statement: bi(`You can take 5 from 25 exactly ${25 / 5} times.`, `25 में से 5 ठीक ${25 / 5} बार घटा सकते हैं।`), isTrue: true, why: bi('25, 20, 15, 10, 5, 0: five jumps.', '25, 20, 15, 10, 5, 0: पाँच कूदें।') },
  { statement: bi(`1 + 3 + 6 glasses make ${1 + 3 + 6 + 1}.`, `1 + 3 + 6 गिलास = ${1 + 3 + 6 + 1}`), isTrue: false, why: bi(`1 + 3 + 6 = ${1 + 3 + 6}.`, `1 + 3 + 6 = ${1 + 3 + 6}।`) },
  { statement: bi(`₹10 + ₹10 + ₹10 + ₹10 + ₹5 + ₹2 + ₹2 = ₹${10 * 4 + 5 + 2 + 2}`, `₹10 + ₹10 + ₹10 + ₹10 + ₹5 + ₹2 + ₹2 = ₹${10 * 4 + 5 + 2 + 2}`), isTrue: true, why: bi(`40 + 5 + 4 = ${40 + 5 + 4}.`, `40 + 5 + 4 = ${40 + 5 + 4}।`) },
  { statement: bi(`16 + 2 = ${16 + 2 - 1}`, `16 + 2 = ${16 + 2 - 1}`), isTrue: false, why: bi(`16 + 2 = ${16 + 2}.`, `16 + 2 = ${16 + 2}।`) },
  { statement: bi('The longest row in a picture graph has the fewest things.', 'चित्र-पंक्तियों में सबसे लंबी पंक्ति में सबसे कम चीज़ें होती हैं।'), isTrue: false, why: bi('The longest row has the most.', 'सबसे लंबी पंक्ति में सबसे ज़्यादा होती हैं।') },
];

const isToy = (k: string): k is Toy => k in TOY_WORDS;
const RELATION_OPTIONS = [RELATION_WORDS.more, RELATION_WORDS.less, RELATION_WORDS.equal];

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 13,
  topicId: 'class1.maths.13',
  games: [
    {
      id: 'c1-maths-ch13-picture-rows',
      kind: 'quiz',
      title: bi('Read the rows', 'पंक्तियाँ पढ़ो'),
      intro: bi('Each kind has its own row. Count the row asked for.', 'हर तरह की अपनी पंक्ति है। पूछी गई पंक्ति गिनो।'),
      rounds: ROW_ROUNDS.map(r => {
        const rows = r.toys
          ? (Object.entries(r.toys) as [Toy, number][]).map(([t, n]) => toyRow(t, n))
          : (Object.entries(r.flowers ?? {}) as [FlowerColour, number][]).map(([c, n]) => flowerRow(c, n));
        const n = (isToy(r.ask) ? r.toys?.[r.ask] : r.flowers?.[r.ask]) ?? 0;
        const word = isToy(r.ask) ? TOY_WORDS[r.ask].many : bi(`${COLOUR_WORDS[r.ask].en.toLowerCase()} flowers`, `${COLOUR_WORDS[r.ask].hi} फूल`);
        return numberQuiz(
          bi(`How many ${word.en}?`, `कितने ${word.hi}?`),
          n,
          [n - 1, n, n + 1],
          bi(`The ${word.en} row has ${n}.`, `${word.hi} की पंक्ति में ${n} हैं।`),
          picture(d => pictograph(d, rows)),
        );
      }),
    },
    {
      id: 'c1-maths-ch13-more-less',
      kind: 'fill_blank',
      title: bi('More, less or equal?', 'अधिक, कम या बराबर?'),
      intro: bi('Compare the two numbers. Pick the right words.', 'दोनों संख्याओं की तुलना करो। सही शब्द चुनो।'),
      rounds: COMPARE_ROUNDS.map(([a, na, b, nb]) => {
        const rel = relation(na, nb);
        return fillWord(
          bi(`${na} ${TOY_WORDS[a].many.en} is ___ ${nb} ${TOY_WORDS[b].many.en}.`, `${na} ${TOY_WORDS[a].many.hi}, ${nb} ${TOY_WORDS[b].obl} से ___ हैं।`),
          RELATION_OPTIONS,
          RELATION_WORDS[rel],
          bi(`${na} is ${RELATION_WORDS[rel].en} ${nb}.`, `${na}, ${nb} से ${RELATION_WORDS[rel].hi} है।`),
        );
      }),
    },
    {
      id: 'c1-maths-ch13-gillu',
      kind: 'sort',
      title: bi("Gillu's number 8", 'गिल्लू की संख्या 8'),
      intro: bi('Gillu the squirrel likes only answers that are 8.', 'गिल्लू गिलहरी को सिर्फ़ 8 वाले उत्तर पसंद हैं।'),
      rounds: GILLU_ROUNDS.map(sums => ({
        prompt: bi('Is the answer 8?', 'क्या उत्तर 8 है?'),
        bins: [bi('Answer is 8', 'उत्तर 8 है'), bi('Not 8', '8 नहीं')],
        items: sums.map(s => ({ text: bi(s, s), bin: evalSum(s) === 8 ? 0 : 1 })),
        why: bi(sums.map(s => `${s} = ${evalSum(s)}`).join(', ') + '.', sums.map(s => `${s} = ${evalSum(s)}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch13-who-am-i',
      kind: 'quiz',
      title: bi('Who am I?', 'मैं कौन हूँ?'),
      intro: bi('Read the clue. Find the number.', 'संकेत पढ़ो। संख्या ढूँढो।'),
      rounds: RIDDLES.map(r => numberQuiz(r.clue, r.answer, [...r.options], bi(`It is ${r.answer}.`, `यह ${r.answer} है।`))),
    },
    {
      id: 'c1-maths-ch13-make-total',
      kind: 'match',
      title: bi('Pairs that make it', 'जोड़ी बनाओ'),
      intro: bi('Join two numbers that add up to the total.', 'ऐसी दो संख्याएँ मिलाओ जिनका जोड़ कुल के बराबर हो।'),
      rounds: PAIR_ROUNDS.map(({ total, lefts }) => ({
        prompt: bi(`Make ${total}.`, `${total} बनाओ।`),
        pairs: lefts.map(n => ({ left: bi(String(n), String(n)), right: bi(String(total - n), String(total - n)) })),
        why: bi(lefts.map(n => `${n} + ${total - n}`).join(', ') + ` all make ${total}.`, lefts.map(n => `${n} + ${total - n}`).join(', ') + `, सबका जोड़ ${total}।`),
      })),
    },
    {
      id: 'c1-maths-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Think about the puzzles. Is it right?', 'पहेलियों के बारे में सोचो। क्या यह सही है?'),
      rounds: CLAIMS.map(c => ({ ...c })),
    },
  ],
};
