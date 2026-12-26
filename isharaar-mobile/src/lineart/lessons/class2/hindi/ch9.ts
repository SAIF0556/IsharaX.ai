/**
 * Picture lessons for Class 2 Hindi, chapter 9: A Colourful World (दुनिया रंग-बिरंगी). Book: Sarangi, bhsr109.pdf.
 * The poem by देविका रंगाचारी, retold, never quoted whole: things that are नीला (the open sky, the sea, a peacock’s
 * feathers, birds), पीला (the sun, a ripe mango, a banana, a lemon, a sunflower), लाल (an apple, a rose, cherries, a
 * tomato, and a pimple on my nose!) and हरा (grass, peas, spinach, cabbage, leaves). Then our own examples and the odd
 * one out. As in chapter 8, every colour WORD is tied to things; nothing asks the child to see a colour. Hindi words
 * being taught stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch9-`.
 * Test: __tests__/lineart/class2/hindi/chapter9.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bicycle, cabbage, cherries, door, mango, mouse, peacockFeather, peaPod, pillow, rose, spinach, sunflower, tomato, train } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { b, card, cross, hi, lab, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { car } from '@/lineart/gen/hindi/ch12-art';
import { waves } from '@/lineart/gen/hindi/ch1-kit';
import { laddoo, lemon } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem’s four colours and the things it names for each (page 34). */
export const COLOURS = [
  { name: 'नीला', en: 'blue', things: ['खुला आकाश', 'सागर का पानी', 'मोर के पंख', 'पेड़ पर पंछी'] },
  { name: 'पीला', en: 'yellow', things: ['सूरज', 'पका आम', 'केला', 'नींबू', 'सूरजमुखी'] },
  { name: 'लाल', en: 'red', things: ['सेब', 'गुलाब', 'चेरी', 'टमाटर', 'नाक पर फुंसी'] },
  { name: 'हरा', en: 'green', things: ['घास', 'मटर', 'पालक', 'बंदगोभी', 'पत्ते'] },
] as const;
export const colourOf = (thingName: string): string => COLOURS.find(c => (c.things as readonly string[]).includes(thingName))?.name ?? '';
/** Our own examples for task 2 (things not in the poem). */
export const OWN = { नीला: ['स्याही', 'नीली पतंग'], पीला: ['हल्दी', 'मक्का'] } as const;
/** The odd-one-out task (page 35): four words, the odd one’s index, and why. */
export const ODD_SETS = [
  { words: ['चूहा', 'बिल्ली', 'कुत्ता', 'मछली'], odd: 3, why: { en: 'The others live on land; a fish lives in water.', hi: 'बाकी ज़मीन पर रहते हैं, मछली पानी में।' } },
  { words: ['दरवाज़ा', 'खिड़की', 'छत', 'पेड़'], odd: 3, why: { en: 'The others are parts of a house.', hi: 'बाकी सब घर के हिस्से हैं।' } },
  { words: ['चादर', 'घर', 'तकिया', 'गद्दी'], odd: 1, why: { en: 'The others go on a bed.', hi: 'बाकी सब बिस्तर की चीज़ें हैं।' } },
  { words: ['साइकिल', 'कार', 'रास्ता', 'रेल'], odd: 2, why: { en: 'The others are rides; a road is where they go.', hi: 'बाकी सब सवारी हैं, रास्ता सवारी नहीं।' } },
  { words: ['दूध', 'पानी', 'लड्डू', 'छाछ'], odd: 2, why: { en: 'The others are drinks; a laddoo is eaten.', hi: 'बाकी सब पीते हैं, लड्डू खाते हैं।' } },
] as const;

const G = 196;
const colour = (i: number) => nth(COLOURS, i);
const thingOf = (i: number, k: number) => nth(colour(i).things, k);

