/**
 * Picture lessons for Class 3 Hindi, chapter 5: The Mango Tree (आम का पेड़). Book: Veena, chve105.pdf.
 * The story retold in our own words (सौरभ plants a mango stone, gives up, the rain brings a red-leaved plant, पिताजी
 * says a tree takes 4 to 5 years), then planting (the order of sowing, the tools), and words: fruit, grain and
 * vegetable baskets, describing words, fruits with and without a stone, doing words and naming words, a thank-you
 * note, kinds of mango and two fruit riddles.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch5-`. Test: __tests__/lineart/class3/hindi/chapter5.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { mango, mangoStone, melonSlice, pomegranate, redSprout, sack, trowel } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { arrow, b, bubble, card, cross, face, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { bigTree } from '@/lineart/gen/science/ch2-living';
import { wheat } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** How long the plant takes to give mangoes, in years (पिताजी says four or five). */
export const YEARS_TO_FRUIT = { min: 4, max: 5 } as const;

/** Sowing a mango stone, in the right order (the page 39 task, in our own words). */
export const SOWING_STEPS = [
  ['tell माँ and पिताजी you want to sow it', 'माता-पिता को अपनी इच्छा बताई'],
  ['ask माँ how to sow it', 'माँ से बोने का तरीका पूछा'],
  ['ask माँ for the right spot', 'माँ से सही जगह पूछी'],
  ['dig a pit with a खुरपी', 'खुरपी से गड्ढा खोदा'],
  ['put खाद (manure) in the pit', 'गड्ढे में खाद डाली'],
  ['put in the गुठली and cover it with soil', 'गुठली रखकर मिट्टी से ढकी'],
  ['bring water in a bucket', 'बाल्टी में पानी लाया'],
  ['water the ground', 'मिट्टी पर पानी डाला'],
] as const;

/** Things on the page 38 list: useful for planting, or not. */
export const PLANTING_TOOLS = {
  useful: ['खुरपी', 'बाल्टी', 'खाद', 'गमला', 'बीज'],
  notUseful: ['गेंद', 'किताब', 'चश्मा'],
} as const;

/** The page 40 baskets: every word from the book's list, in its basket. */
export const BASKETS = {
  फल: ['आम', 'सेब', 'पपीता', 'लीची', 'केला', 'अनार'],
  अनाज: ['गेहूँ', 'बाजरा', 'चावल', 'मकई'],
  सब्ज़ी: ['करेला', 'ककड़ी', 'आलू', 'मूली', 'लौकी', 'बैंगन', 'गाजर', 'पालक'],
} as const;
export type Basket = keyof typeof BASKETS;
export const basketOf = (word: string): Basket | undefined => (Object.keys(BASKETS) as Basket[]).find(k => (BASKETS[k] as readonly string[]).includes(word));

/** Describing words from the story, each with its noun (page 41). */
export const DESCRIBED = [
  ['मीठे', 'आम'],
  ['नन्हा', 'पौधा'],
  ['छोटी', 'बहन'],
  ['बड़ी-बड़ी', 'शाखाएँ'],
  ['मोटा', 'तना'],
  ['लाल-लाल', 'कोंपलें'],
] as const;

/** Fruits with a stone (गुठली) and without one (page 42). */
export const STONE_FRUITS = {
  with: ['आम', 'बेर', 'आड़ू', 'खजूर', 'जामुन'],
  without: ['केला', 'अमरूद', 'पपीता', 'अंगूर', 'तरबूज'],
} as const;

/** Doing words and naming words from the story (page 42). */
export const DOING_WORDS = ['खोदना', 'भेजना', 'डालना', 'भागना', 'सोचना'] as const;
export const NAMING_WORDS = ['चाचाजी', 'सौरभ', 'प्रिया', 'पिताजी', 'बगीचा'] as const;

/** Kinds of mango: the three the book names, then three more. */
export const MANGO_KINDS = ['दशहरी', 'सिंदूरी', 'चौसा', 'लंगड़ा', 'तोतापुरी', 'केसर'] as const;

/** The two fruit riddles (page 45). */
export const FRUIT_RIDDLES = ['अनार', 'तरबूज'] as const;

const G = 196;

/** A basket of mangoes, centred on `at`. */
function mangoBasket(d: Draw, at: Pt, o: { start?: number } = {}): void {
  const [x, y] = at;
  const t0 = o.start ?? d.t;
  xs(4, 22, x).forEach((mx, i) => glyph(d, mango, { at: [mx, y - 14 - (i % 2) * 6], size: 12, start: t0 + 0.2 + i * 0.1 }));
  d.path([[x - 46, y - 10], [x - 36, y + 26], [x + 36, y + 26], [x + 46, y - 10], [x - 46, y - 10]], { stroke: 3, at: t0 });
  [-20, 0, 20].forEach(dx => d.line([x + dx, y - 8], [x + dx * 0.8, y + 24], { stroke: 1.5, role: 'grid', at: t0 }));
}

