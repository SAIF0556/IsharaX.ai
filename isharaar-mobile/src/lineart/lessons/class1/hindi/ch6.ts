/**
 * Picture lessons for Class 1 Hindi, chapter 6: Three Friends (तीन साथी). Book: Sarangi, ahsr106.pdf.
 * The story of an elephant, a goat and a baby bird (from Eklavya, retold in our own words), the hidden elephants
 * picture, the three friends’ names, adding the signs ी and ि, the letters ब च थ, the fish poster (in and out,
 * big and small) and the dot-to-dot fish and ball. Hindi letters and words stay in Hindi in both fields; the
 * English explains. Lesson ids start with `c1-hindi-ch6-`. Test: __tests__/lineart/class1/hindi/chapter6.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, thing, type AnimalOptions, type ThingOptions } from '@/lineart/gen/figures';
import { akshars, arrow, b, blocks, card, hi, lab, letterTile, MATRA, matraSign, nth, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { goat } from '@/lineart/gen/science/ch2-living';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three friends, in the order the book names them. */
export const FRIENDS = [
  { name: 'हाथी', en: 'elephant' },
  { name: 'बकरी', en: 'goat' },
  { name: 'चिड़िया', en: 'bird' },
] as const;
/** The tree by the pond. */
export const TREE = 'बेर';
/** What happened, in the story order (pages 34 to 36). */
export const EVENTS = [
  { en: 'They go to the forest', hi: 'दोनों जंगल में गए' },
  { en: 'Elephant shakes the ber tree', hi: 'हाथी ने पेड़ हिलाया' },
  { en: 'A baby bird falls in', hi: 'चिड़िया का बच्चा गिरा' },
  { en: 'The goat starts to sink', hi: 'बकरी डूबने लगी' },
  { en: 'The elephant pulls both out', hi: 'हाथी ने दोनों को निकाला' },
  { en: 'The bird finds fruit for all', hi: 'चिड़िया फल ढूँढती है' },
] as const;
/** Words of the book’s exercise that get the sign ी at the end, and those that get ि on the first letter. */
export const II_WORDS = ['बकरी', 'हाथी', 'चींटी'] as const;
export const I_WORDS = ['तितली', 'गिलहरी', 'मिठाई'] as const;
/** The word without its last ी: बकरी → बकर. */
export const withoutII = (w: string): string => (w.endsWith(MATRA['ई']) ? w.slice(0, -1) : w);
/** The word without the ि of its first letter: तितली → ततली. */
export const withoutI = (w: string): string => w.replace(MATRA['इ'], '');
/** The letters of the teacher note, with chapter words that have them. */
export const LETTER_WORDS = {
  ब: ['बकरी', 'बेर', 'बच्चा'],
  च: ['चिड़िया', 'बच्चा'],
  थ: ['हाथी', 'साथी'],
} as const;
/** The index of each part of a word that has this letter or sign. */
export const partsWith = (word: string, mark: string): number[] => akshars(word).flatMap((p, i) => (p.includes(mark) ? [i] : []));

const G = 196;
type O = { dur?: number };

const elephant = (d: Draw, at: Pt, o: Omit<AnimalOptions, 'at'> = {}) => animal(d, 'elephant', { scale: 1.3, ...o, at });
const goatAt = (d: Draw, at: Pt, o: Omit<ThingOptions, 'at'> = {}) => glyph(d, goat, { size: 16, standing: true, ...o, at });

/** A pond on the left and the land on the right. */
function pond(d: Draw, o: O = {}) {
  d.path(arc([76, 204], 62, 0, 360, 28, 15), { role: 'primary', stroke: 2.5, ...o });
  ([[50, 204], [100, 200]] as Pt[]).forEach(([x, y]) => d.path([[x - 14, y], [x - 7, y - 3], [x, y], [x + 7, y - 3], [x + 14, y]], { role: 'primary', stroke: 2, ...o }));
  d.line([146, G], [304, G], { role: 'grid', stroke: 2, ...o });
}

