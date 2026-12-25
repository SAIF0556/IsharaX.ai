/**
 * Chapter games for Class 4 Maths, chapter 9: Equal Groups (समान समूह). Book: Maths Mela, demm109.pdf / dhmm109.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c4-maths-ch9-`.
 * Test: __tests__/chapterGames/class4/maths/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { dotArray, jumpsLine } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import {
  AUTOS,
  BOATS,
  BOXES,
  BUSES,
  CARTS,
  COWS,
  HIBISCUS,
  JUMP,
  KULHADS,
  MELA,
  NAME,
  PENCILS,
  RAFTS,
  STATEMENTS,
  TEMPOS,
  TOY_TRAIN,
  TRAY,
  TRUTH,
  chase,
  common,
  jumpsTo,
  perTray,
  truthOf,
  type Truth,
} from '@/lineart/lessons/class4/maths/ch9';

/** A number line from 0 to `max` with the hops of `k` (up to `upTo`), and a question mark over `ask`. */
function jumpScene(max: number, k: number, label: Bi, ask?: number, o: { upTo?: number; labelEvery?: number } = {}) {
  return picture((d: Draw) => {
    d.text([160, 60], label, { size: 16, at: 0.1 });
    const labelEvery = o.labelEvery ?? k * Math.ceil(max / k / 6);
    const pos = jumpsLine(d, max, k, { at: 0.2, y: 140, tick: k, labelEvery, upTo: o.upTo, every: 0.15, hopH: 16 });
    if (ask !== undefined) d.text([pos(ask)[0], 100], '?', { size: 24, role: 'accent', at: 2.6 });
  });
}

const multiplyWhy = (n: number, k: number): Bi => {
  const ps = [Math.floor(n / 100) * 100, Math.floor((n % 100) / 10) * 10, n % 10].filter(p => p > 0);
  const text = `${ps.map(p => `${p} × ${k} = ${p * k}`).join(', ')}. ${ps.map(p => p * k).join(' + ')} = ${n * k}.`;
  return bi(text, text.replace(/\.$/, '।').replace('. ', '। '));
};

