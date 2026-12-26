/**
 * Chapter games for Class 4 Maths, chapter 11: Fun with Symmetry (सममिति के साथ आनंद). Book: Maths Mela, demm111.pdf /
 * dhmm111.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c4-maths-ch11-`.
 * Test: __tests__/chapterGames/class4/maths/ch11.test.ts. Every count is worked out by the lesson file's code.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import {
  drawMirrorSquares,
  drawShape,
  fitRound,
  fourDigitSame,
  guessNear120,
  linesOf,
  raniHoles,
  readsSameInSideMirror,
  sameDigits,
  sameInMirror,
  shapeName,
  sides,
  squaresSeen,
  type ShapeName,
} from '@/lineart/lessons/class4/maths/ch11';

/** A shape alone, with no lines: the child finds them. */
const shapeScene = (k: ShapeName) =>
  picture((d: Draw) => {
    drawShape(d, k, [160, 108], 40, 0.1);
    d.text([160, 214], shapeName(k), { size: 15, at: 0.6 });
  });

/** How many lines of symmetry does shape `k` have? */
function linesRound(k: ShapeName, pos: number) {
  const n = linesOf(k);
  return numQuiz(
    bi('How many lines of symmetry does this shape have?', 'इस आकृति में कितनी सममित रेखाएँ हैं?'),
    n,
    [n + 1, n === 0 ? 2 : n - 1, n * 2],
    n === 0 ? bi('No fold makes the two halves match, so it has none.', 'किसी भी मोड़ से दोनों आधे भाग नहीं मिलते, इसलिए एक भी नहीं।') : bi(`Fold it along each of the ${n} line${n === 1 ? '' : 's'} and the halves match.`, `इसे ${n} ${n === 1 ? 'रेखा' : 'रेखाओं'} में से किसी पर भी मोड़ो, आधे भाग मिल जाते हैं।`),
    pos,
    shapeScene(k),
  );
}

/** Shape A with the mirror `m` squares in. */
const mirrorScene = (m: number) =>
  picture((d: Draw) => {
    drawMirrorSquares(d, m, 70, 0.1, false, 56, 104);
    d.text([160, 190], bi(`mirror after ${m === 0.5 ? '½' : m === 1.5 ? '1½' : m} square${m <= 1 ? '' : 's'}`, `दर्पण ${m === 0.5 ? '½' : m === 1.5 ? '1½' : m} वर्ग के बाद`), { size: 15, role: 'accent', at: 0.6 });
  });

