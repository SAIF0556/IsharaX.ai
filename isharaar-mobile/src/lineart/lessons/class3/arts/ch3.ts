/**
 * Picture lessons for Class 3 Arts, chapter 3: Animals in Art (कला एवं जीव-जंतु). Book: Bansuri – I, cebu103.pdf / chbu103.pdf.
 * Lesson ids start with `c3-arts-ch3-`. Test: __tests__/lineart/class3/arts/chapter3.test.ts.
 *
 * Book order: where animals live (sky, water, land, underground) and what to look at (shape, size, marks, patterns),
 * Activity 1 make an animal story in pictures, Activity 2 make an animal mask (four steps), Activity 3 animal act
 * (wear the mask and move like the animal; the book's "make its sounds" is turned into actions), Activity 4 animal
 * blocks (find the shapes in an elephant, then other animals), Activity 5 a home for your pet.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, ask, cap, drawLine, ellipse, label } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Where animals live (page 22), each with an animal the kit can draw. */
export const HOMES = [
  { place: cap('Sky', 'आकाश'), animal: 'bird' as const, name: cap('Bird', 'चिड़िया') },
  { place: cap('Water', 'पानी'), animal: 'fish' as const, name: cap('Fish', 'मछली') },
  { place: cap('Land', 'भूमि'), animal: 'cow' as const, name: cap('Cow', 'गाय') },
  { place: cap('Underground', 'भूमि के अंदर'), animal: 'ant' as const, name: cap('Ant', 'चींटी') },
] as const;

/** Activity 2: the four steps of making an animal mask (page 25), in our own words. */
export const MASK_STEPS = [
  cap('Choose an animal', 'एक जीव चुनो'),
  cap('Look at the lines and shapes of its face', 'उसके चेहरे की रेखाएँ और आकार देखो'),
  cap('Draw the mask: eyes, nose and ears', 'मुखौटा बनाओ: आँखें, नाक और कान'),
  cap('Make it with paper and other things', 'कागज़ और दूसरी चीज़ों से उसे बनाओ'),
] as const;

/** Activity 4: the shapes hiding in an elephant. */
export const ELEPHANT_SHAPES = [
  { part: cap('Body', 'शरीर'), shape: cap('Big oval', 'बड़ा अंडाकार') },
  { part: cap('Head', 'सिर'), shape: cap('Circle', 'वृत्त') },
  { part: cap('Legs', 'पैर'), shape: cap('Rectangles', 'आयत') },
  { part: cap('Ear', 'कान'), shape: cap('Half circle', 'अर्धवृत्त') },
] as const;

