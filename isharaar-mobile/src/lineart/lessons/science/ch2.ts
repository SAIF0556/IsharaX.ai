/**
 * Class 6 Science, chapter 2: Diversity in the Living World (सजीव जगत में विविधता). Book: Class_6_Books/Science/fhcu102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch2-`. Test: __tests__/lineart/science/chapter2.test.ts.
 *
 * Book order: 2.1 diversity around us (the nature walk, plants, animals, biodiversity), 2.2 making groups,
 * 2.2.1 grouping plants (herb, shrub, tree, climber, creeper; venation; roots; seeds), 2.2.2 grouping animals
 * by movement, 2.3 plants and animals in different surroundings (body and place, cactus and deodar, camels,
 * adaptation, habitat, land and water habitats, protecting biodiversity).
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, ask, box, cap, cross, label, tick } from '@/lineart/gen/science/ch1-3-common';
import {
  bigTree,
  buraans,
  cactus,
  camel,
  climber,
  creeper,
  dam,
  deodar,
  fibrousRootPlant,
  goat,
  gramSeed,
  herb,
  maizeSeed,
  netLeaf,
  parallelLeaf,
  shrub,
  stump,
  tapRootPlant,
} from '@/lineart/gen/science/ch2-living';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks and the chapter games.

/** Table 2.3: plants grouped by height and the kind of stem. */
export const PLANT_TYPES = [
  { plant: cap('Mango', 'आम'), height: cap('Tall', 'ऊँचा'), stem: cap('Brown, hard, thick', 'भूरा, कठोर, मोटा'), branches: 'high', group: cap('Tree', 'वृक्ष') },
  { plant: cap('Rose', 'गुलाब'), height: cap('Medium', 'मध्यम'), stem: cap('Brown, hard, thin', 'भूरा, कठोर, पतला'), branches: 'ground', group: cap('Shrub', 'झाड़ी') },
  { plant: cap('Tomato', 'टमाटर'), height: cap('Short', 'छोटा'), stem: cap('Green, soft, thin', 'हरा, कोमल, पतला'), branches: 'ground', group: cap('Herb', 'शाक') },
] as const;

/** Section 2.2.1: seed leaves, leaf veins and roots go together. */
export const SEED_GROUPS = {
  dicot: { name: cap('Dicot', 'द्विबीजपत्री'), cotyledons: 2, veins: cap('Net (reticulate)', 'जालिकारूपी'), root: cap('Tap root', 'मूसला जड़'), example: cap('Gram', 'चना') },
  monocot: { name: cap('Monocot', 'एकबीजपत्री'), cotyledons: 1, veins: cap('Parallel', 'समांतर'), root: cap('Fibrous root', 'झकड़ा जड़'), example: cap('Maize', 'मक्का') },
} as const;

/** The two camels of section 2.3: humps and leg length (unit-box) used to draw them. */
export const CAMELS = {
  hot: { place: cap('Hot desert (Rajasthan)', 'गरम मरुस्थल (राजस्थान)'), humps: 1, leg: 0.95 },
  cold: { place: cap('Cold desert (Ladakh)', 'ठंडा मरुस्थल (लद्दाख)'), humps: 2, leg: 0.62 },
} as const;

/** Years in the book's "Do you know?" box. */
export const PROJECT_TIGER = 1973;
export const CHEETAH_PROJECT = 2022;

const SECTIONS: Section[] = [
  { id: 'around-us', title: cap('Diversity in plants and animals around us', 'हमारे आस-पास के पौधों और जंतुओं में विविधता'), ref: '2.1' },
  { id: 'grouping', title: cap('How do we make groups?', 'पौधों और जंतुओं के समूह कैसे बनाएँ?'), ref: '2.2' },
  { id: 'plants', title: cap('Grouping plants', 'पौधों के समूह कैसे बनाएँ?'), ref: '2.2.1' },
  { id: 'animals', title: cap('Grouping animals', 'जंतुओं के समूह कैसे बनाएँ?'), ref: '2.2.2' },
  { id: 'surroundings', title: cap('Plants and animals in different surroundings', 'विभिन्न परिवेश में पौधे और जंतु'), ref: '2.3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures used in more than one lesson.

/** Grass blades standing on `at`, `h` tall. */
function grass(d: Draw, at: Pt, h: number, start = d.t): void {
  [-12, -6, 0, 6, 12].forEach((dx, i) => {
    d.path([[at[0], at[1]], [at[0] + dx * 0.6, at[1] - h * 0.5], [at[0] + dx * 1.3, at[1] - h * (0.8 + 0.05 * (i % 2))]], { role: 'primary', stroke: 2.5, at: start });
  });
}

/** Sand dunes along y = `y` from x0 to x1. */
function dunes(d: Draw, x0: number, x1: number, y: number, at = d.t): void {
  const w = (x1 - x0) / 4;
  d.path([[x0, y], [x0 + w, y - 14], [x0 + 2 * w, y - 2], [x0 + 3 * w, y - 18], [x1, y]], { role: 'accent', stroke: 2.5, at });
}

/** A house-fly (मक्खी): a body and two wings. */
const fly: Glyph = p => {
  p.line([[-0.5, 0], [-0.1, -0.25], [0.5, -0.15], [0.6, 0.1], [-0.1, 0.25]], 'ink', 2.5, true, 'ink');
  p.ring([0.65, -0.05], 0.15, 'ink', 2.5, true);
  p.line([[0, -0.2], [-0.4, -0.85], [0.2, -0.6], [0.15, -0.2]], 'grid', 2, true);
  p.line([[0.1, -0.2], [0.3, -0.9], [0.55, -0.45], [0.25, -0.2]], 'grid', 2, true);
};

/** A lion's face: a mane around a round face. */
const lion: Glyph = p => {
  p.line(Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? 0.95 : 0.72;
    return [r * Math.cos(a), r * Math.sin(a)] as Pt;
  }), 'accent', 2.5, true);
  p.ring([0, 0], 0.5, 'ink', 2.5);
  p.ring([-0.18, -0.1], 0.06, 'ink', 2, true);
  p.ring([0.18, -0.1], 0.06, 'ink', 2, true);
  p.line([[-0.1, 0.12], [0, 0.22], [0.1, 0.12]], 'ink', 2);
};

