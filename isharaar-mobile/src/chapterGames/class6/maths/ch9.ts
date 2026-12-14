/**
 * Chapter games for Class 6 Mathematics, chapter 9: Symmetry (सममिति).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch9-`.
 * Test: __tests__/chapterGames/class6/maths/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames, QuizRound } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';

interface Shape {
  en: string;
  hi: string;
  /** Number of lines of symmetry. */
  lines: number;
  /** Regular polygon with this many sides, when it is one. */
  sides?: number;
}

const SHAPES: Record<string, Shape> = {
  scalene: { en: 'Scalene triangle', hi: 'विषमबाहु त्रिभुज', lines: 0 },
  isosceles: { en: 'Isosceles triangle', hi: 'समद्विबाहु त्रिभुज', lines: 1 },
  rectangle: { en: 'Rectangle (not a square)', hi: 'आयत (वर्ग नहीं)', lines: 2 },
  equilateral: { en: 'Equilateral triangle', hi: 'समबाहु त्रिभुज', lines: 3, sides: 3 },
  square: { en: 'Square', hi: 'वर्ग', lines: 4, sides: 4 },
  pentagon: { en: 'Regular pentagon', hi: 'सम पंचभुज', lines: 5, sides: 5 },
  hexagon: { en: 'Regular hexagon', hi: 'सम षट्भुज', lines: 6, sides: 6 },
};

const name = (k: string): Bi => bi(SHAPES[k]!.en, SHAPES[k]!.hi);
const linesOf = (k: string): number => SHAPES[k]!.lines;
const count = (n: number): Bi => bi(`${n}`, `${n}`);

function quiz(question: Bi, right: Bi, wrong: Bi[], pos: number, why: Bi, scene?: QuizRound['scene']): QuizRound {
  const options = [...wrong];
  options.splice(pos % (wrong.length + 1), 0, right);
  return { question, options, answer: options.indexOf(right), why, scene };
}

/** Regular polygon outline with its lines of symmetry as dashed lines. */
function polygonDraw(d: Draw, n: number): void {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < n; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    pts.push([160 + 70 * Math.cos(a), 120 + 70 * Math.sin(a)]);
  }
  d.poly(pts, { role: 'primary' });
}

const manyLines = (k: string, pos: number, scene?: QuizRound['scene']): QuizRound => {
  const n = linesOf(k);
  return quiz(
    bi(`How many lines of symmetry does a ${SHAPES[k]!.en.toLowerCase()} have?`, `${SHAPES[k]!.hi} में सममिति की कितनी रेखाएँ होती हैं?`),
    count(n),
    [count(n + 1), count(n + 2), count(n + 3)],
    pos,
    bi(`Its lines of symmetry: ${n}.`, `इसकी सममिति की रेखाएँ: ${n}।`),
    scene,
  );
};

const quizRounds: QuizRound[] = [
  manyLines('square', 1, picture(d => polygonDraw(d, 4))),
  manyLines('equilateral', 2, picture(d => polygonDraw(d, 3))),
  manyLines('rectangle', 0, picture(d => d.rect([80, 80], [240, 160], { role: 'primary' }))),
  manyLines('pentagon', 3, picture(d => polygonDraw(d, 5))),
  manyLines('isosceles', 1),
  manyLines('hexagon', 2, picture(d => polygonDraw(d, 6))),
];

const tfRounds = [
  { s: bi('A line of symmetry splits a shape into two matching halves.', 'सममिति की रेखा आकृति को दो मेल खाते भागों में बाँटती है।'), t: true, w: bi('Folding on the line makes the halves cover each other.', 'रेखा पर मोड़ने पर दोनों भाग एक दूसरे को ढक लेते हैं।') },
  { s: bi('A diagonal of a rectangle is a line of symmetry.', 'आयत का विकर्ण सममिति की रेखा है।'), t: false, w: bi('Folding on the diagonal, the halves do not match.', 'विकर्ण पर मोड़ने पर दोनों भाग मेल नहीं खाते।') },
  { s: bi(`A square has ${linesOf('square')} lines of symmetry.`, `वर्ग में सममिति की ${linesOf('square')} रेखाएँ होती हैं।`), t: true, w: bi('2 through the sides and 2 along the diagonals.', '2 भुजाओं के मध्य से और 2 विकर्णों के अनुदिश।') },
  { s: bi('A regular polygon has as many lines of symmetry as sides.', 'सम बहुभुज में जितनी भुजाएँ, उतनी सममिति की रेखाएँ होती हैं।'), t: true, w: bi('Triangle 3, square 4, pentagon 5.', 'त्रिभुज 3, वर्ग 4, पंचभुज 5।') },
  { s: bi('A scalene triangle has one line of symmetry.', 'विषमबाहु त्रिभुज में सममिति की एक रेखा होती है।'), t: false, w: bi('All its sides differ, so it has none.', 'इसकी सभी भुजाएँ भिन्न हैं, इसलिए कोई रेखा नहीं।') },
  { s: bi('A circle has many lines of symmetry.', 'वृत्त में सममिति की अनेक रेखाएँ होती हैं।'), t: true, w: bi('Every line through the centre works.', 'केंद्र से होकर जाने वाली हर रेखा काम करती है।') },
].map(r => ({ statement: r.s, isTrue: r.t, why: r.w }));

