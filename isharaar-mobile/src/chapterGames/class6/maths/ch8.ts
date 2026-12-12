/**
 * Chapter games for Class 6 Mathematics, chapter 8: Playing with Constructions (रचनाओं के साथ खेलना).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch8-`.
 * Test: __tests__/chapterGames/class6/maths/ch8.test.ts.
 */
import { bi, same, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames, QuizRound } from '@/chapterGames/types';

const cm = (n: number): Bi => bi(`${n} cm`, `${n} सेमी`);
const diameter = (r: number): number => 2 * r;
const touchingCentres = (r1: number, r2: number): number => r1 + r2;

function quiz(question: Bi, right: Bi, wrong: Bi[], pos: number, why: Bi, scene?: QuizRound['scene']): QuizRound {
  const options = [...wrong];
  options.splice(pos % (wrong.length + 1), 0, right);
  return { question, options, answer: options.indexOf(right), why, scene };
}

const R = 4;
const TWO = { r1: 3, r2: 2 };
const SQ = 6;
const RECT = { l: 6, b: 4 };

const quizRounds: QuizRound[] = [
  quiz(
    bi('What do we use to draw a circle?', 'वृत्त बनाने के लिए हम क्या प्रयोग करते हैं?'),
    bi('A compass', 'परकार'),
    [bi('A set square', 'सेट स्क्वायर'), bi('A protractor', 'चाँदा'), bi('An eraser', 'रबड़')],
    0,
    bi('A compass keeps one distance from the centre.', 'परकार केंद्र से एक ही दूरी बनाए रखता है।'),
  ),
  quiz(
    bi('In the picture, which part is the radius?', 'चित्र में त्रिज्या कौन-सी है?'),
    bi('Centre to the circle', 'केंद्र से वृत्त तक'),
    [bi('Across the whole circle', 'पूरे वृत्त के आर-पार'), bi('Around the circle', 'वृत्त के चारों ओर')],
    1,
    bi('The radius joins the centre to a point on the circle.', 'त्रिज्या केंद्र को वृत्त के एक बिंदु से मिलाती है।'),
    picture(d => {
      d.circle([160, 120], 60, { role: 'primary' });
      d.dot([[160, 120]], { role: 'accent' });
      d.line([160, 120], [220, 120], { role: 'accent' });
      d.text([160, 150], { en: 'centre', hi: 'केंद्र' }, { size: 14, at: 0.4 });
      d.text([190, 108], { en: 'r', hi: 'r' }, { size: 14, at: 0.8 });
    }),
  ),
  quiz(
    bi(`A circle has radius ${R} cm. How wide is it across the centre?`, `एक वृत्त की त्रिज्या ${R} सेमी है। केंद्र से होकर उसकी चौड़ाई कितनी है?`),
    cm(diameter(R)),
    [cm(R), cm(R * R), cm(R + 2)],
    2,
    bi('Across the centre = 2 × radius.', 'केंद्र से होकर चौड़ाई = 2 × त्रिज्या।'),
  ),
  quiz(
    bi(`Circles of radius ${TWO.r1} cm and ${TWO.r2} cm touch. How far apart are the centres?`, `${TWO.r1} सेमी और ${TWO.r2} सेमी त्रिज्या के वृत्त छूते हैं। केंद्रों की दूरी कितनी है?`),
    cm(touchingCentres(TWO.r1, TWO.r2)),
    [cm(TWO.r1 - TWO.r2), cm(TWO.r1 * TWO.r2), cm(touchingCentres(TWO.r1, TWO.r2) + 2)],
    0,
    bi(`The radii add: ${TWO.r1} + ${TWO.r2}.`, `त्रिज्याएँ जुड़ती हैं: ${TWO.r1} + ${TWO.r2}।`),
    picture(d => {
      const a = 100;
      const b = a + (TWO.r1 + TWO.r2) * 20;
      d.circle([a, 120], TWO.r1 * 20, { role: 'primary' });
      d.circle([b, 120], TWO.r2 * 20, { role: 'accent', dash: true });
      d.line([a, 120], [b, 120], { role: 'accent' });
    }),
  ),
  quiz(
    bi(`A square has side ${SQ} cm. How long is its other side next to it?`, `एक वर्ग की एक भुजा ${SQ} सेमी है। उसकी पास वाली भुजा कितनी होगी?`),
    cm(SQ),
    [cm(SQ / 2), cm(SQ * 2), cm(SQ + 2)],
    1,
    bi('All 4 sides of a square are equal.', 'वर्ग की चारों भुजाएँ बराबर होती हैं।'),
    picture(d => d.rect([100, 70], [100 + SQ * 14, 70 + SQ * 14], { role: 'primary' })),
  ),
  quiz(
    bi(`In a rectangle ${RECT.l} cm by ${RECT.b} cm, how long is the side opposite the ${RECT.l} cm side?`, `${RECT.l} सेमी × ${RECT.b} सेमी के आयत में ${RECT.l} सेमी की सामने वाली भुजा कितनी है?`),
    cm(RECT.l),
    [cm(RECT.b), cm(RECT.l + RECT.b), cm(RECT.l - 1)],
    3,
    bi('Opposite sides of a rectangle are equal.', 'आयत की सामने की भुजाएँ बराबर होती हैं।'),
    picture(d => {
      d.rect([80, 90], [80 + RECT.l * 20, 90 + RECT.b * 20], { role: 'primary' });
      d.text([140, 82], cm(RECT.l), { size: 14, at: 0.4 });
      d.text([60, 135], cm(RECT.b), { size: 14, at: 0.6 });
    }),
  ),
];

