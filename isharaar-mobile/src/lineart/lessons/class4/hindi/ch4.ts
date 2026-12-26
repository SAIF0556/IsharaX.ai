/**
 * Picture lessons for Class 4 Hindi, chapter 4: Our Food (हमारा आहार). Book: Veena, dhve104.pdf.
 * The poem’s advice in our own words (rice, dal and vegetables; not only potatoes; milk, curd and fruit; cool fruit in
 * summer; water; salad; roasted gram and sattu; do not overeat; fresh food), then: the four food groups table,
 * opposites, words with इत, words with the same meaning, change one letter to make a vegetable, healthy and harmful
 * food, the parts of a plant, and three riddles.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch4-`. Test: __tests__/lineart/class4/hindi/chapter4.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  coldDrink,
  corn,
  filledBowl,
  gourd,
  guava,
  karela,
  mangoFruit,
  melon,
  okra,
  onion,
  papaya,
  plantParts,
  potato,
  radish,
  spinach,
  tomato,
  watermelon,
} from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { akshars, arrow, b, blocks, card, cellsOf, cross, face, hi, lab, letterGrid, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import type { Glyph } from '@/lineart/gen/figures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The four food groups of the page 42 table, with the book's example first. */
export const FOOD_GROUPS = [
  { en: 'fruits', hi: 'फल', items: ['आम', 'अमरूद', 'पपीता', 'केला'] },
  { en: 'vegetables', hi: 'साग-भाजी', items: ['परवल', 'भिंडी', 'नेनुआ', 'पालक'] },
  { en: 'made from milk', hi: 'दूध से बने', items: ['दही', 'छाछ', 'पनीर', 'मक्खन'] },
  { en: 'salad', hi: 'सलाद', items: ['गाजर', 'मूली', 'टमाटर', 'खीरा'] },
] as const;

/** Which group does a food belong to? */
export function groupOf(food: string): (typeof FOOD_GROUPS)[number]['hi'] {
  const g = FOOD_GROUPS.find(x => (x.items as readonly string[]).includes(food));
  if (!g) {
    throw new Error(`No group for ${food}`);
  }
  return g.hi;
}

/** Fruits that cool us in summer (the poem). */
export const SUMMER_FOODS = ['खरबूज', 'तरबूज', 'ककड़ी', 'खीरा'] as const;

/** Opposites from page 45, as used in our own sentences. */
export const OPPOSITES = [
  { word: 'अधिक', opposite: 'कम' },
  { word: 'भूलना', opposite: 'याद रखना' },
  { word: 'गरमी', opposite: 'सर्दी' },
  { word: 'सोना', opposite: 'जागना' },
] as const;

/** Add इत to a word, as in नियम + इत = नियमित. A final ा is dropped (शिक्षा, चर्चा). */
export const IT = 'इत';
export function withIt(word: string): string {
  const base = word.endsWith('ा') ? word.slice(0, -1) : word;
  return `${base}ित`;
}
export const IT_WORDS = ['नियम', 'प्रमाण', 'शिक्षा', 'मोह', 'चर्चा', 'सुगंध'] as const;

/** Words with the same meaning (page 46). */
export const SAME_MEANING = [
  { word: 'आहार', same: 'भोजन' },
  { word: 'हरदम', same: 'हमेशा' },
  { word: 'बाग', same: 'बगीचा' },
  { word: 'सब्ज़ी', same: 'तरकारी' },
  { word: 'पीड़ा', same: 'दर्द' },
] as const;

/** Our own 5 × 5 word grid: each row is a word with the same meaning as one above. */
export const MEANING_GRID = [
  ['भो', 'ज', 'न', 'क', 'ल'],
  ['ह', 'मे', 'शा', 'प', 'र'],
  ['ब', 'गी', 'चा', 'म', 'स'],
  ['त', 'र', 'का', 'री', 'घ'],
  ['द', 'र्द', 'ध', 'व', 'ट'],
] as const;
/** Where each same-meaning word sits in the grid ([column, row] of its first cell, read across). */
export const MEANING_GRID_WORDS = SAME_MEANING.map((s, row) => ({ word: s.same, at: [0, row] as Pt, down: false }));

/** Change one letter, keep the matra: a word becomes a fruit or vegetable (page 47; the answers are ours). */
export const LETTER_SWAPS = [
  { from: 'भालू', to: 'आलू' },
  { from: 'मीरा', to: 'खीरा' },
  { from: 'चौकी', to: 'लौकी' },
  { from: 'मकड़ी', to: 'ककड़ी' },
  { from: 'मेला', to: 'केला' },
  { from: 'जाम', to: 'आम' },
  { from: 'जेब', to: 'सेब' },
  { from: 'चालक', to: 'पालक' },
  { from: 'नीची', to: 'लीची' },
  { from: 'अंतरा', to: 'संतरा' },
  { from: 'लंगूर', to: 'अंगूर' },
  { from: 'गोली', to: 'गोभी' },
] as const;

