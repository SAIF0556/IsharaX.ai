/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 3: The Mystery of Food (भोजन का रहस्य).
 * Book: Our Wondrous World, eeev103.pdf / ehev103.pdf. Lesson ids start with `c5-evs-ch3-`.
 * Test: __tests__/lineart/class5/evs/chapter3.test.ts.
 *
 * Detective Disha solves food mysteries. Book order: the forgotten tiffin, microbes and mould, what microbes need, saving
 * food (drying, oil, cold, butter to ghee, salt, sugar, spices, cans), good microbes (idli, curd, fermented rice),
 * seasonal fruit, teeth and chewing, caring for teeth, choking, and the final discovery.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { gasStove } from '@/lineart/gen/science/ch3-food';
import { flame, steam } from '@/lineart/gen/science/ch7-9-lab';
import { matka, snowflake, steelPot } from '@/lineart/gen/science/ch8-water';
import {
  arrow,
  ask,
  badge,
  bread,
  cap,
  cavityTooth,
  cross,
  fridge,
  idlis,
  label,
  lychee,
  mango,
  microbe,
  microscope,
  oval,
  panel,
  redChilli,
  speech,
  tick,
  tin,
  tomatoSlice,
  toothShape,
  toothbrush,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 40: the uttapam sat in the tiffin from Friday to Monday. */
export const TIFFIN_DAYS = 3;
/** Page 42: the bread spoiled in two days; Paati's oily pickle was two months old and still good. */
export const BREAD_DAYS = 2;
export const PICKLE_MONTHS = 2;

/** Page 43 (Finding #2): what microbes need to grow. Take away one and they stop. */
export const NEEDS = [cap('Moisture', 'नमी'), cap('Air', 'वायु'), cap('Warmth', 'सही तापमान')] as const;

/** Ways to save food and which need each one takes away (index into NEEDS). */
export const METHODS = [
  { name: cap('Drying in the sun', 'धूप में सुखाना'), removes: 0 },
  { name: cap('Covering with oil', 'तेल डालना'), removes: 1 },
  { name: cap('Keeping cold', 'ठंडा रखना'), removes: 2 },
  { name: cap('Airtight cans', 'हवाबंद डिब्बे'), removes: 1 },
] as const;

/** Page 46: butter to ghee, four steps. */
export const GHEE_STEPS = [
  cap('Heat the butter', 'मक्खन गरम करो'),
  cap('Water separates', 'पानी अलग होता है'),
  cap('Water goes off as steam', 'पानी भाप बनकर उड़ता है'),
  cap('Ghee is ready', 'घी तैयार है'),
] as const;

/** Page 51: four kinds of teeth and what each does, front to back. */
export const TEETH = [
  { kind: 'incisor', name: cap('Incisors', 'कृंतक'), job: cap('cut', 'काटना') },
  { kind: 'canine', name: cap('Canines', 'रदनक'), job: cap('tear', 'फाड़ना') },
  { kind: 'premolar', name: cap('Premolars', 'अग्रचर्वणक'), job: cap('crush', 'कुचलना') },
  { kind: 'molar', name: cap('Molars', 'चर्वणक'), job: cap('grind', 'पीसना') },
] as const;

/** Let us reflect 4 (page 54): food, the way it is kept, and what it becomes. */
export const PRODUCTS = [
  { item: cap('Roti', 'रोटी'), way: cap('Drying', 'सुखाना'), product: cap('Khakhra', 'खाखरा') },
  { item: cap('Mango', 'आम'), way: cap('Drying', 'सुखाना'), product: cap('Aam papad', 'आम पापड़') },
  { item: cap('Chillies', 'मिर्च'), way: cap('Drying', 'सुखाना'), product: cap('Chilli powder', 'मिर्च पाउडर') },
  { item: cap('Lemon', 'नींबू'), way: cap('Pickling', 'अचार बनाना'), product: cap('Lemon pickle', 'नींबू का अचार') },
  { item: cap('Butter', 'मक्खन'), way: cap('Heating', 'गरम करना'), product: cap('Ghee', 'घी') },
  { item: cap('Juice', 'जूस'), way: cap('Canning', 'डिब्बाबंदी'), product: cap('Canned juice', 'डिब्बाबंद जूस') },
] as const;

const SECTIONS: Section[] = [
  { id: 'spoil', title: cap('Food spoilage', 'भोजन का ख़राब होना'), ref: '3' },
  { id: 'save', title: cap('Saving food', 'खाद्य संरक्षण'), ref: '3' },
  { id: 'pride', title: cap('My food, my pride', 'मेरा भोजन, मेरा गौरव'), ref: '3' },
  { id: 'chew', title: cap('Chew right!', 'ठीक से चबाइए!'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A tiffin box seen from the front, base on y; `open` lifts the lid. */
function tiffin(d: Draw, x: number, y: number, w: number, open: boolean, at = d.t): void {
  d.rect([x - w / 2, y - w * 0.45], [x + w / 2, y], { stroke: 3, at });
  if (open) d.path([[x - w / 2, y - w * 0.45], [x - w / 2 - 6, y - w * 0.95], [x + w / 2 - 6, y - w * 0.95], [x + w / 2, y - w * 0.45]], { stroke: 2.5, at });
  else d.rect([x - w / 2 - 3, y - w * 0.55], [x + w / 2 + 3, y - w * 0.45], { stroke: 2.5, at });
}

/** A patch of mould: a fuzzy cluster of small rings with hairs. Shape, not colour, marks it. */
function mouldPatch(d: Draw, c: Pt, r: number, at = d.t): void {
  ([[0, 0], [r * 0.7, -r * 0.3], [-r * 0.6, -r * 0.4], [r * 0.2, r * 0.6], [-r * 0.5, r * 0.4]] as Pt[]).forEach(([dx, dy], i) =>
    d.circle([c[0] + dx, c[1] + dy], r * 0.45, { role: 'ink', fill: 'grid', fillOpacity: 0.8, stroke: 1.5, at: at + i * 0.05 }),
  );
  [0, 72, 144, 216, 288].forEach(a => {
    const t = (a * Math.PI) / 180;
    d.line([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)], [c[0] + r * 1.4 * Math.cos(t), c[1] + r * 1.4 * Math.sin(t)], { stroke: 1, at: at + 0.3 });
  });
}

/** An uttapam (thick round dosa with vegetable bits), seen from above. */
function uttapam(d: Draw, c: Pt, r: number, spoiled: boolean, at = d.t): void {
  d.poly(oval(c, r, r * 0.45, 20), { fill: 'tint', fillOpacity: 0.6, stroke: 2.5, at });
  ([[-0.4, -0.1], [0.3, 0.15], [0.1, -0.2], [-0.1, 0.2], [0.5, -0.1]] as Pt[]).forEach(([dx, dy]) => d.circle([c[0] + dx * r, c[1] + dy * r], 2, { role: 'primary', fill: 'primary', fillOpacity: 1, noStroke: true, at }));
  if (spoiled) {
    mouldPatch(d, [c[0] - r * 0.35, c[1]], r * 0.18, at + 0.6);
    mouldPatch(d, [c[0] + r * 0.4, c[1] + r * 0.05], r * 0.14, at + 0.9);
  }
}

/** Wavy lines rising from food: a bad smell. */
function smell(d: Draw, x: number, y: number, at = d.t): void {
  [-16, 0, 16].forEach((dx, i) => d.path([[x + dx, y], [x + dx + 5, y - 10], [x + dx - 3, y - 20], [x + dx + 4, y - 30]], { role: 'grid', stroke: 2, at: at + i * 0.1 }));
}

/** A jar, base on y: `pickle` has mango pieces, `oil` adds a thick layer on top, `ghee` fills it with ghee. */
function jar(d: Draw, x: number, y: number, w: number, h: number, oil: boolean, at = d.t, fill: 'pickle' | 'ghee' = 'pickle'): void {
  d.path([[x - w / 2 + 6, y - h], [x - w / 2, y - h + 14], [x - w / 2, y - 6], [x - w / 2 + 6, y], [x + w / 2 - 6, y], [x + w / 2, y - 6], [x + w / 2, y - h + 14], [x + w / 2 - 6, y - h]], { stroke: 3, at });
  d.rect([x - w / 2 + 2, y - h - 10], [x + w / 2 - 2, y - h], { stroke: 2.5, at });
  if (fill === 'ghee') {
    d.rect([x - w / 2 + 3, y - h + 30], [x + w / 2 - 3, y - 3], { role: 'accent', fill: 'accent', fillOpacity: 0.25, noStroke: true, at: at + 0.2 });
    return;
  }
  for (let i = 0; i < 6; i++) {
    const px = x - w / 2 + 12 + (i % 3) * ((w - 24) / 2);
    const py = y - 14 - Math.floor(i / 3) * 22;
    d.poly([[px - 7, py], [px, py - 8], [px + 8, py - 2], [px + 2, py + 6]], { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, at: at + 0.2 });
  }
  if (oil) {
    d.rect([x - w / 2 + 3, y - h + 14], [x + w / 2 - 3, y - h + 30], { role: 'accent', fill: 'accent', fillOpacity: 0.3, noStroke: true, at: at + 0.6 });
    d.line([x - w / 2 + 3, y - h + 30], [x + w / 2 - 3, y - h + 30], { role: 'accent', stroke: 2, at: at + 0.6 });
  }
}

/** A few microbes scattered around a point. */
function microbes(d: Draw, c: Pt, spread: number, n: number, size: number, at = d.t): void {
  for (let i = 0; i < n; i++) {
    const a = i * 2.4;
    const r = spread * (0.3 + ((i * 37) % 70) / 100);
    glyph(d, microbe, { at: [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], size, rotate: (i * 47) % 180, start: at + i * 0.08 });
  }
}

/** A magnifier ring with microbes inside, joined to a point by two lines. */
function zoom(d: Draw, from: Pt, c: Pt, r: number, at = d.t): void {
  d.line(from, [c[0] - r * 0.7, c[1] + r * 0.7], { role: 'grid', stroke: 1.5, dash: true, at });
  d.circle(c, r, { stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at });
  microbes(d, c, r * 0.6, 6, r * 0.22, at + 0.3);
}

// ---------------------------------------------------------------------------------------------------
// Food spoilage

const tiffinMystery: Lesson = {
  id: 'c5-evs-ch3-tiffin',
  section: 'spoil',
  title: cap('The forgotten tiffin', 'भूला हुआ टिफ़िन'),
  steps: [
    step(
      'found',
      cap('Disha left her tiffin at school on Friday. On Monday she found it. Inside was her uttapam, three days old.', 'दिशा शुक्रवार को अपना टिफ़िन विद्यालय में भूल गई। सोमवार को उसे वह मिला। उसमें तीन दिन पुराना उत्तपम था।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'girl', height: 110 });
        tiffin(d, 200, 196, 70, false, 0.6);
        label(d, [200, 70], cap('Friday', 'शुक्रवार'), { at: 0.8 });
        arrow(d, [234, 64], [270, 64], { at: 1 });
        label(d, [290, 90], cap('Monday', 'सोमवार'), { at: 1.2, size: 13 });
      },
      ['tiffin', 'lunch'],
    ),
    step(
      'patches',
      cap('When she opened the box, it smelled bad. The uttapam had coloured patches on it. The food had spoiled.', 'डिब्बा खोलते ही बदबू आई। उत्तपम पर रंगीन धब्बे थे। भोजन ख़राब हो गया था।'),
      d => {
        tiffin(d, 160, 190, 150, true, 0);
        uttapam(d, [160, 168], 56, true, 0.4);
        smell(d, 160, 136, 1.2);
        label(d, [270, 120], cap('Patches', 'धब्बे'), { size: 13, at: 1 });
        arrow(d, [250, 128], [190, 160], { at: 1 });
      },
      ['smell', 'food'],
      ask(
        cap('How many days was the uttapam left in the tiffin?', 'उत्तपम टिफ़िन में कितने दिन पड़ा रहा?'),
        cap(`${TIFFIN_DAYS} days`, `${TIFFIN_DAYS} दिन`),
        [cap('1 day', '1 दिन'), cap('10 days', '10 दिन')],
        cap('From Friday to Monday is three days.', 'शुक्रवार से सोमवार तक तीन दिन होते हैं।'),
        1,
      ),
    ),
  ],
};

const tinyLife: Lesson = {
  id: 'c5-evs-ch3-microbes',
  section: 'spoil',
  title: cap('Tiny living things', 'नन्हे सजीव'),
  steps: [
    step(
      'mould',
      cap('Her brother explained: the patches are mould. A patch of mould is made of thousands of tiny living things called microbes.', 'उसके भाई ने बताया: ये धब्बे फफूँद हैं। फफूँद का एक धब्बा हज़ारों नन्हे सजीवों से बनता है, जिन्हें सूक्ष्मजीव कहते हैं।'),
      d => {
        uttapam(d, [90, 160], 60, true, 0);
        zoom(d, [70, 156], [220, 90], 60, 0.8);
        label(d, [220, 172], cap('Microbes', 'सूक्ष्मजीव'), { at: 1.4 });
      },
      ['microbe', 'food'],
    ),
    step(
      'microscope',
      cap('Microbes are smaller than lice. We need a microscope to see them.', 'सूक्ष्मजीव जूँ से भी छोटे हैं। इन्हें देखने के लिए सूक्ष्मदर्शी चाहिए।'),
      d => {
        glyph(d, microscope, { at: [90, 196], size: 70, standing: true });
        label(d, [90, 220], cap('Microscope', 'सूक्ष्मदर्शी'), { size: 13, at: 0.3 });
        zoom(d, [110, 60], [230, 100], 62, 0.6);
      },
      ['microscope', 'microbe'],
    ),
    step(
      'everywhere',
      cap('Microbes are all around us: in soil, water and air, on plants and animals, and even inside our bodies.', 'सूक्ष्मजीव हमारे चारों ओर हैं: मिट्टी, पानी और हवा में, पौधों और जंतुओं पर, और हमारे शरीर के अंदर भी।'),
      d => {
        const spots: [Bi, (c: Pt, at: number) => void][] = [
          [cap('Soil', 'मिट्टी'), (c, at) => d.rect([c[0] - 28, c[1] - 6], [c[0] + 28, c[1] + 16], { role: 'ink', fill: 'grid', fillOpacity: 0.4, stroke: 2, at })],
          [cap('Water', 'पानी'), (c, at) => thing(d, 'drop', { at: c, size: 18, start: at })],
          [cap('Plants', 'पौधे'), (c, at) => thing(d, 'leaf', { at: c, size: 20, start: at })],
          [cap('Inside us', 'हमारे अंदर'), (c, at) => person(d, { at: [c[0], c[1] + 26], look: 'boy', height: 60, start: at })],
        ];
        spots.forEach(([name, draw], i) => {
          const c: Pt = [46 + i * 76, 110];
          draw(c, i * 0.4);
          glyph(d, microbe, { at: [c[0] + 18, c[1] - 26], size: 9, start: i * 0.4 + 0.2 });
          label(d, [c[0], 170], name, { size: 13, at: i * 0.4 + 0.2 });
        });
      },
      ['microbe', 'soil', 'water', 'air'],
      ask(
        cap('Where can microbes be found?', 'सूक्ष्मजीव कहाँ मिलते हैं?'),
        cap('Almost everywhere', 'लगभग हर जगह'),
        [cap('Only in old food', 'केवल पुराने भोजन में'), cap('Only in water', 'केवल पानी में')],
        cap('They live in soil, water, air, plants, animals and inside us.', 'वे मिट्टी, पानी, हवा, पौधों, जंतुओं और हमारे अंदर रहते हैं।'),
        0,
      ),
    ),
  ],
};

const needs: Lesson = {
  id: 'c5-evs-ch3-needs',
  section: 'spoil',
  title: cap('What microbes need', 'सूक्ष्मजीवों को क्या चाहिए'),
  steps: [
    step(
      'bread-pickle',
      cap(`Bread left out for ${BREAD_DAYS} days grew patches. But Paati's pickle, made ${PICKLE_MONTHS} months ago, was still tasty. It was covered with oil.`, `${BREAD_DAYS} दिन बाहर रखी ब्रेड पर धब्बे आ गए। पर ${PICKLE_MONTHS} महीने पहले बना पाटी का अचार अब भी स्वादिष्ट था। वह तेल में डूबा था।`),
      d => {
        panel(d, [16, 24], [156, 190]);
        glyph(d, bread, { at: [86, 110], size: 50 });
        mouldPatch(d, [72, 104], 9, 0.6);
        mouldPatch(d, [100, 130], 7, 0.8);
        cross(d, [130, 50], { at: 1 });
        label(d, [86, 214], cap(`Bread, ${BREAD_DAYS} days`, `ब्रेड, ${BREAD_DAYS} दिन`), { size: 13, at: 0.4 });
        panel(d, [164, 24], [304, 190], { at: 1.2 });
        jar(d, 234, 176, 80, 120, true, 1.2);
        tick(d, [286, 50], { at: 2 });
        label(d, [234, 214], cap(`Pickle, ${PICKLE_MONTHS} months`, `अचार, ${PICKLE_MONTHS} महीने`), { size: 13, at: 1.6 });
      },
      ['bread', 'pickle', 'oil'],
    ),
    step(
      'three',
      cap('Microbes need three things to grow: moisture, air and the right warmth.', 'सूक्ष्मजीवों को बढ़ने के लिए तीन चीज़ें चाहिए: नमी, हवा और सही तापमान।'),
      d => {
        glyph(d, microbe, { at: [160, 60], size: 30 });
        thing(d, 'drop', { at: [60, 150], size: 24, start: 0.4 });
        [0, 1, 2].forEach(i => d.path([[136 + i * 4, 140 + i * 12], [156, 134 + i * 12], [172, 146 + i * 12], [188 - i * 4, 140 + i * 12]], { role: 'primary', stroke: 2.5, at: 0.8 + i * 0.1 }));
        thing(d, 'thermometer', { at: [260, 150], size: 30, start: 1.2 });
        NEEDS.forEach((n, i) => label(d, [60 + i * 100, 204], n, { at: 0.4 + i * 0.4 }));
        [60, 160, 260].forEach((x, i) => arrow(d, [x, 120], [160 + (x - 160) * 0.3, 84], { at: 0.5 + i * 0.4 }));
      },
      ['moisture', 'air', 'temperature', 'microbe'],
      ask(
        cap('What do microbes need to grow?', 'सूक्ष्मजीवों को बढ़ने के लिए क्या चाहिए?'),
        cap('Moisture, air, warmth', 'नमी, हवा, सही तापमान'),
        [cap('Only sunlight', 'केवल धूप'), cap('Only salt', 'केवल नमक')],
        cap('With moisture, air and the right warmth, microbes grow fast.', 'नमी, हवा और सही तापमान मिलने पर सूक्ष्मजीव तेज़ी से बढ़ते हैं।'),
        2,
      ),
    ),
    step(
      'remove',
      cap('Take away even one of the three, and microbes stop growing. Every way of saving food uses this idea.', 'तीन में से एक भी चीज़ हटा दो, तो सूक्ष्मजीव बढ़ना बंद कर देते हैं। भोजन बचाने का हर तरीका इसी बात पर टिका है।'),
      d => {
        NEEDS.forEach((n, i) => {
          const x = 60 + i * 100;
          d.rect([x - 40, 70], [x + 40, 110], { stroke: 2.5, at: i * 0.2 });
          label(d, [x, 96], n, { size: 13, at: i * 0.2 });
        });
        cross(d, [60, 60], { at: 1 });
        d.line([24, 90], [96, 90], { role: 'accent', stroke: 3, at: 1 });
        glyph(d, microbe, { at: [160, 170], size: 26, start: 1.4, dash: true });
        label(d, [160, 214], cap('Microbes stop', 'सूक्ष्मजीव रुक गए'), { at: 1.6 });
      },
      ['microbe', 'food'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Saving food

const drying: Lesson = {
  id: 'c5-evs-ch3-drying',
  section: 'save',
  title: cap('Drying in the sun', 'धूप में सुखाना'),
  steps: [
    step(
      'chillies',
      cap('Amma and Appa spread red chillies on a mat in the sun. Later they grind them into chilli powder that lasts all year.', 'अम्मा और अप्पा ने लाल मिर्चें चटाई पर धूप में फैलाईं। बाद में वे इन्हें पीसकर मिर्च पाउडर बनाते हैं, जो पूरे साल चलता है।'),
      d => {
        thing(d, 'sun', { at: [270, 40], size: 22 });
        d.poly([[40, 180], [280, 180], [260, 150], [60, 150]], { role: 'ink', fill: 'tint', fillOpacity: 0.5, stroke: 2.5 });
        for (let i = 0; i < 8; i++) glyph(d, redChilli, { at: [90 + (i % 4) * 46, 158 + Math.floor(i / 4) * 14], size: 18, rotate: (i * 37) % 60 - 30, start: 0.3 + i * 0.06 });
        label(d, [160, 210], cap('Chillies drying', 'सूखती मिर्चें'), { at: 1 });
      },
      ['chilli', 'sun', 'dry'],
    ),
    step(
      'why',
      cap('The sun takes the moisture out of the chillies. Without moisture, microbes cannot grow.', 'धूप मिर्चों की नमी निकाल देती है। नमी के बिना सूक्ष्मजीव नहीं बढ़ सकते।'),
      d => {
        glyph(d, redChilli, { at: [100, 130], size: 50 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [90 + i * 20, 90], size: 7, start: 0.3, move: { at: 0.4 + i * 0.1, dur: 1, translate: [0, -60] }, hideAt: 1.5 + i * 0.1 }));
        thing(d, 'sun', { at: [100, 30], size: 16 });
        glyph(d, microbe, { at: [240, 120], size: 30, start: 1.6 });
        cross(d, [240, 120], { at: 2, size: 18 });
        label(d, [240, 180], cap('No moisture', 'नमी नहीं'), { at: 2 });
      },
      ['moisture', 'dry', 'microbe'],
      ask(
        cap('Why do dried chillies not spoil?', 'सूखी मिर्चें ख़राब क्यों नहीं होतीं?'),
        cap('They have no moisture', 'उनमें नमी नहीं'),
        [cap('They are red', 'वे लाल हैं'), cap('They are spicy', 'वे तीखी हैं')],
        cap('Microbes need moisture. Drying takes it away.', 'सूक्ष्मजीवों को नमी चाहिए। सुखाने से नमी चली जाती है।'),
        1,
      ),
    ),
    step(
      'tomato',
      cap('Try it: put tomato slices on a tray by a sunny window. Look again after a few days. They shrink and dry up.', 'करके देखो: टमाटर के टुकड़े थाली में धूप वाली खिड़की के पास रखो। कुछ दिन बाद फिर देखो। वे सिकुड़कर सूख जाते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        [56, 116].forEach(x => glyph(d, tomatoSlice, { at: [x, 110], size: 26 }));
        label(d, [86, 214], cap('Day 1', 'पहला दिन'), { size: 13 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        [204, 264].forEach((x, i) => glyph(d, tomatoSlice, { at: [x, 110], size: 15, start: 1 + i * 0.1 }));
        label(d, [234, 214], cap('A few days later', 'कुछ दिन बाद'), { size: 13, at: 1 });
        thing(d, 'sun', { at: [286, 50], size: 12, start: 0.8 });
      },
      ['tomato', 'sun', 'dry'],
    ),
  ],
};

const pickle: Lesson = {
  id: 'c5-evs-ch3-pickle',
  section: 'save',
  title: cap('Oil keeps air out', 'तेल हवा को रोकता है'),
  steps: [
    step(
      'pour',
      cap('Paati pours mustard oil into a jar of green mango pickle, until the oil covers the pieces.', 'पाटी हरे आम के अचार वाले मर्तबान में सरसों का तेल डालती हैं, जब तक तेल टुकड़ों को ढक न ले।'),
      d => {
        jar(d, 160, 200, 100, 130, false, 0);
        d.path([[230, 40], [250, 50], [246, 60], [220, 54]], { stroke: 2.5, at: 0.5 });
        d.path([[222, 58], [190, 90], [180, 120]], { role: 'accent', stroke: 3, at: 0.8 });
        d.rect([113, 84], [207, 100], { role: 'accent', fill: 'accent', fillOpacity: 0.3, noStroke: true, at: 1.4 });
        label(d, [60, 90], cap('Oil', 'तेल'), { at: 1.6 });
        arrow(d, [76, 90], [108, 92], { at: 1.6 });
      },
      ['pickle', 'oil', 'mango'],
    ),
    step(
      'layer',
      cap('The oil makes a layer on top. Air cannot get to the pickle, so microbes cannot grow. Without oil, it could grow mould.', 'तेल ऊपर एक परत बना देता है। हवा अचार तक नहीं पहुँचती, इसलिए सूक्ष्मजीव नहीं बढ़ते। तेल के बिना उस पर फफूँद लग सकती है।'),
      d => {
        jar(d, 90, 190, 90, 120, true, 0);
        tick(d, [90, 40], { at: 0.6 });
        label(d, [90, 216], cap('With oil', 'तेल के साथ'), { size: 13, at: 0.6 });
        jar(d, 230, 190, 90, 120, false, 0.8);
        mouldPatch(d, [216, 130], 8, 1.4);
        mouldPatch(d, [246, 150], 7, 1.6);
        cross(d, [230, 40], { at: 1.8 });
        label(d, [230, 216], cap('No oil', 'बिना तेल'), { size: 13, at: 1.8 });
      },
      ['pickle', 'oil', 'air'],
      ask(
        cap('What does the oil on a pickle keep out?', 'अचार पर तेल किसे बाहर रखता है?'),
        cap('Air', 'हवा'),
        [cap('Sunlight', 'धूप'), cap('Salt', 'नमक')],
        cap('Microbes need air. The oil layer blocks it.', 'सूक्ष्मजीवों को हवा चाहिए। तेल की परत उसे रोक देती है।'),
        0,
      ),
    ),
  ],
};

const cold: Lesson = {
  id: 'c5-evs-ch3-cold',
  section: 'save',
  title: cap('Keeping food cold', 'भोजन को ठंडा रखना'),
  steps: [
    step(
      'fridge',
      cap('Disha opens the fridge. Inside are milk, vegetables, butter and a cake. It is very cold in there.', 'दिशा फ्रिज खोलती है। अंदर दूध, सब्ज़ियाँ, मक्खन और केक हैं। अंदर बहुत ठंड है।'),
      d => {
        glyph(d, fridge, { at: [110, 200], size: 90, standing: true });
        thing(d, 'bottle', { at: [86, 158], size: 16, start: 0.6 });
        thing(d, 'carrot', { at: [126, 170], size: 16, rotate: 80, start: 0.8 });
        d.rect([90, 118], [130, 132], { stroke: 2, at: 1 });
        label(d, [240, 80], cap('Milk, vegetables, butter', 'दूध, सब्ज़ियाँ, मक्खन'), { size: 13, at: 1.2 });
        thing(d, 'thermometer', { at: [240, 150], size: 30, start: 1.4 });
        label(d, [240, 206], cap('Cold', 'ठंडा'), { at: 1.6 });
      },
      ['cold', 'milk', 'butter'],
    ),
    step(
      'slow',
      cap('Cold slows microbes down. So food in the fridge stays fresh for longer than food left out.', 'ठंड सूक्ष्मजीवों को धीमा कर देती है। इसलिए फ्रिज का भोजन बाहर रखे भोजन से ज़्यादा दिन ताज़ा रहता है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        microbes(d, [86, 110], 50, 9, 14, 0);
        thing(d, 'sun', { at: [134, 54], size: 12 });
        label(d, [86, 214], cap('Warm: grow fast', 'गरम: तेज़ बढ़ते'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        microbes(d, [234, 110], 30, 2, 14, 1);
        snowflake(d, [282, 54], 10, { at: 1 });
        label(d, [234, 214], cap('Cold: grow slowly', 'ठंडा: धीरे बढ़ते'), { size: 13, at: 1.2 });
      },
      ['cold', 'microbe', 'temperature'],
      ask(
        cap('Why do we keep milk in the fridge?', 'हम दूध फ्रिज में क्यों रखते हैं?'),
        cap('Cold slows microbes', 'ठंड सूक्ष्मजीवों को धीमा करती है'),
        [cap('To make it sweet', 'उसे मीठा करने के लिए'), cap('To dry it', 'उसे सुखाने के लिए')],
        cap('Milk stays fresh longer when microbes grow slowly.', 'सूक्ष्मजीव धीरे बढ़ें तो दूध ज़्यादा दिन ताज़ा रहता है।'),
        0,
      ),
    ),
    step(
      'matka',
      cap('A clay pot, the matka, also keeps drinking water cool.', 'मिट्टी का मटका भी पीने के पानी को ठंडा रखता है।'),
      d => {
        ground(d);
        matka(d, 160, 196, 110);
        label(d, [160, 216], cap('Matka', 'मटका'), { at: 0.5 });
      },
      ['water', 'cold'],
    ),
  ],
};

const ghee: Lesson = {
  id: 'c5-evs-ch3-ghee',
  section: 'save',
  title: cap('From butter to ghee', 'मक्खन से घी'),
  steps: [
    step(
      'heat',
      cap('Step 1: heat butter in a pan on the stove.', 'चरण 1: चूल्हे पर बर्तन में मक्खन गरम करो।'),
      d => {
        badge(d, [30, 30], 1);
        glyph(d, gasStove, { at: [160, 170], size: 70 });
        steelPot(d, 160, 140, 90, 40, { at: 0.3 });
        d.rect([130, 118], [190, 136], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2, at: 0.6 });
        label(d, [260, 110], GHEE_STEPS[0], { size: 13, at: 0.8 });
      },
      ['butter', 'heat'],
    ),
    step(
      'separate',
      cap('Step 2: the butter melts, and the water inside it separates out.', 'चरण 2: मक्खन पिघलता है, और उसके अंदर का पानी अलग हो जाता है।'),
      d => {
        badge(d, [30, 30], 2);
        steelPot(d, 160, 170, 120, 70);
        flame(d, [160, 196], 14);
        d.rect([104, 112], [216, 140], { role: 'accent', fill: 'accent', fillOpacity: 0.3, noStroke: true, at: 0.4 });
        d.rect([104, 140], [216, 166], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.8 });
        label(d, [260, 124], cap('Fat', 'वसा'), { size: 13, at: 0.6 });
        label(d, [260, 156], cap('Water', 'पानी'), { size: 13, at: 1 });
      },
      ['butter', 'water'],
    ),
    step(
      'steam',
      cap('Step 3: keep heating. The water turns to steam and goes off into the air.', 'चरण 3: गरम करते रहो। पानी भाप बनकर हवा में उड़ जाता है।'),
      d => {
        badge(d, [30, 30], 3);
        steelPot(d, 160, 170, 120, 70);
        flame(d, [160, 196], 14);
        d.rect([104, 130], [216, 166], { role: 'accent', fill: 'accent', fillOpacity: 0.3, noStroke: true });
        steam(d, [160, 90], { n: 3, gap: 26, h: 50, at: 0.4 });
        label(d, [260, 60], cap('Steam', 'भाप'), { size: 13, at: 0.8 });
      },
      ['heat', 'water'],
    ),
    step(
      'ready',
      cap('Step 4: ghee is ready. It has almost no water left, so microbes cannot grow. Butter still has water, so it needs the fridge.', 'चरण 4: घी तैयार है। इसमें लगभग पानी नहीं बचता, इसलिए सूक्ष्मजीव नहीं बढ़ते। मक्खन में पानी होता है, इसलिए उसे फ्रिज चाहिए।'),
      d => {
        badge(d, [30, 30], 4);
        jar(d, 100, 190, 80, 100, false, 0, 'ghee');
        label(d, [100, 216], cap('Ghee', 'घी'), { at: 0.3 });
        tick(d, [100, 60], { at: 0.5 });
        glyph(d, fridge, { at: [230, 200], size: 70, standing: true, start: 0.8 });
        d.rect([210, 160], [250, 176], { stroke: 2, at: 1 });
        label(d, [230, 220], cap('Butter', 'मक्खन'), { size: 13, at: 1.1 });
      },
      ['butter', 'cold', 'microbe'],
      ask(
        cap('Why can ghee stay out of the fridge?', 'घी फ्रिज के बाहर क्यों रह सकता है?'),
        cap('It has almost no water', 'उसमें लगभग पानी नहीं'),
        [cap('It is yellow', 'वह पीला है'), cap('It is in a jar', 'वह मर्तबान में है')],
        cap('Heating drove the water out, and microbes need moisture.', 'गरम करने से पानी निकल गया, और सूक्ष्मजीवों को नमी चाहिए।'),
        2,
      ),
    ),
  ],
};

const moreWays: Lesson = {
  id: 'c5-evs-ch3-more-ways',
  section: 'save',
  title: cap('More ways to save food', 'भोजन बचाने के और तरीके'),
  steps: [
    step(
      'salt',
      cap('Salt, sugar and spices such as black pepper also stop food going bad. People have used them for ages, and still do.', 'नमक, चीनी और काली मिर्च जैसे मसाले भी भोजन को ख़राब होने से रोकते हैं। लोग इन्हें सदियों से काम में लेते आए हैं, और आज भी लेते हैं।'),
      d => {
        const jars: Bi[] = [cap('Salt', 'नमक'), cap('Sugar', 'चीनी'), cap('Pepper', 'काली मिर्च')];
        jars.forEach((name, i) => {
          const x = 70 + i * 90;
          d.rect([x - 26, 100], [x + 26, 170], { stroke: 2.5, at: i * 0.3 });
          d.rect([x - 22, 88], [x + 22, 100], { stroke: 2, at: i * 0.3 });
          for (let k = 0; k < 8; k++) d.circle([x - 16 + (k % 4) * 11, 150 + Math.floor(k / 4) * 9], i === 2 ? 3 : 1.5, { role: 'ink', fill: 'ink', fillOpacity: 1, noStroke: true, at: i * 0.3 + 0.2 });
          label(d, [x, 196], name, { size: 13, at: i * 0.3 + 0.2 });
        });
      },
      ['salt', 'sugar', 'pepper'],
    ),
    step(
      'cans',
      cap('Food factories seal food in airtight cans and packets. No air can get in, so microbes stay out.', 'खाद्य कारख़ाने भोजन को हवाबंद डिब्बों और पैकेटों में बंद करते हैं। हवा अंदर नहीं जा सकती, इसलिए सूक्ष्मजीव बाहर रहते हैं।'),
      d => {
        ground(d);
        [100, 160].forEach((x, i) => glyph(d, tin, { at: [x, 196], size: 34, standing: true, start: i * 0.3 }));
        d.rect([200, 120], [260, 196], { stroke: 2.5, at: 0.6 });
        d.path([[200, 130], [206, 124], [212, 130], [218, 124], [224, 130], [230, 124], [236, 130], [242, 124], [248, 130], [254, 124], [260, 130]], { stroke: 2, at: 0.6 });
        glyph(d, microbe, { at: [270, 70], size: 18, start: 1 });
        cross(d, [270, 70], { at: 1.3, size: 14 });
      },
      ['food', 'air', 'microbe'],
    ),
    step(
      'products',
      cap('Food can change into new things that last: roti into crisp khakhra, lemon into pickle, butter into ghee.', 'भोजन ऐसी नई चीज़ों में बदल सकता है जो टिकती हैं: रोटी से कुरकुरा खाखरा, नींबू से अचार, मक्खन से घी।'),
      d => {
        [PRODUCTS[0], PRODUCTS[3], PRODUCTS[4]].forEach((p, i) => {
          const y = 50 + i * 66;
          label(d, [64, y + 5], p.item, { at: i * 0.5 });
          arrow(d, [110, y], [200, y], { at: i * 0.5 + 0.2 });
          label(d, [155, y - 10], p.way, { size: 12, at: i * 0.5 + 0.2 });
          label(d, [256, y + 5], p.product, { at: i * 0.5 + 0.4 });
        });
      },
      ['food', 'pickle', 'lemon', 'butter'],
      ask(
        cap('Which way keeps juice safe for months?', 'कौन-सा तरीका जूस को महीनों सुरक्षित रखता है?'),
        cap('Sealing it in cans', 'डिब्बों में बंद करना'),
        [cap('Leaving it open', 'खुला छोड़ना'), cap('Putting it in the sun', 'धूप में रखना')],
        cap('A sealed can keeps air and microbes away from the juice.', 'बंद डिब्बा जूस से हवा और सूक्ष्मजीवों को दूर रखता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// My food, my pride

const goodMicrobes: Lesson = {
  id: 'c5-evs-ch3-good-microbes',
  section: 'pride',
  title: cap('Helpful microbes', 'सहायक सूक्ष्मजीव'),
  steps: [
    step(
      'idli',
      cap('Microbes from the air get into idli batter. They make it rise, so the idlis come out soft and fluffy.', 'हवा के सूक्ष्मजीव इडली के घोल में पहुँचते हैं। वे घोल को फुला देते हैं, इसलिए इडली नरम और फूली बनती है।'),
      d => {
        d.path([[50, 90], [56, 170], [124, 170], [130, 90]], { stroke: 3 });
        d.rect([56, 140], [124, 168], { role: 'accent', fill: 'accent', fillOpacity: 0.2, noStroke: true, hideAt: 1.2 });
        d.rect([56, 100], [124, 168], { role: 'accent', fill: 'accent', fillOpacity: 0.2, noStroke: true, at: 1.2 });
        label(d, [90, 196], cap('Batter rises', 'घोल फूलता है'), { size: 13, at: 1.4 });
        microbes(d, [90, 60], 30, 4, 10, 0.3);
        arrow(d, [90, 126], [90, 104], { at: 1.2 });
        arrow(d, [150, 130], [190, 130], { at: 1.6 });
        glyph(d, idlis, { at: [250, 130], size: 50, start: 1.8 });
        label(d, [250, 190], cap('Soft idlis', 'नरम इडली'), { at: 2 });
      },
      ['microbe', 'air', 'rice'],
    ),
    step(
      'curd',
      cap('Curd and buttermilk carry good microbes. They join the microbes in your stomach and help it digest food.', 'दही और छाछ में अच्छे सूक्ष्मजीव होते हैं। वे पेट के सूक्ष्मजीवों से मिलकर भोजन पचाने में मदद करते हैं।'),
      d => {
        thing(d, 'bowl', { at: [80, 130], size: 50 });
        d.path([[50, 120], [110, 120]], { role: 'grid', stroke: 2 });
        label(d, [80, 190], cap('Curd', 'दही'), { at: 0.3 });
        arrow(d, [130, 130], [180, 130], { at: 0.6 });
        d.poly(oval([240, 130], 46, 34), { stroke: 2.5, at: 0.8 });
        microbes(d, [240, 130], 24, 5, 10, 1);
        label(d, [240, 190], cap('Stomach', 'पेट'), { at: 1 });
      },
      ['curd', 'stomach', 'digestion'],
      ask(
        cap('What do the microbes in curd help with?', 'दही के सूक्ष्मजीव किसमें मदद करते हैं?'),
        cap('Digesting food', 'भोजन पचाने में'),
        [cap('Growing taller', 'लंबा होने में'), cap('Seeing better', 'अच्छा देखने में')],
        cap('They join the good microbes already in the stomach.', 'वे पेट में पहले से मौजूद अच्छे सूक्ष्मजीवों से मिल जाते हैं।'),
        2,
      ),
    ),
    step(
      'doctor',
      cap('Eating badly can upset the stomach. If it is serious, see a doctor for medicine.', 'ग़लत खान-पान से पेट ख़राब हो सकता है। तकलीफ़ ज़्यादा हो, तो दवा के लिए डॉक्टर को दिखाओ।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'boy', height: 100, pose: 'stand' });
        person(d, { at: [210, 196], look: 'adult', height: 120, facing: 'left', start: 0.6 });
        glyph(d, (p => p.line([[-0.2, -0.6], [0.2, -0.6], [0.2, -0.2], [0.6, -0.2], [0.6, 0.2], [0.2, 0.2], [0.2, 0.6], [-0.2, 0.6], [-0.2, 0.2], [-0.6, 0.2], [-0.6, -0.2], [-0.2, -0.2]], 'accent', 2.5, true)), { at: [270, 60], size: 20, start: 1 });
      },
      ['stomach', 'doctor', 'medicine'],
    ),
    step(
      'rice',
      cap('Pakhala and kanji are rice left to ferment, eaten in many states. This rice keeps the body cool and carries lots of good microbes.', 'भारत में कई जगह ख़मीर उठा चावल, यानी पखाल या कांजी, खाया जाता है। यह शरीर को ठंडक देता है और इसमें अच्छे सूक्ष्मजीव भरे होते हैं।'),
      d => {
        thing(d, 'bowl', { at: [160, 140], size: 70 });
        for (let i = 0; i < 12; i++) d.poly(oval([126 + (i % 6) * 13, 124 + Math.floor(i / 6) * 8], 4, 2, 8), { role: 'ink', stroke: 1.5, at: 0.3 });
        microbes(d, [160, 70], 30, 4, 10, 0.8);
        label(d, [160, 210], cap('Pakhala / kanji', 'पखाल / कांजी'), { at: 1 });
      },
      ['rice', 'microbe'],
    ),
  ],
};

const seasonal: Lesson = {
  id: 'c5-evs-ch3-seasonal',
  section: 'pride',
  title: cap('Fruits in their season', 'अपने मौसम के फल'),
  steps: [
    step(
      'lychee',
      cap('One rainy day Appa brought lychees home. Lychees come only once a year, so the whole family was happy to share them.', 'एक बरसाती दिन अप्पा लीची लाए। लीची साल में एक बार ही आती है, इसलिए पूरा परिवार ख़ुशी से उन्हें बाँटकर खाने लगा।'),
      d => {
        thing(d, 'basket', { at: [160, 150], size: 60 });
        ([[136, 112], [160, 104], [184, 112], [148, 124], [172, 124]] as Pt[]).forEach((c, i) => glyph(d, lychee, { at: c, size: 12, start: 0.4 + i * 0.1 }));
        thing(d, 'cloud', { at: [70, 50], size: 26, start: 1 });
        label(d, [160, 226], cap('Lychees', 'लीची'), { at: 1.2 });
      },
      ['lychee', 'rain'],
    ),
    step(
      'local',
      cap('Local mangoes taste fresh because they do not travel far to reach us.', 'स्थानीय आम ताज़े लगते हैं, क्योंकि वे दूर से चलकर हम तक नहीं आते।'),
      d => {
        thing(d, 'tree', { at: [70, 196], size: 50 });
        ([[56, 110], [84, 120]] as Pt[]).forEach((c, i) => glyph(d, mango, { at: c, size: 10, start: 0.3 + i * 0.1 }));
        arrow(d, [110, 170], [200, 170], { at: 0.6 });
        label(d, [155, 156], cap('Short trip', 'छोटा रास्ता'), { size: 12, at: 0.8 });
        thing(d, 'house', { at: [250, 196], size: 40, start: 0.6 });
        ground(d);
      },
      ['mango', 'market'],
    ),
    step(
      'seasons',
      cap('Each fruit has its season. Amla comes in winter and jamun in summer. Fruits taste best when eaten in their own season.', 'हर फल का अपना मौसम होता है। आँवला सर्दियों में और जामुन गर्मियों में आता है। फल अपने मौसम में खाने पर सबसे अच्छे लगते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        snowflake(d, [86, 70], 12);
        d.circle([86, 130], 18, { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2.5 });
        [-1, 0, 1].forEach(k => d.line([86 + k * 6, 113], [86 + k * 6, 147], { role: 'primary', stroke: 1, at: 0.2 }));
        label(d, [86, 214], cap('Amla: winter', 'आँवला: सर्दी'), { size: 13, at: 0.3 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        thing(d, 'sun', { at: [234, 70], size: 16, start: 0.8 });
        ([[220, 130], [246, 126], [234, 146]] as Pt[]).forEach((c, i) => d.poly(oval(c, 8, 11), { role: 'ink', fill: 'ink', fillOpacity: 0.7, stroke: 2, at: 1 + i * 0.1 }));
        label(d, [234, 214], cap('Jamun: summer', 'जामुन: गर्मी'), { size: 13, at: 1.2 });
      },
      ['mango', 'cold', 'heat'],
      ask(
        cap('When do fruits taste best?', 'फल कब सबसे अच्छे लगते हैं?'),
        cap('In their own season', 'अपने मौसम में'),
        [cap('After a long trip', 'लंबे सफ़र के बाद'), cap('When kept for a year', 'साल भर रखने पर')],
        cap('Waiting for a fruit in its season adds to the joy.', 'मौसम में फल का इंतज़ार करना आनंद बढ़ा देता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chew right!

const teeth: Lesson = {
  id: 'c5-evs-ch3-teeth',
  section: 'chew',
  title: cap('Four kinds of teeth', 'चार तरह के दाँत'),
  steps: [
    step(
      'kinds',
      cap('We have four kinds of teeth. From front to back: incisors, canines, premolars and molars. Each kind has its own shape.', 'हमारे चार तरह के दाँत होते हैं। आगे से पीछे: कृंतक, रदनक, अग्रचर्वणक और चर्वणक। हर तरह का आकार अलग है।'),
      d => {
        TEETH.forEach((t, i) => {
          const x = 46 + i * 76;
          glyph(d, toothShape(t.kind), { at: [x, 110], size: 34, start: i * 0.4 });
          label(d, [x, 170], t.name, { size: 13, at: i * 0.4 + 0.2 });
        });
        arrow(d, [40, 200], [280, 200], { at: 1.8 });
        label(d, [60, 220], cap('Front', 'आगे'), { size: 12, at: 1.8 });
        label(d, [262, 220], cap('Back', 'पीछे'), { size: 12, at: 1.8 });
      },
      ['tooth', 'mouth'],
    ),
    step(
      'front',
      cap('Incisors, at the very front, have flat sharp edges to cut food. Pointed canines tear it.', 'सबसे आगे के कृंतक दाँतों की धार सपाट और तेज़ होती है, जो भोजन काटती है। नुकीले रदनक उसे फाड़ते हैं।'),
      d => {
        TEETH.slice(0, 2).forEach((t, i) => {
          const x = 90 + i * 140;
          glyph(d, toothShape(t.kind), { at: [x, 100], size: 44, start: i * 0.6 });
          label(d, [x, 170], cap(`${t.name.en}: ${t.job.en}`, `${t.name.hi}: ${t.job.hi}`), { at: i * 0.6 + 0.3 });
        });
      },
      ['tooth', 'eat'],
    ),
    step(
      'back',
      cap('Premolars crush food. The wide molars at the back grind it into tiny bits.', 'अग्रचर्वणक भोजन को कुचलते हैं। पीछे के चौड़े चर्वणक उसे पीसकर बहुत छोटा कर देते हैं।'),
      d => {
        TEETH.slice(2).forEach((t, i) => {
          const x = 90 + i * 140;
          glyph(d, toothShape(t.kind), { at: [x, 100], size: 44, start: i * 0.6 });
          label(d, [x, 170], cap(`${t.name.en}: ${t.job.en}`, `${t.name.hi}: ${t.job.hi}`), { at: i * 0.6 + 0.3 });
        });
      },
      ['tooth', 'chew'],
      ask(
        cap('Which teeth grind food at the back of the mouth?', 'मुँह के पीछे कौन-से दाँत भोजन पीसते हैं?'),
        TEETH[3].name,
        [TEETH[0].name, TEETH[1].name],
        cap('Molars are wide and flat on top, good for grinding.', 'चर्वणक ऊपर से चौड़े और सपाट होते हैं, पीसने के लिए ठीक।'),
        2,
      ),
    ),
  ],
};

const chew: Lesson = {
  id: 'c5-evs-ch3-chew',
  section: 'chew',
  title: cap('Chew it well', 'अच्छी तरह चबाओ'),
  steps: [
    step(
      'mush',
      cap('Chew each bite until it breaks into small pieces, and then into a soft mush.', 'हर कौर को तब तक चबाओ जब तक वह छोटे टुकड़ों में और फिर नरम लुगदी में न बदल जाए।'),
      d => {
        badge(d, [40, 50], 1);
        d.poly([[30, 120], [80, 110], [90, 150], [40, 160]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6 });
        arrow(d, [100, 135], [130, 135], { at: 0.5 });
        badge(d, [150, 50], 2, { at: 0.6 });
        ([[150, 120], [170, 130], [146, 146], [166, 152], [184, 140]] as Pt[]).forEach((c, i) => d.poly(oval(c, 7, 6, 6), { stroke: 2, fill: 'tint', fillOpacity: 0.6, at: 0.7 + i * 0.05 }));
        arrow(d, [200, 135], [230, 135], { at: 1.1 });
        badge(d, [266, 50], 3, { at: 1.2 });
        d.poly(oval([266, 140], 30, 14), { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.8, at: 1.3 });
        label(d, [266, 184], cap('Mush', 'लुगदी'), { size: 13, at: 1.4 });
      },
      ['chew', 'food'],
    ),
    step(
      'saliva',
      cap('The longer you chew, the more saliva your mouth makes. Saliva mixes with the food and helps digest it.', 'जितना ज़्यादा चबाओगे, मुँह में उतनी ज़्यादा लार बनेगी। लार भोजन में मिलकर उसे पचाने में मदद करती है।'),
      d => {
        d.circle([110, 120], 70, { stroke: 2.5 });
        d.path([[60, 120], [90, 150], [130, 150], [160, 120]], { stroke: 2.5, at: 0.3 });
        [[90, 160], [110, 166], [130, 160]].forEach(([x, y], i) => thing(d, 'drop', { at: [x ?? 0, y ?? 0], size: 7, start: 0.6 + i * 0.2 }));
        label(d, [250, 150], cap('Saliva', 'लार'), { at: 1.2 });
        arrow(d, [222, 150], [150, 164], { at: 1.2 });
      },
      ['saliva', 'chew', 'digestion'],
      ask(
        cap('What does saliva help with?', 'लार किसमें मदद करती है?'),
        cap('Digesting food', 'भोजन पचाने में'),
        [cap('Seeing food', 'भोजन देखने में'), cap('Cooling food', 'भोजन ठंडा करने में')],
        cap('Chewing mixes saliva into food, which starts digestion.', 'चबाने से लार भोजन में मिलती है, जिससे पाचन शुरू होता है।'),
        1,
      ),
    ),
  ],
};

const toothCare: Lesson = {
  id: 'c5-evs-ch3-tooth-care',
  section: 'chew',
  title: cap('Caring for teeth', 'दाँतों की देखभाल'),
  steps: [
    step(
      'cavity',
      cap('Disha had a toothache. The dentist found a cavity, a hole in her tooth, and fixed it.', 'दिशा के दाँत में दर्द था। दंत चिकित्सक ने उसके दाँत में छेद (दंत क्षय) पाया और उसका इलाज किया।'),
      d => {
        glyph(d, cavityTooth, { at: [110, 110], size: 60 });
        label(d, [240, 80], cap('Cavity', 'दंत क्षय'), { at: 0.6 });
        arrow(d, [210, 84], [116, 80], { at: 0.6 });
        label(d, [110, 200], cap('A hole in the tooth', 'दाँत में छेद'), { size: 13, at: 1 });
      },
      ['tooth', 'dentist'],
      ask(
        cap('What is a cavity?', 'दंत क्षय क्या है?'),
        cap('A hole in a tooth', 'दाँत में छेद'),
        [cap('A new tooth', 'नया दाँत'), cap('A kind of food', 'एक तरह का भोजन')],
        cap('A cavity is a hole in a tooth. A dentist can treat it.', 'दंत क्षय दाँत में छेद है। दंत चिकित्सक इसका इलाज कर सकते हैं।'),
        0,
      ),
    ),
    step(
      'habits',
      cap('Three tips from the dentist: after a meal, swish water round your mouth. Brush daily. Cut down on sweets.', 'दंत चिकित्सक की तीन सीख: भोजन के बाद कुल्ला करो। रोज़ ब्रश करो। मिठाई कम करो।'),
      d => {
        thing(d, 'glass', { at: [60, 120], size: 30 });
        label(d, [60, 180], cap('Rinse', 'कुल्ला'), { size: 13, at: 0.2 });
        glyph(d, toothbrush, { at: [160, 120], size: 40, start: 0.5 });
        label(d, [160, 180], cap('Brush', 'ब्रश'), { size: 13, at: 0.7 });
        d.circle([260, 120], 16, { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2, at: 1 });
        d.path([[244, 120], [234, 112], [234, 128], [244, 120]], { role: 'accent', stroke: 2, at: 1 });
        d.path([[276, 120], [286, 112], [286, 128], [276, 120]], { role: 'accent', stroke: 2, at: 1 });
        label(d, [260, 180], cap('Fewer sweets', 'कम मिठाई'), { size: 13, at: 1.2 });
      },
      ['tooth', 'sweet', 'hygiene'],
    ),
    step(
      'dentist',
      cap('If a tooth aches, or for a check-up, visit a dentist.', 'दाँत में दर्द हो, या जाँच करवानी हो, तो दंत चिकित्सक के पास जाओ।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'girl', height: 100 });
        person(d, { at: [210, 196], look: 'woman', height: 104, facing: 'left', start: 0.5 });
        speech(d, [256, 30], 90, cap('Open wide!', 'मुँह खोलो!'), [226, 70], { at: 1 });
      },
      ['dentist', 'tooth'],
    ),
  ],
};

const choking: Lesson = {
  id: 'c5-evs-ch3-choking',
  section: 'chew',
  title: cap('Eat slowly, stay safe', 'धीरे खाओ, सुरक्षित रहो'),
  steps: [
    step(
      'gulp',
      cap('"Do not gulp your food!" said Amma. Food swallowed in a hurry can get stuck in the throat. This is choking.', '"भोजन निगलो मत!" अम्मा ने कहा। जल्दी में निगला भोजन गले में अटक सकता है। इसे दम घुटना कहते हैं।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'boy', height: 110, pose: 'eat' });
        cross(d, [100, 50], { at: 0.6 });
        person(d, { at: [220, 196], look: 'woman', height: 104, facing: 'left', start: 0.8 });
        speech(d, [250, 30], 100, cap('Chew slowly!', 'धीरे चबाओ!'), [236, 70], { at: 1.2 });
      },
      ['choke', 'swallow'],
    ),
    step(
      'safe',
      cap('Take small bites and chew each one well. Do not talk or laugh with food in your mouth.', 'छोटे कौर लो और हर कौर अच्छी तरह चबाओ। मुँह में भोजन हो, तो बात मत करो और हँसो मत।'),
      d => {
        badge(d, [40, 50], 1);
        label(d, [160, 56], cap('Small bites', 'छोटे कौर'), { anchor: 'start', at: 0.2 });
        d.circle([110, 50], 6, { fill: 'tint', fillOpacity: 0.8, stroke: 2, at: 0.2 });
        badge(d, [40, 110], 2, { at: 0.5 });
        label(d, [160, 116], cap('Chew well', 'अच्छी तरह चबाओ'), { anchor: 'start', at: 0.7 });
        badge(d, [40, 170], 3, { at: 1 });
        label(d, [160, 176], cap('No talking while eating', 'खाते समय बात नहीं'), { anchor: 'start', at: 1.2 });
      },
      ['eat', 'chew', 'choke'],
      ask(
        cap('How can you avoid choking?', 'दम घुटने से कैसे बचोगे?'),
        cap('Small bites, chew well', 'छोटे कौर, अच्छी तरह चबाना'),
        [cap('Eat very fast', 'बहुत जल्दी खाना'), cap('Laugh while eating', 'खाते हुए हँसना')],
        cap('Small, well-chewed bites go down safely.', 'छोटे और अच्छी तरह चबाए कौर सुरक्षित नीचे जाते हैं।'),
        1,
      ),
    ),
  ],
};

const solved: Lesson = {
  id: 'c5-evs-ch3-solved',
  section: 'chew',
  title: cap('Mystery solved', 'रहस्य सुलझ गया'),
  steps: [
    step(
      'two-sides',
      cap('Some microbes spoil our food. Others help us make food and digest it.', 'कुछ सूक्ष्मजीव हमारा भोजन ख़राब करते हैं। दूसरे भोजन बनाने और पचाने में मदद करते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        glyph(d, bread, { at: [86, 110], size: 40 });
        mouldPatch(d, [80, 104], 8, 0.3);
        label(d, [86, 214], cap('Spoil food', 'भोजन ख़राब'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.8 });
        glyph(d, idlis, { at: [234, 110], size: 50, start: 1 });
        label(d, [234, 214], cap('Help make food', 'भोजन बनाने में मदद'), { size: 13, at: 1.2 });
      },
      ['microbe', 'food'],
    ),
    step(
      'rules',
      cap('Eat right, store food right, chew well, and thank the good microbes!', 'सही खाओ, भोजन सही ढंग से रखो, अच्छी तरह चबाओ, और अच्छे सूक्ष्मजीवों को धन्यवाद दो!'),
      d => {
        ground(d);
        person(d, { at: [160, 196], look: 'girl', height: 120, pose: 'armsUp' });
        thing(d, 'book', { at: [240, 120], size: 30, start: 0.5 });
        tick(d, [240, 70], { at: 1 });
      },
      ['food', 'microbe', 'notebook'],
      ask(
        cap('Which statement about microbes is true?', 'सूक्ष्मजीवों के बारे में कौन-सी बात सही है?'),
        cap('Some help, some spoil', 'कुछ मदद करते, कुछ ख़राब'),
        [cap('All of them are bad', 'सभी बुरे हैं'), cap('We can see them easily', 'वे आसानी से दिखते हैं')],
        cap('Microbes spoil food but also make idli rise and curd set.', 'सूक्ष्मजीव भोजन ख़राब करते हैं, पर इडली फुलाते और दही जमाते भी हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 3,
  topicId: 'class5.world.3',
  title: chapterTitle(5, 'evs', 3),
  sections: SECTIONS,
  lessons: [tiffinMystery, tinyLife, needs, drying, pickle, cold, ghee, moreWays, goodMicrobes, seasonal, teeth, chew, toothCare, choking, solved],
};