const tfRounds = [
  { s: bi('All points on a circle are the same distance from the centre.', 'वृत्त के सभी बिंदु केंद्र से समान दूरी पर होते हैं।'), t: true, w: bi('That distance is the radius.', 'वह दूरी त्रिज्या है।') },
  { s: bi('A rectangle has 4 right angles.', 'आयत में 4 समकोण होते हैं।'), t: true, w: bi('Each corner of a rectangle is 90°.', 'आयत का हर कोना 90° का होता है।') },
  { s: bi('Every rectangle is a square.', 'हर आयत एक वर्ग होता है।'), t: false, w: bi('A rectangle may have unequal sides; a square cannot.', 'आयत की भुजाएँ असमान हो सकती हैं, वर्ग की नहीं।') },
  { s: bi('Every square is a rectangle.', 'हर वर्ग एक आयत होता है।'), t: true, w: bi('A square has 4 right angles and equal opposite sides.', 'वर्ग में 4 समकोण और बराबर सामने की भुजाएँ होती हैं।') },
  { s: bi('A turned square is no longer a square.', 'घुमाया गया वर्ग अब वर्ग नहीं रहता।'), t: false, w: bi('Turning does not change sides or angles.', 'घुमाने से भुजाएँ और कोण नहीं बदलते।') },
  { s: bi('A half circle is called a semicircle.', 'आधे वृत्त को अर्धवृत्त कहते हैं।'), t: true, w: bi('Semi means half.', 'अर्ध का अर्थ आधा है।') },
].map(r => ({ statement: r.s, isTrue: r.t, why: r.w }));

const fillRounds = [
  { s: bi('The fixed point of a circle is its ___.', 'वृत्त का निश्चित बिंदु उसका ___ है।'), o: [bi('centre', 'केंद्र'), bi('corner', 'कोना'), bi('side', 'भुजा')], a: 0, w: bi('The compass needle stays at the centre.', 'परकार की नोक केंद्र पर रहती है।') },
  { s: bi('The distance from the centre to the circle is the ___.', 'केंद्र से वृत्त तक की दूरी ___ है।'), o: [bi('radius', 'त्रिज्या'), bi('side', 'भुजा')], a: 0, w: bi('Radius is set by opening the compass.', 'परकार खोलकर त्रिज्या तय करते हैं।') },
  { s: bi('A square has ___ equal sides.', 'वर्ग में ___ बराबर भुजाएँ होती हैं।'), o: [same('4'), same('2'), same('3')], a: 0, w: bi('All four sides are equal.', 'चारों भुजाएँ बराबर होती हैं।') },
  { s: bi('Each corner of a rectangle is a ___ angle.', 'आयत का हर कोना ___ होता है।'), o: [bi('right', 'समकोण'), bi('straight', 'सरल कोण')], a: 0, w: bi('A right angle measures 90°.', 'समकोण 90° का होता है।') },
  { s: bi('A part of a circle is called an ___.', 'वृत्त के एक भाग को ___ कहते हैं।'), o: [bi('arc', 'चाप'), bi('angle', 'कोण'), bi('edge', 'किनारा')], a: 0, w: bi('An arc is a piece of the curve.', 'चाप वक्र का एक टुकड़ा है।') },
].map(r => ({ sentence: r.s, options: r.o, answer: r.a, why: r.w }));

