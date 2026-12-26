/**
 * Chapter games for Class 5 Maths, chapter 9: Coconut Farm (नारियल का खेत). Book: Maths Mela, eemm109.pdf /
 * ehmm109.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch9-`. Test: __tests__/chapterGames/class5/maths/ch9.test.ts.
 *
 * Numbers are the book's own exercises; every answer is computed. Wrong options are the usual slips: a zero too
 * many or too few, forgetting the extra bag or bus for the remainder, or giving the quotient for the remainder.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { coconutArray, divmod, n } from '@/lineart/gen/class5/maths/ch9to15-kit';
import { card, fillNum, matchRound, orderRound, quizNum, quizText, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import { GIFT, MEGHA, NAINA, PICNIC, RALLY, SABINA, SEEMA, STATEMENTS, STUDENTS, THEATRE, bagsFor } from '@/lineart/lessons/class5/maths/ch9';

/** Coconut arrays for the facts quiz: rows and columns. The first two are the book's (p. 119). */
export const ARRAYS: ReadonlyArray<readonly [number, number]> = [
  [5, 7],
  [4, 8],
  [3, 6],
  [6, 4],
  [2, 9],
];

/** Let Us Do 5 (p. 122): the blank, written as dividend ÷ divisor = quotient with one of them missing. */
export const BLANKS: ReadonlyArray<{ dividend: number; divisor: number; missing: 'dividend' | 'divisor' }> = [
  { dividend: 1800, divisor: 18, missing: 'dividend' },
  { dividend: 6100, divisor: 10, missing: 'dividend' },
  { dividend: 7200, divisor: 100, missing: 'dividend' },
  { dividend: 870, divisor: 10, missing: 'divisor' },
  { dividend: 7000, divisor: 100, missing: 'dividend' },
  { dividend: 200, divisor: 100, missing: 'divisor' },
  { dividend: 130, divisor: 10, missing: 'divisor' },
];

/** Match rounds: divisions from p. 121 and p. 132 (parts A, B and C). */
export const MATCHES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [340, 34],
    [340, 17],
    [680, 17],
    [1600, 4],
  ],
  [
    [192, 4],
    [192, 8],
    [384, 4],
    [86, 2],
  ],
  [
    [352, 11],
    [352, 22],
    [704, 11],
    [3300, 300],
  ],
  [
    [150, 3],
    [80, 4],
    [500, 5],
    [300, 100],
  ],
  [
    [2000, 2],
    [2000, 20],
    [3300, 3],
    [1000, 100],
  ],
];

/** Divisions whose remainder is asked (p. 126 and p. 134). */
export const REMAINDERS: ReadonlyArray<readonly [number, number]> = [
  [887, 3],
  [283, 8],
  [745, 5],
  [767, 26],
  [530, 41],
  [888, 67],
  [934, 12],
];

/** Quotients to put in order (p. 121). */
export const ORDER_SETS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [3300, 300],
    [440, 22],
    [4000, 40],
    [1600, 4],
  ],
  [
    [80, 4],
    [150, 3],
    [500, 5],
    [2000, 2],
  ],
];

const A = bi('always true', 'सदैव सत्य');
const SO = bi('sometimes true', 'कभी-कभी सत्य');
const NE = bi('never true', 'कभी सत्य नहीं');

