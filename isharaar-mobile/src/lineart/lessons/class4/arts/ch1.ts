/**
 * Picture lessons for Class 4 Arts, chapter 1: Arrangements of Objects (वस्तुओं की व्यवस्था). Book: Bansuri, debu101.pdf / dhbu101.pdf.
 * Lesson ids start with `c4-arts-ch1-`. Test: __tests__/lineart/class4/arts/chapter1.test.ts.
 *
 * The file opens the whole book with the Panchatantra and its story "The Hare and the Lion", which comes back in every
 * unit, so the story is taught here first, retold in our own words. Then the chapter in book order: arranging objects
 * (a shop, a cloth behind, the space around), Activity 1.1 the animal band, 1.2 the picture gallery (Nandalal Bose),
 * 1.3 arrange and draw, 1.4 visual hide-and-seek (six steps), 1.5 a diorama.
 * The roar that comes back from the well (a sound) is shown as the lion in the water opening its mouth too.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  bear,
  card,
  cave,
  cross,
  dhak,
  dotFill,
  ellipse,
  ghatam,
  hammer,
  hare,
  hatchCircle,
  hatchRect,
  label,
  lion,
  lionFace,
  lock,
  manjira,
  openBox,
  plus,
  shirt,
  singa,
  squiggle,
  tanpura,
  tick,
  toothbrush,
  upsideDown,
  deer,
  well,
  cap,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** "Pancha" means five: the Panchatantra's stories are in five groups (page 1). */
export const PANCHA = 5;
/** The Panchatantra was written more than this many years ago (page 1). */
export const YEARS_AGO = 2000;

/** The story in order, in our own words (pages 2 and 3). */
export const STORY_EVENTS: readonly Bi[] = [
  cap('The lion hunts too many animals', 'शेर बहुत सारे जानवर मारता है'),
  cap('The animals offer one animal a day', 'जानवर रोज़ एक जानवर भेजने का वादा करते हैं'),
  cap('The hare walks slowly and comes late', 'खरगोश धीरे चलकर देर से पहुँचता है'),
  cap('The hare talks of a stronger lion', 'खरगोश एक ताकतवर शेर की बात बताता है'),
  cap('The lion sees himself in the well', 'शेर कुएँ में अपनी परछाईं देखता है'),
  cap('The lion jumps in; the forest is safe', 'शेर कूद पड़ता है; जंगल बच जाता है'),
];

/** The picture gallery answers: the number of the Nandalal Bose painting that shows each instrument (page 10). */
export const GALLERY = [
  { name: cap('Tanpura', 'तानपूरा'), picture: 4, looks: cap('A long neck and a round base', 'लंबी गर्दन और गोल तली') },
  { name: cap('Dhak', 'ढाक'), picture: 6, looks: cap('A big drum hit with sticks', 'डंडियों से बजने वाला बड़ा ढोल') },
  { name: cap('Ghatam', 'घटम'), picture: 5, looks: cap('A clay pot', 'मिट्टी का घड़ा') },
  { name: cap('Singa', 'सिंगा'), picture: 1, looks: cap('A long curved horn', 'लंबा मुड़ा हुआ सींग जैसा बाजा') },
] as const;

/** The groups of objects to choose from in Activity 1.3 (page 11), each with an example. */
export const OBJECT_GROUPS = [
  { group: cap('Stationery', 'स्टेशनरी'), example: cap('Pencil', 'पेंसिल') },
  { group: cap('Tools', 'उपकरण'), example: cap('Hammer', 'हथौड़ा') },
  { group: cap('Clothes', 'वस्त्र'), example: cap('Shirt', 'कमीज़') },
  { group: cap('Vessels', 'बर्तन'), example: cap('Bowl', 'कटोरा') },
  { group: cap('Grooming', 'प्रसाधन'), example: cap('Toothbrush', 'टूथब्रश') },
] as const;

/** The six steps of visual hide-and-seek (Activity 1.4, pages 13 and 14), in our own words. */
export const HIDE_STEPS: readonly Bi[] = [
  cap('Draw 2 or 3 objects apart', '2 या 3 वस्तुएँ अलग-अलग बनाओ'),
  cap('Draw a squiggly line over all', 'सब पर टेढ़ी-मेढ़ी रेखा खींचो'),
  cap('Pick a symbol for each object', 'हर वस्तु के लिए एक चिह्न चुनो'),
  cap('Mark the small shapes', 'छोटी आकृतियों पर चिह्न लगाओ'),
  cap('Fill objects with two patterns', 'वस्तुओं में दो पैटर्न भरो'),
  cap('Fill the background with two patterns', 'पृष्ठभूमि में दो पैटर्न भरो'),
];

