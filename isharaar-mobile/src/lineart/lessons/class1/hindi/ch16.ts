/**
 * Picture lessons for Class 1 Hindi, chapter 16: Plant a Tree on Your Birthday (जन्मदिवस पर पेड़ लगाओ).
 * Book: Sarangi, ahsr116.pdf. The poem by Raja Chaurasiya (its meaning in our own words: plant a tree, green
 * world, trees are like a mother, flowers and fruits), then the word games: words that end alike, a gardener's
 * three sentences (बीज, जल, पौधा) and finding tree names in a grid of blocks (our own grid).
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch16-`. Test: __tests__/lineart/class1/hindi/chapter16.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cake, fruitTree, wateringCan } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { b, card, face, hi, lab, labelAbove, letterGrid, nth, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** What the poem asks for, and what trees give us. */
export const DO_ON_BIRTHDAY = 'पेड़ लगाओ';
export const TREES_GIVE = ['फूल', 'फल'] as const;

/** Word families that end alike (page 92), our examples after the poem's words. */
export const RHYMES = [
  { word: 'फल', ending: 'ल', words: ['जल', 'कल'] },
  { word: 'फूल', ending: 'ूल', words: ['भूल', 'धूल'] },
  { word: 'माता', ending: 'ाता', words: ['नाता', 'छाता'] },
  { word: 'हरियाली', ending: 'ाली', words: ['खुशहाली', 'माली', 'डाली'] },
] as const;

/** The page 93 sentences: the right word and the look-alike that does not fit. */
export const SENTENCES = [
  { en: 'The gardener sows a ___ in the soil.', hi: 'माली ने धरती में ___ बोया।', right: 'बीज', wrong: 'चीज़' },
  { en: 'Lovingly, he pours ___ on it.', hi: 'बड़े प्यार से उसमें ___ डाला।', right: 'जल', wrong: 'फल' },
  { en: 'A tiny ___ comes up.', hi: 'छोटा-सा, नन्हा-सा ___ उग आया।', right: 'पौधा', wrong: 'सौदा' },
] as const;

/** Our own grid of blocks hiding six tree names (the book has one too; this layout is ours). */
export const GRID = [
  ['नी', 'म', 'ला', 'अ', 'ता'],
  ['सू', 'पी', 'बा', 'शो', 'इ'],
  ['बे', 'प', 'रो', 'क', 'म'],
  ['र', 'ल', 'जा', 'आ', 'ली'],
  ['गा', 'ना', 'दी', 'म', 'हे'],
] as const;
/** Each tree name with its cells [column, row] in the grid, in reading order. */
export const TREES: readonly { name: string; cells: readonly Pt[] }[] = [
  { name: 'नीम', cells: [[0, 0], [1, 0]] },
  { name: 'अशोक', cells: [[3, 0], [3, 1], [3, 2]] },
  { name: 'पीपल', cells: [[1, 1], [1, 2], [1, 3]] },
  { name: 'बेर', cells: [[0, 2], [0, 3]] },
  { name: 'इमली', cells: [[4, 1], [4, 2], [4, 3]] },
  { name: 'आम', cells: [[3, 3], [3, 4]] },
];

const G = 196;
const CELL = 38;
const GRID_AT: Pt = [14, 26];

/** Marks cells of the grid with gold borders, from `at` (hidden at `hideAt` if given). */
function markCells(d: Draw, centre: (c: number, r: number) => Pt, cells: readonly Pt[], at: number, hideAt?: number): void {
  cells.forEach(([c, r], i) => {
    const [x, y] = centre(c, r);
    d.rect([x - CELL / 2 + 2, y - CELL / 2 + 2], [x + CELL / 2 - 2, y + CELL / 2 - 2], { role: 'accent', stroke: 4, at: at + i * 0.3, hideAt });
  });
}

/** A word family: the shared ending in a gold card on top, the poem's word and its partners below. */
function family(d: Draw, f: (typeof RHYMES)[number], x: number, at: number): void {
  const end = f.ending.length > 1 ? `◌${f.ending}` : f.ending;
  card(d, [x, 40], 70, 40, hi(end), { size: 24, mark: true, at });
  [f.word, ...f.words].forEach((w, i) => card(d, [x, 92 + i * 38], 100, 32, hi(w), { size: 20, at: at + 0.4 + i * 0.4 }));
}