/** The swap answer for a word. */
export function swapOf(from: string): string {
  const s = LETTER_SWAPS.find(x => x.from === from);
  if (!s) {
    throw new Error(`No swap for ${from}`);
  }
  return s.to;
}
const SHOWN_SWAPS = ['चौकी', 'मेला', 'जेब', 'चालक', 'नीची'] as const;

/** How many letter blocks (akshars) differ between two words of the same length. */
export function blocksChanged(a: string, c: string): number {
  const x = akshars(a);
  const y = akshars(c);
  if (x.length !== y.length) {
    return Math.max(x.length, y.length);
  }
  return x.filter((s, i) => s !== y[i]).length;
}

/** Healthy and harmful food and drink (page 49; the book's examples first). */
export const HEALTHY = ['ताज़ा फल', 'छाछ', 'दाल-चावल', 'हरी सब्ज़ी', 'दूध'] as const;
export const HARMFUL = ['कोल्ड ड्रिंक', 'चिप्स', 'बासी खाना', 'बहुत तला खाना', 'बहुत मीठा'] as const;

/** The parts of a plant (page 48). */
export const PLANT_PARTS = [
  { en: 'flower', hi: 'फूल' },
  { en: 'fruit', hi: 'फल' },
  { en: 'leaf', hi: 'पत्ती' },
  { en: 'stem', hi: 'तना' },
  { en: 'root', hi: 'जड़' },
] as const;

/** The riddle answers (page 50). */
export const RIDDLES = ['करेला', 'भुट्टा', 'हलवा'] as const;
/** Remove the letter block at `i` from a word. */
export function withoutBlock(word: string, i: number): string {
  return akshars(word)
    .filter((_, k) => k !== i)
    .join('');
}

const G = 196;

