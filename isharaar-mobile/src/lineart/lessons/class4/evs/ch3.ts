/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 3: Nature Trail (प्रकृति की पाठशाला).
 * Book: Our Wondrous World, deev103.pdf / dhev103.pdf. Lesson ids start with `c4-evs-ch3-`.
 * Test: __tests__/lineart/class4/evs/chapter3.test.ts.
 *
 * Book order: the trail at Pachmarhi with Abha Didi, the forest safety rules, animals on land and birds in the sky,
 * the Indian Giant Squirrel and the spectacled monkey, the pond (gaur, footprints, a rabbit), the hornbill and other
 * birds, beaks and claws (and the food-picking activity), the bird diary, animals in and near water, insects, leaves
 * and their veins (and the leaf rubbing), and the 'web of life' game.
 */
import type { Draw } from '@/lineart/draw';
import { parallelLeaf, netLeaf } from '@/lineart/gen/science/ch2-living';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bee,
  birdHead,
  cap,
  claw,
  crab,
  crayon,
  cross,
  deer,
  gaur,
  gharial,
  grasshopper,
  hoofPrint,
  hornbill,
  jeep,
  label,
  labelled,
  lifeWeb,
  named,
  owl,
  panel,
  pawPrint,
  peacock,
  rabbit,
  spectacledMonkey,
  squirrel,
  tick,
  turtle,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

export const TRAIL = { place: cap('Pachmarhi', 'पचमढ़ी'), state: cap('Madhya Pradesh', 'मध्य प्रदेश'), guide: cap('Abha Didi', 'आभा दीदी') } as const;

/** The forest safety rules (DOs and DON'Ts), in the book's order. */
export const SAFETY_RULES = [
  cap('Be careful in a new place', 'नए स्थान पर सावधान रहो'),
  cap('Do not tease animals', 'पशुओं को परेशान मत करो'),
  cap('Do not feed animals', 'पशुओं को खाना मत खिलाओ'),
  cap('Do not damage trees and flowers', 'पेड़ों और फूलों को हानि मत पहुँचाओ'),
  cap('Do not bring pets or weapons', 'पालतू पशु या हथियार मत लाओ'),
  cap('Do not bring polythene bags', 'पॉलीथीन की थैलियाँ मत लाओ'),
  cap('Do not damage public property', 'सार्वजनिक संपत्ति को हानि मत पहुँचाओ'),
  cap('Do not throw garbage in the forest', 'जंगल में कचरा मत फेंको'),
] as const;

/** Beaks and what they are for (pages 44 to 46). */
export const BEAKS = [
  { bird: cap('Eagle', 'बाज'), beak: 'hook', use: cap('Catches prey', 'शिकार पकड़ता है') },
  { bird: cap('Sunbird', 'शकरखोरा'), beak: 'long', use: cap('Drinks nectar', 'मकरंद पीता है') },
  { bird: cap('Sparrow', 'गौरैया'), beak: 'short', use: cap('Cracks seeds', 'बीज तोड़ती है') },
] as const;

/** How animals in and near water move (the book's table, page 48). */
export const WATER_MOVES = [
  { animal: cap('Fish', 'मछली'), move: cap('Swims', 'तैरती है') },
  { animal: cap('Crab', 'केकड़ा'), move: cap('Walks', 'चलता है') },
  { animal: cap('Frog', 'मेंढक'), move: cap('Jumps', 'कूदता है') },
] as const;

/** An insect's body (Arya, page 49). */
export const INSECT = { legPairs: 3, antennaPairs: 1, wingPairs: 2 } as const;
export const INSECT_LEGS = INSECT.legPairs * 2;

/** The book's example leaf (page 50). */
export const LEMON_LEAF = { colour: cap('Green', 'हरा'), shape: cap('Oval', 'अंडाकार'), texture: cap('Smooth', 'चिकना'), other: cap('Strong smell', 'तीव्र गंध') } as const;

/** The web-of-life cards drawn in the game lesson (the book's own examples: tree, bird, river, fish, deer, tiger, the Sun, plants). */
export const WEB: readonly Bi[] = [
  cap('Sun', 'सूरज'),
  cap('Tree', 'पेड़'),
  cap('Bird', 'पक्षी'),
  cap('Tiger', 'बाघ'),
  cap('Fish', 'मछली'),
  cap('River', 'नदी'),
  cap('Deer', 'हिरण'),
  cap('Plants', 'पौधे'),
];
const WEB_DEER = 6;
/** Links: Sun-Tree, Sun-Plants, Tree-Bird, Plants-Deer, Deer-Tiger, River-Fish, River-Plants, River-Deer. */
export const WEB_LINKS: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 7],
  [1, 2],
  [7, 6],
  [6, 3],
  [5, 4],
  [5, 7],
  [5, 6],
];