const plant: Lesson = {
  id: 'c1-hindi-ch16-plant',
  section: 'poem',
  title: b('Poem: a tree for your birthday', 'कविता: जन्मदिन पर पेड़'),
  steps: [
    step(
      'birthday',
      b('A poem: on your birthday, plant a tree (पेड़ लगाओ)!', 'कविता कहती है: अपने जन्मदिन पर एक पेड़ लगाओ।'),
      d => {
        glyph(d, cake, { at: [70, G], size: 34, standing: true });
        lab(d, [70, 120], b('birthday', 'जन्मदिन'), { size: 16 });
        d.after(0.6);
        person(d, { at: [170, G], pose: 'dig', look: 'girl', height: 96 });
        thing(d, 'plant', { at: [236, G], size: 24, start: d.t + 0.6 });
        lab(d, [250, 120], hi('पेड़ लगाओ'), { size: 18, role: 'primary', at: d.t + 0.8 });
        ground(d);
      },
      ['birthday', 'tree'],
      {
        question: b('What does the poem ask us to do on a birthday?', 'कविता जन्मदिन पर क्या करने को कहती है?'),
        options: [hi(DO_ON_BIRTHDAY), b('Eat a cake', 'केक खाओ'), b('Buy toys', 'खिलौने लो')],
        answer: 0,
        why: b('The poem says: plant a tree on your birthday.', 'कविता कहती है: जन्मदिन पर पेड़ लगाओ।'),
      },
    ),
    step(
      'green',
      b('Plant trees and make the whole world green (हरा-भरा).', 'पेड़ लगाकर पूरी दुनिया को हरा-भरा बनाओ।'),
      d => {
        thing(d, 'globe', { at: [160, 100], size: 46 });
        xs(6, 52).forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 22, start: 0.6 + i * 0.3 }));
        lab(d, [160, 36], hi('हरा-भरा'), { size: 20, role: 'primary', at: 2.6 });
        ground(d);
      },
      ['tree', 'earth'],
    ),
  ],
};

const gifts: Lesson = {
  id: 'c1-hindi-ch16-gifts',
  section: 'poem',
  title: b('Poem: what trees give us', 'कविता: पेड़ हमें क्या देते हैं'),
  steps: [
    step(
      'happy',
      b('Green trees bring happiness. They are beautiful to look at.', 'हरियाली से खुशी आती है। पेड़ देखने में बहुत सुंदर लगते हैं।'),
      d => {
        thing(d, 'tree', { at: [90, G], size: 44 });
        thing(d, 'tree', { at: [230, G], size: 36, start: 0.3 });
        thing(d, 'sun', { at: [160, 50], size: 20, start: 0.6 });
        face(d, [160, 140], 24, 1, { at: 1 });
        ground(d);
      },
      ['tree', 'happy'],
    ),
    step(
      'mother',
      b('Trees care for us like a mother cares for her children.', 'पेड़ हमारा ध्यान वैसे ही रखते हैं, जैसे माँ बच्चों का।'),
      d => {
        thing(d, 'tree', { at: [90, G], size: 50 });
        person(d, { at: [100, G], pose: 'sit', look: 'boy', height: 70 });
        d.after(0.8);
        lab(d, [160, 120], '=', { size: 30, role: 'accent' });
        const n = d.items.length;
        person(d, { at: [226, G], pose: 'catch', look: 'woman', height: 100 });
        labelAbove(d, n, b('mother', 'माँ'));
        person(d, { at: [256, G], pose: 'catch', look: 'girl', height: 64, facing: 'left' });
        ground(d);
      },
      ['tree', 'mother'],
      {
        question: b('In the poem, trees are like whom?', 'कविता में पेड़ किसके जैसे हैं?'),
        options: [b('A mother', 'माँ'), b('A teacher', 'शिक्षक'), b('A shop', 'दुकान')],
        answer: 0,
        why: b('Trees look after us, like a mother looks after her children.', 'पेड़ माँ की तरह हमारा ध्यान रखते हैं।'),
      },
    ),
    step(
      'fruits',
      b(`Trees give us flowers (${TREES_GIVE[0]}) and fruits (${TREES_GIVE[1]}).`, `पेड़ हमें ${TREES_GIVE[0]} और ${TREES_GIVE[1]} देते हैं।`),
      d => {
        glyph(d, fruitTree, { at: [160, G], size: 70, standing: true });
        d.after(0.6);
        thing(d, 'flower', { at: [56, 130], size: 22 });
        lab(d, [56, 182], hi(TREES_GIVE[0]), { size: 20 });
        thing(d, 'apple', { at: [266, 132], size: 20, start: d.t + 0.4 });
        lab(d, [266, 182], hi(TREES_GIVE[1]), { size: 20, at: d.t + 0.4 });
        ground(d);
      },
      ['flower', 'fruits'],
      {
        question: b('What do trees give us?', 'पेड़ हमें क्या देते हैं?'),
        options: [b('Flowers and fruits', 'फूल और फल'), b('Toys', 'खिलौने'), b('Money', 'पैसे')],
        answer: 0,
        why: b('The poem says we get flowers and fruits.', 'कविता कहती है: पेड़ों से फूल और फल मिलते हैं।'),
      },
    ),
  ],
};

