/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 5: Plants and Animals Live Together
 * (पेड़-पौधे और पशु-पक्षी हैं साथ). Book: Our Wondrous World, ceev105.pdf / chev105.pdf.
 * Lesson ids start with `c3-evs-ch5-`. Test: __tests__/lineart/class3/evs/chapter5.test.ts.
 *
 * Book order: animals on, around and under plants (the twelve pictures), life in the soil (feel it, what it is made
 * of, who lives in it, after the rain), spotting animals near a plant (activity 2, as a picture task), how animals
 * use plants for food, homes and rest, and Suma's caterpillar (the "Put in order" task). The "Sounds of birds"
 * activity depends on hearing and is left out.
 */
import type { Draw } from '@/lineart/draw';
import { moth } from '@/lineart/gen/hindi/ch13-art';
import { caterpillar } from '@/lineart/gen/science/ch1-glyphs';
import { cocoon } from '@/lineart/gen/science/ch10-life';
import { earthworm } from '@/lineart/gen/science/ch11-treasures';
import { camel, shrub } from '@/lineart/gen/science/ch2-living';
import { monkey } from '@/lineart/gen/social/ch7-9-kit';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  bat,
  beetle,
  cap,
  grassClump,
  grasshopper,
  hollowTrunk,
  label,
  leafOf,
  lizard,
  millipede,
  named,
  owl,
  squirrel,
  tailorNest,
  twigNest,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** What soil is made of (page 65). */
export const SOIL_PARTS = [cap('Broken rocks', 'टूटी चट्टानें'), cap('Old leaves', 'पुरानी पत्तियाँ'), cap('Roots and stems', 'जड़ें और तने'), cap('Insects', 'कीट')] as const;

/** Who lives on top of the soil, and who comes out after rain (pages 65 to 66). */
export const ON_TOP = [cap('Ants', 'चींटियाँ'), cap('Termites', 'दीमक'), cap('Small beetles', 'छोटे कीड़े'), cap('Grasshoppers', 'टिड्डे')] as const;
export const AFTER_RAIN = [cap('Earthworms', 'केंचुए'), cap('Millipedes', 'कनखजूरे')] as const;

/** How animals use plants (pages 67 to 68): food, or a home and a place to rest. */
export const USES: { animal: Bi; use: Bi; food: boolean }[] = [
  { animal: cap('Camel', 'ऊँट'), use: cap('Eats leaves', 'पत्ते खाता है'), food: true },
  { animal: cap('Monkey', 'बंदर'), use: cap('Eats fruits', 'फल खाता है'), food: true },
  { animal: cap('Sunbird', 'सनबर्ड'), use: cap('Drinks nectar', 'फूलों का रस चूसती है'), food: true },
  { animal: cap('Caterpillar', 'इल्ली'), use: cap('Munches leaves', 'पत्तियाँ चबाती है'), food: true },
  { animal: cap('Owl', 'उल्लू'), use: cap('Raises young in a hollow', 'कोटर में बच्चे पालता है'), food: false },
  { animal: cap('Crow', 'कौआ'), use: cap('Builds a nest of twigs', 'तिनकों का घोंसला बनाता है'), food: false },
  { animal: cap('Tailorbird', 'दर्जिन चिड़िया'), use: cap('Stitches leaves for a nest', 'पत्ते सिलकर घोंसला बनाती है'), food: false },
  { animal: cap('Bat', 'चमगादड़'), use: cap('Rests on branches', 'शाखाओं पर आराम करता है'), food: false },
];

/** Suma's caterpillar (page 71), in the right order. */
export const CATERPILLAR_ORDER = [
  cap('It stops eating', 'उसने खाना बंद किया'),
  cap('It forms a cocoon', 'उसने कोकून बनाया'),
  cap('It comes out of the cocoon', 'वह कोकून से बाहर आई'),
  cap('Now it is a butterfly', 'अब वह तितली है'),
  cap('It flies away gently', 'वह धीरे-धीरे उड़ गई'),
] as const;
export const SUMA_MINUTES = 10;

