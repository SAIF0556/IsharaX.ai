/**
 * Chapter games for Class 2 Maths, chapter 4: Shadow Story (Togalu). Book: Joyful Mathematics, bejm104.pdf /
 * bhjm104.pdf. Game ids start with `c2-maths-ch4-`. Test: __tests__/chapterGames/class2/maths/ch4.test.ts.
 * Facts come from the lessons (`lineart/lessons/class2/maths/ch4.ts`).
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, textQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { FLAT_CORNERS, FLAT_NAME, FRIENDS, KIKKU, MOTHER, SUN, atCorner, flat, foldedCorners, letterPairs, shadowHalf, shadowLength, SQUARE_PAPER, tileJumps, type Flat } from '@/lineart/lessons/class2/maths/ch4';

const name = (k: Flat): Bi => FLAT_NAME[k];

/** Things and the flat shape they hide (the book's Hide and Seek things first, then our own). */
const MATCH: Array<Array<[Bi, Flat]>> = [
  [
    [bi('clock', 'घड़ी'), 'circle'],
    [bi('shoe box face', 'जूते के डिब्बे की सतह'), 'rectangle'],
    [bi('tent', 'तंबू'), 'triangle'],
    [bi('carrom board', 'कैरम बोर्ड'), 'square'],
  ],
  [
    [bi('bangle', 'चूड़ी'), 'circle'],
    [bi('photo frame', 'फ़ोटो फ़्रेम'), 'rectangle'],
    [bi('flag', 'झंडी'), 'triangle'],
    [bi('window pane', 'खिड़की का शीशा'), 'square'],
  ],
  [
    [bi('coin', 'सिक्का'), 'circle'],
    [bi('TV screen', 'टीवी की स्क्रीन'), 'rectangle'],
    [bi('samosa', 'समोसा'), 'triangle'],
    [bi('chessboard', 'शतरंज का बोर्ड'), 'square'],
  ],
  [
    [bi('plate', 'थाली'), 'circle'],
    [bi('door', 'दरवाज़ा'), 'rectangle'],
    [bi('road sign', 'सड़क का संकेत'), 'triangle'],
    [bi('square tile', 'वर्गाकार टाइल'), 'square'],
  ],
  [
    [bi('bottle cap', 'बोतल का ढक्कन'), 'circle'],
    [bi('eraser', 'रबड़'), 'rectangle'],
    [bi('folded paper', 'मुड़ा काग़ज़'), 'triangle'],
    [bi('paper sheet', 'वर्गाकार काग़ज़'), 'square'],
  ],
];

const SORT: Array<Array<[Bi, boolean]>> = [
  [
    [bi('book', 'किताब'), true],
    [bi('ball', 'गेंद'), false],
    [bi('door', 'दरवाज़ा'), true],
    [bi('clock', 'घड़ी'), false],
    [bi('watermelon', 'तरबूज़'), false],
  ],
  [
    [bi('photo frame', 'फ़ोटो फ़्रेम'), true],
    [bi('bangle', 'चूड़ी'), false],
    [bi('carrom board', 'कैरम बोर्ड'), true],
    [bi('coin', 'सिक्का'), false],
  ],
  [
    [bi('TV', 'टीवी'), true],
    [bi('plate', 'थाली'), false],
    [bi('tent', 'तंबू'), true],
    [bi('round table', 'गोल मेज़'), false],
    [bi('shoe box', 'जूते का डिब्बा'), true],
  ],
  [
    [bi('window', 'खिड़की'), true],
    [bi('bottle cap', 'बोतल का ढक्कन'), false],
    [bi('eraser', 'रबड़'), true],
    [bi('orange', 'संतरा'), false],
  ],
  [
    [bi('table top', 'मेज़ का ऊपरी भाग'), true],
    [bi('wheel', 'पहिया'), false],
    [bi('flag', 'झंडी'), true],
    [bi('roti', 'रोटी'), false],
    [bi('chessboard', 'शतरंज का बोर्ड'), true],
    [bi('ball', 'गेंद'), false],
  ],
];

