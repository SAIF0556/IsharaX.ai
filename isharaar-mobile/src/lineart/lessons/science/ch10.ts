/**
 * Class 6 Science, chapter 10: Living Creatures: Exploring their Characteristics (सजीव — विशेषताओं का अन्वेषण). Book: Class_6_Books/Science/fhcu110.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch10-`. Test: __tests__/lineart/science/chapter10.test.ts.
 *
 * The book's facts that pictures and captions use are kept in the constants below (`POTS`, `FEATURES`,
 * `MOSQUITO`, `FROG`...) and the chapter test checks them against the book.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, cap, card, ck, flowerPot, label, leafyPlant, lifeCycle, mark, rays, sprout, waves, car, hotCup } from '@/lineart/gen/science/ch10-12-draw';
import { baby, cocoon, frog, frogEmbryo, frogSpawn, larva, mosquito, mosquitoEggs, pupa, seedInside, shell, tadpole, thorn } from '@/lineart/gen/science/ch10-life';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The book's facts.

/** Activity 10.1: things around us and whether each is living. */
export const AROUND = [
  { name: cap('pencil', 'पेंसिल'), living: false },
  { name: cap('book', 'पुस्तक'), living: false },
  { name: cap('pigeon', 'कबूतर'), living: true },
  { name: cap('car', 'कार'), living: false },
  { name: cap('plant', 'पौधा'), living: true },
] as const;

/** The features every living thing shows (section 10.1, in the book's order). */
export const FEATURES: Bi[] = [
  cap('move', 'गति'),
  cap('need food', 'भोजन'),
  cap('grow', 'वृद्धि'),
  cap('respire', 'श्वसन'),
  cap('excrete', 'उत्सर्जन'),
  cap('respond', 'अनुक्रिया'),
  cap('reproduce', 'जनन'),
  cap('die', 'मृत्यु'),
];

/** Activity 10.2: four pots, four bean seeds in each, kept 15 days. */
export const SOWING = { pots: 4, seedsPerPot: 4, days: 15, sproutDays: [7, 10] as const };
export type Water = 'none' | 'flooded' | 'moist';
export const POTS: Array<{ key: Bi; sun: boolean; water: Water }> = [
  { key: cap('A', 'क'), sun: true, water: 'none' },
  { key: cap('B', 'ख'), sun: true, water: 'flooded' },
  { key: cap('C', 'ग'), sun: false, water: 'moist' },
  { key: cap('D', 'घ'), sun: true, water: 'moist' },
];
/** Air reaches the seeds unless water stands over the soil. */
export const hasAir = (w: Water): boolean => w !== 'flooded';
/** Bean seeds sprout with water and air; light is not needed (the book's finding). */
export const sprouts = (p: { water: Water }): boolean => p.water !== 'none' && hasAir(p.water);

/** Activity 10.3: the direction the shoot and the root grow. */
export const BEAKERS = [
  { key: cap('A', 'क'), light: 'all', plant: 'upright', shoot: 'up', root: 'down' },
  { key: cap('B', 'ख'), light: 'all', plant: 'upside down', shoot: 'up', root: 'down' },
  { key: cap('C', 'ग'), light: 'one side', plant: 'upright', shoot: 'toward the light', root: 'down' },
] as const;

export const BOSE = { born: 1858, died: 1937 };

/** 10.4: the stages of a bean plant's life cycle (figure 10.4). */
export const PLANT_STAGES: Bi[] = [cap('Seed', 'बीज'), cap('Sprouting', 'अंकुरण'), cap('Leaves', 'पत्तियाँ'), cap('Flowers', 'फूल'), cap('Fruits', 'फल')];

/** 10.5.1: the mosquito's four stages and how long an adult lives. */
export const MOSQUITO = {
  stages: [cap('Egg', 'अंडा'), cap('Larva', 'लार्वा'), cap('Pupa', 'प्यूपा'), cap('Adult', 'वयस्क')],
  adultDays: [10, 15] as const,
};

/** 10.5.2: the frog's life cycle with the book's times (figure 10.8). */
export const FROG = [
  { name: cap('Frogspawn', 'जलांडक'), stage: 'I', when: cap('day 1', 'दिन 1'), week: 0 },
  { name: cap('Embryo', 'भ्रूण'), stage: 'I', when: cap('day 3–4', 'दिन 3–4'), week: 0.5 },
  { name: cap('Tadpole', 'टैडपोल'), stage: 'II', when: cap('day 7–10', 'दिन 7–10'), week: 1.2 },
  { name: cap('With legs', 'पैरों वाला'), stage: 'II', when: cap('week 8–10', 'सप्ताह 8–10'), week: 9 },
  { name: cap('Froglet', 'मंडूकक'), stage: 'III', when: cap('week 12', 'सप्ताह 12'), week: 12 },
  { name: cap('Frog', 'मेंढक'), stage: 'IV', when: cap('week 14', 'सप्ताह 14'), week: 14 },
];

// ---------------------------------------------------------------------------------------------------
// Sections.