/** A pigeon-like bird standing on legs. */
function standingBird(d: Draw, at: Pt, start = d.t): void {
  animal(d, 'bird', { at: [at[0], at[1] - 14], scale: 0.7, start });
  d.line([at[0] - 3, at[1] - 8], [at[0] - 5, at[1]], { stroke: 2, at: start + 0.2 });
  d.line([at[0] + 3, at[1] - 8], [at[0] + 5, at[1]], { stroke: 2, at: start + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// 2.1 Diversity around us

const walk: Lesson = {
  id: 'science-ch2-nature-walk',
  section: 'around-us',
  title: cap('A nature walk', 'प्रकृति की सैर'),
  steps: [
    step(
      'walk',
      cap('Dr. Raghu and Maniram Chacha take the class on a nature walk. The children carry a notebook, a pen and water.', 'डॉ. रघु और मनीराम चाचा विद्यार्थियों को प्रकृति की सैर पर ले जाते हैं। बच्चों के पास नोटबुक, पेन और पानी की बोतल है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [42, 196], size: 30 });
        thing(d, 'tree', { at: [282, 196], size: 34, start: 0.2 });
        d.at(0.6);
        person(d, { at: [100, 196], pose: 'walk', look: 'adult', height: 110 });
        person(d, { at: [165, 196], pose: 'walk', look: 'girl', height: 90, holding: 'book', start: 1 });
        person(d, { at: [220, 196], pose: 'walk', look: 'boy', height: 90, start: 1.4 });
        thing(d, 'bottle', { at: [236, 160], size: 9, start: 1.8 });
        label(d, [160, 226], cap('Nature walk', 'प्रकृति की सैर'), { at: 2.2, size: 15 });
      },
      ['सैर', 'nature'],
    ),
    step(
      'look',
      cap('Look closely, but do not disturb. Do not pluck flowers or leaves. Respect all living things.', 'ध्यान से देखो, पर छेड़छाड़ न करो। फूल-पत्ती न तोड़ो। सभी जीवित प्राणियों का सम्मान करो।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'point', look: 'girl', height: 95 });
        thing(d, 'flower', { at: [125, 150], size: 22, start: 0.5 });
        d.line([125, 172], [125, 196], { role: 'primary', stroke: 3, at: 0.5 });
        tick(d, [125, 105], { at: 1.2 });
        label(d, [100, 224], cap('Observe', 'अवलोकन करो'), { at: 1.4 });
        d.line([235, 172], [235, 196], { role: 'primary', stroke: 3, at: 2 });
        thing(d, 'flower', { at: [235, 150], size: 22, start: 2, dash: true, move: { at: 2.6, dur: 0.8, translate: [20, -45] } });
        cross(d, [262, 110], { at: 3.5 });
        label(d, [235, 224], cap('Do not pluck', 'न तोड़ो'), { at: 3.7 });
      },
      ['flower', 'protect'],
    ),
    step(
      'calls',
      cap('Listen. Each bird has its own call (chirping). This is an example of diversity in nature.', 'ध्यान से सुनो। हर पक्षी का अपना अलग कलरव (चहचहाहट) होता है। यह प्रकृति में विविधता का एक उदाहरण है।'),
      d => {
        d.path([[30, 150], [150, 140], [290, 150]], { role: 'ink', stroke: 4 });
        const birds: Pt[] = [[70, 132], [160, 124], [250, 132]];
        birds.forEach((b, i) => animal(d, 'bird', { at: b, scale: 0.8, start: 0.4 + i * 0.9, facing: i === 1 ? 'left' : 'right' }));
        d.at(0.9);
        [0, 1, 2].forEach(k => d.path([[96 + k * 7, 100 - k * 4], [100 + k * 7, 110], [96 + k * 7, 120 + k * 4]], { stroke: 2, at: 0.9 + k * 0.15 }));
        d.path([[120, 92], [126, 84], [132, 92], [138, 84], [144, 92]], { stroke: 2, role: 'accent', at: 1.9 });
        [0, 1, 2, 3].forEach(k => d.circle([270 + k * 8, 96 - k * 6], 2.5, { role: 'primary', fill: 'primary', at: 2.8 + k * 0.1 }));
        label(d, [160, 200], cap('Each call is different', 'हर कलरव अलग है'), { at: 3.4, size: 15 });
      },
      ['birds', 'नकल'],
      ask(
        cap('Do all birds have the same call?', 'क्या सभी पक्षियों का कलरव एक जैसा होता है?'),
        cap('No, each bird has its own', 'नहीं, हर पक्षी का अपना'),
        [cap('Yes, all are the same', 'हाँ, सब एक जैसे')],
        cap('Each bird has its own special call. That is diversity.', 'हर पक्षी का अपना विशिष्ट कलरव होता है। यही विविधता है।'),
        1,
      ),
    ),
  ],
};

/** A tulsi plant: a hard, thin stem with leaves in opposite pairs. */
function tulsi(d: Draw, at: Pt, start: number): void {
  d.line([at[0], at[1]], [at[0], at[1] - 70], { role: 'ink', stroke: 2.5, at: start });
  [18, 36, 54].forEach((h, i) => {
    const y = at[1] - h;
    const o = { role: 'primary' as const, stroke: 2, fill: 'primary' as const, fillOpacity: 0.35, at: start + 0.3 + i * 0.15 };
    d.poly([[at[0], y], [at[0] - 10, y - 6], [at[0] - 20, y], [at[0] - 10, y + 4]], o);
    d.poly([[at[0], y], [at[0] + 10, y - 6], [at[0] + 20, y], [at[0] + 10, y + 4]], o);
  });
}

/** A stem with one leaf at each point, on alternate sides. */
function alternateStem(d: Draw, at: Pt, start: number): void {
  d.line([at[0], at[1]], [at[0], at[1] - 90], { role: 'primary', stroke: 2.5, at: start });
  [15, 35, 55, 75].forEach((h, i) => {
    const y = at[1] - h;
    const s = i % 2 ? 1 : -1;
    d.poly([[at[0], y], [at[0] + s * 12, y - 8], [at[0] + s * 26, y - 6], [at[0] + s * 12, y + 2]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, at: start + 0.4 + i * 0.35 });
  });
}

/** Two leaves at each point, facing each other. */
function oppositeStem(d: Draw, at: Pt, start: number): void {
  d.line([at[0], at[1]], [at[0], at[1] - 90], { role: 'ink', stroke: 2.5, at: start });
  [20, 48, 76].forEach((h, i) => {
    const y = at[1] - h;
    [-1, 1].forEach(s =>
      d.poly([[at[0], y], [at[0] + s * 12, y - 8], [at[0] + s * 26, y - 6], [at[0] + s * 12, y + 2]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, at: start + 0.4 + i * 0.4 }),
    );
  });
}

const plantsDiffer: Lesson = {
  id: 'science-ch2-plants-differ',
  section: 'around-us',
  title: cap('Plants are different', 'पौधों में विविधता'),
  steps: [
    step(
      'stems',
      cap('Grass has a soft, thin stem. Tulsi has a hard, thin stem. Neem has a hard, thick stem.', 'घास का तना कोमल और पतला है। तुलसी का तना कठोर और पतला है। नीम का तना कठोर और मोटा है।'),
      d => {
        ground(d, 170);
        grass(d, [60, 170], 40, 0);
        label(d, [60, 192], cap('Grass', 'घास'), { at: 0.3 });
        label(d, [60, 210], cap('soft, thin', 'कोमल, पतला'), { at: 0.5, size: 12 });
        tulsi(d, [160, 170], 1.2);
        label(d, [160, 192], cap('Tulsi', 'तुलसी'), { at: 1.6 });
        label(d, [160, 210], cap('hard, thin', 'कठोर, पतला'), { at: 1.8, size: 12 });
        glyph(d, bigTree, { at: [258, 170], size: 52, standing: true, start: 2.6 });
        label(d, [258, 192], cap('Neem', 'नीम'), { at: 3 });
        label(d, [258, 210], cap('hard, thick', 'कठोर, मोटा'), { at: 3.2, size: 12 });
      },
      ['तना', 'grass'],
    ),
    step(
      'leaves',
      cap('Leaves grow in different ways. In grass, one leaf comes out at a time, on alternate sides. In tulsi, leaves come in facing pairs.', 'पत्तियों का अभिविन्यास अलग-अलग होता है। घास में एक-एक पत्ता एकांतरी रूप से निकलता है। तुलसी में पत्तियाँ जोड़ी में आमने-सामने होती हैं।'),
      d => {
        alternateStem(d, [95, 175], 0);
        label(d, [95, 205], cap('One at a time', 'एकांतरी'), { at: 1.8 });
        oppositeStem(d, [225, 175], 2.2);
        label(d, [225, 205], cap('In pairs', 'जोड़ी में (सम्मुख)'), { at: 3.6 });
      },
      ['अभिविन्यास', 'leaf'],
    ),
    step(
      'flowers',
      cap('Flowers also differ in colour, size and smell.', 'फूलों के रंग, आकार और सुगंध में भी भिन्नता होती है।'),
      d => {
        thing(d, 'flower', { at: [70, 120], size: 14 });
        thing(d, 'flower', { at: [160, 115], size: 24, start: 0.6 });
        thing(d, 'flower', { at: [255, 110], size: 32, start: 1.2 });
        d.at(1.8);
        [0, 1].forEach(k => d.path(Array.from({ length: 7 }, (_, i) => [245 + k * 18 + 4 * Math.sin(i * 1.3), 62 - i * 6] as Pt), { stroke: 2, role: 'grid', at: 1.8 + k * 0.2 }));
        label(d, [70, 180], cap('Small', 'छोटा'), { at: 0.3 });
        label(d, [160, 180], cap('Medium', 'मध्यम'), { at: 0.9 });
        label(d, [255, 180], cap('Big, sweet smell', 'बड़ा, सुगंधित'), { at: 2.2 });
      },
      ['flower', 'size', 'colour'],
      ask(
        cap('Which plant has a soft, thin stem?', 'किस पौधे का तना कोमल और पतला है?'),
        cap('Grass', 'घास'),
        [cap('Neem', 'नीम'), cap('Tulsi', 'तुलसी')],
        cap('Grass has a soft, thin stem. Tulsi and neem have hard stems.', 'घास का तना कोमल और पतला है। तुलसी और नीम के तने कठोर हैं।'),
        2,
      ),
    ),
  ],
};

const animalsDiffer: Lesson = {
  id: 'science-ch2-animals-differ',
  section: 'around-us',
  title: cap('Animals are different', 'जंतुओं में विविधता'),
  steps: [
    step(
      'table',
      cap('A crow lives on trees and eats insects. An ant lives in soil and burrows. A cow eats grass and leaves.', 'कौआ वृक्ष पर रहता है और कीट खाता है। चींटी मिट्टी और बिलों में रहती है। गाय घास और पत्तियाँ खाती है।'),
      d => {
        label(d, [150, 34], cap('Lives in', 'रहने का स्थान'), { size: 13, role: 'primary' });
        label(d, [250, 34], cap('Food', 'भोजन'), { size: 13, role: 'primary' });
        d.line([30, 44], [290, 44], { role: 'grid', stroke: 1.5 });
        const rows: Array<[Bi, Bi, Bi]> = [
          [cap('Crow', 'कौआ'), cap('Tree', 'वृक्ष'), cap('Insects', 'कीट')],
          [cap('Ant', 'चींटी'), cap('Soil, burrows', 'मिट्टी, बिल'), cap('Leaves, seeds', 'पत्तियाँ, बीज')],
          [cap('Cow', 'गाय'), cap('Land, shed', 'भूमि'), cap('Grass, leaves', 'घास, पत्तियाँ')],
        ];
        rows.forEach(([who, where, food], i) => {
          const y = 80 + i * 55;
          const t = 0.4 + i * 1.1;
          if (i === 0) {
            animal(d, 'bird', { at: [55, y - 4], scale: 0.7, start: t });
          } else if (i === 1) {
            animal(d, 'ant', { at: [55, y - 4], scale: 0.8, start: t });
          } else {
            animal(d, 'cow', { at: [55, y + 14], scale: 0.42, start: t });
          }
          label(d, [55, y + 26], who, { at: t + 0.2, size: 12 });
          label(d, [150, y + 4], where, { at: t + 0.4, size: 13 });
          label(d, [250, y + 4], food, { at: t + 0.6, size: 13 });
        });
      },
      ['animals', 'cow', 'ant'],
    ),
    step(
      'where',
      cap('Birds live on trees. Fish live in water. A frog lives on land and in water too.', 'पक्षी वृक्षों पर रहते हैं। मछलियाँ जल में रहती हैं। मेंढक भूमि के साथ-साथ जल में भी रहता है।'),
      d => {
        d.line([20, 170], [170, 170], { role: 'grid', stroke: 2 });
        thing(d, 'water', { at: [235, 190], size: 58 });
        thing(d, 'tree', { at: [70, 170], size: 46, start: 0.3 });
        animal(d, 'bird', { at: [88, 62], scale: 0.6, start: 0.9 });
        animal(d, 'fish', { at: [240, 196], scale: 0.7, start: 1.5 });
        animal(d, 'frog', { at: [180, 166], scale: 0.7, start: 2.2 });
        label(d, [70, 200], cap('Land', 'भूमि'), { at: 2.6 });
        label(d, [240, 150], cap('Water', 'जल'), { at: 2.8 });
        label(d, [185, 120], cap('Frog: both', 'मेंढक: दोनों'), { at: 3.2, size: 13 });
      },
      ['frog', 'fish', 'water'],
      ask(
        cap('Where does a frog live?', 'मेंढक कहाँ रहता है?'),
        cap('On land and in water', 'भूमि और जल दोनों में'),
        [cap('Only in water', 'केवल जल में'), cap('Only on trees', 'केवल वृक्षों पर')],
        cap('A frog lives on land and in water too.', 'मेंढक भूमि के साथ-साथ जल में भी रहता है।'),
      ),
    ),
  ],
};

const biodiversity: Lesson = {
  id: 'science-ch2-biodiversity',
  section: 'around-us',
  title: cap('Biodiversity', 'जैव विविधता'),
  steps: [
    step(
      'board',
      cap('Each child draws one plant or animal on the blackboard. So many kinds! And there are many more.', 'हर विद्यार्थी श्यामपट्ट पर एक पौधा या जंतु बनाता है। कितने प्रकार! इनके अतिरिक्त भी अनेक हैं।'),
      d => {
        d.rect([34, 30], [286, 180], { stroke: 3 });
        const t0 = 0.4;
        animal(d, 'butterfly', { at: [75, 70], scale: 0.7, start: t0 });
        thing(d, 'tree', { at: [140, 100], size: 28, start: t0 + 0.4 });
        animal(d, 'fish', { at: [215, 70], scale: 0.7, start: t0 + 0.8 });
        animal(d, 'snail', { at: [255, 120], scale: 0.7, start: t0 + 1.2 });
        thing(d, 'flower', { at: [75, 140], size: 18, start: t0 + 1.6 });
        animal(d, 'elephant', { at: [175, 168], scale: 0.45, start: t0 + 2 });
        animal(d, 'hen', { at: [240, 168], scale: 0.5, start: t0 + 2.4 });
        label(d, [160, 210], cap('So many kinds!', 'कितने प्रकार!'), { at: 3.4, size: 15 });
      },
      ['विविध', 'animals'],
    ),
    step(
      'name',
      cap('The variety of plants and animals in a place is a part of its biodiversity.', 'किसी क्षेत्र में पाए जाने वाले पौधों और जंतुओं की विविधता उस क्षेत्र की जैव विविधता का भाग है।'),
      d => {
        ground(d, 180);
        thing(d, 'tree', { at: [55, 180], size: 34 });
        thing(d, 'plant', { at: [110, 180], size: 16, start: 0.3 });
        animal(d, 'cow', { at: [175, 180], scale: 0.55, start: 0.6 });
        animal(d, 'bird', { at: [60, 60], scale: 0.6, start: 0.9 });
        animal(d, 'butterfly', { at: [130, 90], scale: 0.6, start: 1.1 });
        thing(d, 'flower', { at: [250, 160], size: 14, start: 1.3 });
        animal(d, 'ant', { at: [270, 176], scale: 0.6, start: 1.5 });
        animal(d, 'frog', { at: [225, 176], scale: 0.5, start: 1.7 });
        label(d, [160, 214], cap('Biodiversity', 'जैव विविधता'), { at: 2.4, size: 18, role: 'primary' });
      },
      ['biodiversity'],
    ),
    step(
      'depend',
      cap('A tree gives birds food and shelter. Birds eat fruit and spread the seeds. Plants and animals depend on each other.', 'पेड़ पक्षियों को भोजन और आश्रय देते हैं। जंतु फल खाकर बीज फैलाते हैं। पौधे और जंतु एक-दूसरे पर निर्भर हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [80, 196], size: 55 });
        d.path([[60, 90], [72, 98], [88, 98], [100, 90]], { stroke: 2.5, at: 0.4 });
        animal(d, 'bird', { at: [80, 84], scale: 0.6, start: 0.6, move: { at: 1.4, dur: 1.6, translate: [150, 20] } });
        thing(d, 'seed', { at: [180, 110], size: 6, start: 2.2, move: { at: 2.4, dur: 0.8, translate: [20, 80] } });
        thing(d, 'plant', { at: [200, 196], size: 14, start: 3.4 });
        arrow(d, [120, 70], [200, 70], { at: 1.2, role: 'accent' });
        label(d, [270, 120], cap('Seed spreads', 'बीज फैलता है'), { at: 2.8, size: 13 });
        label(d, [200, 222], cap('New plant', 'नया पौधा'), { at: 3.6 });
      },
      ['tree', 'seed', 'birds'],
      ask(
        cap('How do birds help plants?', 'पक्षी पौधों की सहायता कैसे करते हैं?'),
        cap('They spread seeds', 'बीज फैलाते हैं'),
        [cap('They pluck leaves', 'पत्तियाँ तोड़ते हैं'), cap('They cut stems', 'तने काटते हैं')],
        cap('Animals eat fruit and spread the seeds. Plants and animals depend on each other.', 'जंतु फल खाकर बीज फैलाते हैं। पौधे और जंतु एक-दूसरे पर निर्भर हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 2.2 Making groups

const groups: Lesson = {
  id: 'science-ch2-groups',
  section: 'grouping',
  title: cap('Making groups', 'समूह बनाना'),
  steps: [
    step(
      'bag',
      cap('Put notebooks in one group and books in another. Now your bag is neat.', 'नोटबुक एक समूह में और पुस्तकें दूसरे समूह में रखो। अब बस्ता अच्छे ढंग से व्यवस्थित है।'),
      d => {
        const start: Pt[] = [[90, 70], [150, 110], [210, 60], [120, 140], [230, 130], [180, 160]];
        start.forEach((p, i) => {
          const book = i % 2 === 0;
          const tx = book ? 80 : 240;
          const ty = 175 - Math.floor(i / 2) * 22;
          const w = book ? 26 : 22;
          d.rect([p[0] - w, p[1] - 8], [p[0] + w, p[1] + 8], { stroke: 2.5, role: book ? 'ink' : 'primary', dash: !book, at: 0.2 + i * 0.15, move: { at: 1.6 + i * 0.25, dur: 0.8, translate: [tx - p[0], ty - p[1]] } });
        });
        label(d, [80, 218], cap('Books', 'पुस्तकें'), { at: 3.6 });
        label(d, [240, 218], cap('Notebooks', 'नोटबुक'), { at: 3.8 });
      },
      ['group'],
    ),
    step(
      'bases',
      cap('We group plants and animals by how they are alike and how they differ. Different groups may choose different bases.', 'पौधों और जंतुओं के समूह समानताओं और भिन्नताओं के आधार पर बनाते हैं। अलग-अलग विद्यार्थी अलग आधार चुन सकते हैं।'),
      d => {
        box(d, 30, 40, 125, 56, cap('Flowers: yes or no', 'फूल हैं या नहीं'), { at: 0.2, size: 13 });
        box(d, 165, 40, 125, 56, cap('Stem: hard or soft', 'तना कठोर या कोमल'), { at: 0.9, size: 13 });
        box(d, 30, 120, 125, 56, cap('What they eat', 'खान-पान का स्वभाव'), { at: 1.6, size: 13 });
        box(d, 165, 120, 125, 56, cap('Where they live', 'रहने का स्थान'), { at: 2.3, size: 13 });
        label(d, [160, 210], cap('Bases for groups', 'समूह बनाने के आधार'), { at: 3, size: 15, role: 'primary' });
      },
      ['group', 'similar', 'different'],
    ),
    step(
      'sort',
      cap('Here animals are grouped by where they live: in water or on land.', 'यहाँ जंतुओं के समूह उनके रहने के स्थान के आधार पर बने हैं— जल में या भूमि पर।'),
      d => {
        d.rect([28, 40], [155, 180], { stroke: 2.5 });
        d.rect([165, 40], [292, 180], { stroke: 2.5, dash: true });
        label(d, [91, 32], cap('In water', 'जल में'), { size: 13 });
        label(d, [228, 32], cap('On land', 'भूमि पर'), { size: 13 });
        animal(d, 'fish', { at: [91, 85], scale: 0.7, start: 0.5 });
        animal(d, 'fish', { at: [91, 140], scale: 0.55, facing: 'left', start: 1 });
        animal(d, 'cow', { at: [228, 100], scale: 0.4, start: 1.5 });
        animal(d, 'hen', { at: [200, 168], scale: 0.45, start: 2 });
        animal(d, 'ant', { at: [260, 160], scale: 0.6, start: 2.5 });
      },
      ['aquatic', 'terrestrial'],
      ask(
        cap('Why do we make groups of plants and animals?', 'पौधों और जंतुओं के समूह क्यों बनाते हैं?'),
        cap('To study them easily', 'सरलता से अध्ययन के लिए'),
        [cap('To make them grow', 'उन्हें बड़ा करने के लिए'), cap('To change their colour', 'रंग बदलने के लिए')],
        cap('Groups make it simpler to understand and study plants and animals.', 'समूह बनाने से पौधों और जंतुओं को समझना और अध्ययन करना सरल हो जाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 2.2.1 Grouping plants

const [TREE_ROW, SHRUB_ROW, HERB_ROW] = PLANT_TYPES;

const plantTypes: Lesson = {
  id: 'science-ch2-herb-shrub-tree',
  section: 'plants',
  title: cap('Herbs, shrubs and trees', 'शाक, झाड़ी और वृक्ष'),
  steps: [
    step(
      'height',
      cap('Stand next to each plant. Is it smaller than you, about your height, or taller than you?', 'हर पौधे के पास खड़े होकर देखो। क्या वह आपसे छोटा है, आपके बराबर है, या आपसे अधिक ऊँचा है?'),
      d => {
        ground(d);
        glyph(d, herb, { at: [60, 196], size: 22, standing: true });
        person(d, { at: [125, 196], pose: 'stand', look: 'boy', height: 95, start: 0.6 });
        d.line([100, 101], [215, 101], { role: 'grid', stroke: 1.5, dash: true, at: 1.2 });
        glyph(d, shrub, { at: [190, 196], size: 42, standing: true, start: 1.6 });
        glyph(d, bigTree, { at: [255, 196], size: 62, standing: true, start: 2.4 });
        label(d, [60, 222], HERB_ROW.height, { at: 3 });
        label(d, [190, 222], SHRUB_ROW.height, { at: 3.2 });
        label(d, [262, 222], TREE_ROW.height, { at: 3.4 });
      },
      ['tall', 'short'],
    ),
    step(
      'tree',
      cap('A tree is very tall. Its stem is thick, hard, brown and woody. Branches start high above the ground. Example: mango.', 'वृक्ष बहुत ऊँचे होते हैं। तना मोटा, कठोर, भूरा और काष्ठीय होता है। शाखाएँ भूमि से ऊँचाई पर निकलती हैं। जैसे— आम।'),
      d => {
        ground(d);
        glyph(d, bigTree, { at: [110, 196], size: 85, standing: true });
        arrow(d, [230, 120], [128, 120], { at: 1 });
        label(d, [255, 110], cap('Branches', 'शाखाएँ'), { at: 1.2, size: 13 });
        label(d, [255, 126], cap('start high', 'ऊँचाई से'), { at: 1.3, size: 13 });
        arrow(d, [230, 175], [128, 175], { at: 2 });
        label(d, [255, 165], cap('Thick, hard', 'मोटा, कठोर'), { at: 2.2, size: 13 });
        label(d, [255, 181], cap('woody stem', 'काष्ठीय तना'), { at: 2.3, size: 13 });
        label(d, [110, 222], cap('Tree: mango', 'वृक्ष: आम'), { at: 2.8, size: 15 });
      },
      ['tree', 'mango'],
    ),
    step(
      'shrub',
      cap('A shrub has many hard, brown stems. They branch out near the ground. Example: rose.', 'झाड़ी में अनेक भूरे, कठोर तने होते हैं। ये भूमि के निकट से शाखाओं के रूप में निकलते हैं। जैसे— गुलाब।'),
      d => {
        ground(d);
        glyph(d, shrub, { at: [110, 196], size: 70, standing: true });
        arrow(d, [228, 170], [122, 170], { at: 1.2 });
        label(d, [258, 160], cap('Branches', 'शाखाएँ भूमि'), { at: 1.4, size: 13 });
        label(d, [258, 176], cap('near ground', 'के निकट से'), { at: 1.5, size: 13 });
        label(d, [110, 222], cap('Shrub: rose', 'झाड़ी: गुलाब'), { at: 2.2, size: 15 });
      },
      ['shrub', 'shrubs', 'rose'],
    ),
    step(
      'herb',
      cap('A herb is small. Its stem is soft and green. Example: tomato.', 'शाक छोटे होते हैं। इनका तना कोमल और हरा होता है। जैसे— टमाटर।'),
      d => {
        ground(d);
        glyph(d, herb, { at: [120, 196], size: 62, standing: true });
        arrow(d, [228, 120], [132, 120], { at: 1.2 });
        label(d, [258, 112], cap('Soft, green', 'कोमल, हरा'), { at: 1.4, size: 13 });
        label(d, [258, 128], cap('stem', 'तना'), { at: 1.5, size: 13 });
        label(d, [120, 222], cap('Herb: tomato', 'शाक: टमाटर'), { at: 2.2, size: 15 });
      },
      ['herb', 'herbs', 'tomato'],
      ask(
        cap('A plant is small and has a soft, green stem. What is it?', 'एक पौधा छोटा है, तना कोमल और हरा है। यह क्या है?'),
        HERB_ROW.group,
        [SHRUB_ROW.group, TREE_ROW.group],
        cap('Herbs are small plants with soft, green stems, like tomato.', 'शाक छोटे पौधे हैं जिनका तना कोमल और हरा होता है, जैसे टमाटर।'),
        1,
      ),
    ),
    step(
      'climb-creep',
      cap('A climber has a weak stem. It needs support to climb up. A creeper spreads along the ground.', 'आरोही लता का तना दुर्बल होता है। उसे ऊपर चढ़ने के लिए सहारा चाहिए। विसर्पी लता भूमि पर फैलकर बढ़ती है।'),
      d => {
        ground(d);
        glyph(d, climber, { at: [90, 196], size: 70, standing: true, every: 0.05 });
        label(d, [90, 222], cap('Climber', 'आरोही लता'), { at: 1.4 });
        glyph(d, creeper, { at: [228, 196], size: 60, standing: true, start: 2 });
        label(d, [228, 222], cap('Creeper', 'विसर्पी लता'), { at: 3 });
      },
      ['climbers', 'creepers'],
      ask(
        cap('Which plant needs support to grow up?', 'किस पौधे को ऊपर बढ़ने के लिए सहारा चाहिए?'),
        cap('Climber', 'आरोही लता'),
        [cap('Creeper', 'विसर्पी लता'), cap('Tree', 'वृक्ष')],
        cap('A climber has a weak stem, so it climbs on a support.', 'आरोही लता का तना दुर्बल होता है, इसलिए वह सहारे पर चढ़ती है।'),
      ),
    ),
  ],
};

const venation: Lesson = {
  id: 'science-ch2-venation',
  section: 'plants',
  title: cap('Veins in leaves', 'पत्तियों का शिरा-विन्यास'),
  steps: [
    step(
      'veins',
      cap('Look at a leaf. The thin lines on it are veins. The pattern of the veins is called venation.', 'पत्ती को देखो। उस पर दिखने वाली पतली रेखाएँ शिराएँ हैं। शिराओं के पैटर्न को शिरा-विन्यास कहते हैं।'),
      d => {
        glyph(d, netLeaf, { at: [150, 105], size: 110, every: 0.1 });
        arrow(d, [250, 175], [205, 125], { at: 2.2, role: 'accent' });
        label(d, [262, 192], cap('Vein', 'शिरा'), { at: 2.5, size: 15 });
      },
      ['leaf'],
    ),
    step(
      'net',
      cap('A hibiscus leaf has a thick middle vein. A net of veins spreads on both sides. This is net-like (reticulate) venation.', 'गुड़हल की पत्ती में मोटी मध्य शिरा के दोनों ओर शिराओं का जाल होता है। इसे जालिकारूपी शिरा-विन्यास कहते हैं।'),
      d => {
        glyph(d, netLeaf, { at: [160, 100], size: 105 });
        d.line([55, 100], [255, 100], { role: 'accent', stroke: 4, at: 1, dur: 0.8 });
        label(d, [160, 190], cap('Hibiscus leaf', 'गुड़हल की पत्ती'), { at: 1.6 });
        label(d, [160, 212], cap('Net-like (reticulate)', 'जालिकारूपी'), { at: 2, size: 15, role: 'primary' });
      },
      ['leaf'],
    ),
    step(
      'parallel',
      cap('In banana and grass leaves, the veins run side by side. This is parallel venation.', 'केले और घास की पत्तियों में शिराएँ समानांतर चलती हैं। इसे समांतर शिरा-विन्यास कहते हैं।'),
      d => {
        glyph(d, parallelLeaf, { at: [160, 100], size: 115, every: 0.15 });
        label(d, [160, 190], cap('Grass or banana leaf', 'घास या केले की पत्ती'), { at: 1.4 });
        label(d, [160, 212], cap('Parallel', 'समांतर'), { at: 1.8, size: 15, role: 'primary' });
      },
      ['grass', 'banana'],
      ask(
        cap('What venation does a grass leaf have?', 'घास की पत्ती में कौन-सा शिरा-विन्यास होता है?'),
        SEED_GROUPS.monocot.veins,
        [SEED_GROUPS.dicot.veins],
        cap('In grass leaves the veins run side by side: parallel venation.', 'घास की पत्तियों में शिराएँ समानांतर चलती हैं— समांतर शिरा-विन्यास।'),
      ),
    ),
  ],
};

const roots: Lesson = {
  id: 'science-ch2-roots',
  section: 'plants',
  title: cap('Kinds of roots', 'जड़ों के प्रकार'),
  steps: [
    step(
      'dig',
      cap('Wet the soil. Dig out a small herb gently with a khurpi. Wash and look at its roots. Then plant it back.', 'मिट्टी गीली करो। खुरपी से छोटा शाक सावधानी से खोदकर निकालो। जड़ें धोकर देखो। फिर उसे दोबारा लगा दो।'),
      d => {
        d.line([30, 150], [290, 150], { role: 'grid', stroke: 2 });
        person(d, { at: [80, 150], pose: 'dig', look: 'girl', height: 100 });
        glyph(d, tapRootPlant, { at: [200, 150], size: 50, start: 0.8, move: { at: 1.8, dur: 1.2, translate: [0, -40] } });
        label(d, [200, 226], cap('Look at the roots', 'जड़ों को देखो'), { at: 3.2 });
      },
      ['soil'],
    ),
    step(
      'tap',
      cap('Mustard has one main root. Small side roots grow from it. This is a tap root. Hibiscus has one too.', 'सरसों में एक मुख्य जड़ होती है। उससे छोटी पार्श्व जड़ें निकलती हैं। इसे मूसला जड़ कहते हैं। गुड़हल में भी यही होती है।'),
      d => {
        glyph(d, tapRootPlant, { at: [120, 115], size: 85, every: 0.15 });
        arrow(d, [250, 150], [128, 150], { at: 2.6, role: 'accent' });
        label(d, [258, 140], cap('Main root', 'मुख्य जड़'), { at: 2.8, size: 13 });
        label(d, [160, 226], cap('Mustard: tap root', 'सरसों: मूसला जड़'), { at: 3.2, size: 15, role: 'primary' });
      },
      ['सरसों', 'mustard'],
    ),
    step(
      'fibrous',
      cap('Grass has a bunch of thin roots of the same size. They grow from the base of the stem. These are fibrous roots.', 'घास में समान माप की पतली जड़ों का गुच्छा होता है। ये तने के आधार से निकलती हैं। इन्हें झकड़ा (रेशेदार) जड़ कहते हैं।'),
      d => {
        glyph(d, fibrousRootPlant, { at: [140, 115], size: 85, every: 0.12 });
        label(d, [160, 226], cap('Grass: fibrous roots', 'घास: झकड़ा जड़'), { at: 1.8, size: 15, role: 'primary' });
      },
      ['grass'],
      ask(
        cap('Which kind of root has one main root?', 'किस प्रकार की जड़ में एक मुख्य जड़ होती है?'),
        SEED_GROUPS.dicot.root,
        [SEED_GROUPS.monocot.root],
        cap('A tap root has one main root with small side roots.', 'मूसला जड़ में एक मुख्य जड़ और छोटी पार्श्व जड़ें होती हैं।'),
        1,
      ),
    ),
  ],
};

const { dicot: DICOT, monocot: MONOCOT } = SEED_GROUPS;

const seeds: Lesson = {
  id: 'science-ch2-seeds',
  section: 'plants',
  title: cap('Seeds, leaves and roots', 'बीज, पत्ती और जड़'),
  steps: [
    step(
      'link',
      cap('Leaves and roots go together. Net-like veins usually come with a tap root. Parallel veins come with fibrous roots.', 'सामान्यतः जालिकारूपी शिरा-विन्यास वाले पौधों में मूसला जड़ होती है। समांतर शिरा-विन्यास वाले पौधों में झकड़ा जड़ होती है।'),
      d => {
        glyph(d, netLeaf, { at: [85, 60], size: 50 });
        arrow(d, [85, 92], [85, 112], { at: 0.6 });
        glyph(d, tapRootPlant, { at: [85, 145], size: 36, start: 0.9 });
        label(d, [85, 205], cap('Periwinkle', 'सदाबहार'), { at: 1.4 });
        glyph(d, parallelLeaf, { at: [235, 60], size: 50, start: 2 });
        arrow(d, [235, 92], [235, 112], { at: 2.6 });
        glyph(d, fibrousRootPlant, { at: [235, 145], size: 36, start: 2.9 });
        label(d, [235, 205], cap('Lemon grass', 'लेमन घास'), { at: 3.4 });
      },
      ['leaf'],
    ),
    step(
      'gram',
      cap(`Soak gram seeds for 2 to 3 days. Take off the seed coat. The seed splits into ${DICOT.cotyledons} parts. Each part is a seed leaf (cotyledon).`, `चने के बीज 2 से 3 दिन पानी में भिगोओ। बीज आवरण हटाओ। बीज ${DICOT.cotyledons} भागों में बँटा है। हर भाग बीजपत्र कहलाता है।`),
      d => {
        thing(d, 'bowl', { at: [60, 120], size: 34 });
        [[-12, 0], [0, -6], [12, 0]].forEach(([x, y], i) => thing(d, 'seed', { at: [60 + (x ?? 0), 112 + (y ?? 0)], size: 7, start: 0.3 + i * 0.1 }));
        arrow(d, [105, 115], [140, 115], { at: 1 });
        glyph(d, gramSeed, { at: [210, 110], size: 62, start: 1.5, every: 0.3 });
        label(d, [168, 190], cap('Seed leaf', 'बीजपत्र'), { at: 2.8, size: 13 });
        label(d, [252, 190], cap('Seed leaf', 'बीजपत्र'), { at: 3, size: 13 });
        label(d, [210, 220], cap('Gram: 2 seed leaves', 'चना: 2 बीजपत्र'), { at: 3.4, size: 15, role: 'primary' });
      },
      ['gram', 'seed'],
    ),
    step(
      'maize',
      cap(`A maize grain has ${MONOCOT.cotyledons} thin seed leaf. Plants with one seed leaf are monocots. Plants with two are dicots.`, `मक्का के बीज में ${MONOCOT.cotyledons} पतला बीजपत्र होता है। एक बीजपत्र वाले पौधे एकबीजपत्री हैं। दो बीजपत्र वाले द्विबीजपत्री हैं।`),
      d => {
        glyph(d, gramSeed, { at: [85, 100], size: 50 });
        label(d, [85, 180], DICOT.name, { at: 0.5, size: 15 });
        label(d, [85, 200], cap('Gram: 2', 'चना: 2'), { at: 0.7, size: 13 });
        glyph(d, maizeSeed, { at: [235, 100], size: 50, start: 1.2 });
        arrow(d, [290, 60], [250, 82], { at: 2, role: 'accent' });
        label(d, [235, 180], MONOCOT.name, { at: 2.4, size: 15 });
        label(d, [235, 200], cap('Maize: 1', 'मक्का: 1'), { at: 2.6, size: 13 });
      },
      ['corn', 'seed'],
      ask(
        cap('A seed has two seed leaves. What kind of plant is it?', 'एक बीज में दो बीजपत्र हैं। वह कैसा पौधा है?'),
        DICOT.name,
        [MONOCOT.name],
        cap('Plants whose seeds have two seed leaves are dicots, like gram.', 'जिन पौधों के बीज में दो बीजपत्र हों, वे द्विबीजपत्री हैं, जैसे चना।'),
      ),
    ),
    step(
      'summary',
      cap('Dicots like gram: net-like veins and a tap root. Monocots like wheat and maize: parallel veins and fibrous roots.', 'द्विबीजपत्री (चना)— जालिकारूपी शिरा-विन्यास और मूसला जड़। एकबीजपत्री (गेहूँ, मक्का)— समांतर शिरा-विन्यास और झकड़ा जड़।'),
      d => {
        label(d, [85, 34], DICOT.name, { size: 15, role: 'primary' });
        label(d, [235, 34], MONOCOT.name, { size: 15, role: 'primary' });
        d.line([160, 24], [160, 220], { role: 'grid', stroke: 1.5 });
        glyph(d, gramSeed, { at: [85, 66], size: 20, start: 0.4 });
        glyph(d, maizeSeed, { at: [235, 66], size: 20, start: 0.6 });
        glyph(d, netLeaf, { at: [85, 116], size: 34, start: 1.2 });
        glyph(d, parallelLeaf, { at: [235, 116], size: 34, start: 1.4 });
        glyph(d, tapRootPlant, { at: [85, 175], size: 30, start: 2 });
        glyph(d, fibrousRootPlant, { at: [235, 175], size: 30, start: 2.2 });
      },
      ['seed', 'leaf'],
      ask(
        cap('Wheat has fibrous roots. What veins will its leaves have?', 'गेहूँ में झकड़ा जड़ होती है। उसकी पत्तियों में कैसा शिरा-विन्यास होगा?'),
        MONOCOT.veins,
        [DICOT.veins],
        cap('Plants with fibrous roots usually have parallel venation. Wheat is a monocot.', 'झकड़ा जड़ वाले पौधों में सामान्यतः समांतर शिरा-विन्यास होता है। गेहूँ एकबीजपत्री है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 2.2.2 Grouping animals

const movement: Lesson = {
  id: 'science-ch2-movement',
  section: 'animals',
  title: cap('How animals move', 'जंतुओं में गति'),
  steps: [
    step(
      'legs',
      cap('An ant walks on its legs. A goat walks and jumps on its legs.', 'चींटी टाँगों से चलती है। बकरी टाँगों की सहायता से चलती और कूदती है।'),
      d => {
        ground(d);
        animal(d, 'ant', { at: [50, 192], scale: 0.9, move: { at: 0.6, dur: 2, translate: [70, 0] } });
        label(d, [90, 222], cap('Ant: walks', 'चींटी: चलना'), { at: 1 });
        glyph(d, goat, { at: [215, 196], size: 42, standing: true, start: 1.6, move: { at: 2.6, dur: 0.8, translate: [20, -30] } });
        label(d, [230, 222], cap('Goat: walks, jumps', 'बकरी: चलना, कूदना'), { at: 3.4 });
      },
      ['walk', 'jump', 'goat'],
    ),
    step(
      'fly',
      cap('A pigeon and a house-fly walk and fly. They use legs and wings.', 'कबूतर और मक्खी चलते और उड़ते हैं। वे पैर और पंख का उपयोग करते हैं।'),
      d => {
        ground(d);
        standingBird(d, [70, 196], 0);
        animal(d, 'bird', { at: [70, 182], scale: 0.7, start: 1.2, move: { at: 1.4, dur: 1.4, translate: [40, -110] } });
        label(d, [90, 222], cap('Pigeon', 'कबूतर'), { at: 0.8 });
        glyph(d, fly, { at: [230, 150], size: 26, start: 2, move: { at: 2.6, dur: 1.2, translate: [20, -80] } });
        label(d, [230, 222], cap('House-fly', 'मक्खी'), { at: 2.4 });
      },
      ['fly', 'wings', 'पंख'],
    ),
    step(
      'swim',
      cap('A fish swims with its fins. A snail crawls slowly.', 'मछली अपने पखों (फिन) की सहायता से तैरती है। घोंघा धीरे-धीरे रेंगता है।'),
      d => {
        thing(d, 'water', { at: [90, 110], size: 60 });
        animal(d, 'fish', { at: [60, 120], scale: 0.9, start: 0.4, move: { at: 1, dur: 2, translate: [60, -10] } });
        label(d, [90, 190], cap('Fish: swims', 'मछली: तैरना'), { at: 1.2 });
        d.line([180, 160], [300, 160], { role: 'grid', stroke: 2, at: 2 });
        animal(d, 'snail', { at: [205, 152], scale: 0.9, start: 2.2, move: { at: 2.8, dur: 3, translate: [40, 0] } });
        label(d, [235, 190], cap('Snail: crawls', 'घोंघा: रेंगना'), { at: 3 });
      },
      ['swim', 'crawl', 'fish'],
      ask(
        cap('Which body part does a fish use to move?', 'मछली गति के लिए किस अंग का उपयोग करती है?'),
        cap('Fins', 'पख (फिन)'),
        [cap('Legs', 'टाँगें'), cap('Wings', 'पंख')],
        cap('A fish swims in water with the help of its fins.', 'मछली अपने पखों की सहायता से जल में तैरती है।'),
        2,
      ),
    ),
    step(
      'groups',
      cap('Animals fly, walk, run, crawl, jump and swim. We can group them by how they move.', 'जंतु उड़ते, चलते, दौड़ते, रेंगते, कूदते और तैरते हैं। गति के प्रकार के आधार पर उनके समूह बना सकते हैं।'),
      d => {
        const cols: Array<[Bi, number]> = [[cap('Fly', 'उड़ना'), 65], [cap('Walk', 'चलना'), 160], [cap('Swim', 'तैरना'), 255]];
        cols.forEach(([t, x], i) => {
          d.rect([x - 44, 40], [x + 44, 190], { stroke: 2, dash: i === 1, at: i * 0.2 });
          label(d, [x, 32], t, { size: 14, at: i * 0.2 });
        });
        animal(d, 'bird', { at: [65, 85], scale: 0.6, start: 0.8 });
        animal(d, 'butterfly', { at: [65, 145], scale: 0.6, start: 1.1 });
        animal(d, 'dog', { at: [160, 110], scale: 0.5, start: 1.4, action: 'walk' });
        animal(d, 'cow', { at: [160, 180], scale: 0.35, start: 1.7 });
        animal(d, 'fish', { at: [255, 90], scale: 0.6, start: 2 });
        animal(d, 'fish', { at: [255, 150], scale: 0.5, facing: 'left', start: 2.3 });
        label(d, [160, 218], cap('Grouped by movement', 'गति के आधार पर समूह'), { at: 2.8, size: 14 });
      },
      ['अंग', 'animals', 'group'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 2.3 Different surroundings

const bodyPlace: Lesson = {
  id: 'science-ch2-body-and-place',
  section: 'surroundings',
  title: cap('Living in different places', 'विभिन्न परिवेश में जीवन'),
  steps: [
    step(
      'fish',
      cap('A fish lives in water. Its streamlined body and fins help it swim.', 'मछली जल में रहती है। उसका धारारेखित शरीर और पख उसे जल में तैरने में सहायता करते हैं।'),
      d => {
        thing(d, 'water', { at: [160, 90], size: 90 });
        animal(d, 'fish', { at: [140, 120], scale: 1.8, start: 0.6 });
        arrow(d, [80, 175], [112, 135], { at: 1.6, role: 'accent' });
        label(d, [80, 194], cap('Streamlined body', 'धारारेखित शरीर'), { at: 1.8, size: 13 });
        arrow(d, [240, 175], [196, 130], { at: 2.4, role: 'accent' });
        label(d, [240, 194], cap('Fin', 'पख'), { at: 2.6, size: 13 });
      },
      ['fish', 'swim'],
    ),
    step(
      'goat',
      cap('A goat lives where there is grass. It walks with the help of its legs.', 'बकरी घास वाले क्षेत्र में रहती है। वह टाँगों की सहायता से चलती है।'),
      d => {
        ground(d);
        grass(d, [40, 196], 22);
        grass(d, [280, 196], 22);
        glyph(d, goat, { at: [150, 196], size: 70, standing: true, start: 0.5, move: { at: 1.6, dur: 1.6, translate: [30, 0] } });
        arrow(d, [262, 150], [218, 172], { at: 2.6, role: 'accent' });
        label(d, [266, 140], cap('Legs', 'टाँगें'), { at: 2.8, size: 13 });
      },
      ['goat', 'grass', 'walk'],
    ),
    step(
      'places',
      cap('Each kind of place has its own plants and animals: camel in the desert, deodar on mountains, fish in the ocean, lion in the forest.', 'हर क्षेत्र के अपने पौधे और जंतु होते हैं— मरुस्थल में ऊँट, पर्वतीय क्षेत्र में देवदार, महासागर में मछली, जंगल में शेर।'),
      d => {
        d.line([160, 24], [160, 218], { role: 'grid', stroke: 1.5 });
        d.line([28, 120], [292, 120], { role: 'grid', stroke: 1.5 });
        glyph(d, camel(CAMELS.hot), { at: [90, 100], size: 34, standing: true, start: 0.2 });
        label(d, [90, 112], cap('Desert: camel', 'मरुस्थल: ऊँट'), { at: 0.5, size: 12 });
        glyph(d, deodar, { at: [232, 100], size: 34, standing: true, start: 1 });
        label(d, [232, 112], cap('Mountain: deodar', 'पर्वत: देवदार'), { at: 1.3, size: 12 });
        thing(d, 'water', { at: [90, 175], size: 50, start: 1.8 });
        animal(d, 'fish', { at: [90, 165], scale: 0.6, start: 2 });
        label(d, [90, 212], cap('Ocean: fish', 'महासागर: मछली'), { at: 2.2, size: 12 });
        glyph(d, lion, { at: [232, 165], size: 24, start: 2.6 });
        label(d, [232, 212], cap('Forest: lion', 'जंगल: शेर'), { at: 2.9, size: 12 });
      },
      ['desert', 'mountain', 'ocean', 'forest'],
      ask(
        cap('Where do deodar trees grow?', 'देवदार के वृक्ष कहाँ पाए जाते हैं?'),
        cap('In mountain areas', 'पर्वतीय क्षेत्र में'),
        [cap('In the ocean', 'महासागर में'), cap('In the hot desert', 'गरम मरुस्थल में')],
        cap('Maya saw deodar trees in the Himalayas in Himachal Pradesh.', 'माया ने हिमाचल प्रदेश के हिमालयी क्षेत्र में देवदार के वृक्ष देखे।'),
        2,
      ),
    ),
  ],
};

const desertMountain: Lesson = {
  id: 'science-ch2-cactus-deodar',
  section: 'surroundings',
  title: cap('Cactus and deodar', 'नागफनी और देवदार'),
  steps: [
    step(
      'desert',
      cap('A desert has very little water. Days are very hot. Nights are very cold.', 'मरुस्थल में बहुत कम जल होता है। दिन अत्यधिक गरम होते हैं। रातें अत्यधिक ठंडी होती हैं।'),
      d => {
        dunes(d, 28, 292, 170, 0);
        thing(d, 'sun', { at: [90, 70], size: 26, start: 0.4, hideAt: 3 });
        label(d, [90, 125], cap('Day: very hot', 'दिन: अत्यधिक गरम'), { at: 0.8, hideAt: 3 });
        d.at(3);
        thing(d, 'moon', { at: [230, 70], size: 22 });
        thing(d, 'star', { at: [160, 50], size: 8, start: 3.3 });
        thing(d, 'star', { at: [285, 100], size: 8, start: 3.5 });
        label(d, [230, 125], cap('Night: very cold', 'रात: अत्यधिक ठंडी'), { at: 3.6 });
        label(d, [160, 210], cap('Desert', 'मरुस्थल'), { at: 0.2, size: 15 });
      },
      ['desert', 'hot', 'cold'],
    ),
    step(
      'cactus',
      cap('A cactus has a thick, fleshy stem. It stores water. This helps the plant bear the heat.', 'नागफनी का तना मोटा और मांसल होता है। यह जल संगृहीत करता है। इससे पौधा गरमी सहन कर पाता है।'),
      d => {
        dunes(d, 28, 292, 196, 0);
        glyph(d, cactus, { at: [130, 196], size: 80, standing: true, start: 0.3 });
        [[130, 150], [130, 110], [130, 70]].forEach((c, i) => thing(d, 'drop', { at: c as unknown as Pt, size: 9, start: 1.4 + i * 0.4 }));
        thing(d, 'sun', { at: [265, 60], size: 20, start: 0.8 });
        label(d, [250, 130], cap('Stores water', 'जल संग्रह'), { at: 2.8, size: 14 });
      },
      ['desert plant', 'water'],
    ),
    step(
      'deodar',
      cap('Cold mountains get snow. A deodar is cone-shaped and its branches bend down. So the snow slides off.', 'ठंडे पर्वतीय क्षेत्रों में हिमपात होता है। देवदार शंक्वाकार है और शाखाएँ नीचे झुकी हैं। इसलिए बर्फ फिसल जाती है।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [255, 196], size: 45 });
        glyph(d, deodar, { at: [120, 196], size: 85, standing: true, start: 0.4 });
        ([[90, 60], [150, 72], [70, 118]] as Pt[]).forEach((c, i) =>
          d.circle(c, 4, { role: 'grid', fill: 'grid', stroke: 1.5, at: 1.4 + i * 0.2, move: { at: 2.2 + i * 0.3, dur: 1.6, translate: [c[0] < 120 ? -30 : 30, 120 - (c[1] - 60)] } }),
        );
        label(d, [255, 222], cap('Snow slides off', 'बर्फ फिसल जाती है'), { at: 3.8, size: 13 });
      },
      ['snow', 'mountain', 'tree'],
      ask(
        cap('Why does snow slide off a deodar tree?', 'देवदार से बर्फ क्यों फिसल जाती है?'),
        cap('Cone shape, branches bend down', 'शंक्वाकार, झुकी शाखाएँ'),
        [cap('Thick, fleshy stem', 'मोटा, मांसल तना'), cap('Big, flat leaves', 'बड़ी, चपटी पत्तियाँ')],
        cap('Its cone shape and down-bent branches let snow slide off easily.', 'शंक्वाकार आकृति और नीचे झुकी शाखाओं से बर्फ आसानी से फिसल जाती है।'),
        1,
      ),
    ),
  ],
};

const camels: Lesson = {
  id: 'science-ch2-camels',
  section: 'surroundings',
  title: cap('Camels of two deserts', 'दो मरुस्थलों के ऊँट'),
  steps: [
    step(
      'hot',
      cap(`The camel of the hot desert has long legs and broad hooves. They help it walk on sand without sinking. It has ${CAMELS.hot.humps} hump.`, `गरम मरुस्थल के ऊँट के पैर लंबे और खुर चौड़े होते हैं। इससे वह रेत में बिना धँसे चलता है। इसका ${CAMELS.hot.humps} कूबड़ होता है।`),
      d => {
        dunes(d, 28, 292, 196, 0);
        glyph(d, camel(CAMELS.hot), { at: [150, 192], size: 85, standing: true, start: 0.3, every: 0.1 });
        arrow(d, [250, 192], [178, 190], { at: 2.4, role: 'accent' });
        label(d, [262, 172], cap('Broad hooves', 'चौड़े खुर'), { at: 2.6, size: 13 });
        label(d, [160, 226], CAMELS.hot.place, { at: 3, size: 14 });
      },
      ['camel', 'sand', 'desert'],
    ),
    step(
      'cold',
      cap(`The camel of the cold desert is shorter. Its legs are shorter. It has ${CAMELS.cold.humps} humps and long hair.`, `ठंडे मरुस्थल का ऊँट कम ऊँचा होता है। उसके पैर छोटे होते हैं। उसके ${CAMELS.cold.humps} कूबड़ और लंबे बाल होते हैं।`),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [270, 196], size: 34 });
        glyph(d, camel({ ...CAMELS.cold, hair: true }), { at: [140, 196], size: 85, standing: true, start: 0.3, every: 0.1 });
        label(d, [140, 30], cap('2 humps', '2 कूबड़'), { at: 2.4, size: 14 });
        label(d, [160, 226], CAMELS.cold.place, { at: 3, size: 14 });
      },
      ['camel', 'cold', 'hair'],
      ask(
        cap('How many humps does the camel of the cold desert have?', 'ठंडे मरुस्थल के ऊँट के कितने कूबड़ होते हैं?'),
        cap(String(CAMELS.cold.humps), String(CAMELS.cold.humps)),
        [cap(String(CAMELS.hot.humps), String(CAMELS.hot.humps)), cap(String(CAMELS.cold.humps + 1), String(CAMELS.cold.humps + 1))],
        cap('Camels of the cold desert in Ladakh have two humps.', 'लद्दाख के ठंडे मरुस्थल के ऊँटों में दो कूबड़ होते हैं।'),
        1,
      ),
    ),
    step(
      'water',
      cap('A camel stores food in its hump. It passes little urine, its dung is dry and it does not sweat. So it can live for days without water.', 'ऊँट कूबड़ में भोजन संचित करता है। वह कम मूत्र त्यागता है, गोबर सूखा होता है, पसीना नहीं आता। इसलिए वह कई दिन बिना जल के रह सकता है।'),
      d => {
        dunes(d, 28, 292, 196, 0);
        glyph(d, camel(CAMELS.hot), { at: [110, 192], size: 70, standing: true, start: 0.2 });
        d.circle([100, 82], 20, { role: 'accent', stroke: 2.5, dash: true, at: 1 });
        label(d, [100, 40], cap('Food store', 'भोजन संचय'), { at: 1.3, size: 13 });
        thing(d, 'drop', { at: [240, 110], size: 16, start: 2 });
        cross(d, [240, 110], { at: 2.6 });
        label(d, [240, 150], cap('Many days', 'कई दिन बिना'), { at: 2.8, size: 13 });
        label(d, [240, 166], cap('without water', 'जल के'), { at: 2.9, size: 13 });
      },
      ['camel', 'food', 'water'],
    ),
  ],
};

const adaptation: Lesson = {
  id: 'science-ch2-adaptation',
  section: 'surroundings',
  title: cap('Adaptation and habitat', 'अनुकूलन और आवास'),
  steps: [
    step(
      'buraans',
      cap('On windy hilltops, buraans is short with small leaves. In the hills of Sikkim, Pema saw tall buraans plants.', 'तेज हवा वाली पहाड़ की चोटियों पर बुरांस की ऊँचाई कम और पत्ते छोटे होते हैं। सिक्किम के पहाड़ों में पेमा ने बुरांस के लंबे पौधे देखे।'),
      d => {
        d.path([[28, 196], [90, 150], [150, 196]], { role: 'grid', stroke: 2 });
        glyph(d, buraans(false), { at: [90, 158], size: 34, standing: true, start: 0.4 });
        [0, 1, 2].forEach(k => d.path([[30, 70 + k * 18], [70, 66 + k * 18], [110, 72 + k * 18]], { role: 'grid', stroke: 2, at: 1 + k * 0.2 }));
        label(d, [90, 222], cap('Short (windy top)', 'छोटा (तेज हवा)'), { at: 1.6, size: 13 });
        d.line([170, 196], [292, 196], { role: 'grid', stroke: 2, at: 2 });
        glyph(d, buraans(true), { at: [232, 196], size: 62, standing: true, start: 2.2 });
        label(d, [232, 222], cap('Tall (Sikkim)', 'लंबा (सिक्किम)'), { at: 3, size: 13 });
      },
      ['wind', 'mountain'],
    ),
    step(
      'adapt',
      cap('Special features that help a plant or animal live in a place are called adaptations.', 'जो विशेष विशेषताएँ पौधों और जंतुओं को किसी विशेष क्षेत्र में जीवित रहने में सक्षम बनाती हैं, उन्हें अनुकूलन कहते हैं।'),
      d => {
        glyph(d, cactus, { at: [50, 140], size: 30, standing: true });
        label(d, [50, 162], cap('Fleshy stem', 'मांसल तना'), { at: 0.4, size: 12 });
        glyph(d, camel(CAMELS.hot), { at: [125, 140], size: 32, standing: true, start: 0.8 });
        label(d, [125, 162], cap('Hump', 'कूबड़'), { at: 1.2, size: 12 });
        glyph(d, deodar, { at: [200, 140], size: 32, standing: true, start: 1.6 });
        label(d, [200, 162], cap('Cone shape', 'शंक्वाकार'), { at: 2, size: 12 });
        animal(d, 'fish', { at: [270, 120], scale: 0.7, start: 2.4 });
        label(d, [270, 162], cap('Fins', 'पख'), { at: 2.8, size: 12 });
        label(d, [160, 206], cap('Adaptation', 'अनुकूलन'), { at: 3.4, size: 18, role: 'primary' });
      },
      ['adaptation'],
      ask(
        cap('The long legs of the desert camel are an example of what?', 'मरुस्थल के ऊँट के लंबे पैर किसका उदाहरण हैं?'),
        cap('Adaptation', 'अनुकूलन'),
        [cap('Venation', 'शिरा-विन्यास'), cap('Seed leaf', 'बीजपत्र')],
        cap('Long legs help the camel live in the sandy desert. That is an adaptation.', 'लंबे पैर ऊँट को रेतीले मरुस्थल में जीवित रहने में मदद करते हैं। यह अनुकूलन है।'),
      ),
    ),
    step(
      'habitat',
      cap('The place where a plant or animal lives is its habitat. The sea is the habitat of sea turtles. A habitat gives food, water, air and shelter.', 'पौधे और जंतु जिस स्थान पर रहते हैं, वह उनका आवास है। समुद्री कछुओं का आवास समुद्र है। आवास भोजन, जल, वायु और आश्रय देता है।'),
      d => {
        thing(d, 'water', { at: [90, 100], size: 60 });
        animal(d, 'fish', { at: [90, 110], scale: 0.8, start: 0.4 });
        label(d, [90, 160], cap('Sea', 'समुद्र'), { at: 0.8 });
        dunes(d, 170, 292, 140, 1.2);
        glyph(d, camel(CAMELS.hot), { at: [232, 138], size: 38, standing: true, start: 1.4 });
        label(d, [232, 160], cap('Desert', 'मरुस्थल'), { at: 1.8 });
        label(d, [160, 206], cap('Habitat', 'आवास'), { at: 2.4, size: 18, role: 'primary' });
      },
      ['habitat'],
    ),
  ],
};

const habitats: Lesson = {
  id: 'science-ch2-habitats',
  section: 'surroundings',
  title: cap('Land and water habitats', 'थलीय और जलीय आवास'),
  steps: [
    step(
      'land',
      cap('Forests, grasslands, deserts and mountains are habitats on land. They are terrestrial habitats.', 'वन, घास के मैदान, मरुस्थल और पर्वतीय क्षेत्र थल पर रहने वालों के आवास हैं। इन्हें थलीय आवास कहते हैं।'),
      d => {
        ground(d, 150);
        thing(d, 'tree', { at: [50, 150], size: 26 });
        label(d, [50, 175], cap('Forest', 'वन'), { at: 0.3, size: 13 });
        grass(d, [118, 150], 24, 0.8);
        grass(d, [132, 150], 20, 0.9);
        label(d, [125, 175], cap('Grassland', 'घास का मैदान'), { at: 1.1, size: 13 });
        dunes(d, 170, 230, 150, 1.6);
        label(d, [200, 175], cap('Desert', 'मरुस्थल'), { at: 1.8, size: 13 });
        thing(d, 'mountain', { at: [268, 150], size: 26, start: 2.2 });
        label(d, [268, 175], cap('Mountain', 'पर्वत'), { at: 2.4, size: 13 });
        label(d, [160, 214], cap('Terrestrial', 'थलीय आवास'), { at: 3, size: 17, role: 'primary' });
      },
      ['terrestrial', 'forest', 'desert'],
    ),
    step(
      'water',
      cap('Ponds, lakes, rivers and oceans are habitats in water. They are aquatic habitats.', 'तालाब, झील, नदियाँ और महासागर जल में रहने वालों के आवास हैं। इन्हें जलीय आवास कहते हैं।'),
      d => {
        d.circle([60, 120], 26, { role: 'primary', stroke: 2.5 });
        label(d, [60, 175], cap('Pond', 'तालाब'), { at: 0.3, size: 13 });
        d.path(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return [130 + 34 * Math.cos(a) * (1 + 0.1 * Math.sin(3 * a)), 120 + 24 * Math.sin(a)] as Pt; }), { role: 'primary', stroke: 2.5, at: 0.8 });
        label(d, [130, 175], cap('Lake', 'झील'), { at: 1, size: 13 });
        thing(d, 'river', { at: [205, 120], size: 30, start: 1.4 });
        label(d, [205, 175], cap('River', 'नदी'), { at: 1.6, size: 13 });
        thing(d, 'water', { at: [268, 120], size: 26, start: 2 });
        label(d, [268, 175], cap('Ocean', 'महासागर'), { at: 2.2, size: 13 });
        label(d, [160, 214], cap('Aquatic', 'जलीय आवास'), { at: 2.8, size: 17, role: 'primary' });
      },
      ['aquatic habitat', 'जलीय आवास', 'pond', 'river'],
      ask(
        cap('A pond is which kind of habitat?', 'तालाब किस प्रकार का आवास है?'),
        cap('Aquatic', 'जलीय'),
        [cap('Terrestrial', 'थलीय')],
        cap('Ponds, lakes, rivers and oceans are aquatic habitats.', 'तालाब, झील, नदियाँ और महासागर जलीय आवास हैं।'),
        1,
      ),
    ),
    step(
      'frog',
      cap('Some animals, like the frog, live in water and on land. They are called amphibians.', 'मेंढक जैसे कुछ जंतु जल के साथ-साथ थल पर भी रह सकते हैं। इन्हें उभयचर जंतु कहते हैं।'),
      d => {
        d.line([28, 150], [150, 150], { role: 'grid', stroke: 2 });
        thing(d, 'water', { at: [230, 165], size: 62 });
        animal(d, 'frog', { at: [100, 146], scale: 1, start: 0.4, move: { at: 1.4, dur: 1.4, translate: [110, 28] } });
        label(d, [80, 190], cap('Land', 'थल'), { at: 0.6 });
        label(d, [240, 120], cap('Water', 'जल'), { at: 0.8 });
        label(d, [160, 220], cap('Amphibian', 'उभयचर'), { at: 3, size: 17, role: 'primary' });
      },
      ['frog', 'जलीय'],
    ),
  ],
};

const protect: Lesson = {
  id: 'science-ch2-protect',
  section: 'surroundings',
  title: cap('Protecting biodiversity', 'जैव विविधता की रक्षा'),
  steps: [
    step(
      'loss',
      cap('When forests are cut, animals lose their home and food. This is a loss of biodiversity.', 'जब वन काटे जाते हैं, तो जंतुओं से उनका घर और भोजन छिन जाता है। इससे जैव विविधता की हानि होती है।'),
      d => {
        ground(d);
        const xs = [60, 130, 200, 260];
        xs.forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 30, start: i * 0.15, hideAt: 2 + i * 0.3 }));
        xs.forEach((x, i) => glyph(d, stump, { at: [x, 196], size: 14, standing: true, start: 2 + i * 0.3 }));
        animal(d, 'bird', { at: [130, 100], scale: 0.7, start: 0.8, move: { at: 2.4, dur: 1.6, translate: [150, -60] } });
        label(d, [160, 224], cap('Habitat lost', 'आवास की क्षति'), { at: 3.6, size: 15 });
      },
      ['deforestation', 'cutting', 'biodiversity'],
    ),
    step(
      'projects',
      cap(`The tiger and cheetah became few. India started Project Tiger in ${PROJECT_TIGER} and the Cheetah project in ${CHEETAH_PROJECT}.`, `बाघ और चीता की संख्या घट गई। भारत ने ${PROJECT_TIGER} में ‘बाघ परियोजना’ और ${CHEETAH_PROJECT} में ‘चीता पुनर्वास परियोजना’ शुरू की।`),
      d => {
        const x = (y: number): number => 50 + ((y - 1960) / (2030 - 1960)) * 220;
        d.line([40, 130], [280, 130], { stroke: 2.5 });
        [1960, 1980, 2000, 2020].forEach(y => {
          d.line([x(y), 125], [x(y), 135], { stroke: 2 });
          label(d, [x(y), 152], String(y), { size: 12, role: 'grid' });
        });
        d.circle([x(PROJECT_TIGER), 130], 6, { role: 'accent', fill: 'accent', at: 0.8 });
        label(d, [x(PROJECT_TIGER), 100], String(PROJECT_TIGER), { at: 1, size: 15 });
        label(d, [x(PROJECT_TIGER), 80], cap('Project Tiger', 'बाघ परियोजना'), { at: 1.2, size: 13 });
        d.rect([x(CHEETAH_PROJECT) - 6, 124], [x(CHEETAH_PROJECT) + 6, 136], { role: 'primary', fill: 'primary', at: 2 });
        label(d, [x(CHEETAH_PROJECT), 185], String(CHEETAH_PROJECT), { at: 2.2, size: 15 });
        label(d, [x(CHEETAH_PROJECT) - 20, 205], cap('Cheetah project', 'चीता परियोजना'), { at: 2.4, size: 13 });
      },
      ['conservation', 'protect'],
      ask(
        cap('In which year did Project Tiger start?', '‘बाघ परियोजना’ किस वर्ष शुरू हुई?'),
        cap(String(PROJECT_TIGER), String(PROJECT_TIGER)),
        [cap(String(CHEETAH_PROJECT), String(CHEETAH_PROJECT)), cap('1897', '1897')],
        cap('Project Tiger began in 1973 to save the Bengal tiger.', 'बंगाल बाघ को बचाने के लिए 1973 में बाघ परियोजना शुरू हुई।'),
        1,
      ),
    ),
    step(
      'people',
      cap('Janaki Ammal, a botanist, helped record and save India\'s plants. Salim Ali, the "Bird Man of India", listed birds and their habitats.', 'वनस्पतिशास्त्री जानकी अम्माल ने भारत के पौधों की विविधता के संरक्षण में सहायता की। ‘भारत के पक्षी पुरुष’ सालिम अली ने पक्षियों और उनके आवासों को प्रलेखित किया।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'point', look: 'woman', height: 105 });
        thing(d, 'plant', { at: [125, 196], size: 18, start: 0.6 });
        label(d, [90, 224], cap('Janaki Ammal', 'जानकी अम्माल'), { at: 1, size: 13 });
        person(d, { at: [205, 196], pose: 'hold', look: 'adult', height: 110, holding: 'book', start: 1.6 });
        animal(d, 'bird', { at: [268, 90], scale: 0.6, start: 2.2 });
        label(d, [230, 224], cap('Salim Ali', 'सालिम अली'), { at: 2.6, size: 13 });
      },
      ['scientist', 'birds'],
    ),
    step(
      'groves',
      cap('People saved the Silent Valley forest in Kerala from a dam. Sacred groves are forests that local people protect.', 'लोगों ने केरल के साइलेंट वैली वन को बाँध से बचाया। पवित्र उपवन वे वन हैं जिनकी रक्षा स्थानीय समुदाय करता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [50, 196], size: 30 });
        thing(d, 'tree', { at: [105, 196], size: 36, start: 0.2 });
        thing(d, 'river', { at: [170, 160], size: 30, start: 0.5 });
        glyph(d, dam, { at: [170, 160], size: 26, start: 1, dash: true });
        cross(d, [170, 160], { at: 1.6 });
        person(d, { at: [235, 196], pose: 'armsUp', look: 'woman', height: 90, start: 2 });
        person(d, { at: [275, 196], pose: 'wave', look: 'boy', height: 80, start: 2.3, facing: 'left' });
        label(d, [160, 224], cap('Protect the forest', 'वन की रक्षा'), { at: 3, size: 15 });
      },
      ['forest', 'conservation', 'protect'],
      ask(
        cap('What happens to biodiversity when habitats are destroyed?', 'आवास नष्ट होने पर जैव विविधता का क्या होता है?'),
        cap('It is lost', 'हानि होती है'),
        [cap('It grows', 'बढ़ जाती है'), cap('Nothing changes', 'कोई बदलाव नहीं')],
        cap('Plants and animals lose their home and food, so biodiversity is lost.', 'पौधे और जंतु अपने घर और भोजन से वंचित हो जाते हैं, इसलिए जैव विविधता की हानि होती है।'),
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'science',
  number: 2,
  topicId: 'class6.science.2',
  title: { en: 'Diversity in the Living World', hi: 'सजीव जगत में विविधता' },
  sections: SECTIONS,
  lessons: [walk, plantsDiffer, animalsDiffer, biodiversity, groups, plantTypes, venation, roots, seeds, movement, bodyPlace, desertMountain, camels, adaptation, habitats, protect],
};