/** A row of food pictures with their Hindi names below. */
function foodRow(d: Draw, items: readonly { g: Glyph; name: string; size?: number }[], y: number, start = 0): void {
  const xsAt = xs(items.length, 300 / items.length, 160);
  items.forEach((it, i) => {
    const x = nth(xsAt, i);
    glyph(d, it.g, { at: [x, y], size: it.size ?? 30, start: start + i * 0.3 });
    lab(d, [x, y + 46], hi(it.name), { size: 15, at: start + 0.1 + i * 0.3 });
  });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const balanced: Lesson = {
  id: 'c4-hindi-ch4-balanced',
  section: 'poem',
  title: b('What should we eat?', 'कैसा हो अपना आहार?'),
  steps: [
    step(
      'plate',
      b('Eat rice, dal and vegetables. They keep the body fit and quick (चुस्ती-फुर्ती).', 'चावल, दाल और सब्ज़ी खाओ। इनसे शरीर चुस्त और फुर्तीला रहता है।'),
      d => {
        glyph(d, filledBowl, { at: [70, 90], size: 36 });
        glyph(d, filledBowl, { at: [160, 90], size: 36, start: 0.3 });
        glyph(d, filledBowl, { at: [250, 90], size: 36, start: 0.6 });
        lab(d, [70, 140], hi('चावल'), { size: 16 });
        lab(d, [160, 140], hi('दाल'), { size: 16, at: 0.3 });
        lab(d, [250, 140], hi('सब्ज़ी'), { size: 16, at: 0.6 });
        lab(d, [160, 200], hi('चुस्ती-फुर्ती'), { size: 20, role: 'primary', at: 1 });
      },
      ['rice', 'lentils', 'vegetables'],
    ),
    step(
      'not-only',
      b('Do not eat only potatoes. Eat भिंडी, परवल and नेनुआ too.', 'केवल आलू मत खाओ। भिंडी, परवल और नेनुआ भी खाओ।'),
      d => {
        glyph(d, potato, { at: [110, 50], size: 30 });
        cross(d, [110, 50], 26, { at: 0.5 });
        lab(d, [210, 56], b('only potato', 'केवल आलू'), { size: 15, at: 0.4 });
        foodRow(d, [{ g: okra, name: 'भिंडी', size: 34 }, { g: gourd, name: 'परवल', size: 24 }, { g: gourd, name: 'नेनुआ', size: 36 }], 140, 0.8);
      },
      ['potato', 'vegetables'],
      {
        question: b('The poem says: do not eat only…', 'कविता कहती है: केवल … मत खाओ।'),
        options: [hi('आलू'), hi('दाल'), hi('फल')],
        answer: 0,
        why: b('Eat many vegetables, not only potatoes.', 'केवल आलू नहीं, कई सब्ज़ियाँ खाओ।'),
      },
    ),
  ],
};

const milkFruit: Lesson = {
  id: 'c4-hindi-ch4-milk-fruit',
  section: 'poem',
  title: b('Milk, curd and fruit', 'दूध, दही और फल'),
  steps: [
    step(
      'milk',
      b('Have milk and curd to your heart’s content (छककर). Plant gardens of fruit and flowers.', 'दूध-दही जी भरकर (छककर) खाओ। फल-फूलों के बाग लगाओ।'),
      d => {
        thing(d, 'glass', { at: [80, 100], size: 30 });
        glyph(d, filledBowl, { at: [180, 110], size: 34, start: 0.4 });
        lab(d, [80, 160], hi('दूध'), { size: 18 });
        lab(d, [180, 160], hi('दही'), { size: 18, at: 0.4 });
        thing(d, 'flower', { at: [262, 100], size: 26, start: 0.8 });
        glyph(d, mangoFruit, { at: [262, 160], size: 20, start: 1 });
      },
      ['milk', 'curd', 'garden'],
    ),
    step(
      'fruits',
      b('Eat आम, अमरूद, पपीता. Bring home केला and बेल too.', 'आम, अमरूद, पपीता खाओ। केला और बेल भी घर लाओ।'),
      d => {
        foodRow(d, [{ g: mangoFruit, name: 'आम' }, { g: guava, name: 'अमरूद' }, { g: papaya, name: 'पपीता', size: 28 }], 80);
        thing(d, 'banana', { at: [160, 180], size: 22, start: 1 });
        lab(d, [160, 222], hi('केला'), { size: 15, at: 1 });
      },
      ['mango', 'guava', 'papaya', 'banana'],
      {
        question: b('Which of these is a fruit?', 'इनमें से फल कौन-सा है?'),
        options: [hi('अमरूद'), hi('भिंडी'), hi('पालक')],
        answer: 0,
        why: b('Guava is a fruit; the others are vegetables.', 'अमरूद फल है, बाकी सब्ज़ियाँ हैं।'),
      },
    ),
  ],
};

const summer: Lesson = {
  id: 'c4-hindi-ch4-summer',
  section: 'poem',
  title: b('Cool food for summer', 'गरमी में ठंडक'),
  steps: [
    step(
      'cool',
      b(`In summer, ${SUMMER_FOODS.join(', ')} take away the heat’s trouble (पीड़ा).`, `गरमी में ${SUMMER_FOODS.join(', ')} गरमी की पीड़ा दूर करते हैं।`),
      d => {
        thing(d, 'sun', { at: [280, 40], size: 18 });
        foodRow(d, [{ g: melon, name: 'खरबूज' }, { g: watermelon, name: 'तरबूज', size: 28 }, { g: gourd, name: 'ककड़ी', size: 26 }, { g: gourd, name: 'खीरा', size: 22 }], 120);
      },
      ['summer', 'watermelon', 'cucumber'],
    ),
    step(
      'water',
      b('Drink plenty of water. Water’s worth has no end (अपरंपार).', 'खूब पानी पियो। पानी की महिमा अपरंपार है।'),
      d => {
        ground(d);
        front(d, { at: [110, G], pose: 'stand', look: 'boy', height: 120 });
        thing(d, 'glass', { at: [140, 110], size: 16, start: 0.4 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [220 + i * 24, 90 + (i % 2) * 20], size: 10, start: 0.8 + i * 0.2 }));
        lab(d, [244, 160], hi('पानी'), { size: 20, at: 1.4 });
      },
      ['water'],
      {
        question: b('Which food helps most in summer heat?', 'गरमी में कौन-सी चीज़ सबसे ज़्यादा राहत देती है?'),
        options: [hi('तरबूज'), b('hot tea', 'गरम चाय'), hi('पकौड़े')],
        answer: 0,
        why: b('Watermelon is full of water and cools us.', 'तरबूज में खूब पानी होता है, वह ठंडक देता है।'),
      },
    ),
  ],
};