const div = (a: number, b: number): Bi => ({ en: `${n(a)} ÷ ${n(b)}`, hi: `${n(a)} ÷ ${n(b)}` });

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 9,
  topicId: 'class5.maths.9',
  games: [
    {
      id: 'c5-maths-ch9-array-facts',
      kind: 'quiz',
      title: bi('Coconut arrays', 'नारियल के आव्यूह'),
      intro: bi('Each array gives one multiplication fact and two division facts.', 'हर आव्यूह से एक गुणन तथ्य और दो विभाजन तथ्य मिलते हैं।'),
      rounds: ARRAYS.map(([rows, cols], i) =>
        quizNum(
          bi(`${rows * cols} coconuts are in ${rows} equal rows. How many are in each row?`, `${rows * cols} नारियल ${rows} बराबर पंक्तियों में हैं। हर पंक्ति में कितने?`),
          cols,
          [rows, rows * cols - rows, cols + 1],
          bi(`${rows} × ${cols} = ${rows * cols}, so ${rows * cols} ÷ ${rows} = ${cols}.`, `${rows} × ${cols} = ${rows * cols}, अतः ${rows * cols} ÷ ${rows} = ${cols}।`),
          i,
          picture(d => {
            coconutArray(d, [160, 110], rows, cols, 26, { at: 0.2, every: 0.1 });
          }),
        ),
      ),
    },
    {
      id: 'c5-maths-ch9-missing',
      kind: 'fill_blank',
      title: bi('Find the missing number', 'लुप्त संख्या ज्ञात करो'),
      intro: bi('Use N = D × Q. Count the zeros carefully.', 'भाज्य = भाजक × भागफल का प्रयोग करो। शून्य ध्यान से गिनो।'),
      rounds: BLANKS.map((b, i) => {
        const q = b.dividend / b.divisor;
        const sentence =
          b.missing === 'dividend'
            ? bi(`___ ÷ ${n(b.divisor)} = ${n(q)}`, `___ ÷ ${n(b.divisor)} = ${n(q)}`)
            : bi(`${n(b.dividend)} ÷ ___ = ${n(q)}`, `${n(b.dividend)} ÷ ___ = ${n(q)}`);
        const right = b.missing === 'dividend' ? b.dividend : b.divisor;
        return fillNum(
          sentence,
          right,
          [right * 10, right / 10, b.missing === 'dividend' ? b.divisor + q : q],
          b.missing === 'dividend'
            ? bi(`${n(b.divisor)} × ${n(q)} = ${n(b.dividend)}.`, `${n(b.divisor)} × ${n(q)} = ${n(b.dividend)}।`)
            : bi(`${n(q)} × ${n(b.divisor)} = ${n(b.dividend)}.`, `${n(q)} × ${n(b.divisor)} = ${n(b.dividend)}।`),
          i,
        );
      }),
    },
    {
      id: 'c5-maths-ch9-patterns',
      kind: 'match',
      title: bi('Match each division to its quotient', 'हर भाग को उसके भागफल से मिलाओ'),
      intro: bi('Look for patterns: double the dividend, and the quotient doubles too.', 'प्रतिरूप देखो: भाज्य दुगुना करो तो भागफल भी दुगुना होता है।'),
      rounds: MATCHES.map(set =>
        matchRound(
          bi('Match the division to the quotient.', 'भाग को भागफल से मिलाओ।'),
          set.map(([a, b]) => [div(a, b), card(a / b)] as const),
          bi('Check each one: divisor × quotient = dividend.', 'हर एक जाँचो: भाजक × भागफल = भाज्य।'),
        ),
      ),
    },
    {
      id: 'c5-maths-ch9-statements',
      kind: 'true_false',
      title: bi('True or false number sentences', 'सत्य या असत्य गणितीय कथन'),
      intro: bi('A sentence is true when both sides of = have the same value.', 'कथन तब सत्य है जब = के दोनों ओर का मान समान हो।'),
      rounds: [
        ...STATEMENTS.map(s =>
          trueFalse(
            bi(s.text, s.text),
            s.left === s.right,
            s.left === s.right ? bi(`Both sides are ${s.left}.`, `दोनों पक्ष ${s.left} हैं।`) : bi(`One side is ${s.left}, the other is ${s.right}.`, `एक पक्ष ${s.left} है, दूसरा ${s.right}।`),
          ),
        ),
        trueFalse(bi('3,005 ÷ 5 = 61', '3,005 ÷ 5 = 61'), false, bi('5 × 61 = 305. The quotient needs a 0 in the tens: 601.', '5 × 61 = 305। भागफल में दहाई पर 0 चाहिए: 601।')),
        trueFalse(bi('In a division, the remainder is less than the divisor.', 'भाग में शेषफल भाजक से छोटा होता है।'), true, bi('If it were bigger, we could take away one more group.', 'यदि बड़ा होता, तो एक समूह और घटा सकते थे।')),
        trueFalse(bi('726 = 4 × 181 + 2', '726 = 4 × 181 + 2'), true, bi('4 × 181 = 724, and 724 + 2 = 726.', '4 × 181 = 724, और 724 + 2 = 726।')),
      ],
    },
    {
      id: 'c5-maths-ch9-always',
      kind: 'sort',
      title: bi('Always, sometimes or never?', 'सदैव, कभी-कभी या कभी नहीं?'),
      intro: bi('Test each sentence with a few numbers.', 'हर कथन को कुछ संख्याओं से जाँचो।'),
      rounds: [
        sortRound(bi('Sort each sentence.', 'हर कथन को छाँटो।'), [A, SO, NE], [[bi('odd + odd is even', 'विषम + विषम = सम')], [bi('half of a number is even', 'संख्या का आधा सम है')], [bi('2 × a number is odd', '2 × संख्या विषम है')]], bi('3 + 5 = 8; half of 6 is 3 but half of 8 is 4; 2 × any number is even.', '3 + 5 = 8; 6 का आधा 3 पर 8 का आधा 4; 2 × कोई भी संख्या सम।')),
        sortRound(bi('Sort each sentence.', 'हर कथन को छाँटो।'), [A, SO, NE], [[bi('double one, halve other: same product', 'एक दुगुना, दूसरा आधा: गुणनफल वही')], [bi('adding 10 gives a multiple of 10', '10 जोड़ने पर 10 का गुणज')], [bi('even + even is odd', 'सम + सम = विषम')]], bi('4 × 6 = 8 × 3; 20 + 10 = 30 but 7 + 10 = 17; even + even is even.', '4 × 6 = 8 × 3; 20 + 10 = 30 पर 7 + 10 = 17; सम + सम सम होता है।')),
        sortRound(bi('Sort each sentence.', 'हर कथन को छाँटो।'), [A, SO, NE], [[bi('odd + even is odd', 'विषम + सम = विषम')], [bi('a number × an odd number is even', 'संख्या × विषम संख्या = सम')], [bi('the remainder is bigger than the divisor', 'शेषफल भाजक से बड़ा है')]], bi('3 + 4 = 7; 2 × 3 = 6 but 5 × 3 = 15; a bigger remainder means one more group fits.', '3 + 4 = 7; 2 × 3 = 6 पर 5 × 3 = 15; बड़ा शेषफल हो तो एक समूह और बनता है।')),
        sortRound(bi('Sort each sentence.', 'हर कथन को छाँटो।'), [A, SO, NE], [[bi('a number ÷ 1 is the same number', 'संख्या ÷ 1 = वही संख्या')], [bi('× 5 gives 0 in the ones place', '× 5 से इकाई में 0 आता है')], [bi('odd − odd is odd', 'विषम − विषम = विषम')]], bi('35 ÷ 1 = 35; 4 × 5 = 20 but 3 × 5 = 15; 7 − 3 = 4 is even.', '35 ÷ 1 = 35; 4 × 5 = 20 पर 3 × 5 = 15; 7 − 3 = 4 सम है।')),
        sortRound(
          bi('Sort each sentence.', 'हर कथन को छाँटो।'),
          [A, SO, NE],
          [[bi('N = D × Q + R', 'भाज्य = भाजक × भागफल + शेषफल')], [bi('a division leaves a remainder', 'भाग में शेषफल बचता है'), bi('3-digit ÷ 1-digit gives 3 digits', '3 अंक ÷ 1 अंक = 3 अंकों का भागफल')], [bi('odd + odd is odd', 'विषम + विषम = विषम')]],
          bi('Every division checks out; 35 ÷ 7 has no remainder but 62 ÷ 5 has; 324 ÷ 3 = 108 but 136 ÷ 6 = 22.', 'हर भाग जाँच में सही; 35 ÷ 7 में शेषफल नहीं पर 62 ÷ 5 में है; 324 ÷ 3 = 108 पर 136 ÷ 6 = 22।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch9-stories',
      kind: 'quiz',
      title: bi('Division stories', 'विभाजन की कहानियाँ'),
      intro: bi('Read the story. Think: is there a remainder, and does it need one more?', 'कहानी पढ़ो। सोचो: क्या शेषफल है, और क्या एक और चाहिए?'),
      rounds: [
        quizNum(bi(`Sabina cycles ${SABINA.km} km in ${SABINA.days} days, the same each day. How many km a day?`, `सबीना ${SABINA.days} दिनों में ${SABINA.km} किमी चलाती है, हर दिन बराबर। प्रतिदिन कितने किमी?`), SABINA.km / SABINA.days, [80, 16, 140], bi(`${SABINA.km} ÷ ${SABINA.days} = ${SABINA.km / SABINA.days}.`, `${SABINA.km} ÷ ${SABINA.days} = ${SABINA.km / SABINA.days}।`), 0),
        quizNum(bi(`How many ₹${SEEMA.note} notes make ₹${n(SEEMA.rupees)}?`, `₹${SEEMA.note} के कितने नोट ₹${n(SEEMA.rupees)} बनाते हैं?`), SEEMA.rupees / SEEMA.note, [420, 4], bi(`${n(SEEMA.rupees)} ÷ ${SEEMA.note} = ${SEEMA.rupees / SEEMA.note}.`, `${n(SEEMA.rupees)} ÷ ${SEEMA.note} = ${SEEMA.rupees / SEEMA.note}।`), 1),
        quizNum(bi(`₹${n(GIFT.rupees)} is shared equally among ${GIFT.few} workers. How much does each get?`, `₹${n(GIFT.rupees)} को ${GIFT.few} कर्मचारियों में बराबर बाँटा। हर एक को कितना?`), GIFT.rupees / GIFT.few, [110, 11000, 550], bi(`${n(GIFT.rupees)} ÷ ${GIFT.few} = ${n(GIFT.rupees / GIFT.few)}.`, `${n(GIFT.rupees)} ÷ ${GIFT.few} = ${n(GIFT.rupees / GIFT.few)}।`), 2),
        quizNum(bi(`${STUDENTS.n} students go on a trip. A bus holds ${STUDENTS.perBus}. How many buses are needed?`, `${STUDENTS.n} विद्यार्थी यात्रा पर जाते हैं। एक बस में ${STUDENTS.perBus}। कितनी बसें चाहिए?`), bagsFor(STUDENTS.n, STUDENTS.perBus), [divmod(STUDENTS.n, STUDENTS.perBus).q, divmod(STUDENTS.n, STUDENTS.perBus).r], bi('8 buses carry 328. The last 14 students need one more bus.', '8 बसें 328 को ले जाती हैं। बचे 14 के लिए एक बस और।'), 3),
        quizNum(bi(`${THEATRE.people} people bought tickets. A show seats ${THEATRE.seats}. How many shows are needed?`, `${THEATRE.people} लोगों ने टिकट लिए। एक बार में ${THEATRE.seats} बैठते हैं। कितनी बार खेल दिखाना होगा?`), bagsFor(THEATRE.people, THEATRE.seats), [divmod(THEATRE.people, THEATRE.seats).q, divmod(THEATRE.people, THEATRE.seats).r], bi('10 shows seat 450. The other 25 people need one more show.', '10 बार में 450 बैठते हैं। बचे 25 के लिए एक बार और।'), 0),
        quizNum(bi(`${NAINA.friends} friends share ${n(NAINA.grams - NAINA.left)} g of ice cream equally. How many grams each?`, `${NAINA.friends} मित्र ${n(NAINA.grams - NAINA.left)} ग्राम आइसक्रीम बराबर बाँटते हैं। हर एक को कितने ग्राम?`), (NAINA.grams - NAINA.left) / NAINA.friends, [20, 2000, 217], bi('23 × 200 = 4,600.', '23 × 200 = 4,600।'), 1),
        quizNum(bi(`${MEGHA.packets * MEGHA.each} biscuits for ${MEGHA.people} people over ${MEGHA.days} days. How many for one person a day?`, `${MEGHA.people} लोगों के लिए ${MEGHA.days} दिन में ${MEGHA.packets * MEGHA.each} बिस्कुट। एक व्यक्ति को प्रतिदिन कितने?`), (MEGHA.packets * MEGHA.each) / MEGHA.people / MEGHA.days, [20, 30], bi('120 ÷ 6 = 20 each. 20 ÷ 4 = 5 a day.', '120 ÷ 6 = हर एक को 20। 20 ÷ 4 = प्रतिदिन 5।'), 2),
        quizNum(bi(`A rally rides ${RALLY.km} km in ${RALLY.days} days, the same each day. How many km a day?`, `रैली ${RALLY.days} दिनों में ${RALLY.km} किमी जाती है, हर दिन बराबर। प्रतिदिन कितने किमी?`), RALLY.km / RALLY.days, [58, 38, 480], bi(`12 × 48 = 576.`, `12 × 48 = 576।`), 3),
        quizNum(bi(`Three friends spend ₹${PICNIC.join(', ₹')} on a picnic. They share equally. How much does each pay?`, `तीन मित्र पिकनिक पर ₹${PICNIC.join(', ₹')} खर्च करते हैं। बराबर बाँटें तो हर एक कितना देगा?`), PICNIC.reduce((s, x) => s + x, 0) / 3, [417, 136, 129], bi('157 + 124 + 136 = 417, and 417 ÷ 3 = 139.', '157 + 124 + 136 = 417, और 417 ÷ 3 = 139।'), 0),
      ],
    },
    {
      id: 'c5-maths-ch9-remainder',
      kind: 'quiz',
      title: bi('What is the remainder?', 'शेषफल कितना है?'),
      intro: bi('Divide, then check: N = D × Q + R.', 'भाग दो, फिर जाँचो: भाज्य = भाजक × भागफल + शेषफल।'),
      rounds: REMAINDERS.map(([a, b], i) => {
        const { q, r } = divmod(a, b);
        return quizNum(
          bi(`${n(a)} ÷ ${b}: what is the remainder?`, `${n(a)} ÷ ${b}: शेषफल कितना है?`),
          r,
          [q, r + b, Math.abs(r - 1)],
          bi(`${n(a)} = ${b} × ${q} + ${r}.`, `${n(a)} = ${b} × ${q} + ${r}।`),
          i,
        );
      }),
    },
    {
      id: 'c5-maths-ch9-steps',
      kind: 'order',
      title: bi('Steps in order', 'चरणों का क्रम'),
      intro: bi('Put the steps or the answers in order.', 'चरणों या उत्तरों को क्रम में लगाओ।'),
      rounds: [
        orderRound(bi('324 ÷ 3 using place value: put the steps in order.', 'स्थानीय मान से 324 ÷ 3: चरण क्रम में लगाओ।'), [bi('3 hundreds: 1 hundred each', '3 सैकड़े: हर एक को 1 सैकड़ा'), bi('2 tens cannot be shared: 0 tens', '2 दहाई नहीं बँटतीं: 0 दहाई'), bi('2 tens + 4 ones = 24 ones', '2 दहाई + 4 इकाई = 24 इकाई'), bi('24 ones: 8 each, so 108', '24 इकाई: हर एक को 8, अतः 108')], bi('Share the biggest place first, then regroup what is left.', 'पहले सबसे बड़ा स्थान बाँटो, फिर बचे को पुनः समूहित करो।')),
        orderRound(bi('62 sweets for 5 children: put the steps in order.', '5 बच्चों के लिए 62 लड्डू: चरण क्रम में लगाओ।'), [bi('6 tens: 1 ten each', '6 दहाई: हर एक को 1 दहाई'), bi('1 ten left: make it 10 ones', '1 दहाई बची: 10 इकाई बनाओ'), bi('12 ones: 2 each', '12 इकाई: हर एक को 2'), bi('2 left over: the remainder', '2 बचीं: शेषफल')], bi('62 = 5 × 12 + 2.', '62 = 5 × 12 + 2।')),
        orderRound(bi('Bags for the coconuts left: put the steps in order.', 'बचे नारियलों के थैले: चरण क्रम में लगाओ।'), [bi('1,117 − 582 = 535 left', '1,117 − 582 = 535 बचे'), bi('535 ÷ 25 = 21, remainder 10', '535 ÷ 25 = 21, शेषफल 10'), bi('10 more need 1 more bag', 'बचे 10 के लिए 1 थैला और'), bi('21 + 1 = 22 bags', '21 + 1 = 22 थैले')], bi('First find what is left, then divide, then add a bag for the remainder.', 'पहले बचे गिनो, फिर भाग दो, फिर शेषफल के लिए थैला जोड़ो।')),
        ...ORDER_SETS.map(set => {
          const sorted = [...set].sort((x, y) => x[0] / x[1] - y[0] / y[1]);
          return orderRound(bi('Order by the quotient, smallest first.', 'भागफल के अनुसार क्रम में लगाओ, सबसे छोटा पहले।'), sorted.map(([a, b]) => div(a, b)), bi(`The quotients are ${sorted.map(([a, b]) => n(a / b)).join(', ')}.`, `भागफल हैं ${sorted.map(([a, b]) => n(a / b)).join(', ')}।`));
        }),
      ],
    },
    {
      id: 'c5-maths-ch9-zeros',
      kind: 'quiz',
      title: bi('Zeros in the quotient', 'भागफल में शून्य'),
      intro: bi('Put each 0 in the right place.', 'हर 0 को सही स्थान पर रखो।'),
      rounds: (
        [
          [3005, 5],
          [9045, 5],
          [8126, 7],
          [506, 5],
          [6790, 45],
        ] as const
      ).map(([a, b], i) => {
        const { q, r } = divmod(a, b);
        const noZero = Number(String(q).replace(/0/g, '')) || q + 1;
        return quizText(
          bi(`${n(a)} ÷ ${b} = ? ${r ? `(remainder ${r})` : ''}`.trim(), `${n(a)} ÷ ${b} = ? ${r ? `(शेषफल ${r})` : ''}`.trim()),
          card(q),
          [card(noZero === q ? q * 10 : noZero), card(q * 10)],
          bi(`${b} × ${n(q)}${r ? ` + ${r}` : ''} = ${n(a)}.`, `${b} × ${n(q)}${r ? ` + ${r}` : ''} = ${n(a)}।`),
          i,
        );
      }),
    },
  ],
};
