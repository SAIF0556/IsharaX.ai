/**
 * Chapter games for Class 6 Mathematics, chapter 6: Perimeter and Area (परिमाप और क्षेत्रफल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch6-`.
 * Test: __tests__/chapterGames/class6/maths/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames, QuizRound } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';

const cm = (n: number): Bi => bi(`${n} cm`, `${n} सेमी`);
const sq = (n: number): Bi => bi(`${n} sq cm`, `${n} वर्ग सेमी`);

const perimeterRect = (l: number, b: number): number => 2 * (l + b);
const areaRect = (l: number, b: number): number => l * b;
const perimeterSquare = (s: number): number => 4 * s;
const areaSquare = (s: number): number => s * s;
const areaRightTriangle = (a: number, b: number): number => (a * b) / 2;

/** A quiz round whose right answer sits at position `pos` among the (distinct) wrong ones. */
function numQuiz(
  question: Bi,
  right: number,
  wrong: number[],
  fmt: (n: number) => Bi,
  pos: number,
  why: Bi,
  scene?: QuizRound['scene'],
): QuizRound {
  const vals = [...wrong];
  vals.splice(pos % (wrong.length + 1), 0, right);
  return { question, options: vals.map(fmt), answer: vals.indexOf(right), why, scene };
}

function rectDraw(d: Draw, l: number, b: number, unit: number): void {
  const w = l * unit;
  const h = b * unit;
  const x0 = 160 - w / 2;
  const y0 = 120 - h / 2;
  d.rect([x0, y0], [x0 + w, y0 + h], { role: 'primary' });
  d.text([160, y0 - 10], cm(l), { size: 14, at: 0.3 });
  d.text([x0 - 26, 124], cm(b), { size: 14, at: 0.5 });
}

function squareGridDraw(d: Draw, cols: number, rows: number, unit: number): void {
  const x0 = 160 - (cols * unit) / 2;
  const y0 = 120 - (rows * unit) / 2;
  for (let i = 0; i <= cols; i += 1) d.line([x0 + i * unit, y0], [x0 + i * unit, y0 + rows * unit], { role: 'primary' });
  for (let j = 0; j <= rows; j += 1) d.line([x0, y0 + j * unit], [x0 + cols * unit, y0 + j * unit], { role: 'primary' });
}

const R1 = { l: 12, b: 8 };
const R2 = { l: 9, b: 5 };
const S1 = 7;
const S2 = 6;
const T1 = { a: 6, b: 8 };
const GRID = { c: 5, r: 3 };

