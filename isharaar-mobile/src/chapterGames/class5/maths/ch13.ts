/**
 * Chapter games for Class 5 Maths, chapter 13: Animal Jumps (जानवरों की छलाँग). Book: Maths Mela, eemm113.pdf / ehmm113.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch13-`.
 * Test: __tests__/chapterGames/class5/maths/ch13.test.ts.
 *
 * Every factor, multiple and divisibility answer is computed with the prime-time kit.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { fillNum, matchRound, orderRound, quizNum, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import { commonFactors, dotArray, factorsOf, firstCommonMultiple } from '@/lineart/gen/primetime';
import { SORT_NUMBERS, STATEMENTS, divBin, type DivBin } from '@/lineart/lessons/class5/maths/ch13';

const S = (t: string | number): Bi => ({ en: String(t), hi: String(t) });
const list = (ns: readonly number[]): string => ns.join(', ');

/** Numbers from "make different arrays" (p. 165): how many factors does each have? */
export const ARRAY_QUIZ = [10, 14, 13, 20, 25, 32, 37, 46, 54] as const;
/** Pairs from "find common multiples" (p. 166). */
export const LCM_PAIRS: ReadonlyArray<readonly [number, number]> = [
  [2, 3],
  [5, 8],
  [2, 4],
  [3, 9],
  [5, 10],
  [9, 12],
  [8, 12],
  [6, 8],
  [6, 9],
];
/** Pairs for matching with their common factors (p. 169 and ours); each round's answers differ. */
export const CF_SETS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [12, 16],
    [20, 5],
    [3, 5],
  ],
  [
    [9, 21],
    [8, 12],
    [2, 9],
  ],
  [
    [24, 36],
    [12, 13],
    [12, 15],
  ],
  [
    [4, 16],
    [6, 27],
    [10, 15],
  ],
  [
    [18, 24],
    [14, 21],
    [5, 7],
  ],
];

const BINS: ReadonlyArray<readonly [DivBin, Bi]> = [
  ['two', bi('by 2 only', 'केवल 2 से')],
  ['five', bi('by 5 only', 'केवल 5 से')],
  ['all', bi('by 2, 5 and 10', '2, 5 और 10 से')],
];
const SORT_SETS: ReadonlyArray<readonly number[]> = [SORT_NUMBERS.slice(0, 5), SORT_NUMBERS.slice(5, 10), [...SORT_NUMBERS.slice(10, 15), 60], [12, 35, 70, 48, 65], [100, 15, 26, 85, 50, 34]];

