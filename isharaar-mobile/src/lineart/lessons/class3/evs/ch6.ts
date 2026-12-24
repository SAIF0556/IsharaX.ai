/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 6: Living in Harmony (निर्भरता एक-दूसरे पर).
 * Book: Our Wondrous World, ceev106.pdf / chev106.pdf. Lesson ids start with `c3-evs-ch6-`.
 * Test: __tests__/lineart/class3/evs/chapter6.test.ts.
 *
 * Book order: animals and plants that share our home and how we care for them, The Mango Tree (Shambhu and his
 * father), what we get from plants, squirrels that plant trees, We Need Each Other, get to know an animal, the ants
 * activity (as a guess only), the plant friend, Guess Who I Am (the whisper becomes a secret picture card), animals
 * with 2, 4, 6 and 8 legs (from "Draw"), and the true story of the Grey Wagtails of Valparai.
 */
import type { Draw } from '@/lineart/draw';
import { face } from '@/lineart/gen/hindi/ch1-kit';
import { bigTree, goat } from '@/lineart/gen/science/ch2-living';
import { monkey } from '@/lineart/gen/social/ch7-9-kit';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  antTop,
  cap,
  chapati,
  frame,
  label,
  lizard,
  logs,
  mangoFruit,
  named,
  nut,
  papad,
  peaks,
  pottedPlant,
  shirt,
  spider,
  squirrel,
  sugarHeap,
  wagtail,
  wateringCan,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** What we get from plants (the picture on page 75), in the book's order. */
export const PLANT_USES = [
  cap('Shade', 'छाया'),
  cap('Shelter for animals', 'पशु-पक्षियों का आश्रय'),
  cap('Wood', 'लकड़ी'),
  cap('Medicine', 'दवाएँ'),
  cap('Fibre', 'रेशे'),
  cap('Fruit', 'फल'),
  cap('Fresh air', 'ताजी हवा'),
] as const;

/** Who lives in Shambhu's mango tree (page 74). */
export const MANGO_TREE_HOME = [cap('Birds', 'पक्षी'), cap('Squirrels', 'गिलहरियाँ'), cap('Monkeys', 'बंदर')] as const;

/** Animals that give us milk (page 76). */
export const MILK_FROM = [cap('Cows', 'गाय'), cap('Buffaloes', 'भैंस'), cap('Goats', 'बकरियाँ')] as const;

/** How animals help plants (page 76). */
export const ANIMALS_HELP_PLANTS = [cap('They spread seeds', 'वे बीज बिखेरते हैं'), cap('Their waste makes soil fertile', 'उनकी विष्ठा मिट्टी को उपजाऊ बनाती है')] as const;

/** The three kinds of food for the ants activity (page 78). */
export const ANT_FOODS = [
  { kind: cap('Sweet', 'मीठा'), examples: cap('Sugar or jaggery', 'चीनी या गुड़') },
  { kind: cap('Fried', 'तला हुआ'), examples: cap('Papad or murukku', 'पापड़ या मुरक्कू') },
  { kind: cap('Cooked', 'पका हुआ'), examples: cap('Bread, chapati, idli, rice or ragi', 'ब्रेड, चपाती, इडली, चावल या रागी') },
] as const;
export const ANT_FOOD_GAP_FEET = 1;

/** Guess Who I Am (page 79): who acted what. */
export const ACTS = [
  { actor: cap('Gopa', 'गोपा'), card: cap('Frog', 'मेंढक'), friend: cap('Ali', 'अली') },
  { actor: cap('Sukhiya', 'सुखिया'), card: cap('Peepal tree', 'पीपल का पेड़'), friend: cap('Surya', 'सूर्या') },
] as const;

/** Legs, as counted in our pictures ("Draw", page 81). */
export const LEGS: { animal: Bi; legs: number }[] = [
  { animal: cap('Hen', 'मुर्गी'), legs: 2 },
  { animal: cap('Cow', 'गाय'), legs: 4 },
  { animal: cap('Ant', 'चींटी'), legs: 6 },
  { animal: cap('Spider', 'मकड़ी'), legs: 8 },
];

/** The true story (page 82). */
export const WAGTAILS = { town: cap('Valparai', 'वल्पराई'), state: cap('Tamil Nadu', 'तमिलनाडु'), tamil: 'Vaalatti kuruvi', from: cap('The mountains', 'पहाड़') } as const;