/** The animals in our "spot them" picture (activity 2): four. */
export const SPOT = [cap('Grasshopper', 'टिड्डा'), cap('Ants', 'चींटियाँ'), cap('Butterfly', 'तितली'), cap('Lizard', 'छिपकली')] as const;

const SECTIONS: Section[] = [
  { id: 'together', title: cap('Living together', 'साथ-साथ'), ref: '5' },
  { id: 'soil', title: cap('Life in the soil', 'मिट्टी में जीवन'), ref: '5' },
  { id: 'use', title: cap('How animals use plants', 'पशु-पक्षी पौधों का उपयोग कैसे करते हैं'), ref: '5' },
  { id: 'caterpillar', title: cap("Suma's caterpillar", 'सुमा की इल्ली'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A band of soil below the ground line, with a few stones. */
function soilBand(d: Draw, at = d.t): void {
  d.rect([16, 196], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.15, stroke: 1.5, at });
  ([[40, 214], [120, 226], [200, 210], [276, 224]] as Pt[]).forEach(c => d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 0.4, stroke: 1, at }));
}

/** A big leaf lying flat, with something resting on it. */
function bigLeaf(d: Draw, c: Pt, size: number, at: number): void {
  glyph(d, leafOf('mango'), { at: c, size, start: at, rotate: 70 });
}