const rhymes: Lesson = {
  id: 'c1-hindi-ch16-rhymes',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'fal-phool',
      b('फल, जल, कल end with ल. फूल, भूल, धूल end with ूल.', 'फल, जल, कल के अंत में ल है। फूल, भूल, धूल के अंत में ूल है।'),
      d => {
        family(d, nth(RHYMES, 0), 90, 0.2);
        family(d, nth(RHYMES, 1), 230, 1.6);
      },
      ['fruits', 'flower', 'water'],
    ),
    step(
      'mata-hariyali',
      b('माता, नाता, छाता end alike. हरियाली, खुशहाली, माली, डाली end with ाली.', 'माता, नाता, छाता का अंत एक जैसा है। हरियाली, खुशहाली, माली, डाली के अंत में ाली है।'),
      d => {
        family(d, nth(RHYMES, 2), 90, 0.2);
        family(d, nth(RHYMES, 3), 230, 1.6);
      },
      ['mother', 'gardener'],
      {
        question: b('Which word ends like फूल?', 'किस शब्द का अंत फूल जैसा है?'),
        options: [hi('धूल'), hi('फल'), hi('माली')],
        answer: ['धूल', 'फल', 'माली'].findIndex(w => w.endsWith('ूल')),
        why: b('धूल ends with ूल, like फूल.', 'धूल के अंत में भी ूल है।'),
      },
    ),
  ],
};