const fillRounds = [
  { s: bi('The image in a mirror is called a ___.', 'दर्पण में दिखने वाली छवि ___ कहलाती है।'), o: [bi('reflection', 'प्रतिबिंब'), bi('diagonal', 'विकर्ण'), bi('arc', 'चाप')], a: 0, w: bi('A mirror line gives the reflection.', 'दर्पण रेखा प्रतिबिंब बनाती है।') },
  { s: bi('Folding on a line of symmetry, the two halves ___.', 'सममिति की रेखा पर मोड़ने पर दोनों भाग ___।'), o: [bi('cover each other', 'एक दूसरे को ढक लेते हैं'), bi('do not match', 'मेल नहीं खाते')], a: 0, w: bi('That is what symmetry means.', 'यही सममिति है।') },
  { s: bi(`An equilateral triangle has ___ lines of symmetry.`, `समबाहु त्रिभुज में सममिति की ___ रेखाएँ होती हैं।`), o: [count(linesOf('equilateral')), count(1), count(linesOf('square'))], a: 0, w: bi('3 sides, 3 lines.', '3 भुजाएँ, 3 रेखाएँ।') },
  { s: bi(`A rectangle (not a square) has ___ lines of symmetry.`, `आयत (वर्ग नहीं) में सममिति की ___ रेखाएँ होती हैं।`), o: [count(linesOf('rectangle')), count(linesOf('square')), count(1)], a: 0, w: bi('Only the two lines through mid-points of sides.', 'केवल भुजाओं के मध्य बिंदुओं से जाने वाली दो रेखाएँ।') },
  { s: bi('Turning a square by 90° gives the ___ square.', 'वर्ग को 90° घुमाने पर ___ वर्ग मिलता है।'), o: [bi('same', 'वही'), bi('different', 'अलग')], a: 0, w: bi('A square looks the same after every quarter turn.', 'हर चौथाई चक्कर पर वर्ग वैसा ही दिखता है।') },
].map(r => ({ sentence: r.s, options: r.o, answer: r.a, why: r.w }));