/** A row of n dots, for the factors quiz. */
const arrayScene = (n: number) =>
  picture(d => {
    const cols = n;
    const gap = Math.min(24, 280 / cols);
    dotArray(d, 160 - ((cols - 1) * gap) / 2, 110, cols, 1, gap, { at: 0.2 });
    d.text([160, 160], `${n}`, { size: 20, at: 0.6 });
  });

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 13,
  topicId: 'class5.maths.13',
  games: [
    {
      id: 'c5-maths-ch13-factors',
      kind: 'quiz',
      title: bi('How many factors?', 'कितने गुणनखंड?'),
      intro: bi('Think of every array you can make.', 'हर संभव सारणी के बारे में सोचो।'),
      rounds: ARRAY_QUIZ.slice(0, 7).map((n, i) =>
        quizNum(
          bi(`How many factors does ${n} have?`, `${n} के कितने गुणनखंड हैं?`),
          factorsOf(n).length,
          [factorsOf(n).length + 1, factorsOf(n).length - 1, 1],
          bi(`The factors of ${n} are ${list(factorsOf(n))}.`, `${n} के गुणनखंड ${list(factorsOf(n))} हैं।`),
          i,
          arrayScene(n),
        ),
      ),
    },
    {
      id: 'c5-maths-ch13-multiples',
      kind: 'quiz',
      title: bi('First common multiple', 'पहला उभयनिष्ठ गुणज'),
      intro: bi('Where do two jumpers first land together?', 'दो छलाँग लगाने वाले पहली बार साथ कहाँ पहुँचते हैं?'),
      rounds: LCM_PAIRS.slice(0, 7).map(([a, b], i) =>
        quizNum(
          bi(`What is the first common multiple of ${a} and ${b}?`, `${a} और ${b} का पहला उभयनिष्ठ गुणज क्या है?`),
          firstCommonMultiple(a, b),
          [a + b, a * b === firstCommonMultiple(a, b) ? a * b * 2 : a * b, firstCommonMultiple(a, b) * 2],
          bi(`Count in ${b}s until you reach a multiple of ${a}: ${firstCommonMultiple(a, b)}.`, `${b} के गुणज गिनो जब तक ${a} का गुणज न मिले: ${firstCommonMultiple(a, b)}।`),
          i + 1,
        ),
      ),
    },
    {
      id: 'c5-maths-ch13-common-factors',
      kind: 'match',
      title: bi('Match the common factors', 'उभयनिष्ठ गुणनखंड मिलाओ'),
      rounds: CF_SETS.map(set =>
        matchRound(
          bi('Find the factors both numbers share.', 'दोनों संख्याओं के साझे गुणनखंड ढूँढो।'),
          set.map(([a, b]) => [bi(`${a} and ${b}`, `${a} और ${b}`), S(list(commonFactors(a, b)))] as const),
        ),
      ),
    },
    {
      id: 'c5-maths-ch13-divisible',
      kind: 'sort',
      title: bi('Divisible by 2, 5 or 10', '2, 5 या 10 से विभाज्य'),
      intro: bi('Look at the last digit.', 'आखिरी अंक देखो।'),
      rounds: SORT_SETS.map(set =>
        sortRound(
          bi('Sort each number.', 'हर संख्या को छाँटो।'),
          BINS.map(([, name]) => name),
          BINS.map(([b]) => set.filter(n => divBin(n) === b).map(S)),
          bi('Even: by 2. Ends in 0 or 5: by 5. Ends in 0: by 2, 5 and 10.', 'सम: 2 से। 0 या 5 पर अंत: 5 से। 0 पर अंत: 2, 5 और 10 से।'),
        ),
      ),
    },
    {
      id: 'c5-maths-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: factors and multiples', 'सही या गलत: गुणनखंड और गुणज'),
      rounds: [
        ...STATEMENTS.map(st => trueFalse(st.s, st.ok, st.why)),
        trueFalse(bi('13 is a prime number.', '13 एक अभाज्य संख्या है।'), factorsOf(13).length === 2, bi('13 has only two factors, 1 and 13.', '13 के केवल दो गुणनखंड हैं, 1 और 13।')),
      ],
    },
    {
      id: 'c5-maths-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the numbers', 'संख्याएँ भरो'),
      rounds: [
        fillNum(bi('2 × ___ = 12', '2 × ___ = 12'), 6, [4, 10, 24], bi('12 ÷ 2 = 6.', '12 ÷ 2 = 6।'), 0),
        fillNum(bi('The first common multiple of 4 and 6 is ___.', '4 और 6 का पहला उभयनिष्ठ गुणज ___ है।'), firstCommonMultiple(4, 6), [24, 10, 2], bi('4, 8, 12 and 6, 12: 12 comes first.', '4, 8, 12 और 6, 12: 12 पहले आता है।'), 1),
        fillNum(bi('Sher Khan hunts every 3rd day and Bagheera every 5th. They first hunt together on day ___.', 'शेरखान हर तीसरे और बघीरा हर पाँचवें दिन शिकार करता है। वे पहली बार ___ वें दिन साथ शिकार करते हैं।'), firstCommonMultiple(3, 5), [8, 30, 5], bi('15 is the first common multiple of 3 and 5.', '15, 3 और 5 का पहला उभयनिष्ठ गुणज है।'), 2),
        fillNum(bi('The biggest common factor of 24 and 36 is ___.', '24 और 36 का सबसे बड़ा उभयनिष्ठ गुणनखंड ___ है।'), Math.max(...commonFactors(24, 36)), [6, 4, 24], bi('Common factors: 1, 2, 3, 4, 6, 12.', 'उभयनिष्ठ गुणनखंड: 1, 2, 3, 4, 6, 12।'), 0),
        fillNum(bi('Robby jumps 4 at a time. He reaches the food at 64 in ___ jumps.', 'रॉबी 4-4 की छलाँग लगाता है। वह 64 पर भोजन तक ___ छलाँगों में पहुँचता है।'), 64 / 4, [60, 32, 8], bi('64 ÷ 4 = 16.', '64 ÷ 4 = 16।'), 1),
        fillNum(bi('12 and 13 have ___ common factor.', '12 और 13 का ___ उभयनिष्ठ गुणनखंड है।'), commonFactors(12, 13).length, [2, 3, 12], bi('Only 1 divides both 12 and 13.', 'केवल 1, 12 और 13 दोनों को विभाजित करता है।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(bi('Common multiples of 4 and 6, smallest first.', '4 और 6 के उभयनिष्ठ गुणज, सबसे छोटा पहले।'), [12, 24, 36, 48].map(S)),
        orderRound(
          bi('Fewest factors first.', 'सबसे कम गुणनखंड वाला पहले।'),
          [13, 10, 20, 12]
            .slice()
            .sort((p, q) => factorsOf(p).length - factorsOf(q).length || p - q)
            .map(S),
          bi('13 has 2 factors, 10 has 4, 20 has 6 and 12 has 6.', '13 के 2, 10 के 4, 20 के 6 और 12 के 6 गुणनखंड हैं।'),
        ),
        orderRound(bi('Factors of 12, smallest first.', '12 के गुणनखंड, सबसे छोटा पहले।'), factorsOf(12).slice(1, 5).map(S)),
        orderRound(bi('Days Sher Khan and Bagheera hunt together, first to last.', 'शेरखान और बघीरा साथ शिकार के दिन, पहले से आखिरी।'), [15, 30, 45, 60].map(S)),
        orderRound(bi('Find the common factors of 24 and 36.', '24 और 36 के उभयनिष्ठ गुणनखंड ज्ञात करो।'), [
          bi('List the factors of 24', '24 के गुणनखंड लिखो'),
          bi('List the factors of 36', '36 के गुणनखंड लिखो'),
          bi('Circle the ones in both lists', 'दोनों सूचियों में आने वाले घेरो'),
          bi('Write them: 1, 2, 3, 4, 6, 12', 'लिखो: 1, 2, 3, 4, 6, 12'),
        ]),
      ],
    },
  ],
};

