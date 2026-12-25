/**
 * Chapter games for Class 5 Maths, chapter 6: The Dairy Farm (दुग्धशाला (डेयरी फार्म)). Book: Maths Mela,
 * eemm106.pdf / ehmm106.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch6-`. Test: __tests__/chapterGames/class5/maths/ch6.test.ts.
 *
 * Most numbers are the book's own exercises; every product is computed. Wrong options are the usual slips: a zero too
 * many or too few, adding when the nearest multiple needs taking away, or forgetting a carried ten.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import type { Draw } from '@/lineart/draw';
import { box, g } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { DAYS, REWARD, coinsOn } from '@/lineart/lessons/class5/maths/ch6';

const S = (s: string): Bi => ({ en: s, hi: s });
const times = (a: number, b: number): Bi => S(`${g(a)} × ${g(b)}`);

/** Multiplying by 10s, 100s and 1,000s (p. 75-76). */
export const TENS: ReadonlyArray<readonly [number, number]> = [
  [20, 50],
  [60, 50],
  [220, 20],
  [11, 300],
  [40, 12],
  [80, 900],
  [600, 30],
  [5, 7000],
];

/** Halving and doubling (p. 78): [a, b, halved or doubled a, the other]. */
export const EASY: ReadonlyArray<readonly [number, number, number, number]> = [
  [5, 18, 10, 9],
  [50, 28, 100, 14],
  [15, 22, 30, 11],
  [25, 12, 50, 6],
  [12, 45, 6, 90],
  [16, 45, 8, 90],
];

/** Nearest multiple (p. 79): [a, b, the round number near b]. (99 × 15 is written 15 × 99 so b is the one rounded.) */
export const NEAR: ReadonlyArray<readonly [number, number, number]> = [
  [7, 52, 50],
  [12, 28, 30],
  [75, 31, 30],
  [15, 99, 100],
  [22, 42, 40],
  [8, 25, 20],
];

/** How a × b is found from a × round: add or take away the extra a's. */
function nearWay(a: number, b: number, round: number): Bi {
  const diff = b - round;
  const extra = Math.abs(diff) * a;
  return diff > 0
    ? bi(`${a} × ${round} = ${g(a * round)}, then add ${a} × ${diff} = ${extra}: ${g(a * b)}.`, `${a} × ${round} = ${g(a * round)}, फिर ${a} × ${diff} = ${extra} जोड़ो: ${g(a * b)}।`)
    : bi(`${a} × ${round} = ${g(a * round)}, then take away ${a} × ${-diff} = ${extra}: ${g(a * b)}.`, `${a} × ${round} = ${g(a * round)}, फिर ${a} × ${-diff} = ${extra} घटाओ: ${g(a * b)}।`);
}

/** A rectangle for a × round, with a strip added (or a dashed strip taken away) for the rest. */
function nearPicture(d: Draw, a: number, b: number, round: number): void {
  const add = b > round;
  const bigW = 190;
  const stripW = 36;
  box(d, 40, 50, bigW, 110, S(`${a} × ${round}`), { at: 0.2, size: 18, fill: 'primary', fillOpacity: 0.2 });
  if (add) {
    box(d, 40 + bigW, 50, stripW, 110, '', { at: 1, hot: true });
    d.text([40 + bigW + stripW / 2, 186], S(`+ ${a} × ${b - round}`), { size: 15, role: 'accent', at: 1.2 });
  } else {
    box(d, 40 + bigW - stripW, 50, stripW, 110, '', { at: 1, dash: true, role: 'accent' });
    d.text([40 + bigW - stripW / 2, 186], S(`− ${a} × ${round - b}`), { size: 15, role: 'accent', at: 1.2 });
  }
}