const SECTIONS: Section[] = [
  { id: 'trail', title: cap('The adventure begins', 'रोमांच की शुरुआत'), ref: '3' },
  { id: 'animals', title: cap('Animals in the forest', 'जंगल के जंतु'), ref: '3' },
  { id: 'birds', title: cap('Birds, beaks and claws', 'पक्षी, चोंच और पंजे'), ref: '3' },
  { id: 'water', title: cap('Animals in water', 'पानी के जंतु'), ref: '3' },
  { id: 'insects', title: cap('Tiny animals', 'छोटे जंतु'), ref: '3' },
  { id: 'leaves', title: cap('Leaves', 'पत्तियाँ'), ref: '3' },
  { id: 'web', title: cap('The web of life', 'जीवन-तंतु'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A row of forest trees along the ground. */
function forest(d: Draw, xs: readonly number[], at = d.t, size = 28): void {
  xs.forEach((x, i) => thing(d, 'tree', { at: [x, 196], size, start: at + i * 0.1 }));
}

/** A pond: an oval of water with ripples. */
function pond(d: Draw, c: Pt, rx: number, ry: number, at = d.t): void {
  d.poly(arc(c, rx, 0, 360, 24, ry), { stroke: 2.5, role: 'primary', fill: 'tint', fillOpacity: 0.8, at });
  d.path(arc([c[0] - rx * 0.3, c[1]], rx * 0.25, 200, 340, 6, ry * 0.2), { stroke: 1.5, role: 'grid', at });
  d.path(arc([c[0] + rx * 0.3, c[1] + ry * 0.3], rx * 0.2, 200, 340, 6, ry * 0.2), { stroke: 1.5, role: 'grid', at });
}

/** A rule card: a picture area and a do / don't mark. */
function ruleCard(d: Draw, a: Pt, b: Pt, ok: boolean, at = d.t): void {
  panel(d, a, b, { at });
  if (ok) tick(d, [b[0] - 16, a[1] + 16], { at: at + 0.6 });
  else cross(d, [b[0] - 16, a[1] + 16], { at: at + 0.6 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const trail: Lesson = {
  id: 'c4-evs-ch3-trail',
  section: 'trail',
  title: cap('A nature trail at Pachmarhi', 'पचमढ़ी में प्रकृति की सैर'),
  steps: [
    step(
      'arrive',
      cap(`Students and their teacher go on a nature trail at ${TRAIL.place.en} in ${TRAIL.state.en}.`, `विद्यार्थी अपने शिक्षक के साथ ${TRAIL.state.hi} के ${TRAIL.place.hi} में प्रकृति की सैर पर जाते हैं।`),
      d => {
        ground(d);
        forest(d, [40, 280], 0, 30);
        jeep(d, 160, 196, { at: 0.3, w: 100 });
        [130, 160].forEach((x, i) => person(d, { at: [x, 166], look: i ? 'girl' : 'boy', height: 40, start: 0.5 }));
        label(d, [160, 60], TRAIL.place, { size: 18, at: 1 });
      },
      ['forest', 'jeep'],
    ),
    step(
      'abha',
      cap(`${TRAIL.guide.en} is a nature scientist. She studies plants and animals, and she guides the group.`, `${TRAIL.guide.hi} एक प्रकृति वैज्ञानिक हैं। वे पेड़-पौधों और जंतुओं का अध्ययन करती हैं और समूह का मार्गदर्शन करती हैं।`),
      d => {
        ground(d);
        named(d, 80, TRAIL.guide, { look: 'woman', pose: 'point' });
        [170, 200, 230, 260].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 66, facing: 'left', start: 0.4 + i * 0.1 }));
        glyph(d, netLeaf, { at: [150, 60], size: 22, start: 1 });
        animal(d, 'butterfly', { at: [210, 70], scale: 0.8, start: 1.2 });
      },
      ['scientist', 'tree', 'animals'],
    ),
    step(
      'no-harm',
      cap('Abha Didi says we must take care not to harm the plants and animals of the forest.', 'आभा दीदी कहती हैं कि हमें जंगल के पौधों और जंतुओं को कोई हानि नहीं पहुँचानी है।'),
      d => {
        ground(d);
        forest(d, [60, 120], 0, 28);
        glyph(d, deer, { at: [230, 196], size: 40, standing: true, start: 0.4 });
        tick(d, [160, 70], { at: 1 });
      },
      ['forest', 'animals', 'protect'],
      ask(
        cap('Who is Abha Didi?', 'आभा दीदी कौन हैं?'),
        cap('A nature scientist', 'प्रकृति वैज्ञानिक'),
        [cap('A bus driver', 'बस चालक'), cap('A shopkeeper', 'दुकानदार')],
        cap('She studies plants and animals and guides the trail.', 'वे पेड़-पौधों और जंतुओं का अध्ययन करती हैं और सैर में मार्गदर्शन करती हैं।'),
        0,
      ),
    ),
  ],
};

const rules: Lesson = {
  id: 'c4-evs-ch3-rules',
  section: 'trail',
  title: cap('Safety rules in a forest', 'जंगल के सुरक्षा नियम'),
  steps: [
    step(
      'careful',
      cap('Rule 1: be careful in a new place. Stay with your group.', 'नियम 1: नए स्थान पर सावधान रहो। अपने समूह के साथ रहो।'),
      d => {
        ground(d);
        forest(d, [40, 290], 0, 26);
        [110, 140, 170, 200].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 66, pose: 'walk', start: 0.2 + i * 0.1 }));
        tick(d, [160, 70], { at: 1 });
      },
      ['careful', 'group'],
    ),
    step(
      'tease-feed',
      cap('Do not tease animals. Do not feed them.', 'पशुओं को परेशान मत करो। उन्हें खाना मत खिलाओ।'),
      d => {
        ruleCard(d, [20, 40], [150, 200], false);
        ruleCard(d, [170, 40], [300, 200], false, 0.8);
        glyph(d, deer, { at: [70, 180], size: 26, standing: true });
        person(d, { at: [120, 180], look: 'boy', height: 60, pose: 'throw', facing: 'left', start: 0.3 });
        person(d, { at: [204, 180], look: 'girl', height: 60, pose: 'hold', holding: 'banana', start: 0.9 });
        glyph(d, deer, { at: [266, 180], size: 26, standing: true, facing: 'left', start: 0.9 });
      },
      ['animals', 'trouble', 'food'],
    ),
    step(
      'trees',
      cap('Do not damage trees and flowers.', 'पेड़ों और फूलों को हानि मत पहुँचाओ।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [110, 196], size: 34 });
        [200, 230, 260].forEach((x, i) => thing(d, 'flower', { at: [x, 180], size: 14, start: 0.4 + i * 0.1 }));
        cross(d, [160, 60], { at: 1 });
        label(d, [160, 222], cap('Leave them as they are', 'उन्हें वैसे ही रहने दो'), { at: 1.2 });
      },
      ['tree', 'flower', 'break'],
    ),
    step(
      'garbage',
      cap('Do not bring polythene bags, and do not throw garbage in the forest. No pets or weapons either.', 'पॉलीथीन की थैलियाँ मत लाओ और जंगल में कचरा मत फेंको। पालतू पशु या हथियार भी मत लाओ।'),
      d => {
        ruleCard(d, [20, 40], [150, 200], false);
        ruleCard(d, [170, 40], [300, 200], false, 0.6);
        d.path([[60, 150], [62, 100], [74, 92], [78, 108], [96, 108], [100, 92], [112, 100], [114, 150]], { stroke: 2.5, at: 0.2 });
        d.line([60, 150], [114, 150], { stroke: 2.5, at: 0.2 });
        animal(d, 'dog', { at: [236, 180], scale: 0.6, start: 0.8 });
        label(d, [85, 186], cap('Polythene bag', 'पॉलीथीन थैली'), { size: 12, at: 0.4 });
      },
      ['garbage', 'bag', 'pet'],
      ask(
        cap('Which one is a rule in the forest?', 'जंगल में कौन-सा नियम है?'),
        cap('Do not feed animals', 'पशुओं को खाना मत खिलाओ'),
        [cap('Bring a pet along', 'पालतू पशु साथ लाओ'), cap('Pick the flowers', 'फूल तोड़ो')],
        cap('Feeding wild animals can harm them. The book lists it as a rule.', 'जंगली पशुओं को खिलाने से उन्हें हानि हो सकती है। यह एक नियम है।'),
        1,
      ),
    ),
  ],
};

