/**
 * Chapter games for Class 4 Maths, chapter 1: Shapes Around Us (हमारे आस-पास की आकृतियाँ). Book: Maths Mela,
 * demm101.pdf / dhmm101.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch1-`. Test: __tests__/chapterGames/class4/maths/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { polar, rightAngleMark } from '@/lineart/gen/angles';
import { arc } from '@/lineart/gen/figures';
import { num, numFill, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import { ANGLE_NAME, COUNTS, SOLID, angleKind, diameterOf, drawSolid, opposite, type SolidName } from '@/lineart/lessons/class4/maths/ch1';

/** The solids of the naming quiz, each with two plausible wrong names. */
export const NAME_ROUNDS: ReadonlyArray<readonly [SolidName, SolidName, SolidName]> = [
  ['cube', 'cuboid', 'sqPyramid'],
  ['cylinder', 'cone', 'sphere'],
  ['cone', 'cylinder', 'sqPyramid'],
  ['triPrism', 'triPyramid', 'cube'],
  ['sqPyramid', 'sqPrism', 'triPyramid'],
  ['hexPrism', 'cylinder', 'pentPyramid'],
];

/** The angles of the angle quiz, in degrees. */
export const ANGLE_ROUNDS = [40, 90, 135, 65, 150, 90] as const;
const KINDS = ['acute', 'right', 'obtuse'] as const;

const solidWhy: Record<SolidName, Bi> = {
  cube: bi('All 6 faces are squares of the same size.', 'इसके सभी 6 फलक एक जैसे वर्ग हैं।'),
  cuboid: bi('Its 6 faces are rectangles.', 'इसके 6 फलक आयत हैं।'),
  cylinder: bi('2 flat round faces and 1 curved face.', '2 सपाट गोल फलक और 1 वक्रीय फलक।'),
  cone: bi('1 flat round face, 1 curved face and a point on top.', '1 सपाट गोल फलक, 1 वक्रीय फलक और ऊपर एक नोक।'),
  sphere: bi('It is round all over, with no edges.', 'यह चारों ओर गोल है, कोई किनारा नहीं।'),
  triPrism: bi('Its 2 end faces are triangles and the other faces are rectangles.', 'इसके 2 सिरे वाले फलक त्रिभुज हैं और बाकी आयत।'),
  sqPrism: bi('Its 2 end faces are squares.', 'इसके 2 सिरे वाले फलक वर्ग हैं।'),
  hexPrism: bi('Its 2 end faces have 6 sides each.', 'इसके दोनों सिरे वाले फलकों की 6-6 भुजाएँ हैं।'),
  triPyramid: bi('A triangle at the bottom and triangles that meet at a point.', 'नीचे त्रिभुज और त्रिभुज जो एक बिंदु पर मिलते हैं।'),
  sqPyramid: bi('A square at the bottom and 4 triangles that meet at a point.', 'नीचे वर्ग और 4 त्रिभुज जो एक बिंदु पर मिलते हैं।'),
  pentPyramid: bi('A pentagon at the bottom and 5 triangles.', 'नीचे पंचभुज और 5 त्रिभुज।'),
};

const angleWhy = (deg: number): Bi => {
  const k = angleKind(deg);
  return k === 'right'
    ? bi('It makes a square corner, like a book.', 'यह किताब जैसा चौकोर कोना बनाता है।')
    : k === 'acute'
      ? bi('It is less open than a right angle.', 'यह समकोण से कम खुला है।')
      : bi('It is more open than a right angle.', 'यह समकोण से ज़्यादा खुला है।');
};

