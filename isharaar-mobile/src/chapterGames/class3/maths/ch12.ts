/**
 * Chapter games for Class 3 Maths, chapter 12: Give and Take (लेन-देन). Book: Maths Mela, cemm112.pdf / chmm112.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch12-`.
 * Test: __tests__/chapterGames/class3/maths/ch12.test.ts.
 */
import { bi } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  ADD_AGAIN,
  AFTERNOON,
  COMPARE,
  EQUAL_PAIRS,
  EQUATIONS,
  ESTIMATES,
  GRID_SUMS,
  HUNDREDS_IN_500,
  MORNING,
  SHOP,
  SNAKES,
  countUp,
  milkBottlePrice,
  nearestHundred,
  needsExchange,
  pomegranatePrice,
  run,
  show,
  total,
  type Money,
  type Terms,
} from '@/lineart/lessons/class3/maths/ch12';

const rupees = (m: Money) => m.map(v => `₹${v}`).join(' + ');
const money = (m: Money): Bi => num(rupees(m));
const sum = (m: Money) => m.reduce((a, b) => a + b, 0);
const expr = (t: Terms): Bi => num(show(t));

/** Word problems from the chapter (p. 154, 161-162), each a story and its sum. */
export const STORY_ROUNDS: ReadonlyArray<{ story: Bi; terms: Terms }> = [
  { story: bi('Kishan had 456 saplings and gave away 63. How many are left?', 'किशन के पास 456 पौधे थे, 63 बाँटे। कितने बचे?'), terms: [456, -63] },
  { story: bi('Kishan had 309 saplings and got 80 more. How many now?', 'किशन के पास 309 पौधे थे, 80 और मिले। अब कितने?'), terms: [309, 80] },
  {
    story: bi('Kishan has 270 herb saplings; his friend has 36. How many more has Kishan?', 'किशन के 270 पौधे, मित्र के 36। किशन के कितने अधिक?'),
    terms: [270, -36],
  },
  { story: bi('A school has 234 boys and 156 girls. How many children?', 'विद्यालय में 234 बालक और 156 बालिकाएँ। कुल कितने बच्चे?'), terms: [234, 156] },
  {
    story: bi('A library had 356 books and lent out 138. How many are on the shelf?', 'पुस्तकालय में 356 पुस्तकें थीं, 138 दी गईं। कितनी बचीं?'),
    terms: [356, -138],
  },
  { story: bi('305 sacks in all; 210 are rice. How many are not rice?', 'कुल 305 बोरे; 210 चावल के। कितने चावल के नहीं?'), terms: [305, -210] },
  {
    story: bi('Peter uncle earned ₹650 one day and ₹250 the next. How much in all?', 'पीटर चाचा ने एक दिन ₹650 और अगले दिन ₹250 कमाए। कुल कितने?'),
    terms: [650, 250],
  },
  { story: bi('He saved ₹250, then ₹125, then ₹350. How much did he save?', 'उन्होंने ₹250, फिर ₹125, फिर ₹350 बचाए। कुल कितनी बचत?'), terms: [250, 125, 350] },
];

/** Groups to sort into "makes ₹55" and "does not": the book's two ways, plus our own. */
export const PAY_55: ReadonlyArray<Money> = [
  [50, 5],
  [20, 20, 10, 5],
  [10, 10, 10, 10, 10, 5],
  [50, 2, 2, 1],
  [50, 2],
  [20, 20, 10],
  [50, 10],
  [20, 20, 5, 5],
];

