/**
 * Chapter games for Class 5 Maths, chapter 11: Grandmother’s Quilt (दादी माँ की रजाई). Book: Maths Mela, eemm111.pdf / ehmm111.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch11-`.
 * Test: __tests__/chapterGames/class5/maths/ch11.test.ts.
 *
 * Every area and perimeter is computed from the sizes; the book's own numbers come from the lesson file.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { fillNum, matchRound, orderRound, quizNum, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import { group } from '@/lineart/geometry';
import { ABC, DESK, FIELD, GARDEN, PATCH, SQUARE, area, gardenBreadth, perimeter, quiltBorder } from '@/lineart/lessons/class5/maths/ch11';

type LB = readonly [number, number];
const dims = (l: number, b: number): Bi => bi(`${l} cm × ${b} cm`, `${l} से.मी. × ${b} से.मी.`);
const sq = (x: number): Bi => bi(`${group(x)} square cm`, `${group(x)} वर्ग से.मी.`);

/** A rectangle drawn with its two sides written on it, for quiz pictures. */
const rectScene = (l: number, b: number) =>
  picture(d => {
    const k = Math.min(200 / l, 120 / b, 24);
    const w = l * k;
    const h = b * k;
    const x = 160 - w / 2;
    const y = 110 - h / 2;
    d.rect([x, y], [x + w, y + h], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2.5, at: 0.2 });
    if (k >= 10) {
      for (let c = 1; c < l; c++) d.line([x + c * k, y], [x + c * k, y + h], { role: 'grid', stroke: 1, at: 0.3 });
      for (let r = 1; r < b; r++) d.line([x, y + r * k], [x + w, y + r * k], { role: 'grid', stroke: 1, at: 0.3 });
    }
    d.text([160, y - 10], `${l} cm`, { size: 15, at: 0.4 });
    d.text([x - 10, 115], `${b} cm`, { size: 15, anchor: 'end', at: 0.5 });
  });

