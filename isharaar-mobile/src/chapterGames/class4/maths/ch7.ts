/**
 * Chapter games for Class 4 Maths, chapter 7: The Cleanest Village (स्वच्छतम गाँव). Book: Maths Mela, demm107.pdf /
 * dhmm107.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch7-`. Test: __tests__/chapterGames/class4/maths/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { num, numQuiz, ordered, pairs, sorted, textFill, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import { box } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { BOOKS, EACH_PAYS, KIDS, PRICES, QUICK, balanceOf, costOf, rs, type Basket } from '@/lineart/lessons/class4/maths/ch7';
import type { Bi } from '@/lineart/scene';

/** Baskets for the cost quiz (my own mixes of the book's prices). */
export const COST_ROUNDS: Basket[] = [
  [
    ['potato', 1],
    ['banana', 1],
  ],
  [['papaya', 2]],
  [
    ['custardApple', 1],
    ['beans', 1],
  ],
  [['banana', 3]],
  [
    ['onion', 1],
    ['radish', 1],
  ],
  [['yam', 2]],
];

/** Bills for the balance quiz: cost and amount paid. The first three are the book's. */
export const BALANCE_ROUNDS = [
  { cost: 185, paid: 200 },
  { cost: 435, paid: 500 },
  { cost: 149, paid: 500 },
  { cost: 46, paid: 50 },
  { cost: 268, paid: 300 },
  { cost: 72, paid: 100 },
] as const;

/** Does a + b need a regrouping in any column? */
export const addRegroups = (a: number, b: number): boolean => {
  for (let p = 1; p <= 1000; p *= 10) if ((Math.floor(a / p) % 10) + (Math.floor(b / p) % 10) >= 10) return true;
  return false;
};
/** Does a − b need a regrouping in any column? */
export const subRegroups = (a: number, b: number): boolean => {
  for (let p = 1; p <= 1000; p *= 10) if (Math.floor(a / p) % 10 < Math.floor(b / p) % 10) return true;
  return false;
};