const keysByLines = (): string[] => Object.keys(SHAPES).sort((a, b) => linesOf(a) - linesOf(b));
const bin3 = [bi('No line', 'कोई रेखा नहीं'), bi('One line', 'एक रेखा'), bi('More than one', 'एक से अधिक')];
const binOf = (k: string): number => Math.min(linesOf(k), 2);
const sortOf = (keys: string[]): Array<{ text: Bi; bin: number }> => keys.map(k => ({ text: name(k), bin: binOf(k) }));

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 9,
  topicId: 'class6.maths.9',
  games: [
    { id: 'maths-ch9-quiz', kind: 'quiz', title: bi('Lines of symmetry quiz', 'सममिति की रेखाएँ प्रश्नोत्तरी'), rounds: quizRounds },
    { id: 'maths-ch9-true-false', kind: 'true_false', title: bi('True or false: symmetry', 'सही या गलत: सममिति'), rounds: tfRounds },
    { id: 'maths-ch9-fill', kind: 'fill_blank', title: bi('Fill in the blank: symmetry', 'खाली जगह भरो: सममिति'), rounds: fillRounds },
    {
      id: 'maths-ch9-match',
      kind: 'match',
      title: bi('Match the shape and its lines', 'आकृति और रेखाएँ मिलाओ'),
      rounds: [
        { prompt: bi('Match the shape to its lines of symmetry.', 'आकृति को सममिति की रेखाओं से मिलाओ।'), pairs: ['isosceles', 'rectangle', 'square'].map(k => ({ left: name(k), right: count(linesOf(k)) })) },
        { prompt: bi('Match the shape to its lines of symmetry.', 'आकृति को सममिति की रेखाओं से मिलाओ।'), pairs: ['equilateral', 'pentagon', 'hexagon', 'scalene'].map(k => ({ left: name(k), right: count(linesOf(k)) })) },
        {
          prompt: bi('Match the words.', 'शब्द मिलाओ।'),
          pairs: [
            { left: bi('Line of symmetry', 'सममिति की रेखा'), right: bi('Halves cover each other', 'दोनों भाग ढक लेते हैं') },
            { left: bi('Reflection', 'प्रतिबिंब'), right: bi('Image in a mirror', 'दर्पण में छवि') },
            { left: bi('Diagonal of a rectangle', 'आयत का विकर्ण'), right: bi('Not a line of symmetry', 'सममिति की रेखा नहीं') },
          ],
        },
        {
          prompt: bi('Match the regular polygon to its sides.', 'सम बहुभुज को भुजाओं से मिलाओ।'),
          pairs: ['equilateral', 'square', 'pentagon', 'hexagon'].map(k => ({ left: name(k), right: bi(`${SHAPES[k]!.sides} sides`, `${SHAPES[k]!.sides} भुजाएँ`) })),
        },
        {
          prompt: bi('Match the turn to the result.', 'घुमाव को परिणाम से मिलाओ।'),
          pairs: [
            { left: bi('Square, turn 90°', 'वर्ग, 90° घुमाना'), right: bi('Looks the same', 'वैसा ही दिखता है') },
            { left: bi('Circle, any turn', 'वृत्त, कोई भी घुमाव'), right: bi('Same circle', 'वही वृत्त') },
            { left: bi('Scalene triangle, turn 90°', 'विषमबाहु त्रिभुज, 90° घुमाना'), right: bi('Looks different', 'अलग दिखता है') },
          ],
        },
      ],
    },
    {
      id: 'maths-ch9-sort',
      kind: 'sort',
      title: bi('How many lines?', 'कितनी रेखाएँ?'),
      rounds: [
        { prompt: bi('Sort the shapes.', 'आकृतियों को बाँटो।'), bins: bin3, items: sortOf(['scalene', 'isosceles', 'square', 'hexagon']) },
        { prompt: bi('Sort the shapes.', 'आकृतियों को बाँटो।'), bins: bin3, items: sortOf(['scalene', 'isosceles', 'rectangle', 'equilateral', 'pentagon']) },
        { prompt: bi('Sort the shapes.', 'आकृतियों को बाँटो।'), bins: bin3, items: sortOf(['isosceles', 'scalene', 'equilateral']) },
        {
          prompt: bi('Sort the statements.', 'कथनों को बाँटो।'),
          bins: [bi('Symmetrical', 'सममित'), bi('Not symmetrical', 'सममित नहीं')],
          items: [
            { text: bi('Halves match on folding', 'मोड़ने पर भाग मेल खाते हैं'), bin: 0 },
            { text: bi('Halves do not match', 'भाग मेल नहीं खाते'), bin: 1 },
            { text: bi('A square folded on its diagonal', 'वर्ग विकर्ण पर मोड़ा'), bin: 0 },
            { text: bi('A rectangle folded on its diagonal', 'आयत विकर्ण पर मोड़ा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Regular polygon or not?', 'सम बहुभुज या नहीं?'),
          bins: [bi('Regular', 'सम'), bi('Not regular', 'सम नहीं')],
          items: [
            { text: name('square'), bin: 0 },
            { text: name('rectangle'), bin: 1 },
            { text: name('equilateral'), bin: 0 },
            { text: name('scalene'), bin: 1 },
          ],
          why: bi('Regular: all sides and angles equal.', 'सम: सभी भुजाएँ और कोण बराबर।'),
        },
      ],
    },
    {
      id: 'maths-ch9-order',
      kind: 'order',
      title: bi('Fewest to most lines', 'कम से अधिक रेखाएँ'),
      rounds: [
        { prompt: bi('Order by lines of symmetry, fewest first.', 'सममिति की रेखाओं के अनुसार, कम से अधिक लगाओ।'), items: keysByLines().slice(0, 4).map(name) },
        { prompt: bi('Order by lines of symmetry, fewest first.', 'सममिति की रेखाओं के अनुसार, कम से अधिक लगाओ।'), items: keysByLines().slice(2, 6).map(name) },
        { prompt: bi('Order regular polygons by sides, fewest first.', 'सम बहुभुजों को भुजाओं के अनुसार, कम से अधिक लगाओ।'), items: keysByLines().filter(k => SHAPES[k]!.sides).map(name) },
        {
          prompt: bi('Steps to check for a line of symmetry.', 'सममिति की रेखा जाँचने के चरण।'),
          items: [bi('Cut out the shape', 'आकृति काट लो'), bi('Fold it on a line', 'किसी रेखा पर मोड़ो'), bi('Check if halves cover each other', 'देखो कि भाग ढकते हैं या नहीं'), bi('Say yes or no', 'हाँ या नहीं कहो')],
        },
        { prompt: bi('Order by lines of symmetry, fewest first.', 'सममिति की रेखाओं के अनुसार, कम से अधिक लगाओ।'), items: keysByLines().slice(1, 6).map(name), why: bi(`From ${linesOf('isosceles')} to ${linesOf('pentagon')} lines.`, `${linesOf('isosceles')} से ${linesOf('pentagon')} रेखाओं तक।`) },
      ],
    },
  ],
};
