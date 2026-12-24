/**
 * Picture lessons for Class 1 Maths, chapter 9: Utsav (Patterns) (उत्सव (पैटर्न)).
 * Book: Joyful Mathematics, aejm109.pdf / ahjm109.pdf.
 *
 * A harvest-festival garland, repeating rows of things and shapes, growing and shrinking patterns, number patterns,
 * and clap-and-stamp patterns drawn as pictures. Our own sentences and drawings; every item and number comes from the
 * pattern rule.
 */
import { bi, pickNumber, pickWord } from '@/lineart/gen/class1/maths/kit';
import { growingPicture, ITEM_WORDS, itemAt, numberPatternPicture, patternRow, patternValues, type Item, type NumberPattern } from '@/lineart/gen/class1/maths/pictures9';

export { patternValues };
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Step } from '@/lineart/lessons/types';

/** The book's patterns (rows A to D and the colour rows), with our dark and light in place of its red and blue. */
export const CH9 = {
  toran: ['leaf', 'flower'] as Item[],
  rows: [
    ['stone', 'stick'],
    ['leaf', 'leaf', 'flower'],
    ['diya', 'candle'],
    ['star', 'star', 'bead'],
  ] as Item[][],
  shapes: [
    ['dark', 'light'],
    ['triangle', 'square'],
    ['up', 'right', 'down'],
    ['hexagon', 'star', 'star'],
  ] as Item[][],
  growing: [1, 2, 3, 4, 5],
  shrinking: [5, 4, 3, 2, 1],
  numbers: {
    flags: { holder: 'flags', start: 1, jump: 2, length: 7, hidden: [4, 6] },
    caterpillar: { holder: 'caterpillar', start: 22, jump: -1, length: 7, hidden: [3, 4] },
    flowers: { holder: 'flowers', start: 2, jump: 3, length: 7, hidden: [4, 5, 6] },
    train: { holder: 'train', start: 10, jump: 10, length: 6, hidden: [3, 5] },
    pads: { holder: 'pads', start: 5, jump: 5, length: 6, hidden: [2, 4, 5] },
    beads: { holder: 'beads', start: 11, jump: 11, length: 7, hidden: [3, 4, 6] },
  } satisfies Record<string, NumberPattern>,
  actions: ['clap', 'clap', 'stamp'] as Item[],
};

const SHOWN = 5;
const TOTAL = 8;

/** Options for "what comes next": the right item and the other items of the unit (2 or 3 options). */
const nextOptions = (unit: readonly Item[], right: Item): Item[] => {
  const others = [...new Set(unit)].filter(i => i !== right);
  return [right, ...others].slice(0, 3).sort();
};

/** A "what comes next?" step for a repeating unit. */
function nextStep(id: string, caption: ReturnType<typeof bi>, unit: readonly Item[], terms: string[], o: { string?: boolean; shown?: number } = {}): Step {
  const shown = o.shown ?? SHOWN;
  const right = itemAt(unit, shown);
  const ruleEn = unit.map(i => ITEM_WORDS[i].en.toLowerCase()).join(', ');
  const ruleHi = unit.map(i => ITEM_WORDS[i].hi).join(', ');
  return step(
    id,
    caption,
    d => patternRow(d, unit, shown, TOTAL, { string: o.string }),
    terms,
    pickWord(
      bi('What comes next?', 'आगे क्या आएगा?'),
      nextOptions(unit, right).map(i => ITEM_WORDS[i]),
      ITEM_WORDS[right],
      bi(`It goes ${ruleEn}, again and again.`, `${ruleHi}, बार-बार यही दोहराता है।`),
    ),
  );
}

/** A "which number is hidden?" step for a number pattern; asks for the first hidden place. */
function numberStep(id: string, caption: ReturnType<typeof bi>, p: NumberPattern, terms: string[], why: ReturnType<typeof bi>): Step {
  const truth = patternValues(p);
  const first = p.hidden[0] ?? 0;
  const right = truth[first] ?? 0;
  const shownValues = truth.map((v, i) => (p.hidden.includes(i) ? null : v));
  const wrong = [right - p.jump, right + p.jump].filter(v => v > 0 && v !== right);
  return step(
    id,
    caption,
    d => numberPatternPicture(d, p.holder, shownValues, truth),
    terms,
    pickNumber(bi('Which number goes in the first gap?', 'पहली खाली जगह में कौन-सी संख्या आएगी?'), [right, ...wrong.slice(0, 2)].sort((a, b) => a - b), right, why),
  );
}

