/**
 * Chapter games for Class 5 Maths, chapter 7: Shapes and Patterns (आकार और प्रतिरूप). Book: Maths Mela, eemm107.pdf /
 * ehmm107.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch7-`.
 * Test: __tests__/chapterGames/class5/maths/ch7.test.ts.
 *
 * Shape pictures carry tick marks for equal sides and small squares for right angles, so a shape can be named from
 * its marks, not its colour. Counts (shapes around a point, painted cubes, edges) come from the lesson file's code.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { num, numFill, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { CUBE_N, POLY_NAME, SHAPE_NAME, SOLIDS, drawShape, edgesOf, fitAround, paintedCounts, type ShapeKind } from '@/lineart/lessons/class5/maths/ch7';

const NAME_ROUNDS: ReadonlyArray<readonly [ShapeKind, readonly ShapeKind[], string, string]> = [
  ['equilateral', ['isosceles', 'scalene'], 'All 3 sides carry the same mark.', 'तीनों भुजाओं पर एक जैसा चिह्न।'],
  ['isosceles', ['equilateral', 'scalene'], 'Only 2 sides carry the same mark.', 'केवल 2 भुजाओं पर एक जैसा चिह्न।'],
  ['scalene', ['isosceles', 'equilateral'], 'No two sides are marked equal.', 'कोई दो भुजाएँ समान चिह्नित नहीं।'],
  ['kite', ['parallelogram', 'rhombus'], 'Equal sides sit next to each other, in two pairs.', 'समान भुजाएँ पास-पास हैं, दो जोड़ों में।'],
  ['parallelogram', ['kite', 'rectangle'], 'Opposite sides are equal, but there are no right angles.', 'विपरीत भुजाएँ समान, पर कोई समकोण नहीं।'],
  ['rectangle', ['square', 'rhombus'], 'Right angles at every corner, but only opposite sides equal.', 'हर कोने पर समकोण, पर केवल विपरीत भुजाएँ समान।'],
  ['rhombus', ['square', 'rectangle'], 'All sides equal, but no right angles.', 'सभी भुजाएँ समान, पर कोई समकोण नहीं।'],
];
// No square round: a square is also a rectangle, a rhombus, a parallelogram and a kite, so every other
// four-sided name would be a true answer too. A wrong option must never also fit the picture.

/** Card name for the shapes that fit around a point (3 triangles are equilateral; squares are already regular). */
const fitName = (n: number) =>
  n === 3 ? bi('equilateral triangles', 'समबाहु त्रिभुज') : n === 4 ? bi('squares', 'वर्ग') : bi(`regular ${POLY_NAME[n]?.en ?? ''}s`, `सम ${POLY_NAME[n]?.hi ?? ''}`);

