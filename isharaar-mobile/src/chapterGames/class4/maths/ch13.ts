/**
 * Chapter games for Class 4 Maths, chapter 13: The Transport Museum (परिवहन संग्रहालय). Book: Maths Mela, demm113.pdf /
 * dhmm113.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c4-maths-ch13-`.
 * Test: __tests__/chapterGames/class4/maths/ch13.test.ts. Products and divisions are worked out in code; the numbers
 * come from the book's "Let Us Solve" lists and story problems.
 */
import { bi } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import { PATTERN, PAYERS, TOY_TRAIN, changeFor, divideChain, quick, school } from '@/lineart/lessons/class4/maths/ch13';

const same = (s: string | number): Bi => bi(String(s), String(s));
const times = (a: number, b: number): Bi => same(`${a} × ${b}`);
/** "8, remainder 5" / "8, शेषफल 5". */
const qr = (q: number, r: number): Bi => (r === 0 ? bi(`${q}, no remainder`, `${q}, शेषफल 0`) : bi(`${q}, remainder ${r}`, `${q}, शेषफल ${r}`));

function divRound(a: number, b: number, pos: number) {
  const q = Math.floor(a / b);
  const r = a % b;
  return textQuiz(bi(`${a} ÷ ${b} = ?`, `${a} ÷ ${b} = ?`), qr(q, r), [qr(q + 1, r), qr(q - 1, r)], bi(`${b} × ${q} = ${b * q}, and ${a} − ${b * q} = ${r}.`, `${b} × ${q} = ${b * q}, और ${a} − ${b * q} = ${r}।`), pos);
}

/** Vehicles from p. 202 with the people each carries when full; the sleeper-coach row is left out (see the notes). */
export const VEHICLES = [
  { n: 75, what: bi('cycles', 'साइकिलें'), each: 1 },
  { n: 52, what: bi('autos', 'ऑटो'), each: 3 },
  { n: 103, what: bi('cars', 'कारें'), each: 4 },
  { n: 20, what: bi('minibuses', 'छोटी बसें'), each: 20 },
  { n: 30, what: bi('aeroplanes', 'हवाई जहाज़'), each: 152 },
] as const;
const vehicleCard = (v: (typeof VEHICLES)[number]): Bi => bi(`${v.n} ${v.what.en}`, `${v.n} ${v.what.hi}`);