/** A pit in the ground at `x`, with the soil heap beside it. */
function pit(d: Draw, x: number, o: { at?: number } = {}): void {
  d.path([[x - 20, G], [x - 14, G + 14], [x + 14, G + 14], [x + 20, G]], { stroke: 3, at: o.at });
  d.path([[x + 26, G], [x + 40, G - 12], [x + 56, G]], { stroke: 2.5, role: 'accent', at: o.at });
}

/** A row of day boxes: `n` days, the first `ticked` marked. */
function days(d: Draw, n: number, ticked: number, y: number, o: { at?: number } = {}): void {
  xs(n, 34).forEach((x, i) => {
    d.rect([x - 14, y - 14], [x + 14, y + 14], { stroke: 2, role: 'grid', at: (o.at ?? 0) + i * 0.15 });
    d.text([x, y + 5], String(i + 1), { size: 14, at: (o.at ?? 0) + i * 0.15 });
    if (i < ticked) {
      d.circle([x, y], 12, { role: 'primary', stroke: 2, at: (o.at ?? 0) + i * 0.15 + 0.1 });
    }
  });
}

const basket: Lesson = {
  id: 'c3-hindi-ch5-basket',
  section: 'story',
  title: b('A basket of mangoes', 'आमों की टोकरी'),
  steps: [
    step(
      'gift',
      b('It is summer. सौरभ’s चाचाजी (uncle) sends a basket of mangoes from his own garden.', 'गरमी का मौसम है। सौरभ के चाचाजी अपने बगीचे से आमों की एक टोकरी भेजते हैं।'),
      d => {
        thing(d, 'sun', { at: [270, 40], size: 22 });
        person(d, { at: [70, G], pose: 'hold', look: 'adult', height: 120 });
        mangoBasket(d, [190, 150], { start: 0.8 });
        lab(d, [150, 60], hi('चाचाजी'), { size: 16, at: 0.4 });
        ground(d);
      },
      ['summer', 'mango', 'uncle', 'basket'],
    ),
    step(
      'idea',
      b('The mangoes are very sweet. सौरभ loves them and thinks: I will grow mangoes like these in our garden!', 'आम बहुत मीठे हैं। सौरभ को खूब भाते हैं। वह सोचता है: ऐसे ही आम मैं अपने बगीचे में उगाऊँगा!'),
      d => {
        person(d, { at: [90, G], pose: 'stand', look: 'boy', height: 96 });
        glyph(d, mango, { at: [118, 140], size: 12 });
        d.rect([150, 20], [290, 110], { stroke: 2, dash: true, at: 0.6 });
        [[140, 116], [130, 126]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4 - i, { stroke: 2, at: 0.6 }));
        glyph(d, bigTree, { at: [220, 100], size: 30, standing: true, start: 1 });
        [200, 225, 245].forEach((x, i) => glyph(d, mango, { at: [x, 60 + (i % 2) * 10], size: 6, start: 1.6 + i * 0.1 }));
        ground(d);
      },
      ['sweet', 'mango', 'tree'],
      {
        question: b('In which season did the mangoes come?', 'आम किस मौसम में आए?'),
        options: [b('summer', 'गरमी'), b('winter', 'सर्दी'), b('rainy season', 'बरसात')],
        answer: 0,
        why: b('It was summer, the mango season.', 'तब गरमी के दिन थे, आम का मौसम।'),
      },
    ),
  ],
};

const sow: Lesson = {
  id: 'c3-hindi-ch5-sow',
  section: 'story',
  title: b('सौरभ sows a stone', 'सौरभ ने गुठली बोई'),
  steps: [
    step(
      'stone',
      b('He digs a little soil in the garden, drops in a mango गुठली (stone), covers it with soil and sprinkles water.', 'वह बगीचे में थोड़ी मिट्टी खोदता है, आम की गुठली डालता है, ऊपर मिट्टी डालकर पानी छिड़कता है।'),
      d => {
        pit(d, 160);
        glyph(d, mangoStone, { at: [160, 120], size: 20, start: 0.6, move: { at: 1, dur: 0.8, translate: [0, 82] } });
        lab(d, [160, 96], hi('गुठली'), { size: 16, at: 0.6 });
        d.path([[140, G], [160, G - 6], [180, G]], { role: 'accent', stroke: 3, at: 2 });
        [146, 160, 174].forEach((x, i) => thing(d, 'drop', { at: [x, 166], size: 6, start: 2.6 + i * 0.15 }));
        ground(d);
      },
      ['seed', 'soil', 'water'],
    ),
    step(
      'water',
      b('Every morning he pours water on that spot.', 'वह रोज़ सुबह उस जगह पानी डालता है।'),
      d => {
        thing(d, 'sun', { at: [40, 50], size: 18 });
        person(d, { at: [100, G], pose: 'hold', look: 'boy', height: 96 });
        thing(d, 'bucket', { at: [138, G - 56], size: 12 });
        [160, 172].forEach((x, i) => d.line([x - 12, G - 50], [x + 10, G - 8], { role: 'primary', stroke: 2.5, dash: true, at: 0.4 + i * 0.2 }));
        d.path([[170, G], [180, G - 6], [190, G]], { role: 'accent', stroke: 3 });
        days(d, 5, 5, 40, { at: 0.8 });
        ground(d);
      },
      ['morning', 'water'],
      {
        question: b('What did सौरभ put in the ground?', 'सौरभ ने मिट्टी में क्या डाला?'),
        options: [hi('गुठली'), b('a mango leaf', 'आम का पत्ता'), b('a whole mango', 'पूरा आम')],
        answer: 0,
        why: b('He sowed the stone (गुठली) from a mango.', 'उसने आम की गुठली बोई।'),
      },
    ),
  ],
};

