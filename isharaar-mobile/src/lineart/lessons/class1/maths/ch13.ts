/**
 * Picture lessons for Class 1 Maths, chapter 13: So Many Toys (Data Handling) (खिलौने ही खिलौने (आँकड़ों के साथ कार्य)).
 * Book: Joyful Mathematics, aejm113.pdf / ahjm113.pdf.
 *
 * Counting toys in a cupboard, putting each kind in its own row, comparing with more than / less than, flowers by
 * colour (our own numbers: the book's garden cannot be counted reliably), and a choice of the puzzles that follow.
 * Our own sentences and drawings; every count, sum and answer is worked out from the data.
 */
import { cashRow, cashTotal, type Cash } from '@/lineart/gen/class1/maths/pictures12';
import { bi, pickNumber, pickWord } from '@/lineart/gen/class1/maths/kit';
import {
  ballGamePicture,
  COLOUR_WORDS,
  comparePicture,
  cupboardPicture,
  DIGIT_SEGS,
  evalSum,
  flowerRow,
  fruitPicture,
  gilluPicture,
  glassesPicture,
  hiddenCardsPicture,
  jumpsBackPicture,
  matchstickPicture,
  numberCrossPicture,
  pictograph,
  relation,
  RELATION_WORDS,
  seedChartPicture,
  SHAPE_WORDS,
  shapeGridPicture,
  TOY_WORDS,
  toyRow,
  vBallsPicture,
  type FlowerColour,
  type Shape,
  type Toy,
} from '@/lineart/gen/class1/maths/pictures13';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's toys, our flower numbers, and the puzzle data. */
export const CH13 = {
  toys: { elephant: 4, teddy: 3, car: 2, doll: 5 },
  shelves: [
    ['teddy', 'car', 'doll', 'teddy', 'elephant', 'car', 'teddy'],
    ['doll', 'elephant', 'doll', 'elephant', 'doll', 'elephant', 'doll'],
  ],
  compare: [
    ['doll', 'car'],
    ['elephant', 'doll'],
    ['teddy', 'elephant'],
    ['car', 'teddy'],
  ],
  flowers: { blue: 7, orange: 4, red: 3, purple: 5 },
  card: [2, 'top'],
  glasses: [1, 2, 3, 4],
  vBalls: { values: [5, 2, 1, 3, 4], hide: 0 },
  gillu: ['6 + 3', '4 + 4', '9 − 2'],
  grid: [
    ['triangle', 'circle', 'square'],
    ['circle', 'square', 'triangle'],
    ['square', 'triangle', 'circle'],
  ],
  gridHole: [1, 0],
  matchstick: ['e', 'g'],
  takeAway: [25, 5],
  chart: [
    [4, 9, 6, 7],
    [16, 0, 8, 5],
    [15, 13, 1, 2],
    [17, 10, 3, 12],
  ],
  seeds: [13, 4],
  cross: { centre: 7, row: [5, 9], col: [6, 8], hide: 9 },
  coins49: ['c10', 'c10', 'c10', 'c10', 'c5', 'c2', 'c2'],
  fruit: { watermelon: 4, orange: 6 },
  balls: { values: [2, 4, 6, 8], turn: 2, pick: [0, 1, 2] },
} as const satisfies {
  toys: Record<Toy, number>;
  shelves: readonly (readonly Toy[])[];
  compare: readonly (readonly [Toy, Toy])[];
  flowers: Record<FlowerColour, number>;
  card: readonly [number, 'top' | 'bottom'];
  glasses: readonly number[];
  vBalls: { values: readonly number[]; hide: number };
  gillu: readonly string[];
  grid: readonly (readonly Shape[])[];
  gridHole: readonly [number, number];
  matchstick: readonly ['a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g', 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g'];
  takeAway: readonly [number, number];
  chart: readonly (readonly number[])[];
  seeds: readonly number[];
  cross: { centre: number; row: readonly [number, number]; col: readonly [number, number]; hide: number };
  coins49: readonly Cash[];
  fruit: { watermelon: number; orange: number };
  balls: { values: readonly number[]; turn: number; pick: readonly number[] };
};

const RELATION_OPTIONS = [RELATION_WORDS.more, RELATION_WORDS.less, RELATION_WORDS.equal];

const TOY_ORDER: readonly Toy[] = ['elephant', 'teddy', 'car', 'doll'];
const toyRows = () => TOY_ORDER.map(t => toyRow(t, CH13.toys[t]));
const mostToy = TOY_ORDER.reduce((m, t) => (CH13.toys[t] > CH13.toys[m] ? t : m));
const fewestToy = TOY_ORDER.reduce((m, t) => (CH13.toys[t] < CH13.toys[m] ? t : m));

const cupboard: Lesson = {
  id: 'c1-maths-ch13-cupboard',
  section: 'toys',
  title: bi('So many toys', 'खिलौने ही खिलौने'),
  steps: [
    step(
      'mixed',
      bi('The toys are all mixed up. Count one kind at a time.', 'खिलौने मिले-जुले हैं। एक बार में एक तरह के गिनो।'),
      d => cupboardPicture(d, CH13.shelves[0], CH13.shelves[1]),
      ['toy'],
      pickNumber(bi('How many dolls?', 'कितनी गुड़ियाँ हैं?'), [CH13.toys.doll - 1, CH13.toys.doll, CH13.toys.doll + 1], CH13.toys.doll, bi(`There are ${CH13.toys.doll} dolls on the two shelves.`, `दोनों ख़ानों में ${CH13.toys.doll} गुड़ियाँ हैं।`)),
    ),
    step(
      'rows',
      bi('Now each kind has its own row. Counting is easy.', 'अब हर तरह की अपनी पंक्ति है। गिनना आसान है।'),
      d => pictograph(d, toyRows(), { counts: true }),
      ['toy', 'more'],
      pickWord(
        bi('Which toy is there the most of?', 'कौन-सा खिलौना सबसे ज़्यादा है?'),
        [TOY_WORDS.elephant.many, TOY_WORDS.doll.many, TOY_WORDS.teddy.many],
        TOY_WORDS[mostToy].many,
        bi(`${CH13.toys[mostToy]} dolls: the longest row.`, `${CH13.toys[mostToy]} गुड़ियाँ: सबसे लंबी पंक्ति।`),
      ),
    ),
    step(
      'fewest',
      bi('The shortest row has the fewest toys.', 'सबसे छोटी पंक्ति में सबसे कम खिलौने हैं।'),
      d => pictograph(d, toyRows()),
      ['toy', 'short', 'less than'],
      pickWord(
        bi('Which toy is there the fewest of?', 'कौन-सा खिलौना सबसे कम है?'),
        [TOY_WORDS.car.many, TOY_WORDS.teddy.many, TOY_WORDS.elephant.many],
        TOY_WORDS[fewestToy].many,
        bi(`Only ${CH13.toys[fewestToy]} cars.`, `सिर्फ़ ${CH13.toys[fewestToy]} गाड़ियाँ।`),
      ),
    ),
  ],
};

const compare: Lesson = {
  id: 'c1-maths-ch13-compare',
  section: 'toys',
  title: bi('More than, less than', 'अधिक या कम'),
  steps: CH13.compare.map(([a, b]) => {
    const na = CH13.toys[a];
    const nb = CH13.toys[b];
    const rel = relation(na, nb);
    return step(
      `${a}-${b}`,
      bi(`Line up the ${TOY_WORDS[a].many.en} and the ${TOY_WORDS[b].many.en} one to one.`, `${TOY_WORDS[a].obl} और ${TOY_WORDS[b].obl} को एक-एक करके मिलाओ।`),
      d => comparePicture(d, [a, na], [b, nb]),
      rel === 'more' ? ['greater than', 'toy'] : ['less than', 'toy'],
      pickWord(
        bi(`${na} ${TOY_WORDS[a].many.en} is ___ ${nb} ${TOY_WORDS[b].many.en}.`, `${na} ${TOY_WORDS[a].many.hi}, ${nb} ${TOY_WORDS[b].obl} से ___ हैं।`),
        RELATION_OPTIONS,
        RELATION_WORDS[rel],
        bi(`${na} is ${RELATION_WORDS[rel].en} ${nb}.`, `${na}, ${nb} से ${RELATION_WORDS[rel].hi} है।`),
      ),
    );
  }),
};

const COLOURS: readonly FlowerColour[] = ['blue', 'orange', 'red', 'purple'];
const flowerRows = () => COLOURS.map(c => flowerRow(c, CH13.flowers[c]));
const leastColour = COLOURS.reduce((m, c) => (CH13.flowers[c] < CH13.flowers[m] ? c : m));
const mostColour = COLOURS.reduce((m, c) => (CH13.flowers[c] > CH13.flowers[m] ? c : m));
const TRUE_FALSE = [bi('True', 'सही'), bi('False', 'ग़लत')];
const tf = (v: boolean) => (v ? bi('True', 'सही') : bi('False', 'ग़लत'));

const flowers: Lesson = {
  id: 'c1-maths-ch13-flowers',
  section: 'flowers',
  title: bi('Flowers by colour', 'रंग-बिरंगे फूल'),
  steps: [
    step(
      'count',
      bi('Flowers in a garden, one row for each colour.', 'बगीचे के फूल, हर रंग की एक पंक्ति।'),
      d => pictograph(d, flowerRows()),
      ['flower', 'colour'],
      pickNumber(bi('How many blue flowers?', 'कितने नीले फूल हैं?'), [CH13.flowers.blue - 1, CH13.flowers.blue, CH13.flowers.blue + 1], CH13.flowers.blue, bi(`Count the blue row: ${CH13.flowers.blue}.`, `नीली पंक्ति गिनो: ${CH13.flowers.blue}।`)),
    ),
    step(
      'least',
      bi('Write the number at the end of each row.', 'हर पंक्ति के अंत में संख्या लिखो।'),
      d => pictograph(d, flowerRows(), { counts: true }),
      ['flower', 'colour', 'less than'],
      pickWord(
        bi('Which colour has the fewest flowers?', 'किस रंग के फूल सबसे कम हैं?'),
        [COLOUR_WORDS.orange, COLOUR_WORDS.red, COLOUR_WORDS.purple],
        COLOUR_WORDS[leastColour],
        bi(`${CH13.flowers[leastColour]} is the smallest number.`, `${CH13.flowers[leastColour]} सबसे छोटी संख्या है।`),
      ),
    ),
    step(
      'most',
      bi('The longest row has the most flowers.', 'सबसे लंबी पंक्ति में सबसे ज़्यादा फूल हैं।'),
      d => pictograph(d, flowerRows(), { counts: true }),
      ['flower', 'colour', 'more'],
      pickWord(
        bi('Which colour has the most flowers?', 'किस रंग के फूल सबसे ज़्यादा हैं?'),
        [COLOUR_WORDS.purple, COLOUR_WORDS.blue, COLOUR_WORDS.orange],
        COLOUR_WORDS[mostColour],
        bi(`${CH13.flowers[mostColour]} is the biggest number.`, `${CH13.flowers[mostColour]} सबसे बड़ी संख्या है।`),
      ),
    ),
    step(
      'red-blue',
      bi(`${CH13.flowers.red} red flowers, ${CH13.flowers.blue} blue flowers.`, `${CH13.flowers.red} लाल फूल, ${CH13.flowers.blue} नीले फूल।`),
      d => pictograph(d, [flowerRow('red', CH13.flowers.red), flowerRow('blue', CH13.flowers.blue)], { counts: true }),
      ['true', 'false', 'more'],
      pickWord(
        bi('True or false: there are more red flowers than blue.', 'सही या ग़लत: लाल फूल नीले फूलों से ज़्यादा हैं।'),
        TRUE_FALSE,
        tf(CH13.flowers.red > CH13.flowers.blue),
        bi(`${CH13.flowers.red} is less than ${CH13.flowers.blue}.`, `${CH13.flowers.red}, ${CH13.flowers.blue} से कम है।`),
      ),
    ),
    step(
      'orange-purple',
      bi(`${CH13.flowers.orange} orange flowers, ${CH13.flowers.purple} purple flowers.`, `${CH13.flowers.orange} नारंगी फूल, ${CH13.flowers.purple} बैंगनी फूल।`),
      d => pictograph(d, [flowerRow('orange', CH13.flowers.orange), flowerRow('purple', CH13.flowers.purple)], { counts: true }),
      ['true', 'false', 'less than'],
      pickWord(
        bi('True or false: there are fewer orange flowers than purple.', 'सही या ग़लत: नारंगी फूल बैंगनी फूलों से कम हैं।'),
        TRUE_FALSE,
        tf(CH13.flowers.orange < CH13.flowers.purple),
        bi(`${CH13.flowers.orange} is less than ${CH13.flowers.purple}.`, `${CH13.flowers.orange}, ${CH13.flowers.purple} से कम है।`),
      ),
    ),
  ],
};

const [cardNumber] = CH13.card;
const glassCounts = CH13.glasses.map(r => (r * (r + 1)) / 2);
const nextGlasses = glassCounts[glassCounts.length - 1] ?? 0;
const vValues = CH13.vBalls.values;
const vMissing = vValues[CH13.vBalls.hide] ?? 0;
const gilluRight = CH13.gillu.find(s => evalSum(s) === 8) ?? '';

const puzzlesLook: Lesson = {
  id: 'c1-maths-ch13-puzzles-look',
  section: 'puzzles',
  title: bi('Puzzles: look closely', 'पहेलियाँ: ध्यान से देखो'),
  steps: [
    step(
      'bowl',
      bi('A bowl hides the top of a number card. Look at the bottom.', 'कटोरी ने संख्या कार्ड का ऊपरी भाग ढक दिया। नीचे का भाग देखो।'),
      d => hiddenCardsPicture(d, [CH13.card]),
      ['number', 'puzzle'],
      pickNumber(bi('Which number is under the bowl?', 'कटोरी के नीचे कौन-सी संख्या है?'), [cardNumber, 3, 7], cardNumber, bi(`Only ${cardNumber} has a flat line at the bottom.`, `सिर्फ़ ${cardNumber} के नीचे सीधी लाइन होती है।`)),
    ),
    step(
      'glasses',
      bi(`Zarina stacks glasses: ${glassCounts.slice(0, -1).join(', ')}. Each stack gets a new bottom row.`, `ज़रीना गिलास जमाती है: ${glassCounts.slice(0, -1).join(', ')}। हर बार नीचे नई पंक्ति।`),
      d => glassesPicture(d, CH13.glasses),
      ['glass', 'pyramid', 'next'],
      pickNumber(
        bi('How many glasses in the next stack?', 'अगले ढेर में कितने गिलास?'),
        [nextGlasses - 1, nextGlasses, nextGlasses + 2],
        nextGlasses,
        bi(`${glassCounts[glassCounts.length - 2] ?? 0} + ${CH13.glasses[CH13.glasses.length - 1] ?? 0} = ${nextGlasses}.`, `${glassCounts[glassCounts.length - 2] ?? 0} + ${CH13.glasses[CH13.glasses.length - 1] ?? 0} = ${nextGlasses}।`),
      ),
    ),
    step(
      'balls',
      bi('Put 1 to 5 in the balls. Both sides must add up the same.', 'गेंदों में 1 से 5 लिखो। दोनों ओर का जोड़ बराबर हो।'),
      d => vBallsPicture(d, vValues, CH13.vBalls.hide),
      ['number', 'same', 'add'],
      pickNumber(bi('Which number goes in the empty ball?', 'ख़ाली गेंद में कौन-सी संख्या आएगी?'), [4, vMissing, 6], vMissing, bi(`${vMissing} is the only one of 1 to 5 not used yet.`, `1 से 5 में सिर्फ़ ${vMissing} बची है।`)),
    ),
    step(
      'gillu',
      bi('Gillu the squirrel is happy only when the answer is 8.', 'गिल्लू गिलहरी तभी ख़ुश होती है जब उत्तर 8 हो।'),
      d => gilluPicture(d, CH13.gillu),
      ['8 eight', 'happy', 'sad'],
      pickWord(
        bi('Which one makes Gillu happy?', 'किससे गिल्लू ख़ुश होगी?'),
        CH13.gillu.map(s => bi(s, s)),
        bi(gilluRight, gilluRight),
        bi(`${gilluRight} = 8.`, `${gilluRight} = 8।`),
      ),
    ),
  ],
};

const [holeR, holeC] = CH13.gridHole;
const holeShape: Shape = CH13.grid[holeR]?.[holeC] ?? 'circle';
const [moveFrom, moveTo] = CH13.matchstick;
const madeDigit = [6, 9].find(n => [...(DIGIT_SEGS[n] ?? [])].sort().join() === [...(DIGIT_SEGS[0] ?? []).filter(s => s !== moveFrom), moveTo].sort().join()) ?? 0;
const [taStart, taSize] = CH13.takeAway;
const jumps = taStart / taSize;

const puzzlesGrid: Lesson = {
  id: 'c1-maths-ch13-puzzles-shapes',
  section: 'puzzles',
  title: bi('Puzzles: shapes and sticks', 'पहेलियाँ: आकृतियाँ और तीलियाँ'),
  steps: [
    step(
      'grid',
      bi('Each row and each column has a triangle, a square and a circle.', 'हर पंक्ति और स्तंभ में त्रिभुज, वर्ग और वृत्त एक-एक बार।'),
      d => shapeGridPicture(d, CH13.grid, CH13.gridHole),
      ['triangle', 'square', 'circle'],
      pickWord(
        bi('Which shape goes in the "?" box?', '"?" वाले खाने में कौन-सी आकृति आएगी?'),
        [SHAPE_WORDS.triangle, SHAPE_WORDS.square, SHAPE_WORDS.circle],
        SHAPE_WORDS[holeShape],
        bi(`That row already has the other two shapes.`, 'उस पंक्ति में बाक़ी दो आकृतियाँ पहले से हैं।'),
      ),
    ),
    step(
      'matchsticks',
      bi('Six sticks make 0. Move just one stick to the middle.', 'छह तीलियों से 0 बना। सिर्फ़ एक तीली बीच में रखो।'),
      d => matchstickPicture(d, moveFrom, moveTo),
      ['zero', 'number'],
      pickNumber(bi('Which number do the sticks make now?', 'अब तीलियों से कौन-सी संख्या बनी?'), [6, 8, 9], madeDigit, bi(`The bottom-left stick moved, so 0 became ${madeDigit}.`, `नीचे बाईं तीली हटी, तो 0 से ${madeDigit} बना।`)),
    ),
    step(
      'take-away',
      bi(`Start at ${taStart}. Jump back ${taSize} each time until you reach 0.`, `${taStart} से शुरू करो। हर बार ${taSize} पीछे कूदो, 0 तक।`),
      d => jumpsBackPicture(d, taStart, taSize),
      ['subtract', 'number'],
      pickNumber(bi(`How many times can you take ${taSize} from ${taStart}?`, `${taStart} में से ${taSize} कितनी बार घटा सकते हैं?`), [jumps - 1, jumps, jumps + 1], jumps, bi(`Count the jumps: ${jumps}.`, `कूदें गिनो: ${jumps}।`)),
    ),
  ],
};

const seedSum = CH13.seeds.reduce<number>((s, n) => s + n, 0);
const { centre, row, col, hide: crossHide } = CH13.cross;
const coinsTotal = cashTotal(CH13.coins49);
const { watermelon, orange } = CH13.fruit;
const ballsShown = CH13.balls.values.map((v, k) => (k === CH13.balls.turn && v === 6 ? 9 : v));
const ballSum = CH13.balls.pick.reduce<number>((s, k) => s + (ballsShown[k] ?? 0), 0);
const listBalls = (ks: readonly number[], vs: readonly number[]) => ks.map(k => vs[k] ?? 0).join(', ');

const puzzlesNumbers: Lesson = {
  id: 'c1-maths-ch13-puzzles-numbers',
  section: 'puzzles',
  title: bi('Puzzles: number fun', 'पहेलियाँ: संख्याओं का खेल'),
  steps: [
    step(
      'seeds',
      bi(`Ranu puts 2 seeds on numbers that add up to ${seedSum}.`, `रानू 2 बीज ऐसी संख्याओं पर रखती है जिनका जोड़ ${seedSum} हो।`),
      d => seedChartPicture(d, CH13.chart, CH13.seeds),
      ['seed', 'add', 'total'],
      pickNumber(
        bi(`16 and which number make ${seedSum}?`, `16 और कौन-सी संख्या मिलकर ${seedSum} बनाती हैं?`),
        [1, 2, 3],
        seedSum - 16,
        bi(`16 + ${seedSum - 16} = ${seedSum}.`, `16 + ${seedSum - 16} = ${seedSum}।`),
      ),
    ),
    step(
      'cross',
      bi('5 to 9 in a cross: the row and the column add up the same.', '5 से 9 तक क्रॉस में: पंक्ति और स्तंभ का जोड़ बराबर।'),
      d => numberCrossPicture(d, centre, row, col, crossHide),
      ['column', 'same'],
      pickNumber(bi('Which number is hidden?', 'कौन-सी संख्या छिपी है?'), [crossHide - 3, crossHide, crossHide + 1], crossHide, bi(`${row[0]} + ${centre} + ${row[1]} = ${row[0] + centre + row[1]}.`, `${row[0]} + ${centre} + ${row[1]} = ${row[0] + centre + row[1]}।`)),
    ),
    step(
      'coins',
      bi(`Pay ₹${coinsTotal} with as few coins as you can: big coins first.`, `₹${coinsTotal} कम से कम सिक्कों में दो: पहले बड़े सिक्के।`),
      d => {
        cashRow(d, CH13.coins49, 160, 100);
        d.after(1.6);
        d.text([160, 180], `₹${coinsTotal}`, { size: 20, role: 'primary' });
        d.after(0.5);
      },
      ['coin', 'less than'],
      pickNumber(bi('How many coins are used?', 'कितने सिक्के लगे?'), [CH13.coins49.length - 1, CH13.coins49.length, CH13.coins49.length + 1], CH13.coins49.length, bi(`4 coins of ₹10, then ₹5, ₹2 and ₹2: ${CH13.coins49.length} coins.`, `₹10 के 4 सिक्के, फिर ₹5, ₹2, ₹2: ${CH13.coins49.length} सिक्के।`)),
    ),
    step(
      'fruit',
      bi(`Two watermelons make ${2 * watermelon}, so one is ${watermelon}.`, `दो तरबूज़ = ${2 * watermelon}, तो एक तरबूज़ = ${watermelon}।`),
      d => fruitPicture(d, watermelon, orange),
      ['watermelon', 'orange'],
      pickNumber(bi('What is the orange worth?', 'संतरे का मान क्या है?'), [orange - 1, orange, orange + 1], orange, bi(`${orange} + ${watermelon} = ${orange + watermelon}.`, `${orange} + ${watermelon} = ${orange + watermelon}।`)),
    ),
    step(
      'turn-ball',
      bi('Turn the 6 ball upside down and it shows 9.', '6 वाली गेंद उलटो तो 9 दिखता है।'),
      d => ballGamePicture(d, CH13.balls.values, { turn: CH13.balls.turn, pick: CH13.balls.pick }),
      ['ball', 'six', 'add'],
      pickWord(
        bi(`Which three balls make ${ballSum}?`, `कौन-सी तीन गेंदें ${ballSum} बनाती हैं?`),
        [bi(listBalls([0, 1, 2], CH13.balls.values), listBalls([0, 1, 2], CH13.balls.values)), bi(listBalls(CH13.balls.pick, ballsShown), listBalls(CH13.balls.pick, ballsShown)), bi(listBalls([1, 2, 3], CH13.balls.values), listBalls([1, 2, 3], CH13.balls.values))],
        bi(listBalls(CH13.balls.pick, ballsShown), listBalls(CH13.balls.pick, ballsShown)),
        bi(`${CH13.balls.pick.map(k => ballsShown[k] ?? 0).join(' + ')} = ${ballSum}.`, `${CH13.balls.pick.map(k => ballsShown[k] ?? 0).join(' + ')} = ${ballSum}।`),
      ),
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 13,
  topicId: 'class1.maths.13',
  title: chapterTitle(1, 'maths', 13),
  sections: [
    { id: 'toys', title: bi('So many toys', 'खिलौने ही खिलौने'), ref: '13' },
    { id: 'flowers', title: bi('Colourful flowers', 'रंग-बिरंगे फूल'), ref: '13' },
    { id: 'puzzles', title: bi('Puzzles', 'पहेलियाँ'), ref: '13' },
  ],
  lessons: [cupboard, compare, flowers, puzzlesLook, puzzlesGrid, puzzlesNumbers],
};