const quizRounds: QuizRound[] = [
  numQuiz(
    bi(`A rectangle is ${R1.l} cm long and ${R1.b} cm wide. What is its perimeter?`, `एक आयत ${R1.l} सेमी लंबा और ${R1.b} सेमी चौड़ा है। इसका परिमाप क्या है?`),
    perimeterRect(R1.l, R1.b),
    [areaRect(R1.l, R1.b), R1.l + R1.b, 2 * R1.l + R1.b],
    cm,
    1,
    bi('Perimeter = 2 × (length + breadth).', 'परिमाप = 2 × (लंबाई + चौड़ाई)।'),
    picture(d => rectDraw(d, R1.l, R1.b, 12)),
  ),
  numQuiz(
    bi(`What is the area of a rectangle ${R2.l} cm by ${R2.b} cm?`, `${R2.l} सेमी × ${R2.b} सेमी के आयत का क्षेत्रफल क्या है?`),
    areaRect(R2.l, R2.b),
    [perimeterRect(R2.l, R2.b), R2.l + R2.b, areaRect(R2.l, R2.b) + R2.l],
    sq,
    2,
    bi('Area = length × breadth.', 'क्षेत्रफल = लंबाई × चौड़ाई।'),
    picture(d => rectDraw(d, R2.l, R2.b, 14)),
  ),
  numQuiz(
    bi(`A square has side ${S1} cm. What is its perimeter?`, `एक वर्ग की भुजा ${S1} सेमी है। इसका परिमाप क्या है?`),
    perimeterSquare(S1),
    [areaSquare(S1), 2 * S1, 3 * S1],
    cm,
    0,
    bi('A square has 4 equal sides: 4 × side.', 'वर्ग की 4 भुजाएँ बराबर होती हैं: 4 × भुजा।'),
  ),
  numQuiz(
    bi(`A square has side ${S2} cm. What is its area?`, `एक वर्ग की भुजा ${S2} सेमी है। इसका क्षेत्रफल क्या है?`),
    areaSquare(S2),
    [perimeterSquare(S2), 2 * S2, areaSquare(S2) + S2],
    sq,
    3,
    bi('Area of a square = side × side.', 'वर्ग का क्षेत्रफल = भुजा × भुजा।'),
  ),
  numQuiz(
    bi(
      `A right triangle has the two short sides ${T1.a} cm and ${T1.b} cm. What is its area?`,
      `एक समकोण त्रिभुज की दो छोटी भुजाएँ ${T1.a} सेमी और ${T1.b} सेमी हैं। इसका क्षेत्रफल क्या है?`,
    ),
    areaRightTriangle(T1.a, T1.b),
    [T1.a * T1.b, T1.a + T1.b, T1.a * T1.b + T1.a],
    sq,
    1,
    bi('It is half of the rectangle: (6 × 8) ÷ 2.', 'यह आयत का आधा है: (6 × 8) ÷ 2।'),
    picture(d => {
      d.poly([[110, 170], [110, 170 - T1.b * 11], [110 + T1.a * 11, 170]], { role: 'primary' });
      d.text([84, 130], cm(T1.b), { size: 14, at: 0.4 });
      d.text([145, 190], cm(T1.a), { size: 14, at: 0.6 });
    }),
  ),
  numQuiz(
    bi(`How many unit squares cover a ${GRID.c} by ${GRID.r} grid?`, `${GRID.c} × ${GRID.r} की ग्रिड को कितने इकाई वर्ग ढकते हैं?`),
    GRID.c * GRID.r,
    [GRID.c + GRID.r, 2 * (GRID.c + GRID.r), GRID.c * GRID.r + GRID.c],
    n => bi(`${n} squares`, `${n} वर्ग`),
    2,
    bi('Count rows × columns.', 'पंक्तियाँ × स्तंभ गिनो।'),
    picture(d => squareGridDraw(d, GRID.c, GRID.r, 28)),
  ),
];

const tfRounds = [
  { s: bi('Perimeter is the distance around a closed shape.', 'परिमाप बंद आकृति की सीमा के चारों ओर की दूरी है।'), t: true, w: bi('Add all the sides to find it.', 'सभी भुजाओं को जोड़ने पर यह मिलता है।') },
  { s: bi('Area is measured in cm.', 'क्षेत्रफल सेमी में मापा जाता है।'), t: false, w: bi('Area is measured in square units, like sq cm.', 'क्षेत्रफल वर्ग इकाइयों में मापा जाता है, जैसे वर्ग सेमी।') },
  { s: bi('Opposite sides of a rectangle are equal.', 'आयत की आमने-सामने की भुजाएँ बराबर होती हैं।'), t: true, w: bi('So AB = CD and BC = DA.', 'इसलिए AB = CD और BC = DA।') },
  {
    s: bi(`A ${S1} cm square has area ${perimeterSquare(S1)} sq cm.`, `${S1} सेमी भुजा वाले वर्ग का क्षेत्रफल ${perimeterSquare(S1)} वर्ग सेमी है।`),
    t: false,
    w: bi(`${perimeterSquare(S1)} is the perimeter. The area is ${areaSquare(S1)} sq cm.`, `${perimeterSquare(S1)} तो परिमाप है। क्षेत्रफल ${areaSquare(S1)} वर्ग सेमी है।`),
  },
  { s: bi('A diagonal cuts a rectangle into two equal triangles.', 'विकर्ण आयत को दो बराबर त्रिभुजों में बाँटता है।'), t: true, w: bi('Each triangle has half the area.', 'हर त्रिभुज का क्षेत्रफल आधा होता है।') },
  { s: bi('Two shapes with the same perimeter always have the same area.', 'समान परिमाप वाली आकृतियों का क्षेत्रफल हमेशा समान होता है।'), t: false, w: bi('A 6 by 2 and a 4 by 4 shape: perimeter 16, area 12 and 16.', '6 × 2 और 4 × 4: परिमाप 16, क्षेत्रफल 12 और 16।') },
].map(r => ({ statement: r.s, isTrue: r.t, why: r.w }));