const wait: Lesson = {
  id: 'c3-hindi-ch5-wait',
  section: 'story',
  title: b('Waiting, then rain', 'इंतज़ार, फिर बारिश'),
  steps: [
    step(
      'nothing',
      b('Some days pass. No plant comes up. सौरभ stops watering.', 'कुछ दिन बीत जाते हैं। पौधा नहीं निकलता। सौरभ पानी डालना छोड़ देता है।'),
      d => {
        days(d, 7, 0, 40);
        d.path([[150, G], [160, G - 6], [170, G]], { role: 'accent', stroke: 3 });
        face(d, [260, 120], 22, -1, { at: 1.2 });
        thing(d, 'bucket', { at: [80, G - 20], size: 20, start: 1.4 });
        cross(d, [80, 126], 14, { at: 2 });
        ground(d);
      },
      [],
    ),
    step(
      'sprout',
      b('One day a light rain falls. In that same spot stands a tiny plant with red young leaves (लाल कोंपलें)!', 'एक दिन हलकी बारिश होती है। उसी जगह लाल-लाल कोंपलों वाला नन्हा पौधा खड़ा है!'),
      d => {
        thing(d, 'rain', { at: [160, 50], size: 40 });
        glyph(d, redSprout, { at: [160, G], size: 30, standing: true, start: 1, every: 0.3 });
        lab(d, [240, 140], hi('कोंपलें'), { size: 18, role: 'accent', at: 2 });
        arrow(d, [210, 138], [180, 150], { role: 'accent', stroke: 2.5, at: 2 });
        ground(d);
      },
      ['rain', 'grow'],
      {
        question: b('Why did सौरभ stop watering?', 'सौरभ ने पानी डालना क्यों छोड़ा?'),
        options: [b('no plant came up for days', 'कई दिन पौधा नहीं निकला'), b('the plant was too big', 'पौधा बहुत बड़ा था'), b('it rained every day', 'रोज़ बारिश हुई')],
        answer: 0,
        why: b('He waited some days and saw nothing, so he gave up. A seed needs time.', 'कुछ दिन कुछ नहीं दिखा, तो उसने छोड़ दिया। बीज को समय लगता है।'),
      },
    ),
  ],
};

const joy: Lesson = {
  id: 'c3-hindi-ch5-joy',
  section: 'story',
  title: b('The plant has come up!', 'पौधा निकल आया!'),
  steps: [
    step(
      'priya',
      b('सौरभ is thrilled. He runs in and brings his little sister प्रिया by the hand. She jumps with joy.', 'सौरभ बहुत खुश होता है। अंदर दौड़कर छोटी बहन प्रिया का हाथ पकड़ लाता है। वह भी खुशी से उछलती है।'),
      d => {
        glyph(d, redSprout, { at: [250, G], size: 22, standing: true });
        person(d, { at: [80, G], pose: 'run', look: 'boy', height: 96, start: 0.3, move: { at: 0.3, dur: 1, translate: [60, 0] } });
        person(d, { at: [40, G], pose: 'jump', look: 'girl', height: 80, start: 0.6, move: { at: 0.6, dur: 1, translate: [50, 0] } });
        ground(d);
      },
      ['sister'],
    ),
    step(
      'father',
      b('Both run to पिताजी. प्रिया says: next year we will eat mangoes from our own plant!', 'दोनों पिताजी के पास भागते हैं। प्रिया कहती है: अगले साल हम अपने पौधे के आम खाएँगे!'),
      d => {
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 120, facing: 'left' });
        person(d, { at: [80, G], pose: 'stand', look: 'boy', height: 96 });
        person(d, { at: [140, G], pose: 'point', look: 'girl', height: 80 });
        bubble(d, [140, 50], 150, 34, b('Mangoes next year!', 'अगले साल आम!'), [140, 100], { at: 0.8 });
        ground(d);
      },
      ['father'],
      {
        question: b('Who is प्रिया?', 'प्रिया कौन है?'),
        options: [b('सौरभ’s little sister', 'सौरभ की छोटी बहन'), b('his aunt', 'उसकी चाची'), b('his teacher', 'उसकी अध्यापिका')],
        answer: 0,
        why: b('प्रिया is सौरभ’s younger sister.', 'प्रिया सौरभ की छोटी बहन है।'),
      },
    ),
  ],
};