/** A branch from the left edge at height y, to x1. */
function branch(d: Draw, y: number, x1: number, at = d.t): void {
  d.path([[16, y + 6], [x1, y]], { stroke: 4, at });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const together: Lesson = {
  id: 'c3-evs-ch5-together',
  section: 'together',
  title: cap('Animals live with plants', 'पौधों के साथ जीव'),
  steps: [
    step(
      'where',
      cap('Wherever plants grow, animals are found. Some live on the plants, some near them, and some even below them.', 'जहाँ पौधे उगते हैं, वहाँ जीव भी मिलते हैं। कुछ पौधों पर, कुछ उनके पास और कुछ उनके नीचे भी रहते हैं।'),
      d => {
        soilBand(d);
        ground(d);
        thing(d, 'tree', { at: [150, 196], size: 70 });
        animal(d, 'bird', { at: [176, 70], scale: 0.7, start: 0.6 });
        animal(d, 'butterfly', { at: [250, 110], scale: 0.8, start: 0.9 });
        animal(d, 'ant', { at: [80, 196], scale: 0.6, start: 1.2 });
        glyph(d, earthworm, { at: [230, 220], size: 20, start: 1.5 });
        label(d, [40, 60], cap('On', 'पर'), { at: 0.7, role: 'primary' });
        label(d, [280, 60], cap('Around', 'आस-पास'), { at: 1, role: 'primary' });
        label(d, [166, 230], cap('Under', 'नीचे'), { at: 1.6, role: 'primary', size: 13 });
      },
      ['tree', 'ant', 'butterfly'],
    ),
    step(
      'leaves',
      cap('A moth rests on a leaf. A caterpillar chews a leaf. A frog rests on a leaf.', 'पत्ते पर पतंगा आराम करता है। इल्ली पत्ती खाती है। मेंढक पत्ते पर आराम करता है।'),
      d => {
        [60, 160, 260].forEach((x, i) => bigLeaf(d, [x, 110], 46, i * 0.5));
        glyph(d, moth, { at: [60, 106], size: 20, start: 0.4 });
        glyph(d, caterpillar, { at: [160, 106], size: 22, start: 0.9 });
        animal(d, 'frog', { at: [260, 120], scale: 0.6, start: 1.4 });
        label(d, [60, 180], cap('Moth', 'पतंगा'), { at: 0.6 });
        label(d, [160, 180], cap('Caterpillar', 'इल्ली'), { at: 1.1 });
        label(d, [260, 180], cap('Frog', 'मेंढक'), { at: 1.6 });
      },
      ['leaf', 'frog'],
    ),
    step(
      'trunks',
      cap('A woodpecker sits on a tree trunk. Squirrels hide and rest in tree hollows. A barbet makes its nest in a hollow.', 'कठफोड़वा पेड़ के तने पर बैठता है। गिलहरियाँ कोटरों में छिपती और आराम करती हैं। बसंत गौरी कोटर में घोंसला बनाती है।'),
      d => {
        ground(d);
        hollowTrunk(d, 90, 30, 90);
        animal(d, 'bird', { at: [62, 140], scale: 0.6, start: 0.6, facing: 'right' });
        glyph(d, squirrel, { at: [90, 82], size: 14, start: 1 });
        hollowTrunk(d, 230, 30, 110, { at: 0.4 });
        animal(d, 'bird', { at: [230, 106], scale: 0.5, start: 1.4 });
        label(d, [80, 218], cap('Woodpecker', 'कठफोड़वा'), { at: 0.8, size: 13 });
        label(d, [140, 60], cap('Squirrel', 'गिलहरी'), { at: 1.2, size: 13 });
        label(d, [230, 218], cap('Barbet', 'बसंत गौरी'), { at: 1.6, size: 13 });
      },
      ['woodpecker', 'squirrel', 'tree'],
    ),
    step(
      'ground',
      cap('Elephants eat grass. Ants build a nest with leaves. Earthworms live in old leaves and soil.', 'हाथी घास खाते हैं। चींटियाँ पत्तियों से घर बनाती हैं। केंचुए सूखी पत्तियों और मिट्टी में रहते हैं।'),
      d => {
        soilBand(d);
        ground(d);
        animal(d, 'elephant', { at: [80, 196], scale: 1.1 });
        grassClump(d, 140, 196, 20, { at: 0.4 });
        glyph(d, tailorNest, { at: [210, 160], size: 22, start: 0.8, rotate: 90 });
        animal(d, 'ant', { at: [210, 184], scale: 0.5, start: 1 });
        glyph(d, earthworm, { at: [260, 218], size: 22, start: 1.4 });
        label(d, [210, 120], cap('Ants', 'चींटियाँ'), { at: 1.1, size: 13 });
        label(d, [270, 186], cap('Earthworm', 'केंचुआ'), { at: 1.6, size: 12 });
      },
      ['elephant', 'ant', 'soil'],
      ask(
        cap('Which animal lives under the ground?', 'कौन-सा जीव धरती के नीचे रहता है?'),
        cap('Earthworm', 'केंचुआ'),
        [cap('Woodpecker', 'कठफोड़वा'), cap('Butterfly', 'तितली')],
        cap('Earthworms live in the soil.', 'केंचुए मिट्टी में रहते हैं।'),
        2,
      ),
    ),
  ],
};

const soil: Lesson = {
  id: 'c3-evs-ch5-soil',
  section: 'soil',
  title: cap('What is soil?', 'मिट्टी क्या है?'),
  steps: [
    step(
      'feel',
      cap('Pick up a little soil near a plant. Is it dry or damp? Rough, smooth, hard or grainy? Look for leaves, stones and insects.', 'पौधे के पास से थोड़ी मिट्टी उठाओ। क्या वह सूखी है या गीली? खुरदरी, चिकनी, कठोर या दानेदार? पत्तियाँ, पत्थर और कीट देखो।'),
      d => {
        d.poly([[40, 170], [80, 110], [150, 100], [200, 170]], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2.5 });
        ([[80, 150], [110, 130], [140, 150], [170, 160], [120, 160]] as Pt[]).forEach((c, i) => d.circle(c, 4, { fill: 'ink', fillOpacity: 0.5, stroke: 1, at: 0.4 + i * 0.05 }));
        glyph(d, leafOf('mango'), { at: [100, 120], size: 12, start: 0.8, rotate: 40 });
        animal(d, 'ant', { at: [150, 128], scale: 0.4, start: 1 });
        ['Rough', 'Smooth', 'Hard', 'Grainy'].forEach((w, i) =>
          label(d, [258, 66 + i * 34], cap(w, ['खुरदरी', 'चिकनी', 'कठोर', 'दानेदार'][i] ?? w), { at: 1.2 + i * 0.2, size: 14 }),
        );
      },
      ['soil', 'touch', 'stone'],
    ),
    step(
      'made-of',
      cap("The Earth's top layer is soil. In it are bits of rock, old leaves, roots and stems, and insects, both living and dead.", 'धरती की ऊपरी परत मिट्टी है। इसमें चट्टान के कण, पुरानी पत्तियाँ, जड़ें, तने और जीवित व मरे हुए कीट मिले होते हैं।'),
      d => {
        d.rect([16, 80], [304, 190], { role: 'accent', fill: 'accent', fillOpacity: 0.15, stroke: 2 });
        ground(d);
        d.line([16, 80], [304, 80], { stroke: 3 });
        grassClump(d, 60, 80, 20);
        grassClump(d, 260, 80, 16);
        ([[64, 160], [72, 150], [58, 148]] as Pt[]).forEach(c => d.poly([[c[0] - 5, c[1]], [c[0], c[1] - 6], [c[0] + 6, c[1] - 1], [c[0] + 2, c[1] + 5]], { fill: 'ink', fillOpacity: 0.5, stroke: 1.5, at: 0.4 }));
        glyph(d, leafOf('mango'), { at: [124, 110], size: 14, start: 0.8, rotate: 80 });
        d.path([[190, 80], [186, 110], [196, 140], [190, 166]], { stroke: 2.5, at: 1.2 });
        d.path([[190, 110], [206, 126]], { stroke: 2, at: 1.2 });
        glyph(d, beetle, { at: [272, 140], size: 12, start: 1.6 });
        label(d, [68, 182], SOIL_PARTS[0], { at: 0.6, size: 12 });
        label(d, [124, 140], SOIL_PARTS[1], { at: 1, size: 12 });
        label(d, [190, 182], SOIL_PARTS[2], { at: 1.4, size: 12 });
        label(d, [272, 170], SOIL_PARTS[3], { at: 1.8, size: 12 });
      },
      ['soil', 'rock', 'leaf'],
      ask(
        cap('What is soil made of?', 'मिट्टी किससे बनी है?'),
        cap('Broken rocks, leaves, roots', 'चट्टानें, पत्तियाँ, जड़ें'),
        [cap('Only water', 'केवल पानी'), cap('Only plastic', 'केवल प्लास्टिक')],
        cap('Soil is made of tiny broken rocks, old leaves, roots, stems and insects.', 'मिट्टी टूटी चट्टानों, पुरानी पत्तियों, जड़ों, तनों और कीटों से बनी है।'),
        0,
      ),
    ),
  ],
};

