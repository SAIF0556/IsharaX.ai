/**
 * Chapter games for Class 4 Maths, chapter 6: Measuring Length (लंबाई मापन). Book: Maths Mela, demm106.pdf /
 * dhmm106.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch6-`. Test: __tests__/chapterGames/class4/maths/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { num, numQuiz, ordered, pairs, sorted, textFill, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import {
  BAT,
  BOARD_M,
  BUS,
  CROCODILE,
  OSTRICH,
  STICKER_CM,
  WELLS,
  WHALE,
  dotGrid,
  gridShape,
  lengthOn,
  mCmText,
  perimeterOf,
  rectShape,
  scale,
  stickersFor,
  toCm,
  type GridShape,
} from '@/lineart/lessons/class4/maths/ch6';
import type { Bi } from '@/lineart/scene';

/** Read-the-scale rounds: where the pencil starts and ends on a scale numbered 0 to 15. */
export const SCALE_ROUNDS = [
  [0, 7],
  [0, 12],
  [2, 9],
  [5, 11],
  [8, 14],
  [3, 10],
] as const;

/** Perimeter rounds on a 1 cm dot grid (my own shapes). */
export const PERIMETER_ROUNDS: GridShape[] = [
  rectShape(3, 1),
  rectShape(3, 2),
  [
    [0, 0],
    [1, 0],
    [1, 2],
    [3, 2],
    [3, 3],
    [0, 3],
  ],
  rectShape(4, 3),
  [
    [0, 1],
    [1, 1],
    [1, 0],
    [3, 0],
    [3, 3],
    [0, 3],
  ],
];