const sumCard = (a: number, b: number, op: '+' | '−'): Bi => num(`${a} ${op} ${b}`);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 7,
  topicId: 'class4.maths.7',
  games: [
    {
      id: 'c4-maths-ch7-cost',
      kind: 'quiz',
      title: bi('Shop at Sapan Dada’s cart', 'सपन दादा की गाड़ी से खरीदो'),
      intro: bi('Prices are for 1 kg. Add up the basket.', 'मूल्य 1 किलो के हैं। टोकरी का कुल मूल्य जोड़ो।'),
      rounds: COST_ROUNDS.map((b, i) => {
        const total = costOf(b);
        const sum = b.map(([k, kg]) => `${kg} × ${PRICES[k].rs}`).join(' + ') + ` = ${total}`;
        return numQuiz(
          bi('How many rupees for this basket?', 'इस टोकरी के कितने रुपये?'),
          total,
          [total + 10, total - 10, total + 1],
          bi(sum, sum),
          i,
          picture(d => {
            b.forEach(([k, kg], j) => {
              const y = 40 + j * 80;
              box(d, 30, y, 160, 56, PRICES[k].name, { at: 0.1 + j * 0.3, size: 18 });
              d.text([250, y + 24], bi(`${kg} kg`, `${kg} किलो`), { size: 18, at: 0.2 + j * 0.3 });
              d.text([250, y + 48], bi(`${rs(PRICES[k].rs)} for 1 kg`, `1 किलो ${rs(PRICES[k].rs)}`), { size: 13, role: 'accent', at: 0.3 + j * 0.3 });
            });
          }),
        );
      }),
    },
    {
      id: 'c4-maths-ch7-balance',
      kind: 'quiz',
      title: bi('Give back the balance', 'शेष राशि लौटाओ'),
      intro: bi('Count up from the cost to the money paid.', 'मूल्य से भुगतान राशि तक आगे गिनो।'),
      rounds: BALANCE_ROUNDS.map((b, i) => {
        const back = balanceOf(b);
        return numQuiz(
          bi(`Cost ${rs(b.cost)}, paid ${rs(b.paid)}. What is the balance?`, `मूल्य ${rs(b.cost)}, भुगतान ${rs(b.paid)}। शेष राशि क्या है?`),
          back,
          [back + 10, back - 10, back + 100],
          bi(`${b.cost} + ${back} = ${b.paid}.`, `${b.cost} + ${back} = ${b.paid}।`),
          i,
        );
      }),
    },
    {
      id: 'c4-maths-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Does the sum need regrouping?', 'क्या जोड़ में पुनर्समूहन चाहिए?'),
          [bi('regrouping', 'पुनर्समूहन'), bi('no regrouping', 'पुनर्समूहन नहीं')],
          [
            [sumCard(24, 28, '+'), sumCard(438, 476, '+'), sumCard(654, 95, '+')],
            [sumCard(32, 47, '+'), sumCard(435, 462, '+'), sumCard(700, 289, '+')],
          ],
        ),
        sorted(
          bi('Does the difference need regrouping?', 'क्या घटाने में पुनर्समूहन चाहिए?'),
          [bi('regrouping', 'पुनर्समूहन'), bi('no regrouping', 'पुनर्समूहन नहीं')],
          [
            [sumCard(83, 46, '−'), sumCard(763, 437, '−'), sumCard(310, 179, '−')],
            [sumCard(438, 215, '−'), sumCard(345, 123, '−'), sumCard(879, 53, '−')],
          ],
        ),
        sorted(
          bi('Costs more than ₹100 or less?', '₹100 से अधिक या कम?'),
          [bi('more than ₹100', '₹100 से अधिक'), bi('less than ₹100', '₹100 से कम')],
          [
            [bi('2 kg beans', '2 किलो सेम'), bi('2 kg papaya', '2 किलो पपीता'), bi('custard apple + sapota', 'सीताफल + चीकू')],
            [bi('1 kg banana', '1 किलो केला'), bi('1 kg radish', '1 किलो मूली'), bi('onion + potato', 'प्याज + आलू')],
          ],
          bi('Add the prices for 1 kg each time.', 'हर बार 1 किलो के मूल्य जोड़ो।'),
        ),
        sorted(
          bi('Books in the library: under 100 pages or over?', 'पुस्तकालय की पुस्तकें: 100 पृष्ठ से कम या अधिक?'),
          [bi('under 100 pages', '100 से कम पृष्ठ'), bi('over 100 pages', '100 से अधिक पृष्ठ')],
          [BOOKS.filter(b => b.pages < 100).map(b => b.name), BOOKS.filter(b => b.pages > 100).map(b => b.name)],
        ),
        sorted(
          bi('Is the answer more than 500?', 'क्या उत्तर 500 से अधिक है?'),
          [bi('more than 500', '500 से अधिक'), bi('500 or less', '500 या कम')],
          [
            [sumCard(476, 324, '+'), sumCard(534, 483, '+'), sumCard(438, 476, '+')],
            [sumCard(286, 123, '+'), sumCard(803, 350, '−'), sumCard(639, 531, '−')],
          ],
          bi('Estimate with hundreds first.', 'पहले सैकड़ों से अनुमान लगाओ।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('24 + 28 = 52.', '24 + 28 = 52।'), 24 + 28 === 52, bi('12 ones make 1 ten and 2 ones.', '12 इकाई = 1 दहाई और 2 इकाई।')),
        tf(bi('438 + 476 = 814.', '438 + 476 = 814।'), 438 + 476 === 814, bi('Do not forget the regrouped hundred: 914.', 'पुनर्समूहित सैकड़ा न भूलो: 914।')),
        tf(
          bi('2 kg onion and 2 kg potato cost twice as much as 1 kg of each.', '2-2 किलो प्याज-आलू, 1-1 किलो से दुगुना महँगा है।'),
          costOf([
            ['onion', 2],
            ['potato', 2],
          ]) ===
            2 *
              costOf([
                ['onion', 1],
                ['potato', 1],
              ]),
          bi('69 + 69 = 138.', '69 + 69 = 138।'),
        ),
        tf(bi('Cost ₹113, paid ₹150: the balance is ₹47.', 'मूल्य ₹113, भुगतान ₹150: शेष ₹47।'), balanceOf({ cost: 113, paid: 150 }) === 47, bi('113 + 37 = 150, so it is ₹37.', '113 + 37 = 150, इसलिए ₹37।')),
        tf(bi('Paid = cost + balance.', 'भुगतान = मूल्य + शेष।'), true, bi('Cost and balance together make the money paid.', 'मूल्य और शेष मिलकर भुगतान राशि बनाते हैं।')),
        tf(bi('83 − 46 = 37.', '83 − 46 = 37।'), 83 - 46 === 37, bi('Regroup a ten: 13 − 6 = 7 and 7 − 4 = 3.', 'एक दहाई बदलो: 13 − 6 = 7 और 7 − 4 = 3।')),
        tf(bi('Neela pays ₹500 for 2 oranges at ₹21 and gets ₹478 back.', 'नीला ₹21 वाले 2 संतरों के लिए ₹500 देती है और ₹478 वापस पाती है।'), 500 - EACH_PAYS === 478, bi('500 − 42 = 458.', '500 − 42 = 458।')),
        tf(bi('410 − 12 is the same as 410 − 10 − 2.', '410 − 12 और 410 − 10 − 2 बराबर हैं।'), 410 - 12 === 410 - 10 - 2, bi('Both give 398.', 'दोनों से 398।')),
      ],
    },
    {
      id: 'c4-maths-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the number that fits.', 'सही संख्या चुनो।'),
      rounds: [
        textFill(bi('10 ones = ___ ten.', '10 इकाई = ___ दहाई।'), num(1), [num(10), num(100)], bi('Ten ones regroup into one ten.', 'दस इकाई से एक दहाई।'), 0),
        textFill(bi('185 + 125 = ___.', '185 + 125 = ___।'), num(185 + 125), [num(300), num(210)], bi('Both ones and tens regroup.', 'इकाई और दहाई दोनों का पुनर्समूहन।'), 1),
        textFill(bi('438 − 215 = ___.', '438 − 215 = ___।'), num(438 - 215), [num(213), num(233)], bi('8 − 5, 3 − 1, 4 − 2.', '8 − 5, 3 − 1, 4 − 2।'), 2),
        textFill(bi('Cost ₹580 and balance ₹120, so paid = ₹___.', 'मूल्य ₹580 और शेष ₹120, तो भुगतान = ₹___।'), num(700), [num(460), num(600)], bi('580 + 120 = 700.', '580 + 120 = 700।'), 0),
        textFill(bi('2 oranges at ₹21 each cost ₹___.', '₹21 वाले 2 संतरों का मूल्य ₹___।'), num(EACH_PAYS), [num(23), num(41)], bi('21 + 21 = 42.', '21 + 21 = 42।'), 2),
        textFill(bi('811 + 99 = ___.', '811 + 99 = ___।'), num(QUICK[1].answer), [num(900), num(911)], bi('Add 100, then take away 1.', '100 जोड़ो, फिर 1 घटाओ।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch7-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Each child pays ₹42. Match the note with the balance.', 'हर बच्चा ₹42 देता है। नोट को शेष राशि से मिलाओ।'),
          KIDS.map(k => [bi(`${k.who.en}: ${rs(k.note)}`, `${k.who.hi}: ${rs(k.note)}`), num(rs(k.note - EACH_PAYS))] as const),
        ),
        pairs(
          bi('Match each sum with its answer.', 'हर प्रश्न को उसके उत्तर से मिलाओ।'),
          [QUICK[4], QUICK[3], QUICK[0], QUICK[5]].map(r => [num(r.q), num(r.answer)] as const),
        ),
        pairs(
          bi('Match each item with its price for 1 kg.', 'हर चीज को उसके 1 किलो के मूल्य से मिलाओ।'),
          (['sapota', 'papaya', 'banana', 'radish'] as const).map(k => [PRICES[k].name, num(rs(PRICES[k].rs))] as const),
        ),
        pairs(
          bi('Match each book with its pages.', 'हर पुस्तक को उसके पृष्ठों से मिलाओ।'),
          [BOOKS[0], BOOKS[1], BOOKS[5], BOOKS[2]].map(b => [b.name, num(b.pages)] as const),
        ),
        pairs(bi('Match the ones that are equal.', 'बराबर वालों को मिलाओ।'), [
          [bi('1 ten', '1 दहाई'), bi('10 ones', '10 इकाई')],
          [bi('1 hundred', '1 सैकड़ा'), bi('10 tens', '10 दहाई')],
          [bi('1 thousand', '1 हजार'), bi('10 hundreds', '10 सैकड़े')],
          [bi('14 ones', '14 इकाई'), bi('1 ten 4 ones', '1 दहाई 4 इकाई')],
        ]),
      ],
    },
    {
      id: 'c4-maths-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(
          bi('Cheapest for 1 kg first.', '1 किलो का सबसे सस्ता पहले।'),
          (['radish', 'onion', 'potato', 'banana', 'beans'] as const).map(k => bi(`${PRICES[k].name.en} ${rs(PRICES[k].rs)}`, `${PRICES[k].name.hi} ${rs(PRICES[k].rs)}`)),
        ),
        ordered(bi('Add 438 + 476 in steps.', '438 + 476 को चरणों में जोड़ो।'), [
          bi('Ones: 8 + 6 = 14', 'इकाई: 8 + 6 = 14'),
          bi('Write 4, regroup 1 ten', '4 लिखो, 1 दहाई आगे'),
          bi('Tens: 3 + 7 + 1 = 11', 'दहाई: 3 + 7 + 1 = 11'),
          bi('Write 1, regroup 1 hundred', '1 लिखो, 1 सैकड़ा आगे'),
          bi('Hundreds: 4 + 4 + 1 = 9', 'सैकड़े: 4 + 4 + 1 = 9'),
        ]),
        ordered(
          bi('Fewest pages first.', 'सबसे कम पृष्ठ पहले।'),
          [...BOOKS]
            .sort((a, b) => a.pages - b.pages)
            .slice(0, 5)
            .map(b => b.name),
        ),
        ordered(bi('The school trip day, in order.', 'स्कूल भ्रमण का दिन, क्रम से।'), [
          bi('Bus leaves school at 7 am', 'सुबह 7 बजे बस स्कूल से चली'),
          bi('Ride to the village', 'गाँव तक की यात्रा'),
          bi('Snack stop: pusaw and fruit', 'नाश्ते का पड़ाव: पुसाव और फल'),
          bi('Visit the living root bridge', 'जड़ों के जीवित पुल की सैर'),
          bi('Back at school at 4 pm', 'शाम 4 बजे स्कूल वापस'),
        ]),
        ordered(bi('Smallest answer first.', 'सबसे छोटा उत्तर पहले।'), [num('83 − 46'), num('24 + 28'), num('639 − 531'), num('438 − 215'), num('185 + 125')], bi('37, 52, 108, 223, 310.', '37, 52, 108, 223, 310।')),
      ],
    },
  ],
};