export const AREA_QUIZ: readonly LB[] = [
  [PATCH.l, PATCH.b],
  [SQUARE, SQUARE],
  [8, 3],
  [7, 2],
  [9, 6],
  [12, 5],
];
export const PERIM_QUIZ: readonly LB[] = [
  [PATCH.l, PATCH.b],
  [SQUARE, SQUARE],
  [8, 5],
  [10, 3],
  [7, 4],
  [12, 1],
];
export const MATCH_SETS: ReadonlyArray<readonly LB[]> = [
  [
    [3, 4],
    [2, 4],
    [2, 5],
  ],
  [
    [6, 4],
    [5, 5],
    [7, 3],
    [9, 2],
  ],
  [
    [8, 6],
    [7, 7],
    [10, 4],
  ],
  [
    [12, 3],
    [11, 2],
    [9, 9],
    [6, 5],
  ],
  [
    [15, 10],
    [20, 5],
    [8, 8],
  ],
];

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 11,
  topicId: 'class5.maths.11',
  games: [
    {
      id: 'c5-maths-ch11-area',
      kind: 'quiz',
      title: bi('Find the area', 'क्षेत्रफल ज्ञात करो'),
      intro: bi('Area = length × breadth.', 'क्षेत्रफल = लंबाई × चौड़ाई।'),
      rounds: AREA_QUIZ.map(([l, b], i) =>
        quizNum(
          bi(`What is the area of this ${l} cm by ${b} cm shape, in square cm?`, `${l} से.मी. × ${b} से.मी. की इस आकृति का क्षेत्रफल कितने वर्ग से.मी. है?`),
          area(l, b),
          [perimeter(l, b), l + b, area(l, b) + l],
          bi(`${l} × ${b} = ${area(l, b)} square cm.`, `${l} × ${b} = ${area(l, b)} वर्ग से.मी.।`),
          i,
          rectScene(l, b),
        ),
      ),
    },
    {
      id: 'c5-maths-ch11-perimeter',
      kind: 'quiz',
      title: bi('Find the perimeter', 'परिमिति ज्ञात करो'),
      intro: bi('Add all the sides: 2 × length + 2 × breadth.', 'सभी भुजाएँ जोड़ो: 2 × लंबाई + 2 × चौड़ाई।'),
      rounds: PERIM_QUIZ.map(([l, b], i) =>
        quizNum(
          bi(`What is the perimeter of this ${l} cm by ${b} cm shape, in cm?`, `${l} से.मी. × ${b} से.मी. की इस आकृति की परिमिति कितने से.मी. है?`),
          perimeter(l, b),
          [l + b, area(l, b), perimeter(l, b) - 2],
          bi(`${l} + ${b} + ${l} + ${b} = ${perimeter(l, b)} cm.`, `${l} + ${b} + ${l} + ${b} = ${perimeter(l, b)} से.मी.।`),
          i + 1,
          rectScene(l, b),
        ),
      ),
    },
    {
      id: 'c5-maths-ch11-match',
      kind: 'match',
      title: bi('Match the rectangle to its area', 'आयत को उसके क्षेत्रफल से मिलाओ'),
      rounds: MATCH_SETS.map(set =>
        matchRound(
          bi('Multiply length by breadth.', 'लंबाई को चौड़ाई से गुणा करो।'),
          set.map(([l, b]) => [dims(l, b), sq(area(l, b))] as const),
        ),
      ),
    },
    {
      id: 'c5-maths-ch11-sort',
      kind: 'sort',
      title: bi('Area or perimeter?', 'क्षेत्रफल या परिमिति?'),
      rounds: [
        sortRound(
          bi('Sort by area.', 'क्षेत्रफल के अनुसार छाँटो।'),
          [sq(12), sq(24)],
          [
            [dims(3, 4), dims(6, 2), dims(12, 1)],
            [dims(6, 4), dims(8, 3), dims(12, 2)],
          ],
          bi('Different shapes can have the same area.', 'अलग आकृतियों का क्षेत्रफल समान हो सकता है।'),
        ),
        sortRound(
          bi('Sort by perimeter.', 'परिमिति के अनुसार छाँटो।'),
          [bi('perimeter 12 cm', 'परिमिति 12 से.मी.'), bi('perimeter 20 cm', 'परिमिति 20 से.मी.')],
          [
            [dims(5, 1), dims(4, 2), dims(3, 3)],
            [dims(6, 4), dims(5, 5), dims(7, 3)],
          ],
          bi('Same perimeter, yet the areas are different.', 'परिमिति समान है, फिर भी क्षेत्रफल अलग हैं।'),
        ),
        sortRound(
          bi('Do these tiles cover a table with no gaps?', 'क्या ये टाइलें मेज को बिना रिक्त स्थान के ढकती हैं?'),
          [bi('no gaps', 'रिक्त स्थान नहीं'), bi('leaves gaps', 'रिक्त स्थान बचते हैं')],
          [
            [bi('squares', 'वर्ग'), bi('rectangles', 'आयत'), bi('equal triangles', 'समान त्रिभुज')],
            [bi('circles', 'वृत्त'), bi('ovals', 'अंडाकार')],
          ],
          bi('Round shapes cannot fit edge to edge.', 'गोल आकृतियाँ किनारे से किनारा नहीं मिला पातीं।'),
        ),
        sortRound(
          bi('Do you need the area or the perimeter?', 'क्षेत्रफल चाहिए या परिमिति?'),
          [bi('area', 'क्षेत्रफल'), bi('perimeter', 'परिमिति')],
          [
            [bi('tiles to cover a floor', 'फ़र्श ढकने की टाइलें'), bi('grass to cover a garden', 'उद्यान ढकने की घास'), bi('cloth for a table top', 'मेज की सतह का कपड़ा')],
            [bi('lace round a quilt', 'रजाई के चारों ओर फीता'), bi('a fence round a field', 'खेत के चारों ओर बाड़'), bi('a frame round a photo', 'फ़ोटो के चारों ओर फ़्रेम')],
          ],
          bi('Covering a surface is area. Going round the border is perimeter.', 'सतह ढकना क्षेत्रफल है। किनारे के चारों ओर जाना परिमिति है।'),
        ),
        sortRound(
          bi('Sort by area.', 'क्षेत्रफल के अनुसार छाँटो।'),
          [sq(16), sq(36)],
          [
            [dims(4, 4), dims(8, 2), dims(16, 1)],
            [dims(6, 6), dims(9, 4), dims(12, 3)],
          ],
        ),
      ],
    },
    {
      id: 'c5-maths-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: area and perimeter', 'सही या गलत: क्षेत्रफल और परिमिति'),
      rounds: [
        trueFalse(bi('A bigger area always means a bigger perimeter.', 'बड़े क्षेत्रफल का मतलब हमेशा बड़ी परिमिति है।'), false, bi(`5 × 1 and 3 × 3 both have perimeter ${perimeter(5, 1)}, but areas 5 and 9.`, `5 × 1 और 3 × 3 दोनों की परिमिति ${perimeter(5, 1)} है, पर क्षेत्रफल 5 और 9।`)),
        trueFalse(bi('Circles can cover a table top with no gaps.', 'वृत्त मेज की सतह को बिना रिक्त स्थान के ढक सकते हैं।'), false, bi('Circles always leave gaps between them.', 'वृत्तों के बीच हमेशा रिक्त स्थान बचता है।')),
        trueFalse(bi(`A square with 5 cm sides has a perimeter of ${4 * SQUARE} cm.`, `5 से.मी. भुजा वाले वर्ग की परिमिति ${4 * SQUARE} से.मी. है।`), true, bi('4 × 5 = 20 cm.', '4 × 5 = 20 से.मी.।')),
        trueFalse(bi(`Rectangle A (3 by 4) has a bigger area than C (2 by 5).`, `आयत क (3 × 4) का क्षेत्रफल ग (2 × 5) से अधिक है।`), area(ABC[0].cols, ABC[0].rows) > area(ABC[2].cols, ABC[2].rows), bi('A covers 12 squares and C covers 10.', 'क 12 वर्ग ढकता है और ग 10।')),
        trueFalse(bi(`A field 42 m by 34 m has an area of ${group(area(FIELD.l, FIELD.b))} square m.`, `42 मी. × 34 मी. के खेत का क्षेत्रफल ${group(area(FIELD.l, FIELD.b))} वर्ग मी. है।`), true, bi('42 × 34 = 1,428.', '42 × 34 = 1,428।')),
        trueFalse(bi('Opposite sides of a rectangle are equal.', 'आयत की आमने-सामने की भुजाएँ बराबर होती हैं।'), true, bi('That is why perimeter = 2 × length + 2 × breadth.', 'इसीलिए परिमिति = 2 × लंबाई + 2 × चौड़ाई।')),
        trueFalse(bi('Two rectangles with the same area always have the same perimeter.', 'समान क्षेत्रफल वाले दो आयतों की परिमिति हमेशा समान होती है।'), false, bi(`3 × 4 and 6 × 2 both have area 12, but perimeters ${perimeter(3, 4)} and ${perimeter(6, 2)}.`, `3 × 4 और 6 × 2 दोनों का क्षेत्रफल 12, पर परिमितियाँ ${perimeter(3, 4)} और ${perimeter(6, 2)}।`)),
      ],
    },
    {
      id: 'c5-maths-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the numbers', 'संख्याएँ भरो'),
      rounds: [
        fillNum(bi('A quilt 15 units by 10 units has a border of ___ units.', '15 × 10 इकाई की रजाई का किनारा ___ इकाई है।'), quiltBorder, [25, 150, 40], bi('15 + 10 + 15 + 10 = 50.', '15 + 10 + 15 + 10 = 50।'), 0),
        fillNum(bi(`${PATCH.b} rows of ${PATCH.l} patches make ___ patches.`, `${PATCH.l} टुकड़ों की ${PATCH.b} पंक्तियों में ___ टुकड़े हैं।`), area(PATCH.l, PATCH.b), [10, 20, 46], bi('6 × 4 = 24.', '6 × 4 = 24।'), 1),
        fillNum(bi(`A garden of ${GARDEN.area} square m is ${GARDEN.l} m long, so it is ___ m wide.`, `${GARDEN.area} वर्ग मी. का उद्यान ${GARDEN.l} मी. लंबा है, तो वह ___ मी. चौड़ा है।`), gardenBreadth, [48, 8, 80], bi('64 ÷ 16 = 4, because 16 × 4 = 64.', '64 ÷ 16 = 4, क्योंकि 16 × 4 = 64।'), 2),
        fillNum(bi(`The ${DESK.cols} by ${DESK.rows} desk needs ___ unit squares.`, `${DESK.cols} × ${DESK.rows} की मेज को ___ इकाई वर्ग चाहिए।`), area(DESK.cols, DESK.rows), [15, 30, 108], bi('9 × 6 = 54.', '9 × 6 = 54।'), 0),
        fillNum(bi('A five-sided shape with all sides 4 cm has a perimeter of ___ cm.', 'सभी भुजाएँ 4 से.मी. वाली पाँच भुजाओं की आकृति की परिमिति ___ से.मी. है।'), 20, [9, 16, 25], bi('5 × 4 = 20 cm.', '5 × 4 = 20 से.मी.।'), 1),
        fillNum(bi('A square with 5 cm sides has an area of ___ square cm.', '5 से.मी. भुजा वाले वर्ग का क्षेत्रफल ___ वर्ग से.मी. है।'), SQUARE * SQUARE, [20, 10, 30], bi('5 × 5 = 25.', '5 × 5 = 25।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch11-order',
      kind: 'order',
      title: bi('Smallest to largest', 'सबसे छोटे से सबसे बड़ा'),
      rounds: [
        orderRound(
          bi('Rectangles A, B, C by area, smallest first.', 'आयत क, ख, ग को क्षेत्रफल के क्रम में, सबसे छोटा पहले।'),
          [...ABC].sort((p, q) => area(p.cols, p.rows) - area(q.cols, q.rows)).map(r => bi(`${r.name.en} (${r.cols} by ${r.rows})`, `${r.name.hi} (${r.cols} × ${r.rows})`)),
          bi('B is 8, C is 10 and A is 12 squares.', 'ख 8, ग 10 और क 12 वर्ग है।'),
        ),
        orderRound(
          bi('Same area 12: smallest perimeter first.', 'क्षेत्रफल 12: सबसे कम परिमिति पहले।'),
          ([[4, 3], [6, 2], [12, 1]] as const).map(([l, b]) => dims(l, b)),
          bi('Perimeters 14, 16 and 26 cm.', 'परिमितियाँ 14, 16 और 26 से.मी.।'),
        ),
        orderRound(bi('Steps to find the area of a rectangle.', 'आयत का क्षेत्रफल ज्ञात करने के चरण।'), [bi('Measure the length', 'लंबाई मापो'), bi('Measure the breadth', 'चौड़ाई मापो'), bi('Multiply length by breadth', 'लंबाई को चौड़ाई से गुणा करो'), bi('Write the answer in square units', 'उत्तर वर्ग इकाइयों में लिखो')]),
        orderRound(
          bi('By area, smallest first.', 'क्षेत्रफल के क्रम में, सबसे छोटा पहले।'),
          ([[7, 2], [5, 5], [8, 4], [6, 6]] as const)
            .slice()
            .sort((p, q) => area(p[0], p[1]) - area(q[0], q[1]))
            .map(([l, b]) => dims(l, b)),
          bi('Areas 14, 25, 32 and 36 square cm.', 'क्षेत्रफल 14, 25, 32 और 36 वर्ग से.मी.।'),
        ),
        orderRound(bi('Steps of the tile game.', 'टाइल के खेल के चरण।'), [bi('Roll the die', 'पासा फेंको'), bi('Pick that many tiles', 'उतनी टाइलें उठाओ'), bi('Add them to the shape', 'उन्हें आकृति में जोड़ो'), bi('Count the perimeter', 'परिमिति गिनो')]),
      ],
    },
  ],
};
