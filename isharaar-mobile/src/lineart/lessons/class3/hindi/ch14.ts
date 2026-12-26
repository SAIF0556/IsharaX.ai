/**
 * Picture lessons for Class 3 Hindi, chapter 14: The Clever Farmer (किसान की होशियारी). Book: Veena, chve114.pdf.
 * The story (a listening story, told here in pictures, one moment per step: a bear stops a farmer at his plough and
 * claims part of every crop; the farmer sows potatoes, then wheat, then sugarcane, and each time the bear gets the
 * useless part), the three crops side by side, the punctuation marks । ? !, the idioms पाठ पढ़ाना and सिर चकराना,
 * a grid of animal names, who likes to eat what, and vegetables sorted by the part we eat.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch14-`. Test: __tests__/lineart/class3/hindi/chapter14.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { lion, monkey } from '@/lineart/gen/hindi/ch12-art';
import { bear, brinjal, buffalo, canePlant, chilli, honeyJar, parrot, peaPod, plough, potatoPlant, tomato, wheatPlant } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { arrow, b, bubble, card, cross, hi, lab, letterGrid, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three bargains of the story, in order: which part the bear claims, what the farmer sows, who gets what. */
export const ROUNDS = [
  { claim: ['the part above the ground', 'भूमि के ऊपर की उपज'], crop: ['potatoes', 'आलू'], sown: 'बोए', bearGot: ['leaves', 'पत्ते'], farmerGot: ['potatoes', 'आलू'] },
  { claim: ['the part below the ground', 'भूमि के नीचे की उपज'], crop: ['wheat', 'गेहूँ'], sown: 'बोया', bearGot: ['roots', 'जड़ें'], farmerGot: ['shiny wheat', 'चमकीले गेहूँ'] },
  { claim: ['the very top and the part below', 'सबसे ऊपर और नीचे की उपज'], crop: ['sugarcane', 'गन्ना'], sown: 'लगाया', bearGot: ['leaves and roots', 'पत्ते और जड़ें'], farmerGot: ['the cane', 'गन्ना'] },
] as const;

/** The punctuation marks of page 117: the mark, its name and when it is used. */
export const MARKS = [
  ['।', 'पूर्ण विराम', 'full stop: a telling sentence ends'],
  ['?', 'प्रश्नवाचक चिह्न', 'question mark: a question ends'],
  ['!', 'विस्मयादिबोधक चिह्न', 'exclamation mark: surprise or strong feeling'],
] as const;

/** Sentences of our own about the story and the mark each one ends with. */
export const MARK_SENTENCES = [
  ['भालू किसान पर झपटा', '।'],
  ['मुझे क्यों मारते हो', '?'],
  ['वाह, कितने चमकीले गेहूँ', '!'],
  ['किसान ने आलू बोए', '।'],
  ['अब तुम्हें क्या चाहिए', '?'],
  ['अरे, मेरा सिर चकरा गया', '!'],
] as const;

/** The two idioms of page 117 and their meanings. */
export const IDIOMS = [
  ['पाठ पढ़ाना', 'to teach someone a lesson', 'सबक सिखाना'],
  ['सिर चकराना', 'to be so puzzled you cannot think', 'कुछ समझ न आना'],
] as const;

/** Our own grid of akshars (not the book's), and where each animal name sits in it as [column, row] cells. */
export const GRID = [
  ['बं', 'द', 'र', 'मो', 'ला'],
  ['घो', 'ता', 'शे', 'र', 'की'],
  ['ड़ा', 'गा', 'य', 'न', 'ह'],
  ['नी', 'म', 'छ', 'ली', 'ल'],
  ['हा', 'थी', 'पु', 'क', 'र'],
] as const;
export const GRID_WORDS: ReadonlyArray<readonly [string, string, ReadonlyArray<readonly [number, number]>]> = [
  ['बंदर', 'monkey', [[0, 0], [1, 0], [2, 0]]],
  ['घोड़ा', 'horse', [[0, 1], [0, 2]]],
  ['शेर', 'lion', [[2, 1], [3, 1]]],
  ['गाय', 'cow', [[1, 2], [2, 2]]],
  ['मछली', 'fish', [[1, 3], [2, 3], [3, 3]]],
  ['हाथी', 'elephant', [[0, 4], [1, 4]]],
];