export const SECTIONS_10: Section[] = [
  { id: 'intro', title: cap('A shell on the path', 'रास्ते में एक खोल'), ref: '10' },
  { id: 'living', title: cap('Living and non-living', 'सजीव और निर्जीव'), ref: '10.1' },
  { id: 'germination', title: cap('What a seed needs to sprout', 'बीज के अंकुरण के लिए परिस्थितियाँ'), ref: '10.2' },
  { id: 'plant-growth', title: cap('Growth and movement in plants', 'पौधों में वृद्धि एवं गति'), ref: '10.3' },
  { id: 'plant-cycle', title: cap('Life cycle of a plant', 'पौधे का जीवन-चक्र'), ref: '10.4' },
  { id: 'mosquito', title: cap('Life cycle of a mosquito', 'मच्छर का जीवन-चक्र'), ref: '10.5.1' },
  { id: 'frog', title: cap('Life cycle of a frog', 'मेंढक का जीवन-चक्र'), ref: '10.5.2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures used more than once.

const yesNo = (yes: boolean): Bi => (yes ? cap('Yes', 'हाँ') : cap('No', 'नहीं'));

/** A small beaker of water with a glass plate and a seedling on it. */
function beaker(d: Draw, cx: number, at: number): void {
  d.poly([[cx - 34, 70], [cx - 34, 196], [cx + 34, 196], [cx + 34, 70]], { role: 'ink', stroke: 2.5, at });
  d.line([cx - 34, 70], [cx + 34, 70], { role: 'grid', stroke: 1.5, at });
  waves(d, cx - 32, cx + 32, 182, { at: at + 0.2 });
  d.rect([cx - 18, 62], [cx + 18, 192], { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.25, at: at + 0.3 });
}

/** A root (downward, wiggly) from (x, y) of length len; dir +1 down, -1 up. */
function root(d: Draw, x: number, y: number, len: number, dir: 1 | -1, at: number, dur = 0.8): void {
  d.path(
    [[x, y], [x + 2, y + (dir * len) / 3], [x - 2, y + (dir * 2 * len) / 3], [x, y + dir * len]],
    { role: 'ink', stroke: 2.5, at, dur },
  );
}

const CELLS = [57, 124, 191, 258];

/** The four pots of activity 10.2 with their labels; returns the soil line. */
function fourPots(d: Draw, at: number): number {
  let soil = 0;
  POTS.forEach((p, i) => {
    const x = CELLS[i] ?? 0;
    soil = flowerPot(d, x, 178, 46, 36, { at: at + i * 0.15 });
    label(d, [x, 200], p.key, { size: 16, at: at + i * 0.15 });
  });
  return soil;
}

// ---------------------------------------------------------------------------------------------------
// Intro: the snail shell.

const snailShell: Lesson = {
  id: 'science-ch10-snail-shell',
  section: 'intro',
  title: cap('Is the shell living?', 'क्या खोल सजीव है?'),
  steps: [
    step(
      'walk',
      cap(
        'Avadhi and Ayush go for a morning walk with their parents. Avadhi sees some snail shells. She starts to pick one up.',
        'अवधि और आयुष माता-पिता के साथ सुबह सैर पर जाते हैं। अवधि को घोंघे के कुछ खोल दिखते हैं। वह उन्हें उठाने लगती है।',
      ),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'walk', look: 'woman', height: 118 });
        person(d, { at: [130, 196], pose: 'bend', look: 'girl', height: 95, start: 0.4 });
        d.at(1.2);
        glyph(d, shell, { at: [222, 182], size: 15 });
        label(d, [222, 152], cap('shell', 'खोल'));
      },
      ['snail', 'walk'],
    ),
    step(
      'alive',
      cap(
        'Mother says: do not pick it up. A living snail may be inside. The shell is a part of its body.',
        'माताजी कहती हैं, इसे मत उठाओ। इसमें एक जीवित घोंघा हो सकता है। खोल उसके शरीर का एक अंग है।',
      ),
      d => {
        ground(d);
        animal(d, 'snail', { at: [160, 196], scale: 3.2 });
        d.at(1);
        label(d, [160, 70], cap('a living snail', 'जीवित घोंघा'), { size: 16 });
        arrow(d, [205, 98], [184, 132], { at: 1.4 });
        label(d, [236, 92], cap('shell', 'खोल'), { at: 1.4 });
      },
      ['snail', 'living'],
      ck(
        cap('What is the shell for the snail?', 'घोंघे के लिए खोल क्या है?'),
        [cap('A part of its body', 'उसके शरीर का अंग'), cap('A stone', 'एक पत्थर'), cap('A toy', 'एक खिलौना')],
        'A part of its body',
        cap('The shell is part of the living snail.', 'खोल जीवित घोंघे के शरीर का एक अंग है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.1 Living and non-living.

const livingOrNot: Lesson = {
  id: 'science-ch10-living-or-not',
  section: 'living',
  title: cap('Living or non-living?', 'सजीव या निर्जीव?'),
  steps: [
    step(
      'around',
      cap(
        'Look around: a pencil, a book, a pigeon, a car, a plant. Some are living. Some are non-living.',
        'चारों ओर देखो— पेंसिल, पुस्तक, कबूतर, कार, पौधा। इनमें कुछ सजीव हैं और कुछ निर्जीव।',
      ),
      d => {
        const xs = [48, 104, 160, 216, 272];
        const draws: Array<(x: number, t: number) => void> = [
          (x, t) => thing(d, 'pencil', { at: [x, 110], size: 22, start: t }),
          (x, t) => thing(d, 'book', { at: [x, 110], size: 20, start: t }),
          (x, t) => animal(d, 'bird', { at: [x, 124], scale: 1.4, start: t }),
          (x, t) => glyph(d, car, { at: [x, 112], size: 22, start: t }),
          (x, t) => thing(d, 'plant', { at: [x, 108], size: 22, start: t }),
        ];
        AROUND.forEach((a, i) => {
          const x = xs[i] ?? 0;
          draws[i]?.(x, i * 0.5);
          label(d, [x, 158], a.name, { at: i * 0.5 + 0.3 });
        });
      },
      ['living', 'non-living', 'निर्जीव'],
    ),
    step(
      'sort',
      cap(
        'Sort them. The pigeon and the plant are living. The pencil, the book and the car are non-living.',
        'इन्हें बाँटो। कबूतर और पौधा सजीव हैं। पेंसिल, पुस्तक और कार निर्जीव हैं।',
      ),
      d => {
        card(d, 28, 30, 124, 170);
        card(d, 168, 30, 124, 170);
        label(d, [90, 52], cap('Living', 'सजीव'), { size: 16 });
        label(d, [230, 52], cap('Non-living', 'निर्जीव'), { size: 16 });
        const living = AROUND.filter(a => a.living);
        const non = AROUND.filter(a => !a.living);
        d.at(0.6);
        animal(d, 'bird', { at: [90, 108], scale: 1.3 });
        label(d, [90, 124], living[0]?.name ?? cap('', ''), { at: 0.9 });
        thing(d, 'plant', { at: [90, 158], size: 18, start: 1.2 });
        label(d, [90, 190], living[1]?.name ?? cap('', ''), { at: 1.4 });
        thing(d, 'pencil', { at: [230, 82], size: 18, start: 1.8 });
        label(d, [230, 102], non[0]?.name ?? cap('', ''), { at: 2 });
        thing(d, 'book', { at: [230, 128], size: 14, start: 2.3 });
        label(d, [230, 152], non[1]?.name ?? cap('', ''), { at: 2.5 });
        glyph(d, car, { at: [230, 170], size: 16, start: 2.8 });
        label(d, [230, 194], non[2]?.name ?? cap('', ''), { at: 3, size: 13 });
      },
      ['living', 'non-living', 'निर्जीव'],
      ck(
        cap('Which one is living?', 'इनमें से कौन सजीव है?'),
        [cap('Car', 'कार'), cap('Pigeon', 'कबूतर'), cap('Pencil', 'पेंसिल')],
        'Pigeon',
        cap('A pigeon eats, breathes and grows. A car and a pencil do not.', 'कबूतर खाता है, श्वास लेता है और बढ़ता है। कार और पेंसिल नहीं।'),
      ),
    ),
  ],
};

const movement: Lesson = {
  id: 'science-ch10-movement',
  section: 'living',
  title: cap('Movement', 'गति'),
  steps: [
    step(
      'car',
      cap(
        'A car moves on the road. Is it living? No. A car cannot eat, grow or breathe. You can do all of these.',
        'कार सड़क पर चलती है। क्या कार सजीव है? नहीं। कार न खाती है, न बढ़ती है, न श्वास लेती है। तुम ये सब कर सकते हो।',
      ),
      d => {
        ground(d);
        glyph(d, car, { at: [70, 178], size: 34, move: { at: 0.6, dur: 2, translate: [120, 0] } });
        arrow(d, [60, 120], [200, 120], { at: 0.6, dur: 2, dash: true, role: 'grid' });
        d.at(2.8);
        label(d, [190, 92], cap('moves, but non-living', 'चलती है, पर निर्जीव'), { size: 15 });
        mark(d, [276, 150], false, { at: 3 });
      },
      ['movement', 'vehicle', 'non-living'],
    ),
    step(
      'flower',
      cap(
        'Plants do not go from place to place. But plants also move. A flower opening is one movement of a plant.',
        'पौधे एक स्थान से दूसरे स्थान पर नहीं जाते। फिर भी पौधे गति करते हैं। फूलों का खिलना पौधों में गति का एक उदाहरण है।',
      ),
      d => {
        ground(d);
        d.path([[160, 196], [160, 110]], { role: 'primary', stroke: 3 });
        d.poly([[160, 110], [148, 92], [160, 72], [172, 92]], { role: 'ink', stroke: 2.5, at: 0.4, hideAt: 2 });
        label(d, [215, 92], cap('bud', 'कली'), { at: 0.6, hideAt: 2 });
        thing(d, 'flower', { at: [160, 112], size: 46, start: 2 });
        label(d, [235, 72], cap('open flower', 'खिला फूल'), { at: 2.4 });
      },
      ['flower', 'movement'],
    ),
    step(
      'drosera',
      cap(
        'Drosera eats insects. Its leaf has sticky hairs. When an insect touches the leaf, the hairs bend in and hold it.',
        'ड्रोसेरा कीटभक्षी पौधा है। इसकी पत्ती पर चिपचिपे बाल होते हैं। कीट पत्ती को छूता है तो बाल अंदर मुड़कर उसे जकड़ लेते हैं।',
      ),
      d => {
        const c: Pt = [150, 122];
        d.circle(c, 32, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.2 });
        d.line([150, 154], [150, 206], { role: 'primary', stroke: 3 });
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI * 2) / 12;
          const len = 22 + (i % 3) * 6;
          const b: Pt = [c[0] + 32 * Math.cos(a), c[1] + 32 * Math.sin(a)];
          const e: Pt = [c[0] + (32 + len) * Math.cos(a), c[1] + (32 + len) * Math.sin(a)];
          const move = { at: 2.6, dur: 1.2, rotate: { c: b, deg: 140 * (i % 2 ? 1 : 1) } };
          d.line(b, e, { role: 'ink', stroke: 2, at: 0.3 + i * 0.05, move });
          d.circle(e, 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.6 + i * 0.05, move });
        }
        animal(d, 'ant', { at: [270, 130], scale: 1.4, start: 1, move: { at: 1.4, dur: 1.1, translate: [-118, -6] } });
        label(d, [250, 60], cap('sticky hairs', 'चिपचिपे बाल'), { at: 0.9 });
      },
      ['insect', 'movement'],
      ck(
        cap('How does Drosera move?', 'ड्रोसेरा में गति कैसे दिखती है?'),
        [cap('It walks away', 'वह चलकर दूर जाता है'), cap('Its hairs bend in', 'उसके बाल अंदर मुड़ते हैं'), cap('It flies', 'वह उड़ता है')],
        'Its hairs bend in',
        cap('Plants do not walk. The hairs of Drosera bend in to hold the insect.', 'पौधे चलते नहीं। ड्रोसेरा के बाल कीट को जकड़ने के लिए अंदर मुड़ते हैं।'),
      ),
    ),
    step(
      'climber',
      cap(
        'A climber wraps itself around a stick near it. So plants show movement, even though they stay in one place.',
        'आरोही लता अपने पास रखी किसी वस्तु के चारों ओर लिपट जाती है। पौधे एक स्थान पर रहकर भी गति दिखाते हैं।',
      ),
      d => {
        ground(d);
        d.rect([154, 50], [166, 196], { role: 'ink', stroke: 2.5 });
        const pts: Pt[] = [];
        for (let i = 0; i <= 60; i++) {
          const y = 196 - i * 2.3;
          pts.push([160 + 15 * Math.sin(i * 0.42), y]);
        }
        d.path(pts, { role: 'primary', stroke: 3, at: 0.6, dur: 3 });
        [40, 80, 120].forEach((k, i) => {
          const p = pts[Math.min(pts.length - 1, Math.round(k / 2.3))] ?? [160, 100];
          d.poly([p, [p[0] + 14, p[1] - 8], [p[0] + 20, p[1]]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, at: 1.2 + i * 0.8 });
        });
        label(d, [235, 90], cap('climber', 'आरोही लता'), { at: 1 });
        label(d, [90, 110], cap('stick', 'डंडी'), { at: 0.3 });
      },
      ['movement'],
    ),
  ],
};

const growthFood: Lesson = {
  id: 'science-ch10-growth-food',
  section: 'living',
  title: cap('Growth and food', 'वृद्धि और भोजन'),
  steps: [
    step(
      'grow',
      cap(
        'Can you wear the dress you wore 4 years ago? No. Your body has grown. Living things grow.',
        'क्या तुम चार वर्ष पहले वाली पोशाक पहन सकते हो? नहीं, क्योंकि तुम्हारे शरीर में वृद्धि हुई है। सजीव वृद्धि करते हैं।',
      ),
      d => {
        ground(d);
        glyph(d, baby, { at: [58, 184], size: 26 });
        arrow(d, [92, 150], [120, 150], { at: 0.8 });
        person(d, { at: [150, 196], pose: 'stand', height: 72, start: 1 });
        arrow(d, [180, 150], [208, 150], { at: 1.8 });
        person(d, { at: [245, 196], pose: 'stand', height: 118, start: 2 });
        label(d, [58, 120], cap('baby', 'शिशु'), { at: 0.3 });
        label(d, [245, 60], cap('now', 'अब'), { at: 2.4 });
      },
      ['grow', 'baby'],
    ),
    step(
      'car',
      cap('A car does not grow by itself. After 4 years it is the same size.', 'कार के आकार में अपने आप वृद्धि नहीं होती। 4 वर्ष बाद भी वह उतनी ही बड़ी रहती है।'),
      d => {
        ground(d);
        glyph(d, car, { at: [90, 176], size: 40 });
        label(d, [90, 118], cap('today', 'आज'));
        d.at(1.2);
        glyph(d, car, { at: [230, 176], size: 40 });
        label(d, [230, 118], cap('4 years later', '4 वर्ष बाद'));
        d.text([160, 178], '=', { size: 26, at: 2 });
      },
      ['grow', 'non-living'],
    ),
    step(
      'food',
      cap(
        'Living things need food (nutrition) to grow and develop. A child eats food. A cow eats grass.',
        'सजीवों को वृद्धि और विकास के लिए भोजन (पोषण) की आवश्यकता होती है। बच्चा भोजन करता है। गाय घास खाती है।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'eat', look: 'boy', height: 105, phase: 0.5 });
        animal(d, 'cow', { at: [220, 196], scale: 1.1, facing: 'left' });
        for (let i = 0; i < 6; i++) {
          const x = 150 + i * 6;
          d.path([[x, 196], [x - 2, 184]], { role: 'primary', stroke: 2, at: 1 + i * 0.05 });
        }
        label(d, [150, 50], cap('food', 'भोजन'), { size: 16, at: 1.4 });
      },
      ['food', 'nutrition', 'grow', 'cow'],
      ck(
        cap('Why do living things need food?', 'सजीवों को भोजन क्यों चाहिए?'),
        [cap('To grow and develop', 'वृद्धि और विकास के लिए'), cap('To change colour', 'रंग बदलने के लिए'), cap('To stop moving', 'गति रोकने के लिए')],
        'To grow and develop',
        cap('Food (nutrition) helps living things grow and develop.', 'भोजन (पोषण) सजीवों की वृद्धि और विकास में सहायता करता है।'),
      ),
    ),
  ],
};