/** A tree standing at `at` with round fruit (ber) on it. */
function fruitTree(d: Draw, at: Pt, o: O & { size?: number } = {}) {
  const s = o.size ?? 46;
  thing(d, 'tree', { at, size: s, dur: o.dur });
  ([[-0.5, -1.55], [0.1, -1.8], [0.45, -1.4], [-0.15, -1.25], [0.55, -1.75]] as Pt[]).forEach(([x, y]) =>
    d.circle([at[0] + x * s, at[1] + y * s], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, dur: o.dur }),
  );
}

const friends: Lesson = {
  id: 'c1-hindi-ch6-friends',
  section: 'story',
  title: b('An elephant and a goat', 'हाथी और बकरी'),
  steps: [
    step(
      'together',
      b('An elephant (हाथी) and a goat (बकरी) go to the forest. He bends a branch; she eats the leaves.', 'हाथी और बकरी साथ-साथ जंगल जाते। हाथी डाली झुकाता और बकरी पत्ते खाती।'),
      d => {
        thing(d, 'tree', { at: [262, G], size: 50 });
        d.after(0.4);
        elephant(d, [120, G], { scale: 1.5 });
        d.after(0.4);
        d.path([[240, 116], [206, 128], [186, 146]], { role: 'ink', stroke: 3 });
        ([[206, 136], [190, 154], [180, 140]] as Pt[]).forEach(c => thing(d, 'leaf', { at: c, size: 8 }));
        d.after(0.4);
        goatAt(d, [212, G], { facing: 'left' });
        ground(d);
      },
      ['elephant', 'goat', 'forest', 'leaf'],
    ),
    step(
      'pond',
      b(`They find a pond with a ${TREE} tree. The elephant shakes the tree and the goat eats the ${TREE}.`, `उन्हें एक तालाब मिला, किनारे पर ${TREE} का पेड़। हाथी पेड़ को झकझोरता, बकरी ${TREE} खाती।`),
      d => {
        pond(d);
        fruitTree(d, [196, G], { size: 44 });
        d.after(0.4);
        elephant(d, [266, G], { facing: 'left' });
        d.after(0.4);
        ([[150, 112], [242, 112]] as Pt[]).forEach((c, i) => d.path(arc(c, 10, i ? -60 : 120, i ? 60 : 240, 8), { role: 'accent', stroke: 2 }));
        ([[176, 124], [200, 112], [214, 132]] as Pt[]).forEach(([x, y], i) => d.dot([[x, y], [x - 6, G - 4]], { role: 'accent', at: d.t + i * 0.2, dur: 0.8 }));
        d.after(1);
        goatAt(d, [156, G]);
      },
      ['pond', 'tree', 'eat'],
      {
        question: b('Which tree was by the pond?', 'तालाब के पास किसका पेड़ था?'),
        options: [hi(TREE), hi('आम'), hi('इमली')],
        answer: 0,
        why: b(`A ${TREE} tree. The elephant shook it so the goat could eat ${TREE}.`, `${TREE} का पेड़। हाथी ने पेड़ हिलाया ताकि बकरी ${TREE} खा सके।`),
      },
    ),
  ],
};

