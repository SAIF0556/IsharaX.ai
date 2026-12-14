/**
 * Chapter games for Class 6 Mathematics, chapter 2: Lines and Angles (रेखाएँ और कोण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch2-`.
 * Test: __tests__/chapterGames/class6/maths/ch2.test.ts.
 * Angle kinds and degree facts are computed from the constants below.
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, textFill, textQuiz, tf } from '@/chapterGames/class6/maths/maths-games-util';
import type { Bi, ChapterGame, ChapterGames, Scene } from '@/chapterGames/types';
import type { Pt } from '@/lineart/scene';

const FULL = 360;
const STRAIGHT = FULL / 2;
const RIGHT = FULL / 4;

type Kind = 'acute' | 'right' | 'obtuse' | 'straight' | 'reflex';
const kindOf = (deg: number): Kind =>
  deg < RIGHT ? 'acute' : deg === RIGHT ? 'right' : deg < STRAIGHT ? 'obtuse' : deg === STRAIGHT ? 'straight' : 'reflex';
const KIND: Record<Kind, Bi> = {
  acute: bi('Acute angle', 'न्यून कोण'),
  right: bi('Right angle', 'समकोण'),
  obtuse: bi('Obtuse angle', 'अधिक कोण'),
  straight: bi('Straight angle', 'सरल कोण'),
  reflex: bi('Reflex angle', 'प्रतिवर्ती कोण'),
};
const deg = (x: number) => `${x}°`;

/** An angle of `a` degrees: vertex at the left, one arm along the right, an arc marking the turn. */
function angleScene(a: number): Scene {
  return picture(d => {
    const o: Pt = [120, 150];
    const len = 95;
    const rad = (a * Math.PI) / 180;
    const tip: Pt = [o[0] + len * Math.cos(rad), o[1] - len * Math.sin(rad)];
    d.line(o, [o[0] + len, o[1]], { dur: 0.6 });
    d.line(o, tip, { dur: 0.6 });
    d.circle(o, 3, { fill: 'primary', dur: 0.1 });
    const arc: Pt[] = [];
    for (let k = 0; k <= 24; k++) {
      const t = (rad * k) / 24;
      arc.push([o[0] + 28 * Math.cos(t), o[1] - 28 * Math.sin(t)]);
    }
    d.path(arc, { role: 'accent', dur: 0.8 });
    d.text([o[0] - 4, o[1] + 22], 'O', { size: 14 });
  });
}

/** A straight line with a ray at `a` degrees, so that the two angles share a straight angle. */
function splitScene(a: number): Scene {
  return picture(d => {
    const o: Pt = [160, 150];
    const rad = (a * Math.PI) / 180;
    d.line([50, 150], [270, 150], { dur: 0.6 });
    d.line(o, [o[0] + 90 * Math.cos(rad), o[1] - 90 * Math.sin(rad)], { dur: 0.6 });
    d.text([o[0] + 55, o[1] - 12], deg(a), { size: 14, role: 'accent' });
    d.text([o[0] - 50, o[1] - 30], '?', { size: 18, role: 'accent' });
  });
}

const kindQuiz = (a: number, pos: number) => {
  const right = kindOf(a);
  const pool: Kind[] = ['acute', 'right', 'obtuse', 'straight', 'reflex'];
  const wrongs = pool.filter(k => k !== right).slice(0, 3);
  return textQuiz(
    bi('What kind of angle is this?', 'यह किस प्रकार का कोण है?'),
    KIND[right],
    wrongs.map(k => KIND[k]),
    bi(`The angle is ${deg(a)}, so it is a ${KIND[right].en.toLowerCase()}.`, `कोण ${deg(a)} का है, इसलिए यह ${KIND[right].hi} है।`),
    pos,
    angleScene(Math.min(a, 175)),
  );
};