const breathing: Lesson = {
  id: 'science-ch10-breathing',
  section: 'living',
  title: cap('Breathing', 'श्वसन'),
  steps: [
    step(
      'count',
      cap(
        'Count your breaths in one minute after walking, running and dancing. Look: after running you breathe faster.',
        'चलने, दौड़ने और नृत्य के बाद एक मिनट में अपनी श्वासें गिनो। देखो, दौड़ने के बाद श्वासें तेज हो जाती हैं।',
      ),
      d => {
        ground(d);
        const who: Array<{ x: number; pose: 'walk' | 'run'; puffs: number; name: Bi }> = [
          { x: 62, pose: 'walk', puffs: 2, name: cap('walk', 'चलना') },
          { x: 160, pose: 'run', puffs: 5, name: cap('run', 'दौड़ना') },
        ];
        who.forEach((w, i) => {
          person(d, { at: [w.x, 196], pose: w.pose, height: 96, start: i * 0.8 });
          label(d, [w.x, 216], w.name, { at: i * 0.8 + 0.2 });
          for (let k = 0; k < w.puffs; k++) {
            d.path([[w.x + 26 + k * 7, 96], [w.x + 30 + k * 7, 103], [w.x + 26 + k * 7, 110]], { role: 'primary', stroke: 2, at: i * 0.8 + 0.6 + k * 0.15 });
          }
        });
        front(d, { at: [258, 196], pose: 'star', height: 96, start: 1.6 });
        label(d, [258, 216], cap('dance', 'नृत्य'), { at: 1.8 });
      },
      ['breathe', 'walk'],
    ),
    step(
      'in-out',
      cap(
        'When we breathe in, air comes into our body. When we breathe out, air goes out. Breathing is a part of respiration.',
        'श्वास अंदर खींचने पर वायु हमारे शरीर में आती है। श्वास बाहर निकालने पर वायु बाहर जाती है। श्वास लेना श्वसन का एक भाग है।',
      ),
      d => {
        front(d, { at: [100, 206], pose: 'stand', height: 150 });
        arrow(d, [250, 62], [124, 74], { at: 0.6, role: 'primary', stroke: 3 });
        label(d, [222, 50], cap('air in', 'वायु अंदर'), { at: 0.8 });
        arrow(d, [124, 92], [250, 110], { at: 1.8, role: 'ink', dash: true, stroke: 3 });
        label(d, [222, 132], cap('air out', 'वायु बाहर'), { at: 2 });
      },
      ['breathe', 'air', 'respiration'],
    ),
    step(
      'stomata',
      cap(
        'Plants respire too. A leaf has tiny pores called stomata. They help air go in and out of the plant.',
        'पौधे भी श्वसन करते हैं। पत्तियों की सतह पर छोटे-छोटे छिद्र होते हैं, जिन्हें रंध्र कहते हैं। इनसे वायु अंदर-बाहर जाती है।',
      ),
      d => {
        thing(d, 'leaf', { at: [92, 118], size: 62, rotate: -30 });
        d.circle([118, 104], 9, { role: 'ink', stroke: 2, at: 0.8 });
        d.line([127, 100], [196, 80], { role: 'grid', stroke: 1.5, dash: true, at: 1 });
        d.circle([240, 110], 50, { role: 'ink', stroke: 2.5, at: 1.1 });
        ([[226, 92], [256, 112], [228, 132]] as Pt[]).forEach(([x, y], i) => {
          const t = 1.5 + i * 0.3;
          d.path([[x - 9, y], [x, y - 8], [x + 9, y]], { role: 'primary', stroke: 2.5, at: t });
          d.path([[x - 9, y], [x, y + 8], [x + 9, y]], { role: 'primary', stroke: 2.5, at: t });
          d.line([x - 5, y], [x + 5, y], { role: 'ink', stroke: 2, at: t + 0.2 });
        });
        label(d, [240, 186], cap('stomata', 'रंध्र'), { size: 16, at: 2.6 });
      },
      ['stomata', 'leaf', 'respiration'],
      ck(
        cap('What are the tiny pores on a leaf called?', 'पत्ती की सतह के छोटे छिद्र क्या कहलाते हैं?'),
        [cap('Roots', 'जड़ें'), cap('Stomata', 'रंध्र'), cap('Seeds', 'बीज')],
        'Stomata',
        cap('Stomata let air go in and out of the plant.', 'रंध्र पौधे में वायु अंदर लेने और बाहर करने में सहायता करते हैं।'),
      ),
    ),
  ],
};

const excretion: Lesson = {
  id: 'science-ch10-excretion',
  section: 'living',
  title: cap('Excretion', 'उत्सर्जन'),
  steps: [
    step(
      'sweat',
      cap(
        'In summer, sweat leaves white marks on a shirt near the armpit. Sweat has water and salts. It is a waste from the body.',
        'गर्मी में कमीज पर काँख के पास सफेद धब्बे पड़ते हैं। ये पसीने से पड़ते हैं। पसीने में जल और लवण होते हैं। यह शरीर का अपशिष्ट है।',
      ),
      d => {
        ground(d);
        thing(d, 'sun', { at: [262, 52], size: 22 });
        front(d, { at: [140, 196], pose: 'handsOnHips', height: 130, start: 0.3 });
        ([[112, 96], [170, 104], [124, 128], [160, 76]] as Pt[]).forEach(([x, y], i) => thing(d, 'drop', { at: [x, y], size: 6, start: 1 + i * 0.25 }));
        label(d, [240, 140], cap('sweat', 'पसीना'), { size: 16, at: 2 });
      },
      ['sweat', 'salt', 'water'],
    ),
    step(
      'waste',
      cap(
        'Removing waste from the body is called excretion. Animals also make urine as a waste.',
        'शरीर से अपशिष्ट उत्पाद के निष्कासन को उत्सर्जन कहते हैं। जंतुओं में मूत्र भी उत्सर्जन का एक उत्पाद है।',
      ),
      d => {
        front(d, { at: [100, 200], pose: 'stand', height: 150 });
        arrow(d, [128, 110], [210, 80], { at: 0.8 });
        label(d, [250, 74], cap('sweat', 'पसीना'), { at: 1 });
        arrow(d, [112, 150], [210, 150], { at: 1.6 });
        label(d, [250, 154], cap('urine', 'मूत्र'), { at: 1.8 });
        label(d, [240, 206], cap('excretion', 'उत्सर्जन'), { size: 16, at: 2.4 });
      },
      ['excretion', 'urine', 'sweat'],
    ),
    step(
      'plants',
      cap(
        'Plants excrete too. Grass and roses give out extra water and minerals as tiny drops on their leaves.',
        'पौधे भी उत्सर्जन करते हैं। घास और गुलाब पत्तियों की सतह पर अतिरिक्त जल और खनिज सूक्ष्म बूँदों के रूप में निकालते हैं।',
      ),
      d => {
        ground(d);
        for (let i = 0; i < 9; i++) {
          const x = 70 + i * 22;
          const h = 70 + (i % 3) * 18;
          const tip: Pt = [x + 8, 196 - h];
          d.path([[x, 196], [x + 3, 196 - h / 2], tip], { role: 'primary', stroke: 3, at: i * 0.08 });
          thing(d, 'drop', { at: [tip[0], tip[1] - 8], size: 6, start: 1.2 + i * 0.12 });
        }
        label(d, [160, 60], cap('drops of water on grass', 'घास पर पानी की बूँदें'), { size: 15, at: 2.4 });
      },
      ['excretion', 'grass', 'rose'],
      ck(
        cap('What is removing waste from the body called?', 'शरीर से अपशिष्ट निकालना क्या कहलाता है?'),
        [cap('Germination', 'अंकुरण'), cap('Reproduction', 'जनन'), cap('Excretion', 'उत्सर्जन')],
        'Excretion',
        cap('All living things excrete: they remove waste.', 'सभी सजीव उत्सर्जन करते हैं, यानी अपशिष्ट बाहर निकालते हैं।'),
      ),
    ),
  ],
};

/** A touch-me-not leaf: open leaflets until `closeAt`, then folded ones. */
function mimosa(d: Draw, closeAt: number, at = 0): void {
  d.line([60, 120], [260, 120], { role: 'primary', stroke: 3, at });
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 21;
    const open = { role: 'primary' as const, stroke: 2, fill: 'primary' as const, fillOpacity: 0.3, at: at + 0.2 + i * 0.05, hideAt: closeAt };
    d.poly([[x, 120], [x - 6, 92], [x + 6, 92]], open);
    d.poly([[x, 120], [x - 6, 148], [x + 6, 148]], open);
    const shut = { role: 'primary' as const, stroke: 2, fill: 'primary' as const, fillOpacity: 0.3, at: closeAt + i * 0.05, dur: 0.2 };
    d.poly([[x, 120], [x + 18, 112], [x + 16, 118]], shut);
    d.poly([[x, 120], [x + 18, 128], [x + 16, 122]], shut);
  }
}