const REMAINDER_CARDS: ReadonlyArray<readonly [number, number]> = [
  [440, 22],
  [960, 64],
  [900, 15],
  [125, 15],
  [94, 11],
  [324, 14],
];
const BIG_SMALL: ReadonlyArray<readonly [number, number]> = [
  [25, 34],
  [64, 152],
  [15, 14],
  [43, 60],
  [24, 40],
  [50, 60],
];
const PATTERN_CARDS: ReadonlyArray<readonly [number, number]> = [...PATTERN, [14, 15], [16, 17]];
/** The 1 | add | multiply shortcut gives the right digits only while both parts stay below 10. */
export const patternWorks = ([a, b]: readonly [number, number]): boolean => (a % 10) + (b % 10) < 10 && (a % 10) * (b % 10) < 10;

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 13,
  topicId: 'class4.maths.13',
  games: [
    {
      id: 'c4-maths-ch13-multiply',
      kind: 'quiz',
      title: bi('Split and multiply', 'बाँटो और गुणा करो'),
      intro: bi('Split a number into tens and ones, multiply each part, then add.', 'संख्या को दहाई और इकाई में बाँटो, हर भाग का गुणा करो, फिर जोड़ो।'),
      rounds: [
        numQuiz(bi('25 × 34 = ?', '25 × 34 = ?'), 25 * 34, [750, 860], bi('20 × 34 = 680 and 5 × 34 = 170: 850.', '20 × 34 = 680 और 5 × 34 = 170: 850।'), 0),
        numQuiz(bi('16 × 43 = ?', '16 × 43 = ?'), 16 * 43, [588, 698], bi('10 × 43 = 430 and 6 × 43 = 258: 688.', '10 × 43 = 430 और 6 × 43 = 258: 688।'), 1),
        numQuiz(bi('68 × 12 = ?', '68 × 12 = ?'), 68 * 12, [716, 826], bi('68 × 10 = 680 and 68 × 2 = 136: 816.', '68 × 10 = 680 और 68 × 2 = 136: 816।'), 2),
        numQuiz(bi('39 × 13 = ?', '39 × 13 = ?'), 39 * 13, [407, 517], bi('39 × 10 = 390 and 39 × 3 = 117: 507.', '39 × 10 = 390 और 39 × 3 = 117: 507।'), 0),
        numQuiz(bi('15 coaches seat 14 children each. How many children?', '15 डिब्बे, हर एक में 14 बच्चे। कुल कितने बच्चे?'), TOY_TRAIN.coaches * TOY_TRAIN.seats, [150, 200], bi('100 + 40 + 50 + 20 = 210.', '100 + 40 + 50 + 20 = 210।'), 1),
        numQuiz(bi('24 × 40 = 24 × 4 tens. What is it?', '24 × 40 = 24 × 4 दहाई। यह कितना है?'), 24 * 40, [96, 860], bi('24 × 4 = 96, so 96 tens = 960.', '24 × 4 = 96, तो 96 दहाई = 960।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch13-divide',
      kind: 'quiz',
      title: bi('Divide and find the remainder', 'भाग दो और शेषफल ज्ञात करो'),
      intro: bi('Take away easy groups (10 groups, 5 groups, 1 group) until less than one group is left.', 'आसान समूह (10, 5, 1) घटाते जाओ जब तक एक समूह से कम न बचे।'),
      rounds: [divRound(125, 15, 0), divRound(94, 11, 1), divRound(440, 22, 2), divRound(508, 18, 0), divRound(807, 24, 1), divRound(996, 45, 2)],
    },
    {
      id: 'c4-maths-ch13-stories',
      kind: 'fill_blank',
      title: bi('Journeys and tickets', 'यात्राएँ और टिकट'),
      intro: bi('Choose to multiply or divide, then work it out.', 'गुणा करना है या भाग देना, चुनो, फिर हल करो।'),
      rounds: [
        numFill(bi('The first Punjab Mail carried 96 people in 3 coaches: ___ in each.', 'पहली पंजाब मेल के 3 डिब्बों में 96 यात्री: हर एक में ___।'), 96 / 3, [36, 30], bi('96 ÷ 3 = 32.', '96 ÷ 3 = 32।'), 0),
        numFill(bi('Today it has 24 coaches of 72 passengers: ___ people in all.', 'आज इसमें 72-72 यात्रियों वाले 24 डिब्बे हैं: कुल ___ व्यक्ति।'), 24 * 72, [1628, 1448], bi('20 × 72 = 1440 and 4 × 72 = 288: 1728.', '20 × 72 = 1440 और 4 × 72 = 288: 1728।'), 1),
        numFill(bi('Amala, 35 classmates and 6 teachers go to Goa: ___ people.', 'अमाला, उसके 35 सहपाठी और 6 शिक्षक गोवा जाते हैं: ___ व्यक्ति।'), 1 + 35 + 6, [41, 36], bi('1 + 35 + 6 = 42.', '1 + 35 + 6 = 42।'), 2),
        numFill(bi('2 people sit on each seat, so 42 people need ___ seats.', 'हर सीट पर 2 व्यक्ति, तो 42 व्यक्तियों को ___ सीटें चाहिए।'), 42 / 2, [25, 84], bi('42 ÷ 2 = 21, and the bus has 15 + 10 = 25 seats: enough.', '42 ÷ 2 = 21, और बस में 15 + 10 = 25 सीटें: पर्याप्त।'), 0),
        numFill(bi('36 child tickets at ₹359 each cost ₹___.', '₹359 वाले 36 बच्चों के टिकट का मूल्य ₹___।'), 36 * 359, [10770, 12824], bi('30 × 359 = 10770 and 6 × 359 = 2154: 12924.', '30 × 359 = 10770 और 6 × 359 = 2154: 12924।'), 1),
        numFill(bi('6 adult tickets at ₹899 each cost ₹___.', '₹899 वाले 6 बड़ों के टिकट का मूल्य ₹___।'), 6 * 899, [5294, 4794], bi('6 × 900 = 5400, take away 6: 5394.', '6 × 900 = 5400, 6 घटाओ: 5394।'), 2),
        numFill(bi('A boat ride for 8 people costs ₹1200: ₹___ for each person.', '8 व्यक्तियों की नौका यात्रा ₹1200: हर व्यक्ति के ₹___।'), 1200 / 8, [120, 160], bi('1200 ÷ 8 = 150.', '1200 ÷ 8 = 150।'), 0),
        numFill(bi('Rukhma Bi shares ₹1000 among 10 grandchildren: ₹___ each.', 'रुक़मा बी ₹1000 को 10 पोते-पोतियों में बाँटती हैं: हर एक को ₹___।'), 1000 / 10, [10, 1000], bi('1000 ÷ 10 = 100: one 0 goes.', '1000 ÷ 10 = 100: एक 0 हट जाता है।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch13-match',
      kind: 'match',
      title: bi('Match the product', 'गुणनफल मिलाओ'),
      intro: bi('Join each multiplication to its answer.', 'हर गुणा को उसके उत्तर से मिलाओ।'),
      rounds: [
        pairs(bi('Tens', 'दहाई'), [2, 5, 8, 10].map(n => [times(n, 10), same(n * 10)] as const)),
        pairs(bi('Many tens', 'कई दहाई'), [14, 19, 20, 26].map(n => [times(n, 10), same(n * 10)] as const)),
        pairs(bi('Hundreds', 'सौ'), [11, 27, 53, 70].map(n => [times(n, 100), same(n * 100)] as const)),
        pairs(bi('Change the group size', 'समूह का माप बदलो'), [100, 500, 50, 5].map(g => [times(14, g), same(14 * g)] as const)),
        pairs(
          bi('People in full vehicles', 'भरे वाहनों में व्यक्ति'),
          VEHICLES.map(v => [vehicleCard(v), same(v.n * v.each)] as const),
        ),
      ],
    },
    {
      id: 'c4-maths-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in order, as the prompt says.', 'पत्रकों को बताए गए क्रम में लगाओ।'),
      rounds: [
        ordered(
          bi('Smallest product first', 'सबसे छोटा गुणनफल पहले'),
          ([
            [70, 80],
            [13, 30],
            [50, 60],
            [24, 40],
            [43, 60],
          ] as Array<[number, number]>)
            .sort((p, q) => p[0] * p[1] - q[0] * q[1])
            .map(([a, b]) => times(a, b)),
        ),
        ordered(
          bi('Smallest product first', 'सबसे छोटा गुणनफल पहले'),
          ([
            [23, 200],
            [18, 100],
            [14, 300],
            [15, 200],
          ] as Array<[number, number]>)
            .sort((p, q) => p[0] * p[1] - q[0] * q[1])
            .map(([a, b]) => times(a, b)),
        ),
        ordered(bi('Smallest answer first', 'सबसे छोटा उत्तर पहले'), [60, 400, 600, 870].map(n => same(`${n} ÷ 10`))),
        ordered(
          bi('The steps of 324 ÷ 14, in order', '324 ÷ 14 के चरण, क्रम से'),
          divideChain(324, TOY_TRAIN.seats, [10, 10, 1, 2]).rows.map(([g, , left]) => bi(`${g} coach${g === 1 ? '' : 'es'}, ${left} left`, `${g} डिब्बे, ${left} शेष`)),
        ),
        ordered(
          bi('Fewest people first', 'सबसे कम व्यक्ति पहले'),
          [...VEHICLES].sort((p, q) => p.n * p.each - q.n * q.each).map(vehicleCard),
        ),
      ],
    },
    {
      id: 'c4-maths-ch13-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('Is there a remainder?', 'क्या शेषफल है?'),
          [bi('no remainder', 'शेषफल 0'), bi('remainder', 'शेषफल है')],
          [REMAINDER_CARDS.filter(([a, b]) => a % b === 0).map(([a, b]) => same(`${a} ÷ ${b}`)), REMAINDER_CARDS.filter(([a, b]) => a % b !== 0).map(([a, b]) => same(`${a} ÷ ${b}`))],
          bi('No remainder when the groups use up everything.', 'जब समूहों में सब बँट जाए तो शेषफल 0।'),
        ),
        sorted(
          bi('Less or more than 1000?', '1000 से कम या अधिक?'),
          [bi('less than 1000', '1000 से कम'), bi('more than 1000', '1000 से अधिक')],
          [BIG_SMALL.filter(([a, b]) => a * b < 1000).map(([a, b]) => times(a, b)), BIG_SMALL.filter(([a, b]) => a * b > 1000).map(([a, b]) => times(a, b))],
          bi('850, 210 and 960 are below 1000; 9728, 2580 and 3000 are above.', '850, 210 और 960, 1000 से कम; 9728, 2580 और 3000 अधिक।'),
        ),
        sorted(
          bi('Paying ₹750 for a ticket', '₹750 का टिकट'),
          [bi('gets change', 'कुछ वापस'), bi('no change', 'कुछ वापस नहीं')],
          [PAYERS.filter(p => changeFor(p.unit) > 0).map(p => bi(`${p.name.en}, ₹${p.unit}`, `${p.name.hi}, ₹${p.unit}`)), PAYERS.filter(p => changeFor(p.unit) === 0).map(p => bi(`${p.name.en}, ₹${p.unit}`, `${p.name.hi}, ₹${p.unit}`))],
          bi('750 is not a multiple of 200 or 20, so those friends pay more and get change.', '750, 200 या 20 का गुणज नहीं, इसलिए उन मित्रों को कुछ वापस मिलता है।'),
        ),
        sorted(
          bi('Does the 1 | add | multiply pattern work?', 'क्या 1 | जोड़ो | गुणा करो पैटर्न चलता है?'),
          [bi('works', 'चलता है'), bi('does not work', 'नहीं चलता')],
          [PATTERN_CARDS.filter(patternWorks).map(([a, b]) => times(a, b)), PATTERN_CARDS.filter(p => !patternWorks(p)).map(([a, b]) => times(a, b))],
          bi('14 × 15: 4 × 5 = 20 has two digits, so the digits do not line up (the answer is 210).', '14 × 15: 4 × 5 = 20 में दो अंक हैं, इसलिए पैटर्न टूटता है (उत्तर 210)।'),
        ),
        sorted(
          bi('Split into two equal groups?', 'दो समान समूहों में बाँट सकते हैं?'),
          [bi('yes, then double', 'हाँ, फिर दुगुना'), bi('no', 'नहीं')],
          [[12, 14, 16, 18].map(same), [13, 15, 17].map(same)],
          bi('Only even numbers split into two equal halves.', 'केवल सम संख्याएँ दो बराबर भागों में बँटती हैं।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: multiply and divide', 'सही या गलत: गुणा और भाग'),
      rounds: [
        tf(bi('10 tens make 1 hundred.', '10 दहाई से 1 सौ बनता है।'), 10 * 10 === 100, bi('10 × 10 = 100.', '10 × 10 = 100।')),
        tf(bi('26 × 10 = 206.', '26 × 10 = 206।'), 26 * 10 === 206, bi('26 tens = 260.', '26 दहाई = 260।')),
        tf(bi('6 × 14 is double 6 × 7.', '6 × 14, 6 × 7 का दुगुना है।'), 6 * 14 === 2 * 6 * 7, bi('14 is double 7, so the answer doubles: 84.', '14, 7 का दुगुना है, तो उत्तर भी दुगुना: 84।')),
        tf(bi('324 children fit in 23 coaches of 14.', '14-14 सीटों वाले 23 डिब्बों में 324 बच्चे आ जाते हैं।'), school.remainder === 0, bi('23 coaches hold 322; 2 children need one more coach.', '23 डिब्बों में 322; 2 बच्चों के लिए एक डिब्बा और।')),
        tf(bi('11 × 200 = 2200.', '11 × 200 = 2200।'), 11 * 200 === 2200, bi('11 × 2 hundreds = 22 hundreds.', '11 × 2 सौ = 22 सौ।')),
        tf(bi('600 ÷ 100 = 60.', '600 ÷ 100 = 60।'), 600 / 100 === 60, bi('600 ÷ 100 = 6; it is 600 ÷ 10 that gives 60.', '600 ÷ 100 = 6; 60, 600 ÷ 10 से आता है।')),
        tf(bi('12 × 13 = 156.', '12 × 13 = 156।'), quick(12, 13) === 12 * 13 && 12 * 13 === 156, bi('100 + 30 + 20 + 6 = 156.', '100 + 30 + 20 + 6 = 156।')),
      ],
    },
  ],
};