const soilLife: Lesson = {
  id: 'c3-evs-ch5-soil-life',
  section: 'soil',
  title: cap('Who lives in the soil?', 'मिट्टी में कौन रहता है?'),
  steps: [
    step(
      'top',
      cap('On the top layer of soil, among the grass and leaves, live ants, termites, small beetles and grasshoppers.', 'मिट्टी की ऊपरी परत पर, घास और पत्तियों में, चींटियाँ, दीमक, छोटे कीड़े और टिड्डे रहते हैं।'),
      d => {
        soilBand(d);
        ground(d);
        [30, 110, 200, 290].forEach((x, i) => grassClump(d, x, 196, 22, { at: i * 0.1 }));
        animal(d, 'ant', { at: [70, 196], scale: 0.6, start: 0.4 });
        glyph(d, beetle, { at: [150, 186], size: 10, start: 0.8 });
        glyph(d, grasshopper, { at: [250, 184], size: 18, start: 1.2 });
        label(d, [70, 160], ON_TOP[0], { at: 0.6, size: 13 });
        label(d, [150, 160], cap('Beetle', 'कीड़ा'), { at: 1, size: 13 });
        label(d, [250, 152], cap('Grasshopper', 'टिड्डा'), { at: 1.4, size: 13 });
      },
      ['soil', 'ant', 'insect'],
    ),
    step(
      'rain',
      cap('After rain, the soil gets wet. Earthworms and millipedes crawl out, and grass and plants grow more.', 'बारिश के बाद मिट्टी गीली हो जाती है। केंचुए और कनखजूरे बाहर निकल आते हैं, और घास-पौधे ज्यादा उगते हैं।'),
      d => {
        soilBand(d);
        ground(d);
        thing(d, 'rain', { at: [160, 70], size: 28 });
        glyph(d, earthworm, { at: [80, 188], size: 22, start: 0.8 });
        glyph(d, millipede, { at: [230, 188], size: 24, start: 1.2 });
        [130, 160, 190].forEach((x, i) => grassClump(d, x, 196, 14 + i * 4, { at: 1.4 + i * 0.1 }));
        label(d, [80, 160], AFTER_RAIN[0], { at: 1, size: 13 });
        label(d, [230, 160], AFTER_RAIN[1], { at: 1.4, size: 13 });
      },
      ['rain', 'soil'],
    ),
    step(
      'seeds',
      cap('Some seeds wait in the soil for a long time. They sprout when it rains or when they get water.', 'कुछ बीज लंबे समय तक मिट्टी में पड़े रहते हैं। वर्षा होने या पानी मिलने पर वे अंकुरित हो जाते हैं।'),
      d => {
        soilBand(d);
        ground(d);
        d.circle([90, 214], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 2 });
        d.line([130, 150], [180, 150], { stroke: 2.5, at: 0.6 });
        d.poly([[180, 144], [190, 150], [180, 156]], { fill: 'ink', at: 0.6 });
        thing(d, 'rain', { at: [240, 60], size: 20, start: 0.8 });
        d.circle([240, 214], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.7, stroke: 2, at: 1 });
        d.path([[240, 208], [240, 160]], { role: 'primary', stroke: 3, at: 1.2 });
        glyph(d, leafOf('mango'), { at: [252, 160], size: 10, start: 1.4, rotate: 60 });
        glyph(d, leafOf('mango'), { at: [228, 166], size: 10, start: 1.5, rotate: -60 });
        label(d, [90, 182], cap('Seed', 'बीज'), { at: 0.3, size: 13 });
      },
      ['seed', 'rain'],
      ask(
        cap('When do earthworms come out?', 'केंचुए कब बाहर आते हैं?'),
        cap('When the soil is wet', 'जब मिट्टी गीली हो'),
        [cap('When it is very dry', 'जब बहुत सूखा हो'), cap('When it is windy', 'जब हवा चले')],
        cap('Earthworms and millipedes come out after rain.', 'वर्षा के बाद केंचुए और कनखजूरे बाहर आते हैं।'),
        1,
      ),
    ),
  ],
};

