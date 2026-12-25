/**
 * Chapter games for Class 4 Maths, chapter 3: Patterns Around Us (हमारे चारों ओर पैटर्न (प्रतिरूप)). Book: Maths
 * Mela, demm103.pdf / dhmm103.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start
 * with `c4-maths-ch3-`. Test: __tests__/chapterGames/class4/maths/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { numFill, numQuiz, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import {
  CHECK_NUMBERS,
  COCONUTS_EACH,
  CUPS,
  MONEY_A,
  PARITY,
  SHIRLEY,
  SHIV,
  cupTotal,
  coin,
  isEven,
  laddooTotal,
  moneyTotal,
  pairCard,
  patternA,
  parityOf,
  pedaTotal,
  perBlock,
  treeCount,
  type Rupees,
} from '@/lineart/lessons/class4/maths/ch3';

const cap = (b: Bi): Bi => bi(b.en.charAt(0).toUpperCase() + b.en.slice(1), b.hi);
const other = (n: number): Bi => cap(isEven(n) ? PARITY.odd : PARITY.even);

/** Coin counts shown in the odd-or-even picture quiz (Shiv's and Shirley's cards, mixed). */
export const PAIR_ROUNDS = [SHIV[0], SHIRLEY[1], SHIV[2], SHIRLEY[2], SHIV[4], SHIRLEY[4]] as const;

/** Our own money patterns for the "how much" quiz: [value, count] lists, laid out in a ring or a row. */
export const PURSES: ReadonlyArray<ReadonlyArray<readonly [Rupees, number]>> = [
  MONEY_A,
  [[5, 6]],
  [
    [10, 2],
    [5, 2],
    [1, 2],
  ],
  [
    [2, 4],
    [10, 1],
  ],
  [
    [20, 2],
    [5, 2],
  ],
];

function purseDraw(list: ReadonlyArray<readonly [Rupees, number]>) {
  return picture(d => {
    if (list === MONEY_A) {
      patternA(d, 160, 120, 0.1);
      return;
    }
    const flat = list.flatMap(([v, n]) => Array.from({ length: n }, () => v));
    const n = flat.length;
    flat.forEach((v, i) => {
      const a = (i / n) * 2 * Math.PI - Math.PI / 2;
      const c: [number, number] = n === 1 ? [160, 120] : [160 + 78 * Math.cos(a), 120 + 78 * Math.sin(a)];
      coin(d, c, v, 0.1 + i * 0.1, 17);
    });
  });
}