const snake = (i: number) => SNAKES[i] ?? SNAKES[0];

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 12,
  topicId: 'class3.maths.12',
  games: [
    {
      id: 'c3-maths-ch12-stories',
      kind: 'quiz',
      title: bi('Story sums', 'कहानी वाले सवाल'),
      intro: bi('Draw a box diagram in your head, then choose the answer.', 'मन में बॉक्स आरेख बनाओ, फिर उत्तर चुनो।'),
      rounds: STORY_ROUNDS.map((r, i) => {
        const a = total(r.terms);
        return numQuiz(r.story, a, [a + 10, a - 10, a + 100, a - 100], bi(`${show(r.terms)} = ${a}.`, `${show(r.terms)} = ${a}।`), i % 3);
      }),
    },
    {
      id: 'c3-maths-ch12-equations',
      kind: 'fill_blank',
      title: bi('Solve the sums', 'सवाल हल करो'),
      intro: bi('Fill in the missing answer.', 'छूटा हुआ उत्तर भरो।'),
      rounds: EQUATIONS.map((t, i) => {
        const a = total(t);
        return numFill(num(`${show(t)} = ___`), a, [a + 10, a - 10, a + 100, a - 1], bi(`${show(t)} = ${a}.`, `${show(t)} = ${a}।`), i % 3);
      }),
    },
    {
      id: 'c3-maths-ch12-nearest',
      kind: 'quiz',
      title: bi('About how much?', 'लगभग कितना?'),
      intro: bi('Estimate each answer to the nearest hundred.', 'हर उत्तर का निकटतम सौ तक अनुमान लगाओ।'),
      rounds: ESTIMATES.map((t, i) => {
        const v = total(t);
        const near = nearestHundred(v);
        return numQuiz(
          bi(`${show(t)} is about…`, `${show(t)} लगभग…`),
          near,
          [near + 100, near - 100, near + 200].filter(n => n > 0),
          bi(`${show(t)} = ${v}, nearest to ${near}.`, `${show(t)} = ${v}, जो ${near} के सबसे पास है।`),
          i % 3,
        );
      }),
    },
    {
      id: 'c3-maths-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Try to answer without working out the sums.', 'सवाल हल किए बिना उत्तर देने की कोशिश करो।'),
      rounds: [
        ...COMPARE.map(([l, r]) => {
          const isTrue = total(l) > total(r);
          return tf(
            bi(`${show(l)} is more than ${show(r)}.`, `${show(l)}, ${show(r)} से अधिक है।`),
            isTrue,
            bi(`${show(l)} = ${total(l)} and ${show(r)} = ${total(r)}.`, `${show(l)} = ${total(l)} और ${show(r)} = ${total(r)}।`),
          );
        }),
        tf(
          bi(`A ₹500 note is worth ${HUNDREDS_IN_500} notes of ₹100.`, `₹500 का नोट ₹100 के ${HUNDREDS_IN_500} नोटों के बराबर है।`),
          HUNDREDS_IN_500 === 5,
          bi('100 + 100 + 100 + 100 + 100 = 500.', '100 + 100 + 100 + 100 + 100 = 500।'),
        ),
        tf(
          bi('A pomegranate costs more than a milk bottle.', 'अनार दूध की बोतल से महँगा है।'),
          pomegranatePrice > milkBottlePrice,
          bi(
            `A pomegranate is ₹${pomegranatePrice}; a milk bottle is ₹${milkBottlePrice}.`,
            `अनार ₹${pomegranatePrice} का; दूध की बोतल ₹${milkBottlePrice} की।`,
          ),
        ),
        tf(
          bi(`Peter uncle earned ₹${AFTERNOON - MORNING} between morning and afternoon.`, `पीटर चाचा ने सुबह से दोपहर तक ₹${AFTERNOON - MORNING} कमाए।`),
          true,
          bi(`${AFTERNOON} − ${MORNING} = ${AFTERNOON - MORNING}.`, `${AFTERNOON} − ${MORNING} = ${AFTERNOON - MORNING}।`),
        ),
      ],
    },
    {
      id: 'c3-maths-ch12-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match the equal sums.', 'बराबर सवाल मिलाओ।'),
          EQUAL_PAIRS.map(([l, r]) => [expr(l), expr(r)] as const),
        ),
        pairs(
          bi('Match the thing to a way to pay.', 'चीज़ को पैसे देने के तरीके से मिलाओ।'),
          SHOP.map(s => [bi(`${s.thing.en}, ₹${s.price}`, `${s.thing.hi}, ₹${s.price}`), money(s.ways[0])] as const),
        ),
        pairs(
          bi('Match the grid sum to its answer.', 'जाल वाले सवाल को उत्तर से मिलाओ।'),
          GRID_SUMS.filter((_, i) => i !== 3)
            .map(t => [expr(t), num(total(t))] as const)
            .slice(0, 5),
        ),
        pairs(
          bi(`Start at ${ADD_AGAIN[1]}. Match the rule to the answer.`, `${ADD_AGAIN[1]} से शुरू करो। नियम को उत्तर से मिलाओ।`),
          [100, 10, 1].map(by => [bi(`Add ${by}`, `${by} जोड़ो`), num(ADD_AGAIN[1] + by)] as const),
        ),
        pairs(bi('Match the same amounts.', 'बराबर राशि मिलाओ।'), [
          [money([50, 50]), money([100])],
          [money([100, 100, 100, 100, 100]), money([500])],
          [money([20, 20, 10]), money([50])],
          [money([5, 5]), money([10])],
        ]),
      ],
    },
    {
      id: 'c3-maths-ch12-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Does it make ₹55?', 'क्या इससे ₹55 बनते हैं?'),
          [bi('Makes ₹55', '₹55 बनते हैं'), bi('Does not', 'नहीं बनते')],
          [PAY_55.filter(m => sum(m) === 55).map(money), PAY_55.filter(m => sum(m) !== 55).map(money)],
          bi('Add up each group: only some make exactly ₹55.', 'हर समूह जोड़ो: केवल कुछ से ठीक ₹55 बनते हैं।'),
        ),
        sorted(
          bi('Is the answer nearest to 100, 200 or 300?', 'उत्तर 100, 200 या 300 में किसके सबसे पास है?'),
          [num(100), num(200), num(300)],
          [100, 200, 300].map(h => ESTIMATES.filter(t => nearestHundred(total(t)) === h).map(expr)),
          bi('Work out each one, then find the nearest hundred.', 'हर एक हल करो, फिर निकटतम सौ खोजो।'),
        ),
        sorted(
          bi('Do you need to swap a ten or a hundred?', 'क्या दहाई या सैकड़ा बदलना पड़ेगा?'),
          [bi('Swap needed', 'बदलना पड़ेगा'), bi('No swap', 'नहीं बदलना')],
          [
            (
              [
                [364, 52],
                [230, -75],
                [456, -63],
                [265, 9],
              ] as const
            )
              .filter(t => needsExchange(t))
              .map(expr),
            (
              [
                [309, 80],
                [405, 23],
                [568, -5],
                [270, 20],
              ] as const
            )
              .filter(t => !needsExchange(t))
              .map(expr),
          ],
          bi(
            'Ones or tens adding up to 10 or more, or too few to take away, need a swap.',
            'इकाई या दहाई जोड़ने पर 10 या अधिक, या घटाने को कम पड़ें, तो बदलना पड़ता है।',
          ),
        ),
        sorted(
          bi('Which snake is the number on?', 'यह संख्या किस साँप पर है?'),
          [bi(`Add 5 from ${snake(1).from}`, `${snake(1).from} से 5 जोड़ो`), bi(`Take 5 from ${snake(2).from}`, `${snake(2).from} से 5 घटाओ`)],
          [run(snake(1).from, snake(1).by, 5).slice(1).map(num), run(snake(2).from, snake(2).by, 5).slice(1).map(num)],
          bi('One snake ends in 0 and 5, the other in 2 and 7.', 'एक साँप की संख्याएँ 0 और 5 पर, दूसरे की 2 और 7 पर खत्म होती हैं।'),
        ),
        sorted(
          bi('Is the answer more or less than 500?', 'उत्तर 500 से अधिक है या कम?'),
          [bi('More than 500', '500 से अधिक'), bi('Less than 500', '500 से कम')],
          [
            STORY_ROUNDS.filter(r => total(r.terms) > 500).map(r => expr(r.terms)),
            STORY_ROUNDS.filter(r => total(r.terms) < 500)
              .slice(0, 4)
              .map(r => expr(r.terms)),
          ],
          bi('Estimate first: the hundreds tell you most of the answer.', 'पहले अनुमान लगाओ: सैकड़े से उत्तर का बड़ा भाग पता चलता है।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में रखो'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में रखो।'),
      rounds: [
        ...[3, 4, 5, 6].map(i =>
          ordered(
            bi(
              `Follow the snake: ${snake(i).by > 0 ? `add ${snake(i).by}` : `take away ${-snake(i).by}`} each time.`,
              `साँप के साथ चलो: हर बार ${snake(i).by > 0 ? `${snake(i).by} जोड़ो` : `${-snake(i).by} घटाओ`}।`,
            ),
            run(snake(i).from, snake(i).by, 4).map(num),
          ),
        ),
        ordered(
          bi(`Count up from ${MORNING} to ${AFTERNOON}.`, `${MORNING} से ${AFTERNOON} तक आगे गिनो।`),
          countUp(MORNING, AFTERNOON).map(num),
          bi('Hop to the next ten, the next hundred, then on.', 'अगले दहाई, अगले सैकड़े तक कूदो, फिर आगे।'),
        ),
        ordered(
          bi('Cheapest first.', 'सबसे सस्ता पहले।'),
          [...SHOP].sort((a, b) => a.price - b.price).map(s => bi(`${s.thing.en}, ₹${s.price}`, `${s.thing.hi}, ₹${s.price}`)),
        ),
      ],
    },
  ],
};
