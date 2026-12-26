/**
 * Chapter games for Class 4 Maths, chapter 2: Hide and Seek (लुका-छिपी). Book: Maths Mela, demm102.pdf /
 * dhmm102.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch2-`. Test: __tests__/chapterGames/class4/maths/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { numFill, numQuiz, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import {
  BHOLU_GRID,
  BRICK,
  DESKS,
  ROUTE_A,
  ROUTE_B,
  START,
  THING_NAME,
  TREASURE,
  VIEW,
  board,
  drawThing,
  placeOf,
  routeLength,
  stepsBetween,
  treasureGrid,
  type GridThing,
} from '@/lineart/lessons/class4/maths/ch2';

const cap = (b: Bi): Bi => bi(b.en.charAt(0).toUpperCase() + b.en.slice(1), b.hi);
const where = (row: number, col: number): Bi => bi(`row ${row}, column ${col}`, `पंक्ति ${row}, स्तंभ ${col}`);

/** The treasure-hunt grid of the book (4 × 4, start left of row 1). */
function treasurePic(d: Draw, ring?: GridThing, from?: GridThing): void {
  const b = treasureGrid(d, 110, 196, 44, 0.1);
  if (from) d.circle(b.cell(placeOf(from).col, placeOf(from).row), 20, { role: 'primary', stroke: 3, dash: true, at: 0.6 });
  if (ring) d.circle(b.cell(placeOf(ring).col, placeOf(ring).row), 20, { role: 'accent', stroke: 3, at: 0.8 });
}

/** Bholu's 3 × 3 grid after Rani's clues. */
function bholuPic(d: Draw): void {
  const b = board(d, 3, 3, 120, 200, 54, 0.1);
  BHOLU_GRID.forEach(x => drawThing(d, x.thing, b.cell(x.col, x.row), 17, 0.3));
}

const FIND: ReadonlyArray<{ grid: 'treasure' | 'bholu'; thing: GridThing; wrongs: readonly [GridThing, GridThing] }> = [
  { grid: 'treasure', thing: 'mango', wrongs: ['cat', 'flower'] },
  { grid: 'bholu', thing: 'pencil', wrongs: ['eraser', 'ball'] },
  { grid: 'treasure', thing: 'car', wrongs: ['flower', 'cat'] },
  { grid: 'bholu', thing: 'eraser', wrongs: ['pencil', 'bottle'] },
  { grid: 'treasure', thing: 'cat', wrongs: ['mango', 'orange'] },
  { grid: 'treasure', thing: 'orange', wrongs: ['car', 'mango'] },
];
const cellOf = (grid: 'treasure' | 'bholu', t: GridThing) => (grid === 'treasure' ? placeOf(t) : (BHOLU_GRID.find(x => x.thing === t) ?? { col: 0, row: 0 }));

/** Step counts asked in the steps quiz: from START or from one thing to another. */
const STEP_ROUNDS: ReadonlyArray<{ from: GridThing | 'start'; to: GridThing }> = [
  { from: 'start', to: 'cat' },
  { from: 'start', to: 'mango' },
  { from: 'start', to: 'flower' },
  { from: 'cat', to: 'flower' },
  { from: 'start', to: 'car' },
  { from: 'car', to: 'orange' },
];
const posOf = (x: GridThing | 'start') => (x === 'start' ? START : placeOf(x));
export const stepsOf = (from: GridThing | 'start', to: GridThing): number => stepsBetween(posOf(from), posOf(to));
const fromName = (x: GridThing | 'start'): Bi => (x === 'start' ? bi('START', 'प्रारंभ') : bi(`the ${THING_NAME[x].en}`, THING_NAME[x].hi));
const moveWords = (from: GridThing | 'start', to: GridThing): Bi => {
  const a = posOf(from);
  const b = placeOf(to);
  const dc = b.col - a.col;
  const dr = b.row - a.row;
  const h = dc === 0 ? null : bi(`${Math.abs(dc)} ${dc > 0 ? 'right' : 'left'}`, `${Math.abs(dc)} ${dc > 0 ? 'दाएँ' : 'बाएँ'}`);
  const v = dr === 0 ? null : bi(`${Math.abs(dr)} ${dr > 0 ? 'up' : 'down'}`, `${Math.abs(dr)} ${dr > 0 ? 'ऊपर' : 'नीचे'}`);
  const parts = [h, v].filter((p): p is Bi => p !== null);
  return bi(parts.map(p => p.en).join(' and '), parts.map(p => p.hi).join(' और '));
};

