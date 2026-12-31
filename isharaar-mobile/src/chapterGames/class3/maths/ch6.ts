/**
 * Chapter games for Class 3 Maths, chapter 6: House of Hundreds – I (सैकड़ों का घर-1). Book: Maths Mela,
 * cemm106.pdf / chmm106.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with
 * `c3-maths-ch6-`. Test: __tests__/chapterGames/class3/maths/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { blocksFor, nameEn, nameHi } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/melaGames';
import { ORDER_ME, SECRET, SLIDES, arrangements, columnOf, flagFor, floorOf, htoText } from '@/lineart/lessons/class3/maths/ch6';

/** The numbers the blocks quiz shows, each with two digit swaps as the wrong options. */
export const BLOCK_NUMBERS: ReadonlyArray<readonly [number, number, number]> = [
  [235, 253, 325],
  [316, 361, 136],
  [109, 190, 19],
  [211, 121, 112],
  [250, 205, 25],
  [280, 208, 82],
];

/** The slider sums of p. 68, then 298 and 2 more from the toffee boxes (p. 65). */
export const SUMS: ReadonlyArray<{ from: number; by: number; wrong: readonly number[] }> = [
  ...SLIDES.map((s, i) => ({ ...s, wrong: [[295, 385], [148, 247], [347, 369], [288, 189], [210, 292]][i] ?? [] })),
  { from: 298, by: 2, wrong: [290, 301] },
];