const near = (s: string) => bi(s, s);

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 11,
  topicId: 'class4.maths.11',
  games: [
    {
      id: 'c4-maths-ch11-lines-quiz',
      kind: 'quiz',
      title: bi('Count the lines of symmetry', 'सममित रेखाएँ गिनो'),
      intro: bi('A line of symmetry folds a shape into two halves that match exactly.', 'सममित रेखा पर मोड़ने से आकृति के दो आधे भाग ठीक-ठीक मिलते हैं।'),
      rounds: [linesRound('square', 0), linesRound('rectangle', 1), linesRound('equal3', 2), linesRound('equal2', 0), linesRound('slanted', 1), linesRound('hexagon', 2), linesRound('kite', 1)],
    },
    {
      id: 'c4-maths-ch11-mirror-fill',
      kind: 'fill_blank',
      title: bi('Mirror and fold puzzles', 'दर्पण और मोड़ की पहेलियाँ'),
      intro: bi('Picture the mirror or the fold, then count.', 'दर्पण या मोड़ को मन में देखो, फिर गिनो।'),
      rounds: [
        numFill(bi('Shape A is 2 squares. With a mirror after ½ a square you see ___ square.', 'आकृति A में 2 वर्ग। ½ वर्ग के बाद दर्पण हो तो ___ वर्ग दिखता है।'), squaresSeen(0.5), [2, 4], bi('½ square in front and ½ in the mirror make 1 square.', '½ वर्ग सामने और ½ दर्पण में, मिलकर 1 वर्ग।'), 0),
        numFill(bi('With the mirror at the far end of shape A you see ___ squares.', 'आकृति A के अंत में दर्पण हो तो ___ वर्ग दिखते हैं।'), squaresSeen(2), [2, 3], bi('2 squares and their 2 reflections: 4.', '2 वर्ग और उनके 2 प्रतिबिंब: 4।'), 1),
        numFill(bi('A paper folded twice has 2 cuts on its folds. Opened, it has ___ holes.', 'दो बार मुड़े कागज में मोड़ों पर 2 कट। खोलने पर ___ छिद्र।'), raniHoles([0, 0]).length, [2, 8], bi('A cut on a fold opens into 2 holes, so 2 cuts give 4.', 'मोड़ पर एक कट खुलकर 2 छिद्र बनता है, तो 2 कट से 4।'), 2),
        numFill(bi('Digits 0 to 9 that look the same in a side mirror: there are ___.', '0 से 9 तक के अंक जो बगल के दर्पण में वैसे ही दिखते हैं: ___ हैं।'), sameDigits('side').length, [4, 2], bi('Only 0, 1 and 8 look the same.', 'केवल 0, 1 और 8 वैसे ही दिखते हैं।'), 0),
        numFill(bi('4-digit numbers the same in a side mirror, like 1881: there are ___.', '1881 जैसी 4-अंकीय संख्याएँ जो बगल के दर्पण में वही रहें: ___ हैं।'), fourDigitSame('side').length, [9, 4], bi('1001, 1111, 1881, 8008, 8118 and 8888: 6 numbers.', '1001, 1111, 1881, 8008, 8118 और 8888: 6 संख्याएँ।'), 1),
        numFill(bi('Round one point, ___ triangles with equal sides fit with no gap.', 'एक बिंदु के चारों ओर बराबर भुजाओं वाले ___ त्रिभुज बिना खाली जगह के आते हैं।'), fitRound(3) ?? 0, [4, 3], bi('Each corner is 60 degrees, and 6 × 60 = 360, a full turn.', 'हर कोना 60 अंश का है, और 6 × 60 = 360, पूरा चक्कर।'), 2),
        numFill(bi('A hexagon with equal sides has ___ sides.', 'बराबर भुजाओं वाले षट्भुज में ___ भुजाएँ हैं।'), sides('hexagon'), [5, 8], bi('Hexa means 6: it has 6 sides and 6 corners.', 'षट् का अर्थ 6: इसमें 6 भुजाएँ और 6 कोने हैं।'), 0),
      ],
    },
    {
      id: 'c4-maths-ch11-match',
      kind: 'match',
      title: bi('Match shape and lines', 'आकृति और रेखाएँ मिलाओ'),
      intro: bi('Join each shape to its number of lines of symmetry.', 'हर आकृति को उसकी सममित रेखाओं की संख्या से मिलाओ।'),
      rounds: (
        [
          ['square', 'rectangle', 'equal3', 'equal2'],
          ['hexagon', 'rhombus', 'slanted', 'kite'],
          ['equal3', 'uneven3', 'square', 'rhombus'],
          ['rectangle', 'trapezium', 'hexagon', 'slanted'],
          ['kite', 'square', 'uneven3', 'equal3'],
        ] as ShapeName[][]
      ).map(set => pairs(bi('Shape and its lines of symmetry', 'आकृति और उसकी सममित रेखाएँ'), set.map(k => [shapeName(k), bi(`${linesOf(k)} line${linesOf(k) === 1 ? '' : 's'}`, `${linesOf(k)} ${linesOf(k) === 1 ? 'रेखा' : 'रेखाएँ'}`)] as const))),
    },
    {
      id: 'c4-maths-ch11-order',
      kind: 'order',
      title: bi('Fewest lines first', 'सबसे कम रेखाएँ पहले'),
      intro: bi('Put the shapes in order: fewest lines of symmetry first.', 'आकृतियों को क्रम से लगाओ: सबसे कम सममित रेखाओं वाली पहले।'),
      rounds: (
        [
          ['slanted', 'equal2', 'rectangle', 'square'],
          ['uneven3', 'kite', 'equal3', 'hexagon'],
          ['trapezium', 'rhombus', 'square', 'hexagon'],
          ['slanted', 'rhombus', 'equal3'],
          ['uneven3', 'rectangle', 'square', 'hexagon'],
        ] as ShapeName[][]
      ).map(set => ordered(bi('Fewest lines of symmetry first', 'सबसे कम सममित रेखाएँ पहले'), [...set].sort((a, b) => linesOf(a) - linesOf(b)).map(shapeName), bi(set.map(k => `${linesOf(k)}`).sort().join(' < '), set.map(k => `${linesOf(k)}`).sort().join(' < ')))),
    },
    {
      id: 'c4-maths-ch11-sort',
      kind: 'sort',
      title: bi('Same in the mirror?', 'दर्पण में वही?'),
      intro: bi('Picture each card in a mirror at its side. Does it look the same?', 'हर पत्रक को बगल के दर्पण में सोचो। क्या वह वैसा ही दिखता है?'),
      rounds: [
        sorted(
          bi('Numbers in a side mirror', 'बगल के दर्पण में संख्याएँ'),
          [bi('same', 'वही'), bi('changes', 'बदलती है')],
          [[181, 808, 11, 1001, 686, 23, 1221].filter(n => sameInMirror(n, 'side')).map(n => near(String(n))), [181, 808, 11, 1001, 686, 23, 1221].filter(n => !sameInMirror(n, 'side')).map(n => near(String(n)))],
          bi('Only 0, 1 and 8 stay the same, and the number must read the same backwards.', 'केवल 0, 1 और 8 वैसे रहते हैं, और संख्या उलटी पढ़ने पर भी वही हो।'),
        ),
        sorted(
          bi('Words in a side mirror', 'बगल के दर्पण में शब्द'),
          [bi('same', 'वही'), bi('changes', 'बदलता है')],
          [['WOW', 'MOM', 'TOT', 'CAT', 'CAN', 'PAT'].filter(readsSameInSideMirror).map(near), ['WOW', 'MOM', 'TOT', 'CAT', 'CAN', 'PAT'].filter(w => !readsSameInSideMirror(w)).map(near)],
          bi('WOW, MOM and TOT use symmetrical letters and read the same backwards.', 'WOW, MOM और TOT में सममित अक्षर हैं और ये उलटे भी वही हैं।'),
        ),
        sorted(
          bi('Digits with a mirror below', 'नीचे दर्पण में अंक'),
          [bi('same', 'वही'), bi('changes', 'बदलता है')],
          [[0, 1, 3, 8, 4, 6, 7].filter(n => sameInMirror(n, 'below')).map(n => near(String(n))), [0, 1, 3, 8, 4, 6, 7].filter(n => !sameInMirror(n, 'below')).map(n => near(String(n)))],
          bi('0, 1, 3 and 8 have matching top and bottom halves.', '0, 1, 3 और 8 के ऊपर और नीचे के आधे भाग मिलते हैं।'),
        ),
        sorted(
          bi('Shapes', 'आकृतियाँ'),
          [bi('symmetrical', 'सममित'), bi('not symmetrical', 'असममित')],
          [(['square', 'kite', 'equal2', 'trapezium', 'slanted', 'uneven3'] as ShapeName[]).filter(k => linesOf(k) > 0).map(shapeName), (['square', 'kite', 'equal2', 'trapezium', 'slanted', 'uneven3'] as ShapeName[]).filter(k => linesOf(k) === 0).map(shapeName)],
          bi('A shape is symmetrical if it has at least 1 line of symmetry.', 'आकृति सममित है यदि उसमें कम से कम 1 सममित रेखा हो।'),
        ),
        sorted(
          bi('Round one point', 'एक बिंदु के चारों ओर'),
          [bi('fit with no gap', 'बिना खाली जगह के'), bi('leave a gap', 'खाली जगह बचती है')],
          [
            [3, 4, 6, 5, 8].filter(n => fitRound(n) !== null).map(n => bi(`${n} sides`, `${n} भुजाएँ`)),
            [3, 4, 6, 5, 8].filter(n => fitRound(n) === null).map(n => bi(`${n} sides`, `${n} भुजाएँ`)),
          ],
          bi('Shapes with 3, 4 or 6 equal sides fill the space round a point exactly.', '3, 4 या 6 बराबर भुजाओं वाली आकृतियाँ बिंदु के चारों ओर ठीक भर जाती हैं।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch11-mirror-quiz',
      kind: 'quiz',
      title: bi('What does the mirror show?', 'दर्पण क्या दिखाता है?'),
      intro: bi('Picture the part in front of the mirror and its reflection.', 'दर्पण के सामने का भाग और उसका प्रतिबिंब सोचो।'),
      rounds: [
        numQuiz(bi('How many squares do you see now?', 'अब कितने वर्ग दिखते हैं?'), squaresSeen(1), [1, 4], bi('1 square in front and 1 in the mirror.', '1 वर्ग सामने और 1 दर्पण में।'), 0, mirrorScene(1)),
        numQuiz(bi('How many squares do you see now?', 'अब कितने वर्ग दिखते हैं?'), squaresSeen(1.5), [2, 4], bi('1½ in front and 1½ in the mirror make 3.', '1½ सामने और 1½ दर्पण में, मिलकर 3।'), 1, mirrorScene(1.5)),
        numQuiz(bi('How many squares do you see now?', 'अब कितने वर्ग दिखते हैं?'), squaresSeen(0.5), [2, 3], bi('½ in front and ½ in the mirror make 1.', '½ सामने और ½ दर्पण में, मिलकर 1।'), 2, mirrorScene(0.5)),
        numQuiz(bi('A 3-digit number near 120 looks the same with a mirror below it. Which is it?', '120 के पास की 3-अंकीय संख्या नीचे के दर्पण में वैसी ही। कौन-सी?'), guessNear120('below'), [121, 108], bi('118 uses 1 and 8, which look the same upside down.', '118 में 1 और 8 हैं, जो उलटे भी वैसे ही दिखते हैं।'), 1),
        numQuiz(bi('A 3-digit number near 120 looks the same in a side mirror. Which is it?', '120 के पास की 3-अंकीय संख्या बगल के दर्पण में वैसी ही। कौन-सी?'), guessNear120('side'), [118, 121], bi('111 reads the same backwards, and 1 looks the same in a side mirror.', '111 उलटी भी वही है, और 1 बगल के दर्पण में वैसा ही दिखता है।'), 0),
      ],
    },
    {
      id: 'c4-maths-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: symmetry', 'सही या गलत: सममिति'),
      rounds: [
        tf(bi('A rectangle has 4 lines of symmetry.', 'आयत में 4 सममित रेखाएँ होती हैं।'), linesOf('rectangle') === 4, bi('Only 2: the slanting folds do not match.', 'केवल 2: तिरछे मोड़ से भाग नहीं मिलते।')),
        tf(bi('A square has 4 lines of symmetry.', 'वर्ग में 4 सममित रेखाएँ होती हैं।'), linesOf('square') === 4, bi('2 straight folds and 2 corner-to-corner folds.', '2 सीधे मोड़ और 2 कोने से कोने तक के मोड़।')),
        tf(bi('181 looks the same in a mirror.', '181 दर्पण में वैसी ही दिखती है।'), sameInMirror(181, 'side'), bi('1 and 8 look the same, and 181 reads the same backwards.', '1 और 8 वैसे ही दिखते हैं, और 181 उलटी भी वही है।')),
        tf(bi('686 looks the same in a mirror.', '686 दर्पण में वैसी ही दिखती है।'), sameInMirror(686, 'side'), bi('A 6 turns the wrong way in a mirror.', 'दर्पण में 6 उलटा दिखता है।')),
        tf(bi('Tiles in a floor pattern may overlap.', 'फर्श के पैटर्न में टाइलें एक-दूसरे पर चढ़ सकती हैं।'), false, bi('Tiles fit with no gaps and no overlaps.', 'टाइलें बिना खाली जगह और बिना एक-दूसरे पर चढ़े बैठती हैं।')),
        tf(bi('Pentagons with equal sides fill the space round a point.', 'बराबर भुजाओं वाले पंचभुज बिंदु के चारों ओर जगह भर देते हैं।'), fitRound(5) !== null, bi('3 pentagons leave a gap and 4 overlap.', '3 पंचभुज से खाली जगह बचती है और 4 एक-दूसरे पर चढ़ते हैं।')),
        tf(bi('A triangle with no equal sides has no line of symmetry.', 'बिना बराबर भुजाओं वाले त्रिभुज में कोई सममित रेखा नहीं होती।'), linesOf('uneven3') === 0, bi('No fold makes its halves match.', 'किसी भी मोड़ से इसके आधे भाग नहीं मिलते।')),
      ],
    },
  ],
};