const SECTIONS: Section[] = [
  { id: 'share', title: cap('Sharing our home', 'घर में साथ'), ref: '6' },
  { id: 'mango', title: cap('The Mango Tree', 'आम का पेड़'), ref: '6' },
  { id: 'need', title: cap('We need each other', 'हमें एक-दूसरे की जरूरत है'), ref: '6' },
  { id: 'friends', title: cap('Animal and plant friends', 'पशु-पक्षी और पेड़ मित्र'), ref: '6' },
  { id: 'act', title: cap('Guess Who I Am', 'मैं कौन हूँ'), ref: '6' },
  { id: 'legs', title: cap('Count the legs', 'पैर गिनो'), ref: '6' },
  { id: 'wagtails', title: cap('A true story', 'एक सच्ची कहानी'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A young plant: a stem with two leaves, standing on the ground at x. */
function seedling(d: Draw, x: number, h: number, at = d.t, y = 196): void {
  d.line([x, y], [x, y - h], { role: 'primary', stroke: 3, at });
  d.poly([[x, y - h], [x - h * 0.5, y - h * 1.1], [x - h * 0.6, y - h * 0.9]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at });
  d.poly([[x, y - h], [x + h * 0.5, y - h * 1.1], [x + h * 0.6, y - h * 0.9]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at });
}

/** A water bowl on the ground at x. */
function bowl(d: Draw, x: number, at = d.t): void {
  d.poly([[x - 16, 184], [x + 16, 184], [x + 11, 196], [x - 11, 196]], { stroke: 2.5, at });
  d.line([x - 13, 187], [x + 13, 187], { role: 'glow', stroke: 3, at });
}

/** A secret picture card held up at c. */
function card(d: Draw, c: Pt, draw: (d: Draw) => void, at = d.t): void {
  d.rect([c[0] - 26, c[1] - 30], [c[0] + 26, c[1] + 30], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at });
  d.at(at + 0.2);
  draw(d);
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const home: Lesson = {
  id: 'c3-evs-ch6-home',
  section: 'share',
  title: cap('Animals and plants at home', 'घर में पशु-पक्षी और पौधे'),
  steps: [
    step(
      'with-us',
      cap('Some animals and plants live with us. We bring some of them into our homes.', 'कुछ पशु-पक्षी और पौधे हमारे साथ रहते हैं। कुछ को हम अपने घर लाते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [80, 196], size: 56 });
        animal(d, 'dog', { at: [176, 196], scale: 0.8, start: 0.5 });
        glyph(d, pottedPlant, { at: [262, 196], size: 30, standing: true, start: 0.9 });
        label(d, [176, 222], cap('Dog', 'कुत्ता'), { at: 0.7 });
        label(d, [262, 222], cap('Plant', 'पौधा'), { at: 1.1 });
      },
      ['dog', 'animals'],
    ),
    step(
      'visitors',
      cap('Some just come and start living there. Sometimes we like them. Sometimes we do not.', 'कुछ अपने आप आकर वहाँ रहने लगते हैं। कभी हमें वे अच्छे लगते हैं, कभी नहीं।'),
      d => {
        d.rect([40, 30], [280, 196], { stroke: 2.5 });
        d.rect([180, 60], [250, 120], { stroke: 2 });
        glyph(d, lizard, { at: [100, 80], size: 24, start: 0.4, rotate: -90 });
        animal(d, 'bird', { at: [215, 112], scale: 0.6, start: 0.8 });
        [70, 90, 110, 130].forEach((x, i) => animal(d, 'ant', { at: [x, 194], scale: 0.4, start: 1.1 + i * 0.1 }));
        label(d, [100, 140], cap('Lizard', 'छिपकली'), { at: 0.6, size: 13 });
        label(d, [215, 150], cap('Sparrow', 'गौरैया'), { at: 1, size: 13 });
        label(d, [100, 218], cap('Ants', 'चींटियाँ'), { at: 1.5, size: 13 });
      },
      ['sparrow', 'ant'],
    ),
    step(
      'care',
      cap('Some animals and plants are in our care. They get food, water and a safe place from us.', 'कुछ जीव और पौधे हमारी देखभाल में रहते हैं। हम उन्हें खाना, पानी और सुरक्षित जगह देते हैं।'),
      d => {
        ground(d);
        named(d, 70, cap('Water', 'पानी'), { look: 'girl', height: 90, pose: 'hold' });
        glyph(d, wateringCan, { at: [100, 140], size: 15, start: 0.4 });
        glyph(d, pottedPlant, { at: [132, 196], size: 24, standing: true });
        bowl(d, 186, 0.8);
        animal(d, 'cat', { at: [260, 196], scale: 0.6, start: 1, facing: 'left' });
        d.path([[218, 196], [218, 140], [260, 116], [302, 140], [302, 196]], { stroke: 3, role: 'accent', at: 1.4 });
        label(d, [186, 218], cap('Food', 'भोजन'), { at: 1.2 });
        label(d, [260, 218], cap('Shelter', 'आश्रय'), { at: 1.6 });
      },
      ['water', 'food', 'help'],
    ),
    step(
      'kind',
      cap('Never hurt animals, even if you are scared of them. Animals do not hurt us unless they feel in danger.', 'जानवरों को कभी चोट मत पहुँचाओ, भले ही तुम्हें उनसे डर लगे। जानवर तभी चोट पहुँचाते हैं जब उन्हें हमसे खतरा लगे।'),
      d => {
        ground(d);
        named(d, 90, cap('Be gentle', 'प्यार से'), { look: 'boy', height: 90, pose: 'stand' });
        animal(d, 'dog', { at: [220, 196], scale: 0.8, start: 0.5, facing: 'left' });
        face(d, [90, 50], 14, 1, { at: 0.9 });
        face(d, [220, 120], 12, 1, { at: 1.1 });
      },
      ['dog', 'love'],
      ask(
        cap('When do animals hurt us?', 'जानवर कब चोट पहुँचाते हैं?'),
        cap('When they feel in danger', 'जब उन्हें खतरा लगे'),
        [cap('Every time they see us', 'जब भी हमें देखें'), cap('When we give them water', 'जब हम पानी दें')],
        cap('Most animals attack only when they think we may harm them.', 'ज्यादातर जानवर तभी हमला करते हैं जब उन्हें लगे कि हम उन्हें नुकसान पहुँचाएँगे।'),
        0,
      ),
    ),
  ],
};

const mangoTree: Lesson = {
  id: 'c3-evs-ch6-mango',
  section: 'mango',
  title: cap('The Mango Tree', 'आम का पेड़'),
  steps: [
    step(
      'walk',
      cap('Shambhu and his father walk through a forest. They sit in the shade of a huge mango tree.', 'शंभु और उसके पिता जंगल से जा रहे हैं। वे आम के एक विशाल पेड़ की छाया में बैठ जाते हैं।'),
      d => {
        ground(d);
        glyph(d, bigTree, { at: [160, 196], size: 80, standing: true });
        person(d, { at: [84, 196], look: 'adult', height: 100, pose: 'sit', start: 0.6 });
        person(d, { at: [246, 196], look: 'boy', height: 76, pose: 'sit', start: 0.8, facing: 'left' });
        label(d, [70, 222], cap('Father', 'पिता'), { at: 1 });
        label(d, [252, 222], cap('Shambhu', 'शंभु'), { at: 1.2 });
      },
      ['father', 'mango', 'forest'],
    ),
    step(
      'home-tree',
      cap('Many animals live in this mango tree: birds, squirrels, monkeys and more.', 'इस आम के पेड़ पर बहुत से जीव रहते हैं: पक्षी, गिलहरियाँ, बंदर और दूसरे भी।'),
      d => {
        ground(d);
        glyph(d, bigTree, { at: [160, 196], size: 80, standing: true });
        animal(d, 'bird', { at: [120, 70], scale: 0.6, start: 0.4 });
        glyph(d, squirrel, { at: [176, 160], size: 14, start: 0.8 });
        glyph(d, monkey, { at: [208, 96], size: 24, start: 1.2 });
        label(d, [50, 70], cap('Bird', 'पक्षी'), { at: 0.6 });
        label(d, [262, 168], cap('Squirrel', 'गिलहरी'), { at: 1 });
        label(d, [276, 96], cap('Monkey', 'बंदर'), { at: 1.4 });
      },
      ['squirrel', 'monkey', 'tree'],
    ),
    step(
      'seed',
      cap('Shambhu sees a monkey eat a mango. It throws out the seed.', 'शंभु देखता है कि एक बंदर आम खाकर उसकी गुठली फेंक रहा है।'),
      d => {
        ground(d);
        d.path([[16, 60], [200, 70]], { stroke: 5 });
        glyph(d, monkey, { at: [120, 90], size: 30 });
        glyph(d, mangoFruit, { at: [150, 92], size: 9, start: 0.4 });
        d.circle([150, 110], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: 0.9, move: { at: 1, dur: 1, translate: [60, 82] } });
        label(d, [244, 176], cap('Seed', 'गुठली'), { at: 2, role: 'accent' });
      },
      ['monkey', 'mango', 'seed'],
    ),
    step(
      'help',
      cap('His father explains that this seed can sprout into a new plant. So animals and plants help one another.', 'पिता समझाते हैं कि इस गुठली से नया पौधा निकल सकता है। ऐसे ही पशु-पक्षी और पौधे एक-दूसरे के काम आते हैं।'),
      d => {
        ground(d);
        d.circle([60, 190], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2 });
        seedling(d, 160, 24, 0.6);
        glyph(d, bigTree, { at: [260, 196], size: 46, standing: true, start: 1.2 });
        label(d, [60, 222], cap('Seed', 'गुठली'), { at: 0.2, size: 13 });
        label(d, [160, 222], cap('New plant', 'नया पौधा'), { at: 0.8, size: 13 });
        label(d, [260, 222], cap('Mango tree', 'आम का पेड़'), { at: 1.4, size: 13 });
      },
      ['seed', 'help'],
      ask(
        cap('What can grow from a mango seed?', 'आम की गुठली से क्या उग सकता है?'),
        cap('A new plant', 'नया पौधा'),
        [cap('A monkey', 'बंदर'), cap('A stone', 'पत्थर')],
        cap('A new mango plant can grow from the seed the monkey threw.', 'बंदर की फेंकी गुठली से आम का नया पौधा उग सकता है।'),
        1,
      ),
    ),
  ],
};

const gifts: Lesson = {
  id: 'c3-evs-ch6-gifts',
  section: 'mango',
  title: cap('What plants give us', 'पौधे हमें क्या देते हैं'),
  steps: [
    step(
      'fallen',
      cap('A mango drops from the tree. Shambhu runs to pick it up. We get fruits and vegetables from plants.', 'पेड़ से एक आम गिरता है। शंभु उसे उठाने दौड़ता है। हमें पौधों से फल और सब्जियाँ मिलती हैं।'),
      d => {
        ground(d);
        glyph(d, bigTree, { at: [90, 196], size: 70, standing: true });
        glyph(d, mangoFruit, { at: [150, 100], size: 10, start: 0.3, move: { at: 0.5, dur: 0.8, translate: [30, 86] } });
        person(d, { at: [250, 196], look: 'boy', height: 80, pose: 'run', facing: 'left', start: 0.6, move: { at: 1.2, dur: 1, translate: [-50, 0] } });
        label(d, [270, 60], cap('Shambhu', 'शंभु'), { at: 0.8 });
      },
      ['mango', 'fruits'],
    ),
    step(
      'more',
      cap('Plants give us more too: medicines, fibre to make cloth, and wood to build houses.', 'पौधे हमें और भी चीजें देते हैं: दवाइयाँ, कपड़ा बनाने के लिए रेशा और मकान बनाने के लिए लकड़ी।'),
      d => {
        thing(d, 'bottle', { at: [60, 110], size: 30 });
        glyph(d, shirt, { at: [160, 110], size: 34, start: 0.6 });
        glyph(d, logs, { at: [260, 114], size: 30, start: 1.2 });
        label(d, [60, 180], cap('Medicine', 'दवाएँ'), { at: 0.3 });
        label(d, [160, 180], cap('Fibre for clothes', 'वस्त्रों के लिए रेशे'), { at: 0.9, size: 13 });
        label(d, [260, 180], cap('Wood', 'लकड़ी'), { at: 1.5 });
      },
      ['medicine', 'wood'],
    ),
    step(
      'uses',
      cap('Plants give shade, shelter for animals, wood, medicine, fibre, fruit and fresh air.', 'पौधे छाया, पशु-पक्षियों को आश्रय, लकड़ी, दवाएँ, रेशे, फल और ताजी हवा देते हैं।'),
      d => {
        ground(d, 200);
        glyph(d, bigTree, { at: [160, 200], size: 52, standing: true });
        const spots: Pt[] = [[60, 76], [160, 40], [60, 126], [60, 176], [262, 76], [262, 126], [262, 176]];
        PLANT_USES.forEach((u, i) => {
          const p = spots[i] ?? [160, 226];
          label(d, p, u, { at: 0.4 + i * 0.25, size: 13, role: i === 1 ? 'accent' : 'ink' });
        });
      },
      ['tree', 'fruits', 'air'],
      ask(
        cap('What do we get from plants to make clothes?', 'कपड़े बनाने के लिए पौधों से क्या मिलता है?'),
        cap('Fibre', 'रेशे'),
        [cap('Milk', 'दूध'), cap('Stones', 'पत्थर')],
        cap('Plants give us fibre for our clothes.', 'पौधे हमें वस्त्रों के लिए रेशे देते हैं।'),
        2,
      ),
    ),
  ],
};

const need: Lesson = {
  id: 'c3-evs-ch6-need',
  section: 'need',
  title: cap('We need each other', 'हमें एक-दूसरे की जरूरत है'),
  steps: [
    step(
      'squirrel',
      cap('A squirrel hides nuts in the ground and often forgets the spot. Those nuts can grow into thousands of trees!', 'गिलहरी मेवे जमीन में छिपाती है और अक्सर जगह भूल जाती है। उन्हीं से हजारों पेड़ उग आते हैं!'),
      d => {
        d.rect([16, 196], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.15, stroke: 1.5 });
        ground(d);
        glyph(d, squirrel, { at: [90, 172], size: 28 });
        glyph(d, nut, { at: [120, 216], size: 9, start: 0.5 });
        label(d, [100, 126], cap('?', '?'), { at: 1, size: 20, role: 'accent' });
        seedling(d, 230, 26, 1.4);
        label(d, [230, 140], cap('A new tree', 'नया पेड़'), { at: 1.8, size: 13 });
      },
      ['squirrel', 'nut', 'tree'],
    ),
    step(
      'milk',
      cap('Cows, buffaloes and goats give us milk and loving company. We treat them with kindness and care.', 'गाय, भैंस और बकरियों से हमें दूध और प्यारा साथ मिलता है। हम उनसे दया और देखभाल से पेश आते हैं।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [80, 196], scale: 1 });
        glyph(d, goat, { at: [190, 196], size: 30, standing: true, start: 0.4 });
        thing(d, 'glass', { at: [270, 170], size: 22, start: 0.8 });
        label(d, [80, 222], cap('Cow', 'गाय'), { at: 0.2 });
        label(d, [190, 222], cap('Goat', 'बकरी'), { at: 0.6 });
        label(d, [270, 222], cap('Milk', 'दूध'), { at: 1, role: 'accent' });
      },
      ['cow', 'buffalo', 'goat', 'milk'],
    ),
    step(
      'seeds',
      cap('Animals help plants. They carry seeds near and far. Their waste makes the soil fertile.', 'पशु-पक्षी पौधों की मदद करते हैं। वे बीज दूर-दूर तक बिखेरते हैं। उनकी विष्ठा से मिट्टी उपजाऊ बनती है।'),
      d => {
        d.rect([16, 196], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 1.5 });
        ground(d);
        animal(d, 'bird', { at: [60, 60], scale: 0.7, move: { at: 0.3, dur: 1.4, translate: [180, 0] } });
        d.circle([110, 80], 4, { role: 'accent', fill: 'accent', stroke: 2, at: 0.8, move: { at: 0.9, dur: 0.8, translate: [10, 110] } });
        seedling(d, 70, 20, 1.6);
        seedling(d, 180, 28, 1.8);
        seedling(d, 270, 22, 2);
        label(d, [160, 226], cap('Fertile soil', 'उपजाऊ मिट्टी'), { at: 2.2, size: 13, role: 'accent' });
      },
      ['seeds', 'soil', 'help'],
    ),
    step(
      'depend',
      cap('We also need plants and animals for food, shelter, clothes and company.', 'हम भी भोजन, आवास, वस्त्र और साथ के लिए पौधों और पशु-पक्षियों पर निर्भर हैं।'),
      d => {
        ([
          [cap('Food', 'भोजन'), (q: Draw) => glyph(q, mangoFruit, { at: [50, 100], size: 22 })],
          [cap('Shelter', 'आवास'), (q: Draw) => thing(q, 'house', { at: [125, 130], size: 32 })],
          [cap('Clothes', 'वस्त्र'), (q: Draw) => glyph(q, shirt, { at: [200, 100], size: 26 })],
          [cap('Company', 'साथ'), (q: Draw) => animal(q, 'dog', { at: [275, 130], scale: 0.55 })],
        ] as [Bi, (q: Draw) => void][]).forEach(([t, draw], i) => {
          d.at(i * 0.5);
          draw(d);
          label(d, [50 + i * 75, 170], t, { at: i * 0.5 + 0.2, size: 13 });
        });
      },
      ['food', 'friend'],
      ask(
        cap('How do animals help plants?', 'पशु-पक्षी पौधों की मदद कैसे करते हैं?'),
        cap('They spread seeds', 'वे बीज बिखेरते हैं'),
        [cap('They break branches', 'वे शाखाएँ तोड़ते हैं'), cap('They hide the sun', 'वे धूप रोकते हैं')],
        cap('Animals spread seeds and their waste makes the soil fertile.', 'पशु-पक्षी बीज बिखेरते हैं और उनकी विष्ठा मिट्टी को उपजाऊ बनाती है।'),
        2,
      ),
    ),
  ],
};