const sentences: Lesson = {
  id: 'c1-hindi-ch16-sentences',
  section: 'words',
  title: b('The gardener grows a plant', 'माली ने पौधा उगाया'),
  steps: [
    step(
      'seed',
      b(`The gardener (माली) sows a seed (${SENTENCES[0].right}) in the soil.`, 'माली ने धरती में बीज बोया।'),
      d => {
        const n = d.items.length;
        person(d, { at: [100, G], pose: 'bend', look: 'adult', height: 100 });
        labelAbove(d, n, hi('माली'));
        d.after(0.4);
        ([[178, 172], [190, 184], [184, 192]] as Pt[]).forEach((c, i) => d.circle(c, 3, { role: 'accent', fill: 'accent', at: d.t + i * 0.3 }));
        lab(d, [256, 140], hi(SENTENCES[0].right), { size: 22, role: 'primary', at: d.t + 1 });
        ground(d);
      },
      ['gardener', 'seed', 'soil'],
      {
        question: b(SENTENCES[0].en, SENTENCES[0].hi),
        options: [hi(SENTENCES[0].right), hi(SENTENCES[0].wrong)],
        answer: 0,
        why: b('We sow a बीज (seed). चीज़ means a thing.', 'धरती में बीज बोते हैं। चीज़ का मतलब कोई वस्तु है।'),
      },
    ),
    step(
      'water',
      b(`Lovingly, he pours water (${SENTENCES[1].right}) on it.`, 'बड़े प्यार से उसमें जल डाला।'),
      d => {
        person(d, { at: [90, G], pose: 'hold', look: 'adult', height: 100 });
        glyph(d, wateringCan, { at: [150, 130], size: 26 });
        d.after(0.4);
        [0, 1, 2].forEach(k => thing(d, 'drop', { at: [176 + k * 6, 156 + k * 12], size: 5, start: d.t + k * 0.25 }));
        lab(d, [250, 130], hi(SENTENCES[1].right), { size: 22, role: 'primary', at: d.t + 0.9 });
        ground(d);
      },
      ['water'],
      {
        question: b(SENTENCES[1].en, SENTENCES[1].hi),
        options: [hi(SENTENCES[1].wrong), hi(SENTENCES[1].right)],
        answer: 1,
        why: b('We water a seed: जल means water.', 'बीज को जल (पानी) देते हैं।'),
      },
    ),
    step(
      'sprout',
      b(`A tiny plant (${SENTENCES[2].right}) comes up!`, 'छोटा-सा, नन्हा-सा पौधा उग आया।'),
      d => {
        thing(d, 'plant', { at: [160, G], size: 34 });
        lab(d, [160, 90], hi(SENTENCES[2].right), { size: 24, role: 'primary', at: 0.8 });
        ground(d);
      },
      [],
      {
        question: b(SENTENCES[2].en, SENTENCES[2].hi),
        options: [hi(SENTENCES[2].right), hi(SENTENCES[2].wrong)],
        answer: 0,
        why: b('A पौधा (plant) comes up. सौदा means shopping.', 'पौधा उगता है। सौदा का मतलब खरीदारी है।'),
      },
    ),
  ],
};

const treeNames: Lesson = {
  id: 'c1-hindi-ch16-tree-names',
  section: 'words',
  title: b('Find the tree names', 'पेड़ों के नाम खोजो'),
  steps: [
    step(
      'find',
      b(`Read across and down. Find ${TREES.slice(0, 3).map(t => t.name).join(', ')}.`, `बाएँ से दाएँ और ऊपर से नीचे पढ़ो। ${TREES.slice(0, 3).map(t => t.name).join(', ')} खोजो।`),
      d => {
        const centre = letterGrid(d, GRID_AT, CELL, GRID, { size: 18 });
        TREES.slice(0, 3).forEach((t, i) => {
          const at = 0.5 + i * 1.6;
          markCells(d, centre, t.cells, at, i < 2 ? at + 1.5 : undefined);
          lab(d, [262, 60 + i * 50], hi(t.name), { size: 22, role: 'primary', at: at + 0.8 });
        });
      },
      ['tree'],
    ),
    step(
      'more',
      b(`More trees in the grid: ${TREES.slice(3).map(t => t.name).join(', ')}.`, `खाने में और पेड़: ${TREES.slice(3).map(t => t.name).join(', ')}।`),
      d => {
        const centre = letterGrid(d, GRID_AT, CELL, GRID, { size: 18 });
        TREES.slice(3).forEach((t, i) => {
          const at = 0.5 + i * 1.6;
          markCells(d, centre, t.cells, at, i < 2 ? at + 1.5 : undefined);
          lab(d, [262, 60 + i * 50], hi(t.name), { size: 22, role: 'primary', at: at + 0.8 });
        });
      },
      ['tree', 'mango'],
      {
        question: b('Which of these is a tree?', 'इनमें पेड़ कौन-सा है?'),
        options: [hi('नीम'), hi('नाम'), hi('नमक')],
        answer: 0,
        why: b('नीम is a tree. नाम means a name.', 'नीम एक पेड़ है। नाम का मतलब नाम है।'),
      },
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 16,
  topicId: 'class1.hindi.16',
  title: chapterTitle(1, 'hindi', 16),
  sections: [
    { id: 'poem', title: b('Poem: plant a tree', 'कविता: पेड़ लगाओ'), ref: '16' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '16' },
  ],
  lessons: [plant, gifts, rhymes, sentences, treeNames],
};