const spot: Lesson = {
  id: 'c3-evs-ch5-spot',
  section: 'soil',
  title: cap('Spot the animals', 'जीवों को खोजो'),
  steps: [
    step(
      'look',
      cap('Look around a plant. An insect hops on the grass. Ants walk on leaves. A butterfly sits on a flower. A lizard rests on a rock.', 'पौधे के आस-पास देखो। घास पर कीट कूदता है। पत्तों पर चींटियाँ चलती हैं। फूल पर तितली बैठी है। चट्टान पर छिपकली है।'),
      d => {
        ground(d);
        grassClump(d, 50, 196, 30);
        glyph(d, grasshopper, { at: [50, 150], size: 14, start: 0.4 });
        glyph(d, shrub, { at: [130, 196], size: 30, standing: true, start: 0.2 });
        animal(d, 'ant', { at: [130, 148], scale: 0.4, start: 0.8 });
        thing(d, 'flower', { at: [210, 160], size: 20, start: 0.3 });
        d.line([210, 172], [210, 196], { role: 'primary', stroke: 2.5, at: 0.3 });
        animal(d, 'butterfly', { at: [210, 140], scale: 0.6, start: 1.2 });
        d.poly([[250, 196], [258, 176], [290, 172], [300, 196]], { fill: 'tint', fillOpacity: 0.5, stroke: 2.5, at: 0.4 });
        glyph(d, lizard, { at: [276, 166], size: 18, start: 1.6 });
      },
      ['insect', 'butterfly'],
    ),
    step(
      'count',
      cap('Count them: one, two, three, four animals near the plant.', 'गिनो: पौधे के पास एक, दो, तीन, चार जीव।'),
      d => {
        ground(d);
        grassClump(d, 50, 196, 30);
        glyph(d, grasshopper, { at: [50, 150], size: 14 });
        glyph(d, shrub, { at: [130, 196], size: 30, standing: true });
        animal(d, 'ant', { at: [130, 148], scale: 0.4 });
        thing(d, 'flower', { at: [210, 160], size: 20 });
        d.line([210, 172], [210, 196], { role: 'primary', stroke: 2.5 });
        animal(d, 'butterfly', { at: [210, 140], scale: 0.6 });
        d.poly([[250, 196], [258, 176], [290, 172], [300, 196]], { fill: 'tint', fillOpacity: 0.5, stroke: 2.5 });
        glyph(d, lizard, { at: [276, 166], size: 18 });
        ([[50, 118], [130, 112], [210, 106], [276, 132]] as Pt[]).forEach((c, i) => {
          d.circle(c, 11, { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.4 });
          d.text([c[0], c[1] + 5], String(i + 1), { size: 14, role: 'accent', at: 0.4 + i * 0.4 });
        });
        SPOT.forEach((s, i) => label(d, [[50, 130, 210, 276][i] ?? 0, 218], s, { at: 2.2, size: 12 }));
      },
      ['insect', 'ant'],
      ask(
        cap('How many animals are in the picture?', 'चित्र में कितने जीव हैं?'),
        cap(String(SPOT.length), String(SPOT.length)),
        [cap('2', '2'), cap('6', '6')],
        cap('A grasshopper, ants, a butterfly and a lizard: four.', 'टिड्डा, चींटियाँ, तितली और छिपकली: चार।'),
        1,
      ),
    ),
  ],
};