/** Moves from START that land on a thing, for the match game. */
const MOVES: readonly GridThing[] = ['orange', 'cat', 'mango', 'car'];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 2,
  topicId: 'class4.maths.2',
  games: [
    {
      id: 'c4-maths-ch2-grid-find',
      kind: 'quiz',
      title: bi('What is in this box?', 'इस खाने में क्या है?'),
      intro: bi('Rows are counted from the bottom, columns from the left.', 'पंक्तियाँ नीचे से गिनो, स्तंभ बाईं ओर से।'),
      rounds: FIND.map(({ grid, thing, wrongs }, i) => {
        const c = cellOf(grid, thing);
        return textQuiz(
          bi(`What is in row ${c.row}, column ${c.col}?`, `पंक्ति ${c.row}, स्तंभ ${c.col} में क्या है?`),
          cap(THING_NAME[thing]),
          wrongs.map(w => cap(THING_NAME[w])),
          bi(`Go up to row ${c.row}, then across to column ${c.col}.`, `पंक्ति ${c.row} तक ऊपर जाओ, फिर स्तंभ ${c.col} तक।`),
          i % 3,
          picture(d => (grid === 'treasure' ? treasurePic(d) : bholuPic(d))),
        );
      }),
    },
    {
      id: 'c4-maths-ch2-steps',
      kind: 'quiz',
      title: bi('How many steps?', 'कितने कदम?'),
      intro: bi('Move only up, down, left or right. No slanting steps.', 'केवल ऊपर, नीचे, बाएँ या दाएँ चलो। तिरछे कदम नहीं।'),
      rounds: STEP_ROUNDS.map(({ from, to }, i) => {
        const n = stepsOf(from, to);
        return numQuiz(
          bi(`How many steps from ${fromName(from).en} to the ${THING_NAME[to].en}?`, `${fromName(from).hi} से ${THING_NAME[to].hi} तक कितने कदम?`),
          n,
          [n + 2, n - 1],
          bi(`${moveWords(from, to).en}: ${n} steps.`, `${moveWords(from, to).hi}: ${n} कदम।`),
          (i * 2) % 3,
          picture(d => treasurePic(d, to, from === 'start' ? undefined : from)),
        );
      }),
    },
    {
      id: 'c4-maths-ch2-match',
      kind: 'match',
      title: bi('Match the places and views', 'स्थान और दृश्य मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each view with how you look.', 'हर दृश्य को देखने के ढंग से मिलाओ।'),
          [
            [cap(VIEW.top), bi('looking down from above', 'ऊपर से नीचे देखना')],
            [cap(VIEW.front), bi('looking straight at the front', 'सीधे सामने से देखना')],
            [cap(VIEW.side), bi('looking from the left or right', 'बाईं या दाईं ओर से देखना')],
          ],
        ),
        pairs(
          bi('Match each solid with its top view.', 'हर ठोस को उसके शीर्ष दृश्य से मिलाओ।'),
          [
            [bi('standing cylinder', 'खड़ा बेलन'), bi('circle', 'वृत्त')],
            [bi('cube', 'घन'), bi('square', 'वर्ग')],
            [bi('brick lying flat', 'लेटी हुई ईंट'), bi('long rectangle', 'लंबा आयत')],
            [bi('cone', 'शंकु'), bi('circle with a dot', 'बिंदु वाला वृत्त')],
          ],
          bi('From the top we see the face on top.', 'ऊपर से हमें ऊपर वाला फलक दिखता है।'),
        ),
        pairs(
          bi(`Match each view of the brick with its size.`, `ईंट के हर दृश्य को उसकी माप से मिलाओ।`),
          [
            [cap(VIEW.top), bi(`${BRICK.long} cm by ${BRICK.wide} cm`, `${BRICK.long} सेमी × ${BRICK.wide} सेमी`)],
            [cap(VIEW.front), bi(`${BRICK.long} cm by ${BRICK.high} cm`, `${BRICK.long} सेमी × ${BRICK.high} सेमी`)],
            [cap(VIEW.side), bi(`${BRICK.wide} cm by ${BRICK.high} cm`, `${BRICK.wide} सेमी × ${BRICK.high} सेमी`)],
          ],
          bi('Each view shows two of the three sizes.', 'हर दृश्य तीन में से दो माप दिखाता है।'),
        ),
        pairs(
          bi('Bholu’s grid: match each thing with its box.', 'भोलू का जाल: हर वस्तु को उसके खाने से मिलाओ।'),
          BHOLU_GRID.slice(0, 4).map(x => [cap(THING_NAME[x.thing]), where(x.row, x.col)] as const),
          bi('Row 1 is at the bottom and column 1 on the left.', 'पंक्ति 1 नीचे है और स्तंभ 1 बाईं ओर।'),
        ),
        pairs(
          bi('Classroom: match each thing with its desk.', 'कक्षा: हर वस्तु को उसकी मेज से मिलाओ।'),
          DESKS.map(x => [x.what === 'jagat' ? bi('Jagat', 'जगत') : cap(THING_NAME[x.what]), bi(`row ${x.row}, desk ${x.desk}`, `पंक्ति ${x.row}, मेज ${x.desk}`)] as const),
          bi('Row 1 is next to the board. Desks are counted from the left.', 'पंक्ति 1 श्यामपट के पास है। मेजें बाईं ओर से गिनी जाती हैं।'),
        ),
        pairs(
          bi('From START, match each walk with where it ends.', 'प्रारंभ से हर चाल को उसके अंत से मिलाओ।'),
          MOVES.map(t => [moveWords('start', t), cap(THING_NAME[t])] as const),
          bi('Count the steps right first, then up.', 'पहले दाएँ के कदम गिनो, फिर ऊपर के।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Is this seen from the top or from the front?', 'यह ऊपर से दिखता है या सामने से?'),
          [bi('from the top', 'ऊपर से'), bi('from the front', 'सामने से')],
          [
            [bi('tree as a round bush', 'गोल झुरमुट जैसा पेड़'), bi('cylinder as a circle', 'वृत्त जैसा बेलन'), bi('cone as a circle with a dot', 'बिंदु वाले वृत्त जैसा शंकु')],
            [bi('tree with its trunk', 'तने वाला पेड़'), bi('cylinder as a rectangle', 'आयत जैसा बेलन'), bi('cone as a triangle', 'त्रिभुज जैसा शंकु')],
          ],
          bi('From the top we cannot see how tall a thing is.', 'ऊपर से किसी वस्तु की ऊँचाई नहीं दिखती।'),
        ),
        sorted(
          bi('Bholu’s grid: which row is each thing in?', 'भोलू का जाल: हर वस्तु किस पंक्ति में है?'),
          [1, 2, 3].map(r => bi(`row ${r}`, `पंक्ति ${r}`)),
          [1, 2, 3].map(r => BHOLU_GRID.filter(x => x.row === r).map(x => cap(THING_NAME[x.thing]))),
          bi('The top row is row 3.', 'सबसे ऊपर की पंक्ति, पंक्ति 3 है।'),
        ),
        sorted(
          bi('Classroom: which row is each thing in?', 'कक्षा: हर वस्तु किस पंक्ति में है?'),
          [1, 2, 3].map(r => bi(`row ${r}`, `पंक्ति ${r}`)),
          [1, 2, 3].map(r => DESKS.filter(x => x.row === r).map(x => (x.what === 'jagat' ? bi('Jagat', 'जगत') : cap(THING_NAME[x.what])))),
        ),
        sorted(
          bi('Treasure grid: fewer than 5 steps from START, or 5 and more?', 'खजाने का जाल: प्रारंभ से 5 से कम कदम, या 5 और अधिक?'),
          [bi('fewer than 5', '5 से कम'), bi('5 or more', '5 या अधिक')],
          [TREASURE.filter(x => stepsBetween(START, x) < 5).map(x => cap(THING_NAME[x.thing])), TREASURE.filter(x => stepsBetween(START, x) >= 5).map(x => cap(THING_NAME[x.thing]))],
          bi('Add the steps right and the steps up.', 'दाएँ और ऊपर के कदम जोड़ो।'),
        ),
        sorted(
          bi('In the grid game, which moves are allowed?', 'जाल के खेल में कौन-सी चालें मान्य हैं?'),
          [bi('allowed', 'मान्य'), bi('not allowed', 'मान्य नहीं')],
          [
            [bi('2 steps up', '2 कदम ऊपर'), bi('3 steps left', '3 कदम बाएँ'), bi('1 step down', '1 कदम नीचे')],
            [bi('1 step slanting', '1 तिरछा कदम'), bi('a jump over the corner', 'कोने के ऊपर से कूद')],
          ],
          bi('Only up, down, left or right.', 'केवल ऊपर, नीचे, बाएँ या दाएँ।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('A hut can hide a child behind it from someone in front.', 'झोंपड़ी अपने पीछे के बच्चे को सामने वाले से छिपा सकती है।'), true, bi('The hut blocks the way you look.', 'झोंपड़ी देखने का रास्ता रोकती है।')),
        tf(bi('From the top of a tree, Mini sees more of the children.', 'पेड़ के ऊपर से मिनी को ज़्यादा बच्चे दिखते हैं।'), true, bi('From high up, fewer things are in the way.', 'ऊँचाई से कम चीज़ें बीच में आती हैं।')),
        tf(bi('The top view of a tree shows its trunk clearly.', 'पेड़ के शीर्ष दृश्य में तना साफ़ दिखता है।'), false, bi('From the top, the leaves hide the trunk.', 'ऊपर से पत्तियाँ तने को छिपा देती हैं।')),
        tf(bi('Three drawings of one brick can all look different.', 'एक ही ईंट के तीन रेखाचित्र अलग-अलग दिख सकते हैं।'), true, bi('Each is drawn from a different side.', 'हर एक अलग ओर से बनाया गया है।')),
        tf(bi('In Bholu’s grid, row 1 is the top row.', 'भोलू के जाल में पंक्ति 1 सबसे ऊपर है।'), false, bi('Row 1 is at the bottom.', 'पंक्ति 1 सबसे नीचे है।')),
        tf(
          bi(`From START, the flower is ${stepsOf('start', 'flower')} steps away.`, `प्रारंभ से पुष्प ${stepsOf('start', 'flower')} कदम दूर है।`),
          true,
          bi(`4 right and 3 up: ${stepsOf('start', 'flower')}.`, `4 दाएँ और 3 ऊपर: ${stepsOf('start', 'flower')}।`),
        ),
        tf(bi('Every path to the flower takes a different number of steps.', 'पुष्प तक हर मार्ग में अलग गिनती के कदम लगते हैं।'), false, bi('Short paths all take 4 right and 3 up.', 'सभी छोटे मार्गों में 4 दाएँ और 3 ऊपर लगते हैं।')),
        tf(
          bi(`Route A to the stage is shorter than route B.`, `मंच तक मार्ग A, मार्ग B से छोटा है।`),
          routeLength(ROUTE_A) < routeLength(ROUTE_B),
          bi(`A is ${routeLength(ROUTE_A)} blocks, B is ${routeLength(ROUTE_B)}.`, `A ${routeLength(ROUTE_A)} खंड है, B ${routeLength(ROUTE_B)}।`),
        ),
      ],
    },
    {
      id: 'c4-maths-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word or number that fits.', 'सही शब्द या संख्या चुनो।'),
      rounds: [
        textFill(bi('Looking down from above gives the ___ view.', 'ऊपर से नीचे देखने पर ___ दृश्य मिलता है।'), bi('top', 'शीर्ष'), [bi('front', 'अग्र'), bi('side', 'पार्श्व')], bi('Above means from the top.', 'ऊपर से मतलब शीर्ष।'), 0),
        textFill(bi('From the front, a cone looks like a ___.', 'सामने से शंकु ___ जैसा दिखता है।'), bi('triangle', 'त्रिभुज'), [bi('circle', 'वृत्त'), bi('square', 'वर्ग')], bi('Its two sloping sides meet at the tip.', 'उसकी दो तिरछी भुजाएँ नोक पर मिलती हैं।'), 1),
        numFill(
          bi('From START, the mango is ___ steps away.', 'प्रारंभ से आम ___ कदम दूर है।'),
          stepsOf('start', 'mango'),
          [4, 6],
          bi(`3 right and 2 up: ${stepsOf('start', 'mango')}.`, `3 दाएँ और 2 ऊपर: ${stepsOf('start', 'mango')}।`),
          2,
        ),
        textFill(bi('The ball is in the bottom ___ corner of Bholu’s grid.', 'भोलू के जाल में गेंद नीचे ___ कोने में है।'), bi('left', 'बाएँ'), [bi('right', 'दाएँ')], bi('Row 1, column 1 is bottom left.', 'पंक्ति 1, स्तंभ 1 नीचे बाईं ओर है।'), 0),
        numFill(
          bi('Mini walks 4 steps right from START. Then 2 left and 1 up. She has walked ___ steps.', 'मिनी प्रारंभ से 4 कदम दाएँ चलती है। फिर 2 बाएँ और 1 ऊपर। वह कुल ___ कदम चली।'),
          4 + 2 + 1,
          [3, 5],
          bi('4 + 2 + 1 = 7.', '4 + 2 + 1 = 7।'),
          1,
        ),
        textFill(bi('A map shows a place as it looks from the ___.', 'मानचित्र किसी जगह को वैसा दिखाता है जैसी वह ___ से दिखती है।'), bi('top', 'ऊपर'), [bi('side', 'बगल'), bi('back', 'पीछे')], bi('Like a drone picture.', 'ड्रोन के छायाचित्र जैसा।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch2-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(
          bi('Treasure grid: fewest steps from START first.', 'खजाने का जाल: प्रारंभ से सबसे कम कदम वाला पहले।'),
          (['cat', 'orange', 'mango', 'flower'] as const).map(t => bi(`${THING_NAME[t].en} (${stepsOf('start', t)})`, `${THING_NAME[t].hi} (${stepsOf('start', t)})`)),
          bi('3, 4, 5, 7 steps.', '3, 4, 5, 7 कदम।'),
        ),
        ordered(
          bi('Order the treasure hunt.', 'खजाने की खोज को क्रम में लगाओ।'),
          [
            bi('Jagat thinks of a thing', 'जगत एक वस्तु सोचता है'),
            bi('Mini walks 4 steps right', 'मिनी 4 कदम दाएँ चलती है'),
            bi('Jagat shows 3 steps away', 'जगत बताता है: 3 कदम दूर'),
            bi('Mini goes 2 left, 1 up', 'मिनी 2 बाएँ, 1 ऊपर जाती है'),
            bi('Jagat shows 2 steps away', 'जगत बताता है: 2 कदम दूर'),
          ],
        ),
        ordered(
          bi('The water man’s way to the kitchen, in order.', 'पानी वाले का रसोईघर तक का मार्ग, क्रम में।'),
          [bi('come in at the entrance', 'प्रवेश द्वार से अंदर आओ'), bi('turn right', 'दाईं ओर मुड़ो'), bi('walk 2 blocks', '2 खंड चलो'), bi('turn left', 'बाईं ओर मुड़ो'), bi('reach the kitchen', 'रसोईघर पहुँचो')],
        ),
        ordered(
          bi('Bholu’s grid: rows from bottom to top.', 'भोलू का जाल: पंक्तियाँ नीचे से ऊपर।'),
          [bi('row 1: ball', 'पंक्ति 1: गेंद'), bi('row 2: apple', 'पंक्ति 2: सेब'), bi('row 3: pencil, bottle, eraser', 'पंक्ति 3: पेंसिल, बोतल, रबड़')],
        ),
        ordered(
          bi('From START: shortest walk first.', 'प्रारंभ से: सबसे छोटी चाल पहले।'),
          (['cat', 'mango', 'flower'] as const).map(t => bi(`to the ${THING_NAME[t].en}: ${moveWords('start', t).en}`, `${THING_NAME[t].hi} तक: ${moveWords('start', t).hi}`)),
          bi(`${stepsOf('start', 'cat')}, ${stepsOf('start', 'mango')}, then ${stepsOf('start', 'flower')} steps.`, `${stepsOf('start', 'cat')}, ${stepsOf('start', 'mango')}, फिर ${stepsOf('start', 'flower')} कदम।`),
        ),
      ],
    },
  ],
};
