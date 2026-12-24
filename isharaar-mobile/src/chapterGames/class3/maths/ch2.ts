/**
 * Chapter games for Class 3 Maths, chapter 2: Toy Joy (खिलौनों का आनंद). Book: Maths Mela, cemm102.pdf /
 * chmm102.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with `c3-maths-ch2-`.
 * Test: __tests__/chapterGames/class3/maths/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { num, numFill, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class3/maths/melaGames';
import { Cap, FACES, ROCKET, SHAPE, THING_OF, countOf, drawShape, kindOf, opposite, type ShapeName } from '@/lineart/lessons/class3/maths/ch2';

const shapeScene = (s: ShapeName) =>
  picture(d => {
    ground(d, 206);
    drawShape(d, s, 160, 200, 2.3);
  });

/** Plausible wrong names for each shape: the ones that look most like it. */
const LOOKS_LIKE: Record<ShapeName, [ShapeName, ShapeName]> = {
  cube: ['cuboid', 'sphere'],
  cuboid: ['cube', 'cylinder'],
  cylinder: ['cone', 'cuboid'],
  cone: ['cylinder', 'sphere'],
  sphere: ['cylinder', 'cone'],
};
const SAYS: Record<ShapeName, Bi> = {
  cube: bi('All its faces are squares.', 'इसकी सारी सतहें वर्ग हैं।'),
  cuboid: bi('It is a box. Its faces are rectangles.', 'यह डिब्बे जैसा है। इसकी सतहें आयत हैं।'),
  cylinder: bi('It has 2 round flat faces and a curved face.', 'इसकी 2 गोल सपाट सतहें और एक घुमावदार सतह है।'),
  cone: bi('It has 1 round flat face and a point on top.', 'इसकी 1 गोल सपाट सतह है और ऊपर एक नोक है।'),
  sphere: bi('It is round all over, like a ball.', 'यह गेंद की तरह चारों ओर से गोल है।'),
};

const KIND_BIN: Record<'flat' | 'curved' | 'both', number> = { flat: 0, curved: 1, both: 2 };
const KIND_BINS = [bi('Only flat faces', 'केवल सपाट सतहें'), bi('Only a curved face', 'केवल घुमावदार सतह'), bi('Flat and curved', 'सपाट और घुमावदार')];