const grow: Lesson = {
  id: 'c3-hindi-ch5-grow',
  section: 'story',
  title: b('A tree takes years', 'पेड़ बनने में बरसों लगते हैं'),
  steps: [
    step(
      'years',
      b(`पिताजी smiles: a small plant needs a long time. In ${YEARS_TO_FRUIT.min} or ${YEARS_TO_FRUIT.max} years it becomes a big tree.`, `पिताजी मुस्कुराते हैं: छोटे पौधे को बड़ा होने में बहुत समय लगता है। ${YEARS_TO_FRUIT.min}-${YEARS_TO_FRUIT.max} साल में यह बड़ा पेड़ बनेगा।`),
      d => {
        const heights = Array.from({ length: YEARS_TO_FRUIT.max + 1 }, (_, y) => 14 + (y / YEARS_TO_FRUIT.max) * 66);
        heights.forEach((h, y) => {
          const x = 36 + y * 48;
          if (y === 0) {
            glyph(d, redSprout, { at: [x, G], size: 10, standing: true, start: 0.3 });
          } else {
            glyph(d, bigTree, { at: [x, G], size: h / 2, standing: true, start: 0.3 + y * 0.4 });
          }
          d.text([x, G + 20], String(y), { size: 14, role: 'accent', at: 0.3 + y * 0.4 });
        });
        lab(d, [160, 30], b('years', 'साल'), { size: 16, at: 2.6 });
        ground(d);
      },
      ['tree', 'grow'],
    ),
    step(
      'tree',
      b('Its trunk (तना) will be thick and its branches (शाखाएँ) big. Only then will mangoes grow on it.', 'तब इसका तना मोटा होगा और शाखाएँ बड़ी-बड़ी। तभी इस पर आम लगेंगे।'),
      d => {
        glyph(d, bigTree, { at: [150, G], size: 86, standing: true });
        card(d, [270, 170], 70, 30, hi('तना'), { size: 18, mark: true, at: 1 });
        arrow(d, [236, 170], [166, 170], { role: 'accent', stroke: 2.5, at: 1 });
        card(d, [270, 70], 80, 30, hi('शाखाएँ'), { size: 18, mark: true, at: 1.6 });
        arrow(d, [230, 72], [190, 90], { role: 'accent', stroke: 2.5, at: 1.6 });
        ([[110, 70], [150, 50], [190, 74], [130, 96]] as Pt[]).forEach((c, i) => glyph(d, mango, { at: c, size: 8, start: 2.2 + i * 0.15 }));
        ground(d);
      },
      ['tree', 'branch', 'mango'],
      {
        question: b('How long until the plant gives mangoes?', 'पौधे पर आम कब तक लगेंगे?'),
        options: [b(`${YEARS_TO_FRUIT.min} or ${YEARS_TO_FRUIT.max} years`, `${YEARS_TO_FRUIT.min}-${YEARS_TO_FRUIT.max} साल`), b('next week', 'अगले हफ़्ते'), b('next year', 'अगले साल')],
        answer: 0,
        why: b('पिताजी says it needs four or five years to become a big tree.', 'पिताजी बताते हैं: बड़ा पेड़ बनने में चार-पाँच साल लगेंगे।'),
      },
    ),
  ],
};

const care: Lesson = {
  id: 'c3-hindi-ch5-care',
  section: 'story',
  title: b('We will look after it', 'हम देखभाल करेंगे'),
  steps: [
    step(
      'sad',
      b('प्रिया feels a little sad. But सौरभ says: never mind! We will look after the plant, and one day we will eat its fruit.', 'प्रिया थोड़ी उदास हो जाती है। सौरभ कहता है: कोई बात नहीं! हम पौधे की देखभाल करेंगे और एक दिन इसके फल ज़रूर खाएँगे।'),
      d => {
        face(d, [90, 90], 26, -1);
        lab(d, [90, 140], hi('प्रिया'), { size: 16 });
        face(d, [230, 90], 26, 1, { at: 0.8 });
        lab(d, [230, 140], hi('सौरभ'), { size: 16, at: 0.8 });
        arrow(d, [124, 90], [196, 90], { role: 'accent', stroke: 2.5, at: 1.4 });
      },
      [],
    ),
    step(
      'how',
      b('Looking after a plant: water it, add खाद (manure), and put a fence round it.', 'पौधे की देखभाल: पानी देना, खाद डालना, और चारों ओर बाड़ लगाना।'),
      d => {
        glyph(d, redSprout, { at: [160, G], size: 26, standing: true });
        thing(d, 'bucket', { at: [60, G - 40], size: 20, start: 0.4 });
        glyph(d, sack, { at: [260, G - 60], size: 22, start: 0.8 });
        lab(d, [60, 214], hi('पानी'), { size: 16, at: 0.4 });
        lab(d, [260, 214], hi('खाद'), { size: 16, at: 0.8 });
        lab(d, [160, 214], hi('बाड़'), { size: 16, at: 1.4 });
        [130, 145, 175, 190].forEach((x, i) => d.line([x, G], [x, G - 36], { stroke: 2.5, at: 1.4 + i * 0.1 }));
        d.line([126, G - 26], [194, G - 26], { stroke: 2, at: 1.8 });
        ground(d);
      },
      [],
      {
        question: b('Should सौरभ have stopped watering?', 'क्या सौरभ को पानी डालना छोड़ना चाहिए था?'),
        options: [b('no: a seed needs time and water', 'नहीं: बीज को समय और पानी चाहिए'), b('yes: seeds need no water', 'हाँ: बीज को पानी नहीं चाहिए')],
        answer: 0,
        why: b('The stone was still growing under the soil. Keep watering and wait.', 'गुठली मिट्टी के नीचे बढ़ रही थी। पानी देते रहो और इंतज़ार करो।'),
      },
    ),
  ],
};