const knowAnimal: Lesson = {
  id: 'c3-evs-ch6-know',
  section: 'friends',
  title: cap('Get to know an animal', 'किसी पशु-पक्षी को जानो'),
  steps: [
    step(
      'choose',
      cap('Choose an animal you see often. It can be a goat, a cow, a dog, a cat or a bird.', 'कोई ऐसा पशु या पक्षी चुनो जिसे तुम अक्सर देखते हो। जैसे बकरी, गाय, कुत्ता, बिल्ली या कोई पक्षी।'),
      d => {
        ground(d);
        glyph(d, goat, { at: [44, 196], size: 24, standing: true });
        animal(d, 'cow', { at: [108, 196], scale: 0.6, start: 0.3 });
        animal(d, 'dog', { at: [170, 196], scale: 0.6, start: 0.6 });
        animal(d, 'cat', { at: [226, 196], scale: 0.6, start: 0.9 });
        animal(d, 'bird', { at: [282, 180], scale: 0.6, start: 1.2 });
        (['Goat', 'Cow', 'Dog', 'Cat', 'Bird'] as const).forEach((en, i) => {
          const hi = ['बकरी', 'गाय', 'कुत्ता', 'बिल्ली', 'पक्षी'][i] ?? '';
          label(d, [44 + i * 59.5, 222], cap(en, hi), { at: i * 0.3 + 0.1, size: 13 });
        });
      },
      ['goat', 'cow', 'dog', 'cat'],
    ),
    step(
      'watch',
      cap('Observe it carefully. Leave out water in a bowl and a few grains. Do you see it eat, sleep or play with friends?', 'उसे गौर से देखो। एक कटोरे में पानी और थोड़े दाने रख दो। क्या वह खाता, सोता या दोस्तों के संग खेलता दिखता है?'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'girl', height: 74, pose: 'squat' });
        bowl(d, 200, 0.4);
        ([[236, 194], [244, 192], [250, 195], [240, 196]] as Pt[]).forEach(c => d.circle(c, 2, { role: 'accent', fill: 'accent', stroke: 1, at: 0.6 }));
        animal(d, 'bird', { at: [180, 176], scale: 0.6, start: 0.9, facing: 'right' });
        label(d, [200, 222], cap('Water', 'पानी'), { at: 0.6, size: 13 });
        label(d, [260, 222], cap('Grains', 'दाने'), { at: 0.8, size: 13 });
      },
      ['water', 'food'],
      ask(
        cap('What can you keep for the animal?', 'तुम पशु-पक्षी के लिए क्या रख सकते हो?'),
        cap('Water and grains', 'पानी और दाने'),
        [cap('Stones', 'पत्थर'), cap('Paper', 'कागज')],
        cap('Leave out water in a bowl and a few grains.', 'कटोरे में पानी और थोड़े दाने रख दो।'),
        0,
      ),
    ),
  ],
};