const rescue: Lesson = {
  id: 'c1-hindi-ch6-rescue',
  section: 'story',
  title: b('The baby bird falls', 'चिड़िया का बच्चा'),
  steps: [
    step(
      'falls',
      b('Suddenly a baby bird falls from the tree into the water!', 'अचानक नन्ही चिड़िया डाल से फिसली और तालाब में जा गिरी!'),
      d => {
        pond(d, { dur: 0.01 });
        fruitTree(d, [196, G], { size: 44, dur: 0.01 });
        d.after(0.4);
        animal(d, 'bird', { at: [176, 118], scale: 0.5, move: { at: d.t + 0.6, dur: 1.2, translate: [-96, 84] } });
        d.after(1.8);
        [-1, 1].forEach(s => d.path(arc([80 + s * 16, 194], 8, s > 0 ? -60 : 120, s > 0 ? 60 : 240, 6), { role: 'primary', stroke: 2 }));
      },
      ['birds', 'baby', 'water'],
    ),
    step(
      'sinks',
      b('The goat goes in to save it, but she starts to sink.', 'उसे बचाने बकरी पानी में उतरी, पर खुद डूबने लगी।'),
      d => {
        pond(d, { dur: 0.01 });
        animal(d, 'bird', { at: [40, 204], scale: 0.5, dur: 0.01 });
        d.after(0.3);
        goatAt(d, [86, 200], { facing: 'left', rotate: -14, move: { at: d.t + 0.8, dur: 1.2, translate: [0, 8] } });
        d.after(1.6);
        arrow(d, [124, 140], [124, 176], { role: 'accent', stroke: 2.5 });
      },
      ['goat', 'drown'],
    ),
    step(
      'saved',
      b('The elephant lifts them both out with his trunk. Safe!', 'हाथी ने दोनों को बाहर निकाला।'),
      d => {
        pond(d, { dur: 0.01 });
        d.after(0.3);
        elephant(d, [196, G], { facing: 'left' });
        d.after(0.4);
        d.path(arc([178, 192], 96, 180, 360, 16, 96), { role: 'accent', stroke: 2.5, dash: true });
        goatAt(d, [278, G], { facing: 'left' });
        animal(d, 'bird', { at: [278, 168], scale: 0.5 });
      },
      ['elephant', 'help'],
      {
        question: b('Who pulled them both out?', 'दोनों को बाहर किसने निकाला?'),
        options: [hi('हाथी'), hi('बकरी'), hi('चिड़िया')],
        answer: 0,
        why: b('The elephant, with his long trunk.', 'हाथी ने अपनी सूँड़ से निकाला।'),
      },
    ),
  ],
};

const threeFriends: Lesson = {
  id: 'c1-hindi-ch6-three-friends',
  section: 'story',
  title: b('Three friends', 'तीन साथी'),
  steps: [
    step(
      'grows',
      b('The baby bird grows up. Now she flies about and finds where fruit is growing.', 'नन्ही चिड़िया बड़ी हुई। अब वह उड़कर ढूँढ़ती कि किन पेड़ों पर फल आए हैं।'),
      d => {
        fruitTree(d, [80, G], { size: 40 });
        fruitTree(d, [250, G], { size: 40 });
        d.after(0.4);
        const fly: Pt[] = [[110, 120], [160, 70], [210, 90]];
        d.path(fly, { role: 'grid', stroke: 2, dash: true });
        animal(d, 'bird', { at: [110, 120], scale: 0.8, move: { at: d.t + 0.4, dur: 1.4, translate: [100, -30] } });
        ground(d);
      },
      ['birds', 'grow', 'fly', 'fruits'],
      {
        question: b('What does the bird find out?', 'चिड़िया क्या पता लगाती है?'),
        options: [b('Where fruit grows', 'कहाँ फल लगे हैं'), b('Where to sleep', 'कहाँ सोना है')],
        answer: 0,
        why: b('She finds the fruit trees, and all three go to eat.', 'वह फल ढूँढती है और तीनों खाने जाते हैं।'),
      },
    ),
    step(
      'fruit',
      b('All three go there and eat lots of fruit. Now the three friends live together.', 'तीनों मिलकर वहाँ पहुँचते और पेट भर फल खाते। अब तीनों साथी हमेशा साथ रहते हैं।'),
      d => {
        fruitTree(d, [250, G], { size: 52 });
        d.after(0.4);
        elephant(d, [86, G]);
        goatAt(d, [176, G]);
        animal(d, 'bird', { at: [250, 84], scale: 0.6 });
        d.after(0.6);
        FRIENDS.forEach((f, i) => lab(d, [nth([86, 176, 250], i), nth([224, 224, 56], i)], hi(f.name), { size: 15, at: d.t + i * 0.3 }));
        ground(d);
      },
      ['together', 'friend', 'fruits'],
    ),
  ],
};