const landSky: Lesson = {
  id: 'c4-evs-ch3-land-sky',
  section: 'animals',
  title: cap('Animals on land, birds in the sky', 'धरती पर जंतु, आकाश में पक्षी'),
  steps: [
    step(
      'two-groups',
      cap('In the forest, some animals walk on land. Birds fly in the sky.', 'जंगल में कुछ जंतु धरती पर चलते हैं। पक्षी आकाश में उड़ते हैं।'),
      d => {
        ground(d);
        d.line([16, 110], [304, 110], { stroke: 1.5, role: 'grid', dash: true });
        label(d, [40, 34], cap('Sky', 'आकाश'), { anchor: 'start', size: 13 });
        label(d, [40, 130], cap('Land', 'धरती'), { anchor: 'start', size: 13 });
        [140, 200, 260].forEach((x, i) => animal(d, 'bird', { at: [x, 70 + (i % 2) * 14], scale: 0.8, start: 0.3 + i * 0.2, move: { at: 0.6, dur: 1.4, translate: [10, -6] } }));
        animal(d, 'elephant', { at: [110, 196], scale: 0.9, start: 1 });
        glyph(d, deer, { at: [230, 196], size: 34, standing: true, start: 1.2 });
      },
      ['animals', 'birds', 'sky'],
    ),
    step(
      'elephant',
      cap('An elephant has a long trunk. It takes food and water with it.', 'हाथी की लंबी सूँड होती है। वह इससे खाना और पानी लेता है।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [130, 196], scale: 1.3 });
        thing(d, 'water', { at: [250, 180], size: 20, start: 0.6 });
        label(d, [130, 222], cap('Long trunk', 'लंबी सूँड'), { at: 0.4 });
      },
      ['elephant', 'water', 'food'],
    ),
    step(
      'sparrow',
      cap('A sparrow has a short, strong beak. It cracks seeds with it.', 'गौरैया की चोंच छोटी और कठोर होती है। वह इससे बीज तोड़ती है।'),
      d => {
        labelled(d, birdHead('short'), [130, 110], 48, cap('Sparrow', 'गौरैया'), { gap: 20 });
        [220, 240, 260].forEach((x, i) => thing(d, 'seed', { at: [x, 140], size: 8, start: 0.5 + i * 0.1 }));
      },
      ['sparrow', 'seed'],
      ask(
        cap('What does an elephant use its trunk for?', 'हाथी अपनी सूँड का उपयोग किसलिए करता है?'),
        cap('To take food and water', 'खाना और पानी लेने के लिए'),
        [cap('To fly', 'उड़ने के लिए'), cap('To crack seeds', 'बीज तोड़ने के लिए')],
        cap('Its long trunk takes in food and water.', 'लंबी सूँड से वह खाना और पानी लेता है।'),
        0,
      ),
    ),
  ],
};