const shapeName = (s: SolidName): Bi => SOLID[s];
const cap = (b: Bi): Bi => bi(b.en.charAt(0).toUpperCase() + b.en.slice(1), b.hi);

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 1,
  topicId: 'class4.maths.1',
  games: [
    {
      id: 'c4-maths-ch1-name-solid',
      kind: 'quiz',
      title: bi('Name the solid', 'ठोस का नाम बताओ'),
      intro: bi('Look at the solid shape. Choose its name.', 'ठोस आकृति देखो। उसका नाम चुनो।'),
      rounds: NAME_ROUNDS.map(([right, w1, w2], i) =>
        textQuiz(
          bi('Which solid is this?', 'यह कौन-सा ठोस है?'),
          cap(shapeName(right)),
          [cap(shapeName(w1)), cap(shapeName(w2))],
          solidWhy[right],
          i % 3,
          picture(d => {
            drawSolid(d, right, 160, 180, 56, 0.2);
          }),
        ),
      ),
    },
    {
      id: 'c4-maths-ch1-angle-kind',
      kind: 'quiz',
      title: bi('What kind of angle?', 'कोण किस प्रकार का है?'),
      intro: bi('The dashed lines show a right angle. Compare and choose.', 'टूटी रेखाएँ समकोण दिखाती हैं। तुलना करो और चुनो।'),
      rounds: ANGLE_ROUNDS.map((deg, i) => {
        const k = angleKind(deg);
        return textQuiz(
          bi('What kind of angle is this?', 'यह किस प्रकार का कोण है?'),
          cap(ANGLE_NAME[k]),
          KINDS.filter(x => x !== k).map(x => cap(ANGLE_NAME[x])),
          angleWhy(deg),
          (i * 2) % 3,
          picture(d => {
            const wide = deg > 100;
            const v: [number, number] = [wide ? 200 : 90, 190];
            d.line(v, polar(v, 90, 130), { role: 'grid', stroke: 2, dash: true, at: 0.1 });
            d.line(v, polar(v, 0, wide ? 100 : 160), { role: 'ink', stroke: 4, at: 0.3 });
            d.line(v, polar(v, deg, 150), { role: 'ink', stroke: 4, at: 0.6 });
            if (k === 'right') rightAngleMark(d, v, 0, 90, 18, { at: 1 });
            else d.path(arc(v, 34, 0, -deg, 14), { role: 'accent', stroke: 3.5, at: 1 });
          }),
        );
      }),
    },
    {
      id: 'c4-maths-ch1-match',
      kind: 'match',
      title: bi('Match the shapes', 'आकृतियाँ मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each clue with the solid.', 'हर संकेत को ठोस से मिलाओ।'),
          (['cube', 'triPrism', 'sqPyramid', 'sphere'] as const).map(s => {
            const c = COUNTS[s];
            const clue =
              s === 'sphere'
                ? bi('1 curved face, no edges', '1 वक्रीय फलक, कोई किनारा नहीं')
                : bi(`${c.faces} faces, ${c.corners} corners, ${c.edges} edges`, `${c.faces} फलक, ${c.corners} कोने, ${c.edges} किनारे`);
            return [clue, shapeName(s)] as const;
          }),
          bi('Count faces, corners and edges.', 'फलक, कोने और किनारे गिनो।'),
        ),
        pairs(
          bi('Straws are edges, clay balls are corners. Match.', 'स्ट्रॉ किनारे हैं, गोलियाँ कोने। मिलाओ।'),
          (['cube', 'triPrism', 'sqPyramid', 'triPyramid'] as const).map(s => [bi(`${COUNTS[s].edges} straws, ${COUNTS[s].corners} balls`, `${COUNTS[s].edges} स्ट्रॉ, ${COUNTS[s].corners} गोलियाँ`), shapeName(s)] as const),
          bi('Each straw is an edge and each ball is a corner.', 'हर स्ट्रॉ एक किनारा है और हर गोली एक कोना।'),
        ),
        pairs(
          bi('Match each face of a die with the face opposite it.', 'पासे के हर फलक को उसके विपरीत फलक से मिलाओ।'),
          [1, 2, 3].map(n => [bi(`face ${n}`, `फलक ${n}`), bi(`face ${opposite(n)}`, `फलक ${opposite(n)}`)] as const),
          bi('Opposite faces add up to 7.', 'विपरीत फलकों का जोड़ 7 होता है।'),
        ),
        pairs(
          bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          [
            [bi('centre', 'केंद्र'), bi('the middle point of a circle', 'वृत्त का बीच का बिंदु')],
            [bi('radius', 'त्रिज्या'), bi('centre to the edge', 'केंद्र से परिसीमा तक')],
            [bi('diameter', 'व्यास'), bi('edge to edge, through the centre', 'केंद्र से होकर एक छोर से दूसरे छोर तक')],
          ],
        ),
        pairs(
          bi('Match each angle with what it is like.', 'हर कोण को उसके वर्णन से मिलाओ।'),
          [
            [cap(ANGLE_NAME.acute), bi('less than a right angle', 'समकोण से छोटा')],
            [cap(ANGLE_NAME.right), bi('the corner of a book', 'किताब का कोना')],
            [cap(ANGLE_NAME.obtuse), bi('more than a right angle', 'समकोण से बड़ा')],
          ],
        ),
        pairs(
          bi('Match each shape with its number of angles.', 'हर आकृति को उसके कोणों की संख्या से मिलाओ।'),
          [
            [bi('triangle', 'त्रिभुज'), num(3)],
            [bi('rectangle', 'आयत'), num(4)],
            [bi('pentagon', 'पंचभुज'), num(5)],
            [bi('hexagon', 'षट्भुज'), num(6)],
          ],
          bi('A shape has as many angles as sides.', 'जितनी भुजाएँ, उतने कोण।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch1-sort',
      kind: 'sort',
      title: bi('Sort the shapes', 'आकृतियाँ छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Prism or pyramid?', 'प्रिज्म या पिरामिड?'),
          [bi('prism', 'प्रिज्म'), bi('pyramid', 'पिरामिड')],
          [
            [SOLID.triPrism, SOLID.hexPrism, SOLID.cube],
            [SOLID.sqPyramid, SOLID.triPyramid, SOLID.pentPyramid],
          ],
          bi('A prism has 2 end faces; a pyramid has a point on top.', 'प्रिज्म के 2 सिरे वाले फलक हैं; पिरामिड के ऊपर एक बिंदु।'),
        ),
        sorted(
          bi('Does it have a curved face?', 'क्या इसका कोई वक्रीय फलक है?'),
          [bi('curved face', 'वक्रीय फलक'), bi('only flat faces', 'केवल सपाट फलक')],
          [
            [SOLID.sphere, SOLID.cone, SOLID.cylinder],
            [SOLID.cube, SOLID.cuboid, SOLID.sqPyramid],
          ],
          bi('Round solids have a curved face.', 'गोल ठोसों का एक वक्रीय फलक होता है।'),
        ),
        sorted(
          bi('Sort by the number of angles.', 'कोणों की संख्या से छाँटो।'),
          [bi('3 angles', '3 कोण'), bi('4 angles', '4 कोण'), bi('5 angles', '5 कोण')],
          [
            [bi('triangle', 'त्रिभुज'), bi('sail of a boat', 'नाव की पाल')],
            [bi('square', 'वर्ग'), bi('rectangle', 'आयत'), bi('page of a book', 'किताब का पन्ना')],
            [bi('pentagon', 'पंचभुज')],
          ],
          bi('Count the corners: that is the number of angles.', 'कोने गिनो: उतने ही कोण हैं।'),
        ),
        sorted(
          bi('Push one side. Does the straw shape change?', 'एक भुजा धकेलो। क्या स्ट्रॉ की आकृति बदलती है?'),
          [bi('keeps its shape', 'आकृति नहीं बदलती'), bi('changes shape', 'आकृति बदलती है')],
          [[bi('triangle', 'त्रिभुज')], [bi('rectangle', 'आयत'), bi('square', 'वर्ग'), bi('pentagon', 'पंचभुज')]],
          bi('Only the triangle keeps its shape.', 'केवल त्रिभुज की आकृति नहीं बदलती।'),
        ),
        sorted(
          bi('Only right angles, or not?', 'केवल समकोण, या नहीं?'),
          [bi('only right angles', 'केवल समकोण'), bi('not only right angles', 'केवल समकोण नहीं')],
          [
            [bi('square', 'वर्ग'), bi('rectangle', 'आयत')],
            [bi('triangle', 'त्रिभुज'), bi('pushed rectangle', 'धकेला हुआ आयत'), bi('pentagon', 'पंचभुज')],
          ],
          bi('Squares and rectangles have 4 right angles.', 'वर्ग और आयत में 4 समकोण होते हैं।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: shapes', 'सही या गलत: आकृतियाँ'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(bi('A cube is also a prism.', 'घन भी एक प्रिज्म है।'), true, bi('Its two end faces are the same squares.', 'उसके दोनों सिरे वाले फलक एक जैसे वर्ग हैं।')),
        tf(bi(`A square pyramid has ${COUNTS.sqPyramid.faces + 1} faces.`, `वर्गाकार पिरामिड के ${COUNTS.sqPyramid.faces + 1} फलक होते हैं।`), false, bi(`It has ${COUNTS.sqPyramid.faces}: 1 square and 4 triangles.`, `उसके ${COUNTS.sqPyramid.faces} फलक हैं: 1 वर्ग और 4 त्रिभुज।`)),
        tf(bi('On a die, 2 is opposite 5.', 'पासे पर 2 के विपरीत 5 है।'), opposite(2) === 5, bi('2 + 5 = 7.', '2 + 5 = 7।')),
        tf(bi('An obtuse angle is smaller than a right angle.', 'अधिक कोण समकोण से छोटा होता है।'), false, bi('An obtuse angle is bigger than a right angle.', 'अधिक कोण समकोण से बड़ा होता है।')),
        tf(bi('A straw triangle keeps its shape when pushed.', 'धकेलने पर स्ट्रॉ के त्रिभुज की आकृति नहीं बदलती।'), true, bi('A triangle is the strongest shape.', 'त्रिभुज सबसे दृढ़ आकृति है।')),
        tf(bi('All the diameters of a circle pass through its centre.', 'वृत्त के सभी व्यास उसके केंद्र से होकर जाते हैं।'), true, bi('Every fold in half crosses the centre.', 'आधे में हर मोड़ केंद्र से होकर जाता है।')),
        tf(bi('A diameter is half as long as a radius.', 'व्यास त्रिज्या का आधा होता है।'), diameterOf(1) === 0.5, bi('It is double: diameter = 2 × radius.', 'यह दुगुना है: व्यास = 2 × त्रिज्या।')),
        tf(bi('A sphere has no corners.', 'गोले का कोई कोना नहीं होता।'), COUNTS.sphere.corners === 0, bi('A sphere is round all over.', 'गोला चारों ओर गोल है।')),
      ],
    },
    {
      id: 'c4-maths-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word or number that fits.', 'सही शब्द या संख्या चुनो।'),
      rounds: [
        numFill(bi('A cube has ___ edges.', 'घन के ___ किनारे होते हैं।'), COUNTS.cube.edges, [8, 6], bi(`4 on top, 4 at the bottom and 4 upright: ${COUNTS.cube.edges}.`, `4 ऊपर, 4 नीचे और 4 खड़े: ${COUNTS.cube.edges}।`), 0),
        numFill(bi('For every one of these shapes, F + V − E = ___.', 'इन सभी आकृतियों के लिए F + V − E = ___।'), 2, [0, 1], bi('For a cube: 6 + 8 − 12 = 2.', 'घन के लिए: 6 + 8 − 12 = 2।'), 1),
        numFill(bi('On a die, the face opposite 4 is ___.', 'पासे पर 4 के विपरीत फलक ___ है।'), opposite(4), [2, 5], bi('Opposite faces add up to 7: 4 + 3 = 7.', 'विपरीत फलकों का जोड़ 7: 4 + 3 = 7।'), 2),
        textFill(bi('The triangle faces of a pyramid meet at a ___.', 'पिरामिड के त्रिभुजाकार फलक एक ___ पर मिलते हैं।'), bi('point', 'बिंदु'), [bi('face', 'फलक'), bi('circle', 'वृत्त')], bi('All of them meet at the top point.', 'सभी ऊपर के बिंदु पर मिलते हैं।'), 0),
        textFill(bi('A diameter is ___ the radius.', 'व्यास त्रिज्या का ___ होता है।'), bi('double', 'दुगुना'), [bi('half', 'आधा'), bi('the same as', 'बराबर')], bi('A diameter is made of 2 radii.', 'व्यास 2 त्रिज्याओं से बनता है।'), 1),
        numFill(bi('The net of a box has ___ faces.', 'बक्से के नेट में ___ फलक होते हैं।'), COUNTS.cuboid.faces, [4, 8], bi('A box has 6 faces, and so does its net.', 'बक्से के 6 फलक होते हैं, नेट में भी।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch1-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in the right order.', 'पत्रकों को सही क्रम में लगाओ।'),
      rounds: [
        ordered(
          bi('From fewest edges to most edges.', 'सबसे कम किनारों से सबसे अधिक तक।'),
          (['triPyramid', 'sqPyramid', 'triPrism', 'cube'] as const).map(s => SOLID[s]),
          bi('6, 8, 9 and 12 edges.', '6, 8, 9 और 12 किनारे।'),
        ),
        ordered(
          bi('From fewest flat faces to most.', 'सबसे कम सपाट फलकों से सबसे अधिक तक।'),
          (['cone', 'cylinder', 'triPyramid', 'cube', 'hexPrism'] as const).map(s => SOLID[s]),
          bi('1, 2, 4, 6 and 8 flat faces.', '1, 2, 4, 6 और 8 सपाट फलक।'),
        ),
        ordered(
          bi('From fewest angles to most.', 'सबसे कम कोणों से सबसे अधिक तक।'),
          [bi('triangle', 'त्रिभुज'), bi('square', 'वर्ग'), bi('pentagon', 'पंचभुज'), bi('hexagon', 'षट्भुज')],
          bi('3, 4, 5 and 6 angles.', '3, 4, 5 और 6 कोण।'),
        ),
        ordered(
          bi('Make a right angle checker.', 'समकोण मापक बनाओ।'),
          [bi('Take a piece of paper', 'कागज का टुकड़ा लो'), bi('Fold it once', 'उसे एक बार मोड़ो'), bi('Fold the fold onto itself', 'मोड़ को उसी पर मोड़ो'), bi('Use the new corner', 'नए कोने से जाँचो')],
        ),
        ordered(
          bi('Draw a circle without a compass.', 'परकार के बिना वृत्त बनाओ।'),
          [bi('Mark a point A', 'एक बिंदु क अंकित करो'), bi('Mark points at the same distance', 'समान दूरी पर बिंदु अंकित करो'), bi('Join the points', 'बिंदुओं को जोड़ो')],
        ),
      ],
    },
  ],
};