const ants: Lesson = {
  id: 'c3-evs-ch6-ants',
  section: 'friends',
  title: cap('Busy, clever ants', 'व्यस्त, चतुर चींटियाँ'),
  steps: [
    step(
      'foods',
      cap('Bring three kinds of food: sweet, fried and cooked. Keep them in a line, one foot apart.', 'तीन तरह का खाना लाओ: मीठा, तला हुआ और पका हुआ। उन्हें एक-एक फुट की दूरी पर एक सीधी रेखा में रखो।'),
      d => {
        ground(d, 170);
        glyph(d, sugarHeap, { at: [60, 154], size: 18 });
        glyph(d, papad, { at: [160, 152], size: 18, start: 0.4 });
        glyph(d, chapati, { at: [260, 152], size: 18, start: 0.8 });
        ANT_FOODS.forEach((f, i) => label(d, [60 + i * 100, 120], f.kind, { at: 0.2 + i * 0.4, role: 'accent' }));
        label(d, [60, 196], cap('Sugar', 'चीनी'), { at: 0.2, size: 13 });
        label(d, [160, 196], cap('Papad', 'पापड़'), { at: 0.6, size: 13 });
        label(d, [260, 196], cap('Chapati', 'चपाती'), { at: 1, size: 13 });
        [[60, 160], [160, 260]].forEach(([a = 0, b = 0], i) => {
          d.line([a + 22, 216], [b - 22, 216], { stroke: 2, at: 1.4 + i * 0.2 });
          label(d, [(a + b) / 2, 232], cap('1 foot', '1 फुट'), { at: 1.5 + i * 0.2, size: 12 });
        });
      },
      ['sugar', 'bread'],
    ),
    step(
      'guess',
      cap('Make a guess. Will ants come? Which food will they go to first? How many will come?', 'अनुमान लगाओ। क्या चींटियाँ आएँगी? वे पहले किस खाने पर जाएँगी? कितनी चींटियाँ आएँगी?'),
      d => {
        ground(d, 170);
        glyph(d, sugarHeap, { at: [60, 154], size: 18 });
        glyph(d, papad, { at: [160, 152], size: 18 });
        glyph(d, chapati, { at: [260, 152], size: 18 });
        [0, 1, 2].forEach(i => label(d, [60 + i * 100, 100], cap('?', '?'), { at: 0.4 + i * 0.3, size: 24, role: 'accent' }));
        [40, 70, 100, 130].forEach((x, i) => animal(d, 'ant', { at: [x, 214], scale: 0.4, start: 1.2 + i * 0.15 }));
      },
      ['ant', 'guess'],
      ask(
        cap('Which of these is a fried food?', 'इनमें से तला हुआ खाना कौन-सा है?'),
        cap('Papad', 'पापड़'),
        [cap('Sugar', 'चीनी'), cap('Chapati', 'चपाती')],
        cap('Papad and murukku are fried foods.', 'पापड़ और मुरक्कू तले हुए खाने हैं।'),
        1,
      ),
    ),
  ],
};

