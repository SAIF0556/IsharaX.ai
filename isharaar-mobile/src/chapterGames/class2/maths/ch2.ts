/**
 * Chapter games for Class 2 Maths, chapter 2: Shapes Around Us (3D Shapes). Book: Joyful Mathematics,
 * bejm102.pdf / bhjm102.pdf. Game ids start with `c2-maths-ch2-`. Test: __tests__/chapterGames/class2/maths/ch2.test.ts.
 * Shape facts come from the lessons (`lineart/lessons/class2/maths/ch2.ts`).
 */
import { picture } from '@/chapterGames/build';
import { bi, numFill, textQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { solid, type SolidKind } from '@/lineart/gen/class2/maths/kit';
import { BOX_PARTS, CORNERS, INSTRUMENTS, SOLID_NAME, SOLIDS } from '@/lineart/lessons/class2/maths/ch2';

const name = (k: SolidKind): Bi => SOLID_NAME[k];
const others = (k: SolidKind, n: number): Bi[] => {
  const i = SOLIDS.indexOf(k);
  return [1, 2, 3, 4].map(s => SOLIDS[(i + s * n) % SOLIDS.length] ?? 'cube').filter((x, j, a) => x !== k && a.indexOf(x) === j).slice(0, 2).map(name);
};

/** Things around us and the solid each looks like (the book's pictures and our own). */
const THINGS: Array<[Bi, SolidKind]> = [
  [bi('drum', 'ड्रम'), INSTRUMENTS.drum],
  [bi('matka', 'मटका'), INSTRUMENTS.matka],
  [bi('shehnai', 'शहनाई'), INSTRUMENTS.shehnai],
  [bi('harmonium', 'हारमोनियम'), INSTRUMENTS.harmonium],
  [bi('dice', 'पासा'), 'cube'],
  [bi('pencil', 'पेंसिल'), 'cylinder'],
  [bi('ball', 'गेंद'), 'sphere'],
  [bi('trunk', 'संदूक'), 'cuboid'],
  [bi('ice-cream cone', 'आइसक्रीम कोन'), 'cone'],
  [bi('laddoo', 'लड्डू'), 'sphere'],
  [bi('gift box (all sides same)', 'उपहार पेटी (सब ओर बराबर)'), 'cube'],
  [bi('bottle', 'बोतल'), 'cylinder'],
  [bi('carrot', 'गाजर'), 'cone'],
  [bi('lunch box', 'टिफ़िन का डिब्बा'), 'cuboid'],
  [bi('globe', 'ग्लोब'), 'sphere'],
  [bi('chalk', 'चॉक'), 'cylinder'],
  [bi('party cap', 'पार्टी टोपी'), 'cone'],
  [bi('brick', 'ईंट'), 'cuboid'],
  [bi('orange', 'संतरा'), 'sphere'],
  [bi('ice cube', 'बर्फ़ का टुकड़ा'), 'cube'],
];

/** Five rounds of four things with four different shapes, taken from THINGS in order. */
function matchRounds(): Array<Array<[Bi, SolidKind]>> {
  const pool = [...THINGS];
  const rounds: Array<Array<[Bi, SolidKind]>> = [];
  while (pool.length >= 4 && rounds.length < 5) {
    const round: Array<[Bi, SolidKind]> = [];
    for (let i = 0; i < pool.length && round.length < 4; ) {
      const t = pool[i];
      if (t && !round.some(r => r[1] === t[1])) {
        round.push(t);
        pool.splice(i, 1);
      } else {
        i++;
      }
    }
    rounds.push(round);
  }
  return rounds;
}

const shapeScene = (k: SolidKind) => picture(d => solid(d, k, [160, 112], 150, { at: 0.1 }));

const cornersOf = (k: SolidKind): Bi => bi(`${CORNERS[k]} ${CORNERS[k] === 1 ? 'corner' : 'corners'}`, `${CORNERS[k]} ${CORNERS[k] === 1 ? 'कोना' : 'कोने'}`);

const ORDER_ROUNDS: Array<Array<[Bi, SolidKind]>> = [
  [
    [bi('ball', 'गेंद'), 'sphere'],
    [bi('party cap', 'पार्टी टोपी'), 'cone'],
    [bi('dice', 'पासा'), 'cube'],
  ],
  [
    [bi('orange', 'संतरा'), 'sphere'],
    [bi('carrot', 'गाजर'), 'cone'],
    [bi('brick', 'ईंट'), 'cuboid'],
  ],
  [
    [bi('globe', 'ग्लोब'), 'sphere'],
    [bi('ice-cream cone', 'आइसक्रीम कोन'), 'cone'],
    [bi('gift box', 'उपहार पेटी'), 'cuboid'],
  ],
  [
    [bi('laddoo', 'लड्डू'), 'sphere'],
    [bi('shehnai', 'शहनाई'), 'cone'],
    [bi('harmonium', 'हारमोनियम'), 'cuboid'],
  ],
  [
    [bi('matka', 'मटका'), 'sphere'],
    [bi('paper cone', 'कागज़ का कोन'), 'cone'],
    [bi('trunk', 'संदूक'), 'cuboid'],
  ],
];

const SORT_ROUNDS: Array<Array<[Bi, SolidKind]>> = [
  [
    [bi('ball', 'गेंद'), 'sphere'],
    [bi('dice', 'पासा'), 'cube'],
    [bi('bottle', 'बोतल'), 'cylinder'],
    [bi('carrot', 'गाजर'), 'cone'],
    [bi('orange', 'संतरा'), 'sphere'],
  ],
  [
    [bi('drum', 'ड्रम'), 'cylinder'],
    [bi('harmonium', 'हारमोनियम'), 'cuboid'],
    [bi('matka', 'मटका'), 'sphere'],
    [bi('shehnai', 'शहनाई'), 'cone'],
  ],
  [
    [bi('globe', 'ग्लोब'), 'sphere'],
    [bi('brick', 'ईंट'), 'cuboid'],
    [bi('chalk', 'चॉक'), 'cylinder'],
    [bi('party cap', 'पार्टी टोपी'), 'cone'],
    [bi('laddoo', 'लड्डू'), 'sphere'],
    [bi('lunch box', 'टिफ़िन का डिब्बा'), 'cuboid'],
  ],
  [
    [bi('pencil', 'पेंसिल'), 'cylinder'],
    [bi('ice cube', 'बर्फ़ का टुकड़ा'), 'cube'],
    [bi('ice-cream cone', 'आइसक्रीम कोन'), 'cone'],
    [bi('ball', 'गेंद'), 'sphere'],
  ],
  [
    [bi('pipe', 'पाइप'), 'cylinder'],
    [bi('trunk', 'संदूक'), 'cuboid'],
    [bi('gift box', 'उपहार पेटी'), 'cube'],
    [bi('orange', 'संतरा'), 'sphere'],
    [bi('paper cone', 'कागज़ का कोन'), 'cone'],
  ],
];

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch2-name-the-shape',
    kind: 'quiz',
    title: bi('Name the shape', 'आकृति का नाम बताओ'),
    rounds: (['cube', 'sphere', 'cone', 'cuboid', 'cylinder'] as SolidKind[]).map((k, i) =>
      textQuiz(bi('What is this shape called?', 'इस आकृति का नाम क्या है?'), name(k), others(k, 1 + (i % 2)), bi(`This is a ${name(k).en}.`, `यह ${name(k).hi} है।`), i, shapeScene(k)),
    ),
  },
  {
    id: 'c2-maths-ch2-match-things',
    kind: 'match',
    title: bi('Match the thing to its shape', 'वस्तु को आकृति से मिलाओ'),
    rounds: matchRounds().map(round => ({
      prompt: bi('Which shape does each thing look like?', 'हर वस्तु किस आकृति जैसी है?'),
      pairs: round.map(([t, k]) => ({ left: t, right: name(k) })),
      why: bi('Look for flat faces, round parts and pointed tips.', 'सपाट सतह, गोल भाग और नुकीली चोटी देखो।'),
    })),
  },
  {
    id: 'c2-maths-ch2-count-parts',
    kind: 'fill_blank',
    title: bi('Faces, edges, corners', 'सतह, किनारे, कोने'),
    rounds: [
      numFill(bi('A box has ___ faces.', 'डिब्बे में ___ सतहें होती हैं।'), BOX_PARTS.faces, [BOX_PARTS.corners, 4], bi('Top, bottom, front, back and two sides: 6.', 'ऊपर, नीचे, आगे, पीछे और दो बगल: 6।'), 0),
      numFill(bi('A box has ___ edges.', 'डिब्बे में ___ किनारे होते हैं।'), BOX_PARTS.edges, [BOX_PARTS.corners, BOX_PARTS.faces], bi('4 on top, 4 below and 4 standing: 12.', '4 ऊपर, 4 नीचे और 4 खड़े: 12।'), 1),
      numFill(bi('A box has ___ corners.', 'डिब्बे में ___ कोने होते हैं।'), BOX_PARTS.corners, [BOX_PARTS.faces, BOX_PARTS.edges], bi('4 corners on top and 4 below: 8.', '4 कोने ऊपर और 4 नीचे: 8।'), 2),
      numFill(bi('A cone has ___ corner.', 'शंकु में ___ कोना होता है।'), CORNERS.cone, [0, 2], bi('Its pointed tip is its only corner.', 'उसकी नुकीली चोटी ही उसका कोना है।'), 1),
      numFill(bi('A ball has ___ corners.', 'गेंद में ___ कोने होते हैं।'), CORNERS.sphere, [1, 2], bi('A ball is round all over. It has no corners.', 'गेंद हर ओर से गोल है। उसमें कोने नहीं।'), 0),
      numFill(bi('A dice has ___ corners.', 'पासे में ___ कोने होते हैं।'), CORNERS.cube, [BOX_PARTS.faces, 4], bi('A dice is a cube. A cube has 8 corners.', 'पासा घन है। घन में 8 कोने होते हैं।'), 2),
    ],
  },
  {
    id: 'c2-maths-ch2-true-false',
    kind: 'true_false',
    title: bi('True or false?', 'सही या गलत?'),
    rounds: [
      tf(bi('A drum looks like a cylinder.', 'ड्रम बेलन जैसा दिखता है।'), INSTRUMENTS.drum === 'cylinder', bi('It is round and long with flat round ends.', 'यह गोल, लंबा है और दोनों सिरे सपाट गोल हैं।')),
      tf(bi('A matka looks like a cone.', 'मटका शंकु जैसा दिखता है।'), (INSTRUMENTS.matka as SolidKind) === 'cone', bi('A matka is round all over, like a sphere.', 'मटका हर ओर से गोल है, गोले जैसा।')),
      tf(bi('A ball has no corners.', 'गेंद में कोई कोना नहीं होता।'), CORNERS.sphere === 0, bi('A sphere is round all over.', 'गोला हर ओर से गोल है।')),
      tf(bi('A cone has 2 corners.', 'शंकु में 2 कोने होते हैं।'), CORNERS.cone === 2, bi('A cone has only 1 corner, at its tip.', 'शंकु में केवल 1 कोना है, चोटी पर।')),
      tf(bi('A gift box has 6 faces.', 'उपहार पेटी में 6 सतहें होती हैं।'), BOX_PARTS.faces === 6, bi('Heena needed 6 stars, one for each face.', 'हिना को हर सतह के लिए एक, कुल 6 सितारे चाहिए थे।')),
      tf(bi('A harmonium looks like a sphere.', 'हारमोनियम गोले जैसा दिखता है।'), (INSTRUMENTS.harmonium as SolidKind) === 'sphere', bi('It is a box shape: a cuboid.', 'यह डिब्बे जैसा है: घनाभ।')),
    ],
  },
  {
    id: 'c2-maths-ch2-corners-sort',
    kind: 'sort',
    title: bi('Corners or no corners?', 'कोने हैं या नहीं?'),
    rounds: SORT_ROUNDS.map(set => ({
      prompt: bi('Sort the things.', 'वस्तुओं को छाँटो।'),
      bins: [bi('No corners', 'कोई कोना नहीं'), bi('Has corners', 'कोने हैं')],
      items: set.map(([t, k]) => ({ text: t, bin: CORNERS[k] === 0 ? 0 : 1 })),
      why: bi('Round things like balls and bottles have no corners.', 'गेंद और बोतल जैसी गोल चीज़ों में कोने नहीं होते।'),
    })),
  },
  {
    id: 'c2-maths-ch2-fewest-corners',
    kind: 'order',
    title: bi('Fewest corners first', 'सबसे कम कोने पहले'),
    rounds: ORDER_ROUNDS.map(set => ({
      prompt: bi('Order from fewest to most corners.', 'सबसे कम से सबसे अधिक कोनों के क्रम में रखो।'),
      items: [...set].sort((a, b) => CORNERS[a[1]] - CORNERS[b[1]]).map(([t]) => t),
      why: bi(
        set.map(([t, k]) => `${t.en}: ${cornersOf(k).en}`).join(', ') + '.',
        set.map(([t, k]) => `${t.hi}: ${cornersOf(k).hi}`).join(', ') + '।',
      ),
    })),
  },
];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 2,
  topicId: 'class2.maths.2',
  games: GAMES,
};