const sowOrder: Lesson = {
  id: 'c3-hindi-ch5-sowing-order',
  section: 'planting',
  title: b('How to sow a stone', 'गुठली बोने का क्रम'),
  steps: [
    step(
      'ask',
      b(`First: ${SOWING_STEPS[0][0]}, ${SOWING_STEPS[1][0]}, and ${SOWING_STEPS[2][0]}.`, `पहले: ${SOWING_STEPS[0][1]}, ${SOWING_STEPS[1][1]}, फिर ${SOWING_STEPS[2][1]}।`),
      d => {
        person(d, { at: [80, G], pose: 'point', look: 'boy', height: 90 });
        person(d, { at: [240, G], pose: 'stand', look: 'woman', height: 120, facing: 'left' });
        ['1', '2', '3'].forEach((n, i) => card(d, [120 + i * 40, 50], 30, 30, n, { size: 16, at: 0.4 + i * 0.5 }));
        bubble(d, [160, 100], 100, 30, b('Where?', 'कहाँ?'), [100, 120], { at: 1.6 });
        ground(d);
      },
      [],
    ),
    step(
      'dig',
      b(`Then: ${SOWING_STEPS[3][0]}, ${SOWING_STEPS[4][0]}, ${SOWING_STEPS[5][0]}.`, `फिर: ${SOWING_STEPS[3][1]}, ${SOWING_STEPS[4][1]}, ${SOWING_STEPS[5][1]}।`),
      d => {
        glyph(d, trowel, { at: [70, 150], size: 26 });
        lab(d, [70, 190], b('4', '4'), { size: 16, role: 'accent' });
        pit(d, 160, { at: 0.4 });
        glyph(d, sack, { at: [250, 120], size: 22, start: 0.8 });
        lab(d, [250, 160], b('5', '5'), { size: 16, role: 'accent', at: 0.8 });
        glyph(d, mangoStone, { at: [160, 120], size: 14, start: 1.4, move: { at: 1.6, dur: 0.6, translate: [0, 80] } });
        lab(d, [160, 100], b('6', '6'), { size: 16, role: 'accent', at: 1.4 });
        ground(d);
      },
      ['seed', 'soil'],
    ),
    step(
      'water',
      b(`Last: ${SOWING_STEPS[6][0]} and ${SOWING_STEPS[7][0]}.`, `आखिर में: ${SOWING_STEPS[6][1]} और ${SOWING_STEPS[7][1]}।`),
      d => {
        thing(d, 'bucket', { at: [80, G - 24], size: 24 });
        lab(d, [80, 140], b('7', '7'), { size: 16, role: 'accent' });
        d.path([[150, G], [160, G - 6], [170, G]], { role: 'accent', stroke: 3 });
        [150, 160, 170].forEach((x, i) => d.line([x, 150], [x, 176], { role: 'primary', stroke: 2.5, dash: true, at: 0.8 + i * 0.2 }));
        lab(d, [160, 130], b('8', '8'), { size: 16, role: 'accent', at: 0.8 });
        ground(d);
      },
      ['water'],
      {
        question: b('What comes right after digging the pit?', 'गड्ढा खोदने के ठीक बाद क्या?'),
        options: [b('put in manure', 'खाद डालना'), b('water the ground', 'पानी डालना'), b('ask माँ', 'माँ से पूछना')],
        answer: 0,
        why: b('Pit, then manure, then the stone and soil, then water.', 'गड्ढा, फिर खाद, फिर गुठली और मिट्टी, फिर पानी।'),
      },
    ),
  ],
};