/** Who likes to eat what (page 119). */
export const FOOD = [
  ['भालू', 'bear', 'honey, fruit', 'शहद, फल'],
  ['तोता', 'parrot', 'green chillies, sweet fruit', 'हरी मिर्च, मीठे फल'],
  ['गाय', 'cow', 'green grass, husk', 'हरी घास, भूसी'],
  ['बिल्ली', 'cat', 'milk, cream', 'दूध, मलाई'],
  ['बच्चे', 'children', 'healthy, balanced food', 'पौष्टिक और संतुलित भोजन'],
] as const;

/** Vegetables by the part we eat (page 119). */
export const VEG = {
  under: [['potato', 'आलू'], ['carrot', 'गाजर'], ['radish', 'मूली']],
  leaves: [['spinach', 'पालक'], ['fenugreek', 'मेथी'], ['mustard greens', 'सरसों']],
  fruit: [['tomato', 'टमाटर'], ['brinjal', 'बैंगन'], ['bottle gourd', 'लौकी']],
  pods: [['peas', 'मटर'], ['beans', 'सेम'], ['cluster beans', 'ग्वार']],
} as const;

const G = 196;
/** The ground line of the crop pictures: plants above it, roots under it. */
const SOIL = 140;

type Move = { at: number; dur: number; translate: Pt };

/** The farmer, a man in a side-view pose. */
function farmer(d: Draw, at: Pt, pose: 'stand' | 'push' | 'say' | 'point' = 'stand', o: { start?: number; facing?: 'left' | 'right'; height?: number } = {}): void {
  person(d, { at, pose, look: 'adult', height: o.height ?? 110, start: o.start ?? 0, facing: o.facing });
}

/** The bear standing with its feet on y. */
function theBear(d: Draw, at: Pt, size = 40, o: { start?: number; move?: Move } = {}): void {
  glyph(d, bear, { at, size, standing: true, start: o.start ?? 0, move: o.move });
}

/** The ground line of a crop picture with the soil under it. */
function soil(d: Draw, start = 0): void {
  d.line([16, SOIL], [304, SOIL], { role: 'ink', stroke: 2.5, at: start });
  d.rect([16, SOIL + 2], [304, 222], { role: 'grid', stroke: 1, dash: true, at: start });
}

/** A row of three crop plants on the soil line. */
function crops(d: Draw, plant: typeof potatoPlant, start: number): void {
  [100, 150, 200].forEach((x, i) => glyph(d, plant, { at: [x, SOIL], size: 50, start: start + i * 0.3 }));
}

/** A dizzy spiral. */
function spiral(d: Draw, c: Pt, start: number): void {
  const pts: Pt[] = Array.from({ length: 28 }, (_, i) => {
    const a = i * 0.55;
    const r = 2 + i * 0.5;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a) * 0.6];
  });
  d.path(pts, { role: 'accent', stroke: 2.5, at: start });
}

const meet: Lesson = {
  id: 'c3-hindi-ch14-bear',
  section: 'story',
  title: b('The bear and the farmer', 'भालू और किसान'),
  steps: [
    step(
      'field',
      b('A farmer is ploughing his field. Suddenly a भालू (bear) comes from somewhere.', 'एक किसान अपना खेत जोत रहा है। अचानक कहीं से एक भालू आ जाता है।'),
      d => {
        glyph(d, buffalo, { at: [196, G], size: 32, standing: true });
        glyph(d, plough, { at: [128, G], size: 36, standing: true, start: 0.3 });
        farmer(d, [74, G], 'push', { start: 0.5 });
        theBear(d, [286, G], 28, { start: 1.6 });
        lab(d, [286, 130], hi('भालू'), { size: 18, at: 2 });
        ground(d);
      },
      ['farmer', 'plough', 'bear'],
    ),
    step(
      'attack',
      b('The bear rushes at him. The farmer says: why kill me? Let the crop grow, I will feed you what you ask.', 'भालू झपटता है। किसान बोला: मुझे मत मारो! पहले फसल पकने दो, फिर तुम जो माँगोगे, वही दूँगा।'),
      d => {
        farmer(d, [80, G], 'say');
        theBear(d, [290, G], 42, { start: 0.2, move: { at: 0.4, dur: 1, translate: [-90, 0] } });
        bubble(d, [120, 40], 170, 34, b('let the crop grow!', 'उपज होने दो!'), [96, 80], { at: 1.6 });
        ground(d);
      },
      ['bear', 'yield'],
      {
        question: b('What does the farmer promise the bear?', 'किसान भालू से क्या वादा करता है?'),
        options: [b('food from the crop', 'उपज में से खाना'), b('a new house', 'एक नया घर'), b('his plough', 'अपना हल')],
        answer: 0,
        why: b('He asks the bear to wait for the crop.', 'वह भालू से उपज होने तक रुकने को कहता है।'),
      },
    ),
  ],
};