const m = (x: number): Bi => bi(`${x} m`, `${x} मी.`);
const cm = (x: number): Bi => bi(`${x} cm`, `${x} से.मी.`);

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 6,
  topicId: 'class4.maths.6',
  games: [
    {
      id: 'c4-maths-ch6-read-scale',
      kind: 'quiz',
      title: bi('Read the scale', 'मापक पढ़ो'),
      intro: bi('How long is the pencil? Look where it starts and ends.', 'पेंसिल कितनी लंबी है? देखो वह कहाँ से शुरू होकर कहाँ खत्म होती है।'),
      rounds: SCALE_ROUNDS.map(([a, b], i) =>
        numQuiz(
          bi('How many centimetres long is the pencil?', 'पेंसिल कितने से.मी. लंबी है?'),
          lengthOn(a, b),
          [b, lengthOn(a, b) + 1, a + b],
          bi(`It ends at ${b} and starts at ${a}: ${b} − ${a} = ${lengthOn(a, b)} cm.`, `यह ${b} पर खत्म और ${a} से शुरू होती है: ${b} − ${a} = ${lengthOn(a, b)} से.मी.।`),
          i,
          picture(d => {
            const xs = scale(d, 15, 120, 19, 0, 15, 0.1);
            d.rect([xs(a), 90], [xs(b) - 10, 110], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 0.6 });
            d.poly(
              [
                [xs(b) - 10, 90],
                [xs(b), 100],
                [xs(b) - 10, 110],
              ],
              { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.6 },
            );
            d.line([xs(a), 86], [xs(a), 120], { role: 'accent', stroke: 1.5, dash: true, at: 0.9 });
            d.line([xs(b), 86], [xs(b), 120], { role: 'accent', stroke: 1.5, dash: true, at: 0.9 });
          }),
        ),
      ),
    },
    {
      id: 'c4-maths-ch6-perimeter',
      kind: 'quiz',
      title: bi('Walk round the shape', 'आकृति के चारों ओर चलो'),
      intro: bi('The dots are 1 cm apart. Count all the way round.', 'बिंदु 1 से.मी. दूर हैं। चारों ओर पूरा गिनो।'),
      rounds: PERIMETER_ROUNDS.map((sh, i) => {
        const p = perimeterOf(sh);
        return numQuiz(
          bi('What is the perimeter of the shape?', 'आकृति का परिमाप क्या है?'),
          p,
          [p - 2, p + 2],
          bi(`Count every 1 cm side going round: ${p} cm.`, `घूमते हुए हर 1 से.मी. भुजा गिनो: ${p} से.मी.।`),
          i,
          picture(d => {
            dotGrid(d, 70, 30, 6, 5, 36, 0.1);
            gridShape(d, sh, 70 + 36, 30 + 36, 36, 0.4);
          }),
        );
      }),
    },
    {
      id: 'c4-maths-ch6-sort',
      kind: 'sort',
      title: bi('Sort the lengths', 'लंबाइयाँ छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('More than 1 m or less than 1 m?', '1 मी. से अधिक या 1 मी. से कम?'),
          [bi('more than 1 m', '1 मी. से अधिक'), bi('less than 1 m', '1 मी. से कम')],
          [
            [bi('a classroom door, top to bottom', 'कक्षा का दरवाजा, ऊपर से नीचे'), bi('a bus', 'एक बस'), bi('the blackboard, side to side', 'श्यामपट, एक सिरे से दूसरे तक')],
            [bi('a pencil', 'एक पेंसिल'), bi('an ant', 'एक चींटी'), bi('your hand', 'तुम्हारा हाथ')],
          ],
        ),
        sorted(
          bi('Measure in centimetres or in metres?', 'सेंटीमीटर में मापें या मीटर में?'),
          [bi('centimetres', 'सेंटीमीटर'), bi('metres', 'मीटर')],
          [
            [bi('a fingernail', 'एक नाखून'), bi('a rajma seed', 'राजमा का बीज'), bi('an eraser', 'एक रबड़')],
            [bi('a playground', 'खेल का मैदान'), bi('a blue whale', 'नीली व्हेल'), bi('a deep well', 'एक गहरा कुआँ')],
          ],
        ),
        sorted(
          bi('Is it the same as 1 m?', 'क्या यह 1 मी. के बराबर है?'),
          [bi('same as 1 m', '1 मी. के बराबर'), bi('not 1 m', '1 मी. नहीं')],
          [
            [cm(100), bi('1/2 m + 1/2 m', '1/2 मी. + 1/2 मी.'), bi('four 1/4 m ropes', '1/4 मी. की चार रस्सियाँ')],
            [cm(10), bi('1/2 m', '1/2 मी.'), cm(120)],
          ],
        ),
        sorted(
          bi('Perimeter 10 cm or 12 cm?', 'परिमाप 10 से.मी. या 12 से.मी.?'),
          [cm(10), cm(12)],
          [
            [bi('rectangle 4 cm by 1 cm', 'आयत 4 से.मी. × 1 से.मी.'), bi('rectangle 3 cm by 2 cm', 'आयत 3 से.मी. × 2 से.मी.')],
            [bi('rectangle 5 cm by 1 cm', 'आयत 5 से.मी. × 1 से.मी.'), bi('rectangle 4 cm by 2 cm', 'आयत 4 से.मी. × 2 से.मी.'), bi('square 3 cm by 3 cm', 'वर्ग 3 से.मी. × 3 से.मी.')],
          ],
          bi('Add all four sides.', 'चारों भुजाएँ जोड़ो।'),
        ),
        sorted(
          bi(`Longer than one bus (${BUS} m) or shorter?`, `एक बस (${BUS} मी.) से लंबा या छोटा?`),
          [bi('longer than a bus', 'बस से लंबा'), bi('shorter than a bus', 'बस से छोटा')],
          [
            [bi('a blue whale', 'नीली व्हेल'), bi('3 crocodiles in a line', 'एक कतार में 3 मगरमच्छ')],
            [bi('a crocodile', 'एक मगरमच्छ'), bi('an ostrich', 'एक शुतुरमुर्ग'), bi('a cricket bat', 'क्रिकेट बल्ला')],
          ],
          bi(`A whale is ${WHALE} m and 3 crocodiles are ${3 * CROCODILE} m.`, `व्हेल ${WHALE} मी. और 3 मगरमच्छ ${3 * CROCODILE} मी.।`),
        ),
      ],
    },
    {
      id: 'c4-maths-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('1 m is the same as 100 cm.', '1 मी. और 100 से.मी. बराबर हैं।'), toCm(1) === 100, bi('A metre scale has 100 parts of 1 cm.', 'मीटर मापक में 1 से.मी. के 100 भाग हैं।')),
        tf(bi('120 cm and 1 m 20 cm are different heights.', '120 से.मी. और 1 मी. 20 से.मी. अलग ऊँचाइयाँ हैं।'), toCm(1, 20) !== 120, bi('100 cm + 20 cm = 120 cm.', '100 से.मी. + 20 से.मी. = 120 से.मी.।')),
        tf(bi('Height, breadth and depth are all lengths.', 'ऊँचाई, चौड़ाई और गहराई सभी लंबाइयाँ हैं।'), true, bi('Each tells how far from one end to the other.', 'हर एक बताती है कि एक सिरे से दूसरे तक कितनी दूरी है।')),
        tf(bi('A blue whale is shorter than one bus.', 'नीली व्हेल एक बस से छोटी है।'), WHALE < BUS, bi('A whale is as long as 2 buses.', 'व्हेल 2 बसों जितनी लंबी है।')),
        tf(bi('1/4 m is 25 cm.', '1/4 मी. = 25 से.मी.।'), toCm(0.25) === 25, bi('100 cm in 4 equal parts is 25 cm each.', '100 से.मी. के 4 बराबर भाग: हर एक 25 से.मी.।')),
        tf(bi('On a broken scale, a card from 8 to 14 is 14 cm long.', 'टूटे मापक पर 8 से 14 तक का कार्ड 14 से.मी. लंबा है।'), lengthOn(8, 14) === 14, bi('14 − 8 = 6 cm.', '14 − 8 = 6 से.मी.।')),
        tf(bi('Two shapes can look different and have the same perimeter.', 'दो आकृतियाँ अलग दिख सकती हैं और उनका परिमाप बराबर हो सकता है।'), perimeterOf(rectShape(4, 1)) === perimeterOf(rectShape(3, 2)), bi('4 by 1 and 3 by 2 are both 10 cm round.', '4 × 1 और 3 × 2 दोनों का परिमाप 10 से.मी.।')),
        tf(bi('6 cricket bats are as long as an ostrich is tall.', '6 क्रिकेट बल्ले एक शुतुरमुर्ग की ऊँचाई जितने हैं।'), 6 * BAT === OSTRICH, bi(`6 bats are ${6 * BAT} m but an ostrich is ${OSTRICH} m.`, `6 बल्ले ${6 * BAT} मी., पर शुतुरमुर्ग ${OSTRICH} मी.।`)),
      ],
    },
    {
      id: 'c4-maths-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the length that fits.', 'सही लंबाई चुनो।'),
      rounds: [
        textFill(bi('1 m = ___.', '1 मी. = ___।'), cm(100), [cm(10), cm(1000)], bi('A metre has 100 centimetres.', 'एक मीटर में 100 सेंटीमीटर।'), 0),
        textFill(bi('1/2 m = ___.', '1/2 मी. = ___।'), cm(50), [cm(20), cm(25)], bi('Half of 100 cm.', '100 से.मी. का आधा।'), 1),
        textFill(bi('400 cm = ___.', '400 से.मी. = ___।'), m(4), [m(40), m(400)], bi('Every 100 cm is 1 m.', 'हर 100 से.मी. = 1 मी.।'), 2),
        textFill(bi('2 m 30 cm = ___.', '2 मी. 30 से.मी. = ___।'), cm(toCm(2, 30)), [cm(23), cm(203)], bi('200 cm + 30 cm.', '200 से.मी. + 30 से.मी.।'), 0),
        textFill(bi(`A ${BOARD_M} m board needs ___ stickers of ${STICKER_CM} cm.`, `${BOARD_M} मी. के बोर्ड के लिए ${STICKER_CM} से.मी. के ___ स्टिकर चाहिए।`), num(stickersFor(BOARD_M, STICKER_CM)), [num(20), num(2)], bi('200 cm ÷ 20 cm = 10.', '200 से.मी. ÷ 20 से.मी. = 10।'), 1),
        textFill(bi('The length all the way round a shape is its ___.', 'किसी आकृति के चारों ओर की पूरी लंबाई उसका ___ है।'), bi('perimeter', 'परिमाप'), [bi('depth', 'गहराई'), bi('height', 'ऊँचाई')], bi('Perimeter is the boundary’s length.', 'परिमाप सीमा की लंबाई है।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch6-match',
      kind: 'match',
      title: bi('Match the lengths', 'लंबाइयाँ मिलाओ'),
      intro: bi('Match each card with the same length.', 'हर पत्रक को बराबर लंबाई से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match the wells with the same depth.', 'बराबर गहराई वाले कुएँ मिलाओ।'),
          WELLS.map(([a, b]) => [mCmText(toCm(a, b)), cm(toCm(a, b))] as const),
        ),
        pairs(bi('Match the part of a metre with centimetres.', 'मीटर के भाग को सेंटीमीटर से मिलाओ।'), [
          [bi('1/4 m', '1/4 मी.'), cm(25)],
          [bi('1/2 m', '1/2 मी.'), cm(50)],
          [bi('3/4 m', '3/4 मी.'), cm(75)],
          [m(1), cm(100)],
        ]),
        pairs(bi('Match each one with its length.', 'हर एक को उसकी लंबाई से मिलाओ।'), [
          [bi('blue whale', 'नीली व्हेल'), m(WHALE)],
          [bi('bus', 'बस'), m(BUS)],
          [bi('crocodile', 'मगरमच्छ'), m(CROCODILE)],
          [bi('ostrich', 'शुतुरमुर्ग'), m(OSTRICH)],
        ]),
        pairs(bi('Match the word with what it tells.', 'शब्द को उसके अर्थ से मिलाओ।'), [
          [bi('height', 'ऊँचाई'), bi('how tall', 'कितना ऊँचा')],
          [bi('breadth', 'चौड़ाई'), bi('how wide', 'कितना चौड़ा')],
          [bi('depth', 'गहराई'), bi('how far down', 'कितना नीचे')],
          [bi('perimeter', 'परिमाप'), bi('how far round', 'चारों ओर कितना')],
        ]),
        pairs(bi('Match each rectangle with its perimeter.', 'हर आयत को उसके परिमाप से मिलाओ।'), [
          [bi('2 cm by 2 cm', '2 से.मी. × 2 से.मी.'), cm(perimeterOf(rectShape(2, 2)))],
          [bi('4 cm by 1 cm', '4 से.मी. × 1 से.मी.'), cm(perimeterOf(rectShape(4, 1)))],
          [bi('4 cm by 3 cm', '4 से.मी. × 3 से.मी.'), cm(perimeterOf(rectShape(4, 3)))],
        ]),
      ],
    },
    {
      id: 'c4-maths-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [
          bi(`cricket bat, ${BAT} m`, `क्रिकेट बल्ला, ${BAT} मी.`),
          bi(`ostrich, ${OSTRICH} m`, `शुतुरमुर्ग, ${OSTRICH} मी.`),
          bi(`crocodile, ${CROCODILE} m`, `मगरमच्छ, ${CROCODILE} मी.`),
          bi(`bus, ${BUS} m`, `बस, ${BUS} मी.`),
          bi(`blue whale, ${WHALE} m`, `नीली व्हेल, ${WHALE} मी.`),
        ]),
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [cm(10), cm(25), bi('1/2 m', '1/2 मी.'), mCmText(120), m(2)]),
        ordered(bi('Shallowest well first.', 'सबसे कम गहरा कुआँ पहले।'), [...WELLS].sort((p, q) => toCm(p[0], p[1]) - toCm(q[0], q[1])).map(([a, b]) => mCmText(toCm(a, b)))),
        ordered(bi('Smallest perimeter first.', 'सबसे छोटा परिमाप पहले।'), [
          bi('square 2 cm by 2 cm', 'वर्ग 2 से.मी. × 2 से.मी.'),
          bi('rectangle 3 cm by 2 cm', 'आयत 3 से.मी. × 2 से.मी.'),
          bi('rectangle 4 cm by 3 cm', 'आयत 4 से.मी. × 3 से.मी.'),
          bi('square 5 cm by 5 cm', 'वर्ग 5 से.मी. × 5 से.मी.'),
        ]),
        ordered(bi('Measure a card with a broken scale.', 'टूटे मापक से कार्ड मापो।'), [
          bi('Lay the card along the scale.', 'कार्ड को मापक के साथ रखो।'),
          bi('Read the number at its start: 8.', 'शुरुआत की संख्या पढ़ो: 8।'),
          bi('Read the number at its end: 14.', 'अंत की संख्या पढ़ो: 14।'),
          bi('Take away: 14 − 8 = 6 cm.', 'घटाओ: 14 − 8 = 6 से.मी.।'),
        ]),
      ],
    },
  ],
};