const food: Lesson = {
  id: 'c3-evs-ch5-food',
  section: 'use',
  title: cap('Plants give food', 'पौधों से भोजन'),
  steps: [
    step(
      'leaves',
      cap('Animals use plants for food. Camels eat the leaves of plants. Caterpillars munch on leaves.', 'जीव भोजन के लिए पौधों का उपयोग करते हैं। ऊँट पौधों के पत्ते खाते हैं। इल्ली पत्तियाँ चबाती है।'),
      d => {
        ground(d);
        glyph(d, camel({ humps: 1, leg: 0.45 }), { at: [86, 138], size: 54 });
        thing(d, 'tree', { at: [180, 196], size: 40, start: 0.4 });
        bigLeaf(d, [264, 120], 40, 0.8);
        glyph(d, caterpillar, { at: [264, 116], size: 20, start: 1.2 });
        label(d, [100, 218], USES[0]?.animal ?? cap('', ''), { at: 0.6 });
        label(d, [264, 180], USES[3]?.animal ?? cap('', ''), { at: 1.4 });
      },
      ['camel', 'leaf', 'eat'],
    ),
    step(
      'fruit-nectar',
      cap('Monkeys love to eat fruits. Sunbirds and butterflies drink nectar from flowers.', 'बंदर फल खाना पसंद करते हैं। सनबर्ड और तितलियाँ फूलों का रस चूसती हैं।'),
      d => {
        ground(d);
        glyph(d, monkey, { at: [80, 150], size: 40 });
        thing(d, 'banana', { at: [124, 120], size: 14, start: 0.6 });
        thing(d, 'flower', { at: [230, 140], size: 26, start: 0.8 });
        d.line([230, 156], [230, 196], { role: 'primary', stroke: 2.5, at: 0.8 });
        animal(d, 'bird', { at: [196, 118], scale: 0.6, start: 1.2 });
        animal(d, 'butterfly', { at: [272, 112], scale: 0.6, start: 1.4 });
        label(d, [80, 218], USES[1]?.animal ?? cap('', ''), { at: 0.6 });
        label(d, [230, 218], cap('Nectar', 'फूलों का रस'), { at: 1.6, role: 'accent' });
      },
      ['monkey', 'nectar', 'butterfly'],
      ask(
        cap('What do sunbirds drink from flowers?', 'सनबर्ड फूलों से क्या पीती है?'),
        cap('Nectar', 'रस'),
        [cap('Rain water', 'वर्षा का पानी'), cap('Milk', 'दूध')],
        cap('Sunbirds and butterflies drink nectar from flowers.', 'सनबर्ड और तितलियाँ फूलों का रस चूसती हैं।'),
        0,
      ),
    ),
  ],
};