/** Fill-in rounds: [sentence, answer, slips, why]. From "use the product you know" (p. 87, 92). */
const KNOWN_FILL: ReadonlyArray<readonly [Bi, number, readonly number[], Bi]> = [
  [bi('17 × 23 = 391, so 17 × 24 = ___', '17 × 23 = 391, तो 17 × 24 = ___'), 17 * 24, [391 + 23, 391 + 1], bi('One more 17: 391 + 17 = 408.', 'एक 17 और: 391 + 17 = 408।')],
  [bi('17 × 23 = 391, so 18 × 23 = ___', '17 × 23 = 391, तो 18 × 23 = ___'), 18 * 23, [391 + 17, 391 + 1], bi('One more 23: 391 + 23 = 414.', 'एक 23 और: 391 + 23 = 414।')],
  [bi('8 × 9 = 72, so 18 × 9 = ___', '8 × 9 = 72, तो 18 × 9 = ___'), 18 * 9, [72 + 10, 172], bi('Ten more 9s: 72 + 90 = 162.', 'दस 9 और: 72 + 90 = 162।')],
  [bi('67 × 67 = 4,489, so 67 × 68 = ___', '67 × 67 = 4,489, तो 67 × 68 = ___'), 67 * 68, [4489 + 68, 4489 + 1], bi('One more 67: 4,489 + 67 = 4,556.', 'एक 67 और: 4,489 + 67 = 4,556।')],
  [bi('99 × 100 = 9,900, so 99 × 99 = ___', '99 × 100 = 9,900, तो 99 × 99 = ___'), 99 * 99, [9900 - 100, 9900 - 1], bi('One 99 fewer: 9,900 − 99 = 9,801.', 'एक 99 कम: 9,900 − 99 = 9,801।')],
];

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 6,
  topicId: 'class5.maths.6',
  games: [
    {
      id: 'c5-maths-ch6-tens',
      kind: 'fill_blank',
      title: bi('Tens, hundreds, thousands', 'दहाई, सैकड़े, हजार'),
      intro: bi('Multiply the digits, then put the zeros back.', 'अंकों का गुणा करो, फिर शून्य वापस लिखो।'),
      rounds: TENS.map(([a, b], i) =>
        numFill(
          S(`${g(a)} × ${g(b)} = ___`),
          a * b,
          [(a * b) / 10, a * b * 10],
          bi(`Count the zeros in ${g(a)} and ${g(b)}, and write them after the digits’ product: ${g(a * b)}.`, `${g(a)} और ${g(b)} के शून्य गिनो, और अंकों के गुणनफल के बाद लिखो: ${g(a * b)}।`),
          i % 3,
        ),
      ),
    },
    {
      id: 'c5-maths-ch6-halve-double',
      kind: 'quiz',
      title: bi('Halve and double', 'आधा और दोगुना'),
      intro: bi('Halve one number and double the other to make it easy.', 'आसान बनाने के लिए एक संख्या आधी और दूसरी दोगुनी करो।'),
      rounds: EASY.map(([a, b, c, e], i) =>
        numQuiz(S(`${a} × ${b} = ?`), a * b, [a * b + 10, a * b - 100, c + e], bi(`${a} × ${b} = ${c} × ${e} = ${g(a * b)}.`, `${a} × ${b} = ${c} × ${e} = ${g(a * b)}।`), i % 3),
      ),
    },
    {
      id: 'c5-maths-ch6-nearest',
      kind: 'quiz',
      title: bi('Nearest multiple', 'निकटतम गुणज'),
      intro: bi('Use a round number, then add or take away the extra.', 'पूर्ण संख्या लो, फिर अतिरिक्त जोड़ो या घटाओ।'),
      rounds: NEAR.map(([a, b, round], i) => {
        const wrongWay = b > round ? a * round - (b - round) * a : a * round + (round - b) * a;
        return numQuiz(S(`${a} × ${b} = ?`), a * b, [wrongWay, a * round], nearWay(a, b, round), i % 3, picture(d => nearPicture(d, a, b, round)));
      }),
    },
    {
      id: 'c5-maths-ch6-match',
      kind: 'match',
      title: bi('Same product', 'वही गुणनफल'),
      intro: bi('Match the cards with the same answer. Try not to work it all out.', 'एक ही उत्तर वाले कार्ड मिलाओ। पूरा हल किए बिना सोचो।'),
      rounds: [
        pairs(bi('Same answer?', 'वही उत्तर?'), [
          [times(12, 17), times(6, 34)],
          [times(18, 4), times(9, 8)],
          [times(26, 11), S('26 × 10 + 26')],
          [times(55, 9), S('55 × 10 − 55')],
        ], bi('Halving one number and doubling the other keeps the product.', 'एक संख्या आधी और दूसरी दोगुनी करने पर गुणनफल वही।')),
        pairs(bi('Same answer?', 'वही उत्तर?'), [
          [times(101, 42), S('100 × 42 + 42')],
          [times(247, 8), S('250 × 8 − 24')],
          [times(1001, 5), S('1,000 × 5 + 5')],
          [times(1999, 2), S('2,000 × 2 − 2')],
        ], bi('Use the nearest round number, then fix the extra.', 'निकटतम पूर्ण संख्या लो, फिर अतिरिक्त ठीक करो।')),
        pairs(bi('Halve and double.', 'आधा और दोगुना।'), [
          [times(3, 18), times(6, 9)],
          [times(22, 5), times(11, 10)],
          [times(38, 5), times(19, 10)],
          [times(35, 14), times(70, 7)],
        ]),
        pairs(bi('Estimate, then match.', 'अनुमान लगाओ, फिर मिलाओ।'), [
          [times(25, 31), num(750)],
          [times(132, 19), num(2600)],
          [times(101, 11), num(1000)],
          [times(248, 49), num(12500)],
          [times(12, 25), num(300)],
        ], bi('Round each number first: 25 × 30, 130 × 20, 100 × 10, 250 × 50.', 'पहले हर संख्या को पूर्णांकित करो: 25 × 30, 130 × 20, 100 × 10, 250 × 50।')),
        pairs(bi('16 × 44 = 704. Now find these.', '16 × 44 = 704। अब ये ज्ञात करो।'), [
          [times(8, 88), num(8 * 88)],
          [times(8, 22), num(8 * 22)],
          [times(16, 22), num(16 * 22)],
          [times(32, 44), num(32 * 44)],
        ], bi('Halve a number and the product halves; double it and the product doubles.', 'एक संख्या आधी तो गुणनफल आधा; दोगुनी तो गुणनफल दोगुना।')),
      ],
    },
    {
      id: 'c5-maths-ch6-known',
      kind: 'fill_blank',
      title: bi('Use what you know', 'जो जानते हो उसका उपयोग'),
      intro: bi('Start from the product you are given.', 'दिए गए गुणनफल से शुरू करो।'),
      rounds: KNOWN_FILL.map(([sentence, ans, slips, why], i) => numFill(sentence, ans, slips, why, i % 3)),
    },
    {
      id: 'c5-maths-ch6-true-false',
      kind: 'true_false',
      title: bi('Check, check!', 'जाँचो, जाँचो!'),
      intro: bi('Is each answer right? Check it another way.', 'क्या हर उत्तर सही है? दूसरे तरीके से जाँचो।'),
      rounds: [
        tf(S('9 × 0 = 0'), 9 * 0 === 0, bi('9 groups of nothing is nothing.', 'कुछ नहीं के 9 समूह, कुछ नहीं।')),
        tf(S('0 × 9 = 9'), 0 * 9 === 9, bi('No groups at all: 0 × 9 = 0.', 'एक भी समूह नहीं: 0 × 9 = 0।')),
        tf(bi('Asma says 46 × 59 = 2,714.', 'अस्मा कहती है 46 × 59 = 2,714।'), 46 * 59 === 2714, bi('46 × 60 = 2,760, take away 46: 2,714. Right.', '46 × 60 = 2,760, 46 घटाओ: 2,714। सही।')),
        tf(bi('Lado says 38 × 150 = 5,700.', 'लाडो कहती है 38 × 150 = 5,700।'), 38 * 150 === 5700, bi('38 × 100 = 3,800 and 38 × 50 = 1,900: 5,700. Right.', '38 × 100 = 3,800 और 38 × 50 = 1,900: 5,700। सही।')),
        tf(bi('Kira says 193 × 272 = 40,337.', 'कीरा कहती है 193 × 272 = 40,337।'), 193 * 272 === 40337, bi(`Wrong: 193 × 272 = ${g(193 * 272)}. 193 × 200 alone is 38,600.`, `गलत: 193 × 272 = ${g(193 * 272)}। केवल 193 × 200 ही 38,600 है।`)),
        tf(bi('17 × 23 = 391, so 17 × 24 = 391 + 23.', '17 × 23 = 391, तो 17 × 24 = 391 + 23।'), false, bi('17 × 24 has one more 17, not 23: 408.', '17 × 24 में एक 17 अधिक है, 23 नहीं: 408।')),
        tf(bi('3 × 18 = 6 × 9', '3 × 18 = 6 × 9'), 3 * 18 === 6 * 9, bi('Double 3 and halve 18: both are 54.', '3 दोगुना और 18 आधा: दोनों 54।')),
        tf(bi('The product of two odd numbers is even.', 'दो विषम संख्याओं का गुणनफल सम होता है।'), false, bi('7 × 9 = 63 is odd. Odd times odd is always odd.', '7 × 9 = 63 विषम है। विषम × विषम हमेशा विषम।')),
      ],
    },
    {
      id: 'c5-maths-ch6-sort',
      kind: 'sort',
      title: bi('Sort the products', 'गुणनफल छाँटो'),
      intro: bi('Put each card in the right bin. Estimate where you can.', 'हर कार्ड सही डिब्बे में रखो। जहाँ हो सके अनुमान लगाओ।'),
      rounds: [
        sorted(bi('More or less than 1,000?', '1,000 से अधिक या कम?'), [bi('less than 1,000', '1,000 से कम'), bi('more than 1,000', '1,000 से अधिक')], [[times(25, 31), times(12, 25), times(48, 19)], [times(101, 11), times(132, 19), times(51, 21)]], bi('Round and multiply: 25 × 30 = 750 is less; 100 × 11 = 1,100 is more.', 'पूर्णांकित करके गुणा: 25 × 30 = 750 कम; 100 × 11 = 1,100 अधिक।')),
        sorted(bi('Near a round number: add or take away?', 'पूर्ण संख्या के पास: जोड़ें या घटाएँ?'), [bi('add', 'जोड़ें'), bi('take away', 'घटाएँ')], [[times(14, 21), times(7, 52), times(75, 31)], [times(4, 19), times(12, 28), times(15, 99)]], bi('If the number is above the round one, add; if below, take away.', 'संख्या पूर्ण संख्या से बड़ी हो तो जोड़ो, छोटी हो तो घटाओ।')),
        sorted(bi('Is it the same as 18 × 5?', 'क्या यह 18 × 5 के बराबर है?'), [bi('same as 18 × 5', '18 × 5 के बराबर'), bi('not the same', 'बराबर नहीं')], [[times(9, 10), S('20 × 5 − 2 × 5'), S('10 × 5 + 8 × 5')], [times(18, 10), times(15, 5), S('20 × 5 − 2')]], bi('18 × 5 = 90.', '18 × 5 = 90।')),
        sorted(bi('Is the product even or odd?', 'गुणनफल सम है या विषम?'), [bi('even', 'सम'), bi('odd', 'विषम')], [[times(4, 7), times(12, 5), times(9, 6)], [times(7, 9), times(15, 3), times(11, 13)]], bi('Only odd times odd gives an odd product.', 'केवल विषम × विषम से विषम गुणनफल मिलता है।')),
        sorted(bi('Is it the same as 24 × 15?', 'क्या यह 24 × 15 के बराबर है?'), [bi('same as 24 × 15', '24 × 15 के बराबर'), bi('not the same', 'बराबर नहीं')], [[times(12, 30), times(6, 60), times(8, 45)], [times(24, 16), times(12, 15), times(48, 30)]], bi('24 × 15 = 360.', '24 × 15 = 360।')),
      ],
    },
    {
      id: 'c5-maths-ch6-order',
      kind: 'order',
      title: bi('Smallest product first', 'सबसे छोटा गुणनफल पहले'),
      intro: bi('Arrange the cards from the smallest product to the biggest.', 'कार्डों को सबसे छोटे से सबसे बड़े गुणनफल के क्रम में रखो।'),
      rounds: [
        ordered(bi('Estimate, then order.', 'अनुमान लगाओ, फिर क्रम में रखो।'), [times(12, 25), times(25, 31), times(101, 11), times(132, 19), times(248, 49)], bi('300, 775, 1,111, 2,508 and 12,152.', '300, 775, 1,111, 2,508 और 12,152।')),
        ordered(bi('Coins after 7 days: fewest first.', '7 दिनों बाद सिक्के: सबसे कम पहले।'), REWARD.map((r, i) => bi(`${r.start} coin${r.start > 1 ? 's' : ''}, × ${r.times} daily (minister ${i + 1})`, `${r.start} सिक्के, रोज़ × ${r.times} (मंत्री ${i + 1})`)), bi(`${REWARD.map(r => g(coinsOn(r, DAYS))).join(', ')} coins.`, `${REWARD.map(r => g(coinsOn(r, DAYS))).join(', ')} सिक्के।`)),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [times(30, 20), times(400, 10), times(700, 8), times(100, 90)], bi('600, 4,000, 5,600, 9,000.', '600, 4,000, 5,600, 9,000।')),
        ordered(bi('Dairy sums: smallest first.', 'दुग्धशाला के गुणनफल: सबसे छोटा पहले।'), [times(35, 12), times(268, 4), times(453, 13), times(574, 125)], bi('420, 1,072, 5,889, 71,750.', '420, 1,072, 5,889, 71,750।')),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [times(15, 15), times(25, 25), times(35, 35), times(45, 45)], bi('225, 625, 1,225, 2,025.', '225, 625, 1,225, 2,025।')),
      ],
    },
    {
      id: 'c5-maths-ch6-stories',
      kind: 'quiz',
      title: bi('Dairy farm stories', 'दुग्धशाला की कहानियाँ'),
      intro: bi('Read the story, choose a way to multiply, and find the answer.', 'कहानी पढ़ो, गुणा का तरीका चुनो, और उत्तर ज्ञात करो।'),
      rounds: [
        numQuiz(bi('An auditorium has 35 rows of 42 seats. How many seats?', 'सभागार में 42-42 सीटों की 35 पंक्तियाँ। कितनी सीटें?'), 35 * 42, [35 + 42, 35 * 40], bi('35 × 40 = 1,400 and 35 × 2 = 70: 1,470.', '35 × 40 = 1,400 और 35 × 2 = 70: 1,470।'), 0),
        numQuiz(bi('Priya jogs 4 km every day. How many km in 31 days?', 'प्रिया रोज़ 4 कि.मी. दौड़ती है। 31 दिनों में कितने कि.मी.?'), 4 * 31, [4 * 30, 35], bi('4 × 30 = 120, and 4 more: 124 km.', '4 × 30 = 120, और 4 और: 124 कि.मी.।'), 1),
        numQuiz(bi('Gollappa has 29 cows. Each gives 5 litres of milk a day. How many litres?', 'गोल्लप्पा के पास 29 गायें हैं। हर गाय रोज़ 5 लीटर दूध देती है। कुल कितने लीटर?'), 29 * 5, [150, 34], bi('30 × 5 = 150, take away one 5: 145 litres.', '30 × 5 = 150, एक 5 घटाओ: 145 लीटर।'), 2),
        numQuiz(bi('A farm has 297 cows. Each eats 18 kg of fodder a day. How many kg?', 'एक फार्म में 297 गायें। हर गाय रोज़ 18 कि.ग्रा. चारा खाती है। कुल कितने कि.ग्रा.?'), 297 * 18, [300 * 18, 297 * 18 - 100], bi('300 × 18 = 5,400, take away 3 × 18 = 54: 5,346 kg.', '300 × 18 = 5,400, 3 × 18 = 54 घटाओ: 5,346 कि.ग्रा.।'), 0),
        numQuiz(bi('Anjali buys 15 bulbs at ₹25 and 12 tube lights at ₹34. How many rupees?', 'अंजलि ₹25 वाले 15 बल्ब और ₹34 वाली 12 ट्यूबलाइट खरीदती है। कितने रुपये?'), 15 * 25 + 12 * 34, [15 * 25, 27 * 34], bi('15 × 25 = 375 and 12 × 34 = 408: ₹783.', '15 × 25 = 375 और 12 × 34 = 408: ₹783।'), 1),
        numQuiz(bi('Mala buys 18 books at 3 for ₹150 and has ₹20 left. How many rupees did she have?', 'माला 3 के ₹150 के भाव से 18 पुस्तकें लेती है, ₹20 बचते हैं। उसके पास कितने रुपये थे?'), (18 / 3) * 150 + 20, [(18 / 3) * 150, (18 / 3) * 150 - 20], bi('18 books = 6 sets of 3: 6 × 150 = 900, plus ₹20 left: ₹920.', '18 पुस्तकें = 3-3 के 6 सेट: 6 × 150 = 900, और ₹20 बचे: ₹920।'), 2),
        numQuiz(bi('A library has 86 shelves of 162 books. How many books?', 'पुस्तकालय में 162-162 पुस्तकों की 86 अलमारियाँ। कितनी पुस्तकें?'), 86 * 162, [86 * 160, 86 + 162], bi('80 × 162 = 12,960 and 6 × 162 = 972: 13,932.', '80 × 162 = 12,960 और 6 × 162 = 972: 13,932।'), 0),
      ],
    },
  ],
};