const CHECKS = [
  {
    question: b('What did the bear get from the potatoes?', 'आलू की उपज में भालू को क्या मिला?'),
    options: [b('leaves', 'पत्ते'), b('potatoes', 'आलू'), b('wheat', 'गेहूँ')],
    answer: 0,
    why: b('Potatoes grow under the ground. Above it there are only leaves.', 'आलू भूमि के नीचे उगते हैं। ऊपर तो केवल पत्ते होते हैं।'),
  },
  {
    question: b('Why did the bear ask for the part below this time?', 'इस बार भालू ने नीचे की उपज क्यों माँगी?'),
    options: [b('last time the food was below', 'पिछली बार अच्छी उपज नीचे थी'), b('it likes roots', 'उसे जड़ें पसंद हैं'), b('the farmer asked it to', 'किसान ने कहा था')],
    answer: 0,
    why: b('The potatoes had been under the ground.', 'पिछली बार आलू भूमि के नीचे थे।'),
  },
];

/** One bargain: the bear claims a part, the crop grows, and each one gets a part. */
function bargain(i: 0 | 1 | 2, plant: typeof potatoPlant): Lesson {
  const r = ROUNDS[i];
  const id = (['potatoes', 'wheat', 'cane'] as const)[i];
  const nth = ['First', 'Next', 'Last'][i] ?? '';
  const nthHi = ['पहली बार', 'अगली बार', 'इस बार'][i] ?? '';
  const bearUp = i !== 1;
  return {
    id: `c3-hindi-ch14-${id}`,
    section: 'story',
    title: b(`${nth}: ${r.crop[0]}`, `${nthHi}: ${r.crop[1]}`),
    steps: [
      step(
        'deal',
        b(`${nth}, the bear says: ${r.claim[0]} is mine, the rest is yours.`, `${nthHi} भालू कहता है: ${r.claim[1]} मेरी, बाकी तुम्हारी।`),
        d => {
          soil(d);
          theBear(d, [262, SOIL], 26, { start: 0.2 });
          farmer(d, [56, SOIL], 'stand', { height: 90, start: 0.2 });
          card(d, [160, 40], 110, 30, bearUp ? b('bear', 'भालू') : b('farmer', 'किसान'), { mark: bearUp, at: 0.8 });
          card(d, [160, 196], 110, 30, i === 0 ? b('farmer', 'किसान') : b('bear', 'भालू'), { mark: i !== 0, at: 1.2 });
          arrow(d, [160, 58], [160, 100], { role: 'ink', stroke: 2, at: 0.9 });
          arrow(d, [160, 178], [160, SOIL + 10], { role: 'ink', stroke: 2, at: 1.3 });
          if (i === 2) {
            lab(d, [160, 124], b('middle: farmer', 'बीच का: किसान'), { size: 14, role: 'accent', at: 1.6 });
          }
        },
        ['bear', 'earth'],
      ),
      step(
        'crop',
        b(`So the farmer sows ${r.crop[0]}. The bear gets ${r.bearGot[0]}; the farmer gets ${r.farmerGot[0]}.`, `किसान ने ${r.crop[1]} ${r.sown}। भालू को मिले ${r.bearGot[1]}, किसान को मिला ${r.farmerGot[1]}।`),
        d => {
          soil(d);
          crops(d, plant, 0);
          const bearAt: Pt = [48, i === 1 ? 196 : 40];
          card(d, bearAt, 80, 30, b(i === 2 ? 'leaves' : r.bearGot[0], i === 2 ? 'पत्ते' : r.bearGot[1]), { size: 13, at: 1.4 });
          lab(d, [bearAt[0], bearAt[1] - 22], b('bear', 'भालू'), { size: 12, at: 1.4 });
          const farmerAt: Pt = [276, i === 0 ? 196 : i === 1 ? 40 : 110];
          card(d, farmerAt, 80, 30, b(r.farmerGot[0], r.farmerGot[1]), { size: 13, mark: true, at: 1.8 });
          lab(d, [farmerAt[0], farmerAt[1] - 22], b('farmer', 'किसान'), { size: 12, at: 1.8 });
          if (i === 2) {
            card(d, [48, 196], 80, 30, b('roots', 'जड़ें'), { size: 13, at: 1.6 });
          }
        },
        i === 0 ? ['potato', 'leaf'] : ['leaf', 'yield'],
        CHECKS[i],
      ),
    ],
  };
}