const statementsIn = (t: Truth): Bi[] => STATEMENTS.filter(s => truthOf(s.test) === t).map(s => s.text);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 9,
  topicId: 'class4.maths.9',
  games: [
    {
      id: 'c4-maths-ch9-jumps-quiz',
      kind: 'quiz',
      title: bi('Jumps and equal groups', 'छलाँगें और समान समूह'),
      intro: bi('Look at the jumps and the groups. Count in equal steps.', 'छलाँगों और समूहों को देखो। बराबर कदमों में गिनो।'),
      rounds: [
        numQuiz(
          bi('The squirrel jumps 4 at a time. How many jumps does it take to reach 60?', 'गिलहरी एक बार में 4 कूदती है। 60 तक पहुँचने में वह कितनी बार कूदेगी?'),
          jumpsTo(JUMP.squirrel, 60),
          [16, 12],
          bi('15 × 4 = 60.', '15 × 4 = 60।'),
          1,
          jumpScene(60, JUMP.squirrel, NAME.squirrel),
        ),
        numQuiz(
          bi('The rabbit jumps 6 at a time. How many jumps does it take to reach 48?', 'खरगोश एक बार में 6 कूदता है। 48 तक पहुँचने में वह कितनी छलाँगें लगाएगा?'),
          jumpsTo(JUMP.rabbit, 48),
          [6, 9],
          bi('8 × 6 = 48.', '8 × 6 = 48।'),
          0,
          jumpScene(48, JUMP.rabbit, NAME.rabbit),
        ),
        numQuiz(
          bi('The kangaroo jumps 8 at a time. Where does it land after 5 jumps?', 'कंगारू एक बार में 8 कूदता है। 5 छलाँगों के बाद वह कहाँ पहुँचेगा?'),
          5 * JUMP.kangaroo,
          [13, 45],
          bi('8, 16, 24, 32, 40. 5 × 8 = 40.', '8, 16, 24, 32, 40। 5 × 8 = 40।'),
          2,
          jumpScene(48, JUMP.kangaroo, NAME.kangaroo, 5 * JUMP.kangaroo, { upTo: 5 * JUMP.kangaroo, labelEvery: 24 }),
        ),
        numQuiz(
          bi('The frog jumps 3 and the squirrel jumps 4. Which number do both land on?', 'मेंढक 3 और गिलहरी 4 कूदती है। दोनों किस संख्या पर पहुँचते हैं?'),
          common(3, 4, 24).at(-1) ?? 0,
          [18, 20],
          bi('24 = 8 × 3 and 24 = 6 × 4. 18 is not a multiple of 4. 20 is not a multiple of 3.', '24 = 8 × 3 और 24 = 6 × 4। 18, 4 का गुणज नहीं। 20, 3 का गुणज नहीं।'),
          1,
          picture((d: Draw) => {
            d.text([24, 52], NAME.frog, { size: 14, at: 0.1, anchor: 'start' });
            jumpsLine(d, 24, JUMP.frog, { at: 0.1, y: 86, labelEvery: 3, every: 0.15, hopH: 14 });
            d.text([24, 140], NAME.squirrel, { size: 14, at: 1.4, anchor: 'start' });
            jumpsLine(d, 24, JUMP.squirrel, { at: 1.4, y: 174, labelEvery: 4, every: 0.15, hopH: 14, role: 'accent' });
          }),
        ),
        numQuiz(
          bi('The cat on 6 jumps 3. The rat on 12 jumps 2 at the same time. Where does the cat catch the rat?', 'बिल्ली 6 पर से 3 कूदती है। चूहा 12 पर से उसी समय 2 कूदता है। बिल्ली चूहे को कहाँ पकड़ेगी?'),
          chase().at(-1)?.cat ?? 0,
          [18, 30],
          bi('9 and 14, 12 and 16, 15 and 18, 18 and 20, 21 and 22, then both 24.', '9 और 14, 12 और 16, 15 और 18, 18 और 20, 21 और 22, फिर दोनों 24।'),
          2,
        ),
        numQuiz(
          bi('Radha bakes cupcakes in trays like this. How many cupcakes are on one tray?', 'राधा ऐसी थालियों में कपकेक बनाती है। एक थाली में कितने कपकेक हैं?'),
          perTray,
          [9, 24],
          bi('3 rows of 6: 6 + 6 + 6 = 18.', '6-6 की 3 पंक्तियाँ: 6 + 6 + 6 = 18।'),
          0,
          picture((d: Draw) => {
            d.rect([80, 66], [240, 154], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.1 });
            dotArray(d, 160, 110, TRAY.rows, TRAY.cols, 24, { at: 0.3, every: 0.3, role: 'accent' });
          }),
        ),
        numQuiz(
          bi('Gulabo counts 80 petals. Each hibiscus has 5 petals. How many flowers are there?', 'गुलाबो 80 पंखुड़ियाँ गिनती है। हर गुड़हल में 5 पंखुड़ियाँ हैं। कितने पुष्प हैं?'),
          HIBISCUS.seen / HIBISCUS.petals,
          [15, 40],
          bi('10 flowers have 50 petals. 6 flowers have 30. 10 + 6 = 16.', '10 पुष्पों में 50 पंखुड़ियाँ, 6 में 30। 10 + 6 = 16।'),
          1,
        ),
      ],
    },
    {
      id: 'c4-maths-ch9-stories',
      kind: 'fill_blank',
      title: bi('Multiply and share', 'गुणा करो और बाँटो'),
      intro: bi('Break the big number into tens and ones. Then add the parts.', 'बड़ी संख्या को दहाई और इकाई में तोड़ो। फिर भागों को जोड़ो।'),
      rounds: [
        numFill(bi('18 boxes with 4 cupcakes in each hold ___ cupcakes.', '4-4 कपकेक वाले 18 डिब्बों में ___ कपकेक हैं।'), BOXES.boxes * BOXES.each, [22, 62], multiplyWhy(BOXES.boxes, BOXES.each), 0),
        numFill(bi('23 bullock carts need 8 bamboo rods each: ___ rods.', '23 बैलगाड़ियों में 8-8 बाँस के डंडे: ___ डंडे।'), CARTS.carts * CARTS.rods, [31, 164], multiplyWhy(CARTS.carts, CARTS.rods), 1),
        numFill(bi('125 autos carry 8 people each: ___ people in one round.', '125 ऑटो में 8-8 यात्री: एक बार में ___ यात्री।'), AUTOS.autos * AUTOS.seats, [133, 960], multiplyWhy(AUTOS.autos, AUTOS.seats), 2),
        numFill(bi('174 boxes with 6 kulhads in each hold ___ kulhads.', '6-6 कुल्हड़ वाले 174 डिब्बों में ___ कुल्हड़ हैं।'), KULHADS.boxes * KULHADS.each, [180, 644], multiplyWhy(KULHADS.boxes, KULHADS.each), 0),
        numFill(bi('234 children pay ₹5 each for the mela: ₹___ in all.', '234 बच्चे मेले के लिए ₹5-₹5 देते हैं: कुल ₹___।'), MELA.children * MELA.rupees, [239, 1070], multiplyWhy(MELA.children, MELA.rupees), 1),
        numFill(bi('58 wheels make ___ tempos of 3 wheels, with 1 wheel left.', '58 पहियों से 3 पहियों वाले ___ टेम्पो बनते हैं, 1 पहिया शेष।'), TEMPOS.quotient, [20, 18], bi('10 + 5 + 3 + 1 = 19 tempos use 57 wheels. 1 is left.', '10 + 5 + 3 + 1 = 19 टेम्पो में 57 पहिये। 1 शेष।'), 2),
        numFill(bi('88 legs belong to ___ cows.', '88 पैर ___ गायों के हैं।'), COWS.quotient, [44, 20], bi('10 cows have 40 legs. 10 + 10 + 2 = 22 cows have 88.', '10 गायों के 40 पैर। 10 + 10 + 2 = 22 गायों के 88।'), 0),
        numFill(bi('9 boats carry 108 people, ___ in each boat.', '9 नावें 108 व्यक्तियों को ले जाती हैं, हर नाव में ___।'), BOATS.quotient, [10, 99], bi('5 + 5 + 2 = 12 in each. 9 × 12 = 108.', 'हर नाव में 5 + 5 + 2 = 12। 9 × 12 = 108।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch9-match',
      kind: 'match',
      title: bi('Match the partners', 'जोड़े मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़े से मिलाओ।'),
      rounds: [
        pairs(bi('Match each number to its double.', 'हर संख्या को उसके दुगुने से मिलाओ।'), [32, 14, 26, 39].map(n => [bi(String(n), String(n)), bi(String(2 * n), String(2 * n))] as const), bi('Double means add the number to itself: 32 + 32 = 64.', 'दुगुना यानी संख्या में वही संख्या जोड़ो: 32 + 32 = 64।')),
        pairs(bi('Match each number to its half.', 'हर संख्या को उसके आधे से मिलाओ।'), [46, 222, 410, 500].map(n => [bi(String(n), String(n)), bi(String(n / 2), String(n / 2))] as const), bi('Half of 222 is 111, because 111 + 111 = 222.', '222 का आधा 111, क्योंकि 111 + 111 = 222।')),
        pairs(
          bi('Match each multiplication to its product.', 'हर गुणा को उसके गुणनफल से मिलाओ।'),
          [
            [6, 8],
            [60, 8],
            [40, 6],
            [40, 8],
          ].map(([a, b]) => [bi(`${a} × ${b}`, `${a} × ${b}`), bi(String((a ?? 0) * (b ?? 0)), String((a ?? 0) * (b ?? 0)))] as const),
          bi('6 × 8 = 48, so 60 × 8 is ten times as much: 480.', '6 × 8 = 48, तो 60 × 8 उसका दस गुना: 480।'),
        ),
        pairs(
          bi('Match each division to its answer.', 'हर भाग को उसके उत्तर से मिलाओ।'),
          [
            [60, 6],
            [600, 6],
            [80, 4],
            [800, 4],
          ].map(([a, b]) => [bi(`${a} ÷ ${b}`, `${a} ÷ ${b}`), bi(String((a ?? 0) / (b ?? 1)), String((a ?? 0) / (b ?? 1)))] as const),
          bi('6 ÷ 6 = 1, so 60 ÷ 6 = 10 and 600 ÷ 6 = 100.', '6 ÷ 6 = 1, तो 60 ÷ 6 = 10 और 600 ÷ 6 = 100।'),
        ),
        pairs(
          bi('In 12 × 3 = 36, match each word to its number.', '12 × 3 = 36 में हर शब्द को उसकी संख्या से मिलाओ।'),
          [
            [bi('number of groups', 'समूहों की संख्या'), bi('12', '12')],
            [bi('group size', 'समूह का आकार'), bi('3', '3')],
            [bi('product', 'गुणनफल'), bi('36', '36')],
          ],
          bi('12 lilies with 3 petals each: 36 petals.', '3-3 पंखुड़ियों वाली 12 कुमुदिनी: 36 पंखुड़ियाँ।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in order.', 'पत्रकों को क्रम से लगाओ।'),
      rounds: [
        ordered(
          bi('Smallest product first.', 'सबसे छोटा गुणनफल पहले।'),
          [
            [4, 6],
            [6, 8],
            [10, 8],
            [40, 6],
            [40, 8],
          ]
            .sort((a, b) => (a[0] ?? 0) * (a[1] ?? 0) - (b[0] ?? 0) * (b[1] ?? 0))
            .map(([a, b]) => bi(`${a} × ${b}`, `${a} × ${b}`)),
          bi('24, 48, 80, 240, 320.', '24, 48, 80, 240, 320।'),
        ),
        ordered(
          bi('Fewest jumps to reach 48 first.', '48 तक सबसे कम छलाँगें पहले।'),
          (['kangaroo', 'rabbit', 'squirrel', 'frog'] as const).map(a => bi(`${NAME[a].en}: ${jumpsTo(JUMP[a], 48)} jumps`, `${NAME[a].hi}: ${jumpsTo(JUMP[a], 48)} छलाँगें`)),
          bi('The bigger the jump, the fewer jumps it needs.', 'छलाँग जितनी बड़ी, छलाँगें उतनी कम।'),
        ),
        ordered(
          bi('Put the steps of 23 × 8 in order.', '23 × 8 के चरणों को क्रम से लगाओ।'),
          [bi('23 = 20 + 3', '23 = 20 + 3'), bi('20 × 8 = 160', '20 × 8 = 160'), bi('3 × 8 = 24', '3 × 8 = 24'), bi(`160 + 24 = ${CARTS.carts * CARTS.rods}`, `160 + 24 = ${CARTS.carts * CARTS.rods}`)],
          bi('Break 23 into 20 and 3, multiply each part, then add.', '23 को 20 और 3 में तोड़ो, हर भाग का गुणा करो, फिर जोड़ो।'),
        ),
        ordered(
          bi('58 wheels, 3 on each tempo. Put the take-away steps in order.', '58 पहिये, हर टेम्पो में 3। घटाने के चरणों को क्रम से लगाओ।'),
          TEMPOS.steps.map(s => bi(`take ${s.used} (${s.groups} tempos), ${s.left} left`, `${s.used} घटाओ (${s.groups} टेम्पो), ${s.left} शेष`)),
          bi('58, then 28, 13, 4 and 1 wheel left. 10 + 5 + 3 + 1 = 19.', '58, फिर 28, 13, 4 और 1 पहिया शेष। 10 + 5 + 3 + 1 = 19।'),
        ),
        ordered(
          bi('Smallest answer first.', 'सबसे छोटा उत्तर पहले।'),
          [
            [BUSES.children, BUSES.buses, '÷'],
            [RAFTS.people, RAFTS.each, '÷'],
            [PENCILS.students, PENCILS.each, '×'],
            [TOY_TRAIN.km, TOY_TRAIN.days, '×'],
          ]
            .map(([a, b, op]) => ({ text: `${a} ${op} ${b}`, value: op === '×' ? Number(a) * Number(b) : Number(a) / Number(b) }))
            .sort((x, y) => x.value - y.value)
            .map(x => bi(x.text, x.text)),
          bi('245 ÷ 7 = 35, 259 ÷ 7 = 37, 88 × 7 = 616, 465 × 2 = 930.', '245 ÷ 7 = 35, 259 ÷ 7 = 37, 88 × 7 = 616, 465 × 2 = 930।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch9-sort',
      kind: 'sort',
      title: bi('Sort the numbers and statements', 'संख्याएँ और कथन छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('Is the statement always, sometimes or never true?', 'यह कथन सदैव सत्य, कभी-कभी सत्य या सदैव असत्य है?'),
          [TRUTH.always, TRUTH.sometimes, TRUTH.never],
          [statementsIn('always'), statementsIn('sometimes'), statementsIn('never')],
          bi('Try a few numbers. One example that fails is enough to say “not always”.', 'कुछ संख्याओं से जाँचो। एक भी उदाहरण गलत हो, तो कथन सदैव सत्य नहीं।'),
        ),
        sorted(
          bi('Does the frog (jumps of 3) land on it?', 'क्या मेंढक (3 की छलाँग) इस पर पहुँचता है?'),
          [bi('multiple of 3', '3 का गुणज'), bi('not a multiple of 3', '3 का गुणज नहीं')],
          [
            [12, 27, 60, 66].map(n => bi(String(n), String(n))),
            [67, 50, 35, 100].map(n => bi(String(n), String(n))),
          ],
          bi('67 ÷ 3 leaves 1, so the frog jumps over 67.', '67 ÷ 3 में 1 शेष, तो मेंढक 67 को लाँघ जाता है।'),
        ),
        sorted(
          bi('Who lands on it: the frog (3), the squirrel (4), or both?', 'इस पर कौन पहुँचता है: मेंढक (3), गिलहरी (4) या दोनों?'),
          [bi('only the frog', 'केवल मेंढक'), bi('only the squirrel', 'केवल गिलहरी'), bi('both', 'दोनों')],
          [
            [9, 15, 21].map(n => bi(String(n), String(n))),
            [8, 16, 28].map(n => bi(String(n), String(n))),
            common(3, 4, 24).map(n => bi(String(n), String(n))),
          ],
          bi('12 and 24 are common multiples of 3 and 4.', '12 और 24, 3 और 4 के सार्व गुणज हैं।'),
        ),
        sorted(
          bi('Is the product even or odd?', 'गुणनफल सम है या विषम?'),
          [bi('even', 'सम'), bi('odd', 'विषम')],
          [
            [
              [4, 5],
              [6, 7],
              [8, 3],
            ].map(([a, b]) => bi(`${a} × ${b}`, `${a} × ${b}`)),
            [
              [7, 3],
              [9, 5],
              [3, 5],
            ].map(([a, b]) => bi(`${a} × ${b}`, `${a} × ${b}`)),
          ],
          bi('Rows 2, 4, 6, 8 and 10 of the chart are all even. Odd × odd is odd.', 'तालिका की पंक्तियाँ 2, 4, 6, 8, 10 सम हैं। विषम × विषम = विषम।'),
        ),
        sorted(
          bi('Raju makes 8 auto trips a day. Can we find this?', 'राजू दिन में 8 चक्कर लगाता है। क्या यह पता कर सकते हैं?'),
          [bi('yes, we can', 'हाँ, कर सकते हैं'), bi('no, not told', 'नहीं, बताया नहीं')],
          [
            [bi('trips in 7 days', '7 दिनों में चक्कर'), bi('trips in 4 weeks', '4 सप्ताह में चक्कर'), bi('trips in 2 days', '2 दिनों में चक्कर')],
            [bi('money he earns in a day', 'एक दिन की कमाई'), bi('time for one trip', 'एक चक्कर का समय')],
          ],
          bi('Only the number of trips is told: 8 × 7 = 56 and 8 × 28 = 224.', 'केवल चक्करों की संख्या दी है: 8 × 7 = 56 और 8 × 28 = 224।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: equal groups', 'सही या गलत: समान समूह'),
      rounds: [
        tf(bi('67 is a multiple of 3.', '67, 3 का गुणज है।'), 67 % 3 === 0, bi('The frog lands on 66 and 69. 67 ÷ 3 leaves 1.', 'मेंढक 66 और 69 पर पहुँचता है। 67 ÷ 3 में 1 शेष।')),
        tf(bi('24 and 48 are common multiples of 6 and 8.', '24 और 48, 6 और 8 के सार्व गुणज हैं।'), [24, 48].every(n => n % 6 === 0 && n % 8 === 0), bi('24 = 4 × 6 = 3 × 8 and 48 = 8 × 6 = 6 × 8.', '24 = 4 × 6 = 3 × 8 और 48 = 8 × 6 = 6 × 8।')),
        tf(bi('The double of a number can end in 7.', 'किसी संख्या के दुगुने के इकाई में 7 आ सकता है।'), false, bi('Doubles end in 0, 2, 4, 6 or 8. They are even.', 'दुगुनी संख्या के इकाई में 0, 2, 4, 6 या 8। वह सम होती है।')),
        tf(bi('7 × 3 and 3 × 7 give the same product.', '7 × 3 और 3 × 7 का गुणनफल एक ही है।'), 7 * 3 === 3 * 7, bi('Both are 21. Row 7 and column 7 of the chart are the same.', 'दोनों 21। तालिका की पंक्ति 7 और स्तंभ 7 एक जैसे हैं।')),
        tf(bi('12 × 8 ends in 6.', '12 × 8 के इकाई में 6 है।'), (12 * 8) % 10 === 6, bi('12 × 8 = 96. Row 8 ends in 8, 6, 4, 2, 0 again and again.', '12 × 8 = 96। पंक्ति 8 में 8, 6, 4, 2, 0 बार-बार आते हैं।')),
        tf(bi('50 shuttlecocks fill 13 boxes of 4.', '50 शटलकॉक से 4-4 के 13 डिब्बे भरते हैं।'), 13 * 4 <= 50, bi('13 × 4 = 52, more than 50. 12 boxes are full and 2 are left.', '13 × 4 = 52, 50 से अधिक। 12 डिब्बे भरते हैं, 2 शेष।')),
        tf(bi('500 cars with 4 wheels each have 2000 wheels.', '4-4 पहियों वाली 500 कारों में 2000 पहिये हैं।'), 500 * 4 === 2000, bi('5 × 4 = 20, so 500 × 4 = 2000.', '5 × 4 = 20, तो 500 × 4 = 2000।')),
      ],
    },
  ],
};