const GAMES: ChapterGame[] = [
  {
    id: 'maths-ch2-kind-of-angle',
    kind: 'quiz',
    title: bi('Name the angle', 'कोण का नाम बताओ'),
    intro: bi('Look at the opening between the arms.', 'दोनों भुजाओं के बीच का खुलाव देखो।'),
    rounds: [kindQuiz(35, 0), kindQuiz(RIGHT, 1), kindQuiz(125, 2), kindQuiz(70, 3), kindQuiz(150, 1)],
  },
  {
    id: 'maths-ch2-degrees',
    kind: 'quiz',
    title: bi('Degrees and turns', 'अंश और घुमाव'),
    intro: bi('Use what you know about turns.', 'घुमाव के बारे में जो जानते हो, उसका उपयोग करो।'),
    rounds: [
      numQuiz(bi('How many degrees are in a full turn?', 'एक पूर्ण घुमाव में कितने अंश होते हैं?'), FULL, [STRAIGHT, RIGHT, 100], bi('A full turn is 360°.', 'पूर्ण घुमाव 360° का होता है।'), 0),
      numQuiz(bi('How many degrees are in a straight angle?', 'सरल कोण में कितने अंश होते हैं?'), STRAIGHT, [RIGHT, FULL, 100], bi('A straight angle is half a turn: 180°.', 'सरल कोण आधा घुमाव है: 180°।'), 1),
      numQuiz(bi('How many degrees are in a right angle?', 'समकोण में कितने अंश होते हैं?'), RIGHT, [STRAIGHT, 45, 60], bi('A right angle is a quarter turn: 90°.', 'समकोण चौथाई घुमाव है: 90°।'), 2),
      numQuiz(bi('A straight line is split into a 70° angle and another. How big is the other?', 'सरल रेखा पर एक कोण 70° का है। दूसरा कितने अंश का है?'), STRAIGHT - 70, [70, RIGHT - 70, 290], bi('The two angles make 180°: 180° - 70° = 110°.', 'दोनों कोण मिलकर 180° बनाते हैं: 180° - 70° = 110°।'), 3, splitScene(70)),
      numQuiz(bi('A circle is cut into 12 equal angles. How big is each?', 'वृत्त को 12 बराबर कोणों में बाँटा गया है। हर कोण कितना है?'), FULL / 12, [FULL / 8, FULL / 10, FULL / 6], bi('360° ÷ 12 = 30°.', '360° ÷ 12 = 30°।'), 1),
      numQuiz(bi('How many right angles make a straight angle?', 'कितने समकोण मिलकर एक सरल कोण बनाते हैं?'), STRAIGHT / RIGHT, [3, 4, 1], bi('Two right angles make 180°.', 'दो समकोण मिलकर 180° बनाते हैं।'), 0),
    ],
  },
  {
    id: 'maths-ch2-true-false',
    kind: 'true_false',
    title: bi('True or false: lines and angles', 'सही या गलत: रेखाएँ और कोण'),
    rounds: [
      tf(bi('Only one line passes through two given points.', 'दो दिए गए बिंदुओं से होकर केवल एक रेखा जाती है।'), true, bi('Two points fix exactly one line.', 'दो बिंदु ठीक एक रेखा तय करते हैं।')),
      tf(bi('A ray has two end points.', 'किरण के दो अंत्य बिंदु होते हैं।'), false, bi('A ray has one starting point and goes on forever.', 'किरण का एक प्रारंभिक बिंदु होता है और वह अनंत तक जाती है।')),
      tf(bi('A line segment has two end points.', 'रेखाखंड के दो अंत्य बिंदु होते हैं।'), true, bi('Its two end points make it a fixed length.', 'दो अंत्य बिंदुओं के कारण इसकी लंबाई निश्चित होती है।')),
      tf(bi(`A straight angle is ${deg(RIGHT)}.`, `सरल कोण ${deg(RIGHT)} का होता है।`), false, bi(`A straight angle is ${deg(STRAIGHT)}; ${deg(RIGHT)} is a right angle.`, `सरल कोण ${deg(STRAIGHT)} का होता है; ${deg(RIGHT)} समकोण है।`)),
      tf(bi('Longer arms make an angle bigger.', 'भुजाएँ लंबी होने पर कोण बड़ा होता है।'), false, bi('The size of an angle is the amount of turn, not the length of the arms.', 'कोण का आकार घुमाव की मात्रा है, भुजाओं की लंबाई नहीं।')),
      tf(bi(`An angle of ${deg(120)} is an obtuse angle.`, `${deg(120)} का कोण अधिक कोण है।`), kindOf(120) === 'obtuse', bi('It is more than 90° and less than 180°.', 'यह 90° से अधिक और 180° से कम है।')),
      tf(bi(`An angle of ${deg(45)} is an obtuse angle.`, `${deg(45)} का कोण अधिक कोण है।`), kindOf(45) === 'obtuse', bi('45° is less than 90°, so it is acute.', '45°, 90° से कम है, इसलिए यह न्यून कोण है।')),
    ],
  },
  {
    id: 'maths-ch2-fill-blank',
    kind: 'fill_blank',
    title: bi('Fill in the blank', 'खाली जगह भरो'),
    rounds: [
      textFill(bi('The meeting point of the two arms is the ___.', 'कोण की दोनों भुजाओं के मिलने का बिंदु ___ कहलाता है।'), bi('vertex', 'शीर्ष'), [bi('ray', 'किरण'), bi('protractor', 'चाँदा')], bi('The arms of an angle meet at its vertex.', 'कोण की भुजाएँ शीर्ष पर मिलती हैं।'), 0),
      textFill(bi('A ___ starts at one point and goes on forever.', '___ एक बिंदु से शुरू होकर अनंत तक जाती है।'), bi('ray', 'किरण'), [bi('line segment', 'रेखाखंड'), bi('angle', 'कोण')], bi('A ray has one starting point.', 'किरण का एक प्रारंभिक बिंदु होता है।'), 1),
      numFill(bi('A right angle is ___ degrees.', 'समकोण ___ अंश का होता है।'), RIGHT, [STRAIGHT, FULL, 45], bi('A right angle is a quarter turn.', 'समकोण चौथाई घुमाव है।'), 2),
      numFill(bi('A straight angle is ___ right angles.', 'सरल कोण ___ समकोण के बराबर होता है।'), STRAIGHT / RIGHT, [3, 4, 1], bi('Half a turn is two quarter turns.', 'आधा घुमाव दो चौथाई घुमाव होता है।'), 0),
      textFill(bi('We measure an angle with a ___.', 'कोण को ___ से मापते हैं।'), bi('protractor', 'चाँदा'), [bi('ruler', 'पैमाना'), bi('compass', 'परकार')], bi('A protractor shows the angle in degrees.', 'चाँदा कोण को अंशों में दिखाता है।'), 1),
      numFill(bi('Five points, no three on one line, give ___ lines.', 'पाँच बिंदु, कोई तीन एक रेखा पर नहीं: ___ रेखाएँ बनती हैं।'), (5 * 4) / 2, [5, 8, 20], bi('Each point joins 4 others: 5 × 4 ÷ 2 = 10.', 'हर बिंदु 4 से जुड़ता है: 5 × 4 ÷ 2 = 10।'), 3),
    ],
  },
  {
    id: 'maths-ch2-match',
    kind: 'match',
    title: bi('Match the words', 'शब्द मिलाओ'),
    rounds: [
      {
        prompt: bi('Match each figure to what it has.', 'हर आकृति को उसकी विशेषता से मिलाओ।'),
        pairs: [
          { left: bi('Line segment', 'रेखाखंड'), right: bi('Two end points', 'दो अंत्य बिंदु') },
          { left: bi('Ray', 'किरण'), right: bi('One starting point', 'एक प्रारंभिक बिंदु') },
          { left: bi('Line', 'रेखा'), right: bi('Goes on both ways', 'दोनों ओर अनंत') },
          { left: bi('Angle', 'कोण'), right: bi('Two arms, one vertex', 'दो भुजाएँ, एक शीर्ष') },
        ],
        why: bi('Each figure has its own parts.', 'हर आकृति के अपने अवयव होते हैं।'),
      },
      {
        prompt: bi('Match each angle kind to its size.', 'हर कोण-प्रकार को उसके माप से मिलाओ।'),
        pairs: [
          { left: KIND.acute, right: bi('Less than 90°', '90° से कम') },
          { left: KIND.right, right: num(deg(RIGHT)) },
          { left: KIND.obtuse, right: bi('Between 90° and 180°', '90° और 180° के बीच') },
          { left: KIND.straight, right: num(deg(STRAIGHT)) },
        ],
        why: bi('Angle kinds depend on the degrees.', 'कोण का प्रकार अंशों पर निर्भर करता है।'),
      },
      {
        prompt: bi('Match each turn to its degrees.', 'हर घुमाव को उसके अंशों से मिलाओ।'),
        pairs: [
          { left: bi('Quarter turn', 'चौथाई घुमाव'), right: num(deg(FULL / 4)) },
          { left: bi('Half turn', 'आधा घुमाव'), right: num(deg(FULL / 2)) },
          { left: bi('Three-quarter turn', 'तीन-चौथाई घुमाव'), right: num(deg((3 * FULL) / 4)) },
          { left: bi('Full turn', 'पूर्ण घुमाव'), right: num(deg(FULL)) },
        ],
        why: bi('A full turn is 360°; the others are parts of it.', 'पूर्ण घुमाव 360° है; बाकी उसके भाग हैं।'),
      },
      {
        prompt: bi('Match each angle to its kind.', 'हर कोण को उसके प्रकार से मिलाओ।'),
        pairs: [20, 90, 110, 180, 250].map(a => ({ left: num(deg(a)), right: KIND[kindOf(a)] })),
        why: bi('Compare each angle with 90°, 180° and 360°.', 'हर कोण की तुलना 90°, 180° और 360° से करो।'),
      },
      {
        prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
        pairs: [
          { left: bi('Vertex', 'शीर्ष'), right: bi('Where the arms meet', 'जहाँ भुजाएँ मिलती हैं') },
          { left: bi('Protractor', 'चाँदा'), right: bi('Measures angles', 'कोण मापने का उपकरण') },
          { left: bi('Degree', 'अंश'), right: bi('Unit of angle', 'कोण की इकाई') },
          { left: bi('Arm', 'भुजा'), right: bi('Side of an angle', 'कोण की एक रेखा') },
        ],
        why: bi('These words are used for angles.', 'ये शब्द कोणों के लिए उपयोग होते हैं।'),
      },
    ],
  },
  {
    id: 'maths-ch2-sort-angles',
    kind: 'sort',
    title: bi('Sort the angles', 'कोण छाँटो'),
    rounds: [
      [30, 90, 120, 60, 160],
      [15, 45, 100, 135, 90],
      [10, 89, 91, 90, 170],
      [75, 90, 145, 20, 105],
      [5, 90, 179, 55, 130],
    ].map(xs => ({
      prompt: bi('Put each angle in its group.', 'हर कोण को उसके समूह में रखो।'),
      bins: [KIND.acute, KIND.right, KIND.obtuse],
      items: xs.map(a => ({ text: num(deg(a)), bin: ['acute', 'right', 'obtuse'].indexOf(kindOf(a)) })),
      why: bi('Acute is below 90°, right is 90°, obtuse is above 90°.', '90° से कम न्यून, 90° समकोण, 90° से अधिक अधिक कोण।'),
    })),
  },
  {
    id: 'maths-ch2-order-angles',
    kind: 'order',
    title: bi('Order the angles', 'कोणों को क्रम में रखो'),
    rounds: [
      { prompt: bi('Order from the smallest angle to the biggest.', 'सबसे छोटे से सबसे बड़े कोण तक लगाओ।'), items: [25, 60, 90, 130, 180].map(a => num(deg(a))), why: bi('Smaller turn means smaller angle.', 'कम घुमाव यानी छोटा कोण।') },
      { prompt: bi('Order from the smallest angle to the biggest.', 'सबसे छोटे से सबसे बड़े कोण तक लगाओ।'), items: [10, 45, 90, 100, 175].map(a => num(deg(a))), why: bi('Smaller turn means smaller angle.', 'कम घुमाव यानी छोटा कोण।') },
      { prompt: bi('Order the turns from the smallest.', 'घुमावों को सबसे छोटे से लगाओ।'), items: [bi('Quarter turn', 'चौथाई घुमाव'), bi('Half turn', 'आधा घुमाव'), bi('Three-quarter turn', 'तीन-चौथाई घुमाव'), bi('Full turn', 'पूर्ण घुमाव')], why: bi('They are 90°, 180°, 270° and 360°.', 'ये 90°, 180°, 270° और 360° हैं।') },
      { prompt: bi('Order the kinds from the smallest angle.', 'कोण-प्रकारों को सबसे छोटे से लगाओ।'), items: [KIND.acute, KIND.right, KIND.obtuse, KIND.straight, KIND.reflex], why: bi('Acute, right, obtuse, straight, reflex.', 'न्यून, समकोण, अधिक, सरल, प्रतिवर्ती।') },
      {
        prompt: bi('Put the steps of measuring with a protractor in order.', 'चाँदे से कोण मापने के चरण क्रम में रखो।'),
        items: [bi('Put the centre on the vertex', 'चाँदे का केंद्र शीर्ष पर रखो'), bi('Line one arm up with 0', 'एक भुजा को 0 रेखा पर रखो'), bi('Look where the other arm points', 'देखो दूसरी भुजा कहाँ है'), bi('Read the degrees', 'अंश पढ़ो')],
        why: bi('Centre first, then 0, then read.', 'पहले केंद्र, फिर 0, फिर पढ़ना।'),
      },
    ],
  },
];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 2,
  topicId: 'class6.maths.2',
  games: GAMES,
};
