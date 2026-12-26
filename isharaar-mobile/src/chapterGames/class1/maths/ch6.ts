/**
 * Chapter games for Class 1 Maths, chapter 6: Vegetable Farm (Addition and Subtraction up to 20) (सब्ज़ियों की खेती
 * (20 तक के जोड़ और घटाव)). Book: Joyful Mathematics, aejm106.pdf / ahjm106.pdf.
 *
 * Counting on with a ginladi, taking away with ten frames, matching sums and differences, problem stories, true or
 * false, and ordering sums by size. Every answer is computed from the numbers the picture or sentence uses.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, nearNumbers, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { framesTakeAwayPicture, ginladiPicture } from '@/lineart/gen/class1/maths/pictures6';
import type { Bi } from '@/lineart/scene';

/** Ginladi rounds (the book's 13 + 4, 14 + 5, 6 + 8, 5 + 7 first). */
export const GINLADI_ROUNDS: readonly (readonly [number, number])[] = [
  [13, 4],
  [14, 5],
  [6, 8],
  [5, 7],
  [11, 6],
];
/** Ten-frame take-away rounds (the book's 16 − 4, 12 − 5, 16 − 6, 17 − 9, 13 − 3). */
export const FRAME_ROUNDS: readonly (readonly [number, number])[] = [
  [16, 4],
  [12, 5],
  [16, 6],
  [17, 9],
  [13, 3],
];
/** The book's "add, subtract and match" sums, four to a round, values different inside a round. */
export const MATCH_ROUNDS: readonly (readonly string[])[] = [
  ['8 + 7', '9 + 9', '10 + 2', '16 + 1'],
  ['11 + 3', '15 − 3', '18 − 1', '17 − 2'],
  ['18 − 0', '16 − 2', '10 + 2', '8 + 7'],
  ['9 + 9', '17 − 2', '11 + 3', '15 − 3'],
  ['16 + 1', '18 − 0', '16 − 2', '13 + 6'],
];
export const value = (t: string): number => {
  const [a, sign, b] = t.split(' ');
  return sign === '+' ? Number(a) + Number(b) : Number(a) - Number(b);
};

/** Problem stories with their answers worked out from the numbers. */
const STORIES: readonly { sentence: Bi; answer: number; why: Bi }[] = [
  {
    sentence: bi('Kuljeet had 14 toffees. 6 are left. She shared ___.', 'कुलजीत के पास 14 टॉफ़ियाँ थीं। 6 बचीं। उसने ___ बाँटीं।'),
    answer: 14 - 6,
    why: bi('14 − 6 = 8. Check: 6 + 8 = 14.', '14 − 6 = 8। जाँचो: 6 + 8 = 14।'),
  },
  {
    sentence: bi('Raman had 12 bananas. 5 are left. He ate ___.', 'रमन के पास 12 केले थे। 5 बचे। उसने ___ खाए।'),
    answer: 12 - 5,
    why: bi('12 − 5 = 7. Check: 5 + 7 = 12.', '12 − 5 = 7। जाँचो: 5 + 7 = 12।'),
  },
  {
    sentence: bi('A bus has 18 seats. 9 are full. ___ more can sit.', 'बस में 18 सीटें हैं। 9 भरी हैं। ___ और बैठ सकते हैं।'),
    answer: 18 - 9,
    why: bi('18 − 9 = 9 seats are empty.', '18 − 9 = 9 सीटें ख़ाली हैं।'),
  },
  {
    sentence: bi('6 children get on. 8 more get on. Now ___ are in the bus.', '6 बच्चे चढ़े। 8 और चढ़े। अब बस में ___ हैं।'),
    answer: 6 + 8,
    why: bi('6 + 8 = 14.', '6 + 8 = 14।'),
  },
  {
    sentence: bi('14 are in the bus. 7 get down. ___ are left.', 'बस में 14 हैं। 7 उतरे। ___ बचे।'),
    answer: 14 - 7,
    why: bi('14 − 7 = 7.', '14 − 7 = 7।'),
  },
];

/** True-or-false claims: [left, right] sums that may or may not be equal. */
export const CLAIMS: readonly (readonly [string, string])[] = [
  ['12 + 6', '10 + 8'],
  ['15 − 0', '0 + 0'],
  ['8 + 8', '10 + 6'],
  ['16 − 6', '10 + 2'],
  ['6 + 2', '15 − 7'],
  ['9 + 4', '10 + 2'],
];