const plantFriend: Lesson = {
  id: 'c3-evs-ch6-plant-friend',
  section: 'friends',
  title: cap('Visit your plant friend', 'अपने मित्र पेड़ के पास जाओ'),
  steps: [
    step(
      'feelings',
      cap('Feeling sad, upset or angry? Go to your plant friend. Tell it how you feel. Share happy times too!', 'उदास, परेशान या गुस्से में हो? अपने मित्र पेड़ के पास जाओ। उसे अपनी भावनाएँ बताओ। खुशियाँ भी बाँटो!'),
      d => {
        ground(d);
        glyph(d, bigTree, { at: [220, 196], size: 72, standing: true });
        named(d, 100, cap('Me', 'मैं'), { look: 'girl', height: 86, facing: 'right' });
        face(d, [60, 60], 16, -1, { at: 0.5 });
        d.line([82, 60], [116, 60], { stroke: 2, at: 1 });
        d.poly([[116, 54], [126, 60], [116, 66]], { stroke: 2, fill: 'ink', at: 1 });
        face(d, [146, 60], 16, 1, { at: 1.3, role: 'primary' });
      },
      ['sad', 'happy', 'tree'],
    ),
    step(
      'care',
      cap('Plants and animals both depend on our care. Helping each other is good for all of us.', 'पौधों और जीवों, दोनों को हमारी देखभाल चाहिए। एक-दूसरे की मदद से सबका भला होता है।'),
      d => {
        ground(d);
        named(d, 80, cap('Care', 'देखभाल'), { look: 'boy', height: 90, pose: 'hold' });
        glyph(d, wateringCan, { at: [110, 140], size: 15, start: 0.4 });
        glyph(d, pottedPlant, { at: [146, 196], size: 24, standing: true });
        bowl(d, 220, 0.8);
        animal(d, 'dog', { at: [270, 196], scale: 0.6, start: 1, facing: 'left' });
      },
      ['help', 'water'],
      ask(
        cap('Who needs our care?', 'किसे हमारी देखभाल चाहिए?'),
        cap('Plants and animals', 'पेड़-पौधे और पशु-पक्षी'),
        [cap('Only plants', 'केवल पेड़-पौधे'), cap('No one', 'किसी को नहीं')],
        cap('Plants need our care and support, and so do animals.', 'पेड़-पौधों को हमारी देखभाल चाहिए और पशु-पक्षियों को भी।'),
        0,
      ),
    ),
  ],
};