/** The elephants hidden in the room, and where their number goes when we count them. */
const HIDDEN: Pt[] = [[112, 44], [214, 42], [106, 132], [288, 116], [190, 158]];
export const HIDDEN_COUNT = HIDDEN.length;

function room(d: Draw, o: O = {}) {
  elephant(d, [72, 108], { scale: 1, ...o });
  d.rect([24, 32], [124, 110], { role: 'ink', stroke: 3, ...o });
  d.rect([156, 34], [226, 92], { role: 'accent', stroke: 2.5, ...o });
  elephant(d, [190, 86], { scale: 0.7, ...o });
  thing(d, 'bed', { at: [100, G], size: 62, dur: o.dur });
  d.rect([46, 128], [116, 158], { role: 'grid', stroke: 2, fill: 'tint', ...o });
  elephant(d, [80, 156], { scale: 0.5, ...o });
  thing(d, 'table', { at: [266, G], size: 34, dur: o.dur });
  elephant(d, [264, 158], { scale: 0.6, ...o });
  elephant(d, [204, G], { scale: 0.55, facing: 'left', ...o });
}

const hidden: Lesson = {
  id: 'c1-hindi-ch6-hidden-elephants',
  section: 'picture',
  title: b('How many elephants?', 'चित्र में कितने हाथी?'),
  steps: [
    step(
      'room',
      b('Elephants are hiding in this room. Look at the window, the wall, the bed, the table and the floor.', 'इस कमरे में हाथी छुपे हैं। खिड़की, दीवार, पलंग, मेज़ और ज़मीन को देखो।'),
      d => room(d),
      ['elephant', 'window', 'picture'],
    ),
    step(
      'count',
      b(`Let us count them together: 1, 2, 3, 4, ${HIDDEN_COUNT}.`, `आओ मिलकर गिनें: 1, 2, 3, 4, ${HIDDEN_COUNT}।`),
      d => {
        room(d, { dur: 0.01 });
        d.after(0.4);
        HIDDEN.forEach((c, i) => {
          d.circle(c, 9, { role: 'accent', stroke: 2.5, fill: 'tint' });
          lab(d, [c[0], c[1] + 5], String(i + 1), { size: 13 });
          d.after(0.5);
        });
      },
      ['elephant', 'how many'],
      {
        question: b('How many elephants are in the room?', 'कमरे में कितने हाथी हैं?'),
        options: [hi(String(HIDDEN_COUNT)), hi(String(HIDDEN_COUNT - 1)), hi(String(HIDDEN_COUNT + 1))],
        answer: 0,
        why: b('At the window, on the wall, on the pillow, on the table and on the floor.', 'खिड़की पर, दीवार पर, तकिये पर, मेज़ पर और ज़मीन पर।'),
      },
    ),
  ],
};

const FRIEND_ART: ((d: Draw, at: Pt) => void)[] = [
  (d, at) => elephant(d, at, { scale: 1 }),
  (d, at) => goatAt(d, at),
  (d, at) => animal(d, 'bird', { at, scale: 0.8 }),
];

const names: Lesson = {
  id: 'c1-hindi-ch6-names',
  section: 'words',
  title: b('The three friends’ names', 'तीन साथियों के नाम'),
  steps: [
    step(
      'friends',
      b(`The three friends are ${FRIENDS.map(f => f.name).join(', ')}.`, `तीन साथी हैं: ${FRIENDS.map(f => f.name).join(', ')}।`),
      d => {
        const x = xs(3, 104);
        FRIENDS.forEach((f, i) => {
          nth(FRIEND_ART, i)(d, [nth(x, i), 140]);
          blocks(d, [nth(x, i), 186], f.name, { w: 30, h: 34, size: 18, at: d.t + 0.4 });
          d.after(0.8);
        });
      },
      ['elephant', 'goat', 'birds'],
    ),
    step(
      'parts',
      b('Count the blocks: हाथी has 2 parts. बकरी and चिड़िया have 3 each.', 'टुकड़े गिनो: हाथी में 2 हैं। बकरी और चिड़िया में 3-3 हैं।'),
      d => {
        FRIENDS.forEach((f, i) => {
          const y = 50 + i * 66;
          blocks(d, [150, y], f.name, { w: 50, h: 46, size: 24, every: 0.3 });
          lab(d, [282, y + 8], String(akshars(f.name).length), { size: 26, role: 'accent', at: d.t + 1 });
          d.after(1.2);
        });
      },
      [],
      {
        question: b('Which name has only 2 parts?', 'किस नाम में केवल 2 टुकड़े हैं?'),
        options: [hi('हाथी'), hi('बकरी'), hi('चिड़िया')],
        answer: 0,
        why: b('हाथी = हा + थी.', 'हाथी = हा + थी।'),
      },
    ),
  ],
};