const tools: Lesson = {
  id: 'c3-hindi-ch5-tools',
  section: 'planting',
  title: b('Things for planting', 'पौधा लगाने की चीज़ें'),
  steps: [
    step(
      'useful',
      b('A खुरपी (trowel), a बाल्टी (bucket), खाद (manure) and a गमला (pot) help us plant.', 'खुरपी, बाल्टी, खाद और गमला पौधा लगाने में काम आते हैं।'),
      d => {
        glyph(d, trowel, { at: [50, 110], size: 22 });
        thing(d, 'bucket', { at: [125, 130], size: 22, start: 0.3 });
        glyph(d, sack, { at: [200, 110], size: 22, start: 0.6 });
        thing(d, 'pot', { at: [275, 130], size: 22, start: 0.9 });
        (['खुरपी', 'बाल्टी', 'खाद', 'गमला'] as const).forEach((w, i) => {
          lab(d, [50 + i * 75, 176], hi(w), { size: 16, at: 0.3 * i });
          tick(d, [50 + i * 75, 60], 12, { at: 1.4 + i * 0.2 });
        });
      },
      ['soil'],
    ),
    step(
      'not',
      b('A ball and a book do not help us plant.', 'गेंद और किताब पौधा लगाने के काम नहीं आते।'),
      d => {
        thing(d, 'ball', { at: [100, 120], size: 22 });
        thing(d, 'book', { at: [220, 120], size: 22, start: 0.3 });
        lab(d, [100, 176], hi('गेंद'), { size: 16 });
        lab(d, [220, 176], hi('किताब'), { size: 16, at: 0.3 });
        cross(d, [100, 60], 14, { at: 1 });
        cross(d, [220, 60], 14, { at: 1.2 });
      },
      ['book'],
      {
        question: b('Which one do we dig with?', 'खुदाई किससे करते हैं?'),
        options: [hi('खुरपी'), hi('बाल्टी'), hi('गेंद')],
        answer: 0,
        why: b('The खुरपी digs the soil. The bucket carries water.', 'खुरपी मिट्टी खोदती है, बाल्टी में पानी आता है।'),
      },
    ),
  ],
};

const baskets: Lesson = {
  id: 'c3-hindi-ch5-baskets',
  section: 'words',
  title: b('Fruit, grain, vegetable', 'फल, अनाज, सब्ज़ी'),
  steps: [
    step(
      'three',
      b('सौरभ and प्रिया fill three baskets: फल (fruit), अनाज (grain) and सब्ज़ी (vegetable).', 'सौरभ और प्रिया तीन टोकरियाँ भरते हैं: फल, अनाज और सब्ज़ी।'),
      d => {
        (Object.keys(BASKETS) as Basket[]).forEach((k, i) => {
          const x = 60 + i * 100;
          d.path([[x - 40, 150], [x - 32, 190], [x + 32, 190], [x + 40, 150], [x - 40, 150]], { stroke: 3, at: i * 0.3 });
          lab(d, [x, 214], hi(k), { size: 18, at: i * 0.3 });
        });
        glyph(d, mango, { at: [60, 136], size: 12, start: 1.2 });
        glyph(d, wheat, { at: [160, 130], size: 18, start: 1.4 });
        thing(d, 'carrot', { at: [260, 136], size: 14, start: 1.6 });
      },
      ['fruit'],
    ),
    step(
      'sorted',
      b(`Mango, apple, banana: फल. Wheat, rice, maize: अनाज. Carrot, potato, radish: सब्ज़ी.`, `आम, सेब, केला: फल। गेहूँ, चावल, मकई: अनाज। गाजर, आलू, मूली: सब्ज़ी।`),
      d => {
        (Object.keys(BASKETS) as Basket[]).forEach((k, i) => {
          const x = 60 + i * 100;
          card(d, [x, 30], 84, 28, hi(k), { size: 16, mark: true, at: i * 0.2 });
          BASKETS[k].slice(0, 4).forEach((w, j) => lab(d, [x, 76 + j * 30], hi(w), { size: 16, at: 0.6 + i * 0.4 + j * 0.1 }));
        });
      },
      [],
      {
        question: b('Which basket does मूली go in?', 'मूली किस टोकरी में जाएगी?'),
        options: [hi('सब्ज़ी'), hi('फल'), hi('अनाज')],
        answer: 0,
        why: b('Radish (मूली) is a vegetable.', 'मूली एक सब्ज़ी है।'),
      },
    ),
  ],
};