const cornerScene = (k: Flat, folded = false) =>
  picture(d =>
    folded
      ? d.poly(
          [
            [100, 50],
            [220, 50],
            [220, 170],
          ],
          { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.1 },
        )
      : flat(d, k, [160, 112], 150, { at: 0.1 }),
  );

const ORDER: Array<[number, number]> = [
  [KIKKU.start, KIKKU.by],
  [MOTHER.start, MOTHER.by],
  [5, 5],
  [7, 7],
  [1, 6],
];

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch4-where-to-hide',
    kind: 'match',
    title: bi('Where can each shape hide?', 'हर आकृति कहाँ छिपे?'),
    rounds: MATCH.map(set => ({
      prompt: bi('Match each thing to its shape.', 'हर चीज़ को उसकी आकृति से मिलाओ।'),
      pairs: set.map(([t, k]) => ({ left: t, right: name(k) })),
      why: bi('Look at the outline: round, 4 sides or 3 sides.', 'किनारा देखो: गोल, 4 भुजाएँ या 3 भुजाएँ।'),
    })),
  },
  {
    id: 'c2-maths-ch4-count-corners',
    kind: 'quiz',
    title: bi('Count the corners', 'कोने गिनो'),
    rounds: (['triangle', 'square', 'circle', 'rectangle', 'triangle'] as Flat[]).map((k, i) =>
      numQuiz(bi('How many corners does this shape have?', 'इस आकृति में कितने कोने हैं?'), FLAT_CORNERS[k], [0, 3, 4, 2], bi(`A ${name(k).en} has ${FLAT_CORNERS[k]} corners.`, `${name(k).hi} में ${FLAT_CORNERS[k]} कोने होते हैं।`), i, cornerScene(k, i === 4)),
    ),
  },
  {
    id: 'c2-maths-ch4-corners-edges',
    kind: 'fill_blank',
    title: bi('Corners and edges', 'कोने और किनारे'),
    rounds: [
      numFill(bi('A square sheet has ___ corners.', 'वर्गाकार काग़ज़ के ___ कोने हैं।'), SQUARE_PAPER.length, [3, 0], bi('Count them: 4 corners.', 'गिनो: 4 कोने।'), 0),
      numFill(bi('Fold it corner to corner. The triangle has ___ corners.', 'कोने से कोना मोड़ो। त्रिभुज के ___ कोने हैं।'), foldedCorners(SQUARE_PAPER).length, [4, 2], bi('Two corners meet, so 3 are left.', 'दो कोने मिल जाते हैं, 3 बचते हैं।'), 1),
      numFill(bi('A triangle has ___ edges.', 'त्रिभुज के ___ किनारे हैं।'), FLAT_CORNERS.triangle, [4, 2], bi('3 straight edges meet at 3 corners.', '3 सीधे किनारे 3 कोनों पर मिलते हैं।'), 2),
      numFill(bi('A rectangle has ___ corners.', 'आयत के ___ कोने हैं।'), FLAT_CORNERS.rectangle, [3, 6], bi('A table top has 4 corners.', 'मेज़ के ऊपरी भाग के 4 कोने हैं।'), 1),
      numFill(bi('A circle has ___ corners.', 'वृत्त के ___ कोने हैं।'), FLAT_CORNERS.circle, [1, 4], bi('A curved edge has no corners.', 'घुमावदार किनारे में कोने नहीं होते।'), 0),
      numFill(bi('At the table, ___ friends stood at corners.', 'मेज़ पर ___ मित्र कोनों पर खड़े थे।'), FRIENDS.filter(f => atCorner(f.at)).length, [5, 3], bi('Paramjeet, Naysa, Seema and Udit: 4. Wasim was not.', 'परमजीत, नायसा, सीमा और उदित: 4। वसीम नहीं।'), 2),
    ],
  },
  {
    id: 'c2-maths-ch4-shadow-true-false',
    kind: 'true_false',
    title: bi('Shadows: true or false?', 'परछाई: सही या गलत?'),
    rounds: [
      tf(bi('A shadow forms where light is blocked.', 'जहाँ रोशनी रुकती है, वहाँ परछाई बनती है।'), true, bi('Light goes straight; the thing stops it.', 'रोशनी सीधी चलती है; चीज़ उसे रोकती है।')),
      tf(bi('Bring the torch closer: the shadow gets bigger.', 'टॉर्च पास लाओ: परछाई बड़ी हो जाती है।'), shadowHalf(110, 160, 280, 16) > shadowHalf(40, 160, 280, 16), bi('Closer, the thing blocks more light.', 'पास होने पर चीज़ अधिक रोशनी रोकती है।')),
      tf(bi('Your shadow is longest at noon.', 'तुम्हारी परछाई दोपहर में सबसे लंबी होती है।'), shadowLength(1, SUN.noon) > shadowLength(1, SUN.morning), bi('At noon the sun is high, so the shadow is short.', 'दोपहर में सूरज ऊपर होता है, परछाई छोटी होती है।')),
      tf(bi('Your shadow is long in the morning.', 'सुबह तुम्हारी परछाई लंबी होती है।'), shadowLength(1, SUN.morning) > shadowLength(1, SUN.noon), bi('The morning sun is low.', 'सुबह सूरज नीचे होता है।')),
      tf(bi('In the dark, with no light, there is no shadow.', 'अँधेरे में, बिना रोशनी के, परछाई नहीं बनती।'), true, bi('A shadow needs light.', 'परछाई के लिए रोशनी चाहिए।')),
      tf(bi('A round table has 4 corners.', 'गोल मेज़ के 4 कोने होते हैं।'), FLAT_CORNERS.circle === 4, bi('Its edge is curved; it has no corners.', 'इसका किनारा घुमावदार है; कोई कोना नहीं।')),
    ],
  },
  {
    id: 'c2-maths-ch4-straight-or-curved',
    kind: 'sort',
    title: bi('Straight or curved edges?', 'सीधे या घुमावदार किनारे?'),
    rounds: SORT.map(set => ({
      prompt: bi('Sort the things by their edges.', 'चीज़ों को किनारों के अनुसार छाँटो।'),
      bins: [bi('Straight edges', 'सीधे किनारे'), bi('Curved edges', 'घुमावदार किनारे')],
      items: set.map(([t, straight]) => ({ text: t, bin: straight ? 0 : 1 })),
      why: bi('Things with straight edges have corners; round things do not.', 'सीधे किनारों वाली चीज़ों में कोने होते हैं; गोल चीज़ों में नहीं।'),
    })),
  },
  {
    id: 'c2-maths-ch4-what-next',
    kind: 'quiz',
    title: bi('What comes next?', 'आगे क्या आएगा?'),
    rounds: [
      ...ORDER.map(([start, by], i) => {
        const seq = tileJumps(start, by, start + by * 3);
        return numQuiz(bi(`${seq.slice(0, 3).join(', ')}, ...`, `${seq.slice(0, 3).join(', ')}, ...`), seq[3] ?? 0, [(seq[3] ?? 0) + 1, (seq[3] ?? 0) - 1, (seq[2] ?? 0) + 1], bi(`Add ${by} each time.`, `हर बार ${by} जोड़ो।`), i);
      }),
      textQuiz(bi(`${letterPairs('next', 3).join(' ')} ...`, `${letterPairs('next', 3).join(' ')} ...`), num(letterPairs('next', 4)[3] ?? ''), [num('DD'), num('CE')], bi('Each pair starts with the last letter of the one before.', 'हर जोड़ा पिछले जोड़े के आखिरी अक्षर से शुरू होता है।'), 2),
    ],
  },
  {
    id: 'c2-maths-ch4-jumps-in-order',
    kind: 'order',
    title: bi('Jumps in order', 'कूद क्रम से'),
    rounds: ORDER.map(([start, by]) => ({
      prompt: bi(`Jump ${by} at a time from ${start}. Smallest first.`, `${start} से ${by}-${by} कूदो। सबसे छोटी पहले।`),
      items: tileJumps(start, by, start + by * 3).map(n => num(n)),
      why: bi(`Each jump adds ${by}.`, `हर कूद में ${by} जुड़ता है।`),
    })),
  },
];

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 4,
  topicId: 'class2.maths.4',
  games: GAMES,
};