const pc = paintedCounts(CUBE_N);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 7,
  topicId: 'class5.maths.7',
  games: [
    {
      id: 'c5-maths-ch7-name-shape',
      kind: 'quiz',
      title: bi('Name the shape', 'आकृति का नाम बताओ'),
      intro: bi('Look at the marks: ticks show equal sides, small squares show right angles.', 'चिह्न देखो: छोटी रेखाएँ समान भुजाएँ, छोटे वर्ग समकोण दिखाते हैं।'),
      rounds: NAME_ROUNDS.map(([k, wrongs, en, hi], i) =>
        textQuiz(
          bi('What is this shape?', 'यह कौन-सी आकृति है?'),
          SHAPE_NAME[k],
          wrongs.map(w => SHAPE_NAME[w]),
          bi(en, hi),
          i % 3,
          picture(d => drawShape(d, k, [160, 110], 150, 0.2)),
        ),
      ),
    },
    {
      id: 'c5-maths-ch7-match',
      kind: 'match',
      title: bi('Shape partners', 'आकृतियों के जोड़े'),
      intro: bi('Match each card to its partner.', 'हर कार्ड को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Which shape am I?', 'मैं कौन-सी आकृति हूँ?'), [
          [bi('All right angles, sides not all equal', 'सभी समकोण, सभी भुजाएँ समान नहीं'), SHAPE_NAME.rectangle],
          [bi('All sides equal, no right angles', 'सभी भुजाएँ समान, कोई समकोण नहीं'), SHAPE_NAME.rhombus],
          [bi('All sides equal, all right angles', 'सभी भुजाएँ समान, सभी समकोण'), SHAPE_NAME.square],
          [bi('Equal sides in pairs, side by side', 'समान भुजाएँ जोड़ों में, पास-पास'), SHAPE_NAME.kite],
        ]),
        pairs(
          bi('Shapes and their number of sides.', 'आकृतियाँ और उनकी भुजाओं की संख्या।'),
          [3, 5, 6, 8].map(n => [POLY_NAME[n] ?? bi('', ''), bi(`${n} sides`, `${n} भुजाएँ`)] as const),
        ),
        pairs(
          bi('How many fit around a point?', 'एक बिंदु के चारों ओर कितने आते हैं?'),
          [3, 4, 6].map(n => [fitName(n), num(fitAround(n))] as const),
          bi('Their corners add up to one full turn.', 'उनके कोने मिलकर एक पूरा घुमाव बनाते हैं।'),
        ),
        pairs(
          bi('Solids and their faces.', 'ठोस और उनके फलक।'),
          SOLIDS.map(s => [s.name, bi(`${s.faces} faces`, `${s.faces} फलक`)] as const),
        ),
        pairs(
          bi('The painted 3 × 3 × 3 cube: how many small cubes?', 'रंगा हुआ 3 × 3 × 3 घन: कितने छोटे घन?'),
          ([3, 2, 1, 0] as const).map(k => [bi(`${k} painted face${k === 1 ? '' : 's'}`, `${k} रंगे फलक`), num(pc[k])] as const),
          bi('8 corners, 12 edge middles, 6 face centres, 1 hidden middle.', '8 कोने, 12 किनारों के बीच, 6 फलकों के बीच, 1 छिपा बीच वाला।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Pick the word or number that fits.', 'सही शब्द या संख्या चुनो।'),
      rounds: [
        textFill(bi('Row 1: 1 under, 1 over. Row 2 starts with 1 ___.', 'पंक्ति 1: 1 नीचे, 1 ऊपर। पंक्ति 2 की शुरुआत 1 ___ से।'), bi('over', 'ऊपर'), [bi('under', 'नीचे')], bi('Row 2 does the opposite of row 1.', 'पंक्ति 2, पंक्ति 1 का उलटा करती है।'), 0),
        textFill(bi('Row 1: 2 over, 1 under, 2 over, ___', 'पंक्ति 1: 2 ऊपर, 1 नीचे, 2 ऊपर, ___'), bi('1 under', '1 नीचे'), [bi('2 under', '2 नीचे'), bi('1 over', '1 ऊपर')], bi('The rule repeats: 2 over, 1 under.', 'नियम दोहराता है: 2 ऊपर, 1 नीचे।'), 1),
        numFill(bi('___ squares fit around a point with no gap.', 'एक बिंदु के चारों ओर बिना रिक्त स्थान के ___ वर्ग आते हैं।'), fitAround(4), [5, 3], bi('Each corner of a square is a quarter turn: 4 quarters make a full turn.', 'वर्ग का हर कोना चौथाई घुमाव है: 4 चौथाई मिलकर पूरा घुमाव।'), 2),
        numFill(bi('___ equilateral triangles fit around a point.', 'एक बिंदु के चारों ओर ___ समबाहु त्रिभुज आते हैं।'), fitAround(3), [3, 5], bi('Each corner is one sixth of a full turn.', 'हर कोना पूरे घुमाव का छठा भाग है।'), 0),
        numFill(bi('An icosahedron has ___ faces.', 'विंशतिफलक के ___ फलक होते हैं।'), 20, [12, 30], bi('Icosa means twenty.', 'विंशति का अर्थ है बीस।'), 1),
        numFill(bi('A dodecahedron has ___ edges.', 'द्वादशफलक के ___ किनारे होते हैं।'), edgesOf(SOLIDS[1] ?? { faces: 0, faceSides: 0 }), [12, 60], bi('12 faces × 5 sides ÷ 2, since each edge is shared: 30.', '12 फलक × 5 भुजाएँ ÷ 2, क्योंकि हर किनारा साझा है: 30।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Think about sides, corners and gaps.', 'भुजाओं, कोनों और रिक्त स्थानों के बारे में सोचो।'),
      rounds: [
        tf(bi('Regular pentagons cover a floor with no gaps.', 'सम पंचभुज बिना रिक्त स्थान के फर्श ढक देते हैं।'), fitAround(5) > 0, bi('Three leave a gap, and a fourth does not fit.', 'तीन रखने पर रिक्त स्थान बचता है, चौथा नहीं आता।')),
        tf(bi('Equilateral triangles cover a floor with no gaps.', 'समबाहु त्रिभुज बिना रिक्त स्थान के फर्श ढक देते हैं।'), fitAround(3) > 0, bi('Six of them fit exactly around a point.', 'छह त्रिभुज एक बिंदु के चारों ओर ठीक आते हैं।')),
        tf(bi('Five squares fit around a point.', 'एक बिंदु के चारों ओर पाँच वर्ग आते हैं।'), fitAround(4) === 5, bi('Four squares already make a full turn.', 'चार वर्ग ही पूरा घुमाव बना देते हैं।')),
        tf(bi('A rectangle is a special parallelogram.', 'आयत एक विशेष समांतर चतुर्भुज है।'), true, bi('Its opposite sides are equal, and all its corners are right angles.', 'इसकी विपरीत भुजाएँ समान हैं और सभी कोने समकोण।')),
        tf(bi('An isosceles triangle has 2 equal angles.', 'समद्विबाहु त्रिभुज के 2 कोण समान होते हैं।'), true, bi('Fold it in half: the two base corners match.', 'आधा मोड़ो: नीचे के दोनों कोने मिल जाते हैं।')),
        tf(bi('A scalene triangle has two equal sides.', 'विषमबाहु त्रिभुज की दो भुजाएँ समान होती हैं।'), false, bi('A scalene triangle has no equal sides.', 'विषमबाहु त्रिभुज की कोई भुजा समान नहीं होती।')),
        tf(bi('In a kite, the opposite sides are equal.', 'पतंग में विपरीत भुजाएँ समान होती हैं।'), false, bi('In a kite the equal sides are next to each other.', 'पतंग में समान भुजाएँ पास-पास होती हैं।')),
        tf(bi('A square is a regular shape.', 'वर्ग एक सम आकृति है।'), true, bi('All its sides are equal, and so are its angles.', 'इसकी सभी भुजाएँ और सभी कोण समान हैं।')),
      ],
    },
    {
      id: 'c5-maths-ch7-sort',
      kind: 'sort',
      title: bi('Sort the shapes', 'आकृतियाँ छाँटो'),
      intro: bi('Put each card in the right bin.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        sorted(bi('Do they cover a floor with no gaps?', 'क्या ये बिना रिक्त स्थान के फर्श ढकते हैं?'), [bi('no gaps', 'रिक्त स्थान नहीं'), bi('gaps left', 'रिक्त स्थान बचता है')], [[POLY_NAME[3], POLY_NAME[4], POLY_NAME[6]].map(p => p ?? bi('', '')), [POLY_NAME[5] ?? bi('', ''), POLY_NAME[8] ?? bi('', ''), bi('circle', 'वृत्त')]], bi('Only shapes whose corners fill a full turn exactly leave no gap.', 'केवल वे आकृतियाँ जिनके कोने पूरा घुमाव ठीक भरते हैं, रिक्त स्थान नहीं छोड़तीं।')),
        sorted(
          bi('What kind of triangle? (side lengths in cm)', 'कौन-सा त्रिभुज? (भुजाएँ से.मी. में)'),
          [SHAPE_NAME.equilateral, SHAPE_NAME.isosceles, SHAPE_NAME.scalene],
          [
            [bi('4, 4, 4', '4, 4, 4'), bi('6, 6, 6', '6, 6, 6')],
            [bi('5, 5, 3', '5, 5, 3'), bi('7, 7, 2', '7, 7, 2')],
            [bi('3, 4, 5', '3, 4, 5'), bi('2, 3, 4', '2, 3, 4')],
          ],
          bi('Count how many sides are equal: 3, 2 or none.', 'गिनो कितनी भुजाएँ समान हैं: 3, 2 या कोई नहीं।'),
        ),
        sorted(bi('Is it a regular shape?', 'क्या यह सम आकृति है?'), [bi('regular', 'सम'), bi('not regular', 'सम नहीं')], [[SHAPE_NAME.square, SHAPE_NAME.equilateral, bi('regular hexagon', 'सम षट्भुज')], [SHAPE_NAME.rectangle, SHAPE_NAME.kite, SHAPE_NAME.isosceles]], bi('A regular shape has all sides equal and all angles equal.', 'सम आकृति की सभी भुजाएँ और सभी कोण समान होते हैं।')),
        sorted(bi('Are all the corners right angles?', 'क्या सभी कोने समकोण हैं?'), [bi('all right angles', 'सभी समकोण'), bi('not all', 'सभी नहीं')], [[SHAPE_NAME.square, SHAPE_NAME.rectangle], [SHAPE_NAME.rhombus, SHAPE_NAME.parallelogram, SHAPE_NAME.kite]], bi('Only squares and rectangles have a right angle at every corner.', 'केवल वर्ग और आयत के हर कोने पर समकोण होता है।')),
        sorted(bi('Which faces does the solid have?', 'ठोस के फलक कैसे हैं?'), [bi('triangle faces', 'त्रिभुज फलक'), bi('pentagon faces', 'पंचभुज फलक'), bi('square faces', 'वर्ग फलक')], [[SOLIDS[0]?.name ?? bi('', '')], [SOLIDS[1]?.name ?? bi('', '')], [SOLIDS[2]?.name ?? bi('', '')]], bi('Icosahedron: triangles. Dodecahedron: pentagons. Cube: squares.', 'विंशतिफलक: त्रिभुज। द्वादशफलक: पंचभुज। घन: वर्ग।')),
      ],
    },
    {
      id: 'c5-maths-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में रखो'),
      intro: bi('Arrange the cards from the smallest number to the biggest.', 'कार्डों को सबसे छोटी संख्या से सबसे बड़ी के क्रम में रखो।'),
      rounds: [
        ordered(bi('Fewest sides first.', 'सबसे कम भुजाएँ पहले।'), [3, 4, 5, 6, 8].map(n => (n === 4 ? bi('quadrilateral', 'चतुर्भुज') : (POLY_NAME[n] ?? bi('', '')))), bi('3, 4, 5, 6 and 8 sides.', '3, 4, 5, 6 और 8 भुजाएँ।')),
        ordered(bi('Fewest faces first.', 'सबसे कम फलक पहले।'), [SOLIDS[2], SOLIDS[1], SOLIDS[0]].map(s => s?.name ?? bi('', '')), bi('6, 12 and 20 faces.', '6, 12 और 20 फलक।')),
        ordered(bi('Fewest around a point first.', 'एक बिंदु के चारों ओर सबसे कम पहले।'), [6, 4, 3].map(fitName), bi('3 hexagons, 4 squares, 6 triangles.', '3 षट्भुज, 4 वर्ग, 6 त्रिभुज।')),
        ordered(bi('Painted cube: fewest small cubes first.', 'रंगा घन: सबसे कम छोटे घन पहले।'), ([0, 1, 3, 2] as const).map(k => bi(`${k} painted face${k === 1 ? '' : 's'}`, `${k} रंगे फलक`)), bi('1, 6, 8 and 12 small cubes.', '1, 6, 8 और 12 छोटे घन।')),
        ordered(
          bi('Fold a kite: first step first.', 'पतंग मोड़ो: पहला चरण पहले।'),
          [bi('Take a square sheet of paper', 'कागज़ का एक वर्गाकार टुकड़ा लो'), bi('Fold corner to corner, then open', 'कोने से कोने तक मोड़ो, फिर खोलो'), bi('Fold one side in to the crease', 'एक ओर को मोड़ की रेखा तक मोड़ो'), bi('Fold the other side in the same way', 'दूसरी ओर को भी वैसे ही मोड़ो')],
          bi('The crease down the middle guides both side folds.', 'बीच की मोड़ रेखा दोनों ओर के मोड़ों में मदद करती है।'),
        ),
      ],
    },
  ],
};