const describe: Lesson = {
  id: 'c3-hindi-ch5-describe',
  section: 'words',
  title: b('Words that tell what kind', 'विशेषता बताने वाले शब्द'),
  steps: [
    step(
      'sweet',
      b('मीठे आम: मीठे tells us what the mangoes are like. नन्हा पौधा: नन्हा tells us the plant is tiny.', 'मीठे आम: मीठे बताता है आम कैसे हैं। नन्हा पौधा: नन्हा बताता है पौधा छोटा-सा है।'),
      d => {
        glyph(d, mango, { at: [80, 90], size: 22 });
        card(d, [80, 160], 110, 32, hi('मीठे आम'), { size: 18 });
        glyph(d, redSprout, { at: [240, 120], size: 24, standing: true, start: 0.6 });
        card(d, [240, 160], 110, 32, hi('नन्हा पौधा'), { size: 18, at: 0.6 });
      },
      ['sweet', 'mango'],
    ),
    step(
      'pairs',
      b('More from the story: छोटी बहन, बड़ी-बड़ी शाखाएँ, मोटा तना, लाल-लाल कोंपलें.', 'कहानी से और: छोटी बहन, बड़ी-बड़ी शाखाएँ, मोटा तना, लाल-लाल कोंपलें।'),
      d => {
        DESCRIBED.slice(2).forEach(([w, n], i) => {
          const y = 40 + i * 46;
          card(d, [100, y], 120, 34, hi(w), { size: 18, mark: true, at: 0.3 + i * 0.5 });
          card(d, [230, y], 110, 34, hi(n), { size: 18, at: 0.5 + i * 0.5 });
        });
      },
      [],
      {
        question: b('Which word tells what the trunk is like?', 'तना कैसा होगा, कौन-सा शब्द बताता है?'),
        options: [hi('मोटा'), hi('मीठे'), hi('छोटी')],
        answer: 0,
        why: b('मोटा तना: a thick trunk.', 'मोटा तना।'),
      },
    ),
  ],
};

const stones: Lesson = {
  id: 'c3-hindi-ch5-stones',
  section: 'words',
  title: b('With a stone, without a stone', 'गुठली वाले, बिना गुठली वाले'),
  steps: [
    step(
      'with',
      b('A mango has one big stone (गुठली) inside. So do बेर and खजूर (date).', 'आम के अंदर एक बड़ी गुठली होती है। बेर और खजूर में भी।'),
      d => {
        glyph(d, mango, { at: [110, 110], size: 50 });
        glyph(d, mangoStone, { at: [108, 124], size: 22, start: 0.8 });
        lab(d, [240, 110], hi('गुठली'), { size: 20, role: 'accent', at: 1.2 });
        arrow(d, [210, 110], [136, 122], { role: 'accent', stroke: 2.5, at: 1.2 });
      },
      ['mango', 'seed'],
    ),
    step(
      'without',
      b('A banana has no stone. Nor does a तरबूज (watermelon): it has many small seeds, like अमरूद and पपीता.', 'केले में गुठली नहीं होती। तरबूज में भी नहीं: उसमें अमरूद और पपीते की तरह छोटे बीज होते हैं।'),
      d => {
        thing(d, 'banana', { at: [90, 110], size: 30 });
        lab(d, [90, 170], hi('केला'), { size: 18 });
        glyph(d, melonSlice, { at: [230, 110], size: 40, start: 0.6 });
        lab(d, [230, 170], hi('तरबूज'), { size: 18, at: 0.6 });
        cross(d, [90, 50], 12, { at: 1.4 });
        cross(d, [230, 50], 12, { at: 1.6 });
      },
      ['banana', 'watermelon'],
      {
        question: b('Which fruit has a stone?', 'किस फल में गुठली होती है?'),
        options: [hi('आम'), hi('केला'), hi('अमरूद')],
        answer: 0,
        why: b('A mango has one big stone. A banana and a guava have none.', 'आम में एक बड़ी गुठली होती है। केले और अमरूद में नहीं।'),
      },
    ),
  ],
};

const doName: Lesson = {
  id: 'c3-hindi-ch5-doing-naming',
  section: 'words',
  title: b('Doing words and naming words', 'काम वाले और नाम वाले शब्द'),
  steps: [
    step(
      'doing',
      b('Doing words tell what someone does: खोदना (to dig), भेजना (to send), भागना (to run).', 'काम वाले शब्द बताते हैं कोई क्या करता है: खोदना, भेजना, भागना।'),
      d => {
        person(d, { at: [60, G], pose: 'dig', look: 'boy', height: 90 });
        person(d, { at: [260, G], pose: 'run', look: 'girl', height: 90, start: 0.6 });
        card(d, [70, 40], 90, 30, hi('खोदना'), { size: 18, mark: true, at: 0.3 });
        card(d, [250, 40], 90, 30, hi('भागना'), { size: 18, mark: true, at: 0.9 });
        ground(d);
      },
      [],
    ),
    step(
      'naming',
      b('Naming words name a person, place or thing: चाचाजी, सौरभ, प्रिया, बगीचा (garden).', 'नाम वाले शब्द किसी व्यक्ति, जगह या चीज़ का नाम बताते हैं: चाचाजी, सौरभ, प्रिया, बगीचा।'),
      d => {
        NAMING_WORDS.slice(0, 3).forEach((w, i) => {
          const x = xs(3, 90)[i] ?? 0;
          person(d, { at: [x, 150], pose: 'stand', look: i === 0 ? 'adult' : i === 1 ? 'boy' : 'girl', height: i === 0 ? 100 : 80, start: i * 0.3 });
          lab(d, [x, 176], hi(w), { size: 16, at: i * 0.3 });
        });
        card(d, [160, 210], 90, 28, hi('बगीचा'), { size: 16, mark: true, at: 1.2 });
      },
      ['garden'],
      {
        question: b('Which is a doing word?', 'इनमें काम वाला शब्द कौन-सा है?'),
        options: [hi('खोदना'), hi('सौरभ'), hi('बगीचा')],
        answer: 0,
        why: b('खोदना is something you do. सौरभ and बगीचा are names.', 'खोदना एक काम है। सौरभ और बगीचा नाम हैं।'),
      },
    ),
  ],
};

