/**
 * Chapter games for Class 3 Maths, chapter 9: House of Hundreds – II (सैकड़ों का घर-2). Book: Maths Mela, cemm109.pdf /
 * chmm109.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch9-`.
 * Test: __tests__/chapterGames/class3/maths/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { placeValues, tilesFor } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  CRANES,
  CROWS,
  DETECTIVE,
  LINE_A,
  LINE_B,
  MY_DIGITS,
  RICE_SACKS,
  SKIPS,
  TILE_NUMBERS,
  WORD_CARDS,
  WORD_NUMBERS,
  canMakeWithSlips,
  expanded,
  isRun,
  isSameBothWays,
  neighbours,
  numbersFrom,
  skipRow,
  struckBy,
  wordNumber,
} from '@/lineart/lessons/class3/maths/ch9';

/** The numbers for "Which number do the tiles show?": the driver's sacks, then the book's six. */
export const TILE_ROUNDS = [RICE_SACKS, ...TILE_NUMBERS] as const;
/** Swaps two digits of a 3-digit number (a common slip), for wrong options. */
const swap = (n: number, i: number, j: number) => {
  const ds = [...String(n)];
  [ds[i], ds[j]] = [ds[j] ?? '', ds[i] ?? ''];
  return Number(ds.join(''));
};

/** "n lies between ___ and hi" rounds: number, neighbour size. */
export const NEIGHBOUR_BLANKS: ReadonlyArray<readonly [number, 100 | 50 | 10]> = [
  [183, 100],
  [345, 50],
  [693, 10],
  [734, 100],
  [899, 50],
  [468, 10],
];
const SIZE_NAME: Record<100 | 50 | 10, Bi> = {
  100: bi('hundreds', 'सौ'),
  50: bi('fifties', 'पचास'),
  10: bi('tens', 'दस'),
};

/** "What comes next?" rounds: the patterns of Skip and Solve, plus the +10 row (720, 730, ...). */
export const NEXT_ROUNDS: ReadonlyArray<{ start: number; by: number }> = [{ start: 720, by: 10 }, ...SKIPS.map(s => ({ start: s.start, by: s.by }))];