const guessWho: Lesson = {
  id: 'c3-evs-ch6-guess',
  section: 'act',
  title: cap('Guess Who I Am', 'अनुमान लगाओ, मैं कौन हूँ'),
  steps: [
    step(
      'card',
      cap('Sit in pairs. Show your partner a secret card: an animal, bird, insect or tree. Your partner acts it out.', 'जोड़े में बैठो। साथी को चुपके से एक कार्ड दिखाओ: कोई पशु, पक्षी, कीट या पेड़। साथी उसका अभिनय करेगा।'),
      d => {
        ground(d);
        named(d, 90, cap('Ali', 'अली'), { look: 'boy', height: 88, pose: 'hold' });
        card(d, [140, 110], q => animal(q, 'frog', { at: [140, 116], scale: 0.6 }), 0.4);
        named(d, 240, cap('Gopa', 'गोपा'), { look: 'boy', height: 88, facing: 'left', at: 0.8 });
      },
      ['frog', 'friend', 'guess'],
    ),
    step(
      'frog',
      cap('Ali shows Gopa the frog card. What might Gopa do? He can squat and hop like a frog. The class guesses!', 'अली गोपा को मेंढक वाला कार्ड दिखाता है। गोपा क्या करेगा? वह बैठकर मेंढक की तरह कूद सकता है। कक्षा अनुमान लगाती है!'),
      d => {
        ground(d);
        front(d, { at: [120, 186], pose: 'squat', look: 'boy', height: 90, move: { at: 0.8, dur: 0.6, translate: [40, -30] } });
        animal(d, 'frog', { at: [260, 120], scale: 0.7, start: 0.4 });
        label(d, [260, 160], cap('Frog', 'मेंढक'), { at: 0.6, size: 13 });
        label(d, [120, 226], cap('Gopa', 'गोपा'), { at: 0.2 });
      },
      ['frog', 'jump'],
    ),
    step(
      'tree',
      cap('Surya shows Sukhiya the peepal tree card. She can stand tall and still, with her arms up like branches.', 'सूर्या सुखिया को पीपल के पेड़ वाला कार्ड दिखाती है। वह शाखाओं की तरह हाथ ऊपर करके सीधी खड़ी हो सकती है।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'armsUp', look: 'girl', height: 100 });
        glyph(d, bigTree, { at: [240, 196], size: 60, standing: true, start: 0.5 });
        label(d, [110, 226], cap('Sukhiya', 'सुखिया'), { at: 0.2 });
        label(d, [240, 226], cap('Peepal tree', 'पीपल का पेड़'), { at: 0.8, size: 13 });
      },
      ['tree', 'friend'],
      ask(
        cap('How can you act like a frog?', 'मेंढक का अभिनय कैसे कर सकते हो?'),
        cap('Squat and hop', 'बैठकर कूदो'),
        [cap('Flap your arms', 'हाथ फड़फड़ाओ'), cap('Stand still', 'चुपचाप खड़े रहो')],
        cap('A frog sits low and hops, so you can squat and hop.', 'मेंढक नीचे बैठकर कूदता है, तो तुम भी बैठकर कूद सकते हो।'),
        1,
      ),
    ),
  ],
};