const thanks: Lesson = {
  id: 'c3-hindi-ch5-thanks',
  section: 'more',
  title: b('Thank you, चाचाजी', 'धन्यवाद, चाचाजी'),
  steps: [
    step(
      'note',
      b('सौरभ writes a note to thank his uncle. It starts with आदरणीय चाचाजी (respected uncle).', 'सौरभ चाचाजी को धन्यवाद का संदेश लिखता है। शुरुआत में लिखता है: आदरणीय चाचाजी।'),
      d => {
        d.rect([60, 30], [260, 200], { stroke: 3 });
        lab(d, [120, 60], hi('आदरणीय चाचाजी,'), { size: 16 });
        lab(d, [160, 100], b('Thank you for', 'आपके भेजे मीठे'), { size: 14, at: 0.8 });
        lab(d, [160, 124], b('the sweet mangoes!', 'आमों के लिए धन्यवाद!'), { size: 14, at: 1.2 });
        lab(d, [220, 176], hi('सौरभ'), { size: 16, at: 1.8 });
        glyph(d, mango, { at: [100, 170], size: 12, start: 2.2 });
      },
      ['uncle', 'letter'],
    ),
    step(
      'kinds',
      b(`Mangoes have many kinds: ${MANGO_KINDS.slice(0, 3).join(', ')}, and more like ${MANGO_KINDS.slice(3).join(', ')}.`, `आम की कई किस्में हैं: ${MANGO_KINDS.slice(0, 3).join(', ')}, और ${MANGO_KINDS.slice(3).join(', ')} भी।`),
      d => {
        MANGO_KINDS.forEach((k, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 70 + Math.floor(i / 3) * 90;
          glyph(d, mango, { at: [x, y], size: 16, start: i * 0.3 });
          lab(d, [x, y + 34], hi(k), { size: 16, at: i * 0.3 });
        });
      },
      ['mango'],
      {
        question: b('How does a thank-you note to an uncle start?', 'चाचाजी को संदेश की शुरुआत कैसे करें?'),
        options: [hi('आदरणीय चाचाजी'), hi('प्रिय दोस्त'), hi('नमस्ते कक्षा')],
        answer: 0,
        why: b('आदरणीय shows respect to an elder.', 'बड़ों के लिए आदरणीय लिखते हैं।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c3-hindi-ch5-riddles',
  section: 'more',
  title: b('Fruit riddles', 'फलों की पहेलियाँ'),
  steps: [
    step(
      'anar',
      b(`A red box with little yellow rooms, and in them pearl-like seeds, white and red. It is an ${FRUIT_RIDDLES[0]} (pomegranate).`, `लाल डिबिया, अंदर पीले खाने, खानों में सफ़ेद-लाल मोती जैसे दाने। उत्तर: ${FRUIT_RIDDLES[0]}।`),
      d => {
        glyph(d, pomegranate, { at: [160, 100], size: 50 });
        card(d, [160, 196], 80, 30, hi(FRUIT_RIDDLES[0]), { size: 18, mark: true, at: 1 });
      },
      ['pomegranate'],
    ),
    step(
      'tarbooz',
      b(`Green outside, red inside, full of sweet juice, with a thick skin. It is a ${FRUIT_RIDDLES[1]} (watermelon).`, `बाहर से हरा, अंदर से लाल, मीठे रस से भरा, मोटा छिलका। उत्तर: ${FRUIT_RIDDLES[1]}।`),
      d => {
        glyph(d, melonSlice, { at: [160, 110], size: 70 });
        card(d, [160, 196], 80, 30, hi(FRUIT_RIDDLES[1]), { size: 18, mark: true, at: 1 });
      },
      ['watermelon'],
      {
        question: b('Green outside and red inside. Which fruit?', 'बाहर हरा, अंदर लाल। कौन-सा फल?'),
        options: [hi('तरबूज'), hi('अनार'), hi('केला')],
        answer: 0,
        why: b('A watermelon (तरबूज) has a green rind and red inside.', 'तरबूज बाहर हरा, अंदर लाल होता है।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 5,
  topicId: 'class3.hindi.5',
  title: chapterTitle(3, 'hindi', 5),
  sections: [
    { id: 'story', title: b('Story: the mango plant', 'कहानी: आम का पौधा'), ref: '5' },
    { id: 'planting', title: b('Let us plant', 'आइए पौधा लगाएँ'), ref: '5' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '5' },
    { id: 'more', title: b('Thanks and riddles', 'धन्यवाद और पहेलियाँ'), ref: '5' },
  ],
  lessons: [basket, sow, wait, joy, grow, care, sowOrder, tools, baskets, describe, stones, doName, thanks, riddles],
};