const salad: Lesson = {
  id: 'c4-hindi-ch4-salad',
  section: 'poem',
  title: b('Plenty of salad', 'भोजन में सलाद'),
  steps: [
    step(
      'salad',
      b('Have lots of salad with meals: मूली, टमाटर, गाजर. Salad has its own charm (अंदाज़).', 'भोजन में खूब सलाद हो: मूली, टमाटर, गाजर। सलाद का अपना अंदाज़ है।'),
      d => {
        glyph(d, radish, { at: [70, 90], size: 34 });
        glyph(d, tomato, { at: [160, 96], size: 28, start: 0.3 });
        thing(d, 'carrot', { at: [250, 96], size: 30, start: 0.6 });
        ['मूली', 'टमाटर', 'गाजर'].forEach((w, i) => lab(d, [nth([70, 160, 250], i), 160], hi(w), { size: 16, at: 0.1 + i * 0.3 }));
      },
      ['salad', 'radish', 'tomato', 'carrot'],
    ),
    step(
      'spinach',
      b('And do not forget पालक! Green leafy vegetables keep us healthy.', 'और पालक को मत भूलो! हरी पत्तेदार सब्ज़ियाँ हमें स्वस्थ रखती हैं।'),
      d => {
        glyph(d, spinach, { at: [120, 100], size: 50 });
        lab(d, [120, 176], hi('पालक'), { size: 20, at: 0.4 });
        face(d, [240, 100], 32, 1, { at: 0.8 });
      },
      ['spinach', 'health'],
      {
        question: b('Which is NOT a salad item in the poem?', 'कविता में सलाद में क्या नहीं है?'),
        options: [hi('मूली'), hi('गाजर'), hi('आलू')],
        answer: 2,
        why: b('The poem names मूली, टमाटर, गाजर.', 'कविता में मूली, टमाटर, गाजर हैं।'),
      },
    ),
  ],
};