const SECTIONS: Section[] = [
  { id: 'panchatantra', title: cap('The Panchatantra', 'पंचतंत्र'), ref: '1' },
  { id: 'story', title: cap('The Hare and the Lion', 'खरगोश और शेर'), ref: '1' },
  { id: 'arrange', title: cap('Arranging objects', 'वस्तुओं की व्यवस्था'), ref: '1' },
  { id: 'band', title: cap('Complete the picture', 'चित्र को पूरा कीजिए'), ref: '1' },
  { id: 'gallery', title: cap('A picture gallery', 'चित्रशाला'), ref: '1' },
  { id: 'draw', title: cap('Arrange and draw objects', 'वस्तुओं को व्यवस्थित करके चित्र बनाइए'), ref: '1' },
  { id: 'hide', title: cap('Visual hide-and-seek', 'दृश्य लुका-छिपी'), ref: '1' },
  { id: 'diorama', title: cap('Make a diorama', 'डायोरामा बनाइए'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A few trees along the top: the forest. */
function forest(d: Draw, at: number): void {
  thing(d, 'tree', { at: [34, 196], size: 30, start: at });
  thing(d, 'tree', { at: [290, 196], size: 30, start: at + 0.1 });
}

/** An old book drawn as a palm-leaf bundle: long thin leaves tied with a string. */
function palmLeafBook(d: Draw, c: Pt, w: number, at: number): void {
  [0, 1, 2].forEach(i => d.rect([c[0] - w / 2, c[1] - 14 + i * 9], [c[0] + w / 2, c[1] - 6 + i * 9], { stroke: 2, at: at + i * 0.15, dur: 0.3 }));
  d.line([c[0] - w / 4, c[1] - 20], [c[0] - w / 4, c[1] + 18], { role: 'accent', stroke: 2.5, at: at + 0.5 });
  d.line([c[0] + w / 4, c[1] - 20], [c[0] + w / 4, c[1] + 18], { role: 'accent', stroke: 2.5, at: at + 0.5 });
}

/** A light bulb: an idea. */
function idea(d: Draw, c: Pt, at: number): void {
  d.circle(c, 12, { role: 'accent', stroke: 2.5, at });
  d.rect([c[0] - 6, c[1] + 12], [c[0] + 6, c[1] + 20], { stroke: 2, at: at + 0.2 });
  [-60, -30, 0, 30, 60].forEach((a, i) => {
    const r = (a * Math.PI) / 180;
    d.line([c[0] + Math.sin(r) * 17, c[1] - Math.cos(r) * 17], [c[0] + Math.sin(r) * 24, c[1] - Math.cos(r) * 24], { role: 'accent', stroke: 2, at: at + 0.3 + i * 0.05, dur: 0.1 });
  });
}

/** The well cut open: the wall on both sides and the water line, with the lion above and his reflection below. */
function wellCutaway(d: Draw, roar: boolean, at: number): void {
  d.line([96, 110], [96, 216], { stroke: 4, at });
  d.line([224, 110], [224, 216], { stroke: 4, at });
  d.line([96, 216], [224, 216], { stroke: 3, at });
  [130, 160, 190].forEach((y, i) => {
    d.line([84, y], [96, y], { role: 'grid', stroke: 2, at: at + 0.1 * i });
    d.line([224, y], [236, y], { role: 'grid', stroke: 2, at: at + 0.1 * i });
  });
  const water: Pt[] = Array.from({ length: 17 }, (_, i) => [96 + i * 8, 150 + (i % 2 ? 2 : -2)] as Pt);
  d.path(water, { role: 'primary', stroke: 2.5, at: at + 0.3 });
  glyph(d, lionFace(roar), { at: [160, 72], size: 34, start: at + 0.6 });
  glyph(d, upsideDown(lionFace(roar)), { at: [160, 184], size: 26, start: at + 1.4, role: 'primary', far: 'primary' });
}

// ---------------------------------------------------------------------------------------------------
// The Panchatantra

const panchatantra: Lesson = {
  id: 'c4-arts-ch1-panchatantra',
  section: 'panchatantra',
  title: cap('What is the Panchatantra?', 'पंचतंत्र क्या है?'),
  steps: [
    step(
      'old',
      cap(`The Panchatantra is a book of stories. It was written in Sanskrit, more than ${YEARS_AGO} years ago.`, `पंचतंत्र कहानियों की एक किताब है। यह ${YEARS_AGO} से भी ज़्यादा साल पहले संस्कृत में लिखी गई।`),
      d => {
        palmLeafBook(d, [80, 96], 110, 0.2);
        label(d, [80, 150], cap(`${YEARS_AGO}+ years ago`, `${YEARS_AGO}+ साल पहले`), { at: 0.9 });
        arrow(d, [150, 96], [210, 96], { at: 1.3 });
        thing(d, 'book', { at: [252, 96], size: 30, start: 1.8 });
        label(d, [252, 150], cap('Today', 'आज'), { at: 2.2 });
      },
      ['language', 'picture'],
    ),
    step(
      'writer',
      cap('A scholar named Vishnu Sharma wrote it. He wanted to teach children good values in a friendly way.', 'विष्णु शर्मा नाम के एक विद्वान ने इसे लिखा। वे बच्चों को प्यार से अच्छी बातें सिखाना चाहते थे।'),
      d => {
        ground(d);
        person(d, { at: [96, 196], pose: 'sit', look: 'adult', height: 110, start: 0.2 });
        label(d, [96, 222], cap('Vishnu Sharma', 'विष्णु शर्मा'), { at: 0.6 });
        person(d, { at: [196, 196], pose: 'sit', look: 'girl', height: 80, facing: 'left', start: 1 });
        person(d, { at: [256, 196], pose: 'sit', look: 'boy', height: 80, facing: 'left', start: 1.3 });
        thing(d, 'book', { at: [140, 120], size: 16, start: 0.8 });
      },
    ),
    step(
      'five',
      cap(`"Pancha" means five. "Tantra" means rules. The stories are put in ${PANCHA} groups.`, `‘पंच’ का अर्थ है पाँच। ‘तंत्र’ का अर्थ है सिद्धांत। कहानियाँ ${PANCHA} समूहों में बँटी हैं।`),
      d => {
        Array.from({ length: PANCHA }, (_, i) => {
          const x = 48 + i * 56;
          thing(d, 'book', { at: [x, 110], size: 22, start: 0.2 + i * 0.4 });
          badge(d, [x, 160], i + 1, { at: 0.4 + i * 0.4 });
          return x;
        });
        label(d, [160, 210], cap('Pancha = 5', 'पंच = 5'), { at: 2.4, size: 18 });
      },
      ['basic'],
      ask(
        cap('What does "Pancha" mean?', '‘पंच’ का अर्थ क्या है?'),
        cap('Five', 'पाँच'),
        [cap('Ten', 'दस'), cap('Two', 'दो')],
        cap(`"Pancha" means five. The stories are in ${PANCHA} groups.`, `‘पंच’ का अर्थ पाँच है। कहानियाँ ${PANCHA} समूहों में हैं।`),
        1,
      ),
    ),
    step(
      'world',
      cap('Children all over the world read these stories. They are in all Indian languages and many others.', 'दुनियाभर के बच्चे ये कहानियाँ पढ़ते हैं। ये सभी भारतीय भाषाओं और कई दूसरी भाषाओं में हैं।'),
      d => {
        thing(d, 'globe', { at: [160, 108], size: 48, start: 0.2 });
        const books: Pt[] = [[52, 64], [268, 64], [52, 168], [268, 168]];
        books.forEach((b, i) => {
          arrow(d, [160 + (b[0] - 160) * 0.38, 108 + (b[1] - 108) * 0.38 * 1.4], [b[0] + (b[0] < 160 ? 24 : -24), b[1]], { at: 0.9 + i * 0.4, stroke: 2 });
          thing(d, 'book', { at: b, size: 18, start: 1.1 + i * 0.4 });
        });
      },
      ['language'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Hare and the Lion

const lionPlan: Lesson = {
  id: 'c4-arts-ch1-lion-plan',
  section: 'story',
  title: cap('The lion and the animals’ plan', 'शेर और जानवरों की योजना'),
  steps: [
    step(
      'lion',
      cap('A fierce lion named Bhasuraka lived in a forest. He hunted far more animals than he needed.', 'जंगल में भासुरका नाम का एक क्रूर शेर रहता था। वह ज़रूरत से बहुत ज़्यादा जानवर मारता था।'),
      d => {
        ground(d);
        forest(d, 0);
        glyph(d, lion, { at: [130, 196], size: 46, standing: true, start: 0.4 });
        label(d, [130, 222], cap('Bhasuraka', 'भासुरका'), { at: 0.9 });
        glyph(d, deer, { at: [236, 196], size: 30, standing: true, start: 1.2 });
        arrow(d, [214, 124], [264, 124], { at: 1.6 });
      },
      ['lion', 'strength'],
    ),
    step(
      'fear',
      cap('All the animals were scared. One day they went to the lion with an idea.', 'सभी जानवर डरे रहते थे। एक दिन वे एक उपाय लेकर शेर के पास गए।'),
      d => {
        ground(d);
        glyph(d, lion, { at: [70, 196], size: 40, standing: true, start: 0 });
        glyph(d, deer, { at: [180, 196], size: 26, standing: true, facing: 'left', start: 0.4 });
        glyph(d, bear, { at: [230, 196], size: 26, standing: true, start: 0.7 });
        glyph(d, hare, { at: [280, 196], size: 20, standing: true, facing: 'left', start: 1 });
        idea(d, [230, 72], 1.4);
      },
      ['animals'],
    ),
    step(
      'deal',
      cap('The idea: each day, one animal will go to the lion. The lion agreed. But if no animal came, he would kill them all.', 'उपाय: हर दिन एक जानवर शेर के पास जाएगा। शेर मान गया। पर अगर कोई न आया, तो वह सबको मार देगा।'),
      d => {
        const days = 5;
        Array.from({ length: days }, (_, i) => {
          const x = 44 + i * 58;
          d.rect([x - 24, 50], [x + 24, 110], { stroke: 2.5, at: 0.2 + i * 0.3 });
          label(d, [x, 70], cap(`Day ${i + 1}`, `दिन ${i + 1}`), { at: 0.3 + i * 0.3, size: 12 });
          glyph(d, i % 2 === 0 ? hare : deer, { at: [x, 104], size: 11, standing: true, start: 0.4 + i * 0.3 });
          return x;
        });
        glyph(d, lionFace(), { at: [160, 172], size: 32, start: 2 });
        tick(d, [212, 172], { at: 2.6 });
      },
      ['lion'],
      ask(
        cap('How many animals would go to the lion each day?', 'हर दिन कितने जानवर शेर के पास जाते?'),
        cap('One', 'एक'),
        [cap('Two', 'दो'), cap('All of them', 'सभी')],
        cap('The plan was one animal a day, so the rest stayed safe.', 'उपाय था हर दिन एक जानवर, ताकि बाकी सुरक्षित रहें।'),
        0,
      ),
    ),
  ],
};

const hareLate: Lesson = {
  id: 'c4-arts-ch1-hare-late',
  section: 'story',
  title: cap('The hare’s turn', 'खरगोश की बारी'),
  steps: [
    step(
      'slow',
      cap('One day it was the hare’s turn. He walked very slowly on purpose.', 'एक दिन खरगोश की बारी आई। वह जान-बूझकर बहुत धीरे-धीरे चला।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 120], size: 16, start: 0, hideAt: 2.4 });
        thing(d, 'sun', { at: [160, 40], size: 16, start: 2.4 });
        glyph(d, cave, { at: [272, 196], size: 30, standing: true, start: 0 });
        label(d, [272, 222], cap('Lion’s cave', 'शेर की गुफा'), { at: 0.3 });
        glyph(d, hare, { at: [40, 196], size: 24, standing: true, start: 0.2, move: { at: 0.6, dur: 3.2, translate: [120, 0] } });
        Array.from({ length: 6 }, (_, i) => d.circle([36 + i * 20, 206], 2, { role: 'grid', fill: 'grid', fillOpacity: 1, at: 0.9 + i * 0.5, dur: 0.1 }));
      },
      ['walk'],
    ),
    step(
      'angry',
      cap('The hare came very late. The lion was hungry and very angry.', 'खरगोश बहुत देर से पहुँचा। शेर भूखा था और बहुत गुस्से में था।'),
      d => {
        glyph(d, lionFace(true), { at: [110, 106], size: 60, start: 0.2 });
        ground(d);
        glyph(d, hare, { at: [246, 196], size: 26, standing: true, facing: 'left', start: 0.8 });
      },
      ['lion'],
    ),
    step(
      'trick',
      cap('The hare said: "A stronger lion stopped me on the way. He wants to eat me first."', 'खरगोश बोला: “रास्ते में एक ज़्यादा ताकतवर शेर ने मुझे रोक लिया। वह पहले मुझे खाना चाहता है।”'),
      d => {
        ground(d);
        glyph(d, lion, { at: [70, 196], size: 40, standing: true, start: 0 });
        glyph(d, hare, { at: [180, 196], size: 24, standing: true, facing: 'left', start: 0.3 });
        ([[196, 136, 4], [206, 120, 6]] as const).forEach(([x, y, r], i) => d.circle([x, y], r, { stroke: 2, at: 0.8 + i * 0.2 }));
        d.poly(ellipse([252, 72], 52, 44), { stroke: 2.5, at: 1.2 });
        glyph(d, lionFace(), { at: [252, 72], size: 30, start: 1.6 });
      },
      ['lion', 'strength'],
      ask(
        cap('What reason did the hare give for being late?', 'खरगोश ने देर से आने का क्या कारण बताया?'),
        cap('A stronger lion stopped him', 'ताकतवर शेर ने रोका'),
        [cap('He fell asleep', 'वह सो गया था'), cap('He got lost', 'वह रास्ता भूल गया')],
        cap('He spoke of a stronger lion. That was his clever trick.', 'उसने एक ताकतवर शेर की बात कही। यही उसकी चतुर चाल थी।'),
        2,
      ),
    ),
  ],
};

const theWell: Lesson = {
  id: 'c4-arts-ch1-the-well',
  section: 'story',
  title: cap('The lion at the well', 'कुएँ पर शेर'),
  steps: [
    step(
      'show',
      cap('The lion shouted: "Show me this lion!" The hare led him to a deep well.', 'शेर गरजा: “मुझे वह शेर दिखाओ!” खरगोश उसे एक गहरे कुएँ तक ले गया।'),
      d => {
        ground(d);
        glyph(d, lion, { at: [70, 196], size: 38, standing: true, start: 0 });
        glyph(d, hare, { at: [160, 196], size: 20, standing: true, start: 0.3 });
        arrow(d, [184, 150], [222, 150], { at: 0.9 });
        glyph(d, well, { at: [262, 196], size: 34, standing: true, start: 1.2 });
        label(d, [262, 222], cap('Well', 'कुआँ'), { at: 1.6 });
      },
      ['lion', 'well'],
    ),
    step(
      'look',
      cap('The lion looked down into the water. He saw a lion there. It was his own reflection!', 'शेर ने पानी में झाँका। उसे वहाँ एक शेर दिखा। वह उसकी अपनी परछाईं थी!'),
      d => {
        wellCutaway(d, false, 0.2);
        label(d, [272, 76], cap('Lion', 'शेर'), { at: 1.2 });
        label(d, [272, 190], cap('Reflection', 'परछाईं'), { at: 2 });
      },
      ['lion', 'reflection'],
    ),
    step(
      'roar',
      cap('The lion opened his mouth wide to roar. The lion in the water opened its mouth too.', 'शेर ने दहाड़ने के लिए मुँह खोला। पानी वाले शेर ने भी वैसे ही मुँह खोला।'),
      d => {
        wellCutaway(d, true, 0.2);
      },
      ['lion', 'reflection'],
    ),
    step(
      'end',
      cap('The angry lion jumped in to fight, and he never came out. The clever hare saved the forest.', 'गुस्से में शेर लड़ने के लिए कुएँ में कूद गया और कभी बाहर नहीं आया। चतुर खरगोश ने जंगल बचा लिया।'),
      d => {
        ground(d);
        glyph(d, well, { at: [70, 196], size: 34, standing: true, start: 0 });
        glyph(d, hare, { at: [170, 196], size: 26, standing: true, start: 0.4 });
        glyph(d, deer, { at: [230, 196], size: 22, standing: true, facing: 'left', start: 0.8 });
        glyph(d, bear, { at: [282, 196], size: 22, standing: true, start: 1 });
        thing(d, 'sun', { at: [250, 50], size: 18, start: 1.3 });
      },
      ['lion', 'well'],
      ask(
        cap('What did the lion really see in the well?', 'शेर ने कुएँ में असल में क्या देखा?'),
        cap('His own reflection', 'अपनी परछाईं'),
        [cap('Another lion', 'दूसरा शेर'), cap('The hare', 'खरगोश')],
        cap('Still water shows a picture of what is above it. The lion saw himself.', 'शांत पानी में ऊपर की चीज़ की छवि दिखती है। शेर ने खुद को देखा।'),
        1,
      ),
    ),
  ],
};

const storyLesson: Lesson = {
  id: 'c4-arts-ch1-story-lesson',
  section: 'story',
  title: cap('What the story teaches', 'कहानी की सीख'),
  steps: [
    step(
      'clever',
      cap('The hare is small and the lion is big. But the hare used his brain. Clever thinking can beat strength.', 'खरगोश छोटा है और शेर बड़ा। पर खरगोश ने बुद्धि से काम लिया। चतुराई ताकत को हरा सकती है।'),
      d => {
        ground(d);
        glyph(d, lion, { at: [96, 196], size: 56, standing: true, start: 0.2 });
        label(d, [96, 222], cap('Big and strong', 'बड़ा और ताकतवर'), { at: 0.6 });
        glyph(d, hare, { at: [236, 196], size: 24, standing: true, facing: 'left', start: 1 });
        label(d, [236, 222], cap('Small and clever', 'छोटा और चतुर'), { at: 1.4 });
        idea(d, [236, 100], 1.8);
      },
      ['strength', 'power'],
    ),
    step(
      'thread',
      cap('This story comes back all through the book: in visual art, theatre, music and dance.', 'यह कहानी पूरी किताब में बार-बार आती है: दृश्य कला, रंगमंच, संगीत और नृत्य में।'),
      d => {
        glyph(d, lionFace(), { at: [160, 116], size: 30, start: 0.2 });
        const arts: Array<{ at: Pt; name: Bi; draw: (at: number) => void }> = [
          { at: [56, 60], name: cap('Visual art', 'दृश्य कला'), draw: t => thing(d, 'brush', { at: [56, 60], size: 18, start: t }) },
          { at: [264, 60], name: cap('Theatre', 'रंगमंच'), draw: t => thing(d, 'mask', { at: [264, 60], size: 18, start: t }) },
          { at: [56, 170], name: cap('Music', 'संगीत'), draw: t => thing(d, 'drum', { at: [56, 170], size: 18, start: t }) },
          { at: [264, 170], name: cap('Dance', 'नृत्य'), draw: t => front(d, { at: [264, 190], pose: 'armsUp', height: 44, start: t }) },
        ];
        arts.forEach((a, i) => {
          const t = 0.8 + i * 0.6;
          d.line([160 + (a.at[0] - 160) * 0.3, 116 + (a.at[1] - 116) * 0.5], [160 + (a.at[0] - 160) * 0.7, 116 + (a.at[1] - 116) * 0.7], { role: 'grid', stroke: 2, at: t });
          a.draw(t + 0.2);
          label(d, [a.at[0], a.at[1] + (a.at[1] < 100 ? 36 : 40)], a.name, { at: t + 0.4, size: 13 });
        });
      },
      ['visual arts', 'theatre'],
      ask(
        cap('How did the hare win?', 'खरगोश कैसे जीता?'),
        cap('By clever thinking', 'चतुराई से'),
        [cap('By fighting hard', 'ज़ोर से लड़कर'), cap('By running away', 'भागकर')],
        cap('The hare tricked the lion with a clever idea.', 'खरगोश ने एक चतुर उपाय से शेर को धोखा दिया।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Arranging objects (chapter opening)

/** A shelf line with a few objects; `neat` stands them in order, otherwise they lean and pile up. */
function shelf(d: Draw, x0: number, neat: boolean, at: number): void {
  d.line([x0, 170], [x0 + 130, 170], { stroke: 4, at });
  if (neat) {
    thing(d, 'bottle', { at: [x0 + 22, 140], size: 26, start: at + 0.3 });
    thing(d, 'pot', { at: [x0 + 64, 148], size: 22, start: at + 0.5 });
    thing(d, 'glass', { at: [x0 + 106, 154], size: 16, start: at + 0.7 });
  } else {
    thing(d, 'bottle', { at: [x0 + 30, 158], size: 26, rotate: 80, start: at + 0.3 });
    thing(d, 'pot', { at: [x0 + 84, 150], size: 22, rotate: -25, start: at + 0.5 });
    thing(d, 'glass', { at: [x0 + 70, 116], size: 16, rotate: 30, start: at + 0.7 });
  }
}

const arranging: Lesson = {
  id: 'c4-arts-ch1-arranging',
  section: 'arrange',
  title: cap('Objects look better when arranged', 'सजी हुई वस्तुएँ अच्छी लगती हैं'),
  steps: [
    step(
      'shelves',
      cap('Look at the two shelves. On one, things are thrown about. On the other, they are placed with care.', 'दो अलमारियाँ देखो। एक में चीज़ें बिखरी हैं। दूसरी में उन्हें ध्यान से रखा गया है।'),
      d => {
        shelf(d, 18, false, 0.2);
        cross(d, [83, 204], { at: 1.2 });
        shelf(d, 172, true, 1.4);
        tick(d, [237, 204], { at: 2.4 });
      },
      ['furniture', 'room'],
    ),
    step(
      'cloth',
      cap('A cloth hung behind the objects makes our eyes stop on them.', 'वस्तुओं के पीछे लटका कपड़ा हमारा ध्यान उन पर खींचता है।'),
      d => {
        d.line([40, 34], [280, 34], { stroke: 3, at: 0 });
        const folds = 7;
        for (let i = 0; i < folds; i++) {
          const x = 52 + i * 36;
          d.path(Array.from({ length: 9 }, (_, k) => [x + Math.sin(k * 0.8) * 5, 34 + k * 17] as Pt), { role: 'primary', stroke: 2, at: 0.3 + i * 0.1 });
        }
        d.line([30, 176], [290, 176], { stroke: 4, at: 1 });
        thing(d, 'bottle', { at: [100, 144], size: 28, start: 1.3 });
        thing(d, 'pot', { at: [160, 152], size: 24, start: 1.5 });
        thing(d, 'glass', { at: [220, 158], size: 18, start: 1.7 });
        label(d, [160, 210], cap('Cloth behind', 'पीछे कपड़ा'), { at: 2 });
      },
      ['background'],
    ),
    step(
      'space',
      cap('When you draw, look at the space around each object. Compare their sizes and shapes.', 'चित्र बनाते समय हर वस्तु के चारों ओर की जगह देखो। उनके आकार और रूप की तुलना करो।'),
      d => {
        d.line([30, 176], [290, 176], { stroke: 3, at: 0 });
        thing(d, 'bottle', { at: [80, 136], size: 40, start: 0.2 });
        thing(d, 'pot', { at: [170, 150], size: 26, start: 0.4 });
        thing(d, 'glass', { at: [250, 160], size: 16, start: 0.6 });
        d.poly(ellipse([80, 132], 34, 50), { dash: true, role: 'grid', stroke: 1.5, at: 1 });
        d.poly(ellipse([170, 148], 36, 32), { dash: true, role: 'grid', stroke: 1.5, at: 1.2 });
        d.poly(ellipse([250, 158], 24, 22), { dash: true, role: 'grid', stroke: 1.5, at: 1.4 });
        label(d, [80, 206], cap('Tall', 'लंबी'), { at: 1.8 });
        label(d, [170, 206], cap('Round', 'गोल'), { at: 2 });
        label(d, [250, 206], cap('Small', 'छोटा'), { at: 2.2 });
      },
      ['background', 'basic'],
      ask(
        cap('What helps our eyes stop on the objects?', 'किससे हमारा ध्यान वस्तुओं पर टिकता है?'),
        cap('A cloth behind them', 'पीछे लगा कपड़ा'),
        [cap('Piling them up', 'उनका ढेर लगाना'), cap('Hiding them in a box', 'उन्हें डिब्बे में छिपाना')],
        cap('A cloth in the background makes the objects stand out.', 'पृष्ठभूमि में कपड़ा वस्तुओं को उभार देता है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 1.1 Complete the picture

const animalBand: Lesson = {
  id: 'c4-arts-ch1-animal-band',
  section: 'band',
  title: cap('Complete the picture: an animal band', 'चित्र पूरा करो: पशुओं की संगीत मंडली'),
  steps: [
    step(
      'band',
      cap('Some animals have made a music band. The bear has manjira. The frog has a dhol.', 'कुछ पशुओं ने संगीत मंडली बनाई है। भालू के पास मंजीरा है। मेंढक के पास ढोल है।'),
      d => {
        ground(d);
        glyph(d, bear, { at: [52, 196], size: 42, standing: true, start: 0.2 });
        glyph(d, manjira, { at: [104, 150], size: 20, start: 0.6 });
        label(d, [70, 222], cap('Bear', 'भालू'), { at: 0.8 });
        animal(d, 'frog', { at: [160, 196], scale: 1.4, start: 1.1 });
        thing(d, 'drum', { at: [212, 176], size: 20, start: 1.4 });
        label(d, [182, 222], cap('Frog', 'मेंढक'), { at: 1.6 });
        animal(d, 'bird', { at: [276, 196], scale: 1.4, start: 1.9 });
        label(d, [276, 222], cap('Koel', 'कोयल'), { at: 2.2 });
      },
      ['musical', 'picture'],
    ),
    step(
      'missing',
      cap('The elephant has nothing to play. Draw a missing instrument for it.', 'हाथी के पास बजाने को कुछ नहीं है। उसके लिए छूटा हुआ वाद्ययंत्र बनाओ।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [120, 196], scale: 2.6, start: 0.2 });
        d.rect([196, 70], [276, 150], { dash: true, role: 'grid', stroke: 2, at: 0.8 });
        thing(d, 'flute', { at: [236, 110], size: 30, start: 1.6, dash: true });
        thing(d, 'flute', { at: [236, 110], size: 30, start: 2.6 });
        thing(d, 'pencil', { at: [288, 160], size: 16, rotate: -40, start: 1.2 });
      },
      ['draw', 'musical'],
    ),
    step(
      'more',
      cap('Colour your picture. Add more animals to the band. You can even write a short poem for it.', 'चित्र में रंग भरो। मंडली में और पशु जोड़ो। चाहो तो इस पर छोटी कविता भी लिखो।'),
      d => {
        ground(d);
        glyph(d, bear, { at: [50, 196], size: 30, standing: true, start: 0 });
        animal(d, 'frog', { at: [116, 196], scale: 1.1, start: 0 });
        animal(d, 'elephant', { at: [180, 196], scale: 1.4, start: 0 });
        animal(d, 'cat', { at: [276, 196], scale: 0.8, start: 0.6, dash: true });
        label(d, [276, 222], cap('New', 'नया'), { at: 1 });
        card(d, [160, 60], 150, 50, cap('My poem', 'मेरी कविता'), { at: 1.4 });
      },
      ['colour', 'language'],
      ask(
        cap('Which instrument does the frog have?', 'मेंढक के पास कौन-सा वाद्ययंत्र है?'),
        cap('Dhol', 'ढोल'),
        [cap('Manjira', 'मंजीरा'), cap('Flute', 'बाँसुरी')],
        cap('The frog has a dhol. The bear has the manjira.', 'मेंढक के पास ढोल है। भालू के पास मंजीरा है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 1.2 A picture gallery

const GLYPH_OF = [tanpura, dhak, ghatam, singa] as const;
/** Frames 1 to 6 in two rows of three. */
const FRAME: Pt[] = [
  [66, 64],
  [160, 64],
  [254, 64],
  [66, 164],
  [160, 164],
  [254, 164],
];

function frames(d: Draw, at: number): void {
  FRAME.forEach((c, i) => {
    d.rect([c[0] - 40, c[1] - 40], [c[0] + 40, c[1] + 40], { stroke: 2.5, at: at + i * 0.15 });
    badge(d, [c[0] - 30, c[1] - 30], i + 1, { at: at + 0.1 + i * 0.15 });
  });
}

const gallery: Lesson = {
  id: 'c4-arts-ch1-gallery',
  section: 'gallery',
  title: cap('A picture gallery', 'चित्रशाला'),
  steps: [
    step(
      'artist',
      cap('Nandalal Bose was a famous artist. He painted people at their work.', 'नंदलाल बोस एक प्रसिद्ध चित्रकार थे। उन्होंने काम करते लोगों के चित्र बनाए।'),
      d => {
        frames(d, 0.2);
        FRAME.forEach((c, i) => person(d, { at: [c[0] + 6, c[1] + 34], pose: (['hold', 'dig', 'sit', 'sit', 'sit', 'hold'] as const)[i] ?? 'stand', height: 56, start: 1.2 + i * 0.2 }));
      },
      ['picture', 'visual'],
    ),
    step(
      'instruments',
      cap('Find four instruments in his pictures: tanpura, dhak, ghatam and singa.', 'उनके चित्रों में चार वाद्ययंत्र ढूँढ़ो: तानपूरा, ढाक, घटम और सिंगा।'),
      d => {
        GALLERY.forEach((g, i) => {
          const x = 44 + i * 77;
          glyph(d, GLYPH_OF[i] ?? tanpura, { at: [x, 104], size: 30, start: 0.2 + i * 0.6 });
          label(d, [x, 168], g.name, { at: 0.5 + i * 0.6, size: 15 });
        });
      },
      ['musical'],
    ),
    step(
      'where',
      cap(
        `The tanpura is in picture ${GALLERY[0].picture}, the dhak in ${GALLERY[1].picture}, the ghatam in ${GALLERY[2].picture} and the singa in ${GALLERY[3].picture}.`,
        `तानपूरा चित्र ${GALLERY[0].picture} में, ढाक ${GALLERY[1].picture} में, घटम ${GALLERY[2].picture} में और सिंगा ${GALLERY[3].picture} में है।`,
      ),
      d => {
        frames(d, 0);
        GALLERY.forEach((g, i) => {
          const c = FRAME[g.picture - 1] ?? [160, 120];
          glyph(d, GLYPH_OF[i] ?? tanpura, { at: [c[0] + 4, c[1] + 4], size: 26, start: 0.8 + i * 0.6 });
        });
      },
      ['musical', 'picture'],
      ask(
        cap('Which instrument is a clay pot?', 'कौन-सा वाद्ययंत्र मिट्टी का घड़ा है?'),
        GALLERY[2].name,
        [GALLERY[1].name, GALLERY[0].name],
        cap('The ghatam is a clay pot. It is played by tapping it.', 'घटम मिट्टी का घड़ा है। इसे थपथपाकर बजाते हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 1.3 Arrange and draw objects

function groupIcon(d: Draw, i: number, c: Pt, at: number): void {
  if (i === 0) thing(d, 'pencil', { at: c, size: 22, rotate: -40, start: at });
  if (i === 1) glyph(d, hammer, { at: c, size: 22, start: at });
  if (i === 2) glyph(d, shirt, { at: c, size: 22, start: at });
  if (i === 3) thing(d, 'bowl', { at: c, size: 22, start: at });
  if (i === 4) glyph(d, toothbrush, { at: c, size: 22, start: at });
}

const arrangeDraw: Lesson = {
  id: 'c4-arts-ch1-arrange-draw',
  section: 'draw',
  title: cap('Arrange and draw objects', 'वस्तुएँ सजाकर चित्र बनाओ'),
  steps: [
    step(
      'choose',
      cap('Pick one group of things: stationery, tools, clothes, vessels or things for keeping clean.', 'चीज़ों का एक समूह चुनो: स्टेशनरी, उपकरण, वस्त्र, बर्तन या साफ़-सफ़ाई की चीज़ें।'),
      d => {
        OBJECT_GROUPS.forEach((g, i) => {
          const x = 36 + i * 62;
          groupIcon(d, i, [x, 100], 0.2 + i * 0.5);
          label(d, [x, 152], g.group, { at: 0.4 + i * 0.5, size: 12 });
        });
      },
      ['tool', 'furniture'],
    ),
    step(
      'big',
      cap('Arrange them in an interesting way. Draw them big, so they fill most of the paper.', 'उन्हें रोचक ढंग से सजाओ। उन्हें बड़ा बनाओ, ताकि कागज़ का ज़्यादातर भाग भर जाए।'),
      d => {
        d.rect([24, 40], [144, 176], { stroke: 2.5, at: 0 });
        thing(d, 'bowl', { at: [84, 110], size: 12, start: 0.3 });
        cross(d, [84, 196], { at: 0.8 });
        d.rect([176, 40], [296, 176], { stroke: 2.5, at: 1 });
        thing(d, 'bowl', { at: [236, 110], size: 50, start: 1.3 });
        tick(d, [236, 196], { at: 1.9 });
      },
      ['draw'],
    ),
    step(
      'colour',
      cap('Colour the objects first. Then colour the space around them.', 'पहले वस्तुओं में रंग भरो। फिर उनके चारों ओर की जगह में रंग भरो।'),
      d => {
        [0, 1].forEach(k => {
          const x0 = 24 + k * 148;
          const t = k * 1.6;
          d.rect([x0, 40], [x0 + 124, 176], { stroke: 2.5, at: t });
          badge(d, [x0 + 62, 24], k + 1, { at: t + 0.1 });
          hatchCircle(d, [x0 + 40, 118], 26, 45, 7, { at: t + 0.3 });
          d.circle([x0 + 40, 118], 26, { stroke: 2.5, at: t + 0.2 });
          hatchRect(d, [x0 + 80, 76], [x0 + 106, 150], 90, 7, { at: t + 0.6 });
          d.rect([x0 + 80, 76], [x0 + 106, 150], { stroke: 2.5, at: t + 0.5 });
        });
        let n = 0;
        for (let y = 48; y < 172; y += 10) {
          for (let x = 180; x < 292; x += 10) {
            const inCircle = Math.hypot(x - 212, y - 118) < 30;
            const inRect = x > 248 && x < 282 && y > 72 && y < 154;
            if (inCircle || inRect) continue;
            d.circle([x, y], 1.4, { fill: 'ink', fillOpacity: 1, at: 2.4 + n * 0.004, dur: 0.1 });
            n++;
          }
        }
        label(d, [86, 204], cap('1 Objects', '1 वस्तुएँ'), { at: 1 });
        label(d, [234, 204], cap('2 Space around', '2 आस-पास की जगह'), { at: 2.8 });
      },
      ['colour', 'background'],
      ask(
        cap('What do you colour first?', 'पहले किसमें रंग भरते हो?'),
        cap('The objects', 'वस्तुओं में'),
        [cap('The space around them', 'आस-पास की जगह में')],
        cap('Colour the objects first, then the space around them.', 'पहले वस्तुएँ, फिर उनके आस-पास की जगह।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 1.4 Visual hide-and-seek

const POT: Pt = [70, 120];
const BUCKET: Pt = [160, 120];
const LOCK: Pt = [250, 120];

function hideObjects(d: Draw, at: number): void {
  thing(d, 'pot', { at: POT, size: 36, start: at });
  thing(d, 'bucket', { at: BUCKET, size: 36, start: at + 0.3 });
  glyph(d, lock, { at: LOCK, size: 34, start: at + 0.6 });
}

function hideLine(d: Draw, at: number): void {
  d.path(squiggle([160, 120], 290, 170), { stroke: 1.5, at, dur: 1.4 });
}

/** Symbols scattered inside each object: dots in the pot, crosses in the bucket, plus signs in the lock. */
function hideSymbols(d: Draw, at: number): void {
  const offs: Pt[] = [[-12, -8], [10, 6], [-6, 18], [12, -16]];
  offs.forEach(([dx, dy], i) => {
    d.circle([POT[0] + dx, POT[1] + dy], 3, { fill: 'ink', fillOpacity: 1, at: at + i * 0.1, dur: 0.1 });
    cross(d, [BUCKET[0] + dx, BUCKET[1] + dy], { role: 'ink', stroke: 2, at: at + 0.5 + i * 0.1, dur: 0.1 });
  });
  const lockMarks: Pt[] = [[240, 126], [260, 126], [240, 144], [260, 144]];
  lockMarks.forEach((m, i) => plus(d, m, 4, { at: at + 1 + i * 0.1 }));
}

const hideSeek: Lesson = {
  id: 'c4-arts-ch1-hide-seek',
  section: 'hide',
  title: cap('Visual hide-and-seek', 'दृश्य लुका-छिपी'),
  steps: [
    step(
      'objects',
      cap('Step 1: Draw two or three objects. Keep them apart, so they do not overlap.', 'चरण 1: दो या तीन वस्तुएँ बनाओ। उन्हें अलग रखो, ताकि वे एक-दूसरे को न ढकें।'),
      d => {
        hideObjects(d, 0.2);
        label(d, [70, 188], cap('Pot', 'मटका'), { at: 1 });
        label(d, [160, 188], cap('Bucket', 'बाल्टी'), { at: 1.2 });
        label(d, [250, 188], cap('Lock', 'ताला'), { at: 1.4 });
      },
      ['draw', 'separated'],
    ),
    step(
      'line',
      cap('Step 2: Draw one long squiggly line over the whole page. It cuts each object into small shapes.', 'चरण 2: पूरे पन्ने पर एक लंबी टेढ़ी-मेढ़ी रेखा खींचो। यह हर वस्तु को छोटी आकृतियों में बाँट देती है।'),
      d => {
        hideObjects(d, 0);
        hideLine(d, 0.4);
      },
      ['across'],
    ),
    step(
      'symbols',
      cap('Step 3 and 4: Give each object a symbol: a dot for the pot, a cross for the bucket, a plus for the lock. Mark its shapes.', 'चरण 3 और 4: हर वस्तु का एक चिह्न चुनो: मटके के लिए बिंदु, बाल्टी के लिए गुणा, ताले के लिए जमा। उसकी आकृतियों पर लगाओ।'),
      d => {
        hideObjects(d, 0);
        hideLine(d, 0);
        hideSymbols(d, 0.4);
      },
      ['symbol', 'symbols'],
    ),
    step(
      'patterns',
      cap('Step 5: Fill the small shapes of each object with patterns. Step 6: Fill the background with two other patterns.', 'चरण 5: हर वस्तु की छोटी आकृतियों में पैटर्न भरो। चरण 6: पृष्ठभूमि में दो अलग पैटर्न भरो।'),
      d => {
        hideLine(d, 0);
        hatchCircle(d, [70, 128], 26, 0, 6, { at: 0.2 });
        hatchRect(d, [138, 104], [160, 150], 90, 6, { at: 0.6 });
        dotFill(d, [160, 104], [182, 150], 7, { at: 0.8 });
        hatchRect(d, [232, 118], [268, 133], 45, 6, { at: 1 });
        hatchRect(d, [232, 134], [268, 149], 0, 5, { at: 1.2 });
        hideObjects(d, 0);
        dotFill(d, [22, 26], [298, 70], 11, { at: 1.6 });
        hatchRect(d, [22, 172], [298, 214], 45, 9, { at: 2.4, role: 'grid' });
      },
      ['background', 'pattern'],
      ask(
        cap('What do you draw in step 2?', 'चरण 2 में क्या बनाते हो?'),
        cap('A long squiggly line', 'लंबी टेढ़ी-मेढ़ी रेखा'),
        [cap('The background pattern', 'पृष्ठभूमि का पैटर्न'), cap('A symbol for each object', 'हर वस्तु का चिह्न')],
        cap('Step 2 is the squiggly line that cuts the objects into shapes.', 'चरण 2 वह टेढ़ी-मेढ़ी रेखा है जो वस्तुओं को आकृतियों में बाँटती है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 1.5 Make a diorama

const diorama: Lesson = {
  id: 'c4-arts-ch1-diorama',
  section: 'diorama',
  title: cap('Make a diorama', 'डायोरामा बनाओ'),
  steps: [
    step(
      'what',
      cap('A diorama is a small 3D scene. You can make one inside an old shoe box.', 'डायोरामा एक छोटा 3D दृश्य है। तुम इसे जूते के पुराने डिब्बे के अंदर बना सकते हो।'),
      d => {
        openBox(d, [60, 50], [260, 190], 36, { at: 0.2 });
        label(d, [160, 216], cap('Shoe box', 'जूते का डिब्बा'), { at: 1 });
      },
      ['room', 'creation'],
    ),
    step(
      'plan',
      cap('First imagine a room and draw it on paper.', 'पहले एक कमरे की कल्पना करो और कागज़ पर उसका चित्र बनाओ।'),
      d => {
        d.rect([60, 40], [260, 190], { stroke: 2.5, at: 0 });
        d.rect([90, 70], [150, 120], { stroke: 2, at: 0.4 });
        d.line([120, 70], [120, 120], { stroke: 1.5, at: 0.6 });
        d.rect([170, 140], [240, 170], { stroke: 2, at: 0.9 });
        d.line([176, 170], [176, 182], { stroke: 2, at: 1 });
        d.line([234, 170], [234, 182], { stroke: 2, at: 1 });
        label(d, [120, 140], cap('Window', 'खिड़की'), { at: 1.2, size: 13 });
        label(d, [205, 132], cap('Bed', 'पलंग'), { at: 1.4, size: 13 });
        thing(d, 'pencil', { at: [278, 200], size: 18, rotate: -40, start: 0.2 });
      },
      ['draw', 'room'],
    ),
    step(
      'make',
      cap('Make the things for the room. Empty matchboxes can be a bed or a table. Old cloth pieces can be curtains.', 'कमरे की चीज़ें बनाओ। माचिस की खाली डिब्बियाँ पलंग या मेज़ बन सकती हैं। पुराने कपड़े परदे बन सकते हैं।'),
      d => {
        openBox(d, [60, 50], [260, 190], 36, { at: 0 });
        d.rect([118, 88], [170, 126], { stroke: 2, at: 0.4 });
        [0, 1, 2].forEach(i => d.path(Array.from({ length: 6 }, (_, k) => [112 + i * 5 + Math.sin(k) * 3, 84 + k * 9] as Pt), { role: 'primary', stroke: 2, at: 0.8 + i * 0.1 }));
        [0, 1, 2].forEach(i => d.path(Array.from({ length: 6 }, (_, k) => [176 - i * 5 + Math.sin(k) * 3, 84 + k * 9] as Pt), { role: 'primary', stroke: 2, at: 0.8 + i * 0.1 }));
        d.rect([150, 150], [212, 166], { stroke: 2.5, at: 1.4, fill: 'tint', fillOpacity: 0.4 });
        d.line([154, 166], [154, 176], { stroke: 2, at: 1.6 });
        d.line([208, 166], [208, 176], { stroke: 2, at: 1.6 });
        label(d, [181, 208], cap('Matchbox bed', 'माचिस का पलंग'), { at: 1.9, size: 13 });
        label(d, [112, 40], cap('Curtain', 'परदा'), { at: 1.2, size: 13 });
      },
      ['furniture', 'room'],
      ask(
        cap('What can you use to make tiny furniture?', 'छोटा फ़र्नीचर बनाने के लिए क्या ले सकते हो?'),
        cap('Empty matchboxes', 'माचिस की खाली डिब्बियाँ'),
        [cap('Water', 'पानी'), cap('Sand', 'रेत')],
        cap('A matchbox is like a tiny box: it can be a bed or a table.', 'माचिस की डिब्बी छोटे डिब्बे जैसी है: वह पलंग या मेज़ बन सकती है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 1,
  topicId: 'class4.arts.1',
  title: chapterTitle(4, 'arts', 1),
  sections: SECTIONS,
  lessons: [panchatantra, lionPlan, hareLate, theWell, storyLesson, arranging, animalBand, gallery, arrangeDraw, hideSeek, diorama],
};