const potatoes = bargain(0, potatoPlant);
const wheat = bargain(1, wheatPlant);
const caneBase = bargain(2, canePlant);
const cane: Lesson = {
  ...caneBase,
  steps: [
    ...caneBase.steps,
    step(
      'dizzy',
      b('The bear has only leaves and roots. Its head spins: सिर चकरा गया!', 'भालू के हाथ केवल पत्ते और जड़ें आईं। भालू का सिर चकरा गया!'),
      d => {
        theBear(d, [180, G], 50);
        spiral(d, [206, 76], 0.8);
        spiral(d, [240, 64], 1.2);
        farmer(d, [50, G], 'stand', { height: 100, start: 0.4 });
        lab(d, [210, 30], hi('सिर चकरा गया!'), { size: 18, role: 'accent', at: 1.6 });
        ground(d);
      },
      ['dizzy', 'head'],
      {
        question: b('What did the farmer get from the sugarcane?', 'गन्ने की उपज में किसान को क्या मिला?'),
        options: [b('the cane in the middle', 'बीच का गन्ना'), b('the leaves', 'पत्ते'), b('the roots', 'जड़ें')],
        answer: 0,
        why: b('The bear took the top and the roots, so the sweet cane stayed with the farmer.', 'भालू ने ऊपर और नीचे का लिया, मीठा गन्ना किसान के पास रहा।'),
      },
    ),
  ],
};

const clever: Lesson = {
  id: 'c3-hindi-ch14-clever',
  section: 'story',
  title: b('How clever was the farmer?', 'किसान की होशियारी'),
  steps: [
    step(
      'three',
      b('Three crops, three times. Each time the farmer kept the part we eat.', 'तीन बार, तीन फसलें। हर बार खाने वाला भाग किसान के पास रहा।'),
      d => {
        soil(d);
        const plants = [potatoPlant, wheatPlant, canePlant];
        ROUNDS.forEach((r, i) => {
          const x = xs(3, 100)[i] ?? 160;
          glyph(d, plants[i] ?? potatoPlant, { at: [x, SOIL], size: 50, start: i * 0.5 });
          lab(d, [x, 30], b(r.crop[0], r.crop[1]), { size: 16, at: i * 0.5 });
          card(d, [x, 206], 92, 26, b(r.farmerGot[0], r.farmerGot[1]), { size: 13, mark: true, at: 0.3 + i * 0.5 });
        });
      },
      ['farmer', 'clever'],
    ),
    step(
      'knew',
      b('He knew which part of each plant is the food: under the ground, at the top, or in the middle.', 'वह जानता था कि किस पौधे का कौन-सा भाग खाते हैं: भूमि के नीचे, ऊपर या बीच में।'),
      d => {
        farmer(d, [70, G], 'point');
        thing(d, 'food', { at: [170, 160], size: 20, start: 0.6 });
        tick(d, [210, 150], 12, { at: 1 });
        theBear(d, [276, G], 26, { start: 1.2 });
        cross(d, [276, 124], 10, { at: 1.6 });
        ground(d);
      },
      ['clever', 'method'],
      {
        question: b('When the bear wanted the part above, what did the farmer sow?', 'जब भालू ने ऊपर की उपज माँगी, तो किसान ने क्या बोया?'),
        options: [hi('आलू'), hi('गेहूँ'), hi('गन्ना')],
        answer: 0,
        why: b('Potatoes grow under the ground, so the bear got only leaves.', 'आलू भूमि के नीचे उगते हैं, इसलिए भालू को केवल पत्ते मिले।'),
      },
    ),
  ],
};