const squirrelMonkey: Lesson = {
  id: 'c4-evs-ch3-squirrel-monkey',
  section: 'animals',
  title: cap('A giant squirrel and a spectacled monkey', 'विशाल गिलहरी और चश्मेदार बंदर'),
  steps: [
    step(
      'squirrel',
      cap('The Indian Giant Squirrel is a big, red squirrel. It lives in Pachmarhi and some other places.', 'भारतीय विशाल गिलहरी एक बड़ी, लाल रंग की गिलहरी है। यह पचमढ़ी और कुछ अन्य स्थानों पर पाई जाती है।'),
      d => {
        d.line([30, 170], [290, 156], { stroke: 3 });
        glyph(d, squirrel, { at: [160, 164], size: 54, standing: true, start: 0.3 });
        label(d, [160, 210], cap('Big and red', 'बड़ी और लाल'), { at: 0.8 });
      },
      ['squirrel', 'big'],
    ),
    step(
      'monkey',
      cap('The spectacled monkey has pale patches round its eyes. They look like spectacles. It is the state animal of Tripura.', 'चश्मेदार बंदर की आँखों के चारों ओर सफ़ेद घेरे होते हैं, जैसे चश्मा। यह त्रिपुरा का राज्य पशु है।'),
      d => {
        glyph(d, spectacledMonkey, { at: [120, 110], size: 56 });
        arrow(d, [200, 80], [150, 100], { at: 0.8 });
        label(d, [240, 76], cap('Like spectacles', 'चश्मे जैसा'), { size: 13, at: 0.8 });
        label(d, [120, 200], cap('Tripura', 'त्रिपुरा'), { size: 16, at: 1.2 });
      },
      ['monkey', 'eye', 'state'],
      ask(
        cap('Which animal is the state animal of Tripura?', 'त्रिपुरा का राज्य पशु कौन है?'),
        cap('Spectacled monkey', 'चश्मेदार बंदर'),
        [cap('Indian Giant Squirrel', 'भारतीय विशाल गिलहरी'), cap('Gaur', 'गौर')],
        cap('The white patches round its eyes give it its name.', 'आँखों के चारों ओर सफ़ेद घेरों से इसका यह नाम पड़ा।'),
        1,
      ),
    ),
  ],
};

const pondStop: Lesson = {
  id: 'c4-evs-ch3-pond',
  section: 'animals',
  title: cap('At the pond', 'तालाब पर'),
  steps: [
    step(
      'gaur',
      cap('At a pond the students spot gaur. A gaur looks like a buffalo, yet it is stronger, with shorter horns.', 'तालाब के पास विद्यार्थी गौर देखते हैं। वे भैंसों जैसे दिखते हैं, पर अधिक ताकतवर होते हैं और उनके सींग छोटे होते हैं।'),
      d => {
        ground(d);
        pond(d, [240, 206], 70, 16);
        glyph(d, gaur, { at: [120, 196], size: 56, standing: true, start: 0.3 });
        arrow(d, [190, 100], [170, 128], { at: 1 });
        label(d, [216, 92], cap('Short horns', 'छोटे सींग'), { size: 13, at: 1 });
        label(d, [120, 222], cap('Gaur', 'गौर'), { at: 0.6 });
      },
      ['buffalo', 'strength'],
    ),
    step(
      'footprints',
      cap('Arya sees footprints in the mud. Which animals came to drink water? Look at the shapes.', 'आर्या मिट्टी में पैरों के निशान देखती है। कौन-से जंतु पानी पीने आए थे? आकार देखो।'),
      d => {
        d.rect([20, 150], [300, 210], { stroke: 1.5, role: 'grid', fill: 'grid', fillOpacity: 0.25 });
        ([[60, 170], [100, 186], [140, 170]] as Pt[]).forEach((c, i) => glyph(d, hoofPrint, { at: c, size: 12, start: 0.3 + i * 0.3 }));
        ([[200, 186], [240, 170], [280, 186]] as Pt[]).forEach((c, i) => glyph(d, pawPrint, { at: c, size: 12, start: 1.2 + i * 0.3 }));
        label(d, [100, 130], cap('Hooves: a deer?', 'खुर: हिरण?'), { size: 13, at: 1 });
        label(d, [240, 130], cap('Paws: a tiger?', 'पंजे: बाघ?'), { size: 13, at: 2 });
      },
      ['foot', 'soil'],
    ),
    step(
      'rabbit',
      cap('Sarthak spots a rabbit munching grass nearby.', 'सार्थक पास में घास खाता एक खरगोश देखता है।'),
      d => {
        ground(d);
        glyph(d, rabbit, { at: [150, 196], size: 34, standing: true });
        [190, 204, 218].forEach(x => d.path([[x, 196], [x + 3, 178], [x + 6, 196]], { stroke: 2, role: 'primary', at: 0.4 }));
        named(d, 60, cap('Sarthak', 'सार्थक'), { look: 'boy', height: 80, pose: 'point', at: 0.6 });
      },
      ['grass'],
      ask(
        cap('A gaur looks like which animal?', 'गौर किस जंतु जैसा दिखता है?'),
        cap('A buffalo', 'भैंस'),
        [cap('A rabbit', 'खरगोश'), cap('A squirrel', 'गिलहरी')],
        cap('Gaur look like buffaloes, but are stronger, with shorter horns.', 'गौर भैंसों जैसे दिखते हैं, पर अधिक ताकतवर और छोटे सींगों वाले होते हैं।'),
        2,
      ),
    ),
  ],
};