const signs: Lesson = {
  id: 'c1-hindi-ch6-signs',
  section: 'words',
  title: b('Add the sign', 'मात्रा लगाओ'),
  steps: [
    step(
      'ii',
      b(`Add ${MATRA['ई']} at the end: ${II_WORDS.map(w => `${withoutII(w)} + ${MATRA['ई']} = ${w}`).join(', ')}.`, `अंत में ${MATRA['ई']} लगाओ: ${II_WORDS.map(w => `${withoutII(w)} + ${MATRA['ई']} = ${w}`).join(', ')}।`),
      d => {
        II_WORDS.forEach((w, i) => {
          const y = 46 + i * 66;
          card(d, [70, y], 84, 40, withoutII(w), { size: 20 });
          lab(d, [124, y + 7], '+', { size: 20 });
          card(d, [156, y], 40, 40, matraSign('ई'), { size: 20, mark: true, at: d.t + 0.4 });
          lab(d, [190, y + 7], '=', { size: 20, at: d.t + 0.8 });
          card(d, [254, y], 96, 40, w, { size: 22, mark: true, at: d.t + 1 });
          d.after(1.4);
        });
      },
      ['goat', 'elephant', 'ant'],
    ),
    step(
      'i',
      b(`The sign ${MATRA['इ']} goes on the first letter, written before it: ${I_WORDS.map(w => `${withoutI(w)} → ${w}`).join(', ')}.`, `${MATRA['इ']} की मात्रा पहले अक्षर पर, उससे पहले लिखी जाती है: ${I_WORDS.map(w => `${withoutI(w)} → ${w}`).join(', ')}।`),
      d => {
        I_WORDS.forEach((w, i) => {
          const y = 46 + i * 66;
          blocks(d, [78, y], withoutI(w), { w: 30, h: 38, size: 18 });
          arrow(d, [146, y], [178, y], { role: 'accent', stroke: 2.5, at: d.t + 0.4 });
          blocks(d, [246, y], w, { w: 30, h: 38, size: 18, mark: [0], at: d.t + 0.8 });
          d.after(1.2);
        });
      },
      ['butterfly', 'squirrel', 'sweet'],
      {
        question: b(`Where is the sign ${MATRA['इ']} written?`, `${MATRA['इ']} की मात्रा कहाँ लिखी जाती है?`),
        options: [b('Before its letter', 'अक्षर से पहले'), b('After its letter', 'अक्षर के बाद')],
        answer: 0,
        why: b(`ति = त + ${MATRA['इ']}, and the sign stands before त.`, `ति = त + ${MATRA['इ']}, मात्रा त से पहले लगती है।`),
      },
    ),
  ],
};