const marks: Lesson = {
  id: 'c3-hindi-ch14-marks',
  section: 'language',
  title: b('Punctuation: । ? !', 'विराम चिह्न: । ? !'),
  steps: MARKS.map(([mark, name, en], i) =>
    step(
      ['full-stop', 'question', 'wow'][i] ?? 'mark',
      b(`${mark} is the ${en}. Like: ${MARK_SENTENCES[i]?.[0] ?? ''}${mark}`, `${mark} ${name} है। जैसे: ${MARK_SENTENCES[i]?.[0] ?? ''}${mark}`),
      d => {
        card(d, [160, 46], 60, 56, mark, { size: 40, mark: true });
        lab(d, [160, 100], hi(name), { size: 18, at: 0.4 });
        card(d, [160, 160], 260, 40, hi(`${MARK_SENTENCES[i]?.[0] ?? ''}${mark}`), { size: 20, at: 0.8 });
      },
      i === 0 ? ['विराम चिह्न', 'punctuation'] : i === 1 ? ['question'] : ['punctuation'],
      i === 2
        ? {
            question: b('Which mark ends: अब तुम्हें क्या चाहिए', '“अब तुम्हें क्या चाहिए” के अंत में कौन-सा चिह्न?'),
            options: [hi('?'), hi('।'), hi('!')],
            answer: 0,
            why: b('It asks something, so it is a question.', 'इसमें कुछ पूछा गया है, इसलिए प्रश्नवाचक चिह्न।'),
          }
        : undefined,
    ),
  ),
};

const idioms: Lesson = {
  id: 'c3-hindi-ch14-idioms',
  section: 'language',
  title: b('Idioms: मुहावरे', 'मुहावरे'),
  steps: [
    step(
      'lesson',
      b(`${IDIOMS[0][0]} means ${IDIOMS[0][1]} (${IDIOMS[0][2]}). The bear wanted to teach the farmer a lesson.`, `${IDIOMS[0][0]} यानी ${IDIOMS[0][2]}। भालू किसान को सबक सिखाना चाहता था।`),
      d => {
        card(d, [160, 36], 150, 34, hi(IDIOMS[0][0]), { size: 20, mark: true });
        theBear(d, [100, G], 40, { start: 0.4 });
        bubble(d, [230, 100], 140, 34, hi(IDIOMS[0][2]), [150, 128], { at: 1 });
        ground(d);
      },
      ['bear'],
    ),
    step(
      'dizzy',
      b(`${IDIOMS[1][0]} means ${IDIOMS[1][1]} (${IDIOMS[1][2]}).`, `${IDIOMS[1][0]} यानी ${IDIOMS[1][2]}। हैरानी से दिमाग घूम जाना।`),
      d => {
        card(d, [160, 36], 150, 34, hi(IDIOMS[1][0]), { size: 20, mark: true });
        person(d, { at: [160, G], pose: 'stand', look: 'boy', height: 100, start: 0.4 });
        spiral(d, [160, 80], 0.8);
        lab(d, [250, 130], '? ? ?', { size: 22, role: 'accent', at: 1.2 });
        ground(d);
      },
      ['dizzy', 'confused', 'head'],
      {
        question: b('What does सिर चकराना mean?', 'सिर चकराना का अर्थ क्या है?'),
        options: [b('to be very puzzled', 'कुछ समझ न आना'), b('to fall asleep', 'सो जाना'), b('to sing loudly', 'ज़ोर से गाना')],
        answer: 0,
        why: b('The bear could not understand how it lost again.', 'भालू समझ ही नहीं पाया कि फिर कैसे हार गया।'),
      },
    ),
  ],
};