const legs: Lesson = {
  id: 'c3-evs-ch6-legs',
  section: 'legs',
  title: cap('How many legs?', 'कितने पैर?'),
  steps: [
    step(
      'two-four',
      cap('Count the legs. A hen has two legs. A cow has four legs.', 'पैर गिनो। मुर्गी के दो पैर होते हैं। गाय के चार पैर होते हैं।'),
      d => {
        ground(d);
        animal(d, 'hen', { at: [90, 196], scale: 1 });
        animal(d, 'cow', { at: [230, 196], scale: 1, start: 0.6 });
        label(d, [90, 222], cap('Hen: 2 legs', 'मुर्गी: 2 पैर'), { at: 0.3 });
        label(d, [230, 222], cap('Cow: 4 legs', 'गाय: 4 पैर'), { at: 0.9 });
      },
      ['cow', 'four'],
    ),
    step(
      'six-eight',
      cap('An ant has six legs. A spider has eight legs.', 'चींटी के छह पैर होते हैं। मकड़ी के आठ पैर होते हैं।'),
      d => {
        glyph(d, antTop, { at: [90, 120], size: 44 });
        glyph(d, spider, { at: [230, 120], size: 44, start: 0.6 });
        label(d, [90, 200], cap('Ant: 6 legs', 'चींटी: 6 पैर'), { at: 0.3 });
        label(d, [230, 200], cap('Spider: 8 legs', 'मकड़ी: 8 पैर'), { at: 0.9 });
      },
      ['ant', 'spider', 'six'],
      ask(
        cap('How many legs does a spider have?', 'मकड़ी के कितने पैर होते हैं?'),
        cap('8', '8'),
        [cap('6', '6'), cap('4', '4')],
        cap('Count them in the picture: a spider has eight legs.', 'चित्र में गिनो: मकड़ी के आठ पैर होते हैं।'),
        1,
      ),
    ),
  ],
};