/** Everyday things for the sorting and matching games, with the shape each is like. */
export const THINGS: ReadonlyArray<{ name: Bi; shape: ShapeName }> = [
  { name: THING_OF.cube, shape: 'cube' },
  { name: THING_OF.cuboid, shape: 'cuboid' },
  { name: THING_OF.cylinder, shape: 'cylinder' },
  { name: THING_OF.cone, shape: 'cone' },
  { name: THING_OF.sphere, shape: 'sphere' },
  { name: bi('brick', 'ईंट'), shape: 'cuboid' },
  { name: bi('orange', 'संतरा'), shape: 'sphere' },
  { name: bi('drum', 'ढोल'), shape: 'cylinder' },
  { name: bi('ice-cream cone', 'आइसक्रीम कोन'), shape: 'cone' },
];
const thingsOf = (keep: (s: ShapeName) => boolean) => THINGS.filter(t => keep(t.shape));

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 2,
  topicId: 'class3.maths.2',
  games: [
    {
      id: 'c3-maths-ch2-name-shape',
      kind: 'quiz',
      title: bi('Name the shape', 'आकार का नाम बताओ'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और उसका नाम चुनो।'),
      rounds: (['cube', 'cylinder', 'cuboid', 'sphere', 'cone'] as const).map((s, i) =>
        textQuiz(bi('Which shape is this?', 'यह कौन-सा आकार है?'), Cap(SHAPE[s]), LOOKS_LIKE[s].map(w => Cap(SHAPE[w])), SAYS[s], i, shapeScene(s)),
      ),
    },
    {
      id: 'c3-maths-ch2-things-shapes',
      kind: 'match',
      title: bi('Things and shapes', 'चीज़ें और आकार'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके साथी से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each thing with its shape.', 'हर चीज़ को उसके आकार से मिलाओ।'),
          THINGS.slice(0, 5).map(t => [t.name, Cap(SHAPE[t.shape])] as const),
        ),
        pairs(
          bi('Match each thing with its shape.', 'हर चीज़ को उसके आकार से मिलाओ।'),
          THINGS.slice(5).map(t => [t.name, Cap(SHAPE[t.shape])] as const),
        ),
        pairs(
          bi('Match each shape with its number of flat faces.', 'हर आकार को उसकी सपाट सतहों की संख्या से मिलाओ।'),
          (['cube', 'cylinder', 'cone', 'sphere'] as const).map(s => [Cap(SHAPE[s]), num(FACES[s].flat)] as const),
          bi('A sphere has no flat face at all.', 'गोले की कोई सपाट सतह नहीं होती।'),
        ),
        pairs(
          bi('On a die: match each face with the face opposite it.', 'पासे पर: हर सतह को उसकी विपरीत सतह से मिलाओ।'),
          [1, 2, 3].map(n => [num(n), num(opposite(n))] as const),
          bi('Opposite faces of a die add up to 7.', 'पासे की विपरीत सतहों का जोड़ 7 होता है।'),
        ),
        pairs(bi('Match each shape with what it has.', 'हर आकार को उसकी पहचान से मिलाओ।'), [
          [Cap(SHAPE.sphere), bi('Only a curved face', 'केवल घुमावदार सतह')],
          [Cap(SHAPE.cube), bi('6 square faces', '6 वर्गाकार सतहें')],
          [Cap(SHAPE.cylinder), bi('2 flat faces and 1 curved face', '2 सपाट और 1 घुमावदार सतह')],
          [Cap(SHAPE.cone), bi('1 flat face and a point', '1 सपाट सतह और एक नोक')],
        ]),
      ],
    },
    {
      id: 'c3-maths-ch2-faces-sort',
      kind: 'sort',
      title: bi('Flat or curved?', 'सपाट या घुमावदार?'),
      intro: bi('Look at the faces of each shape. Put it in its group.', 'हर आकार की सतहें देखो। उसे उसके समूह में रखो।'),
      rounds: [
        sorted(bi('What faces does it have?', 'इसकी सतहें कैसी हैं?'), KIND_BINS, [0, 1, 2].map(b => (Object.keys(SHAPE) as ShapeName[]).filter(s => KIND_BIN[kindOf(s)] === b).map(s => Cap(SHAPE[s])))),
        sorted(bi('Think of its shape. What faces does it have?', 'इसका आकार सोचो। इसकी सतहें कैसी हैं?'), KIND_BINS, [0, 1, 2].map(b => thingsOf(s => KIND_BIN[kindOf(s)] === b).slice(0, 3).map(t => t.name))),
        sorted(bi('What edges does it have?', 'इसके किनारे कैसे हैं?'), [bi('Straight edges', 'सीधे किनारे'), bi('Curved edges', 'घुमावदार किनारे'), bi('No edges', 'कोई किनारा नहीं')], [
          [Cap(SHAPE.cube), Cap(SHAPE.cuboid), THING_OF.cube],
          [Cap(SHAPE.cylinder), Cap(SHAPE.cone), THING_OF.cylinder],
          [Cap(SHAPE.sphere), THING_OF.sphere],
        ]),
        sorted(bi('Does it have corners?', 'क्या इसके कोने हैं?'), [bi('Has corners', 'कोने हैं'), bi('No corners', 'कोने नहीं')], [
          [Cap(SHAPE.cube), Cap(SHAPE.cuboid), bi('brick', 'ईंट'), THING_OF.cube],
          [Cap(SHAPE.sphere), Cap(SHAPE.cylinder), bi('orange', 'संतरा'), bi('drum', 'ढोल')],
        ]),
        sorted(bi('Can it roll along the floor?', 'क्या यह फ़र्श पर लुढ़क सकता है?'), [bi('Rolls', 'लुढ़कता है'), bi('Does not roll', 'नहीं लुढ़कता')], [
          [Cap(SHAPE.sphere), THING_OF.sphere, bi('orange', 'संतरा'), Cap(SHAPE.cylinder)],
          [Cap(SHAPE.cube), THING_OF.cube, bi('brick', 'ईंट'), Cap(SHAPE.cuboid)],
        ]),
      ],
    },
    {
      id: 'c3-maths-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: shapes', 'सही या गलत: आकार'),
      rounds: [
        tf(bi('A cube is a special cuboid.', 'घन एक विशेष प्रकार का घनाभ है।'), true, bi('A cube is a cuboid whose faces are all squares.', 'घन ऐसा घनाभ है जिसकी सारी सतहें वर्ग हैं।')),
        tf(bi('A sphere has edges.', 'गोले के किनारे होते हैं।'), FACES.sphere.edges > 0, bi('A sphere has only a curved face, so it has no edges.', 'गोले की केवल घुमावदार सतह है, इसलिए कोई किनारा नहीं।')),
        tf(bi('A cylinder has 2 flat faces.', 'बेलन की 2 सपाट सतहें होती हैं।'), FACES.cylinder.flat === 2, bi('One flat face at the top and one at the bottom.', 'एक सपाट सतह ऊपर और एक नीचे।')),
        tf(bi('A cone has 2 flat faces.', 'शंकु की 2 सपाट सतहें होती हैं।'), FACES.cone.flat === 2, bi(`A cone has only ${FACES.cone.flat} flat face, at the bottom.`, `शंकु की केवल ${FACES.cone.flat} सपाट सतह है, नीचे।`)),
        tf(bi('On a die, 3 is opposite 4.', 'पासे पर 3 के विपरीत 4 है।'), opposite(3) === 4, bi('3 + 4 = 7, like every pair of opposite faces.', '3 + 4 = 7, हर विपरीत जोड़ी की तरह।')),
        tf(bi('Opposite faces of a die add up to 6.', 'पासे की विपरीत सतहों का जोड़ 6 होता है।'), opposite(1) + 1 === 6, bi('They add up to 7: 1 + 6, 2 + 5, 3 + 4.', 'जोड़ 7 होता है: 1 + 6, 2 + 5, 3 + 4।')),
      ],
    },
    {
      id: 'c3-maths-ch2-build-order',
      kind: 'order',
      title: bi('Build in order', 'क्रम से बनाओ'),
      intro: bi('Put the cards in order.', 'पत्रकों को क्रम से लगाओ।'),
      rounds: [
        ordered(bi('Jaya’s rocket: bottom first.', 'जया का रॉकेट: सबसे नीचे वाला पहले।'), [
          Cap(SHAPE.cylinder),
          bi('Big cube', 'बड़ा घन'),
          bi('Small cube', 'छोटा घन'),
          Cap(SHAPE.cone),
        ]),
        ordered(bi('The model with planks: bottom first.', 'तख्तों वाला मॉडल: सबसे नीचे वाला पहले।'), [
          bi('Bottom cuboid', 'नीचे का घनाभ'),
          bi('4 cylinders', '4 बेलन'),
          bi('Top cuboid', 'ऊपर का घनाभ'),
          bi('4 cones', '4 शंकु'),
        ]),
        ordered(
          bi('A cylinder is on a cuboid. A cone is on the cylinder. Bottom first.', 'घनाभ पर बेलन है। बेलन पर शंकु है। सबसे नीचे वाला पहले।'),
          [Cap(SHAPE.cuboid), Cap(SHAPE.cylinder), Cap(SHAPE.cone)],
        ),
        ordered(
          bi('Fewest flat faces first.', 'सबसे कम सपाट सतहों वाला पहले।'),
          (['sphere', 'cone', 'cylinder', 'cube'] as const).map(s => Cap(SHAPE[s])),
          bi('0, 1, 2 and 6 flat faces.', '0, 1, 2 और 6 सपाट सतहें।'),
        ),
        ordered(
          bi('Fewest edges first.', 'सबसे कम किनारों वाला पहले।'),
          (['sphere', 'cone', 'cylinder', 'cuboid'] as const).map(s => Cap(SHAPE[s])),
          bi('0, 1, 2 and 12 edges.', '0, 1, 2 और 12 किनारे।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      rounds: [
        numFill(bi('On a die, the face opposite 1 has ___ dots.', 'पासे पर 1 की विपरीत सतह पर ___ बिंदु हैं।'), opposite(1), [5, 2], bi('1 + 6 = 7.', '1 + 6 = 7।'), 0),
        numFill(bi('A cube has ___ faces.', 'घन की ___ सतहें होती हैं।'), FACES.cube.flat, [8, 4], bi('3 in front and 3 at the back.', '3 सामने और 3 पीछे।'), 1),
        textFill(
          bi('Two faces meet at the ___.', 'दो सतहें एक ___ पर मिलती हैं।'),
          bi('edge', 'किनारे'),
          [bi('corner', 'कोने'), bi('dot', 'बिंदु')],
          bi('Faces meet at edges. Edges meet at corners.', 'सतहें किनारों पर मिलती हैं। किनारे कोनों पर मिलते हैं।'),
          2,
        ),
        textFill(
          bi('Join a cube and a cuboid. You get a ___.', 'एक घन और एक घनाभ जोड़ो। एक ___ बनता है।'),
          SHAPE.cuboid,
          [SHAPE.cube, SHAPE.cylinder],
          bi('It is a longer box: a cuboid.', 'यह एक लंबा डिब्बा है: घनाभ।'),
          0,
        ),
        textFill(
          bi('A ___ has no edges.', 'इस आकार का कोई किनारा नहीं होता: ___।'),
          SHAPE.sphere,
          [SHAPE.cone, SHAPE.cube],
          bi('A sphere has only a curved face.', 'गोले की केवल घुमावदार सतह होती है।'),
          1,
        ),
        numFill(
          bi('Jaya’s rocket has ___ cubes.', 'जया के रॉकेट में ___ घन हैं।'),
          countOf(ROCKET, 'cube'),
          [countOf(ROCKET, 'cuboid'), countOf(ROCKET, 'cone')],
          bi('A big cube and a small cube.', 'एक बड़ा घन और एक छोटा घन।'),
          2,
        ),
      ],
    },
  ],
};