const grid: Lesson = {
  id: 'c3-hindi-ch14-grid',
  section: 'language',
  title: b('Find the animals', 'वर्ग पहेली: जानवर ढूँढ़ो'),
  steps: [
    step(
      'find',
      b('Animal names hide in this grid. Read across, or from top to bottom.', 'इस वर्ग में जानवरों के नाम छिपे हैं। बाएँ से दाएँ या ऊपर से नीचे पढ़ो।'),
      d => {
        letterGrid(d, [60, 20], 40, GRID, { mark: GRID_WORDS.flatMap(w => w[2]).map(([c, r]) => [c, r] as Pt), every: 0.2, markAt: 0.8, size: 20 });
      },
      ['horse', 'monkey'],
    ),
    step(
      'names',
      b(`They are: ${GRID_WORDS.map(w => `${w[0]} (${w[1]})`).join(', ')}.`, `ये हैं: ${GRID_WORDS.map(w => w[0]).join(', ')}।`),
      d => {
        glyph(d, monkey, { at: [60, 66], size: 26 });
        animal(d, 'horse', { at: [160, 96], scale: 0.5, start: 0.3 });
        glyph(d, lion, { at: [260, 66], size: 28, start: 0.6 });
        animal(d, 'cow', { at: [60, 196], scale: 0.8, start: 0.9 });
        animal(d, 'fish', { at: [160, 170], scale: 1, start: 1.2 });
        animal(d, 'elephant', { at: [260, 196], scale: 0.8, start: 1.5 });
        GRID_WORDS.forEach(([w], i) => lab(d, [[60, 160, 260][i % 3] ?? 160, i < 3 ? 120 : 226], hi(w), { size: 16, at: 0.2 + i * 0.3 }));
      },
      ['horse', 'monkey', 'lion', 'cow', 'fish', 'elephant'],
      {
        question: b('Which animal name is in the grid?', 'वर्ग में किस जानवर का नाम है?'),
        options: [hi('हाथी'), hi('भालू'), hi('ऊँट')],
        answer: 0,
        why: b('हा and थी sit side by side in the last row.', 'आखिरी पंक्ति में हा और थी साथ-साथ हैं।'),
      },
    ),
  ],
};

const food: Lesson = {
  id: 'c3-hindi-ch14-food',
  section: 'fun',
  title: b('Who likes to eat what?', 'किसको क्या खाना अच्छा लगता है?'),
  steps: [
    step(
      'animals',
      b(`${FOOD.slice(0, 4).map(f => `${f[0]}: ${f[2]}`).join('; ')}.`, `${FOOD.slice(0, 4).map(f => `${f[0]}: ${f[3]}`).join('; ')}।`),
      d => {
        const ys = [34, 90, 146, 202];
        theBear(d, [56, 54], 18);
        glyph(d, parrot, { at: [56, 90], size: 20, start: 0.4 });
        animal(d, 'cow', { at: [56, 168], scale: 0.6, start: 0.8 });
        animal(d, 'cat', { at: [56, 224], scale: 0.7, start: 1.2 });
        FOOD.slice(0, 4).forEach(([who, , , h], i) => card(d, [216, ys[i] ?? 120], 180, 34, hi(`${who}: ${h}`), { size: 15, at: 0.2 + i * 0.4 }));
        glyph(d, honeyJar, { at: [100, 34], size: 11, start: 0.3 });
        glyph(d, chilli, { at: [102, 92], size: 12, start: 0.7 });
      },
      ['bear', 'honey', 'parrot', 'grass', 'milk'],
    ),
    step(
      'children',
      b('And children? Healthy, balanced food: grains, dal, vegetables, fruit and milk.', 'और बच्चे? पौष्टिक और संतुलित भोजन: अनाज, दाल, सब्ज़ी, फल और दूध।'),
      d => {
        person(d, { at: [80, G], pose: 'eat', look: 'girl', height: 100 });
        thing(d, 'food', { at: [180, 150], size: 18, start: 0.4 });
        thing(d, 'apple', { at: [230, 150], size: 14, start: 0.7 });
        thing(d, 'glass', { at: [280, 150], size: 14, start: 1 });
        card(d, [220, 60], 170, 30, hi('पौष्टिक भोजन'), { mark: true, at: 1.3 });
        ground(d);
      },
      ['food'],
      {
        question: b('What does the cow like to eat?', 'गाय को क्या खाना अच्छा लगता है?'),
        options: [b('green grass, husk', 'हरी घास, भूसी'), b('milk, cream', 'दूध, मलाई'), b('honey', 'शहद')],
        answer: 0,
        why: b('A cow eats grass. Milk and cream are for the cat.', 'गाय घास खाती है। दूध-मलाई बिल्ली को पसंद है।'),
      },
    ),
  ],
};