const birds: Lesson = {
  id: 'c4-evs-ch3-hornbill',
  section: 'birds',
  title: cap('The hornbill and other birds', 'धनेश और दूसरे पक्षी'),
  steps: [
    step(
      'hornbill',
      cap('This bird has a long tail and a big curved beak. Something like a horn grows on its head, so it is called a hornbill.', 'इस पक्षी की पूँछ लंबी और चोंच बड़ी मुड़ी हुई है। सिर पर सींग जैसी संरचना है, इसलिए इसे धनेश (हॉर्नबिल) कहते हैं।'),
      d => {
        glyph(d, hornbill, { at: [160, 110], size: 80 });
        arrow(d, [250, 50], [210, 70], { at: 0.8 });
        label(d, [262, 44], cap('Horn', 'सींग'), { size: 13, at: 0.8 });
        label(d, [160, 214], cap('Hornbill', 'धनेश'), { size: 16, at: 1.2 });
      },
      ['birds'],
    ),
    step(
      'peacock-owl',
      cap('Some birds, like the peacock, are colourful. Owls have sharp eyes that help them see at night.', 'कुछ पक्षी, जैसे मोर, रंग-बिरंगे होते हैं। उल्लू की नज़र तेज़ होती है, जिससे वह रात में देख पाता है।'),
      d => {
        ground(d);
        glyph(d, peacock, { at: [90, 196], size: 62, standing: true });
        thing(d, 'moon', { at: [270, 40], size: 16, start: 0.6 });
        glyph(d, owl, { at: [234, 120], size: 46, start: 0.8 });
        label(d, [90, 222], cap('Peacock', 'मोर'), { at: 0.4 });
        label(d, [234, 186], cap('Owl', 'उल्लू'), { at: 1 });
      },
      ['peacock', 'owl', 'night'],
      ask(
        cap('Which bird can see well at night?', 'कौन-सा पक्षी रात में अच्छी तरह देख सकता है?'),
        cap('Owl', 'उल्लू'),
        [cap('Peacock', 'मोर'), cap('Sparrow', 'गौरैया')],
        cap('Owls have sharp eyesight that helps them at night.', 'उल्लू की तेज़ नज़र रात में उसकी मदद करती है।'),
        0,
      ),
    ),
  ],
};

const beaks: Lesson = {
  id: 'c4-evs-ch3-beaks',
  section: 'birds',
  title: cap('Beaks and claws', 'चोंच और पंजे'),
  steps: [
    step(
      'tools',
      cap('Try picking up grains, berries and nuts with a spoon, a toothpick or two sticks. Each food needs a different tool.', 'चम्मच, टूथपिक या दो डंडियों से अनाज, बेर और मेवे उठाकर देखो। हर भोजन के लिए अलग औज़ार चाहिए।'),
      d => {
        thing(d, 'bowl', { at: [160, 170], size: 40 });
        [140, 156, 172, 186].forEach(x => d.circle([x, 156], 4, { stroke: 2, role: 'accent', at: 0.2 }));
        thing(d, 'spoon', { at: [60, 100], size: 22, start: 0.5 });
        d.line([150, 50], [160, 110], { stroke: 2, at: 0.9 });
        d.line([240, 50], [226, 110], { stroke: 3, at: 1.3 });
        d.line([262, 50], [236, 110], { stroke: 3, at: 1.3 });
        label(d, [60, 140], cap('Spoon', 'चम्मच'), { size: 13, at: 0.6 });
        label(d, [155, 40], cap('Toothpick', 'टूथपिक'), { size: 13, at: 1 });
        label(d, [250, 130], cap('Sticks', 'डंडियाँ'), { size: 13, at: 1.4 });
      },
      ['spoon', 'food'],
    ),
    step(
      'eagle',
      cap('An eagle catches its prey with its hooked, pointed beak and its sharp claws.', 'बाज की चोंच नुकीली और मुड़ी हुई होती है, और पंजे भी नुकीले होते हैं। इनसे वह शिकार पकड़ता है।'),
      d => {
        labelled(d, birdHead('hook'), [110, 100], 50, cap('Curved beak', 'मुड़ी चोंच'), { gap: 22 });
        labelled(d, claw, [240, 110], 40, cap('Sharp claws', 'नुकीले पंजे'), { start: 0.8, gap: 22 });
      },
      ['eagle', 'birds', 'sharp'],
    ),
    step(
      'sunbird',
      cap('A sunbird has a long beak. It drinks nectar from flowers.', 'शकरखोरा की चोंच लंबी होती है। वह फूलों से मकरंद पीता है।'),
      d => {
        labelled(d, birdHead('long'), [120, 100], 48, cap('Sunbird', 'शकरखोरा'), { gap: 22 });
        thing(d, 'flower', { at: [230, 140], size: 30, start: 0.6 });
      },
      ['birds', 'flower', 'nectar'],
    ),
    step(
      'guess',
      cap('Look at a bird’s beak and claws. You can guess what it eats.', 'किसी पक्षी की चोंच और पंजे देखो। तुम अनुमान लगा सकते हो कि वह क्या खाता है।'),
      d => {
        BEAKS.forEach((b, i) => {
          const x = 60 + i * 100;
          glyph(d, birdHead(b.beak), { at: [x, 80], size: 30, start: i * 0.5 });
          label(d, [x, 140], b.bird, { size: 13, at: i * 0.5 + 0.2 });
          label(d, [x, 168], b.use, { size: 12, role: 'primary', at: i * 0.5 + 0.4 });
        });
      },
      ['birds', 'food'],
      ask(
        cap('A bird has a long, thin beak. What does it eat?', 'एक पक्षी की चोंच लंबी और पतली है। वह क्या खाता है?'),
        cap('Nectar from flowers', 'फूलों का मकरंद'),
        [cap('Prey it catches', 'पकड़ा हुआ शिकार'), cap('Hard seeds', 'कठोर बीज')],
        cap('A sunbird’s long beak reaches nectar inside flowers.', 'शकरखोरा की लंबी चोंच फूल के अंदर मकरंद तक पहुँचती है।'),
        1,
      ),
    ),
  ],
};