const fillRounds = [
  { s: bi('Perimeter of a rectangle = 2 × (length + ___).', 'आयत का परिमाप = 2 × (लंबाई + ___)।'), o: [bi('breadth', 'चौड़ाई'), bi('area', 'क्षेत्रफल')], a: 0, w: bi('Length and breadth are added, then doubled.', 'लंबाई और चौड़ाई जोड़कर दुगुना करते हैं।') },
  { s: bi('Area of a rectangle = length × ___.', 'आयत का क्षेत्रफल = लंबाई × ___।'), o: [bi('breadth', 'चौड़ाई'), bi('perimeter', 'परिमाप'), bi('diagonal', 'विकर्ण')], a: 0, w: bi('Multiply the two sides that meet.', 'मिलने वाली दो भुजाओं को गुणा करते हैं।') },
  { s: bi('Area is counted in ___ units.', 'क्षेत्रफल ___ इकाइयों में गिना जाता है।'), o: [bi('square', 'वर्ग'), bi('length', 'लंबाई'), bi('line', 'रेखा')], a: 0, w: bi('We count unit squares that cover the shape.', 'आकृति को ढकने वाले इकाई वर्ग गिने जाते हैं।') },
  { s: bi('A square with side 5 cm has perimeter ___.', 'भुजा 5 सेमी वाले वर्ग का परिमाप ___ है।'), o: [cm(perimeterSquare(5)), cm(areaSquare(5)), cm(10)], a: 0, w: bi('4 × 5 = 20 cm.', '4 × 5 = 20 सेमी।') },
  { s: bi('The area of a right triangle is ___ the rectangle.', 'समकोण त्रिभुज का क्षेत्रफल आयत का ___ होता है।'), o: [bi('half of', 'आधा'), bi('double', 'दुगुना'), bi('same as', 'बराबर')], a: 0, w: bi('Two such triangles make the rectangle.', 'ऐसे दो त्रिभुज मिलकर आयत बनाते हैं।') },
].map(r => ({ sentence: r.s, options: r.o, answer: r.a, why: r.w }));