/** A picture with its word below. */
function item(d: Draw, x: number, y: number, word: string, pic: (at: Pt) => void, o: { labelY?: number } = {}) {
  pic([x, y]);
  lab(d, [x, o.labelY ?? y + 50], word, { size: 15 });
  d.after(0.35);
}
/** The colour word as a marked card at the top. */
const head = (d: Draw, i: number) => card(d, [160, 30], 90, 34, colour(i).name, { size: 20, mark: true });

const blue: Lesson = {
  id: 'c2-hindi-ch9-blue',
  section: 'poem',
  title: b('नीला things', 'नीला रंग'),
  steps: [
    step(
      'sky-sea',
      b(`${colour(0).name}: like the open sky and the water of the sea.`, `${colour(0).name}: जैसे खुला आकाश और सागर का पानी।`),
      d => {
        head(d, 0);
        item(d, 90, 100, thingOf(0, 0), at => thing(d, 'cloud', { at, size: 30 }));
        item(d, 230, 100, thingOf(0, 1), at => waves(d, at[1], at[0] - 50, at[0] + 50, 6, { role: 'primary', stroke: 2.5 }));
      },
      ['blue', 'sky', 'sea'],
    ),
    step(
      'peacock-birds',
      b('Also a peacock’s lovely feathers, and birds sitting on a tree.', 'मोर के सुंदर पंख और पेड़ पर बैठे पंछी भी।'),
      d => {
        head(d, 0);
        item(d, 90, 110, thingOf(0, 2), at => glyph(d, peacockFeather, { at, size: 40 }), { labelY: 180 });
        thing(d, 'tree', { at: [230, G - 20], size: 46 });
        animal(d, 'bird', { at: [230, 86], scale: 0.7 });
        lab(d, [230, 206], thingOf(0, 3), { size: 15 });
      },
      ['peacock', 'tree'],
      {
        question: b('In the poem, which is नीला?', 'कविता में क्या नीला है?'),
        options: [hi(thingOf(0, 0)), hi(thingOf(1, 2)), hi(thingOf(3, 0))],
        answer: 0,
        why: b('The open sky is नीला.', 'खुला आकाश नीला है।'),
      },
    ),
  ],
};

const yellow: Lesson = {
  id: 'c2-hindi-ch9-yellow',
  section: 'poem',
  title: b('पीला things', 'पीला रंग'),
  steps: [
    step(
      'sun-mango',
      b(`${colour(1).name}: like the shining sun, a ripe mango and a banana.`, `${colour(1).name}: जैसे चमकता सूरज, पका आम और केला।`),
      d => {
        head(d, 1);
        item(d, 60, 100, thingOf(1, 0), at => thing(d, 'sun', { at, size: 28 }));
        item(d, 160, 100, thingOf(1, 1), at => glyph(d, mango, { at, size: 30 }));
        item(d, 260, 100, thingOf(1, 2), at => thing(d, 'banana', { at, size: 28 }));
      },
      ['yellow', 'sun', 'mango', 'banana'],
    ),
    step(
      'lemon-sunflower',
      b('Among vegetables, the lemon; and the sunflower too.', 'सब्ज़ियों में नींबू, और सूरजमुखी का फूल भी।'),
      d => {
        head(d, 1);
        item(d, 100, 110, thingOf(1, 3), at => glyph(d, lemon, { at, size: 30 }));
        glyph(d, sunflower, { at: [230, 180], size: 64, standing: true });
        lab(d, [230, 206], thingOf(1, 4), { size: 15 });
      },
      ['lemon', 'sunflower'],
      {
        question: b('In the poem, which is पीला?', 'कविता में क्या पीला है?'),
        options: [hi(thingOf(3, 1)), hi(thingOf(1, 1)), hi(thingOf(2, 3))],
        answer: 1,
        why: b('A ripe mango is पीला.', 'पका आम पीला होता है।'),
      },
    ),
  ],
};