const birdDiary: Lesson = {
  id: 'c4-evs-ch3-bird-diary',
  section: 'birds',
  title: cap('Keep a bird diary', 'पक्षी डायरी बनाओ'),
  steps: [
    step(
      'watch',
      cap('Sit quietly by a tree. Pick one bird and watch it: the way it moves, its food and its perch.', 'किसी पेड़ के पास चुपचाप बैठो। एक बार में एक पक्षी को देखो: वह कैसे चलता है, क्या खाता है और कहाँ बैठता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [210, 196], size: 40 });
        animal(d, 'bird', { at: [196, 92], scale: 0.7, start: 0.5 });
        person(d, { at: [80, 196], look: 'girl', height: 70, pose: 'sit', start: 0.2 });
        d.path([[96, 140], [180, 98]], { stroke: 1.5, role: 'grid', dash: true, at: 0.8 });
      },
      ['birds', 'see', 'tree'],
    ),
    step(
      'note',
      cap('Write it down: the colours of its head, back and wings, the shape of its beak and the colour of its legs.', 'लिखो: उसके सिर, पीठ और पंखों का रंग, चोंच का आकार और पैरों का रंग।'),
      d => {
        d.rect([60, 30], [260, 210], { stroke: 2.5, role: 'primary', fill: 'tint', fillOpacity: 0.5 });
        label(d, [160, 54], cap('My Bird Diary', 'मेरी पक्षी डायरी'), { size: 15 });
        [cap('Head colour', 'सिर का रंग'), cap('Wing colour', 'पंखों का रंग'), cap('Beak shape', 'चोंच का आकार'), cap('Leg colour', 'पैरों का रंग')].forEach((t, i) => {
          d.text([76, 92 + i * 30], t, { size: 13, anchor: 'start', at: 0.3 + i * 0.3 });
          d.line([180, 94 + i * 30], [246, 94 + i * 30], { stroke: 1.5, role: 'grid', at: 0.3 + i * 0.3 });
        });
      },
      ['birds', 'write', 'colour'],
      ask(
        cap('What do you write in a bird diary?', 'पक्षी डायरी में क्या लिखते हो?'),
        cap('What the bird looks like', 'पक्षी कैसा दिखता है'),
        [cap('The price of seeds', 'बीजों का दाम'), cap('The bus timings', 'बस का समय')],
        cap('You note its colours, beak shape and what it does.', 'तुम उसके रंग, चोंच का आकार और उसके काम लिखते हो।'),
        2,
      ),
    ),
  ],
};

const water: Lesson = {
  id: 'c4-evs-ch3-water',
  section: 'water',
  title: cap('Animals in and near water', 'पानी में और पास रहने वाले जंतु'),
  steps: [
    step(
      'moves',
      cap('A fish swims. A crab walks. A frog jumps.', 'मछली तैरती है। केकड़ा चलता है। मेंढक कूदता है।'),
      d => {
        animal(d, 'fish', { at: [60, 120], scale: 1.2 });
        glyph(d, crab, { at: [160, 110], size: 34, start: 0.5 });
        animal(d, 'frog', { at: [260, 140], scale: 1.2, start: 1 });
        WATER_MOVES.forEach((w, i) => {
          label(d, [60 + i * 100, 180], w.animal, { size: 13, at: i * 0.5 });
          label(d, [60 + i * 100, 204], w.move, { size: 13, role: 'primary', at: i * 0.5 + 0.2 });
        });
      },
      ['fish', 'water', 'frog', 'swim'],
    ),
    step(
      'fins-frog',
      cap('Fins help a fish swim. A frog is at home on land and in water too.', 'मछलियों के तैरने के लिए पंख होते हैं। मेंढक धरती और पानी दोनों में रह सकते हैं।'),
      d => {
        d.rect([16, 130], [160, 210], { stroke: 1.5, role: 'primary', fill: 'tint', fillOpacity: 0.8 });
        animal(d, 'fish', { at: [80, 170], scale: 1.3 });
        ground(d, 130);
        animal(d, 'frog', { at: [170, 130], scale: 1, start: 0.6, move: { at: 1, dur: 0.8, translate: [70, 0] } });
        label(d, [230, 160], cap('Land', 'धरती'), { size: 13, at: 1.2 });
        label(d, [80, 120], cap('Water', 'पानी'), { size: 13, at: 0.3 });
      },
      ['fish', 'frog', 'land', 'water'],
    ),
    step(
      'turtle-gharial',
      cap('A turtle has a strong shell and webbed feet. A gharial has a long, thin snout to catch fish.', 'कछुए का कवच सख्त होता है और पैर झिल्लीदार। घड़ियाल का मुँह लंबा और पतला होता है, जिससे वह मछली पकड़ता है।'),
      d => {
        glyph(d, turtle, { at: [80, 66], size: 44 });
        glyph(d, gharial, { at: [176, 172], size: 104, start: 0.8 });
        label(d, [80, 116], cap('Turtle', 'कछुआ'), { size: 13, at: 0.4 });
        label(d, [176, 226], cap('Gharial', 'घड़ियाल'), { size: 13, at: 1.2 });
      },
      ['tortoise', 'crocodile'],
      ask(
        cap('How does a crab move?', 'केकड़ा कैसे चलता है?'),
        cap('It walks', 'वह चलता है'),
        [cap('It flies', 'वह उड़ता है'), cap('It swims with fins', 'वह पंखों से तैरता है')],
        cap('The book’s table says a crab walks.', 'पुस्तक की तालिका में केकड़ा चलता है।'),
        1,
      ),
    ),
  ],
};