const homes: Lesson = {
  id: 'c3-evs-ch5-homes',
  section: 'use',
  title: cap('Plants give homes', 'पौधों में घर'),
  steps: [
    step(
      'hollow',
      cap('Owls and some other birds use hollows in trees to bring up their young ones.', 'उल्लू और कुछ दूसरे पक्षी अपने बच्चों को पालने के लिए पेड़ों के कोटर का उपयोग करते हैं।'),
      d => {
        ground(d);
        hollowTrunk(d, 160, 20, 100);
        glyph(d, owl, { at: [160, 96], size: 16, start: 0.6 });
        label(d, [240, 100], cap('Owl', 'उल्लू'), { at: 0.9 });
        label(d, [240, 124], cap('in a hollow', 'कोटर में'), { at: 1.1, size: 13 });
      },
      ['owl', 'tree'],
    ),
    step(
      'nests',
      cap('Squirrels and crows use twigs to build nests. Tailorbirds stitch leaves together to make a nest.', 'गिलहरियाँ और कौए तिनकों से घोंसला बनाते हैं। दर्जिन चिड़िया पत्ते सिलकर घोंसला बनाती है।'),
      d => {
        branch(d, 90, 150);
        glyph(d, twigNest, { at: [110, 84], size: 30, start: 0.4 });
        animal(d, 'bird', { at: [110, 64], scale: 0.7, start: 0.8 });
        d.path([[304, 70], [200, 76]], { stroke: 4 });
        glyph(d, tailorNest, { at: [240, 104], size: 30, start: 1.2 });
        label(d, [100, 150], cap('Twig nest', 'तिनकों का घोंसला'), { at: 1, size: 13 });
        label(d, [240, 160], cap('Stitched leaves', 'सिले हुए पत्ते'), { at: 1.4, size: 13 });
      },
      ['nest', 'squirrel'],
    ),
    step(
      'rest',
      cap('Bats and leopards use tree branches to rest and for shelter.', 'चमगादड़ और तेंदुए पेड़ों की शाखाओं पर आराम करते हैं और आश्रय लेते हैं।'),
      d => {
        branch(d, 60, 150);
        glyph(d, bat, { at: [90, 86], size: 22, start: 0.4 });
        d.path([[180, 118], [300, 112]], { stroke: 4, at: 0.6 });
        animal(d, 'cat', { at: [240, 114], scale: 1, start: 0.8 });
        ([[226, 100], [238, 96], [250, 100], [232, 106], [246, 106]] as Pt[]).forEach(c => d.circle(c, 2, { fill: 'ink', stroke: 1, at: 1 }));
        label(d, [90, 150], cap('Bat', 'चमगादड़'), { at: 0.8 });
        label(d, [240, 150], cap('Leopard', 'तेंदुआ'), { at: 1.2 });
      },
      ['bat', 'tree', 'rest'],
      ask(
        cap('How does a tailorbird make its nest?', 'दर्जिन चिड़िया घोंसला कैसे बनाती है?'),
        cap('It stitches leaves', 'पत्ते सिलकर'),
        [cap('It digs in the soil', 'मिट्टी खोदकर'), cap('It uses a hollow', 'कोटर में')],
        cap('A tailorbird stitches leaves together to make its nest.', 'दर्जिन चिड़िया पत्ते सिलकर घोंसला बनाती है।'),
        2,
      ),
    ),
  ],
};