const SQS = [3, 5, 8];

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 8,
  topicId: 'class6.maths.8',
  games: [
    { id: 'maths-ch8-quiz', kind: 'quiz', title: bi('Constructions quiz', 'रचनाएँ प्रश्नोत्तरी'), rounds: quizRounds },
    { id: 'maths-ch8-true-false', kind: 'true_false', title: bi('True or false: shapes', 'सही या गलत: आकृतियाँ'), rounds: tfRounds },
    { id: 'maths-ch8-fill', kind: 'fill_blank', title: bi('Fill in the blank: circles and shapes', 'खाली जगह भरो: वृत्त और आकृतियाँ'), rounds: fillRounds },
    {
      id: 'maths-ch8-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the part of a circle.', 'वृत्त के भाग मिलाओ।'),
          pairs: [
            { left: bi('Centre', 'केंद्र'), right: bi('Fixed middle point', 'बीच का निश्चित बिंदु') },
            { left: bi('Radius', 'त्रिज्या'), right: bi('Centre to the circle', 'केंद्र से वृत्त तक') },
            { left: bi('Arc', 'चाप'), right: bi('A piece of the circle', 'वृत्त का एक टुकड़ा') },
            { left: bi('Semicircle', 'अर्धवृत्त'), right: bi('Half of a circle', 'वृत्त का आधा') },
          ],
        },
        {
          prompt: bi('Match the tool and its use.', 'औज़ार और उपयोग मिलाओ।'),
          pairs: [
            { left: bi('Compass', 'परकार'), right: bi('Draw circles and arcs', 'वृत्त और चाप बनाना') },
            { left: bi('Ruler', 'पैमाना'), right: bi('Draw lines, measure', 'रेखा खींचना, मापना') },
            { left: bi('Set square', 'सेट स्क्वायर'), right: bi('Draw a right angle', 'समकोण बनाना') },
          ],
        },
        {
          prompt: bi('Match the radius to the width across.', 'त्रिज्या और आर-पार चौड़ाई मिलाओ।'),
          pairs: SQS.map(r => ({ left: bi(`Radius ${r} cm`, `त्रिज्या ${r} सेमी`), right: cm(diameter(r)) })),
        },
        {
          prompt: bi('Match the shape and its facts.', 'आकृति और गुण मिलाओ।'),
          pairs: [
            { left: bi('Square', 'वर्ग'), right: bi('4 equal sides, 4 right angles', '4 बराबर भुजाएँ, 4 समकोण') },
            { left: bi('Rectangle', 'आयत'), right: bi('Opposite sides equal, 4 right angles', 'सामने की भुजाएँ बराबर, 4 समकोण') },
            { left: bi('Circle', 'वृत्त'), right: bi('No corners, no straight sides', 'न कोने, न सीधी भुजाएँ') },
          ],
        },
        {
          prompt: bi('Match the touching circles to the centre distance.', 'छूते वृत्तों को केंद्रों की दूरी से मिलाओ।'),
          pairs: ([[2, 3], [4, 4], [1, 5]] as const).map(([a, b]) => ({ left: bi(`Radii ${a} and ${b} cm`, `त्रिज्याएँ ${a} और ${b} सेमी`), right: cm(touchingCentres(a, b)) })),
        },
      ],
    },
    {
      id: 'maths-ch8-sort',
      kind: 'sort',
      title: bi('Rectangle or square?', 'आयत या वर्ग?'),
      rounds: [
        {
          prompt: bi('Which shape has this fact?', 'यह गुण किस आकृति का है?'),
          bins: [bi('Always a square', 'हमेशा वर्ग'), bi('Rectangle (maybe not square)', 'आयत (वर्ग ज़रूरी नहीं)')],
          items: [
            { text: bi('All 4 sides equal', 'चारों भुजाएँ बराबर'), bin: 0 },
            { text: bi('Sides 6 cm and 4 cm', 'भुजाएँ 6 सेमी और 4 सेमी'), bin: 1 },
            { text: bi('Side 5 cm all round', 'चारों ओर 5 सेमी'), bin: 0 },
            { text: bi('Length not equal to breadth', 'लंबाई, चौड़ाई के बराबर नहीं'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the shapes.', 'आकृतियों को बाँटो।'),
          bins: [bi('Has corners', 'कोने हैं'), bi('No corners', 'कोने नहीं')],
          items: [
            { text: bi('Square', 'वर्ग'), bin: 0 },
            { text: bi('Circle', 'वृत्त'), bin: 1 },
            { text: bi('Rectangle', 'आयत'), bin: 0 },
            { text: bi('Semicircle arc', 'अर्धवृत्त का चाप'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the tools by their work.', 'औज़ारों को काम से बाँटो।'),
          bins: [bi('Curves', 'वक्र'), bi('Straight lines', 'सीधी रेखाएँ')],
          items: [
            { text: bi('Compass', 'परकार'), bin: 0 },
            { text: bi('Ruler', 'पैमाना'), bin: 1 },
            { text: bi('Drawing an arc', 'चाप खींचना'), bin: 0 },
            { text: bi('Joining two points', 'दो बिंदु मिलाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the names of a rectangle.', 'आयत के नाम बाँटो।'),
          bins: [bi('A good name', 'सही नाम'), bi('Not a name', 'सही नाम नहीं')],
          items: [
            { text: same('ABCD'), bin: 0 },
            { text: same('ACBD'), bin: 1 },
            { text: same('BCDA'), bin: 0 },
            { text: same('ABDC'), bin: 1 },
          ],
          why: bi('Go round the corners in order.', 'कोनों को क्रम से घूमकर लिखो।'),
        },
        {
          prompt: bi('Sort the lengths.', 'लंबाइयों को बाँटो।'),
          bins: [bi('Radius', 'त्रिज्या'), bi('Across the circle', 'आर-पार')],
          items: [
            { text: cm(3), bin: 0 },
            { text: cm(diameter(3)), bin: 1 },
            { text: cm(5), bin: 0 },
            { text: cm(diameter(5)), bin: 1 },
          ],
          why: bi('Across = 2 × radius.', 'आर-पार = 2 × त्रिज्या।'),
        },
      ],
    },
    {
      id: 'maths-ch8-order',
      kind: 'order',
      title: bi('Steps of a construction', 'रचना के चरण'),
      rounds: [
        {
          prompt: bi(`Draw a square of side ${SQ} cm.`, `${SQ} सेमी भुजा का वर्ग बनाओ।`),
          items: [bi(`Draw AB = ${SQ} cm`, `AB = ${SQ} सेमी खींचो`), bi('Make 90° at A and B', 'A और B पर 90° बनाओ'), bi(`Mark ${SQ} cm up on both`, `दोनों पर ${SQ} सेमी ऊपर चिह्नित करो`), bi('Join the two top points', 'ऊपर के दोनों बिंदु मिलाओ')],
        },
        {
          prompt: bi('Draw a circle with a compass.', 'परकार से वृत्त बनाओ।'),
          items: [bi('Open the compass to the radius', 'परकार को त्रिज्या जितना खोलो'), bi('Put the needle on the centre', 'नोक केंद्र पर रखो'), bi('Turn the pencil all round', 'पेंसिल को चारों ओर घुमाओ')],
        },
        {
          prompt: bi('Draw a rectangle 6 cm by 4 cm.', '6 सेमी × 4 सेमी का आयत बनाओ।'),
          items: [bi('Draw AB = 6 cm', 'AB = 6 सेमी खींचो'), bi('Make 90° at A and B', 'A और B पर 90° बनाओ'), bi('Mark 4 cm up on both', 'दोनों पर 4 सेमी ऊपर चिह्नित करो'), bi('Join the top points', 'ऊपर के बिंदु मिलाओ')],
        },
        {
          prompt: bi('Circles by radius, smallest first.', 'वृत्तों को त्रिज्या के अनुसार, छोटे से बड़ा लगाओ।'),
          items: [2, 4, 6, 9].map(r => bi(`Radius ${r} cm, across ${diameter(r)} cm`, `त्रिज्या ${r} सेमी, आर-पार ${diameter(r)} सेमी`)),
        },
        {
          prompt: bi('Rectangle name: go round the corners.', 'आयत का नाम: कोनों का क्रम।'),
          items: [same('A'), same('B'), same('C'), same('D')],
          why: bi('Corners are named in order round the shape.', 'आकृति के चारों ओर कोनों को क्रम से नाम देते हैं।'),
        },
      ],
    },
  ],
};
