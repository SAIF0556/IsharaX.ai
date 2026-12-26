/**
 * Chapter games for Class 3 Maths, chapter 5: Fun with Shapes (आकृतियों के साथ आनंद). Book: Maths Mela,
 * cemm105.pdf / chmm105.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with
 * `c3-maths-ch5-`. Test: __tests__/chapterGames/class3/maths/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { ellipse } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class3/maths/melaGames';
import { SHAPE2_NAMES, joinedSquares, smallTriangles, squaresInGrid, sticksForSquares, type Shape2 } from '@/lineart/lessons/class3/maths/ch5';
import type { Pt } from '@/lineart/scene';

export type Thing = 'biscuit' | 'chessboard' | 'sign' | 'bangle' | 'door' | 'sandwich';
export const THING_SHAPE: Record<Thing, Shape2> = { biscuit: 'rectangle', chessboard: 'square', sign: 'triangle', bangle: 'circle', door: 'rectangle', sandwich: 'triangle' };
const THING_NAME: Record<Thing, Bi> = {
  biscuit: bi('biscuit', 'बिस्कुट'),
  chessboard: bi('chessboard', 'शतरंज की बिसात'),
  sign: bi('road sign', 'सड़क का चिह्न'),
  bangle: bi('bangle', 'चूड़ी'),
  door: bi('door', 'दरवाज़ा'),
  sandwich: bi('half sandwich', 'आधा सैंडविच'),
};

function drawThing(d: Draw, t: Thing): void {
  const o = { role: 'primary' as const, stroke: 3, at: 0.2 };
  switch (t) {
    case 'biscuit':
      d.rect([90, 70], [230, 160], { ...o, role: 'accent', fill: 'glow', fillOpacity: 0.5 });
      [110, 160, 210].forEach(x => [95, 135].forEach(y => d.circle([x, y], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 })));
      break;
    case 'chessboard':
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const dark = (r + c) % 2 === 1;
          d.rect([100 + c * 30, 50 + r * 30], [130 + c * 30, 80 + r * 30], { role: 'ink', stroke: 1.5, fill: dark ? 'ink' : 'tint', fillOpacity: dark ? 0.75 : 0.3, at: 0.2 });
        }
      }
      break;
    case 'sign':
      d.poly(
        [
          [160, 40],
          [220, 140],
          [100, 140],
        ],
        { ...o, role: 'accent', stroke: 5, fill: 'glow', fillOpacity: 0.5 },
      );
      d.text([160, 128], '!', { size: 40, at: 0.4 });
      d.line([160, 140], [160, 196], { role: 'ink', stroke: 4, at: 0.2 });
      break;
    case 'bangle':
      d.poly(ellipse([160, 110], 56, 56, 48), { ...o, role: 'accent', stroke: 4 });
      d.poly(ellipse([160, 110], 46, 46, 48), { ...o, role: 'accent', stroke: 2.5 });
      break;
    case 'door':
      d.rect([120, 30], [200, 196], { ...o, role: 'ink', fill: 'tint', fillOpacity: 0.7 });
      d.circle([186, 116], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.4 });
      break;
    case 'sandwich': {
      const tri: Pt[] = [
        [90, 170],
        [230, 170],
        [90, 50],
      ];
      d.poly(tri, { ...o, role: 'accent', stroke: 3, fill: 'glow', fillOpacity: 0.5 });
      d.poly(
        [
          [100, 162],
          [210, 162],
          [100, 68],
        ],
        { role: 'primary', stroke: 2, dash: true, at: 0.4 },
      );
      break;
    }
  }
}

const QUIZ: ReadonlyArray<{ thing: Thing; wrong: [Shape2, Shape2] }> = [
  { thing: 'biscuit', wrong: ['square', 'triangle'] },
  { thing: 'chessboard', wrong: ['rectangle', 'circle'] },
  { thing: 'sign', wrong: ['square', 'circle'] },
  { thing: 'bangle', wrong: ['square', 'triangle'] },
  { thing: 'door', wrong: ['square', 'triangle'] },
  { thing: 'sandwich', wrong: ['rectangle', 'square'] },
];

const WHY: Record<Shape2, Bi> = {
  circle: bi('It is round, with no corners.', 'यह गोल है, कोई कोना नहीं।'),
  triangle: bi('It has 3 sides and 3 corners.', 'इसकी 3 भुजाएँ और 3 कोने हैं।'),
  square: bi('It has 4 equal sides.', 'इसकी 4 बराबर भुजाएँ हैं।'),
  rectangle: bi('It has 4 sides; the long sides are equal and the short sides are equal.', 'इसकी 4 भुजाएँ हैं; लंबी भुजाएँ बराबर और छोटी भुजाएँ बराबर।'),
};

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 5,
  topicId: 'class3.maths.5',
  games: [
    {
      id: 'c3-maths-ch5-name-shape',
      kind: 'quiz',
      title: bi('What shape is it?', 'यह कौन-सी आकृति है?'),
      intro: bi('Look at the thing. Find its shape.', 'चीज़ को देखो। उसकी आकृति बताओ।'),
      rounds: QUIZ.map(({ thing, wrong }, i) =>
        textQuiz(
          bi(`What shape is this ${THING_NAME[thing].en}?`, `${THING_NAME[thing].hi}: इसकी आकृति क्या है?`),
          SHAPE2_NAMES[THING_SHAPE[thing]],
          wrong.map(w => SHAPE2_NAMES[w]),
          WHY[THING_SHAPE[thing]],
          i,
          picture(d => drawThing(d, thing)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: shapes', 'सही या गलत: आकृतियाँ'),
      rounds: [
        tf(bi('All 4 corners of a rectangle are square corners.', 'आयत के चारों कोने वर्ग-कोने होते हैं।'), true, bi('Put a book corner on each corner: they all match.', 'हर कोने पर किताब का कोना रखो: सब मिल जाते हैं।')),
        tf(bi('All 4 sides of a rectangle must be equal.', 'आयत की चारों भुजाएँ बराबर होनी चाहिए।'), false, bi('Only the opposite sides must be equal.', 'केवल आमने-सामने की भुजाएँ बराबर होनी चाहिए।')),
        tf(bi('A square folded in half makes a rectangle.', 'वर्ग को आधा मोड़ने पर आयत बनता है।'), true, bi('The two halves are long and thin: rectangles.', 'दोनों आधे भाग लंबे और पतले हैं: आयत।')),
        tf(bi('A circle has 2 corners.', 'वृत्त के 2 कोने होते हैं।'), false, bi('A circle has no corners at all.', 'वृत्त का कोई कोना नहीं होता।')),
        tf(bi('A cuboid can have a face like a triangle.', 'घनाभ का फलक त्रिभुज जैसा हो सकता है।'), false, bi('Its faces are rectangles or squares.', 'इसके फलक आयत या वर्ग होते हैं।')),
        tf(bi('A square and a triangle both have straight sides.', 'वर्ग और त्रिभुज दोनों की भुजाएँ सीधी हैं।'), true, bi('Neither has a curved line.', 'किसी में भी घुमावदार रेखा नहीं है।')),
      ],
    },
    {
      id: 'c3-maths-ch5-match',
      kind: 'match',
      title: bi('Match them up', 'मिलान करो'),
      intro: bi('Match each card on the left with one on the right.', 'बाईं ओर के हर पत्रक को दाईं ओर के पत्रक से मिलाओ।'),
      rounds: [
        pairs(bi('Match each shape with what is true about it.', 'हर आकृति को उसकी सही बात से मिलाओ।'), [
          [SHAPE2_NAMES.triangle, bi('3 sides', '3 भुजाएँ')],
          [SHAPE2_NAMES.square, bi('4 equal sides', '4 बराबर भुजाएँ')],
          [SHAPE2_NAMES.rectangle, bi('opposite sides equal', 'आमने-सामने की भुजाएँ बराबर')],
          [SHAPE2_NAMES.circle, bi('no corners', 'कोई कोना नहीं')],
        ]),
        pairs(
          bi('Match each thing with its shape.', 'हर चीज़ को उसकी आकृति से मिलाओ।'),
          (['chessboard', 'sign', 'bangle', 'door'] as const).map(t => [THING_NAME[t], SHAPE2_NAMES[THING_SHAPE[t]]] as const),
        ),
        pairs(
          bi('Join squares side to side. How many different shapes?', 'वर्गों को भुजा से भुजा जोड़ो। कितनी अलग आकृतियाँ?'),
          [2, 3, 4].map(n => [bi(`${n} squares`, `${n} वर्ग`), bi(`${joinedSquares(n).length} ${joinedSquares(n).length === 1 ? 'shape' : 'shapes'}`, `${joinedSquares(n).length} ${joinedSquares(n).length === 1 ? 'आकृति' : 'आकृतियाँ'}`)] as const),
        ),
        pairs(
          bi('Squares in a row: how many matchsticks?', 'एक पंक्ति में वर्ग: कितनी तीलियाँ?'),
          [1, 2, 3, 4].map(n => [bi(`${n} ${n === 1 ? 'square' : 'squares'}`, `${n} वर्ग`), num(sticksForSquares(n))] as const),
        ),
        pairs(
          bi('Rows of small triangles: how many small triangles?', 'छोटे त्रिभुजों की पंक्तियाँ: कितने छोटे त्रिभुज?'),
          [1, 2, 3, 4].map(n => [bi(`${n} ${n === 1 ? 'row' : 'rows'}`, `${n} पंक्ति`), num(smallTriangles(n))] as const),
        ),
      ],
    },
    {
      id: 'c3-maths-ch5-sort',
      kind: 'sort',
      title: bi('Sort the shapes', 'आकृतियाँ छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(bi('Is it made with a curved line or straight lines?', 'यह घुमावदार रेखा से बना है या सीधी रेखाओं से?'), [bi('Curved line', 'घुमावदार रेखा'), bi('Straight lines', 'सीधी रेखाएँ')], [
          [SHAPE2_NAMES.circle, bi('bangle', 'चूड़ी'), bi('wheel', 'पहिया'), bi('paper plate', 'कागज की प्लेट')],
          [SHAPE2_NAMES.triangle, SHAPE2_NAMES.square, SHAPE2_NAMES.rectangle, bi('matchbox face', 'माचिस का फलक')],
        ]),
        sorted(bi('Does it have square corners, or no corners at all?', 'क्या इसमें वर्ग-कोने हैं, या कोई कोना नहीं?'), [bi('Square corners', 'वर्ग-कोने'), bi('No corners', 'कोई कोना नहीं')], [
          [SHAPE2_NAMES.square, SHAPE2_NAMES.rectangle, bi('book cover', 'किताब का कवर'), bi('door', 'दरवाज़ा')],
          [SHAPE2_NAMES.circle, bi('bangle', 'चूड़ी'), bi('wheel', 'पहिया')],
        ]),
        sorted(bi('Does it have 3 sides or 4 sides?', 'इसकी 3 भुजाएँ हैं या 4?'), [bi('3 sides', '3 भुजाएँ'), bi('4 sides', '4 भुजाएँ')], [
          [SHAPE2_NAMES.triangle, bi('road sign', 'सड़क का चिह्न'), bi('half sandwich', 'आधा सैंडविच')],
          [SHAPE2_NAMES.square, SHAPE2_NAMES.rectangle, bi('chessboard', 'शतरंज की बिसात'), bi('biscuit', 'बिस्कुट')],
        ]),
        sorted(bi('Look at the 4 sides. Is it a square?', '4 भुजाएँ देखो। क्या यह वर्ग है?'), [bi('Square', 'वर्ग'), bi('Not a square', 'वर्ग नहीं')], [
          [bi('sides 5, 5, 5, 5', 'भुजाएँ 5, 5, 5, 5'), bi('sides 2, 2, 2, 2', 'भुजाएँ 2, 2, 2, 2')],
          [bi('sides 6, 3, 6, 3', 'भुजाएँ 6, 3, 6, 3'), bi('sides 8, 2, 8, 2', 'भुजाएँ 8, 2, 8, 2'), bi('sides 4, 1, 4, 1', 'भुजाएँ 4, 1, 4, 1')],
        ]),
        sorted(
          bi('Is the corner less than, equal to, or more than a square corner?', 'कोना वर्ग-कोने से कम है, बराबर है, या अधिक?'),
          [bi('Less', 'कम'), bi('Square corner', 'वर्ग-कोना'), bi('More', 'अधिक')],
          [
            [bi('tip of a pizza slice', 'पिज़्ज़ा के टुकड़े की नोक'), bi('strips opened a little', 'थोड़ी खुली पट्टियाँ')],
            [bi('corner of a book', 'किताब का कोना'), bi('corner of a door', 'दरवाज़े का कोना')],
            [bi('strips opened wide', 'ज़्यादा खुली पट्टियाँ'), bi('a door opened wide', 'पूरा खुला दरवाज़ा')],
          ],
        ),
      ],
    },
    {
      id: 'c3-maths-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      rounds: [
        numFill(bi('A triangle has ___ sides.', 'त्रिभुज की ___ भुजाएँ होती हैं।'), 3, [4, 2], bi('Count the sides: 1, 2, 3.', 'भुजाएँ गिनो: 1, 2, 3।'), 0),
        numFill(bi('A rectangle has ___ corners.', 'आयत के ___ कोने होते हैं।'), 4, [3, 6], bi('One corner where each pair of sides meets: 4.', 'जहाँ भुजाएँ मिलती हैं वहाँ कोना: 4।'), 1),
        numFill(bi('4 small squares and 1 big square make ___ squares.', '4 छोटे वर्ग और 1 बड़ा वर्ग मिलकर ___ वर्ग।'), squaresInGrid(2), [4, 6], bi('4 + 1 = 5.', '4 + 1 = 5।'), 2),
        textFill(bi('Two half folds of a paper plate meet at the ___.', 'कागज की प्लेट के दो आधे मोड़ ___ पर मिलते हैं।'), bi('centre', 'केंद्र'), [bi('edge', 'किनारे'), bi('corner', 'कोने')], bi('Every half fold passes through the centre.', 'हर आधा मोड़ केंद्र से होकर जाता है।'), 0),
        numFill(bi('With 10 matchsticks you can make ___ squares in a row.', '10 तीलियों से एक पंक्ति में ___ वर्ग बनते हैं।'), 3, [2, 4], bi('4 + 3 + 3 = 10 sticks for 3 squares.', '3 वर्गों के लिए 4 + 3 + 3 = 10 तीलियाँ।'), 1),
        numFill(bi('Joining 4 squares side to side makes ___ different shapes.', '4 वर्गों को भुजा से भुजा जोड़कर ___ अलग आकृतियाँ बनती हैं।'), joinedSquares(4).length, [4, 6], bi('A line, a square, a T, an L and a step shape.', 'एक पंक्ति, एक वर्ग, एक T, एक L और एक सीढ़ी जैसी।'), 2),
      ],
    },
  ],
};