/** Numbers to sort by "can 6 slips of 100, 10 or 1 make it?". */
export const SLIP_SORT = [600, 420, 231, 123, 6, 500, 432, 111] as const;

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 9,
  topicId: 'class3.maths.9',
  games: [
    {
      id: 'c3-maths-ch9-tiles',
      kind: 'quiz',
      title: bi('Which number do the tiles show?', 'टाइल्स कौन-सी संख्या दिखाती हैं?'),
      intro: bi('A big square is 100, a strip is 10, a small square is 1.', 'बड़ा वर्ग 100, पट्टी 10, छोटा वर्ग 1 है।'),
      rounds: TILE_ROUNDS.map((n, i) => {
        const { h, t, o } = placeValues(n);
        return numQuiz(
          bi('Which number do these tiles show?', 'ये टाइल्स कौन-सी संख्या दिखाती हैं?'),
          n,
          [swap(n, 1, 2), swap(n, 0, 2), swap(n, 0, 1), n + 10],
          bi(`${h} hundreds, ${t} tens and ${o} ones: ${expanded(n)} = ${n}.`, `${h} सैकड़े, ${t} दहाई और ${o} इकाई: ${expanded(n)} = ${n}।`),
          i % 3,
          picture(d => {
            tilesFor(d, n, 30, 50, { s: 30, perRow: 5, at: 0 });
          }),
        );
      }),
    },
    {
      id: 'c3-maths-ch9-neighbours',
      kind: 'fill_blank',
      title: bi('Neighbouring numbers', 'समीपवर्ती संख्याएँ'),
      intro: bi('Find the hundreds, fifties or tens on each side of a number.', 'किसी संख्या के दोनों ओर के सौ, पचास या दस खोजो।'),
      rounds: NEIGHBOUR_BLANKS.map(([n, size], i) => {
        const [lo, hi] = neighbours(n, size);
        return numFill(
          bi(`Neighbouring ${SIZE_NAME[size].en}: ${n} lies between ___ and ${hi}.`, `समीपवर्ती ${SIZE_NAME[size].hi}: ${n}, ___ और ${hi} के बीच है।`),
          lo,
          [n - (n % 10), Math.floor(n / 100) * 100, Math.floor(n / 50) * 50, lo - size].filter(v => v !== lo),
          bi(`${lo} < ${n} < ${hi}. They are ${size} apart.`, `${lo} < ${n} < ${hi}। इनमें ${size} का अंतर है।`),
          i % 3,
        );
      }),
    },
    {
      id: 'c3-maths-ch9-next',
      kind: 'quiz',
      title: bi('Skip and solve', 'कूदो और बताओ'),
      intro: bi('Each number is the same jump bigger than the one before.', 'हर संख्या पिछली से एक जैसी छलाँग बड़ी है।'),
      rounds: NEXT_ROUNDS.map((r, i) => {
        const row = skipRow({ start: r.start, by: r.by, count: 4, blanks: [] });
        const next = r.start + 4 * r.by;
        return numQuiz(
          bi(`${row.join(', ')}, ___ ? What comes next?`, `${row.join(', ')}, ___ ? आगे क्या आएगा?`),
          next,
          [next + r.by, next - 1, next + 10],
          bi(`The numbers go up by ${r.by}. ${row[3] ?? 0} + ${r.by} = ${next}.`, `संख्याएँ ${r.by}-${r.by} बढ़ती हैं। ${row[3] ?? 0} + ${r.by} = ${next}।`),
          (i + 1) % 3,
        );
      }),
    },
    {
      id: 'c3-maths-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(
          bi(`Birbal said there are ${CROWS} crows: 9 hundreds, 6 tens, 3 ones.`, `बीरबल ने कहा ${CROWS} कौवे हैं: 9 सैकड़े, 6 दहाई, 3 इकाई।`),
          placeValues(CROWS).h === 9,
          bi(`${CROWS} = ${expanded(CROWS)}.`, `${CROWS} = ${expanded(CROWS)}।`),
        ),
        tf(
          bi('504 has 4 tens.', '504 में 4 दहाई हैं।'),
          placeValues(504).t === 4,
          bi('504 has 5 hundreds, 0 tens and 4 ones.', '504 में 5 सैकड़े, 0 दहाई और 4 इकाई हैं।'),
        ),
        tf(
          bi(`In Tambola, 614 and 616 have 1 as the tens digit.`, 'तंबोला में 614 और 616 में दहाई का अंक 1 है।'),
          struckBy(3).includes(614) && struckBy(3).includes(616),
          bi('614 = 600 + 10 + 4 and 616 = 600 + 10 + 6.', '614 = 600 + 10 + 4 और 616 = 600 + 10 + 6।'),
        ),
        tf(
          bi(
            `The crane at ${CRANES[0].at} needs ${CRANES[0].fish - CRANES[0].at} steps to reach the fish at ${CRANES[0].fish}.`,
            `${CRANES[0].at} पर खड़े सारस को ${CRANES[0].fish} पर मछली तक ${CRANES[0].fish - CRANES[0].at} कदम चाहिए।`,
          ),
          true,
          bi(
            `${CRANES[0].at} + ${CRANES[0].fish - CRANES[0].at} = ${CRANES[0].fish}.`,
            `${CRANES[0].at} + ${CRANES[0].fish - CRANES[0].at} = ${CRANES[0].fish}।`,
          ),
        ),
        tf(
          bi('Six slips of 100, 10 or 1 can make 500.', '100, 10 या 1 वाली छह पर्चियों से 500 बन सकता है।'),
          canMakeWithSlips(500),
          bi(
            '500 needs only 5 slips of 100. The digits of the number must add up to 6.',
            '500 के लिए केवल 5 पर्चियाँ चाहिए। संख्या के अंकों का जोड़ 6 होना चाहिए।',
          ),
        ),
        tf(
          bi('868 reads the same from both sides.', '868 दोनों ओर से एक जैसी पढ़ी जाती है।'),
          isSameBothWays(868),
          bi('Read 868 backwards: 8, 6, 8. It is the same.', '868 उल्टा पढ़ो: 8, 6, 8। वही है।'),
        ),
        tf(
          bi('Moon, then Twins, makes the number 21.', 'चंद्रमा, फिर जुड़वाँ से संख्या 21 बनती है।'),
          wordNumber(WORD_NUMBERS[0] ?? ['moon', 'twins']) === 21,
          bi('Moon is 1 and Twins is 2. Read left to right: 12.', 'चंद्रमा 1 और जुड़वाँ 2। बाएँ से दाएँ पढ़ो: 12।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch9-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('The number detective: match each clue to its number.', 'संख्या जासूस: हर संकेत को उसकी संख्या से मिलाओ।'),
          DETECTIVE.map(c => [c.clue, num(c.answer)] as const),
          bi('A century is 100, so a century and a half century is 150.', 'एक सैकड़ा 100 है, तो एक सैकड़ा और आधा सैकड़ा 150।'),
        ),
        pairs(
          bi('Match each number to its parts.', 'हर संख्या को उसके भागों से मिलाओ।'),
          [368, 905, 555, 736].map(n => [num(n), num(expanded(n))] as const),
          bi('905 has 0 tens, so it is 900 + 5.', '905 में 0 दहाई है, इसलिए यह 900 + 5 है।'),
        ),
        pairs(
          bi('Word numbers: match the cards to the number.', 'शब्द संख्यांक: पत्रकों को संख्या से मिलाओ।'),
          WORD_NUMBERS.slice(1, 5).map(
            p =>
              [
                bi(`${WORD_CARDS[p[0]].word.en}, ${WORD_CARDS[p[1]].word.en}`, `${WORD_CARDS[p[0]].word.hi}, ${WORD_CARDS[p[1]].word.hi}`),
                num(wordNumber(p)),
              ] as const,
          ),
          bi('Each card is one digit, read left to right: Palm 5, Three times 3 makes 53.', 'हर पत्रक एक अंक है, बाएँ से दाएँ पढ़ो: हथेली 5, त्रिकाल 3 से 53।'),
        ),
        pairs(
          bi('Match each number to its neighbouring hundreds.', 'हर संख्या को उसके समीपवर्ती सौ से मिलाओ।'),
          [183, 345, 693, 899].map(n => [num(n), bi(neighbours(n, 100).join(' and '), neighbours(n, 100).join(' और '))] as const),
        ),
        pairs(
          bi('Match each sum to its answer.', 'हर जोड़ को उसके उत्तर से मिलाओ।'),
          (
            [
              [290, 110],
              [750, 25],
              [300, 68],
              [450, 100],
            ] as const
          ).map(([a, b]) => [num(`${a} + ${b}`), num(a + b)] as const),
          bi('290 + 110: 290 + 10 = 300, and 300 + 100 = 400.', '290 + 110: 290 + 10 = 300, और 300 + 100 = 400।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch9-sort',
      kind: 'sort',
      title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
      intro: bi('Put each number in the right group.', 'हर संख्या को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Can 6 slips of 100, 10 or 1 make this number?', 'क्या 100, 10 या 1 वाली 6 पर्चियों से यह संख्या बनेगी?'),
          [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          [SLIP_SORT.filter(canMakeWithSlips).map(num), SLIP_SORT.filter(n => !canMakeWithSlips(n)).map(num)],
          bi('Add the digits. If they make 6, six slips can make it: 4 + 2 + 0 = 6.', 'अंक जोड़ो। जोड़ 6 हो तो छह पर्चियों से बनेगी: 4 + 2 + 0 = 6।'),
        ),
        sorted(
          bi('Does it read the same from both sides?', 'क्या यह दोनों ओर से एक जैसी पढ़ी जाती है?'),
          [bi('Same both ways', 'दोनों ओर एक जैसी'), bi('Not the same', 'एक जैसी नहीं')],
          [[353, 868, 404, 222].map(num), [210, 800, 345, 123].map(num)],
          bi('404 backwards is 404. 210 backwards is 012.', '404 उल्टा 404 है। 210 उल्टा 012 है।'),
        ),
        sorted(
          bi('Tambola clue: between 595 and 605. Strike it or keep it?', 'तंबोला संकेत: 595 और 605 के बीच। काटो या रहने दो?'),
          [bi('Strike out', 'काटो'), bi('Keep', 'रहने दो')],
          [struckBy(2).map(num), [572, 628, 581, 609].map(num)],
          bi('597, 599, 600 and 602 are more than 595 and less than 605.', '597, 599, 600 और 602, 595 से अधिक और 605 से कम हैं।'),
        ),
        sorted(
          bi(`Can you make it with only the digits ${MY_DIGITS.join(' and ')}?`, `क्या यह केवल ${MY_DIGITS.join(' और ')} अंकों से बनेगी?`),
          [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          [[38, 83, 338, 888].map(num), [48, 803, 380, 318].map(num)],
          bi('48 has a 4, 318 has a 1, and 803 and 380 have a 0.', '48 में 4 है, 318 में 1 है, और 803 व 380 में 0 है।'),
        ),
        sorted(
          bi('Do the digits go up or down by 1?', 'क्या अंक 1-1 बढ़ते या घटते हैं?'),
          [bi('Up or down by 1', '1-1 बढ़ते या घटते'), bi('No', 'नहीं')],
          [[123, 345, 789, 876, 321].filter(isRun).map(num), [135, 353, 800].filter(n => !isRun(n)).map(num)],
          bi('In 876 the digits go down: 8, 7, 6.', '876 में अंक घटते हैं: 8, 7, 6।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch9-order',
      kind: 'order',
      title: bi('Smallest to biggest', 'सबसे छोटी से सबसे बड़ी'),
      intro: bi('Put the numbers in order, smallest first.', 'संख्याओं को क्रम में रखो, सबसे छोटी पहले।'),
      rounds: [
        ordered(bi('Put these in order, smallest first.', 'इन्हें क्रम में रखो, सबसे छोटी पहले।'), [...LINE_A.numbers].sort((a, b) => a - b).map(num)),
        ordered(
          bi('Put these in order, smallest first.', 'इन्हें क्रम में रखो, सबसे छोटी पहले।'),
          [...LINE_B.numbers]
            .sort((a, b) => a - b)
            .slice(0, 5)
            .map(num),
        ),
        ordered(
          bi('Numbers made of 3 and 8. Smallest first.', '3 और 8 से बनी संख्याएँ। सबसे छोटी पहले।'),
          [33, 88, 338, 383, 838].map(num),
          bi('2-digit numbers come before 3-digit ones.', '2 अंकों वाली संख्याएँ 3 अंकों वाली से पहले आती हैं।'),
        ),
        ordered(
          bi('Put these in order, smallest first.', 'इन्हें क्रम में रखो, सबसे छोटी पहले।'),
          [TILE_NUMBERS[3], TILE_NUMBERS[4], TILE_NUMBERS[5], TILE_NUMBERS[2], TILE_NUMBERS[0]].map(num),
          bi('Look at the hundreds first: 5, 6, 7, 7, 8. For 700 and 726, look at the tens.', 'पहले सैकड़े देखो: 5, 6, 7, 7, 8। 700 और 726 के लिए दहाई देखो।'),
        ),
        ordered(
          bi('Put these in order, smallest first.', 'इन्हें क्रम में रखो, सबसे छोटी पहले।'),
          [384, 23, 176, 905].sort((a, b) => a - b).map(num),
          bi('23 has no hundreds, so it is the smallest.', '23 में कोई सैकड़ा नहीं, इसलिए यह सबसे छोटी है।'),
        ),
      ],
    },
  ],
};

/** Numbers from 3 and 8 (checked by the test against the sort round). */
export const FROM_3_AND_8 = [...numbersFrom(MY_DIGITS, 2), ...numbersFrom(MY_DIGITS, 3)];