const red: Lesson = {
  id: 'c2-hindi-ch9-red',
  section: 'poem',
  title: b('लाल things', 'लाल रंग'),
  steps: [
    step(
      'apple-rose',
      b(`${colour(2).name}: like an apple among fruits, a sweet-smelling rose, cherries and a tomato.`, `${colour(2).name}: जैसे फलों में सेब, खुशबूदार गुलाब, चेरी और टमाटर।`),
      d => {
        head(d, 2);
        item(d, 46, 100, thingOf(2, 0), at => thing(d, 'apple', { at, size: 24 }));
        glyph(d, rose, { at: [124, 150], size: 40, standing: true });
        lab(d, [124, 176], thingOf(2, 1), { size: 15 });
        item(d, 202, 100, thingOf(2, 2), at => glyph(d, cherries, { at, size: 26 }));
        item(d, 278, 100, thingOf(2, 3), at => glyph(d, tomato, { at, size: 26 }));
      },
      ['red', 'apple', 'rose', 'cherry', 'tomato'],
    ),
    step(
      'pimple',
      b('And… a pimple on my nose! The poem ends this verse with a joke.', 'और… मेरी नाक पर फुंसी! कविता यहाँ हँसाती है।'),
      d => {
        d.circle([150, 120], 70, { role: 'ink', stroke: 3 });
        [125, 175].forEach(x => d.circle([x, 100], 6, { role: 'ink', stroke: 2, fill: 'ink' }));
        d.path([[150, 108], [140, 140], [158, 142]], { role: 'ink', stroke: 3 });
        d.path([[122, 160], [150, 172], [178, 160]], { role: 'ink', stroke: 3 });
        d.after(0.6);
        d.circle([146, 132], 5, { role: 'accent', stroke: 2.5, fill: 'accent' });
        lab(d, [270, 80], hi('हा हा!'), { size: 18 });
        lab(d, [150, 222], thingOf(2, 4), { size: 16 });
      },
      ['nose', 'pimple', 'laugh'],
      {
        question: b('Which funny red thing is in the poem?', 'कविता में कौन-सी मज़ेदार लाल चीज़ है?'),
        options: [hi(thingOf(2, 4)), hi('लाल जूता'), hi('लाल गेंद')],
        answer: 0,
        why: b('A pimple on the nose!', 'नाक पर फुंसी!'),
      },
    ),
  ],
};

const green: Lesson = {
  id: 'c2-hindi-ch9-green',
  section: 'poem',
  title: b('हरा things', 'हरा रंग'),
  steps: [
    step(
      'grass-peas',
      b(`${colour(3).name}: like this green grass and sweet peas.`, `${colour(3).name}: जैसे हरी-हरी घास और मीठे-मीठे मटर।`),
      d => {
        head(d, 3);
        item(d, 100, 110, thingOf(3, 0), at => [-24, -8, 8, 24].forEach((dx, k) => d.path([[at[0] + dx - 6, at[1] + 20], [at[0] + dx, at[1] - 10 + (k % 2) * 8], [at[0] + dx + 6, at[1] + 20]], { role: 'primary', stroke: 2.5 })));
        item(d, 230, 110, thingOf(3, 1), at => glyph(d, peaPod, { at, size: 40 }));
      },
      ['green', 'grass', 'peas'],
    ),
    step(
      'leaves',
      b('Spinach, cabbage, and the green leaves of trees.', 'पालक, बंदगोभी और पेड़ के हरे-हरे पत्ते।'),
      d => {
        head(d, 3);
        item(d, 60, 110, thingOf(3, 2), at => glyph(d, spinach, { at, size: 32 }));
        item(d, 160, 110, thingOf(3, 3), at => glyph(d, cabbage, { at, size: 30 }));
        item(d, 260, 110, thingOf(3, 4), at => thing(d, 'leaf', { at, size: 28 }));
      },
      ['spinach', 'cabbage', 'leaf'],
      {
        question: b('In the poem, which is हरा?', 'कविता में क्या हरा है?'),
        options: [hi(thingOf(2, 0)), hi(thingOf(0, 2)), hi(thingOf(3, 2))],
        answer: 2,
        why: b('Spinach (पालक) is हरा.', 'पालक हरा होता है।'),
      },
    ),
  ],
};