const dims = [
  { l: 10, b: 2 },
  { l: 4, b: 3 },
  { l: 6, b: 5 },
  { l: 8, b: 9 },
];
const byArea = [...dims].sort((x, y) => areaRect(x.l, x.b) - areaRect(y.l, y.b));
const dimsText = (r: { l: number; b: number }): Bi => bi(`${r.l} × ${r.b}: ${areaRect(r.l, r.b)} sq cm`, `${r.l} × ${r.b}: ${areaRect(r.l, r.b)} वर्ग सेमी`);

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 6,
  topicId: 'class6.maths.6',
  games: [
    { id: 'maths-ch6-quiz', kind: 'quiz', title: bi('Perimeter and area quiz', 'परिमाप और क्षेत्रफल प्रश्नोत्तरी'), rounds: quizRounds },
    { id: 'maths-ch6-true-false', kind: 'true_false', title: bi('True or false: perimeter and area', 'सही या गलत: परिमाप और क्षेत्रफल'), rounds: tfRounds },
    { id: 'maths-ch6-fill', kind: 'fill_blank', title: bi('Fill in the formula', 'सूत्र में खाली जगह भरो'), rounds: fillRounds },
    {
      id: 'maths-ch6-match',
      kind: 'match',
      title: bi('Match the shape and its formula', 'आकृति और सूत्र मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the perimeter formulas.', 'परिमाप के सूत्र मिलाओ।'),
          pairs: [
            { left: bi('Rectangle', 'आयत'), right: bi('2 × (l + b)', '2 × (लं + चौ)') },
            { left: bi('Square', 'वर्ग'), right: bi('4 × side', '4 × भुजा') },
            { left: bi('Triangle', 'त्रिभुज'), right: bi('sum of 3 sides', 'तीनों भुजाओं का योग') },
          ],
        },
        {
          prompt: bi('Match the area formulas.', 'क्षेत्रफल के सूत्र मिलाओ।'),
          pairs: [
            { left: bi('Rectangle', 'आयत'), right: bi('length × breadth', 'लंबाई × चौड़ाई') },
            { left: bi('Square', 'वर्ग'), right: bi('side × side', 'भुजा × भुजा') },
            { left: bi('Right triangle', 'समकोण त्रिभुज'), right: bi('half of rectangle', 'आयत का आधा') },
          ],
        },
        {
          prompt: bi('Match the side to its perimeter.', 'भुजा और परिमाप मिलाओ।'),
          pairs: [3, 5, 8].map(s => ({ left: bi(`Square, side ${s} cm`, `वर्ग, भुजा ${s} सेमी`), right: cm(perimeterSquare(s)) })),
        },
        {
          prompt: bi('Match the square to its area.', 'वर्ग और क्षेत्रफल मिलाओ।'),
          pairs: [3, 4, 9].map(s => ({ left: bi(`Square, side ${s} cm`, `वर्ग, भुजा ${s} सेमी`), right: sq(areaSquare(s)) })),
        },
        {
          prompt: bi('Match the rectangle to its area.', 'आयत और क्षेत्रफल मिलाओ।'),
          pairs: [{ l: 2, b: 7 }, { l: 3, b: 6 }, { l: 4, b: 5 }].map(r => ({ left: bi(`${r.l} cm by ${r.b} cm`, `${r.l} सेमी × ${r.b} सेमी`), right: sq(areaRect(r.l, r.b)) })).slice(0, 2).concat([{ left: bi('5 cm by 5 cm', '5 सेमी × 5 सेमी'), right: sq(areaRect(5, 5)) }]),
        },
      ],
    },
    {
      id: 'maths-ch6-sort',
      kind: 'sort',
      title: bi('Perimeter or area?', 'परिमाप या क्षेत्रफल?'),
      rounds: [
        {
          prompt: bi('Which one do we need?', 'हमें कौन-सा चाहिए?'),
          bins: [bi('Perimeter', 'परिमाप'), bi('Area', 'क्षेत्रफल')],
          items: [
            { text: bi('A fence around a field', 'खेत के चारों ओर बाड़'), bin: 0 },
            { text: bi('Tiles for a floor', 'फर्श पर टाइलें'), bin: 1 },
            { text: bi('A lace around a cloth', 'कपड़े के चारों ओर लेस'), bin: 0 },
            { text: bi('Paint for a wall', 'दीवार पर रंग'), bin: 1 },
          ],
        },
        {
          prompt: bi('Perimeter (cm) or area (sq cm)?', 'परिमाप (सेमी) या क्षेत्रफल (वर्ग सेमी)?'),
          bins: [bi('Perimeter', 'परिमाप'), bi('Area', 'क्षेत्रफल')],
          items: [
            { text: bi('Walk once round a park', 'पार्क का एक चक्कर'), bin: 0 },
            { text: bi('Grass covering a park', 'पार्क को ढकती घास'), bin: 1 },
            { text: bi('Border of a book cover', 'किताब के कवर की किनारी'), bin: 0 },
            { text: bi('Paper to cover a book', 'किताब ढकने का कागज'), bin: 1 },
            { text: bi('Wire around a board', 'बोर्ड के चारों ओर तार'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort by the unit used.', 'प्रयोग हुई इकाई से बाँटो।'),
          bins: [bi('cm, m', 'सेमी, मी'), bi('sq cm, sq m', 'वर्ग सेमी, वर्ग मी')],
          items: [
            { text: bi('Perimeter of a square', 'वर्ग का परिमाप'), bin: 0 },
            { text: bi('Area of a square', 'वर्ग का क्षेत्रफल'), bin: 1 },
            { text: bi('Length of a rope', 'रस्सी की लंबाई'), bin: 0 },
            { text: bi('Size of a carpet', 'कालीन का क्षेत्रफल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which shape formula?', 'किस आकृति का सूत्र?'),
          bins: [bi('Rectangle', 'आयत'), bi('Square', 'वर्ग')],
          items: [
            { text: bi('2 × (l + b)', '2 × (लं + चौ)'), bin: 0 },
            { text: bi('4 × side', '4 × भुजा'), bin: 1 },
            { text: bi('side × side', 'भुजा × भुजा'), bin: 1 },
            { text: bi('length × breadth', 'लंबाई × चौड़ाई'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort the statements.', 'कथनों को बाँटो।'),
          bins: [bi('About perimeter', 'परिमाप के बारे में'), bi('About area', 'क्षेत्रफल के बारे में')],
          items: [
            { text: bi('Add all sides', 'सभी भुजाएँ जोड़ो'), bin: 0 },
            { text: bi('Count unit squares', 'इकाई वर्ग गिनो'), bin: 1 },
            { text: bi('Distance round the edge', 'किनारे के चारों ओर की दूरी'), bin: 0 },
            { text: bi('Space inside the shape', 'आकृति के अंदर की जगह'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'maths-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Rectangles from smallest area to biggest.', 'आयतों को छोटे से बड़े क्षेत्रफल के क्रम में लगाओ।'),
          items: byArea.map(dimsText),
          why: bi('Multiply length × breadth and compare.', 'लंबाई × चौड़ाई निकालकर तुलना करो।'),
        },
        {
          prompt: bi('Squares from smallest perimeter to biggest.', 'वर्गों को छोटे से बड़े परिमाप के क्रम में लगाओ।'),
          items: [2, 5, 7, 11].map(s => bi(`Side ${s} cm: ${perimeterSquare(s)} cm`, `भुजा ${s} सेमी: ${perimeterSquare(s)} सेमी`)),
        },
        {
          prompt: bi('Steps to find the perimeter of a rectangle.', 'आयत का परिमाप निकालने के चरण।'),
          items: [bi('Read length and breadth', 'लंबाई और चौड़ाई पढ़ो'), bi('Add them', 'दोनों जोड़ो'), bi('Multiply by 2', '2 से गुणा करो'), bi('Write the unit (cm)', 'इकाई (सेमी) लिखो')],
        },
        {
          prompt: bi('Steps to find the area of a rectangle.', 'आयत का क्षेत्रफल निकालने के चरण।'),
          items: [bi('Read length and breadth', 'लंबाई और चौड़ाई पढ़ो'), bi('Multiply them', 'दोनों का गुणा करो'), bi('Write the unit (sq cm)', 'इकाई (वर्ग सेमी) लिखो')],
        },
        {
          prompt: bi('Squares from smallest area to biggest.', 'वर्गों को छोटे से बड़े क्षेत्रफल के क्रम में लगाओ।'),
          items: [3, 4, 6, 9].map(s => bi(`Side ${s} cm: ${areaSquare(s)} sq cm`, `भुजा ${s} सेमी: ${areaSquare(s)} वर्ग सेमी`)),
        },
      ],
    },
  ],
};