const SECTIONS: Section[] = [
  { id: 'animals', title: cap('Animals around us', 'हमारे आस-पास के जीव-जंतु'), ref: '3' },
  { id: 'story', title: cap('Make an animal story', 'जीव-जंतु की कहानी बनाइए'), ref: '3' },
  { id: 'mask', title: cap('Animals and me', 'जीव-जंतु और मैं'), ref: '3' },
  { id: 'act', title: cap('Animal act', 'पशु अभिनय'), ref: '3' },
  { id: 'blocks', title: cap('Shapes in animals', 'जीव-जंतुओं में आकार'), ref: '3' },
  { id: 'pet', title: cap('A home for your pet', 'पालतू जीव के लिए घर'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cat's face for a mask: round face, triangle ears, eyes, a small nose and whiskers; eye holes when `holes`. */
export function catFace(d: Draw, c: Pt, r: number, at: number, o: { holes?: boolean; every?: number } = {}): void {
  const e = o.every ?? 0.35;
  d.circle(c, r, { stroke: 3, at });
  d.poly([[c[0] - r * 0.85, c[1] - r * 0.45], [c[0] - r * 0.75, c[1] - r * 1.25], [c[0] - r * 0.25, c[1] - r * 0.92]], { stroke: 3, at: at + e });
  d.poly([[c[0] + r * 0.85, c[1] - r * 0.45], [c[0] + r * 0.75, c[1] - r * 1.25], [c[0] + r * 0.25, c[1] - r * 0.92]], { stroke: 3, at: at + e });
  const eyeR = r * 0.16;
  d.poly(ellipse([c[0] - r * 0.38, c[1] - r * 0.15], eyeR * 1.4, eyeR, 14), { stroke: 2.5, at: at + 2 * e, ...(o.holes ? {} : { fill: 'ink' as const, fillOpacity: 0.8 }) });
  d.poly(ellipse([c[0] + r * 0.38, c[1] - r * 0.15], eyeR * 1.4, eyeR, 14), { stroke: 2.5, at: at + 2 * e, ...(o.holes ? {} : { fill: 'ink' as const, fillOpacity: 0.8 }) });
  d.poly([[c[0] - r * 0.12, c[1] + r * 0.18], [c[0] + r * 0.12, c[1] + r * 0.18], [c[0], c[1] + r * 0.32]], { stroke: 2.5, fill: 'accent', at: at + 3 * e });
  [-1, 1].forEach(s => {
    d.line([c[0] + s * r * 0.25, c[1] + r * 0.32], [c[0] + s * r * 0.95, c[1] + r * 0.22], { stroke: 1.5, at: at + 3.5 * e });
    d.line([c[0] + s * r * 0.25, c[1] + r * 0.4], [c[0] + s * r * 0.95, c[1] + r * 0.46], { stroke: 1.5, at: at + 3.5 * e });
  });
}

/** An elephant built from simple shapes: oval body, round head, rectangle legs, half-circle ear, curved trunk. */
export function blockElephant(d: Draw, at: number, every = 0.6, o: { dash?: boolean } = {}): void {
  const s = { stroke: 3, dash: o.dash };
  d.poly(ellipse([150, 112], 74, 44, 28), { ...s, at });
  d.circle([234, 92], 30, { ...s, at: at + every });
  [92, 126, 168, 200].forEach((x, i) => d.rect([x - 11, 140], [x + 11, 190], { ...s, at: at + every * 2 + i * 0.1 }));
  d.path([[218, 62], [196, 70], [190, 96], [204, 118], [222, 118]], { ...s, at: at + every * 3 });
  d.path([[258, 104], [270, 132], [272, 160], [262, 176]], { ...s, stroke: 5, at: at + every * 4 });
  d.circle([242, 84], 3, { fill: 'ink', at: at + every * 4 });
}

/** A hen built from shapes: an oval body, a small round head, a triangle beak and tail. */
function blockHen(d: Draw, c: Pt, k: number, at: number): void {
  d.poly(ellipse(c, 34 * k, 24 * k, 22), { stroke: 3, at });
  d.circle([c[0] + 36 * k, c[1] - 26 * k], 13 * k, { stroke: 3, at: at + 0.4 });
  d.poly([[c[0] + 48 * k, c[1] - 28 * k], [c[0] + 60 * k, c[1] - 24 * k], [c[0] + 48 * k, c[1] - 20 * k]], { stroke: 2.5, role: 'accent', at: at + 0.7 });
  d.poly([[c[0] - 30 * k, c[1] - 8 * k], [c[0] - 54 * k, c[1] - 34 * k], [c[0] - 40 * k, c[1] + 4 * k]], { stroke: 3, at: at + 1 });
  d.line([c[0] - 6 * k, c[1] + 23 * k], [c[0] - 6 * k, c[1] + 44 * k], { stroke: 2.5, at: at + 1.3 });
  d.line([c[0] + 10 * k, c[1] + 23 * k], [c[0] + 10 * k, c[1] + 44 * k], { stroke: 2.5, at: at + 1.3 });
}

/** A fish with a pattern of scales (overlapping arcs). */
function scalyFish(d: Draw, c: Pt, r: number, at: number): void {
  d.poly(ellipse(c, r, r * 0.55, 24), { stroke: 3, at });
  d.poly([[c[0] - r, c[1]], [c[0] - r * 1.5, c[1] - r * 0.45], [c[0] - r * 1.5, c[1] + r * 0.45]], { stroke: 3, at: at + 0.3 });
  d.circle([c[0] + r * 0.6, c[1] - r * 0.12], 3, { fill: 'ink', at: at + 0.4 });
  for (let row = -1; row <= 1; row++) {
    for (let i = 0; i < 3; i++) {
      const x = c[0] - r * 0.55 + i * r * 0.38;
      const y = c[1] + row * r * 0.24;
      d.path([[x, y - r * 0.12], [x + r * 0.12, y], [x, y + r * 0.12]], { stroke: 1.5, role: 'primary', at: at + 0.6 + (row + 1) * 0.15 + i * 0.05 });
    }
  }
}

/** A butterfly with spots on its wings. */
function spottedButterfly(d: Draw, c: Pt, r: number, at: number): void {
  d.poly(ellipse([c[0] - r * 0.55, c[1] - r * 0.3], r * 0.5, r * 0.45, 18), { stroke: 3, at });
  d.poly(ellipse([c[0] + r * 0.55, c[1] - r * 0.3], r * 0.5, r * 0.45, 18), { stroke: 3, at });
  d.poly(ellipse([c[0] - r * 0.42, c[1] + r * 0.4], r * 0.35, r * 0.32, 16), { stroke: 3, at: at + 0.2 });
  d.poly(ellipse([c[0] + r * 0.42, c[1] + r * 0.4], r * 0.35, r * 0.32, 16), { stroke: 3, at: at + 0.2 });
  d.line([c[0], c[1] - r * 0.6], [c[0], c[1] + r * 0.7], { stroke: 4, at: at + 0.3 });
  ([[-0.55, -0.3], [0.55, -0.3], [-0.42, 0.4], [0.42, 0.4]] as Pt[]).forEach(([x, y], i) =>
    d.circle([c[0] + x * r, c[1] + y * r], r * 0.13, { role: 'accent', fill: 'accent', fillOpacity: 0.7, at: at + 0.6 + i * 0.1 }),
  );
}

// ---------------------------------------------------------------------------------------------------
// Animals around us

const whereAnimals: Lesson = {
  id: 'c3-arts-ch3-where-animals-live',
  section: 'animals',
  title: cap('Where animals live', 'जीव-जंतु कहाँ रहते हैं'),
  steps: [
    step(
      'places',
      cap('Animals have different homes: the sky, water, land, or under the ground.', 'जीवों के घर अलग-अलग होते हैं: आकाश, पानी, भूमि या भूमि के अंदर।'),
      d => {
        const boxes: Array<[number, number]> = [[16, 16], [164, 16], [16, 124], [164, 124]];
        boxes.forEach(([x, y], k) => {
          d.rect([x, y], [x + 140, y + 100], { stroke: 2, role: 'grid', at: 0.1 + k * 0.7 });
          label(d, [x + 70, y + 18], HOMES[k]?.place ?? '', { at: 0.2 + k * 0.7 });
        });
        thing(d, 'cloud', { at: [56, 66], size: 18, start: 0.3 });
        animal(d, 'bird', { at: [110, 84], scale: 0.7, start: 0.4 });
        d.path(Array.from({ length: 9 }, (_, i) => [172 + i * 15, 52 + (i % 2) * 4] as Pt), { role: 'primary', stroke: 2, at: 1 });
        animal(d, 'fish', { at: [234, 104], scale: 0.8, start: 1.1 });
        d.line([22, 210], [150, 210], { role: 'grid', stroke: 2, at: 1.7 });
        animal(d, 'cow', { at: [86, 210], scale: 1.1, start: 1.8 });
        d.line([170, 160], [298, 160], { stroke: 2.5, at: 2.4 });
        d.path([[190, 160], [200, 190], [250, 200], [290, 186]], { role: 'grid', stroke: 6, at: 2.5 });
        animal(d, 'ant', { at: [248, 202], scale: 0.45, start: 2.7 });
      },
      ['sky', 'water', 'land', 'animals'],
      ask(
        cap('Where does a fish live?', 'मछली कहाँ रहती है?'),
        HOMES[1].place,
        [HOMES[0].place, HOMES[3].place],
        cap('A fish lives and swims in water.', 'मछली पानी में रहती और तैरती है।'),
        2,
      ),
    ),
    step(
      'size',
      cap('Look at their sizes. An elephant is very big. An ant is very small.', 'उनके आकार देखो। हाथी बहुत बड़ा है। चींटी बहुत छोटी है।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [110, 196], scale: 2.6, start: 0.2 });
        label(d, [110, 218], cap('Big', 'बड़ा'), { at: 0.8 });
        animal(d, 'ant', { at: [250, 196], scale: 0.35, start: 1.2 });
        arrow(d, [250, 150], [250, 178], { at: 1.5 });
        label(d, [250, 218], cap('Small', 'छोटी'), { at: 1.8 });
      },
      ['size', 'big', 'small', 'elephant'],
    ),
  ],
};

const marks: Lesson = {
  id: 'c3-arts-ch3-marks-patterns',
  section: 'animals',
  title: cap('Marks and patterns on animals', 'जीवों पर निशान और पैटर्न'),
  steps: [
    step(
      'patterns',
      cap('Look closely at animals. A fish has scales. A butterfly has spots. A snail shell has a swirl.', 'जीवों को ध्यान से देखो। मछली पर शल्क होते हैं। तितली पर धब्बे। घोंघे के खोल पर घुमाव।'),
      d => {
        scalyFish(d, [70, 100], 40, 0.2);
        label(d, [60, 170], cap('Scales', 'शल्क'), { at: 1 });
        spottedButterfly(d, [170, 100], 44, 1.3);
        label(d, [170, 170], cap('Spots', 'धब्बे'), { at: 2.1 });
        drawLine(d, 'swirling', { x: 240, y: 70, w: 56, h: 56 }, { at: 2.4, stroke: 2.5 });
        d.path([[234, 126], [298, 126], [306, 140], [228, 140]], { stroke: 2.5, at: 2.9 });
        label(d, [268, 170], cap('Swirl', 'घुमाव'), { at: 3.1 });
      },
      ['fish', 'butterfly', 'snail', 'pattern'],
      ask(
        cap('What pattern does a snail shell have?', 'घोंघे के खोल पर कौन-सा पैटर्न होता है?'),
        cap('A swirl', 'घुमाव'),
        [cap('Spots', 'धब्बे'), cap('Scales', 'शल्क')],
        cap('A snail shell turns round and round, like a swirling line.', 'घोंघे का खोल घुमावदार रेखा की तरह गोल-गोल घूमता है।'),
        1,
      ),
    ),
    step(
      'draw',
      cap('Draw and colour the animals, birds and insects you see around you. Show their marks too.', 'आस-पास दिखने वाले पशु, पक्षी और कीड़ों के चित्र बनाओ और रंग भरो। उनके निशान भी दिखाओ।'),
      d => {
        d.rect([30, 30], [290, 196], { stroke: 2.5, at: 0 });
        animal(d, 'hen', { at: [90, 170], scale: 1.2, start: 0.4 });
        animal(d, 'butterfly', { at: [170, 110], scale: 1, start: 1 });
        animal(d, 'cat', { at: [236, 186], scale: 0.7, start: 1.6 });
      },
      ['animals', 'hen', 'cat', 'butterfly'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Make an animal story (Activity 1)

const story: Lesson = {
  id: 'c3-arts-ch3-animal-story',
  section: 'story',
  title: cap('An animal story in pictures', 'चित्रों में जीव की कहानी'),
  steps: [
    step(
      'panels',
      cap('Imagine an animal story. Draw two or three pictures: what happened first, what happened next, and then?', 'जीव की कोई कहानी सोचो। दो-तीन चित्र बनाओ: पहले क्या हुआ, फिर क्या हुआ, और उसके बाद?'),
      d => {
        [0, 1, 2].forEach(i => d.rect([16 + i * 98, 40], [108 + i * 98, 180], { stroke: 2, at: 0.1 + i * 0.1 }));
        thing(d, 'tree', { at: [62, 176], size: 30, start: 0.4 });
        d.path([[46, 106], [78, 106], [72, 116], [52, 116]], { stroke: 2.5, at: 0.8 });
        animal(d, 'bird', { at: [62, 98], scale: 0.4, start: 1 });
        thing(d, 'tree', { at: [160, 176], size: 30, start: 1.4 });
        d.path([[144, 106], [176, 106], [170, 116], [150, 116]], { stroke: 2.5, at: 1.6 });
        [154, 162, 170].forEach((x, i) => d.poly(ellipse([x, 102], 4, 5, 10), { stroke: 2, at: 1.8 + i * 0.1 }));
        thing(d, 'tree', { at: [258, 176], size: 30, start: 2.2 });
        d.path([[242, 106], [274, 106], [268, 116], [248, 116]], { stroke: 2.5, at: 2.4 });
        [250, 262].forEach((x, i) => animal(d, 'bird', { at: [x, 104], scale: 0.25, start: 2.6 + i * 0.1 }));
        animal(d, 'bird', { at: [284, 70], scale: 0.35, start: 2.9 });
        [cap('First', 'पहले'), cap('Next', 'फिर'), cap('Then', 'उसके बाद')].forEach((t, i) => label(d, [62 + i * 98, 204], t, { at: 0.3 + i * 1, size: 14 }));
      },
      ['first', 'next', 'nest'],
      ask(
        cap('In this story, what happens next after the nest?', 'इस कहानी में घोंसले के बाद क्या होता है?'),
        cap('Eggs are laid', 'अंडे दिए जाते हैं'),
        [cap('The chicks fly away', 'बच्चे उड़ जाते हैं'), cap('The tree falls', 'पेड़ गिर जाता है')],
        cap('Picture 2 shows eggs in the nest. Chicks come in picture 3.', 'चित्र 2 में घोंसले में अंडे हैं। बच्चे चित्र 3 में आते हैं।'),
        0,
      ),
    ),
    step(
      'own',
      cap('Make your own story. Your animal can live in the sky, in water or on land.', 'अपनी कहानी बनाओ। तुम्हारा जीव आकाश, पानी या भूमि पर रह सकता है।'),
      d => {
        ground(d);
        thing(d, 'pencil', { at: [70, 120], size: 30, rotate: -60, start: 0.2 });
        animal(d, 'frog', { at: [170, 196], scale: 1.2, start: 0.6 });
        thing(d, 'water', { at: [250, 186], size: 36, start: 1 });
      },
      ['frog', 'water'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Animals and me: a mask (Activity 2)

const mask: Lesson = {
  id: 'c3-arts-ch3-animal-mask',
  section: 'mask',
  title: cap('Make an animal mask', 'जीव का मुखौटा बनाओ'),
  steps: [
    step(
      'choose',
      cap('Step 1: In your group, choose an animal. Here: a cat.', 'चरण 1: अपने समूह में एक जीव चुनो। यहाँ: बिल्ली।'),
      d => {
        ground(d);
        animal(d, 'cat', { at: [160, 196], scale: 1.4, start: 0.2 });
        label(d, [160, 220], cap('Cat', 'बिल्ली'), { at: 1 });
      },
      ['cat', 'group'],
    ),
    step(
      'observe',
      cap('Step 2: Look at the lines and shapes on its face: round face, pointed ears, whiskers.', 'चरण 2: उसके चेहरे की रेखाएँ और आकार देखो: गोल चेहरा, नुकीले कान, मूँछें।'),
      d => {
        catFace(d, [160, 120], 64, 0.2, { every: 0.5 });
        label(d, [60, 60], cap('Ear', 'कान'), { at: 2 });
        arrow(d, [78, 64], [108, 70], { at: 2.1 });
        label(d, [270, 190], cap('Whiskers', 'मूँछें'), { at: 2.4 });
        arrow(d, [262, 176], [232, 150], { at: 2.5 });
      },
      ['face', 'ear', 'nose', 'shape'],
    ),
    step(
      'draw',
      cap('Step 3: Draw the mask with its eyes, nose and ears. Leave holes so you can see.', 'चरण 3: आँखें, नाक और कान के साथ मुखौटा बनाओ। देखने के लिए छेद छोड़ो।'),
      d => {
        d.rect([60, 20], [260, 210], { role: 'grid', stroke: 2, at: 0 });
        catFace(d, [160, 128], 62, 0.2, { holes: true });
        thing(d, 'pencil', { at: [254, 60], size: 22, rotate: -60, start: 0.4 });
      },
      ['mask', 'eye', 'nose', 'ear'],
    ),
    step(
      'make',
      cap('Step 4: Cut it out and add a thread to tie it. Now wear your mask!', 'चरण 4: उसे काटो और बाँधने के लिए धागा लगाओ। अब मुखौटा पहनो!'),
      d => {
        catFace(d, [100, 110], 50, 0.2, { holes: true, every: 0.15 });
        d.path([[50, 110], [26, 120], [20, 140]], { stroke: 2, role: 'primary', at: 1 });
        d.path([[150, 110], [174, 120], [180, 140]], { stroke: 2, role: 'primary', at: 1 });
        arrow(d, [190, 110], [214, 110], { at: 1.3 });
        front(d, { at: [260, 200], pose: 'stand', look: 'girl', height: 120, start: 1.6 });
        catFace(d, [260, 102], 16, 2.2, { holes: true, every: 0.05 });
      },
      ['mask', 'thread'],
      ask(
        cap('What do you do first to make a mask?', 'मुखौटा बनाने के लिए पहले क्या करते हो?'),
        MASK_STEPS[0],
        [MASK_STEPS[3], MASK_STEPS[2]],
        cap('First choose the animal, then look at its face, draw, and make.', 'पहले जीव चुनो, फिर चेहरा देखो, चित्र बनाओ और मुखौटा बनाओ।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Animal act (Activity 3)

const act: Lesson = {
  id: 'c3-arts-ch3-animal-act',
  section: 'act',
  title: cap('Act like an animal', 'जीव का अभिनय करो'),
  steps: [
    step(
      'move',
      cap('Wear your mask and bring the animal alive. Walk like it. How does it play?', 'मुखौटा पहनो और जीव को जीवित कर दो। उसकी तरह चलो। वह कैसे खेलता है?'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'squat', look: 'boy', height: 100, start: 0.2 });
        catFace(d, [106, 124], 14, 0.8, { holes: true, every: 0.05 });
        animal(d, 'cat', { at: [230, 196], scale: 0.9, action: 'walk', start: 1.2 });
        arrow(d, [150, 150], [190, 150], { at: 1.6 });
      },
      ['mask', 'walk', 'cat'],
    ),
    step(
      'group',
      cap('With your group, think of one day of the animals. Make up a story. Wear your masks and act it.', 'अपने समूह के साथ जीवों के एक दिन के बारे में सोचो। कहानी बनाओ। मुखौटे पहनकर अभिनय करो।'),
      d => {
        ground(d);
        [60, 130, 200, 270].forEach((x, i) => {
          front(d, { at: [x, 196], pose: i % 2 ? 'armsUp' : 'wave', look: i % 2 ? 'boy' : 'girl', height: 110, start: 0.2 + i * 0.3 });
          catFace(d, [x, 106], 13, 0.6 + i * 0.3, { holes: true, every: 0.04 });
        });
      },
      ['group', 'mask'],
      ask(
        cap('How can you show an animal without a sound?', 'बिना आवाज़ के किसी जीव को कैसे दिखा सकते हो?'),
        cap('Move like it', 'उसकी तरह चलकर'),
        [cap('Sit very still', 'बिल्कुल स्थिर बैठकर'), cap('Close your eyes', 'आँखें बंद करके')],
        cap('Its walk, its play and its actions show which animal it is.', 'उसकी चाल, खेल और हरकतें बताती हैं कि वह कौन-सा जीव है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Animal blocks (Activity 4)

const blocks: Lesson = {
  id: 'c3-arts-ch3-animal-blocks',
  section: 'blocks',
  title: cap('Shapes in an elephant', 'हाथी में आकार'),
  steps: [
    step(
      'imagine',
      cap('Close your eyes. Think of an elephant. Which shapes can make its body?', 'आँखें बंद करो। हाथी के बारे में सोचो। कौन-से आकार उसका शरीर बना सकते हैं?'),
      d => {
        animal(d, 'elephant', { at: [160, 180], scale: 3.2, start: 0.2 });
        label(d, [270, 50], '?', { at: 1.2, size: 36, role: 'accent' });
      },
      ['elephant', 'shape'],
    ),
    step(
      'shapes',
      cap('Find the shapes: the body is a big oval, the head a circle, the legs are rectangles.', 'आकार खोजो: शरीर बड़ा अंडाकार, सिर वृत्त, पैर आयत हैं।'),
      d => {
        blockElephant(d, 0.2);
        label(d, [150, 116], ELEPHANT_SHAPES[0].shape, { at: 3.4, size: 14 });
        label(d, [146, 214], ELEPHANT_SHAPES[2].shape, { at: 3.7, size: 14 });
        label(d, [262, 46], ELEPHANT_SHAPES[1].shape, { at: 4, size: 14 });
      },
      ['oval', 'circle', 'rectangle', 'elephant'],
      ask(
        cap("Which shape makes the elephant's body?", 'हाथी का शरीर किस आकार से बनता है?'),
        ELEPHANT_SHAPES[0].shape,
        [cap('Triangle', 'त्रिभुज'), cap('Small square', 'छोटा वर्ग')],
        cap('The body is long and round: a big oval.', 'शरीर लंबा और गोल है: बड़ा अंडाकार।'),
        0,
      ),
    ),
    step(
      'other',
      cap('Try another animal. A hen is an oval body, a small circle head and a triangle beak.', 'दूसरा जीव बनाओ। मुर्गी: अंडाकार शरीर, छोटा गोल सिर और त्रिभुज चोंच।'),
      d => {
        blockHen(d, [150, 120], 1.5, 0.2);
        label(d, [150, 214], cap('Hen', 'मुर्गी'), { at: 2, size: 16 });
      },
      ['hen', 'oval', 'circle', 'triangle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A home for your pet (Activity 5)

const petHome: Lesson = {
  id: 'c3-arts-ch3-pet-home',
  section: 'pet',
  title: cap('A home for your pet', 'अपने पालतू जीव के लिए घर'),
  steps: [
    step(
      'kinds',
      cap('Imagine a pet. A fish needs water. A bird needs a nest. Give your pet a name.', 'एक पालतू जीव की कल्पना करो। मछली को पानी चाहिए। चिड़िया को घोंसला। अपने पालतू जीव को नाम दो।'),
      d => {
        d.path([[30, 90], [40, 180], [130, 180], [140, 90]], { stroke: 3, at: 0.2 });
        d.path(Array.from({ length: 8 }, (_, i) => [36 + i * 14, 108 + (i % 2) * 4] as Pt), { role: 'primary', stroke: 2, at: 0.5 });
        animal(d, 'fish', { at: [86, 160], scale: 0.7, start: 0.8 });
        label(d, [86, 208], cap('Golu', 'गोलू'), { at: 1.2 });
        d.path([[190, 130], [290, 130], [276, 160], [204, 160]], { stroke: 3, at: 1.6 });
        [0, 1, 2, 3].forEach(i => d.line([196 + i * 24, 140], [216 + i * 24, 150], { stroke: 1.5, role: 'accent', at: 1.8 + i * 0.1 }));
        animal(d, 'bird', { at: [240, 128], scale: 0.6, start: 2.2 });
        label(d, [240, 208], cap('Mithu', 'मिट्ठू'), { at: 2.6 });
      },
      ['pet', 'fish', 'nest', 'name'],
      ask(
        cap('What does a pet fish need in its home?', 'पालतू मछली के घर में क्या चाहिए?'),
        cap('Water', 'पानी'),
        [cap('Sand only', 'केवल रेत'), cap('A bed', 'पलंग')],
        cap('A fish lives in water, so its home must hold water.', 'मछली पानी में रहती है, इसलिए उसके घर में पानी होना चाहिए।'),
        1,
      ),
    ),
    step(
      'build',
      cap('Make its home with things from nature: sticks, leaves, stones and mud.', 'उसका घर प्रकृति की चीज़ों से बनाओ: डंडियाँ, पत्तियाँ, पत्थर और मिट्टी।'),
      d => {
        ground(d);
        d.poly([[110, 196], [110, 120], [160, 80], [210, 120], [210, 196]], { stroke: 3, at: 0.2 });
        [130, 150, 170, 190].forEach((x, i) => d.line([x, 196], [x, 122], { stroke: 1.5, role: 'accent', at: 0.6 + i * 0.1 }));
        d.poly(ellipse([160, 170], 16, 22, 16), { stroke: 3, fill: 'ink', fillOpacity: 0.7, at: 1.1 });
        [60, 76, 254, 270].forEach((x, i) => d.poly(ellipse([x, 190], 8, 6, 10), { stroke: 2, at: 1.4 + i * 0.1 }));
        animal(d, 'dog', { at: [266, 196], scale: 0.8, start: 1.9 });
      },
      ['stick', 'leaf', 'dog'],
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 3,
  topicId: 'class3.arts.3',
  title: chapterTitle(3, 'arts', 3),
  sections: SECTIONS,
  lessons: [whereAnimals, marks, story, mask, act, blocks, petHome],
};