const [stoneStick = [], leafFlower = [], diyaCandle = [], starBead = []] = CH9.rows;
const [darkLight = [], triSquare = [], arrows = [], hexStar = []] = CH9.shapes;
const N = CH9.numbers;

const toran: Lesson = {
  id: 'c1-maths-ch9-toran',
  section: 'repeat',
  title: bi('A festival garland', 'त्योहार की माला'),
  steps: [
    step(
      'festival',
      bi('Makar Sankranti, Pongal, Bihu and Lohri are harvest festivals. Homes are decorated.', 'मकर संक्रांति, पोंगल, बिहू और लोहड़ी फसल के त्योहार हैं। घर सजाए जाते हैं।'),
      d => patternRow(d, CH9.toran, TOTAL, TOTAL, { string: true }),
      ['festival', 'pongal', 'lohri', 'leaf', 'flower'],
    ),
    nextStep('garland', bi('Leaf, flower, leaf, flower. This is a pattern.', 'पत्ती, फूल, पत्ती, फूल। यह एक पैटर्न है।'), CH9.toran, ['pattern', 'next'], { string: true }),
  ],
};

const things: Lesson = {
  id: 'c1-maths-ch9-things',
  section: 'repeat',
  title: bi('What comes next?', 'आगे क्या आएगा?'),
  steps: [
    nextStep('stone-stick', bi('Stone, stick, stone, stick ...', 'कंकड़, तीली, कंकड़, तीली ...'), stoneStick, ['stone', 'stick', 'pattern']),
    nextStep('leaf-flower', bi('Leaf, leaf, flower. Then it starts again.', 'पत्ती, पत्ती, फूल। फिर से वही शुरू।'), leafFlower, ['leaf', 'flower', 'pattern'], { string: true }),
    nextStep('diya-candle', bi('Diya, candle, diya, candle ...', 'दीया, मोमबत्ती, दीया, मोमबत्ती ...'), diyaCandle, ['candle', 'pattern']),
    nextStep('star-bead', bi('Star, star, bead. Look for the part that repeats.', 'तारा, तारा, मनका। जो हिस्सा दोहराता है उसे ढूँढ़ो।'), starBead, ['star', 'pattern'], { string: true }),
  ],
};

const shapes: Lesson = {
  id: 'c1-maths-ch9-shapes',
  section: 'repeat',
  title: bi('Patterns of shapes', 'आकृतियों के पैटर्न'),
  steps: [
    nextStep('dark-light', bi('Dark, light, dark, light ...', 'गहरा, हल्का, गहरा, हल्का ...'), darkLight, ['circle', 'pattern']),
    nextStep('triangle-square', bi('Triangle, square, triangle, square ...', 'त्रिभुज, वर्ग, त्रिभुज, वर्ग ...'), triSquare, ['triangle', 'square']),
    nextStep('arrows', bi('The arrow turns: up, right, down. Then up again.', 'तीर घूमता है: ऊपर, दाएँ, नीचे। फिर ऊपर।'), arrows, ['arrow', 'up', 'right']),
    nextStep('hexagon-star', bi('Hexagon, star, star. Then it starts again.', 'षट्भुज, तारा, तारा। फिर से वही शुरू।'), hexStar, ['hexagon', 'star']),
  ],
};

const growGap = 3;
const shrinkGap = 2;
const grow: Lesson = {
  id: 'c1-maths-ch9-grow',
  section: 'grow',
  title: bi('Growing patterns', 'बढ़ते पैटर्न'),
  steps: [
    step(
      'grow',
      bi('Each box has 1 more triangle than the box before.', 'हर डिब्बे में पिछले से 1 त्रिभुज ज़्यादा है।'),
      d => growingPicture(d, CH9.growing, growGap),
      ['triangle', 'grow', 'more'],
      pickNumber(bi('How many triangles go in the empty box?', 'ख़ाली डिब्बे में कितने त्रिभुज आएँगे?'), [3, 4, 5], CH9.growing[growGap] ?? 0, bi(`${CH9.growing[growGap - 1]} and 1 more is ${CH9.growing[growGap]}.`, `${CH9.growing[growGap - 1]} और 1 = ${CH9.growing[growGap]}।`)),
    ),
    step(
      'shrink',
      bi('Here each box has 1 less.', 'यहाँ हर डिब्बे में 1 कम है।'),
      d => growingPicture(d, CH9.shrinking, shrinkGap),
      ['triangle', 'less than'],
      pickNumber(bi('How many triangles go in the empty box?', 'ख़ाली डिब्बे में कितने त्रिभुज आएँगे?'), [2, 3, 4], CH9.shrinking[shrinkGap] ?? 0, bi(`${CH9.shrinking[shrinkGap - 1]} take away 1 is ${CH9.shrinking[shrinkGap]}.`, `${CH9.shrinking[shrinkGap - 1]} में से 1 कम = ${CH9.shrinking[shrinkGap]}।`)),
    ),
  ],
};