const veg: Lesson = {
  id: 'c3-hindi-ch14-vegetables',
  section: 'fun',
  title: b('Vegetables by the part we eat', 'साग-भाजी के प्रकार'),
  steps: [
    step(
      'under',
      b(`Grown under the ground: ${VEG.under.map(v => `${v[1]} (${v[0]})`).join(', ')}.`, `भूमि के नीचे पैदा होने वाले: ${VEG.under.map(v => v[1]).join(', ')}।`),
      d => {
        soil(d);
        glyph(d, potatoPlant, { at: [70, SOIL], size: 50 });
        thing(d, 'carrot', { at: [160, SOIL + 26], size: 28, start: 0.5 });
        d.circle([250, SOIL + 24], 14, { role: 'ink', stroke: 3, at: 1 });
        d.line([250, SOIL + 38], [250, SOIL + 60], { role: 'ink', stroke: 2, at: 1 });
        d.line([250, SOIL + 10], [240, SOIL - 26], { role: 'primary', stroke: 3, at: 1 });
        d.line([250, SOIL + 10], [262, SOIL - 26], { role: 'primary', stroke: 3, at: 1 });
        VEG.under.forEach(([, h], i) => lab(d, [xs(3, 90)[i] ?? 160, 40], hi(h), { size: 18, at: 0.3 + i * 0.5 }));
      },
      ['potato', 'carrot', 'radish'],
    ),
    step(
      'leaves',
      b(`Eaten as leaves: ${VEG.leaves.map(v => `${v[1]} (${v[0]})`).join(', ')}.`, `पत्तों के रूप में खाए जाने वाले: ${VEG.leaves.map(v => v[1]).join(', ')}।`),
      d => {
        VEG.leaves.forEach(([, h], i) => {
          const x = xs(3, 90)[i] ?? 160;
          thing(d, 'leaf', { at: [x, 120], size: 30, start: i * 0.4 });
          lab(d, [x, 196], hi(h), { size: 18, at: 0.2 + i * 0.4 });
        });
      },
      ['spinach', 'leaf'],
    ),
    step(
      'fruit-pods',
      b(`Grown as fruit: ${VEG.fruit.map(v => v[1]).join(', ')}. Eaten as pods (फली): ${VEG.pods.map(v => v[1]).join(', ')}.`, `फल के रूप में: ${VEG.fruit.map(v => v[1]).join(', ')}। फली के रूप में: ${VEG.pods.map(v => v[1]).join(', ')}।`),
      d => {
        lab(d, [40, 30], b('fruit', 'फल'), { size: 14, role: 'accent' });
        glyph(d, tomato, { at: [100, 66], size: 22 });
        glyph(d, brinjal, { at: [200, 66], size: 24, start: 0.3 });
        VEG.fruit.slice(0, 2).forEach(([, h], i) => lab(d, [i === 0 ? 100 : 200, 112], hi(h), { size: 16, at: 0.3 + i * 0.3 }));
        lab(d, [276, 74], hi(VEG.fruit[2][1]), { size: 16, at: 0.6 });
        lab(d, [40, 144], b('pods', 'फली'), { size: 14, role: 'accent', at: 0.9 });
        glyph(d, peaPod, { at: [110, 180], size: 34, start: 1 });
        lab(d, [110, 220], hi(VEG.pods[0][1]), { size: 16, at: 1.2 });
        lab(d, [240, 186], hi(`${VEG.pods[1][1]}, ${VEG.pods[2][1]}`), { size: 16, at: 1.4 });
      },
      ['tomato', 'chilli'],
      {
        question: b('Which vegetable do we eat as leaves?', 'कौन-सी सब्ज़ी पत्तों के रूप में खाते हैं?'),
        options: [hi('पालक'), hi('आलू'), hi('मटर')],
        answer: 0,
        why: b('आलू grows under the ground and मटर is in a pod.', 'आलू भूमि के नीचे उगता है और मटर फली में होती है।'),
      },
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 14,
  topicId: 'class3.hindi.14',
  title: chapterTitle(3, 'hindi', 14),
  sections: [
    { id: 'story', title: b('The story in pictures', 'चित्रों में कहानी'), ref: '14' },
    { id: 'language', title: b('Word play', 'भाषा की बात'), ref: '14' },
    { id: 'fun', title: b('Just for fun', 'आनंद के लिए'), ref: '14' },
  ],
  lessons: [meet, potatoes, wheat, cane, clever, marks, idioms, grid, food, veg],
};