const letters: Lesson = {
  id: 'c1-hindi-ch6-letters',
  section: 'words',
  title: b('The letters ब च थ', 'ब च थ'),
  steps: [
    step(
      'ba',
      b(`Find ब in ${LETTER_WORDS.ब.join(', ')}.`, `${LETTER_WORDS.ब.join(', ')} में ब ढूँढो।`),
      d => {
        letterTile(d, [60, 120], 'ब', { side: 70 });
        LETTER_WORDS.ब.forEach((w, i) => blocks(d, [220, 56 + i * 64], w, { w: 44, h: 42, size: 22, mark: partsWith(w, 'ब'), at: d.t + 0.4 + i * 0.4 }));
      },
      ['goat', 'baby'],
    ),
    step(
      'cha-tha',
      b(`Find च in ${LETTER_WORDS.च.join(', ')}. Find थ in ${LETTER_WORDS.थ.join(', ')}.`, `${LETTER_WORDS.च.join(', ')} में च ढूँढो। ${LETTER_WORDS.थ.join(', ')} में थ ढूँढो।`),
      d => {
        letterTile(d, [40, 70], 'च', { side: 50 });
        LETTER_WORDS.च.forEach((w, i) => blocks(d, [150 + i * 110, 70], w, { w: 32, h: 34, size: 18, mark: partsWith(w, 'च'), at: d.t + 0.4 + i * 0.3 }));
        d.after(1.2);
        letterTile(d, [40, 176], 'थ', { side: 50 });
        LETTER_WORDS.थ.forEach((w, i) => blocks(d, [150 + i * 110, 176], w, { w: 36, h: 34, size: 18, mark: partsWith(w, 'थ'), at: d.t + 0.4 + i * 0.3 }));
      },
      ['birds', 'elephant', 'friend'],
      {
        question: b('Which word has थ?', 'किस शब्द में थ है?'),
        options: [hi('हाथी'), hi('बेर'), hi('चिड़िया')],
        answer: 0,
        why: b('हाथी = हा + थी, and थी is थ with ी.', 'हाथी = हा + थी, थी में थ है।'),
      },
    ),
  ],
};

/** Wavy water from x 16 to 304 at height `y`. */
const waves = (y: number): Pt[] => Array.from({ length: 13 }, (_, i) => [16 + i * 24, y + (i % 2 ? -4 : 4)] as Pt);

const poster: Lesson = {
  id: 'c1-hindi-ch6-fish-poster',
  section: 'picture',
  title: b('The fish poster', 'चित्र: मछली'),
  steps: [
    step(
      'in-out',
      b('One fish jumps out of the water: बाहर (outside). One swims in it: अंदर (inside).', 'एक मछली पानी से बाहर कूदती है। एक पानी के अंदर तैरती है।'),
      d => {
        d.path(waves(116), { role: 'primary', stroke: 2.5 });
        d.after(0.4);
        d.path(arc([96, 116], 52, 180, 360, 12, 60), { role: 'grid', stroke: 2, dash: true });
        animal(d, 'fish', { at: [96, 66], scale: 0.9, rotate: -10 });
        lab(d, [190, 56], hi('बाहर'), { size: 20, role: 'accent' });
        d.after(0.8);
        animal(d, 'fish', { at: [210, 184], scale: 0.9, facing: 'left' });
        lab(d, [96, 186], hi('अंदर'), { size: 20, role: 'accent' });
      },
      ['fish', 'jump', 'swim', 'water'],
      {
        question: b('Where is the jumping fish?', 'कूदती मछली कहाँ है?'),
        options: [hi('बाहर'), hi('अंदर')],
        answer: 0,
        why: b('It is above the water, outside: बाहर.', 'वह पानी के ऊपर, बाहर है।'),
      },
    ),
    step(
      'big-small',
      b('A big fish (बड़ा) and a small fish (छोटा). A lotus (कमल) floats on top.', 'एक बड़ी मछली और एक छोटी मछली। ऊपर कमल तैर रहा है।'),
      d => {
        d.path(waves(76), { role: 'primary', stroke: 2.5 });
        thing(d, 'flower', { at: [262, 62], size: 14 });
        lab(d, [222, 60], hi('कमल'), { size: 15 });
        d.after(0.4);
        animal(d, 'fish', { at: [100, 176], scale: 1.8 });
        lab(d, [100, 220], hi('बड़ा'), { size: 18, role: 'accent' });
        d.after(0.6);
        animal(d, 'fish', { at: [240, 164], scale: 0.6, facing: 'left' });
        lab(d, [240, 200], hi('छोटा'), { size: 18, role: 'accent' });
      },
      ['big', 'small', 'fish', 'lotus'],
      {
        question: b('What is the opposite of बड़ा?', 'बड़ा का उल्टा क्या है?'),
        options: [hi('छोटा'), hi('बाहर'), hi('कमल')],
        answer: 0,
        why: b('बड़ा means big, छोटा means small.', 'बड़ा और छोटा उल्टे हैं।'),
      },
    ),
  ],
};