const steps: Lesson = {
  id: 'c1-maths-ch9-number-steps',
  section: 'numbers',
  title: bi('Number patterns', 'संख्याओं के पैटर्न'),
  steps: [
    numberStep('flags', bi('1, 3, 5, 7 ... Each flag jumps 2.', '1, 3, 5, 7 ... हर झंडी पर 2 की छलाँग।'), N.flags, ['flag', 'number', 'pattern'], bi('7 and 2 more is 9.', '7 और 2 = 9।')),
    numberStep('caterpillar', bi('The caterpillar counts back: 22, 21, 20 ...', 'इल्ली उल्टा गिनती है: 22, 21, 20 ...'), N.caterpillar, ['number', 'pattern'], bi('One less than 20 is 19.', '20 से 1 कम = 19।')),
    numberStep('flowers', bi('2, 5, 8, 11 ... Each flower jumps 3.', '2, 5, 8, 11 ... हर फूल पर 3 की छलाँग।'), N.flowers, ['flower', 'number'], bi('11 and 3 more is 14.', '11 और 3 = 14।')),
  ],
};

const tens: Lesson = {
  id: 'c1-maths-ch9-skip',
  section: 'numbers',
  title: bi('Jumps of 10, 5 and 11', '10, 5 और 11 की छलाँग'),
  steps: [
    numberStep('train', bi('The train counts in tens: 10, 20, 30 ...', 'रेलगाड़ी दस-दस गिनती है: 10, 20, 30 ...'), N.train, ['train', 'number'], bi('30 and 10 more is 40.', '30 और 10 = 40।')),
    numberStep('pads', bi('Lily pads go in fives: 5, 10 ...', 'पत्ते पाँच-पाँच बढ़ते हैं: 5, 10 ...'), N.pads, ['lotus', 'number'], bi('10 and 5 more is 15.', '10 और 5 = 15।')),
    numberStep('beads', bi('11, 22, 33 ... Both digits grow by 1.', '11, 22, 33 ... दोनों अंक 1-1 बढ़ते हैं।'), N.beads, ['number', 'pattern'], bi('After 33 comes 44.', '33 के बाद 44 आता है।')),
  ],
};

const actions: Lesson = {
  id: 'c1-maths-ch9-actions',
  section: 'actions',
  title: bi('Patterns with actions', 'क्रियाओं से पैटर्न'),
  steps: [
    step(
      'show',
      bi('We can make patterns with our body: clap, clap, stamp.', 'शरीर से भी पैटर्न बनते हैं: ताली, ताली, पैर पटको।'),
      d => patternRow(d, CH9.actions, 6, 6),
      ['pattern', 'hand', 'foot'],
    ),
    nextStep('next', bi('Clap, clap, stamp, clap, clap ...', 'ताली, ताली, पैर, ताली, ताली ...'), CH9.actions, ['pattern', 'next'], { shown: 5 }),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 9,
  topicId: 'class1.maths.9',
  title: chapterTitle(1, 'maths', 9),
  sections: [
    { id: 'repeat', title: bi('Repeating patterns', 'दोहराने वाले पैटर्न'), ref: '9' },
    { id: 'grow', title: bi('Growing patterns', 'बढ़ते पैटर्न'), ref: '9' },
    { id: 'numbers', title: bi('Number patterns', 'संख्याओं के पैटर्न'), ref: '9' },
    { id: 'actions', title: bi('Action patterns', 'क्रियाओं के पैटर्न'), ref: '9' },
  ],
  lessons: [toran, things, shapes, grow, steps, tens, actions],
};