const stimulus: Lesson = {
  id: 'science-ch10-stimulus',
  section: 'living',
  title: cap('Stimulus and response', 'उद्दीपन और अनुक्रिया'),
  steps: [
    step(
      'thorn',
      cap(
        'Your foot lands on a thorn. You lift it at once. The thorn is a stimulus. Lifting your foot is a response.',
        'तुम्हारा पैर काँटे पर पड़ता है। तुम तुरंत पैर उठा लेते हो। काँटा उद्दीपन है। पैर उठाना अनुक्रिया है।',
      ),
      d => {
        ground(d);
        glyph(d, thorn, { at: [170, 188], size: 12 });
        person(d, { at: [146, 196], pose: 'walk', height: 112, hideAt: 1.6 });
        person(d, { at: [146, 196], pose: 'kick', height: 112, start: 1.6 });
        label(d, [244, 150], cap('stimulus: thorn', 'उद्दीपन: काँटा'), { at: 0.8 });
        label(d, [244, 100], cap('response: lift foot', 'अनुक्रिया: पैर उठाना'), { at: 2.2 });
      },
      ['stimulus'],
    ),
    step(
      'hot-cup',
      cap(
        'You touch a hot cup of tea by mistake. You pull your hand back. Anything that makes a living thing respond is a stimulus.',
        'गलती से गरम प्याला छू लो तो तुम हाथ हटा लेते हो। जो वस्तु या घटना सजीव को अनुक्रिया के लिए प्रेरित करे, वह उद्दीपन है।',
      ),
      d => {
        ground(d);
        thing(d, 'table', { at: [210, 196], size: 46 });
        glyph(d, hotCup, { at: [200, 128], size: 16 });
        person(d, { at: [120, 196], pose: 'point', height: 112, hideAt: 1.8 });
        person(d, { at: [100, 196], pose: 'stand', height: 112, start: 1.8 });
        label(d, [200, 82], cap('hot', 'गरम'), { at: 0.6 });
      },
      ['stimulus', 'hot'],
    ),
    step(
      'touch-me-not',
      cap(
        'Plants respond too. Touch the leaves of chhui-mui (touch-me-not). The leaves close.',
        'पौधे भी उद्दीपन के प्रति अनुक्रिया करते हैं। छुई-मुई के पौधे को छूने पर वह अपनी पत्तियाँ बंद कर लेता है।',
      ),
      d => {
        mimosa(d, 2.2);
        arrow(d, [180, 40], [164, 90], { at: 1.4, role: 'ink', stroke: 3 });
        label(d, [222, 40], cap('touch', 'छूना'), { at: 1.4 });
        label(d, [160, 190], cap('leaves close', 'पत्तियाँ बंद'), { at: 2.8 });
      },
      ['stimulus'],
      ck(
        cap('What makes chhui-mui close its leaves?', 'छुई-मुई की पत्तियाँ किससे बंद होती हैं?'),
        [cap('Touching it', 'छूने से'), cap('Watering the soil', 'मिट्टी में पानी डालने से'), cap('Nothing', 'किसी से नहीं')],
        'Touching it',
        cap('Touch is the stimulus. Closing the leaves is the response.', 'छूना उद्दीपन है। पत्तियाँ बंद करना अनुक्रिया है।'),
      ),
    ),
    step(
      'sunset',
      cap(
        'Some plants, like the amla tree, close their leaves after sunset. All living things respond to stimuli.',
        'कुछ पौधे, जैसे आँवला, सूर्यास्त के बाद अपनी पत्तियाँ बंद कर लेते हैं। सभी सजीव उद्दीपन के प्रति अनुक्रिया करते हैं।',
      ),
      d => {
        thing(d, 'sun', { at: [70, 50], size: 20, hideAt: 1.8, move: { at: 0.4, dur: 1.4, translate: [0, 150] } });
        thing(d, 'moon', { at: [270, 50], size: 16, start: 1.8 });
        mimosa(d, 2.2, 0);
        label(d, [160, 190], cap('after sunset', 'सूर्यास्त के बाद'), { at: 2.6 });
      },
      ['sunset', 'stimulus'],
    ),
  ],
};