/** Order rounds: sums to put smallest answer first. */
export const ORDER_ROUNDS: readonly (readonly string[])[] = [
  ['8 + 2', '9 + 4', '10 + 7'],
  ['15 − 9', '6 + 3', '12 + 0', '18 − 1'],
  ['3 + 2', '14 − 6', '11 + 1', '19 − 0'],
  ['20 − 10', '7 + 4', '9 + 6'],
  ['13 − 9', '2 + 5', '16 − 7', '12 + 8'],
];

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 6,
  topicId: 'class1.maths.6',
  games: [
    {
      id: 'c1-maths-ch6-ginladi',
      kind: 'quiz',
      title: bi('Count on the ginladi', 'गिनलड़ी पर गिनो'),
      intro: bi('Gold beads first, then count on the green ones.', 'पहले सुनहरे मोती, फिर हरे आगे गिनो।'),
      rounds: GINLADI_ROUNDS.map(([a, b], i) =>
        numberQuiz(
          bi(`${a} + ${b} = ?`, `${a} + ${b} = ?`),
          a + b,
          nearNumbers(a + b, i, 1, 20),
          bi(`Start at ${a} and count on ${b}: ${a + b}.`, `${a} से ${b} आगे गिनो: ${a + b}।`),
          picture(d => ginladiPicture(d, a, b, { total: false })),
        ),
      ),
    },
    {
      id: 'c1-maths-ch6-cross-out',
      kind: 'quiz',
      title: bi('Cross out and count', 'काटो और गिनो'),
      intro: bi('Some counters are crossed out. How many are left?', 'कुछ गोटियाँ कटी हैं। कितनी बचीं?'),
      rounds: FRAME_ROUNDS.map(([a, b], i) =>
        numberQuiz(
          bi(`${a} − ${b} = ?`, `${a} − ${b} = ?`),
          a - b,
          nearNumbers(a - b, i + 1, 0),
          bi(`${a} counters, ${b} crossed out: ${a - b} left.`, `${a} गोटियाँ, ${b} कटीं: ${a - b} बचीं।`),
          picture(d => framesTakeAwayPicture(d, a, b)),
        ),
      ),
    },
    {
      id: 'c1-maths-ch6-match',
      kind: 'match',
      title: bi('Add, subtract and match', 'जोड़ो, घटाओ और मिलाओ'),
      intro: bi('Work out each one. Join it to its answer.', 'हर एक हल करो। उसके उत्तर से मिलाओ।'),
      rounds: MATCH_ROUNDS.map(r => ({
        prompt: bi('Join each one to its answer.', 'हर एक को उसके उत्तर से मिलाओ।'),
        pairs: r.map(t => ({ left: bi(t, t), right: bi(String(value(t)), String(value(t))) })),
        why: bi(r.map(t => `${t} = ${value(t)}`).join(', ') + '.', r.map(t => `${t} = ${value(t)}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch6-stories',
      kind: 'fill_blank',
      title: bi('Problem stories', 'सवालों की कहानियाँ'),
      intro: bi('Read the story. Find the missing number.', 'कहानी पढ़ो। छूटी संख्या ढूँढ़ो।'),
      rounds: STORIES.map((s, i) => fillNumber(s.sentence, s.answer, nearNumbers(s.answer, i, 1, 20), s.why)),
    },
    {
      id: 'c1-maths-ch6-same-or-not',
      kind: 'true_false',
      title: bi('Do they match?', 'क्या दोनों बराबर हैं?'),
      intro: bi('Work out both sides. Are they the same?', 'दोनों ओर हल करो। क्या बराबर हैं?'),
      rounds: CLAIMS.map(([l, r]) => {
        const same = value(l) === value(r);
        return {
          statement: bi(`${l} = ${r}`, `${l} = ${r}`),
          isTrue: same,
          why: same
            ? bi(`Both sides make ${value(l)}.`, `दोनों ओर ${value(l)} बनता है।`)
            : bi(`${l} makes ${value(l)}, but ${r} makes ${value(r)}.`, `${l} से ${value(l)} बनता है, पर ${r} से ${value(r)}।`),
        };
      }),
    },
    {
      id: 'c1-maths-ch6-order',
      kind: 'order',
      title: bi('Smallest answer first', 'सबसे छोटा उत्तर पहले'),
      intro: bi('Work out each one. Put the smallest answer first.', 'हर एक हल करो। सबसे छोटा उत्तर पहले रखो।'),
      rounds: ORDER_ROUNDS.map(r => ({
        prompt: bi('Smallest answer first.', 'सबसे छोटा उत्तर पहले।'),
        items: r.map(t => bi(t, t)),
        why: bi(r.map(t => `${t} = ${value(t)}`).join(', ') + '.', r.map(t => `${t} = ${value(t)}`).join(', ') + '।'),
      })),
    },
  ],
};