const insects: Lesson = {
  id: 'c4-evs-ch3-insects',
  section: 'insects',
  title: cap('Insects', 'कीट'),
  steps: [
    step(
      'grasshopper',
      cap('A grasshopper hops out of the grass. It is an insect.', 'घास से एक टिड्डा उछलकर बाहर आता है। यह एक कीट है।'),
      d => {
        ground(d);
        [60, 80, 240, 260].forEach(x => d.path([[x, 196], [x + 4, 170], [x + 8, 196]], { stroke: 2, role: 'primary' }));
        glyph(d, grasshopper, { at: [120, 180], size: 40, start: 0.4, move: { at: 0.8, dur: 0.8, translate: [60, -40] } });
      },
      ['insect', 'grass'],
    ),
    step(
      'body',
      cap(`An insect has ${INSECT.legPairs} pairs of legs, that is ${INSECT_LEGS} legs. It has one pair of feelers to sense things.`, `कीट के ${INSECT.legPairs} जोड़ी पैर होते हैं, यानी ${INSECT_LEGS} पैर। आस-पास को महसूस करने के लिए एक जोड़ी एंटीना होते हैं।`),
      d => {
        glyph(d, grasshopper, { at: [150, 120], size: 90 });
        arrow(d, [260, 40], [230, 56], { at: 0.6 });
        label(d, [262, 34], cap('Feelers', 'एंटीना'), { size: 13, at: 0.6 });
        arrow(d, [60, 200], [118, 160], { at: 1 });
        label(d, [60, 216], cap(`${INSECT_LEGS} legs`, `${INSECT_LEGS} पैर`), { size: 13, at: 1 });
      },
      ['insect', 'foot'],
      ask(
        cap('How many legs does an insect have?', 'कीट के कितने पैर होते हैं?'),
        cap(String(INSECT_LEGS), String(INSECT_LEGS)),
        [cap(String(INSECT.legPairs), String(INSECT.legPairs)), cap('8', '8')],
        cap(`${INSECT.legPairs} pairs of legs make ${INSECT_LEGS} legs.`, `${INSECT.legPairs} जोड़ी पैर यानी ${INSECT_LEGS} पैर।`),
        1,
      ),
    ),
    step(
      'many',
      cap('Some insects have two pairs of wings. The forest has many insects: ants, beetles, bees, flies and butterflies.', 'कुछ कीटों के दो जोड़ी पंख होते हैं। जंगल में कई कीट हैं: चींटियाँ, भृंग, मधुमक्खियाँ, मक्खियाँ और तितलियाँ।'),
      d => {
        animal(d, 'ant', { at: [60, 150], scale: 1.2 });
        glyph(d, bee, { at: [160, 110], size: 26, start: 0.4 });
        animal(d, 'butterfly', { at: [260, 120], scale: 1.2, start: 0.8 });
        label(d, [60, 196], cap('Ant', 'चींटी'), { size: 13, at: 0.2 });
        label(d, [160, 196], cap('Bee', 'मधुमक्खी'), { size: 13, at: 0.6 });
        label(d, [260, 196], cap('Butterfly', 'तितली'), { size: 13, at: 1 });
      },
      ['ant', 'honey', 'butterfly'],
    ),
  ],
};