const ownExamples: Lesson = {
  id: 'c2-hindi-ch9-own-examples',
  section: 'words',
  title: b('Your own colour examples', 'अपने उदाहरण'),
  steps: [
    step(
      'not-in-poem',
      b(`Find colours around you that the poem does not name. पीला: ${OWN.पीला.join(', ')}. नीला: ${OWN.नीला.join(', ')}.`, `कविता से अलग उदाहरण खोजो। पीला: ${OWN.पीला.join(', ')}। नीला: ${OWN.नीला.join(', ')}।`),
      d => {
        card(d, [80, 40], 80, 34, 'पीला', { size: 18, mark: true });
        card(d, [240, 40], 80, 34, 'नीला', { size: 18, mark: true });
        d.after(0.4);
        OWN.पीला.forEach((w, k) => card(d, [80, 100 + k * 56], 120, 40, w, { size: 17, at: d.t + k * 0.3 }));
        OWN.नीला.forEach((w, k) => card(d, [240, 100 + k * 56], 120, 40, w, { size: 17, at: d.t + k * 0.3 }));
      },
      ['yellow', 'blue'],
    ),
    step(
      'my-poem',
      b('Write a line like the poem for your favourite colour: “हरा! जैसे तोते के पंख हैं।”', 'अपने पसंदीदा रंग पर कविता जैसी पंक्ति लिखो: “हरा! जैसे तोते के पंख हैं।”'),
      d => {
        person(d, { at: [50, G], pose: 'stand', look: 'boy', height: 84 });
        card(d, [190, 70], 200, 44, hi('हरा! जैसे तोते के पंख हैं।'), { size: 16, mark: true });
        animal(d, 'bird', { at: [210, 160], scale: 1 });
        ground(d);
      },
      ['favourite', 'green'],
      {
        question: b('Which पीला thing is NOT in the poem?', 'कौन-सी पीली चीज़ कविता में नहीं है?'),
        options: [hi(nth(OWN.पीला, 0)), hi(thingOf(1, 2)), hi(thingOf(1, 3))],
        answer: 0,
        why: b('Turmeric (हल्दी) is our own example; banana and lemon are in the poem.', 'हल्दी हमारा अपना उदाहरण है; केला और नींबू कविता में हैं।'),
      },
    ),
  ],
};

/** The pictures for the odd-one-out words (null where a card is enough). */
const ODD_PICS: Record<string, ((d: Draw, at: Pt) => void) | null> = {
  चूहा: (d, at) => glyph(d, mouse, { at, size: 22 }),
  बिल्ली: (d, at) => animal(d, 'cat', { at: [at[0], at[1] + 20], scale: 0.45 }),
  कुत्ता: (d, at) => animal(d, 'dog', { at: [at[0], at[1] + 20], scale: 0.45 }),
  मछली: (d, at) => animal(d, 'fish', { at, scale: 0.6 }),
  दरवाज़ा: (d, at) => glyph(d, door, { at: [at[0], at[1] + 22], size: 22, standing: true }),
  खिड़की: (d, at) => {
    d.rect([at[0] - 16, at[1] - 16], [at[0] + 16, at[1] + 16], { role: 'ink', stroke: 2.5 });
    d.line([at[0], at[1] - 16], [at[0], at[1] + 16], { role: 'ink', stroke: 2 });
  },
  छत: (d, at) => d.path([[at[0] - 26, at[1] + 10], [at[0], at[1] - 14], [at[0] + 26, at[1] + 10]], { role: 'ink', stroke: 3 }),
  पेड़: (d, at) => thing(d, 'tree', { at: [at[0], at[1] + 24], size: 22 }),
  तकिया: (d, at) => glyph(d, pillow, { at, size: 24 }),
  घर: (d, at) => thing(d, 'house', { at: [at[0], at[1] + 22], size: 22 }),
  साइकिल: (d, at) => glyph(d, bicycle, { at, size: 24 }),
  कार: (d, at) => glyph(d, car, { at, size: 24 }),
  रास्ता: (d, at) => {
    d.path([[at[0] - 14, at[1] + 20], [at[0] - 4, at[1] - 20]], { role: 'ink', stroke: 2.5 });
    d.path([[at[0] + 14, at[1] + 20], [at[0] + 4, at[1] - 20]], { role: 'ink', stroke: 2.5 });
  },
  रेल: (d, at) => glyph(d, train, { at, size: 26 }),
  दूध: (d, at) => thing(d, 'glass', { at, size: 18 }),
  पानी: (d, at) => thing(d, 'bottle', { at, size: 18 }),
  लड्डू: (d, at) => glyph(d, laddoo, { at, size: 16 }),
};