const sortNumbers = (prompt: Bi, nums: readonly number[], why?: Bi) =>
  sorted(
    prompt,
    [cap(PARITY.odd), cap(PARITY.even)],
    [nums.filter(n => !isEven(n)).map(n => ({ en: String(n), hi: String(n) })), nums.filter(isEven).map(n => ({ en: String(n), hi: String(n) }))],
    why,
  );

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 3,
  topicId: 'class4.maths.3',
  games: [
    {
      id: 'c4-maths-ch3-pairs',
      kind: 'quiz',
      title: bi('Pairs or one left?', 'युग्म या एक बचा?'),
      intro: bi('Coins are in rows of 2. Is the number odd or even?', 'सिक्के 2-2 की पंक्तियों में हैं। संख्या सम है या विषम?'),
      rounds: PAIR_ROUNDS.map((n, i) =>
        textQuiz(
          bi(`${n} coins: odd or even?`, `${n} सिक्के: सम या विषम?`),
          cap(parityOf(n)),
          [other(n)],
          isEven(n) ? bi(`${n / 2} pairs, none left.`, `${n / 2} युग्म, कोई नहीं बचा।`) : bi(`${(n - 1) / 2} pairs and 1 left alone.`, `${(n - 1) / 2} युग्म और 1 अकेला।`),
          i,
          picture(d => {
            const k = 1.6;
            const h = (Math.ceil(n / 2) * 13 + 8) * k;
            pairCard(d, n, 160, 120 - h / 2, 0.1, false, k);
          }),
        ),
      ),
    },
    {
      id: 'c4-maths-ch3-money',
      kind: 'quiz',
      title: bi('How much money?', 'कितनी धनराशि?'),
      intro: bi('Group the coins that are the same, then add.', 'एक जैसे सिक्कों के समूह बनाओ, फिर जोड़ो।'),
      rounds: PURSES.map((list, i) => {
        const total = moneyTotal(list);
        const parts = list.map(([v, n]) => `${n} × ${v}`).join(' + ');
        return numQuiz(bi('How many rupees in all?', 'कुल कितने रुपये?'), total, [total + 10, total - 5], bi(`${parts} = ${total}.`, `${parts} = ${total}।`), i, purseDraw(list));
      }),
    },
    {
      id: 'c4-maths-ch3-sort',
      kind: 'sort',
      title: bi('Odd or even?', 'विषम या सम?'),
      intro: bi('Look at the last digit. Put each number in its group.', 'अंतिम अंक देखो। हर संख्या को उसके समूह में रखो।'),
      rounds: [
        sortNumbers(bi('Sort these numbers.', 'इन संख्याओं को छाँटो।'), [8, 5, 36, 51, 30, 43], bi('Even numbers end in 0, 2, 4, 6 or 8.', 'सम संख्याओं के अंत में 0, 2, 4, 6 या 8 आता है।')),
        sortNumbers(bi('Sort these numbers.', 'इन संख्याओं को छाँटो।'), CHECK_NUMBERS, bi('Only the ones digit matters.', 'केवल इकाई का अंक मायने रखता है।')),
        sortNumbers(bi('Sort Shiv’s and Shirley’s numbers.', 'शिव और शर्ली की संख्याएँ छाँटो।'), [...SHIV.slice(0, 3), ...SHIRLEY.slice(0, 3)], bi('Shiv’s numbers make pairs.', 'शिव की संख्याओं के युग्म बनते हैं।')),
        sortNumbers(bi('Sort these numbers.', 'इन संख्याओं को छाँटो।'), [69, 38, 22, 52, 37, 17]),
        sorted(
          bi('Which digits make a number odd, and which make it even?', 'कौन-से अंक संख्या को विषम बनाते हैं और कौन-से सम?'),
          [bi('ends odd', 'विषम अंत'), bi('ends even', 'सम अंत')],
          [
            ['1', '3', '7', '9'].map(x => ({ en: x, hi: x })),
            ['0', '2', '6', '8'].map(x => ({ en: x, hi: x })),
          ],
          bi('Look at the ones place only.', 'केवल इकाई का स्थान देखो।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('Every number in the times-2 table is even.', '2 के पहाड़े की हर संख्या सम है।'), true, bi('Each one is made of pairs.', 'हर एक युग्मों से बनी है।')),
        tf(bi('415 is an even number.', '415 एक सम संख्या है।'), false, bi('It ends in 5, so it is odd.', 'इसके अंत में 5 है, इसलिए विषम।')),
        tf(bi('Both neighbours of an odd number are even.', 'विषम संख्या के दोनों पड़ोसी सम होते हैं।'), true, bi('Like 36, 37, 38.', 'जैसे 36, 37, 38।')),
        tf(bi('Both neighbours of an even number are even too.', 'सम संख्या के दोनों पड़ोसी भी सम होते हैं।'), false, bi('Around 52 are 51 and 53, both odd.', '52 के पास 51 और 53 हैं, दोनों विषम।')),
        tf(bi('From 1 to 100 there are more odd numbers than even.', '1 से 100 तक विषम संख्याएँ सम से अधिक हैं।'), false, bi('There are 50 of each.', 'दोनों 50-50 हैं।')),
        tf(bi('300 is even because it ends in 0.', '300 सम है क्योंकि इसके अंत में 0 है।'), true, bi('0 is an even digit.', '0 एक सम अंक है।')),
        tf(
          bi(`${CUPS.length} stacks of 10 cups make ${cupTotal} cups.`, `10-10 कपों के ${CUPS.length} ढेर ${cupTotal} कप बनाते हैं।`),
          true,
          bi(`${CUPS.length} × 10 = ${cupTotal}.`, `${CUPS.length} × 10 = ${cupTotal}।`),
        ),
        tf(bi('An odd number of coins can be put fully in pairs.', 'विषम संख्या के सिक्के पूरे युग्मों में रखे जा सकते हैं।'), false, bi('One coin is always left alone.', 'एक सिक्का हमेशा अकेला बचता है।')),
      ],
    },
    {
      id: 'c4-maths-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the number or word that fits.', 'सही संख्या या शब्द चुनो।'),
      rounds: [
        numFill(bi(`9 blocks of ${perBlock} coconut trees make ___ trees.`, `${perBlock}-${perBlock} नारियल वृक्षों के 9 खंड: ___ वृक्ष।`), treeCount, [72, 90], bi('9, 18, 27, … 81.', '9, 18, 27, … 81।'), 0),
        numFill(
          bi(`${treeCount} trees with ${COCONUTS_EACH} coconuts each give ___ coconuts.`, `${treeCount} वृक्ष, हर एक से ${COCONUTS_EACH} नारियल: ___ नारियल।`),
          treeCount * COCONUTS_EACH,
          [400, 410],
          bi('400 + 5 = 405.', '400 + 5 = 405।'),
          1,
        ),
        numFill(bi('3 trays of 12 laddoos make ___ laddoos.', '12-12 लड्डुओं की 3 ट्रे: ___ लड्डू।'), laddooTotal, [33, 39], bi('12 + 12 + 12 = 36.', '12 + 12 + 12 = 36।'), 2),
        numFill(bi('3 trays of 13 pedas make ___ pedas.', '13-13 पेड़ों की 3 ट्रे: ___ पेड़े।'), pedaTotal, [36, 42], bi('13 + 13 + 13 = 39.', '13 + 13 + 13 = 39।'), 0),
        textFill(bi('Numbers that can be put fully in pairs are ___ numbers.', 'जो संख्याएँ पूरे युग्मों में बँट जाती हैं वे ___ संख्याएँ हैं।'), PARITY.even, [PARITY.odd], bi('Like 4, 6, 8.', 'जैसे 4, 6, 8।'), 1),
        numFill(bi('Using the digits 1 and 6, the even number is ___.', 'अंक 1 और 6 से बनी सम संख्या ___ है।'), 16, [61, 66], bi('16 ends in 6.', '16 के अंत में 6 है।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch3-match',
      kind: 'match',
      title: bi('Match the patterns', 'पैटर्न मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each count with what you see.', 'हर गिनती को उसके रूप से मिलाओ।'),
          [
            [bi('7 coins', '7 सिक्के'), bi('3 pairs and 1 alone', '3 युग्म और 1 अकेला')],
            [bi('8 coins', '8 सिक्के'), bi('4 pairs', '4 युग्म')],
            [bi('11 coins', '11 सिक्के'), bi('5 pairs and 1 alone', '5 युग्म और 1 अकेला')],
            [bi('12 coins', '12 सिक्के'), bi('6 pairs', '6 युग्म')],
          ],
        ),
        pairs(
          bi('Match each number with its next number.', 'हर संख्या को उसकी अगली संख्या से मिलाओ।'),
          [
            [bi('37 (odd)', '37 (विषम)'), bi('38 (even)', '38 (सम)')],
            [bi('52 (even)', '52 (सम)'), bi('53 (odd)', '53 (विषम)')],
            [bi('99 (odd)', '99 (विषम)'), bi('100 (even)', '100 (सम)')],
          ],
          bi('Odd and even take turns.', 'विषम और सम बारी-बारी से आती हैं।'),
        ),
        pairs(
          bi('Match each group with how many.', 'हर समूह को उसकी गिनती से मिलाओ।'),
          [
            [bi('coconut trees', 'नारियल के वृक्ष'), { en: String(treeCount), hi: String(treeCount) }],
            [bi('cups', 'कप'), { en: String(cupTotal), hi: String(cupTotal) }],
            [bi('laddoos on 3 trays', '3 ट्रे में लड्डू'), { en: String(laddooTotal), hi: String(laddooTotal) }],
            [bi('pedas on 3 trays', '3 ट्रे में पेड़े'), { en: String(pedaTotal), hi: String(pedaTotal) }],
          ],
        ),
        pairs(
          bi('Match the coins with the money.', 'सिक्कों को धनराशि से मिलाओ।'),
          [
            [bi('four ₹5 coins', '₹5 के चार सिक्के'), bi('₹20', '₹20')],
            [bi('four ₹10 coins', '₹10 के चार सिक्के'), bi('₹40', '₹40')],
            [bi('four ₹1 coins', '₹1 के चार सिक्के'), bi('₹4', '₹4')],
            [bi('six ₹10 notes', '₹10 के छह नोट'), bi('₹60', '₹60')],
          ],
        ),
        pairs(
          bi('Match the shape the book uses.', 'पुस्तक में इस्तेमाल आकृति मिलाओ।'),
          [
            [bi('even number', 'सम संख्या'), bi('square around it', 'चारों ओर वर्ग')],
            [bi('odd number', 'विषम संख्या'), bi('circle around it', 'चारों ओर गोला')],
            [bi('left alone', 'अकेला बचा'), bi('odd count', 'विषम गिनती')],
          ],
        ),
      ],
    },
    {
      id: 'c4-maths-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(bi('Count the trees in nines, smallest first.', 'वृक्षों को नौ-नौ करके गिनो, सबसे छोटी पहले।'), ['9', '18', '27', '36', '45'].map(x => ({ en: x, hi: x }))),
        ordered(bi('Even numbers, smallest first.', 'सम संख्याएँ, सबसे छोटी पहले।'), ['30', '46', '78', '154', '300'].map(x => ({ en: x, hi: x }))),
        ordered(bi('Odd numbers, smallest first.', 'विषम संख्याएँ, सबसे छोटी पहले।'), ['67', '99', '415'].map(x => ({ en: x, hi: x }))),
        ordered(
          bi('Steps to count the cups quickly.', 'कप जल्दी गिनने के चरण।'),
          [
            bi('see 6 stacks', '6 ढेर देखो'),
            bi('move a cup from each 11 to a 9', '11 से एक कप 9 पर रखो'),
            bi('every stack has 10', 'हर ढेर में 10'),
            bi(`6 × 10 = ${cupTotal}`, `6 × 10 = ${cupTotal}`),
          ],
        ),
        ordered(bi('Shirley’s odd numbers, smallest first.', 'शर्ली की विषम संख्याएँ, सबसे छोटी पहले।'), [...SHIRLEY].sort((x, y) => x - y).slice(0, 5).map(x => ({ en: String(x), hi: String(x) })), bi('Each one leaves a coin alone.', 'हर एक में एक सिक्का अकेला बचता है।')),
      ],
    },
  ],
};