/** The numbered dots of the fish outline, in order. */
export const FISH_DOTS: Pt[] = [[60, 120], [104, 88], [156, 78], [204, 92], [236, 112], [278, 80], [278, 160], [236, 128], [204, 148], [156, 162], [104, 152]];
/** The numbered dots round the ball. */
export const BALL_DOTS: Pt[] = Array.from({ length: 12 }, (_, i) => [160 + 64 * Math.sin((i * Math.PI) / 6), 116 - 64 * Math.cos((i * Math.PI) / 6)] as Pt);

/** Numbered dots, each label pushed away from `centre`. */
function numberedDots(d: Draw, dots: Pt[], centre: Pt, o: O = {}) {
  dots.forEach(([x, y], i) => {
    const len = Math.hypot(x - centre[0], y - centre[1]) || 1;
    d.circle([x, y], 3.5, { role: 'ink', fill: 'ink', fillOpacity: 1, ...o });
    lab(d, [x + ((x - centre[0]) / len) * 15, y + ((y - centre[1]) / len) * 15 + 5], String(i + 1), { size: 12, role: 'primary', ...o });
  });
}

const dots: Lesson = {
  id: 'c1-hindi-ch6-dots',
  section: 'make',
  title: b('Join the dots', 'बिंदु मिलाओ'),
  steps: [
    step(
      'fish',
      b('Join the dots from 1 to 11. What do you get? A fish: मछली.', 'बिंदुओं को 1 से 11 तक मिलाओ। क्या बना? मछली।'),
      d => {
        numberedDots(d, FISH_DOTS, [170, 120]);
        d.after(0.4);
        d.poly(FISH_DOTS, { role: 'accent', stroke: 3, dur: 2.4 });
        d.after(0.2);
        d.circle([96, 112], 4, { role: 'ink', stroke: 2.5 });
        lab(d, [160, 214], hi('मछली'), { size: 22 });
      },
      ['fish', 'dot', 'line'],
      {
        question: b('What do the dots make?', 'बिंदु मिलाने से क्या बना?'),
        options: [hi('मछली'), hi('गेंद'), hi('हाथी')],
        answer: 0,
        why: b('A body, a tail and an eye: a fish.', 'शरीर, पूँछ और आँख: मछली।'),
      },
    ),
    step(
      'ball',
      b('Join the dots from 1 to 12, round and round. Add the stripes. It is a ball: गेंद.', 'बिंदुओं को 1 से 12 तक गोल-गोल मिलाओ। धारियाँ बनाओ। यह गेंद है।'),
      d => {
        numberedDots(d, BALL_DOTS, [160, 116]);
        d.after(0.4);
        d.poly(BALL_DOTS, { role: 'accent', stroke: 3, dur: 2 });
        d.after(0.2);
        [270, 90].forEach(a0 => d.path(arc([160, 116], 30, a0, a0 + 180, 12, 64), { role: 'primary', stroke: 2.5 }));
        d.line([160, 52], [160, 180], { role: 'primary', stroke: 2.5 });
        lab(d, [270, 214], hi('गेंद'), { size: 22 });
      },
      ['ball', 'circle'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 6,
  topicId: 'class1.hindi.6',
  title: chapterTitle(1, 'hindi', 6),
  sections: [
    { id: 'story', title: b('Story: Three Friends', 'कहानी: तीन साथी'), ref: '6' },
    { id: 'picture', title: b('Pictures to talk about', 'चित्र और बातचीत'), ref: '6' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '6' },
    { id: 'make', title: b('Let us make', 'आओ कुछ बनाएँ'), ref: '6' },
  ],
  lessons: [friends, rescue, threeFriends, hidden, poster, names, signs, letters, dots],
};