/** One odd-one-out row: four pictures with words; the odd one gets a cross after a pause. */
function oddRow(d: Draw, set: (typeof ODD_SETS)[number]) {
  set.words.forEach((w, i) => {
    const x = 44 + i * 77;
    ODD_PICS[w]?.(d, [x, 80]);
    card(d, [x, 150], 70, 36, w, { size: 15, mark: i === set.odd, at: d.t + i * 0.2 });
  });
  d.after(1.4);
  cross(d, [44 + set.odd * 77 + 28, 56], 9);
  lab(d, [160, 214], b(set.why.en, set.why.hi), { size: 13 });
}

const oddCheck = (k: number) => {
  const set = nth(ODD_SETS, k);
  return {
    question: b('Which one does not belong?', 'इनमें से बेमेल कौन है?'),
    options: set.words.map(hi),
    answer: set.odd,
    why: b(set.why.en, set.why.hi),
  };
};

const oddOne: Lesson = {
  id: 'c2-hindi-ch9-odd-one-out',
  section: 'words',
  title: b('Find the odd one out', 'बेमेल शब्द ढूँढ़ो'),
  steps: [
    step('animals', b(`${ODD_SETS[0].words.join(', ')}: ${ODD_SETS[0].why.en}`, `${ODD_SETS[0].words.join(', ')}: ${ODD_SETS[0].why.hi}`), d => oddRow(d, nth(ODD_SETS, 0)), ['mouse', 'cat', 'dog', 'fish']),
    step('house', b(`${ODD_SETS[1].words.join(', ')}: ${ODD_SETS[1].why.en}`, `${ODD_SETS[1].words.join(', ')}: ${ODD_SETS[1].why.hi}`), d => oddRow(d, nth(ODD_SETS, 1)), ['door', 'window', 'roof', 'tree'], oddCheck(1)),
  ],
};

const oddTwo: Lesson = {
  id: 'c2-hindi-ch9-odd-one-out-2',
  section: 'words',
  title: b('More odd ones out', 'और बेमेल शब्द'),
  steps: [
    step('rides', b(`${ODD_SETS[3].words.join(', ')}: ${ODD_SETS[3].why.en}`, `${ODD_SETS[3].words.join(', ')}: ${ODD_SETS[3].why.hi}`), d => oddRow(d, nth(ODD_SETS, 3)), ['cycle', 'car', 'road', 'train']),
    step('drinks', b(`${ODD_SETS[4].words.join(', ')}: ${ODD_SETS[4].why.en}`, `${ODD_SETS[4].words.join(', ')}: ${ODD_SETS[4].why.hi}`), d => oddRow(d, nth(ODD_SETS, 4)), ['milk', 'water', 'sweet'], oddCheck(4)),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 9,
  topicId: 'class2.hindi.9',
  title: chapterTitle(2, 'hindi', 9),
  sections: [
    { id: 'poem', title: b('Poem: A Colourful World', 'कविता: दुनिया रंग-बिरंगी'), ref: '9' },
    { id: 'words', title: b('My examples and the odd one out', 'अपने उदाहरण और बेमेल शब्द'), ref: '9' },
  ],
  lessons: [blue, yellow, red, green, ownExamples, oddOne, oddTwo],
};