const sumaCaterpillar: Lesson = {
  id: 'c3-evs-ch5-caterpillar',
  section: 'caterpillar',
  title: cap("Suma's caterpillar", 'सुमा की इल्ली'),
  steps: [
    step(
      'found',
      cap(`Suma finds a caterpillar on a tagar plant. It eats tender leaves all the time. She watches it for about ${SUMA_MINUTES} minutes.`, `सुमा तगर के पौधे पर एक इल्ली देखती है। वह लगातार कोमल पत्तियाँ खाती है। सुमा उसे लगभग ${SUMA_MINUTES} मिनट तक देखती है।`),
      d => {
        ground(d);
        named(d, 90, cap('Suma', 'सुमा'), { look: 'girl', height: 84, pose: 'point' });
        glyph(d, shrub, { at: [200, 196], size: 44, standing: true, start: 0.4 });
        glyph(d, caterpillar, { at: [196, 150], size: 14, start: 1 });
        label(d, [200, 218], cap('Tagar plant', 'तगर का पौधा'), { at: 0.8, size: 13 });
        label(d, [270, 60], cap(`${SUMA_MINUTES} minutes`, `${SUMA_MINUTES} मिनट`), { at: 1.4, role: 'accent' });
      },
      ['eat', 'leaf'],
    ),
    step(
      'cocoon',
      cap('One day it stops eating. It forms a cocoon.', 'एक दिन वह खाना बंद कर देती है। वह कोकून बना लेती है।'),
      d => {
        branch(d, 50, 220);
        d.line([150, 54], [150, 70], { stroke: 2 });
        glyph(d, cocoon, { at: [150, 104], size: 32, start: 0.6 });
        label(d, [150, 176], cap('Cocoon', 'कोकून'), { at: 1, role: 'accent' });
      },
      ['cocoon'],
    ),
    step(
      'butterfly',
      cap('It comes out of the cocoon. Now it is a butterfly! It flies away gently.', 'वह कोकून से बाहर आती है। अब वह तितली है! वह धीरे-धीरे उड़ जाती है।'),
      d => {
        branch(d, 50, 220);
        d.line([150, 54], [150, 70], { stroke: 2 });
        glyph(d, cocoon, { at: [150, 104], size: 32 });
        animal(d, 'butterfly', { at: [176, 130], scale: 0.9, start: 0.6, move: { at: 1.4, dur: 1.6, translate: [90, -60] } });
        label(d, [160, 210], cap('Butterfly', 'तितली'), { at: 1, role: 'accent' });
      },
      ['butterfly', 'cocoon'],
      ask(
        cap('What comes out of the cocoon?', 'कोकून से क्या निकलता है?'),
        cap('A butterfly', 'तितली'),
        [cap('An earthworm', 'केंचुआ'), cap('A frog', 'मेंढक')],
        cap('The caterpillar becomes a butterfly inside the cocoon.', 'कोकून के अंदर इल्ली तितली बन जाती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 5,
  topicId: 'class3.world.5',
  title: chapterTitle(3, 'evs', 5),
  sections: SECTIONS,
  lessons: [together, soil, soilLife, spot, food, homes, sumaCaterpillar],
};