const sumText = (s: { from: number; by: number }) => `${s.from} ${s.by < 0 ? '−' : '+'} ${Math.abs(s.by)} = ___`;
const name = (n: number): Bi => bi(nameEn(n), nameHi(n));
const flagBin = (g: number) => (flagFor(g) === 'left' ? 0 : 1);
const LEFT_OR_RIGHT = [200, 205, 206, 208, 209, 210] as const;

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 6,
  topicId: 'class3.maths.6',
  games: [
    {
      id: 'c3-maths-ch6-read-blocks',
      kind: 'quiz',
      title: bi('Read the blocks', 'ब्लॉक पढ़ो'),
      intro: bi('Big squares are hundreds, long rods are tens and small cubes are ones.', 'बड़े वर्ग सैकड़े हैं, लंबी छड़ें दहाई और छोटे घन इकाई।'),
      rounds: BLOCK_NUMBERS.map(([n, a, b], i) =>
        numQuiz(
          bi('What number do the blocks show?', 'ब्लॉक कौन-सी संख्या दिखाते हैं?'),
          n,
          [a, b],
          bi(`${htoText(n)}: ${n}.`, `${htoText(n)}: ${n}।`),
          i % 3,
          picture(d => {
            blocksFor(d, n, 40, 80, { at: 0.2, s: 5, every: 0.08 });
          }),
        ),
      ),
    },
    {
      id: 'c3-maths-ch6-slider-sums',
      kind: 'fill_blank',
      title: bi('Move the slider', 'स्लाइडर चलाओ'),
      intro: bi('Find the number. Think of the hundreds, tens and ones strips.', 'संख्या बताओ। सैकड़े, दहाई और इकाई की पट्टियाँ सोचो।'),
      rounds: SUMS.map((s, i) => {
        const answer = s.from + s.by;
        const why =
          Math.abs(s.by) === 10
            ? bi(`Only the tens move: ${answer}.`, `केवल दहाई बदलती है: ${answer}।`)
            : Math.floor(answer / 100) !== Math.floor(s.from / 100)
              ? bi(`The tens pass 9, so the hundreds move up: ${answer}.`, `दहाई 9 से आगे गई, तो सैकड़ा बढ़ा: ${answer}।`)
              : bi(`Only the ones move: ${answer}.`, `केवल इकाई बदलती है: ${answer}।`);
        return numFill(bi(sumText(s), sumText(s)), answer, s.wrong, why, i % 3);
      }),
    },
    {
      id: 'c3-maths-ch6-in-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the number cards in order.', 'संख्या-पत्रकों को क्रम से लगाओ।'),
      rounds: [
        ordered(bi('From smallest to biggest.', 'सबसे छोटी से सबसे बड़ी।'), [...ORDER_ME].sort((a, b) => a - b).map(num), bi('Look at the hundreds first.', 'पहले सैकड़े देखो।')),
        ordered(bi('From biggest to smallest.', 'सबसे बड़ी से सबसे छोटी।'), [494, 376, 294, 249, 67].map(num), bi('67 has no hundreds, so it comes last.', '67 में कोई सैकड़ा नहीं, इसलिए वह आख़िर में।')),
        ordered(bi('Numbers made with 3, 2 and 4: smallest to biggest.', '3, 2 और 4 से बनी संख्याएँ: छोटी से बड़ी।'), arrangements([3, 2, 4]).slice(0, 5).map(num), bi('The smallest has the smallest digit, 2, in the hundreds place.', 'सबसे छोटी में सबसे छोटा अंक 2 सैकड़े की जगह पर है।')),
        ordered(bi('Count on in tens from 270.', '270 से दस-दस आगे गिनो।'), [270, 280, 290, 300, 310].map(num), bi('After 290, ten more crosses into the next hundred: 300.', '290 के बाद दस और, अगला सैकड़ा: 300।')),
        ordered(bi('Count back in ones from 302.', '302 से एक-एक पीछे गिनो।'), [302, 301, 300, 299, 298].map(num), bi('One less than 300 is 299.', '300 से एक कम 299 है।')),
      ],
    },
    {
      id: 'c3-maths-ch6-match',
      kind: 'match',
      title: bi('Match the numbers', 'संख्याएँ मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each number with its boxes.', 'हर संख्या को उसके डिब्बों से मिलाओ।'),
          [275, 423, 365, 562, 800].map(n => [num(n), num(htoText(n))] as const),
        ),
        pairs(
          bi('Match each house with its floor and column.', 'हर घर को उसकी मंज़िल और स्तंभ से मिलाओ।'),
          [13, 67, 159, 231].map(h => [bi(`House ${h}`, `घर ${h}`), bi(`floor ${floorOf(h)}, column ${columnOf(h)}`, `मंज़िल ${floorOf(h)}, स्तंभ ${columnOf(h)}`)] as const),
          bi('One floor up is 10 more.', 'एक मंज़िल ऊपर यानी 10 अधिक।'),
        ),
        pairs(bi('Match each name with its number.', 'हर नाम को उसकी संख्या से मिलाओ।'), [235, 253, 305, 350].map(n => [name(n), num(n)] as const)),
        pairs(
          bi('Match each sentence with its number.', 'हर वाक्य को उसकी संख्या से मिलाओ।'),
          [
            [bi('15 less than 250', '250 से 15 कम'), num(235)],
            [bi('300 and 16 more', '300 और 16 अधिक'), num(316)],
            [bi('100 and 9 more', '100 और 9 अधिक'), num(109)],
            [bi('10 less than 200', '200 से 10 कम'), num(190)],
          ],
        ),
        pairs(
          bi('Match each number with the number that is 10 more.', 'हर संख्या को उससे 10 अधिक वाली संख्या से मिलाओ।'),
          [
            [num(147), num(157)],
            [num(289), num(299)],
            [num(290), num(300)],
            [num(395), num(405)],
          ],
          bi('Ten more changes the tens digit.', 'दस अधिक से दहाई का अंक बदलता है।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('487 > 423', '487 > 423'), true, bi('Same hundreds; 8 tens are more than 2 tens.', 'सैकड़े बराबर; 8 दहाई, 2 दहाई से अधिक।')),
        tf(bi('209 > 290', '209 > 290'), false, bi('0 tens are less than 9 tens, so 209 < 290.', '0 दहाई, 9 दहाई से कम, तो 209 < 290।')),
        tf(bi('199 < 201', '199 < 201'), true, bi('199 has 1 hundred; 201 has 2.', '199 में 1 सैकड़ा, 201 में 2।')),
        tf(bi('285 < 275', '285 < 275'), false, bi('8 tens are more than 7 tens, so 285 > 275.', '8 दहाई, 7 दहाई से अधिक, तो 285 > 275।')),
        tf(bi('House 115 is one floor above house 105.', 'घर 115, घर 105 से एक मंज़िल ऊपर है।'), true, bi('One floor up is 10 more: 105 + 10 = 115.', 'एक मंज़िल ऊपर यानी 10 अधिक: 105 + 10 = 115।')),
        tf(bi('606 has no tens.', '606 में कोई दहाई नहीं है।'), true, bi('606 is 6H + 0T + 6O.', '606 = 6H + 0T + 6O।')),
        tf(
          bi('In the flag game, the flag points left when the number is more than the guess.', 'झंडे के खेल में संख्या अनुमान से अधिक हो तो झंडा बाईं ओर होता है।'),
          false,
          bi('Bigger numbers are to the right, so the flag points right.', 'बड़ी संख्याएँ दाईं ओर हैं, तो झंडा दाईं ओर होता है।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch6-sort',
      kind: 'sort',
      title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
      intro: bi('Put each number card in the right group.', 'हर संख्या-पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(bi('Is it less than 300 or more than 300?', 'यह 300 से कम है या 300 से अधिक?'), [bi('Less than 300', '300 से कम'), bi('More than 300', '300 से अधिक')], [
          [298, 250, 289, 199].map(num),
          [301, 310, 316, 400].map(num),
        ]),
        sorted(bi('Does the number have a digit 5?', 'क्या संख्या में 5 का अंक है?'), [bi('Has a 5', '5 है'), bi('No 5', '5 नहीं')], [
          [205, 250, 255, 215].map(num),
          [208, 222, 270, 299].map(num),
        ]),
        sorted(
          bi(`The secret number is ${SECRET}. Where does the flag point for each guess?`, `गुप्त संख्या ${SECRET} है। हर अनुमान पर झंडा किधर होगा?`),
          [bi('Flag points left', 'झंडा बाईं ओर'), bi('Flag points right', 'झंडा दाईं ओर')],
          [0, 1].map(bin => LEFT_OR_RIGHT.filter(g => flagBin(g) === bin).map(num)),
          bi('Guesses above 207 point left; guesses below point right.', '207 से बड़े अनुमान पर बाईं ओर, छोटे पर दाईं ओर।'),
        ),
        sorted(bi('Which hundreds does it belong to?', 'यह किस सैकड़े में है?'), [bi('200 to 299', '200 से 299'), bi('300 to 399', '300 से 399'), bi('400 to 499', '400 से 499')], [
          [235, 289].map(num),
          [316, 387].map(num),
          [423, 487].map(num),
        ]),
        sorted(bi('Is it more or less than 250?', 'यह 250 से अधिक है या कम?'), [bi('Less than 250', '250 से कम'), bi('More than 250', '250 से अधिक')], [
          [216, 243, 249, 205].map(num),
          [257, 251, 280, 299].map(num),
        ]),
      ],
    },
  ],
};