const wagtails: Lesson = {
  id: 'c3-evs-ch6-wagtails',
  section: 'wagtails',
  title: cap('The Grey Wagtails of Valparai', 'वल्पराई की ग्रे वाग्टेल'),
  steps: [
    step(
      'valparai',
      cap('Valparai is a small town in Tamil Nadu. Children and teachers there look for birds and record them all year.', 'वल्पराई तमिलनाडु का एक छोटा नगर है। वहाँ बच्चे और शिक्षक पूरे वर्ष पक्षियों को खोजते हैं और लिखते हैं।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [80, 196], size: 50 });
        person(d, { at: [200, 196], look: 'girl', height: 84, pose: 'hold', holding: 'book', start: 0.5 });
        glyph(d, wagtail, { at: [270, 120], size: 20, start: 1 });
        label(d, [160, 40], cap('Valparai, Tamil Nadu', 'वल्पराई, तमिलनाडु'), { at: 0.2, role: 'accent' });
      },
      ['school', 'sparrow'],
    ),
    step(
      'journey',
      cap('In the cold winter months, Grey Wagtails fly from the mountains to warmer places. They stay for a few months.', 'सर्दियों में ग्रे वाग्टेल पहाड़ों से गर्म जगहों पर आती हैं। वे कुछ महीने यहीं रुकती हैं।'),
      d => {
        ground(d);
        peaks(d, 196, [[60, 120, 50], [120, 90, 40]], { at: 0 });
        thing(d, 'house', { at: [260, 196], size: 34 });
        glyph(d, wagtail, { at: [80, 60], size: 18, start: 0.5, move: { at: 0.8, dur: 1.6, translate: [170, 50] } });
        label(d, [80, 222], cap('Mountains', 'पहाड़'), { at: 0.3, size: 13 });
        label(d, [260, 222], cap('Valparai', 'वल्पराई'), { at: 0.6, size: 13 });
      },
      ['winter', 'mountain'],
    ),
    step(
      'welcome',
      cap('When the first wagtail comes, the children put up welcome posters. They share sweets with everyone!', 'पहली वाग्टेल आने पर बच्चे स्वागत के पोस्टर लगाते हैं। वे सबको मिठाई बाँटते हैं!'),
      d => {
        ground(d);
        frame(d, [30, 40], [170, 130]);
        label(d, [100, 82], cap('Welcome!', 'स्वागत है!'), { at: 0.3, size: 18, role: 'accent' });
        glyph(d, wagtail, { at: [100, 110], size: 12, start: 0.4 });
        named(d, 230, cap('Sweets', 'मिठाई'), { look: 'girl', height: 86, pose: 'hold', at: 0.6 });
        ([[256, 142], [266, 138], [262, 146]] as Pt[]).forEach(c => d.circle(c, 4, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 1.5, at: 1 }));
      },
      ['sweets', 'happy'],
      ask(
        cap('Where do the Grey Wagtails come from?', 'ग्रे वाग्टेल कहाँ से आती हैं?'),
        cap('The mountains', 'पहाड़ों से'),
        [cap('The sea', 'समुद्र से'), cap('The desert', 'रेगिस्तान से')],
        cap('In winter they come from the mountains to warmer parts of India.', 'सर्दियों में वे पहाड़ों से भारत के गर्म भागों में आती हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 6,
  topicId: 'class3.world.6',
  title: chapterTitle(3, 'evs', 6),
  sections: SECTIONS,
  lessons: [home, mangoTree, gifts, need, knowAnimal, ants, plantFriend, guessWho, legs, wagtails],
};