const leaves: Lesson = {
  id: 'c4-evs-ch3-leaves',
  section: 'leaves',
  title: cap('Looking at leaves', 'पत्तियों को देखना'),
  steps: [
    step(
      'shapes',
      cap('The students collect leaves on the trail. Leaves differ in colour, shape and texture.', 'सैर में विद्यार्थी पत्तियाँ इकट्ठा करते हैं। पत्तियों का रंग, आकार और बनावट अलग-अलग होते हैं।'),
      d => {
        glyph(d, netLeaf, { at: [70, 110], size: 40 });
        glyph(d, parallelLeaf, { at: [170, 110], size: 50, start: 0.4 });
        thing(d, 'leaf', { at: [262, 110], size: 34, start: 0.8 });
      },
      ['leaf', 'shape'],
    ),
    step(
      'lemon',
      cap(`A lemon leaf is ${LEMON_LEAF.colour.en.toLowerCase()}, ${LEMON_LEAF.shape.en.toLowerCase()} and ${LEMON_LEAF.texture.en.toLowerCase()}. It has a strong smell.`, `नीबू की पत्ती ${LEMON_LEAF.colour.hi}, ${LEMON_LEAF.shape.hi} और ${LEMON_LEAF.texture.hi} होती है। इसमें तीव्र गंध होती है।`),
      d => {
        glyph(d, netLeaf, { at: [100, 110], size: 56 });
        [LEMON_LEAF.colour, LEMON_LEAF.shape, LEMON_LEAF.texture, LEMON_LEAF.other].forEach((t, i) => label(d, [190, 70 + i * 30], t, { anchor: 'start', size: 14, at: 0.4 + i * 0.3 }));
        label(d, [100, 196], cap('Lemon', 'नीबू'), { at: 0.2 });
      },
      ['lemon', 'leaf', 'smell'],
    ),
    step(
      'veins',
      cap('Leaves have lines on them, called veins. In some leaves they run side by side. In others they spread like a net.', 'पत्तियों पर रेखाएँ होती हैं, जिन्हें शिरा कहते हैं। कुछ में ये साथ-साथ चलती हैं, कुछ में जाल जैसी फैलती हैं।'),
      d => {
        glyph(d, parallelLeaf, { at: [90, 110], size: 64 });
        glyph(d, netLeaf, { at: [234, 110], size: 56, start: 0.8 });
        label(d, [90, 186], cap('Side by side', 'साथ-साथ'), { at: 0.4 });
        label(d, [234, 186], cap('Like a net', 'जाल जैसी'), { at: 1.2 });
      },
      ['leaf', 'line'],
      ask(
        cap('What are the lines on a leaf called?', 'पत्ती पर बनी रेखाओं को क्या कहते हैं?'),
        cap('Veins', 'शिरा'),
        [cap('Roots', 'जड़ें'), cap('Feelers', 'एंटीना')],
        cap('The lines on a leaf are its veins.', 'पत्ती पर बनी रेखाएँ उसकी शिराएँ हैं।'),
        0,
      ),
    ),
    step(
      'rubbing',
      cap('Leaf autograph: put a leaf under paper, vein side up. Rub a crayon over it and the leaf’s pattern appears.', 'पत्ती का हस्ताक्षर: पत्ती को कागज़ के नीचे रखो, शिराओं वाली सतह ऊपर। ऊपर से क्रेयॉन रगड़ो, पत्ती का आकार उभर आएगा।'),
      d => {
        d.rect([50, 50], [230, 190], { stroke: 2, role: 'grid', fill: 'tint', fillOpacity: 0.6 });
        glyph(d, netLeaf, { at: [140, 120], size: 60, start: 0.6, dash: true });
        glyph(d, crayon, { at: [250, 90], size: 34, start: 0.2, move: { at: 0.4, dur: 1.4, translate: [-60, 40] } });
      },
      ['leaf', 'paper', 'crayon'],
    ),
  ],
};

const web: Lesson = {
  id: 'c4-evs-ch3-web',
  section: 'web',
  title: cap('The web of life game', 'जीवन-तंतु का खेल'),
  steps: [
    step(
      'cards',
      cap('Each player gets a card: a plant, an animal or something in nature, like the Sun or a river.', 'हर खिलाड़ी को एक कार्ड मिलता है: कोई पौधा, जंतु या प्रकृति की कोई चीज़, जैसे सूरज या नदी।'),
      d => {
        lifeWeb(d, WEB, [], {});
      },
      ['game', 'card', 'nature'],
    ),
    step(
      'links',
      cap('Pass the yarn for each link. A tree gives food to a bird. A river is home to a fish. The web grows.', 'हर संबंध पर धागा आगे बढ़ाओ। पेड़ पक्षी को भोजन देता है। नदी मछली का घर है। जाल बढ़ता जाता है।'),
      d => {
        lifeWeb(d, WEB, WEB_LINKS, {});
      },
      ['tree', 'birds', 'river', 'fish'],
    ),
    step(
      'remove',
      cap('Now take one player away, like the deer. The tiger loses its food. The web gets weak.', 'अब एक खिलाड़ी को हटाओ, जैसे हिरण। बाघ का भोजन नहीं रहता। जाल कमज़ोर हो जाता है।'),
      d => {
        const pts = lifeWeb(d, WEB, WEB_LINKS, { gone: WEB_DEER, every: 0.1 });
        const p = pts[WEB_DEER] ?? [160, 120];
        cross(d, [p[0], p[1] - 26], { at: 1.4 });
      },
      ['deer', 'animals', 'weak'],
      ask(
        cap('What happens to the web when one part goes missing?', 'एक भाग हटने पर जाल का क्या होता है?'),
        cap('It gets weak', 'वह कमज़ोर हो जाता है'),
        [cap('It gets stronger', 'वह मज़बूत हो जाता है'), cap('Nothing changes', 'कुछ नहीं बदलता')],
        cap('Everything in nature is connected, so losing one part hurts the others.', 'प्रकृति में सब जुड़ा है, इसलिए एक भाग हटने से दूसरों को हानि होती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 3,
  topicId: 'class4.world.3',
  title: chapterTitle(4, 'evs', 3),
  sections: SECTIONS,
  lessons: [trail, rules, landSky, squirrelMonkey, pondStop, birds, beaks, birdDiary, water, insects, leaves, web],
};