const reproduction: Lesson = {
  id: 'science-ch10-reproduction',
  section: 'living',
  title: cap('Reproduction, and what all living things do', 'जनन और सजीवों की विशेषताएँ'),
  steps: [
    step(
      'young',
      cap(
        'A cat has kittens. A hen has chicks. All living things reproduce: they give birth to young ones like themselves.',
        'बिल्ली के बच्चे होते हैं, मुर्गी के चूज़े। सभी सजीव जनन करते हैं, यानी अपनी तरह के नवजातों को जन्म देते हैं।',
      ),
      d => {
        ground(d);
        animal(d, 'cat', { at: [80, 196], scale: 1.1 });
        animal(d, 'cat', { at: [140, 196], scale: 0.5, start: 0.8, facing: 'left' });
        animal(d, 'hen', { at: [220, 196], scale: 2.4, start: 1.4 });
        animal(d, 'hen', { at: [268, 196], scale: 1.1, start: 2, facing: 'left' });
      },
      ['reproduction', 'cat', 'hen', 'baby'],
    ),
    step(
      'pencil',
      cap(
        'Have you seen the young one of a pencil or a chair? No. Non-living things do not reproduce. Reproduction keeps life going.',
        'क्या तुमने पेंसिल या कुर्सी का बच्चा देखा है? नहीं। निर्जीव जनन नहीं करते। जनन जीवन की निरंतरता के लिए अनिवार्य है।',
      ),
      d => {
        thing(d, 'pencil', { at: [110, 110], size: 50 });
        thing(d, 'pencil', { at: [230, 120], size: 22, dash: true, start: 1 });
        mark(d, [230, 156], false, { at: 1.6 });
        label(d, [230, 186], cap('no young ones', 'बच्चा नहीं'), { at: 1.8 });
      },
      ['reproduction', 'non-living'],
      ck(
        cap('Why is reproduction needed?', 'जनन क्यों अनिवार्य है?'),
        [cap('To make things heavy', 'वस्तु भारी करने के लिए'), cap('For life to go on', 'जीवन की निरंतरता के लिए'), cap('To stop growth', 'वृद्धि रोकने के लिए')],
        'For life to go on',
        cap('Young ones keep the kind of living thing going.', 'नवजातों से जीवन आगे चलता रहता है।'),
      ),
    ),
    step(
      'features',
      cap(
        'All living things move, need food, grow, respire, excrete, respond, reproduce and in the end die. If one is missing, it is non-living.',
        'सभी सजीव गति करते हैं, भोजन लेते हैं, वृद्धि, श्वसन, उत्सर्जन, अनुक्रिया और जनन करते हैं, और अंत में मरते हैं। एक भी न हो तो वह निर्जीव है।',
      ),
      d => {
        FEATURES.forEach((f, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = col === 0 ? 70 : 190;
          const y = 50 + row * 40;
          const t = 0.3 + i * 0.45;
          mark(d, [x, y], true, { at: t });
          label(d, [x + 18, y + 5], f, { size: 16, anchor: 'start', at: t });
        });
      },
      ['living', 'विशेषता'],
      ck(
        cap('How many features of living things are listed here?', 'यहाँ सजीवों की कितनी विशेषताएँ दी गई हैं?'),
        [cap('6', '6'), cap('7', '7'), cap('8', '8')],
        String(FEATURES.length),
        cap('Move, food, grow, respire, excrete, respond, reproduce, die.', 'गति, भोजन, वृद्धि, श्वसन, उत्सर्जन, अनुक्रिया, जनन, मृत्यु।'),
      ),
    ),
    step(
      'seed',
      cap(
        'A living thing that cannot show these features, even with food, air and water, is dead. Is a seed living? Let us grow one.',
        'भोजन, वायु और जल होने पर भी जो सजीव ये लक्षण न दिखा सके, उसे मृत कहते हैं। क्या बीज सजीव है? आओ, बीज उगाकर देखें।',
      ),
      d => {
        thing(d, 'seed', { at: [120, 120], size: 34 });
        d.text([200, 136], '?', { size: 54, at: 0.8 });
        label(d, [120, 176], cap('seed', 'बीज'), { size: 16, at: 0.5 });
      },
      ['seed', 'dead'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.2 Germination.

const fourPotsLesson: Lesson = {
  id: 'science-ch10-four-pots',
  section: 'germination',
  title: cap('Four pots of seeds', 'बीजों वाले चार गमले'),
  steps: [
    step(
      'sow',
      cap(
        `Take ${SOWING.pots} same pots of garden soil. Sow ${SOWING.seedsPerPot} bean seeds in each pot. Keep them ${SOWING.days} days in different conditions.`,
        `बगीचे की मिट्टी से भरे ${SOWING.pots} एक जैसे गमले लो। हर गमले में फली के ${SOWING.seedsPerPot}–${SOWING.seedsPerPot} बीज बोओ। इन्हें ${SOWING.days} दिन अलग-अलग स्थितियों में रखो।`,
      ),
      d => {
        const soil = fourPots(d, 0);
        POTS.forEach((_, i) => {
          const x = CELLS[i] ?? 0;
          for (let k = 0; k < SOWING.seedsPerPot; k++) {
            d.circle([x - 13 + k * 9, soil + 8], 2.6, { role: 'ink', fill: 'accent', fillOpacity: 1, stroke: 1.5, at: 1 + i * 0.3 + k * 0.08 });
          }
        });
      },
      ['seed', 'soil'],
    ),
    step(
      'conditions',
      cap(
        'Pot A: sun, no water. Pot B: sun, too much water. Pot C: dark, moist soil. Pot D: sun, moist soil.',
        'गमला क— धूप, जल नहीं। गमला ख— धूप, अत्यधिक जल। गमला ग— पूर्ण अँधेरा, नम मिट्टी। गमला घ— धूप, नम मिट्टी।',
      ),
      d => {
        const soil = fourPots(d, 0);
        thing(d, 'sun', { at: [40, 40], size: 16, start: 0.4 });
        POTS.forEach((p, i) => {
          const x = CELLS[i] ?? 0;
          const t = 0.8 + i * 0.6;
          if (p.water === 'none') {
            d.path([[x - 12, soil + 6], [x - 6, soil + 12], [x, soil + 6], [x + 6, soil + 12]], { role: 'ink', stroke: 1.5, at: t });
            label(d, [x, 100], cap('dry', 'सूखा'), { at: t });
          } else if (p.water === 'flooded') {
            waves(d, x - 20, x + 20, soil - 5, { at: t });
            waves(d, x - 20, x + 20, soil - 12, { at: t + 0.1 });
            label(d, [x, 100], cap('flooded', 'बहुत जल'), { at: t });
          } else {
            thing(d, 'drop', { at: [x, soil - 14], size: 6, start: t });
            label(d, [x, 100], cap('moist', 'नम'), { at: t });
          }
          if (!p.sun) {
            d.rect([x - 30, 112], [x + 30, 186], { role: 'ink', stroke: 3, dash: true, fill: 'grid', fillOpacity: 0.3, at: t + 0.2 });
            label(d, [x, 74], cap('dark', 'अँधेरा'), { at: t + 0.2 });
          } else {
            rays(d, [x - 6, 40], [x, 72], 1, { at: t + 0.2 });
          }
        });
      },
      ['water', 'dark', 'light', 'नमी'],
    ),
    step(
      'result',
      cap(
        `After ${SOWING.sproutDays[0]}–${SOWING.sproutDays[1]} days, seeds sprout in pots C and D. Seeds in pots A and B do not sprout.`,
        `${SOWING.sproutDays[0]}–${SOWING.sproutDays[1]} दिन बाद गमले ग और घ में बीज अंकुरित होते हैं। गमले क और ख में बीज अंकुरित नहीं होते।`,
      ),
      d => {
        const soil = fourPots(d, 0);
        POTS.forEach((p, i) => {
          const x = CELLS[i] ?? 0;
          const t = 0.8 + i * 0.5;
          const ok = sprouts(p);
          if (ok) {
            sprout(d, x - 8, soil, 30, { at: t });
            sprout(d, x + 10, soil, 22, { at: t + 0.2 });
          }
          mark(d, [x, 80], ok, { at: t + 0.4 });
        });
      },
      ['germination', 'sprouts sprouting', 'seed'],
      ck(
        cap('In which pot do the seeds get no air?', 'किस गमले के बीजों को वायु नहीं मिलती?'),
        POTS.slice(0, 3).map(p => cap(`Pot ${p.key.en}`, `गमला ${p.key.hi}`)),
        `Pot ${POTS.find(p => !hasAir(p.water))?.key.en ?? ''}`,
        cap('Water stands over the soil, so air cannot reach the seeds.', 'मिट्टी के ऊपर जल भरा रहता है, इसलिए बीजों तक वायु नहीं पहुँचती।'),
      ),
    ),
    step(
      'no-light',
      cap(
        'Pot C was dark, yet its seeds sprouted. So bean seeds do not need light to sprout. They need the right amount of water and air.',
        'गमला ग अँधेरे में था, फिर भी बीज अंकुरित हुए। अतः फली के बीजों के अंकुरण के लिए प्रकाश अनिवार्य नहीं है। उन्हें जल और वायु चाहिए।',
      ),
      d => {
        const pair = [POTS[2], POTS[3]];
        pair.forEach((p, i) => {
          const x = i === 0 ? 100 : 220;
          const soil = flowerPot(d, x, 180, 60, 46, { at: i * 0.4 });
          sprout(d, x - 10, soil, 40, { at: 0.8 + i * 0.4 });
          sprout(d, x + 12, soil, 30, { at: 1 + i * 0.4 });
          label(d, [x, 204], p?.key ?? cap('', ''), { size: 16, at: i * 0.4 });
          if (p && !p.sun) {
            d.rect([x - 44, 70], [x + 44, 190], { role: 'ink', stroke: 3, dash: true, fill: 'grid', fillOpacity: 0.25, at: 0.2 });
            label(d, [x, 60], cap('dark', 'अँधेरा'), { at: 0.2 });
          } else {
            thing(d, 'sun', { at: [x + 40, 50], size: 16, start: 0.4 });
          }
        });
      },
      ['germination', 'light', 'dark'],
      ck(
        cap('Do bean seeds need light to sprout?', 'क्या फली के बीजों को अंकुरण के लिए प्रकाश चाहिए?'),
        [yesNo(true), yesNo(false)],
        yesNo(POTS.some(p => !p.sun && !sprouts(p))).en,
        cap('Seeds in the dark pot C also sprouted.', 'अँधेरे वाले गमले ग के बीज भी अंकुरित हुए।'),
      ),
    ),
  ],
};

const whySprout: Lesson = {
  id: 'science-ch10-why-sprout',
  section: 'germination',
  title: cap('How water and air help', 'जल और वायु कैसे सहायता करते हैं'),
  steps: [
    step(
      'water',
      cap(
        'Water softens the seed coat, the outer cover of the seed. It helps the tiny embryo inside grow into a plant.',
        'बीज के बाहरी आवरण को बीजावरण कहते हैं। जल बीजावरण को मुलायम करता है। यह अंदर के नन्हे भ्रूण को पौधे में विकसित होने में मदद करता है।',
      ),
      d => {
        glyph(d, seedInside, { at: [140, 124], size: 70 });
        ([[60, 40], [90, 30], [120, 44]] as Pt[]).forEach(([x, y], i) => thing(d, 'drop', { at: [x, y], size: 8, start: 0.8 + i * 0.2, move: { at: 1.4, dur: 0.8, translate: [10, 30] } }));
        arrow(d, [250, 70], [196, 96], { at: 2.2 });
        label(d, [262, 58], cap('seed coat', 'बीजावरण'), { at: 2.3 });
        arrow(d, [250, 170], [170, 120], { at: 2.8 });
        label(d, [262, 188], cap('embryo', 'भ्रूण'), { at: 2.9 });
      },
      ['seed', 'water', 'germination'],
    ),
    step(
      'air',
      cap(
        'Seeds use the air in the spaces between soil particles. These spaces also let roots grow easily.',
        'बीज मिट्टी के कणों के बीच के स्थान में उपस्थित वायु का उपयोग करते हैं। इन स्थानों के कारण जड़ें भी आसानी से बढ़ती हैं।',
      ),
      d => {
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 7; c++) {
            const x = 52 + c * 36 + (r % 2) * 18;
            const y = 80 + r * 34;
            if (x < 290) {
              d.circle([x, y], 13, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.1 + (r * 7 + c) * 0.02 });
            }
          }
        }
        d.path([[160, 40], [160, 62], [152, 98], [168, 130], [158, 170], [164, 196]], { role: 'primary', stroke: 3.5, at: 1.4, dur: 1.6 });
        label(d, [96, 40], cap('air spaces', 'वायु के स्थान'), { at: 0.9 });
        label(d, [226, 40], cap('root', 'जड़'), { at: 1.6 });
      },
      ['air', 'soil'],
    ),
    step(
      'later-light',
      cap(
        'Most seeds do not need light to sprout. But after sprouting, the young plant (seedling) needs sunlight to grow.',
        'अधिकांश बीजों को अंकुरण के लिए प्रकाश की आवश्यकता नहीं होती। किंतु अंकुरण के बाद नवोद्भिद की वृद्धि के लिए सूर्य का प्रकाश चाहिए।',
      ),
      d => {
        const soil = flowerPot(d, 150, 196, 70, 50);
        sprout(d, 150, soil, 30, { at: 0.5, hideAt: 1.8 });
        leafyPlant(d, 150, soil, 92, 3, { at: 1.8 });
        thing(d, 'sun', { at: [268, 50], size: 22, start: 1 });
        rays(d, [246, 64], [190, 96], 3, { at: 1.3 });
        label(d, [60, 90], cap('seedling', 'नवोद्भिद'), { at: 0.6 });
      },
      ['light', 'sun', 'grow'],
      ck(
        cap('After sprouting, what does the seedling need to grow?', 'अंकुरण के बाद नवोद्भिद को वृद्धि के लिए क्या चाहिए?'),
        [cap('Darkness', 'अंधकार'), cap('Sunlight', 'सूर्य का प्रकाश'), cap('No water', 'जल नहीं')],
        'Sunlight',
        cap('Seeds may sprout in the dark, but seedlings grow with sunlight.', 'बीज अँधेरे में अंकुरित हो सकते हैं, पर नवोद्भिद प्रकाश में बढ़ते हैं।'),
      ),
    ),
    step(
      'flowers',
      cap(
        'Did you know? Coleus and petunia seeds need light to sprout. Calendula and zinnia seeds need darkness, so cover them with soil.',
        'क्या आप जानते हैं? कॉलियस और पिटूनिया के बीजों को अंकुरण के लिए प्रकाश चाहिए। कैलेंडुला और जीनिया को अंधकार चाहिए, इन्हें मिट्टी से ढको।',
      ),
      d => {
        card(d, 28, 30, 124, 170);
        card(d, 168, 30, 124, 170);
        thing(d, 'sun', { at: [90, 70], size: 18 });
        thing(d, 'moon', { at: [230, 70], size: 15 });
        label(d, [90, 120], cap('need light', 'प्रकाश चाहिए'), { at: 0.5 });
        label(d, [90, 150], cap('coleus', 'कॉलियस'), { at: 0.9 });
        label(d, [90, 175], cap('petunia', 'पिटूनिया'), { at: 1.1 });
        label(d, [230, 120], cap('need dark', 'अंधकार चाहिए'), { at: 1.6 });
        label(d, [230, 150], cap('calendula', 'कैलेंडुला'), { at: 2 });
        label(d, [230, 175], cap('zinnia', 'जीनिया'), { at: 2.2 });
      },
      ['light', 'dark', 'flower'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.3 Growth and movement in plants.

const rootShoot: Lesson = {
  id: 'science-ch10-root-shoot',
  section: 'plant-growth',
  title: cap('Which way do roots and shoots grow?', 'जड़ और प्ररोह किस ओर बढ़ते हैं?'),
  steps: [
    step(
      'setup',
      cap(
        'Tie a seedling with a small root and shoot on a glass plate with wet blotting paper. Stand it in a beaker with a little water.',
        'छोटी जड़ और प्ररोह वाले नवोद्भिद को गीले ब्लॉटिंग पेपर वाली काँच की प्लेट पर धागे से बाँधो। प्लेट को थोड़े जल वाले बीकर में रखो।',
      ),
      d => {
        beaker(d, 150, 0);
        d.at(1);
        thing(d, 'seed', { at: [150, 128], size: 7 });
        sprout(d, 150, 124, 20, { at: 1.2 });
        root(d, 150, 132, 20, 1, 1.4);
        arrow(d, [230, 96], [164, 102], { at: 1.8 });
        label(d, [262, 88], cap('shoot', 'प्ररोह'), { at: 1.9 });
        arrow(d, [230, 156], [156, 148], { at: 2.3 });
        label(d, [262, 166], cap('root', 'जड़'), { at: 2.4 });
        label(d, [60, 80], cap('beaker', 'बीकर'), { at: 0.4 });
      },
      ['beaker', 'shoot', 'water'],
    ),
    step(
      'upright',
      cap(
        'Beaker A: the plant is upright, with sunlight from all sides. The root grows down. The shoot grows up.',
        'बीकर क— पौधा सीधा है, धूप सभी दिशाओं से आती है। जड़ नीचे की ओर बढ़ती है। प्ररोह ऊपर की ओर बढ़ता है।',
      ),
      d => {
        beaker(d, 150, 0);
        thing(d, 'sun', { at: [270, 46], size: 18 });
        d.path([[150, 124], [150, 74]], { role: 'primary', stroke: 3, at: 0.6, dur: 1.4 });
        sprout(d, 150, 74, 0, { at: 2 });
        root(d, 150, 132, 46, 1, 0.6, 1.4);
        arrow(d, [100, 110], [100, 70], { at: 2.2, role: 'primary' });
        arrow(d, [100, 140], [100, 180], { at: 2.4 });
        label(d, [60, 92], cap('up', 'ऊपर'), { at: 2.3 });
        label(d, [60, 160], cap('down', 'नीचे'), { at: 2.5 });
      },
      ['shoot', 'grow', 'light'],
    ),
    step(
      'upside-down',
      cap(
        'Beaker B: the plant is upside down. The root bends and grows down. The shoot bends and grows up.',
        'बीकर ख— पौधा उल्टा रखा है। जड़ मुड़ जाती है और नीचे की ओर बढ़ती है। प्ररोह भी मुड़ता है और ऊपर की ओर बढ़ता है।',
      ),
      d => {
        beaker(d, 150, 0);
        thing(d, 'seed', { at: [150, 124], size: 7 });
        d.path([[150, 130], [150, 152]], { role: 'primary', stroke: 3, at: 0.4 });
        d.path([[150, 152], [160, 164], [174, 156], [180, 130], [178, 92]], { role: 'primary', stroke: 3, at: 1.4, dur: 1.4 });
        sprout(d, 178, 92, 0, { at: 2.8 });
        root(d, 150, 118, 18, -1, 0.4);
        d.path([[150, 100], [138, 94], [128, 104], [126, 140], [128, 176]], { role: 'ink', stroke: 2.5, at: 1.4, dur: 1.4 });
        label(d, [250, 92], cap('shoot: up', 'प्ररोह: ऊपर'), { at: 3 });
        label(d, [74, 186], cap('root: down', 'जड़: नीचे'), { at: 3.2 });
      },
      ['shoot', 'grow'],
      ck(
        cap('In beaker B the plant is upside down. Which way does the root grow?', 'बीकर ख में पौधा उल्टा है। जड़ किस ओर बढ़ती है?'),
        [cap('Up', 'ऊपर की ओर'), cap('Down', 'नीचे की ओर')],
        BEAKERS[1].root === 'down' ? 'Down' : 'Up',
        cap('The root bends and still grows down.', 'जड़ मुड़कर फिर भी नीचे की ओर बढ़ती है।'),
      ),
    ),
    step(
      'one-side',
      cap(
        'Beaker C is in a box with one small hole. Light comes from one side. The shoot grows toward the light. The root grows down.',
        'बीकर ग एक छोटे छेद वाले बॉक्स में है। प्रकाश एक ही दिशा से आता है। प्ररोह प्रकाश की ओर बढ़ता है। जड़ नीचे की ओर बढ़ती है।',
      ),
      d => {
        d.rect([60, 40], [250, 206], { role: 'ink', stroke: 3 });
        d.line([250, 82], [250, 100], { role: 'tint', stroke: 6, at: 0 });
        d.circle([250, 91], 8, { role: 'ink', stroke: 2 });
        beaker(d, 150, 0.2);
        thing(d, 'sun', { at: [290, 50], size: 14 });
        rays(d, [292, 80], [254, 90], 1, { at: 0.6 });
        arrow(d, [246, 91], [196, 91], { at: 0.9, role: 'accent', dash: true });
        d.path([[150, 124], [152, 96], [166, 80], [186, 76]], { role: 'primary', stroke: 3, at: 1.4, dur: 1.4 });
        sprout(d, 186, 76, 0, { at: 2.8 });
        root(d, 150, 132, 44, 1, 1.4, 1.4);
        label(d, [108, 28], cap('box', 'बॉक्स'), { at: 0.1 });
        label(d, [270, 120], cap('hole', 'छेद'), { at: 0.4 });
      },
      ['shoot', 'light', 'box'],
      ck(
        cap('In the box, which way does the shoot grow?', 'बॉक्स में प्ररोह किस ओर बढ़ता है?'),
        [cap('Toward the light', 'प्रकाश की ओर'), cap('Away from the light', 'प्रकाश से दूर'), cap('Down', 'नीचे की ओर')],
        'Toward the light',
        cap('Shoots grow up and move toward sunlight.', 'प्ररोह ऊपर और सूर्य के प्रकाश की ओर गति करते हैं।'),
      ),
    ),
    step(
      'bose',
      cap(
        `Jagadish Chandra Bose (${BOSE.born}–${BOSE.died}) built the crescograph. It measured how fast plants grow. He showed that plants sense and respond to stimuli.`,
        `जगदीश चंद्र बोस (${BOSE.born}–${BOSE.died}) ने क्रेस्कोग्राफ मशीन बनाई। इससे मापा कि पौधे कितनी तेजी से बढ़ते हैं। उन्होंने दिखाया कि पौधे उद्दीपन के प्रति अनुक्रिया करते हैं।`,
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'point', look: 'adult', height: 120 });
        const soil = flowerPot(d, 170, 196, 40, 32, { at: 0.6 });
        leafyPlant(d, 170, soil, 70, 3, { at: 0.8 });
        d.rect([210, 120], [282, 172], { role: 'ink', stroke: 2.5, at: 1.2 });
        d.line([170, 100], [210, 140], { role: 'grid', stroke: 1.5, at: 1.4 });
        d.path([[218, 160], [232, 150], [246, 152], [260, 138], [274, 130]], { role: 'primary', stroke: 2.5, at: 1.8, dur: 1.2 });
        label(d, [246, 108], cap('crescograph', 'क्रेस्कोग्राफ'), { at: 1.6 });
      },
      ['grow', 'stimulus', 'machine'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.4 Plant life cycle.

const plantStageDraw: Array<(d: Draw, at: Pt, t: number) => void> = [
  (d, [x, y], t) => thing(d, 'seed', { at: [x, y], size: 10, start: t }),
  (d, [x, y], t) => {
    d.line([x - 14, y + 8], [x + 14, y + 8], { role: 'grid', stroke: 2, at: t });
    sprout(d, x, y + 8, 14, { at: t });
  },
  (d, [x, y], t) => {
    d.line([x - 16, y + 12], [x + 16, y + 12], { role: 'grid', stroke: 2, at: t });
    leafyPlant(d, x, y + 12, 30, 2, { at: t });
  },
  (d, [x, y], t) => {
    leafyPlant(d, x, y + 12, 30, 2, { at: t });
    thing(d, 'flower', { at: [x, y - 20], size: 9, start: t + 0.2 });
  },
  (d, [x, y], t) => {
    leafyPlant(d, x, y + 12, 30, 2, { at: t });
    d.path([[x + 4, y - 4], [x + 14, y + 8], [x + 12, y + 12]], { role: 'ink', stroke: 4, at: t + 0.2 });
    d.path([[x - 4, y - 8], [x - 14, y + 4], [x - 12, y + 8]], { role: 'ink', stroke: 4, at: t + 0.3 });
  },
];

const plantCycle: Lesson = {
  id: 'science-ch10-plant-cycle',
  section: 'plant-cycle',
  title: cap('From seed to seed', 'बीज से बीज तक'),
  steps: [
    step(
      'stages',
      cap(
        'A bean seed grows into a plant. Stage 1 seed, 2 sprouting, 3 leaves appear, 4 flowers appear, 5 fruits appear.',
        'फली का बीज पौधा बनता है। अवस्था 1 बीज, 2 बीज का अंकुरण, 3 पत्तियों का प्रकटन, 4 फूलों का प्रकटन, 5 फलों का प्रकटन।',
      ),
      d => {
        lifeCycle(
          d,
          PLANT_STAGES.map((s, i) => ({ draw: plantStageDraw[i] ?? (() => undefined), label: cap(`${i + 1} ${s.en}`, `${i + 1} ${s.hi}`) })),
          { c: [160, 108], rx: 108, ry: 66, labelDy: 30, close: false },
        );
      },
      ['seed', 'germination', 'flower', 'life cycle'],
    ),
    step(
      'pods',
      cap(
        'The new pods are the fruits of this plant. The seeds inside them carry the plant to its next generation.',
        'नई फलियाँ ही इस पौधे के फल हैं। इनके भीतर बीज होते हैं, जो पौधे की पीढ़ी को आगे बढ़ाते हैं।',
      ),
      d => {
        d.path([[50, 110], [100, 84], [200, 84], [270, 110], [200, 136], [100, 136], [50, 110]], { role: 'ink', stroke: 3 });
        label(d, [160, 60], cap('pod (fruit)', 'फली (फल)'), { at: 0.4 });
        [100, 140, 180, 220].forEach((x, i) => thing(d, 'seed', { at: [x, 110], size: 13, start: 0.8 + i * 0.25 }));
        d.at(2.2);
        [100, 220].forEach((x, i) => {
          arrow(d, [x, 140], [x, 168], { at: 2.2 + i * 0.3 });
          sprout(d, x, 206, 20, { at: 2.6 + i * 0.3 });
        });
        label(d, [160, 196], cap('new plants', 'नए पौधे'), { at: 3 });
      },
      ['seed', 'fruits', 'पीढ़ी'],
    ),
    step(
      'end',
      cap(
        'After the fruits form, the plant turns yellow and dries, even with water. It is dead. Seed to plant to new seeds is the life cycle.',
        'फल बनने के बाद पानी देने पर भी पौधा पीला होकर सूख जाता है, यह मृत है। बीज से पौधा और फिर नए बीज तक की प्रक्रिया जीवन-चक्र है।',
      ),
      d => {
        ground(d);
        const soil = flowerPot(d, 110, 196, 60, 44);
        leafyPlant(d, 110, soil, 100, 3, { hideAt: 1.6 });
        d.path([[110, soil], [110, soil - 60], [124, soil - 96]], { role: 'ink', stroke: 3, dash: true, at: 1.6 });
        d.path([[110, soil - 40], [92, soil - 30], [86, soil - 14]], { role: 'ink', stroke: 2.5, dash: true, at: 1.8 });
        d.path([[112, soil - 66], [132, soil - 56], [138, soil - 40]], { role: 'ink', stroke: 2.5, dash: true, at: 1.9 });
        label(d, [230, 100], cap('dried plant', 'सूखा पौधा'), { at: 2.2 });
        thing(d, 'drop', { at: [160, 120], size: 7, start: 0.6 });
      },
      ['dead', 'life cycle'],
      ck(
        cap('Which stage comes just before the fruits?', 'फलों से ठीक पहले कौन-सी अवस्था आती है?'),
        [cap('Seed', 'बीज'), cap('Flowers', 'फूल'), cap('Sprouting', 'अंकुरण')],
        PLANT_STAGES[PLANT_STAGES.length - 2]?.en ?? '',
        cap('The flowers dry and grow into fruits with seeds.', 'फूल के भाग सूखकर बीज वाले फल बनाते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.5.1 Mosquito.

/** A tub of still water seen from the side; returns the water surface y. */
function tub(d: Draw, x0: number, x1: number, at = 0): number {
  d.path([[x0, 80], [x0 + 8, 200], [x1 - 8, 200], [x1, 80]], { role: 'ink', stroke: 3, at });
  waves(d, x0 + 3, x1 - 3, 100, { at: at + 0.2 });
  return 100;
}

const stillWater: Lesson = {
  id: 'science-ch10-still-water',
  section: 'mosquito',
  title: cap('Mosquitoes and still water', 'मच्छर और स्थिर जल'),
  steps: [
    step(
      'places',
      cap(
        'Female mosquitoes suck blood. They can spread malaria, dengue and chikungunya. Still water in coolers and pots is where they breed.',
        'मादा मच्छर खून चूसती है। इससे मलेरिया, डेंगू और चिकनगुनिया फैल सकते हैं। कूलर और गमलों में जमा स्थिर जल में मच्छर पनपते हैं।',
      ),
      d => {
        thing(d, 'bucket', { at: [70, 150], size: 36 });
        waves(d, 46, 94, 130, { at: 0.5 });
        d.rect([140, 100], [220, 196], { role: 'ink', stroke: 3, at: 0.6 });
        [112, 124, 136, 148].forEach((y, i) => d.line([150, y], [210, y], { role: 'grid', stroke: 1.5, at: 0.8 + i * 0.05 }));
        label(d, [180, 86], cap('cooler', 'कूलर'), { at: 0.9 });
        flowerPot(d, 262, 196, 40, 34, { at: 1.1 });
        waves(d, 244, 280, 168, { at: 1.3 });
        glyph(d, mosquito, { at: [180, 46], size: 22, start: 1.8 });
      },
      ['mosquito', 'water'],
    ),
    step(
      'surface',
      cap(
        'In still water you may find larvae and pupae. They come up to the surface again and again to breathe air.',
        'स्थिर जल में मच्छर के लार्वा और प्यूपा मिल सकते हैं। ये श्वास लेने के लिए बार-बार जल की सतह पर आते हैं।',
      ),
      d => {
        const top = tub(d, 40, 280);
        glyph(d, larva, { at: [110, 170], size: 20, start: 0.6, move: { at: 1.2, dur: 1.4, translate: [0, top + 20 - 170] } });
        glyph(d, pupa, { at: [210, 172], size: 16, start: 0.8, move: { at: 1.6, dur: 1.4, translate: [0, top + 16 - 172] } });
        label(d, [110, 70], cap('larva', 'लार्वा'), { at: 0.6 });
        label(d, [210, 70], cap('pupa', 'प्यूपा'), { at: 0.8 });
        arrow(d, [160, 60], [160, 90], { at: 2.8, role: 'primary' });
        label(d, [160, 46], cap('air', 'वायु'), { at: 2.8 });
      },
      ['pupa', 'breathe', 'air'],
      ck(
        cap('Why do larvae and pupae come to the water surface?', 'लार्वा और प्यूपा जल की सतह पर क्यों आते हैं?'),
        [cap('To breathe air', 'श्वास लेने के लिए'), cap('To eat sand', 'रेत खाने के लिए'), cap('To dry in the sun', 'धूप में सूखने के लिए')],
        'To breathe air',
        cap('They live in water but need air to breathe.', 'वे जल में रहते हैं, पर श्वास के लिए उन्हें वायु चाहिए।'),
      ),
    ),
    step(
      'oil',
      cap(
        'A thin layer of kerosene on still water keeps the air away. The larvae and pupae cannot breathe, and they die.',
        'मिट्टी का तेल जल की सतह पर एक पतली परत बनाता है। यह जल को वायु से अलग कर देता है। लार्वा और प्यूपा श्वास नहीं ले पाते और मर जाते हैं।',
      ),
      d => {
        const top = tub(d, 40, 280);
        glyph(d, larva, { at: [110, top + 20], size: 20 });
        glyph(d, pupa, { at: [210, top + 16], size: 16 });
        d.rect([44, top - 6], [276, top], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 1, dur: 1 });
        label(d, [160, 60], cap('thin layer of oil', 'तेल की पतली परत'), { at: 1.4 });
        arrow(d, [250, 40], [250, 80], { at: 2, dash: true });
        mark(d, [270, 66], false, { at: 2.4 });
      },
      ['oil', 'breathe'],
    ),
  ],
};

const mosquitoStageDraw: Array<(d: Draw, at: Pt, t: number) => void> = [
  (d, at, t) => glyph(d, mosquitoEggs, { at, size: 18, start: t }),
  (d, at, t) => glyph(d, larva, { at, size: 18, start: t }),
  (d, at, t) => glyph(d, pupa, { at, size: 15, start: t }),
  (d, at, t) => glyph(d, mosquito, { at, size: 20, start: t }),
];

const mosquitoCycle: Lesson = {
  id: 'science-ch10-mosquito-cycle',
  section: 'mosquito',
  title: cap('Four stages of a mosquito', 'मच्छर की चार अवस्थाएँ'),
  steps: [
    step(
      'plan',
      cap(
        'Which comes first, larva or pupa? Avadhi keeps larvae in one jar and watches every day. The larvae turn into pupae. So the larva comes first.',
        'पहले लार्वा आता है या प्यूपा? अवधि लार्वा को अलग पात्र में रखकर प्रतिदिन देखती है। लार्वा प्यूपा बन जाते हैं। अतः लार्वा पहले आता है।',
      ),
      d => {
        d.path([[90, 70], [94, 196], [226, 196], [230, 70]], { role: 'ink', stroke: 3 });
        waves(d, 93, 227, 90, { at: 0.2 });
        [120, 160, 200].forEach((x, i) => {
          glyph(d, larva, { at: [x, 140], size: 18, start: 0.4 + i * 0.1, hideAt: 2.4 });
          glyph(d, pupa, { at: [x, 140], size: 14, start: 2.4 + i * 0.1 });
        });
        label(d, [160, 54], cap('day 1: larvae', 'दिन 1: लार्वा'), { at: 0.5, hideAt: 2.4 });
        label(d, [160, 54], cap('later: pupae', 'बाद में: प्यूपा'), { at: 2.4 });
      },
      ['pupa', 'mosquito'],
      ck(
        cap('Larvae turn into pupae. Which stage comes first?', 'लार्वा प्यूपा में बदलते हैं। कौन-सी अवस्था पहले आती है?'),
        [cap('Larva', 'लार्वा'), cap('Pupa', 'प्यूपा')],
        MOSQUITO.stages[1]?.en ?? '',
        cap('What a larva changes into must come after it.', 'लार्वा जिसमें बदलता है, वह उसके बाद आता है।'),
      ),
    ),
    step(
      'cycle',
      cap(
        'A mosquito goes through 4 stages: egg, larva, pupa and adult. The female lays eggs on or near water, and the cycle goes on.',
        'मच्छर अपने जीवन-चक्र में 4 अवस्थाओं से गुजरता है— अंडा, लार्वा, प्यूपा और वयस्क। मादा जल पर या उसके पास अंडे देती है और चक्र चलता रहता है।',
      ),
      d => {
        lifeCycle(
          d,
          MOSQUITO.stages.map((s, i) => ({ draw: mosquitoStageDraw[i] ?? (() => undefined), label: cap(`${['I', 'II', 'III', 'IV'][i]} ${s.en}`, `${['I', 'II', 'III', 'IV'][i]} ${s.hi}`) })),
          { c: [160, 110], rx: 100, ry: 64, labelDy: 30 },
        );
      },
      ['mosquito', 'egg', 'pupa', 'life cycle'],
      ck(
        cap('How many stages are in a mosquito’s life?', 'मच्छर के जीवन में कितनी अवस्थाएँ होती हैं?'),
        [cap('3', '3'), cap('4', '4'), cap('5', '5')],
        String(MOSQUITO.stages.length),
        cap('Egg, larva, pupa and adult.', 'अंडा, लार्वा, प्यूपा और वयस्क।'),
      ),
    ),
    step(
      'adult',
      cap(
        `The adult comes out of the pupa, rests a little on the water, then flies away. It can live ${MOSQUITO.adultDays[0]} to ${MOSQUITO.adultDays[1]} days.`,
        `प्यूपा से निकला वयस्क मच्छर जल की सतह पर थोड़ा विश्राम करता है और फिर उड़ जाता है। वह ${MOSQUITO.adultDays[0]} से ${MOSQUITO.adultDays[1]} दिन जीवित रह सकता है।`,
      ),
      d => {
        waves(d, 40, 280, 160);
        glyph(d, pupa, { at: [110, 176], size: 14 });
        glyph(d, mosquito, { at: [130, 146], size: 22, start: 0.8, move: { at: 2, dur: 1.6, translate: [120, -90] } });
        label(d, [90, 216], cap('pupa', 'प्यूपा'), { at: 0.4 });
        label(d, [230, 120], cap('adult flies away', 'वयस्क उड़ जाता है'), { at: 3.2 });
      },
      ['mosquito', 'adult'],
    ),
    step(
      'silk',
      cap(
        'The silk moth also has 4 stages: egg, larva, pupa and adult. Before it becomes a pupa, the larva wraps itself in thread. This thread is used to make silk.',
        'रेशम कीट भी 4 अवस्थाओं से गुजरता है— अंडा, लार्वा, प्यूपा, वयस्क। प्यूपा बनने से पहले लार्वा अपने चारों ओर धागा लपेटता है। इससे रेशमी वस्त्र बनते हैं।',
      ),
      d => {
        d.path([[50, 120], [60, 112], [72, 124], [84, 112], [96, 124], [108, 116]], { role: 'ink', stroke: 5 });
        label(d, [80, 160], cap('larva', 'लार्वा'), { at: 0.3 });
        arrow(d, [124, 120], [164, 120], { at: 0.8 });
        glyph(d, cocoon, { at: [210, 120], size: 34, start: 1.2 });
        d.path([[250, 90], [280, 70], [290, 100]], { role: 'grid', stroke: 1.5, at: 1.8, dur: 1 });
        label(d, [210, 184], cap('thread around it', 'चारों ओर धागा'), { at: 1.6 });
      },
      ['silk', 'insect', 'pupa'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.5.2 Frog.

const frogStageDraw: Array<(d: Draw, at: Pt, t: number) => void> = [
  (d, at, t) => glyph(d, frogSpawn, { at, size: 15, start: t }),
  (d, at, t) => glyph(d, frogEmbryo, { at, size: 13, start: t }),
  (d, at, t) => glyph(d, tadpole(false), { at, size: 17, start: t }),
  (d, at, t) => glyph(d, tadpole(true), { at, size: 17, start: t }),
  (d, at, t) => glyph(d, frog(true), { at, size: 16, start: t }),
  (d, at, t) => glyph(d, frog(false), { at, size: 20, start: t }),
];

const frogCycle: Lesson = {
  id: 'science-ch10-frog-cycle',
  section: 'frog',
  title: cap('From frogspawn to frog', 'जलांडक से मेंढक तक'),
  steps: [
    step(
      'pond',
      cap(
        'In the rainy season, watch a shallow pond from a distance. A white jelly on the water is a mass of frog eggs, called frogspawn.',
        'बारिश में उथले तालाब को थोड़ी दूरी से देखो। जल पर सफेद जेली जैसा पदार्थ मेंढक के अंडों का समूह है, जिसे जलांडक कहते हैं।',
      ),
      d => {
        ground(d, 196);
        d.path([[120, 196], [140, 176], [270, 176], [292, 196]], { role: 'primary', stroke: 2.5 });
        waves(d, 150, 262, 182, { at: 0.3 });
        glyph(d, frogSpawn, { at: [200, 160], size: 18, start: 1 });
        person(d, { at: [50, 196], pose: 'point', look: 'girl', height: 100, start: 0.4 });
        label(d, [200, 120], cap('frogspawn', 'जलांडक'), { at: 1.6 });
      },
      ['frog', 'egg', 'season'],
    ),
    step(
      'cycle',
      cap(
        'Stage I: frogspawn, then embryo. Stage II: tadpole with a tail, then with back legs. Stage III: froglet. Stage IV: adult frog.',
        'अवस्था I— जलांडक, फिर भ्रूण। अवस्था II— पूँछ वाला टैडपोल, फिर पैरों वाला टैडपोल। अवस्था III— मंडूकक। अवस्था IV— वयस्क मेंढक।',
      ),
      d => {
        lifeCycle(
          d,
          FROG.map((s, i) => ({ draw: frogStageDraw[i] ?? (() => undefined), label: s.name })),
          { c: [160, 112], rx: 112, ry: 70, labelDy: 26, size: 12, every: 0.9 },
        );
      },
      ['frog', 'tadpole', 'life cycle', 'metamorphosis'],
    ),
    step(
      'time',
      cap(
        `Frogspawn on day 1. A tadpole with a tail by day 7–10. Back legs by week 8–10. A froglet at week ${FROG[4]?.week}. An adult frog at week ${FROG[5]?.week}.`,
        `दिन 1 पर जलांडक। दिन 7–10 तक पूँछ वाला टैडपोल। सप्ताह 8–10 में पिछले पैर। सप्ताह ${FROG[4]?.week} में मंडूकक। सप्ताह ${FROG[5]?.week} में वयस्क मेंढक।`,
      ),
      d => {
        const x0 = 40;
        const x1 = 284;
        const last = FROG[FROG.length - 1]?.week ?? 14;
        const xAt = (w: number) => x0 + ((x1 - x0) * w) / last;
        d.line([x0, 150], [x1, 150], { role: 'ink', stroke: 2.5 });
        for (let w = 0; w <= last; w += 2) {
          d.line([xAt(w), 146], [xAt(w), 154], { role: 'ink', stroke: 2, at: 0.2 });
          d.text([xAt(w), 172], String(w), { size: 12, at: 0.2 });
        }
        label(d, [160, 200], cap('weeks', 'सप्ताह'), { at: 0.3 });
        const show = [0, 2, 3, 4, 5];
        show.forEach((k, i) => {
          const s = FROG[k];
          if (!s) {
            return;
          }
          const x = xAt(s.week);
          const y = i % 2 === 0 ? 112 : 68;
          d.line([x, 146], [x, y + 16], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 + i * 0.6 });
          frogStageDraw[k]?.(d, [Math.max(54, Math.min(268, x)), y], 0.6 + i * 0.6);
        });
      },
      ['frog', 'tadpole', 'month'],
      ck(
        cap('Which stage comes just before the adult frog?', 'वयस्क मेंढक से ठीक पहले कौन-सी अवस्था आती है?'),
        [cap('Frogspawn', 'जलांडक'), cap('Froglet', 'मंडूकक'), cap('Embryo', 'भ्रूण')],
        FROG[FROG.length - 2]?.name.en ?? '',
        cap('A froglet looks like a small frog and still has a tail.', 'मंडूकक छोटे मेंढक जैसा दिखता है और उसकी पूँछ अभी बची होती है।'),
      ),
    ),
    step(
      'water-land',
      cap(
        'The tail helps a tadpole swim. A froglet begins to spend time on land. The adult frog has no tail and lives in water and on land.',
        'पूँछ टैडपोल को जल में तैरने में मदद करती है। मंडूकक कुछ समय थल पर बिताने लगता है। वयस्क मेंढक की पूँछ नहीं होती, वह जल और थल दोनों में रहता है।',
      ),
      d => {
        d.path([[20, 150], [150, 150], [176, 120], [300, 120]], { role: 'ink', stroke: 2.5 });
        waves(d, 26, 146, 160, { at: 0.2 });
        waves(d, 26, 146, 186, { at: 0.3 });
        glyph(d, tadpole(false), { at: [60, 176], size: 18, start: 0.6, move: { at: 1, dur: 1.4, translate: [40, 0] } });
        glyph(d, frog(true), { at: [160, 128], size: 16, start: 1.6 });
        glyph(d, frog(false), { at: [250, 104], size: 22, start: 2.4 });
        label(d, [80, 216], cap('water', 'जल'), { at: 0.4 });
        label(d, [250, 160], cap('land', 'थल'), { at: 0.4 });
      },
      ['frog', 'tadpole', 'habitat'],
      ck(
        cap('Where does an adult frog live?', 'वयस्क मेंढक कहाँ रहता है?'),
        [cap('Only in water', 'केवल जल में'), cap('In water and on land', 'जल और थल दोनों में'), cap('Only in trees', 'केवल पेड़ों पर')],
        'In water and on land',
        cap('Strong legs let the adult jump onto land; it also lives in water.', 'मजबूत पैरों से वह थल पर कूद आता है; वह जल में भी रहता है।'),
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  subject: 'science',
  number: 10,
  topicId: 'class6.science.10',
  title: { en: 'Living Creatures: Exploring their Characteristics', hi: 'सजीव — विशेषताओं का अन्वेषण' },
  sections: SECTIONS_10,
  lessons: [
    snailShell,
    livingOrNot,
    movement,
    growthFood,
    breathing,
    excretion,
    stimulus,
    reproduction,
    fourPotsLesson,
    whySprout,
    rootShoot,
    plantCycle,
    stillWater,
    mosquitoCycle,
    frogCycle,
  ],
};