const habits: Lesson = {
  id: 'c4-hindi-ch4-habits',
  section: 'poem',
  title: b('Good eating habits', 'खाने की अच्छी आदतें'),
  steps: [
    step(
      'sattu',
      b('Eat roasted gram (भूँजा) and sattu regularly, and the doctor need not come home.', 'भूँजा और सत्तू नियमित खाओ, तो वैद्य-हकीम घर न आएँ।'),
      d => {
        glyph(d, filledBowl, { at: [90, 100], size: 40 });
        lab(d, [90, 160], hi('भूँजा-सत्तू'), { size: 18 });
        face(d, [240, 100], 34, 1, { at: 0.6 });
      },
      ['health', 'doctor'],
    ),
    step(
      'too-much',
      b('If you eat more than your stomach can hold, you will be sorry later (पछताए).', 'पेट से ज़्यादा खाओगे तो बाद में पछताओगे।'),
      d => {
        [0, 1, 2, 3, 4].forEach(i => glyph(d, filledBowl, { at: [60, 200 - i * 26], size: 22, start: i * 0.15 }));
        arrow(d, [100, 120], [170, 120], { role: 'accent', stroke: 3, at: 1 });
        face(d, [240, 120], 34, -1, { at: 1.2 });
      },
      ['stomach', 'full'],
    ),
    step(
      'fresh',
      b('Always eat fresh food (ताज़ा खाना). When we eat the right way, illness (व्याधि) finds no excuse.', 'हरदम ताज़ा खाना खाओ। ढंग से खाने पर व्याधि को बहाना नहीं मिलता।'),
      d => {
        glyph(d, filledBowl, { at: [90, 100], size: 40 });
        tick(d, [90, 160], 16, { at: 0.5 });
        lab(d, [90, 200], hi('ताज़ा'), { size: 18, at: 0.6 });
        glyph(d, filledBowl, { at: [230, 100], size: 40, start: 0.8 });
        cross(d, [230, 160], 14, { at: 1.2 });
        ([[214, 50], [236, 40], [250, 58]] as Pt[]).forEach((c, i) => d.circle(c, 3, { fill: 'ink', at: 1 + i * 0.1 }));
        lab(d, [230, 200], hi('बासी'), { size: 18, at: 1.3 });
      },
      ['fresh'],
      {
        question: b('When do we feel sorry after eating?', 'खाकर हम कब पछताते हैं?'),
        options: [b('when we eat too much', 'जब अधिक खाते हैं'), b('when we eat a little', 'जब कम खाते हैं'), b('when we eat fruit', 'जब फल खाते हैं')],
        answer: 0,
        why: b('Eating more than the stomach can hold makes us ill.', 'पेट से ज़्यादा खाने से तबीयत बिगड़ती है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Food and plants.

const groups: Lesson = {
  id: 'c4-hindi-ch4-groups',
  section: 'food',
  title: b('Four kinds of food', 'चार तरह का भोजन'),
  steps: [
    step(
      'table',
      b('Sort food into groups: fruits, vegetables, things made from milk, and salad.', 'भोजन को समूहों में बाँटो: फल, साग-भाजी, दूध से बने सामान और सलाद।'),
      d => {
        FOOD_GROUPS.forEach((g, i) => {
          const x = 44 + i * 77;
          card(d, [x, 30], 72, 30, hi(g.hi), { size: 13, mark: true, at: i * 0.3 });
          g.items.slice(0, 3).forEach((w, k) => lab(d, [x, 76 + k * 30], hi(w), { size: 15, at: 0.3 + i * 0.3 + k * 0.1 }));
        });
      },
      ['fruits', 'vegetables', 'milk', 'salad'],
    ),
    step(
      'milk',
      b(`Many things are made from milk: ${FOOD_GROUPS[2].items.join(', ')}.`, `दूध से कई चीज़ें बनती हैं: ${FOOD_GROUPS[2].items.join(', ')}।`),
      d => {
        thing(d, 'glass', { at: [60, 120], size: 34 });
        lab(d, [60, 180], hi('दूध'), { size: 18 });
        FOOD_GROUPS[2].items.forEach((w, i) => {
          arrow(d, [96, 120], [176, 40 + i * 50], { role: 'accent', stroke: 2, at: 0.4 + i * 0.3 });
          card(d, [240, 40 + i * 50], 110, 34, hi(w), { size: 16, at: 0.5 + i * 0.3 });
        });
      },
      ['milk', 'curd', 'butter'],
      {
        question: b('Which group is दही in?', 'दही किस समूह में है?'),
        options: [b('made from milk', 'दूध से बने'), b('fruits', 'फल'), b('salad', 'सलाद')],
        answer: 0,
        why: b('Curd is made from milk.', 'दही दूध से बनता है।'),
      },
    ),
  ],
};

const healthy: Lesson = {
  id: 'c4-hindi-ch4-healthy',
  section: 'food',
  title: b('Healthy or harmful?', 'स्वास्थ्यवर्धक या हानिकारक?'),
  steps: [
    step(
      'two',
      b('Fresh fruit and buttermilk (छाछ) are healthy. A cold drink is harmful.', 'ताज़ा फल और छाछ स्वास्थ्यवर्धक हैं। कोल्ड ड्रिंक हानिकारक है।'),
      d => {
        thing(d, 'apple', { at: [60, 100], size: 26 });
        thing(d, 'glass', { at: [120, 100], size: 26, start: 0.3 });
        tick(d, [90, 160], 16, { at: 0.6 });
        glyph(d, coldDrink, { at: [240, 100], size: 44, start: 0.9 });
        cross(d, [240, 170], 14, { at: 1.2 });
        lab(d, [90, 200], hi('स्वास्थ्यवर्धक'), { size: 15, at: 0.7 });
        lab(d, [240, 200], hi('हानिकारक'), { size: 15, at: 1.3 });
      },
      ['health', 'juice'],
    ),
    step(
      'lists',
      b(`Healthy: ${HEALTHY.slice(2, 5).join(', ')}. Harmful: ${HARMFUL.slice(1, 4).join(', ')}.`, `स्वास्थ्यवर्धक: ${HEALTHY.slice(2, 5).join(', ')}। हानिकारक: ${HARMFUL.slice(1, 4).join(', ')}।`),
      d => {
        HEALTHY.slice(0, 4).forEach((w, i) => card(d, [86, 36 + i * 44], 130, 32, hi(w), { size: 14, at: i * 0.25 }));
        HARMFUL.slice(0, 4).forEach((w, i) => card(d, [234, 36 + i * 44], 130, 32, hi(w), { size: 14, mark: true, at: 1 + i * 0.25 }));
      },
      ['chips', 'fresh'],
      {
        question: b('Which one is harmful?', 'इनमें हानिकारक कौन-सा है?'),
        options: [hi('दाल-चावल'), hi('कोल्ड ड्रिंक'), hi('छाछ')],
        answer: 1,
        why: b('Cold drinks have a lot of sugar.', 'कोल्ड ड्रिंक में बहुत चीनी होती है।'),
      },
    ),
  ],
};

const plant: Lesson = {
  id: 'c4-hindi-ch4-plant',
  section: 'food',
  title: b('The parts of a plant', 'पौधे के भाग'),
  steps: [
    step(
      'parts',
      b(`A plant has parts: ${PLANT_PARTS.map(p => p.hi).join(', ')}. The roots are under the ground.`, `पौधे के भाग: ${PLANT_PARTS.map(p => p.hi).join(', ')}। जड़ ज़मीन के नीचे होती है।`),
      d => {
        glyph(d, plantParts, { at: [130, 120], size: 100 });
        const tips: Pt[] = [[140, 35], [180, 70], [200, 125], [134, 150], [140, 200]];
        PLANT_PARTS.forEach((p, i) => {
          const [tx, ty] = nth(tips, i);
          d.path([[tx + 6, ty], [248, 30 + i * 42]], { role: 'grid', stroke: 1.5, at: 0.4 + i * 0.3 });
          lab(d, [280, 35 + i * 42], hi(p.hi), { size: 16, at: 0.5 + i * 0.3 });
        });
      },
      ['flower', 'fruits'],
    ),
    step(
      'we-eat',
      b('We eat different parts: गाजर and मूली are roots, पालक is leaves, आम is a fruit.', 'हम अलग-अलग भाग खाते हैं: गाजर और मूली जड़ हैं, पालक पत्ती है, आम फल है।'),
      d => {
        thing(d, 'carrot', { at: [50, 90], size: 26 });
        glyph(d, radish, { at: [120, 90], size: 30, start: 0.3 });
        glyph(d, spinach, { at: [200, 90], size: 30, start: 0.6 });
        glyph(d, mangoFruit, { at: [276, 90], size: 26, start: 0.9 });
        ['जड़', 'जड़', 'पत्ती', 'फल'].forEach((w, i) => lab(d, [nth([50, 120, 200, 276], i), 160], hi(w), { size: 16, role: 'primary', at: 0.2 + i * 0.3 }));
      },
      ['carrot', 'radish', 'spinach', 'mango'],
      {
        question: b('Which part of the plant is under the ground?', 'पौधे का कौन-सा भाग ज़मीन के नीचे होता है?'),
        options: [hi('फूल'), hi('पत्ती'), hi('जड़')],
        answer: 2,
        why: b('Roots grow under the ground.', 'जड़ ज़मीन के नीचे होती है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const opposites: Lesson = {
  id: 'c4-hindi-ch4-opposites',
  section: 'words',
  title: b('Opposite words', 'विपरीत शब्द'),
  steps: [
    step(
      'more-less',
      b('Eat more (अधिक) salad and less (कम) fried food. Wear cotton in गरमी and wool in सर्दी.', 'सलाद अधिक और तला खाना कम खाओ। गरमी में सूती, सर्दी में ऊनी कपड़े पहनो।'),
      d => {
        glyph(d, radish, { at: [60, 90], size: 30 });
        glyph(d, tomato, { at: [110, 96], size: 22, start: 0.2 });
        lab(d, [86, 160], hi('अधिक'), { size: 18, at: 0.4 });
        glyph(d, filledBowl, { at: [240, 100], size: 26, start: 0.6 });
        lab(d, [240, 160], hi('कम'), { size: 18, at: 0.8 });
        thing(d, 'sun', { at: [86, 206], size: 12, start: 1 });
        lab(d, [130, 212], hi('गरमी'), { size: 15, at: 1 });
        lab(d, [240, 212], hi('सर्दी'), { size: 15, at: 1.2 });
      },
      ['more', 'summer', 'winter'],
    ),
    step(
      'pairs',
      b('Each word has an opposite: अधिक and कम, भूलना and याद रखना, गरमी and सर्दी, सोना and जागना.', 'हर शब्द का विपरीत: अधिक-कम, भूलना-याद रखना, गरमी-सर्दी, सोना-जागना।'),
      d => {
        OPPOSITES.forEach((o, i) => {
          const y = 36 + i * 46;
          card(d, [80, y], 110, 34, hi(o.word), { size: 16, at: i * 0.4 });
          arrow(d, [140, y], [176, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          arrow(d, [176, y], [140, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          card(d, [240, y], 110, 34, hi(o.opposite), { size: 16, mark: true, at: 0.3 + i * 0.4 });
        });
      },
      ['remember', 'forget', 'sleep', 'wake'],
      {
        question: b('Sleep on time and ___ on time. Which word fits?', 'सही समय पर सोओ और सही समय पर ___। कौन-सा शब्द?'),
        options: [hi('जागो'), hi('खाओ'), hi('भूलो')],
        answer: 0,
        why: b('The opposite of सोना is जागना.', 'सोना का विपरीत जागना है।'),
      },
    ),
  ],
};

const itWords: Lesson = {
  id: 'c4-hindi-ch4-it',
  section: 'words',
  title: b('New words with इत', 'इत जोड़कर नए शब्द'),
  steps: [
    step(
      'niyam',
      b('नियम + इत = नियमित (regular). The इत joins as ि and त.', 'नियम + इत = नियमित। इत जुड़कर ि और त बनता है।'),
      d => {
        card(d, [70, 60], 90, 40, hi('नियम'), { size: 20 });
        lab(d, [130, 68], '+', { size: 22 });
        card(d, [180, 60], 60, 40, hi(IT), { size: 20, mark: true, at: 0.4 });
        arrow(d, [160, 96], [160, 120], { role: 'accent', stroke: 3, at: 0.8 });
        blocks(d, [160, 160], withIt('नियम'), { w: 44, h: 44, size: 22, mark: [akshars(withIt('नियम')).length - 1], at: 1 });
      },
      ['rule'],
    ),
    step(
      'more',
      b('More: प्रमाणित, शिक्षित, मोहित, चर्चित, सुगंधित. With शिक्षा and चर्चा, the ा goes away first.', 'और: प्रमाणित, शिक्षित, मोहित, चर्चित, सुगंधित। शिक्षा और चर्चा में पहले ा हटता है।'),
      d => {
        IT_WORDS.slice(1).forEach((w, i) => {
          const y = 30 + i * 40;
          lab(d, [80, y + 6], hi(w), { size: 17, at: i * 0.3 });
          arrow(d, [128, y], [170, y], { role: 'accent', stroke: 2, at: 0.1 + i * 0.3 });
          lab(d, [236, y + 6], hi(withIt(w)), { size: 17, role: 'primary', at: 0.2 + i * 0.3 });
        });
      },
      [],
      {
        question: b('सुगंध + इत = ?', 'सुगंध + इत = ?'),
        options: [hi('सुगंधित'), hi('सुगंधइत'), hi('सुगंधी')],
        answer: 0,
        why: b('इत joins as ित: सुगंधित (sweet-smelling).', 'इत ित बनकर जुड़ता है: सुगंधित।'),
      },
    ),
  ],
};

const sameMeaning: Lesson = {
  id: 'c4-hindi-ch4-same-meaning',
  section: 'words',
  title: b('Words with the same meaning', 'समान अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('आहार means भोजन. हरदम means हमेशा. बाग means बगीचा. सब्ज़ी is also तरकारी. पीड़ा is दर्द.', 'आहार यानी भोजन। हरदम यानी हमेशा। बाग यानी बगीचा। सब्ज़ी को तरकारी भी कहते हैं। पीड़ा यानी दर्द।'),
      d => {
        SAME_MEANING.forEach((s, i) => {
          const y = 30 + i * 40;
          card(d, [80, y], 100, 32, hi(s.word), { size: 16, at: i * 0.3 });
          lab(d, [160, y + 6], '=', { size: 20, at: 0.1 + i * 0.3 });
          card(d, [240, y], 100, 32, hi(s.same), { size: 16, mark: true, at: 0.2 + i * 0.3 });
        });
      },
      ['same', 'food'],
    ),
    step(
      'grid',
      b('Find them in this grid! Each row starts with one: भोजन, हमेशा, बगीचा, तरकारी, दर्द.', 'इस वर्ग में ढूँढ़ो! हर पंक्ति की शुरुआत में एक शब्द है: भोजन, हमेशा, बगीचा, तरकारी, दर्द।'),
      d => {
        letterGrid(d, [70, 30], 36, MEANING_GRID, { mark: MEANING_GRID_WORDS.flatMap(w => cellsOf(w)), markAt: 0.8, every: 0.15 });
      },
      ['puzzle', 'word'],
      {
        question: b('Which word means the same as पीड़ा?', 'पीड़ा का समान अर्थ वाला शब्द कौन-सा है?'),
        options: [hi('दर्द'), hi('भोजन'), hi('बगीचा')],
        answer: 0,
        why: b('पीड़ा and दर्द both mean pain.', 'पीड़ा और दर्द दोनों का अर्थ एक है।'),
      },
    ),
    step(
      'onion',
      b('Vegetables have local names too. प्याज is called कांदा in Maharashtra. Ask at home what your family calls them.', 'सब्ज़ियों के स्थानीय नाम भी होते हैं। प्याज को महाराष्ट्र में कांदा कहते हैं। घर में पूछो, तुम्हारे यहाँ क्या कहते हैं।'),
      d => {
        glyph(d, onion, { at: [160, 90], size: 50 });
        card(d, [80, 180], 110, 36, hi('प्याज'), { size: 18, at: 0.5 });
        card(d, [240, 180], 110, 36, hi('कांदा'), { size: 18, mark: true, at: 0.9 });
        lab(d, [160, 186], '=', { size: 22, at: 0.7 });
      },
      ['onion'],
      {
        question: b('In Maharashtra, प्याज is called…', 'महाराष्ट्र में प्याज को कहते हैं…'),
        options: [hi('कांदा'), hi('तरकारी'), hi('भाजी')],
        answer: 0,
        why: b('The book gives कांदा as the Maharashtra name.', 'किताब में महाराष्ट्र का नाम कांदा दिया है।'),
      },
    ),
  ],
};

const swap: Lesson = {
  id: 'c4-hindi-ch4-swap',
  section: 'words',
  title: b('Change one letter', 'एक वर्ण बदलो'),
  steps: [
    step(
      'bhalu',
      b('Change only the letter, not the matra: भालू becomes आलू! मीरा becomes खीरा.', 'केवल वर्ण बदलो, मात्रा नहीं: भालू बन गया आलू! मीरा बन गया खीरा।'),
      d => {
        blocks(d, [90, 60], 'भालू', { w: 44, h: 44, size: 22, mark: [0] });
        arrow(d, [148, 60], [184, 60], { role: 'accent', stroke: 3, at: 0.5 });
        blocks(d, [240, 60], 'आलू', { w: 44, h: 44, size: 22, mark: [0], at: 0.8 });
        blocks(d, [90, 150], 'मीरा', { w: 44, h: 44, size: 22, mark: [0], at: 1.2 });
        arrow(d, [148, 150], [184, 150], { role: 'accent', stroke: 3, at: 1.5 });
        blocks(d, [240, 150], 'खीरा', { w: 44, h: 44, size: 22, mark: [0], at: 1.8 });
      },
      ['potato', 'cucumber', 'letter', 'change'],
    ),
    step(
      'more',
      b('More: चौकी → लौकी, मेला → केला, जेब → सेब, चालक → पालक, नीची → लीची.', 'और: चौकी → लौकी, मेला → केला, जेब → सेब, चालक → पालक, नीची → लीची।'),
      d => {
        SHOWN_SWAPS.forEach((from, i) => {
          const y = 26 + i * 38;
          lab(d, [90, y + 6], hi(from), { size: 17, at: i * 0.3 });
          arrow(d, [134, y], [180, y], { role: 'accent', stroke: 2, at: 0.1 + i * 0.3 });
          lab(d, [230, y + 6], hi(swapOf(from)), { size: 17, role: 'primary', at: 0.2 + i * 0.3 });
        });
      },
      ['banana', 'apple', 'spinach'],
      {
        question: b('Change one letter of जेब to make a fruit.', 'जेब का एक वर्ण बदलकर फल बनाओ।'),
        options: [hi('सेब'), hi('जाम'), hi('बेर')],
        answer: 0,
        why: b('ज becomes स; the matra े stays: सेब.', 'ज की जगह स, मात्रा े वही: सेब।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c4-hindi-ch4-riddles',
  section: 'words',
  title: b('Guess and you know (riddles)', 'बूझो तो जानें'),
  steps: [
    step(
      'karela',
      b('A bitter vegetable: take out the middle letter and it is कला; take out the first and it is रेला. It is करेला!', 'कड़वी सब्ज़ी: बीच का अक्षर हटाओ तो कला, पहला हटाओ तो रेला। यह है करेला!'),
      d => {
        glyph(d, karela, { at: [60, 120], size: 40 });
        blocks(d, [210, 40], 'करेला', { w: 44, h: 40, size: 20 });
        blocks(d, [210, 110], withoutBlock('करेला', 1), { w: 44, h: 40, size: 20, at: 0.8 });
        blocks(d, [210, 180], withoutBlock('करेला', 0), { w: 44, h: 40, size: 20, at: 1.4 });
      },
      ['bitter', 'vegetables'],
    ),
    step(
      'halwa',
      b('Three letters, good to eat: cut the middle and it is हवा; cut the end and it is हल. It is हलवा!', 'तीन अक्षर, खाने के काम आता: बीच कटे तो हवा, अंत कटे तो हल। यह है हलवा!'),
      d => {
        glyph(d, filledBowl, { at: [60, 120], size: 40 });
        blocks(d, [210, 40], 'हलवा', { w: 44, h: 40, size: 20 });
        blocks(d, [210, 110], withoutBlock('हलवा', 1), { w: 44, h: 40, size: 20, at: 0.8 });
        blocks(d, [210, 180], withoutBlock('हलवा', 2), { w: 44, h: 40, size: 20, at: 1.4 });
      },
      ['sweet'],
    ),
    step(
      'corn',
      b('Green and full of a thousand pearls, wrapped in a shawl in the farmer’s field: the corn cob, भुट्टा!', 'हरी-भरी, लाखों मोतियों वाली, खेत में दुशाला ओढ़े खड़ी: भुट्टा!'),
      d => {
        ground(d);
        glyph(d, corn, { at: [160, 110], size: 70 });
        lab(d, [160, 222], hi('भुट्टा'), { size: 20, at: 0.8 });
      },
      ['corn', 'farmer'],
      {
        question: b('Take out the middle letter of करेला. What is left?', 'करेला का बीच का अक्षर हटाओ। क्या बचा?'),
        options: [hi('कला'), hi('रेला'), hi('करे')],
        answer: 0,
        why: b('क + ला = कला.', 'क + ला = कला।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 4,
  topicId: 'class4.hindi.4',
  title: chapterTitle(4, 'hindi', 4),
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '4' },
    { id: 'food', title: b('Food and plants', 'भोजन और पौधे'), ref: '4' },
    { id: 'words', title: b('Language', 'भाषा की बात'), ref: '4' },
  ],
  lessons: [balanced, milkFruit, summer, salad, habits, groups, healthy, plant, opposites, itWords, sameMeaning, swap, riddles],
};
