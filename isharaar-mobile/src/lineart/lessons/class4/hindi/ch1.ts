/**
 * Picture lessons for Class 4 Hindi, chapter 1: The Bird’s Song (चिड़िया का गीत). Book: Veena, dhve101.pdf.
 * The book’s opening prayer (ऐसा वर दो) and the poem retold in our own words (a bird’s homes grow from an egg to a
 * nest, the branches and the sky, and her world grows with them), then the chapter’s word work: facts about nests,
 * shapes, words made with सु, opposites, इतना / उतना / जितना / कितना, what birds eat, one and many, a bird-name hunt
 * (our own grid), riddles, Sarla Thakral (the first Indian woman pilot) and the big world.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch1-`. Test: __tests__/lineart/class4/hindi/chapter1.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bat,
  blackBird,
  branch,
  chickInEgg,
  coin,
  dustbin,
  egg,
  field,
  flyingBird,
  grains,
  hangingBat,
  hawk,
  heron,
  nest,
  owl,
  parrot,
  peaPod,
  peacock,
  plane,
  pomegranate,
  rat,
  road,
  ship,
  sugarcane,
  swan,
  train,
} from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { arrow, b, card, cellsOf, cross, hi, indexIn, lab, letterGrid, nth, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** The bird’s homes in the poem, in order: each one bigger than the one before. */
export const HOMES = [
  ['egg', 'अंडा'],
  ['nest', 'घोंसला'],
  ['branches', 'शाखाएँ'],
  ['sky', 'आसमान'],
] as const;
/** How many times she thought “the world is just this small” (every home but the last). */
export const SMALL_TIMES = HOMES.length - 1;

/** Shapes (page 9), with their corners as points: the number of sides is the number of corners. */
export const SHAPES: Array<{ en: string; hi: string; corners: Pt[] }> = [
  { en: 'circle', hi: 'वृत्त', corners: [] },
  { en: 'square', hi: 'वर्ग', corners: [[-20, -20], [20, -20], [20, 20], [-20, 20]] },
  { en: 'rectangle', hi: 'आयत', corners: [[-26, -16], [26, -16], [26, 16], [-26, 16]] },
  { en: 'triangle', hi: 'त्रिभुज', corners: [[0, -22], [24, 20], [-24, 20]] },
];
export const sidesOf = (hiName: string): number => SHAPES.find(s => s.hi === hiName)?.corners.length ?? -1;

/** Words made by putting सु (good, well) in front (page 9), with their meanings. */
export const SU = 'सु';
export const SU_WORDS = [
  { base: 'कुमार', en: 'soft and tender', hi: 'कोमल अंगों वाला' },
  { base: 'कर्म', en: 'good deeds', hi: 'अच्छे कर्म' },
  { base: 'वास', en: 'a sweet smell', hi: 'अच्छी खुशबू' },
  { base: 'योग्य', en: 'very able', hi: 'बहुत योग्य' },
  { base: 'यश', en: 'a good name', hi: 'अच्छा यश' },
  { base: 'दर्शन', en: 'good-looking', hi: 'सुंदर दिखने वाला' },
] as const;
export const withSu = (base: string): string => SU + base;

/** Opposites (page 10). */
export const OPPOSITES = [
  ['सूखा', 'गीला'],
  ['दूर', 'पास'],
  ['आया', 'गया'],
  ['बड़ा', 'छोटा'],
] as const;
export function oppositeOf(word: string): string {
  const pair = OPPOSITES.find(p => (p as readonly string[]).includes(word));
  if (!pair) {
    throw new Error(`No opposite for ${word}`);
  }
  return pair[0] === word ? pair[1] : pair[0];
}

/** राजू’s coins in our picture; सलमा wants just as many (जितने राजू को, उतने ही मुझे). */
export const RAJU_COINS = 5;

/** What some birds eat (page 11 asks the child to find out; these answers are ours). */
export const BIRD_FOOD = [
  { bird: 'बाज', en: 'hawk', food: { en: 'small animals', hi: 'छोटे जीव' } },
  { bird: 'कबूतर', en: 'pigeon', food: { en: 'grain', hi: 'अनाज के दाने' } },
  { bird: 'तोता', en: 'parrot', food: { en: 'fruit and seeds', hi: 'फल और बीज' } },
  { bird: 'बगुला', en: 'heron', food: { en: 'fish and frogs', hi: 'मछली और मेंढक' } },
  { bird: 'उल्लू', en: 'owl', food: { en: 'mice and insects', hi: 'चूहे और कीड़े' } },
  { bird: 'हंस', en: 'swan', food: { en: 'water plants', hi: 'पानी के पौधे' } },
] as const;
export function foodOf(bird: string): { en: string; hi: string } {
  const row = BIRD_FOOD.find(r => r.bird === bird);
  if (!row) {
    throw new Error(`No food for ${bird}`);
  }
  return row.food;
}

/** One and many (page 12 song): ी → ियाँ, and िया → ियाँ. */
export function manyOf(word: string): string {
  if (word.endsWith('िया')) {
    return `${word}ँ`;
  }
  if (word.endsWith('ी')) {
    return `${word.slice(0, -1)}ियाँ`;
  }
  throw new Error(`No rule for ${word}`);
}
export const ONE_MANY = ['तितली', 'गिलहरी', 'चिड़िया'] as const;

/** Our own bird-name hunt (not the book’s grid): each name reads across or down. */
export const BIRD_GRID = [
  ['को', 'य', 'ल', 'बा', 'ज'],
  ['क', 'बू', 'त', 'र', 'मो'],
  ['मै', 'तो', 'ता', 'उ', 'र'],
  ['ना', 'ची', 'ल', 'ल्लू', 'क'],
  ['सा', 'र', 'स', 'ग', 'प'],
] as const;
export const BIRD_WORDS: Array<{ word: string; at: Pt; down: boolean }> = [
  { word: 'कोयल', at: [0, 0], down: false },
  { word: 'बाज', at: [3, 0], down: false },
  { word: 'कबूतर', at: [0, 1], down: false },
  { word: 'मोर', at: [4, 1], down: true },
  { word: 'तोता', at: [1, 2], down: false },
  { word: 'मैना', at: [0, 2], down: true },
  { word: 'चील', at: [1, 3], down: false },
  { word: 'उल्लू', at: [3, 2], down: true },
  { word: 'सारस', at: [0, 4], down: false },
];

/** Sarla Thakral (page 16). */
export const SARLA = { born: 1914, licenceAge: 21, soloYear: 1936, hours: 1000, seats: 2 } as const;
/** 1000 → "1,000", as the book prints it. */
export const thousands = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** A shape from `SHAPES`, centred on `at` (a circle when it has no corners). */
function shape(d: Draw, at: Pt, corners: readonly Pt[], o: { at?: number; mark?: boolean } = {}): void {
  const role = o.mark ? 'accent' : 'ink';
  if (corners.length === 0) {
    d.circle(at, 22, { role, stroke: 3, at: o.at });
  } else {
    d.poly(
      corners.map(([x, y]) => [at[0] + x, at[1] + y] as Pt),
      { role, stroke: 3, at: o.at },
    );
  }
}

/** A row of coins centred on `at`. */
function coins(d: Draw, at: Pt, n: number, o: { at?: number; size?: number } = {}): void {
  const size = o.size ?? 14;
  const start = o.at ?? d.t;
  xs(n, size * 2.3, at[0]).forEach((x, i) => glyph(d, coin, { at: [x, at[1]], size, start: start + i * 0.1 }));
}

// ---------------------------------------------------------------------------------------------------
// The prayer.

const prayer: Lesson = {
  id: 'c4-hindi-ch1-prayer',
  section: 'prayer',
  title: b('A prayer: ऐसा वर दो', 'प्रार्थना: ऐसा वर दो'),
  steps: [
    step(
      'flowers',
      b('The book opens with a prayer. We ask for good qualities: to smile like flowers and to share love with all.', 'किताब एक प्रार्थना से शुरू होती है। हम अच्छे गुण माँगते हैं: फूलों की तरह मुस्काना और सबसे प्यार करना।'),
      d => {
        ground(d);
        front(d, { at: [160, G], pose: 'namaste', look: 'girl', height: 120 });
        xs(2, 170).forEach((x, i) => thing(d, 'flower', { at: [x, 150], size: 26, start: 0.6 + i * 0.3 }));
        lab(d, [160, 40], hi('ऐसा वर दो'), { size: 22, at: 1.2 });
      },
      ['prayer', 'flower', 'smile', 'love'],
    ),
    step(
      'lamp',
      b('Be like a lamp (दीपक) that fights the dark (तम). Do not fear sorrow. Keep body and mind strong.', 'दीपक जैसे बनें, जो अँधेरे (तम) से लड़ता है। दुख से न घबराएँ। तन और मन मज़बूत रखें।'),
      d => {
        d.rect([40, 26], [280, 190], { role: 'grid', fill: 'ink', fillOpacity: 0.12, stroke: 2 });
        thing(d, 'diya', { at: [160, 130], size: 40, start: 0.4 });
        [0, 1, 2, 3, 4].forEach(i => {
          const a = ((200 + i * 35) * Math.PI) / 180;
          d.line([160 + 50 * Math.cos(a), 110 + 50 * Math.sin(a)], [160 + 76 * Math.cos(a), 110 + 76 * Math.sin(a)], { role: 'accent', stroke: 3, at: 1 + i * 0.1 });
        });
        lab(d, [160, 180], hi('दीपक'), { size: 18, at: 1.4 });
      },
      ['lamp', 'dark', 'light'],
      {
        question: b('In the prayer, what does तम mean?', 'प्रार्थना में तम का अर्थ क्या है?'),
        options: [b('darkness', 'अँधेरा'), b('light', 'रोशनी'), b('water', 'पानी')],
        answer: 0,
        why: b('A lamp fights the dark: तम means अँधेरा.', 'दीपक अँधेरे से लड़ता है: तम यानी अँधेरा।'),
      },
    ),
    step(
      'path',
      b('Walk on the path of truth, and show everyone the good path too.', 'सच के रास्ते पर आगे बढ़ें और सबको भी अच्छा रास्ता दिखाएँ।'),
      d => {
        glyph(d, road, { at: [140, 120], size: 70 });
        person(d, { at: [130, G], pose: 'walk', look: 'boy', height: 70, start: 0.5, move: { at: 0.8, dur: 1.2, translate: [10, -6] } });
        person(d, { at: [262, G], pose: 'point', look: 'girl', height: 100, facing: 'left', start: 0.8 });
      },
      ['truth', 'path'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The poem.

const eggHome: Lesson = {
  id: 'c4-hindi-ch1-egg',
  section: 'poem',
  title: b('Her first homes: egg and nest', 'पहले घर: अंडा और घोंसला'),
  steps: [
    step(
      'egg',
      b('The bird in the poem tells her story. Her first home was shaped like an egg (अंडा). Inside it, the world looked tiny.', 'कविता की चिड़िया अपनी कहानी बताती है। उसका पहला घर अंडे के आकार का था। उसके अंदर दुनिया छोटी-सी लगती थी।'),
      d => {
        glyph(d, chickInEgg, { at: [160, 96], size: 70 });
        lab(d, [160, 200], hi('अंडा'), { size: 20, at: 1 });
      },
      ['egg'],
    ),
    step(
      'nest',
      b('Then her home was a nest (घोंसला) of dry straws. Even then she thought: the world is only this big.', 'फिर उसका घर सूखे तिनकों का घोंसला बना। तब भी वह यही सोचती थी कि दुनिया बस इतनी-सी है।'),
      d => {
        glyph(d, branch, { at: [160, 150], size: 130 });
        glyph(d, nest(0), { at: [170, 128], size: 44, start: 0.3 });
        animal(d, 'bird', { at: [172, 112], scale: 0.45, start: 0.8 });
        lab(d, [170, 200], hi('घोंसला'), { size: 20, at: 1.2 });
      },
      ['nest'],
      {
        question: b('In the poem, what was shaped like an egg?', 'कविता में किसका आकार अंडे जैसा था?'),
        options: [b('her home (घर)', 'उसका घर'), b('the sky', 'आकाश'), b('the nest', 'घोंसला')],
        answer: 0,
        why: b('Her very first home was the egg itself.', 'उसका सबसे पहला घर अंडा ही था।'),
      },
    ),
  ],
};

const sky: Lesson = {
  id: 'c4-hindi-ch1-sky',
  section: 'poem',
  title: b('Branches, then the sky', 'शाखों से आसमान तक'),
  steps: [
    step(
      'branches',
      b('Next she came out onto the branches. They were green and soft (सुकुमार). Still the world felt small.', 'फिर वह शाखों पर निकल आई। शाखें हरी-भरी और कोमल (सुकुमार) थीं। फिर भी दुनिया छोटी लगी।'),
      d => {
        glyph(d, branch, { at: [160, 130], size: 130 });
        animal(d, 'bird', { at: [170, 124], scale: 0.6, start: 0.6 });
        lab(d, [160, 200], hi('शाखाएँ'), { size: 20, at: 1 });
      },
      ['branch', 'soft', 'green'],
    ),
    step(
      'sky',
      b('At last she spread her wings and flew far across the sky. Only then did she see: this world is very big!', 'आखिर उसने पंख फैलाए और आसमान में दूर तक उड़ी। तभी उसने जाना: यह दुनिया बहुत बड़ी है!'),
      d => {
        thing(d, 'sun', { at: [266, 46], size: 20 });
        thing(d, 'cloud', { at: [90, 50], size: 24 });
        thing(d, 'mountain', { at: [70, 190], size: 40, start: 0.2 });
        thing(d, 'tree', { at: [240, 190], size: 30, start: 0.2 });
        glyph(d, flyingBird, { at: [60, 120], size: 22, start: 0.6, move: { at: 0.8, dur: 1.6, translate: [180, -30] } });
        lab(d, [170, 214], hi('आसमान'), { size: 20, at: 1.8 });
      },
      ['wing', 'fly', 'sky'],
      {
        question: b('When did she learn that the world is big?', 'उसे कब पता चला कि दुनिया बड़ी है?'),
        options: [b('when she flew in the sky', 'आसमान में उड़कर'), b('inside the egg', 'अंडे के अंदर'), b('in the nest', 'घोंसले में')],
        answer: 0,
        why: b('From high in the sky she could see how big it is.', 'ऊँचे आसमान से उसने देखा कि दुनिया कितनी बड़ी है।'),
      },
    ),
  ],
};

const HOME_X = [40, 92, 166, 262];
const CARD_X = [44, 112, 180, 264];

const growing: Lesson = {
  id: 'c4-hindi-ch1-growing',
  section: 'poem',
  title: b('Her world grows', 'बढ़ता संसार'),
  steps: [
    step(
      'homes',
      b(`Her homes, one after another: ${HOMES.map(h => h[1]).join(', ')}. Each one is bigger than the one before.`, `उसके घर, एक के बाद एक: ${HOMES.map(h => h[1]).join(', ')}। हर अगला घर पिछले से बड़ा है।`),
      d => {
        HOMES.forEach(([, word], i) => {
          const r = 10 + i * 12;
          const x = nth(HOME_X, i);
          d.circle([x, 110], r, { role: i === HOMES.length - 1 ? 'accent' : 'ink', stroke: 3, at: 0.3 + i * 0.5 });
          lab(d, [x, 180], hi(word), { size: 16, at: 0.5 + i * 0.5 });
        });
      },
      ['grow', 'big'],
    ),
    step(
      'small',
      b(`${SMALL_TIMES} times she thought: बस इतना-सा. Here इतना-सा means very small.`, `${SMALL_TIMES} बार उसने सोचा: बस इतना-सा। यहाँ इतना-सा का अर्थ है बहुत छोटा।`),
      d => {
        CARD_X.slice(0, SMALL_TIMES).forEach((x, i) => card(d, [x, 70], 62, 30, hi('इतना-सा'), { size: 14, at: 0.3 + i * 0.4 }));
        HOMES.forEach(([, word], i) => lab(d, [nth(CARD_X, i), 130], hi(word), { size: 16 }));
        card(d, [nth(CARD_X, -1), 70], 84, 30, hi('बहुत बड़ा'), { size: 15, mark: true, at: 1.6 });
      },
      ['small'],
      {
        question: b('What does इतना-सा mean in the poem?', 'कविता में इतना-सा का अर्थ क्या है?'),
        options: [b('very small', 'बहुत छोटा'), b('very big', 'बहुत बड़ा'), b('very long', 'बहुत लंबा'), b('colourful', 'रंग-बिरंगा')],
        answer: 0,
        why: b('She thought the world was tiny, before she flew.', 'उड़ने से पहले उसे दुनिया छोटी-सी लगती थी।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words and more.

const nestFacts: Lesson = {
  id: 'c4-hindi-ch1-nest-facts',
  section: 'words',
  title: b('Facts about nests', 'घोंसले की बातें'),
  steps: [
    step(
      'straws',
      b('A nest is a bird’s home. Birds build it from dry straws (तिनके), one at a time.', 'घोंसला पक्षी का घर है। पक्षी इसे सूखे तिनकों से, एक-एक करके बनाते हैं।'),
      d => {
        glyph(d, branch, { at: [130, 160], size: 110 });
        glyph(d, nest(2), { at: [140, 140], size: 40 });
        glyph(d, flyingBird, { at: [260, 50], size: 20, start: 0.4, move: { at: 0.6, dur: 1.2, translate: [-80, 40] } });
        d.line([246, 60], [274, 54], { role: 'accent', stroke: 3, at: 0.4, move: { at: 0.6, dur: 1.2, translate: [-80, 40] } });
      },
      ['nest', 'grass'],
    ),
    step(
      'house',
      b('Nests are not only in trees. Some birds, like the sparrow (गौरैया), build nests in our houses too.', 'घोंसले सिर्फ़ पेड़ों पर नहीं होते। गौरैया जैसे कुछ पक्षी हमारे घरों में भी घोंसला बनाते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [150, G], size: 70 });
        glyph(d, nest(0), { at: [214, 100], size: 18, start: 0.6 });
        animal(d, 'bird', { at: [214, 94], scale: 0.3, start: 0.9 });
        lab(d, [262, 70], hi('गौरैया'), { size: 16, at: 1.2 });
      },
      ['sparrow', 'nest'],
      {
        question: b('Which one is NOT right?', 'कौन-सी बात सही नहीं है?'),
        options: [b('nests are only in trees', 'घोंसले सिर्फ़ पेड़ों पर होते हैं'), b('a nest is a bird’s home', 'घोंसला पक्षी का घर है'), b('nests are made of straws', 'घोंसले तिनकों से बनते हैं')],
        answer: 0,
        why: b('Some birds build nests in our houses too.', 'कुछ पक्षी हमारे घरों में भी घोंसला बनाते हैं।'),
      },
    ),
  ],
};

const shapes: Lesson = {
  id: 'c4-hindi-ch1-shapes',
  section: 'words',
  title: b('Shapes', 'आकार-प्रकार'),
  steps: [
    step(
      'egg',
      b('The poem talks of an egg shape: अंडाकार. Here are four more shapes with their Hindi names.', 'कविता में अंडे जैसे आकार की बात है: अंडाकार। ये रहे चार और आकार, उनके नामों के साथ।'),
      d => {
        glyph(d, egg, { at: [46, 96], size: 30 });
        lab(d, [46, 160], hi('अंडाकार'), { size: 14 });
        SHAPES.forEach((s, i) => {
          const x = 106 + i * 60;
          shape(d, [x, 100], s.corners, { at: 0.4 + i * 0.4 });
          lab(d, [x, 160], hi(s.hi), { size: 16, at: 0.6 + i * 0.4 });
        });
      },
      ['shape', 'oval', 'circle', 'square'],
    ),
    step(
      'sides',
      b(`A त्रिभुज has ${sidesOf('त्रिभुज')} sides. A वर्ग and an आयत have ${sidesOf('वर्ग')}. A वृत्त is round: it has no corners.`, `त्रिभुज की ${sidesOf('त्रिभुज')} भुजाएँ हैं। वर्ग और आयत की ${sidesOf('वर्ग')}। वृत्त गोल है, उसका कोई कोना नहीं।`),
      d => {
        SHAPES.forEach((s, i) => {
          const x = 62 + i * 66;
          shape(d, [x, 90], s.corners, { mark: s.corners.length === 3 });
          s.corners.forEach(([cx, cy], k) => d.circle([x + cx, 90 + cy], 4, { role: 'accent', fill: 'accent', at: 0.4 + k * 0.2 }));
          lab(d, [x, 150], String(s.corners.length), { size: 20, at: 1.4 });
          lab(d, [x, 180], hi(s.hi), { size: 14, at: 1.4 });
        });
      },
      ['triangle', 'rectangle'],
      {
        question: b('Which shape has 3 sides?', 'किस आकार की 3 भुजाएँ होती हैं?'),
        options: [hi('त्रिभुज'), hi('वर्ग'), hi('आयत')],
        answer: indexIn(['त्रिभुज', 'वर्ग', 'आयत'].map(sidesOf), 3),
        why: b('Count its corners: 1, 2, 3.', 'इसके कोने गिनो: 1, 2, 3।'),
      },
    ),
  ],
};

const suWords: Lesson = {
  id: 'c4-hindi-ch1-su-words',
  section: 'words',
  title: b('New words with सु', 'सु से बने शब्द'),
  steps: [
    step(
      'sukumar',
      b(`सु + कुमार = ${withSu('कुमार')}. It means soft and tender, like the young branches in the poem.`, `सु + कुमार = ${withSu('कुमार')}, यानी कोमल अंगों वाला, जैसे कविता की नई शाखें।`),
      d => {
        card(d, [56, 70], 50, 40, hi(SU), { size: 22 });
        lab(d, [96, 78], '+', { size: 22, at: 0.3 });
        card(d, [146, 70], 80, 40, hi('कुमार'), { size: 20, at: 0.4 });
        arrow(d, [192, 70], [214, 70], { role: 'accent', stroke: 3, at: 0.8 });
        card(d, [256, 70], 76, 40, hi(withSu('कुमार')), { size: 18, mark: true, at: 1 });
        glyph(d, branch, { at: [160, 160], size: 100, start: 1.4 });
      },
      ['soft'],
    ),
    step(
      'more',
      b('सु adds “good” or “well”. Look: सुकर्म (good deeds), सुवास (sweet smell), सुयोग्य (very able).', 'सु जोड़ने से अर्थ में “अच्छा” आ जाता है। देखो: सुकर्म (अच्छे कर्म), सुवास (अच्छी खुशबू), सुयोग्य (बहुत योग्य)।'),
      d => {
        SU_WORDS.slice(1).forEach((w, i) => {
          const y = 36 + i * 36;
          lab(d, [90, y + 6], hi(`${SU} + ${w.base}`), { size: 16, at: 0.3 + i * 0.4 });
          arrow(d, [144, y], [168, y], { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.4 });
          lab(d, [222, y + 6], hi(withSu(w.base)), { size: 18, role: 'primary', at: 0.5 + i * 0.4 });
        });
      },
      ['good', 'smell'],
      {
        question: b('सु + वास = ?', 'सु + वास = ?'),
        options: [hi(withSu('वास')), hi('वाससु'), hi('सुवस')],
        answer: 0,
        why: b('सु comes first: सुवास, a sweet smell.', 'सु पहले आता है: सुवास, यानी अच्छी खुशबू।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c4-hindi-ch1-opposites',
  section: 'words',
  title: b('Opposites', 'विपरीत अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b(`Words with opposite meanings: ${OPPOSITES.map(p => p.join(' – ')).join(', ')}.`, `उलटे अर्थ वाले शब्द: ${OPPOSITES.map(p => p.join(' – ')).join(', ')}।`),
      d => {
        OPPOSITES.forEach(([a, z], i) => {
          const y = 40 + i * 42;
          card(d, [90, y], 90, 32, hi(a), { size: 18, at: 0.3 + i * 0.4 });
          arrow(d, [146, y], [174, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.4 });
          arrow(d, [174, y], [146, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.4 });
          card(d, [230, y], 90, 32, hi(z), { size: 18, mark: true, at: 0.6 + i * 0.4 });
        });
      },
      ['far', 'small', 'big'],
    ),
    step(
      'bins',
      b('Wet waste (गीला) goes in one bin and dry waste (सूखा) in another: never mixed.', 'गीले कचरे के लिए एक डिब्बा, सूखे कचरे के लिए दूसरा। दोनों को मिलाना नहीं।'),
      d => {
        ground(d);
        glyph(d, dustbin, { at: [100, G], size: 50, standing: true });
        glyph(d, dustbin, { at: [220, G], size: 50, standing: true });
        lab(d, [100, 170], hi('गीला'), { size: 16 });
        lab(d, [220, 170], hi('सूखा'), { size: 16 });
        thing(d, 'banana', { at: [100, 36], size: 18, start: 0.5, move: { at: 0.8, dur: 0.8, translate: [0, 40] } });
        thing(d, 'paper', { at: [220, 36], size: 18, start: 0.5, move: { at: 0.8, dur: 0.8, translate: [0, 40] } });
      },
      ['dry', 'wet', 'waste', 'dustbin'],
      {
        question: b('What is the opposite of दूर?', 'दूर का उलटा क्या है?'),
        options: [hi(oppositeOf('दूर')), hi('बड़ा'), hi('गीला')],
        answer: 0,
        why: b('दूर is far away; पास is close by.', 'दूर यानी फ़ासले पर, पास यानी नज़दीक।'),
      },
    ),
  ],
};

const howMuch: Lesson = {
  id: 'c4-hindi-ch1-how-much',
  section: 'words',
  title: b('इतना, उतना, जितना, कितना', 'इतना, उतना, जितना, कितना'),
  steps: [
    step(
      'this-that',
      b('इतना-सा: this little, here near me. उतना-सा: that little, over there.', 'इतना-सा: यह थोड़ा-सा, जो मेरे पास है। उतना-सा: वह थोड़ा-सा, जो वहाँ दूर है।'),
      d => {
        ground(d);
        person(d, { at: [60, G], pose: 'point', look: 'girl', height: 100 });
        coins(d, [130, 180], 2, { at: 0.4 });
        lab(d, [130, 150], hi('इतना-सा'), { size: 16, at: 0.6 });
        coins(d, [260, 180], 2, { at: 0.9 });
        lab(d, [260, 150], hi('उतना-सा'), { size: 16, at: 1.1 });
      },
      ['coin', 'far'],
    ),
    step(
      'as-much',
      b('सलमा says: as many rupees as राजू got, that many for me (जितने राजू को, उतने मुझे). कितने? asks how many.', 'सलमा कहती है: जितने रुपये राजू को मिले, उतने ही मुझे चाहिए। “कितने?” से हम गिनती पूछते हैं।'),
      d => {
        coins(d, [90, 80], RAJU_COINS, { size: 10 });
        lab(d, [90, 120], hi('राजू'), { size: 18 });
        lab(d, [160, 88], '=', { size: 24, at: 0.8 });
        coins(d, [230, 80], RAJU_COINS, { size: 10, at: 1 });
        lab(d, [230, 120], hi('सलमा'), { size: 18, at: 1.2 });
        card(d, [160, 176], 180, 34, hi('जितने … उतने'), { size: 18, mark: true, at: 1.6 });
      },
      ['how much', 'coin'],
      {
        question: b(`राजू got ${RAJU_COINS} coins. सलमा wants जितने राजू को. How many is that?`, `राजू को ${RAJU_COINS} सिक्के मिले। सलमा को जितने राजू को, उतने चाहिए। कितने?`),
        options: [RAJU_COINS, RAJU_COINS * 10, 1].map(n => b(String(n), String(n))),
        answer: 0,
        why: b('जितने … उतने means the same number.', 'जितने … उतने का अर्थ है उतनी ही गिनती।'),
      },
    ),
  ],
};

const birdFood: Lesson = {
  id: 'c4-hindi-ch1-bird-food',
  section: 'more',
  title: b('What birds eat', 'कौन-सा पक्षी क्या खाता है'),
  steps: [
    step(
      'land',
      b('Birds leave the nest to find food. बाज (hawk): small animals. कबूतर (pigeon): grain. तोता (parrot): fruit and seeds.', 'पक्षी भोजन खोजने घोंसले से निकलते हैं। बाज छोटे जीव खाता है, कबूतर दाने, तोता फल और बीज।'),
      d => {
        const x = xs(3, 100);
        glyph(d, hawk, { at: [nth(x, 0), 70], size: 34 });
        animal(d, 'bird', { at: [nth(x, 1), 96], scale: 0.9 });
        glyph(d, parrot, { at: [nth(x, 2), 70], size: 32 });
        glyph(d, rat, { at: [nth(x, 0), 140], size: 22, start: 0.6 });
        glyph(d, grains, { at: [nth(x, 1), 140], size: 20, start: 0.8 });
        thing(d, 'apple', { at: [nth(x, 2), 140], size: 16, start: 1 });
        (['बाज', 'कबूतर', 'तोता'] as const).forEach((w, i) => lab(d, [nth(x, i), 190], hi(w), { size: 18, at: 1.2 }));
      },
      ['eagle', 'parrot', 'grain', 'mouse'],
    ),
    step(
      'water',
      b('बगुला (heron): fish and frogs. उल्लू (owl): mice and insects. हंस (swan): plants that grow in water.', 'बगुला मछली और मेंढक खाता है। उल्लू चूहे और कीड़े खाता है। हंस पानी के पौधे खाता है।'),
      d => {
        const x = xs(3, 100);
        glyph(d, heron, { at: [nth(x, 0), 130], size: 40, standing: true });
        glyph(d, owl, { at: [nth(x, 1), 130], size: 34, standing: true });
        glyph(d, swan, { at: [nth(x, 2), 100], size: 40 });
        animal(d, 'fish', { at: [nth(x, 0) + 8, 160], scale: 0.4, start: 0.6 });
        glyph(d, rat, { at: [nth(x, 1), 156], size: 16, start: 0.8 });
        (['बगुला', 'उल्लू', 'हंस'] as const).forEach((w, i) => lab(d, [nth(x, i), 196], hi(w), { size: 18, at: 1.2 }));
      },
      ['owl', 'fish', 'frog', 'insect'],
      {
        question: b('Which bird catches fish in the water?', 'कौन-सा पक्षी पानी में मछली पकड़ता है?'),
        options: [hi('बगुला'), hi('कबूतर'), hi('तोता')],
        answer: 0,
        why: b(`The heron eats ${foodOf('बगुला').en}.`, `बगुला ${foodOf('बगुला').hi} खाता है।`),
      },
    ),
  ],
};

const oneMany: Lesson = {
  id: 'c4-hindi-ch1-one-many',
  section: 'more',
  title: b('One and many', 'एक और अनेक'),
  steps: [
    step(
      'sky',
      b('A song in the book: सूरज एक, चंदा एक, तारे अनेक. One sun, one moon, but many stars.', 'किताब के एक गीत में: सूरज एक, चंदा एक, तारे अनेक। सूरज एक है, चाँद एक है, तारे बहुत सारे।'),
      d => {
        thing(d, 'sun', { at: [60, 80], size: 28 });
        thing(d, 'moon', { at: [150, 80], size: 26, start: 0.4 });
        ([[220, 50], [262, 70], [240, 110], [285, 120], [210, 130]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 10, start: 0.8 + i * 0.15 }));
        lab(d, [60, 160], hi('एक'), { size: 20, at: 0.3 });
        lab(d, [150, 160], hi('एक'), { size: 20, at: 0.6 });
        lab(d, [248, 170], hi('अनेक'), { size: 20, role: 'primary', at: 1.6 });
      },
      ['sun', 'moon', 'star'],
    ),
    step(
      'words',
      b(`One तितली, many ${manyOf('तितली')}. One गिलहरी, many ${manyOf('गिलहरी')}. One चिड़िया, many ${manyOf('चिड़िया')}.`, `एक तितली, अनेक ${manyOf('तितली')}। एक गिलहरी, अनेक ${manyOf('गिलहरी')}। एक चिड़िया, अनेक ${manyOf('चिड़िया')}।`),
      d => {
        animal(d, 'butterfly', { at: [44, 60], scale: 1 });
        card(d, [120, 60], 80, 30, hi('तितली'), { size: 16 });
        card(d, [244, 60], 110, 30, hi(manyOf('तितली')), { size: 16, mark: true, at: 0.6 });
        card(d, [120, 120], 80, 30, hi('गिलहरी'), { size: 16, at: 1 });
        card(d, [244, 120], 110, 30, hi(manyOf('गिलहरी')), { size: 16, mark: true, at: 1.2 });
        animal(d, 'bird', { at: [44, 192], scale: 0.8, start: 1.6 });
        card(d, [120, 180], 80, 30, hi('चिड़िया'), { size: 16, at: 1.6 });
        card(d, [244, 180], 110, 30, hi(manyOf('चिड़िया')), { size: 16, mark: true, at: 1.8 });
        [60, 120, 180].forEach((y, i) => arrow(d, [164, y], [186, y], { role: 'accent', stroke: 2.5, at: 0.4 + i * 0.6 }));
      },
      ['butterfly', 'squirrel', 'sparrow'],
      {
        question: b('One नदी, many…?', 'एक नदी, अनेक…?'),
        options: [hi(manyOf('नदी')), hi('नदीयाँ'), hi('नदे')],
        answer: 0,
        why: b('ी becomes ियाँ: नदियाँ.', 'ी बदलकर ियाँ: नदियाँ।'),
      },
    ),
  ],
};

const birdHunt: Lesson = {
  id: 'c4-hindi-ch1-bird-hunt',
  section: 'more',
  title: b('Find the birds', 'पक्षियों के नाम खोजो'),
  steps: [
    step(
      'grid',
      b(`${BIRD_WORDS.length} bird names hide here, across or down. कोयल is in the top row. Find the rest.`, `यहाँ ${BIRD_WORDS.length} पक्षियों के नाम छिपे हैं, बाएँ से दाएँ या ऊपर से नीचे। कोयल सबसे ऊपर है। बाकी खोजो।`),
      d => {
        letterGrid(d, [70, 22], 36, BIRD_GRID, { mark: cellsOf(nth(BIRD_WORDS, 0)), markAt: 0.6 });
      },
      ['parrot', 'peacock'],
    ),
    step(
      'found',
      b(`Here they are: ${BIRD_WORDS.map(w => w.word).join(', ')}.`, `ये रहे: ${BIRD_WORDS.map(w => w.word).join(', ')}।`),
      d => {
        letterGrid(d, [70, 22], 36, BIRD_GRID, { mark: BIRD_WORDS.flatMap(cellsOf), every: 0.12, markAt: 0.3 });
      },
      ['owl', 'kite'],
      {
        question: b('Which bird reads down from मो?', 'मो से नीचे कौन-सा पक्षी है?'),
        options: [hi('मोर'), hi('मैना'), hi('मुर्गा')],
        answer: 0,
        why: b('मो, then र below it: मोर (peacock).', 'मो के नीचे र: मोर।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c4-hindi-ch1-riddles',
  section: 'more',
  title: b('Riddles: who am I?', 'पहेलियाँ: मैं कौन?'),
  steps: [
    step(
      'bat',
      b('Clue: I have claws on my wings. I fly in the dark at night and sleep upside down. I am the चमगादड़ (bat)!', 'संकेत: मेरे पंखों पर नाखून हैं। मैं रात को उड़ता हूँ और उलटा लटककर सोता हूँ। मैं हूँ चमगादड़!'),
      d => {
        thing(d, 'moon', { at: [266, 50], size: 22 });
        glyph(d, hangingBat, { at: [90, 100], size: 50 });
        glyph(d, bat, { at: [210, 120], size: 40, start: 0.8 });
        lab(d, [160, 200], hi('चमगादड़'), { size: 20, at: 1.4 });
      },
      ['bat', 'night', 'dark'],
    ),
    step(
      'koel',
      b('Clue: I am black. I never build a nest of my own. People call me the queen of gardens. I am the कोयल (koel).', 'संकेत: मैं काली हूँ। अपना घोंसला मैं कभी नहीं बनाती। लोग मुझे बागों की रानी कहते हैं। मैं हूँ कोयल।'),
      d => {
        glyph(d, blackBird(true), { at: [100, 100], size: 50 });
        glyph(d, nest(0), { at: [230, 100], size: 36, start: 0.6 });
        cross(d, [230, 100], 24, { at: 1 });
        lab(d, [100, 180], hi('कोयल'), { size: 20, at: 1.2 });
      },
      ['black', 'queen', 'garden'],
    ),
    step(
      'parrot-owl',
      b('Green like leaves and kept in homes: the तोता (parrot). Hidden all day and out at night: the उल्लू (owl).', 'पत्तों जैसा हरा, घरों में पाला जाता: तोता। दिन भर छिपा, रात को बाहर: उल्लू।'),
      d => {
        glyph(d, parrot, { at: [90, 100], size: 44 });
        thing(d, 'leaf', { at: [44, 56], size: 14 });
        glyph(d, owl, { at: [230, 150], size: 40, standing: true, start: 0.6 });
        thing(d, 'moon', { at: [280, 44], size: 16, start: 0.6 });
        lab(d, [90, 186], hi('तोता'), { size: 20 });
        lab(d, [230, 186], hi('उल्लू'), { size: 20, at: 1 });
      },
      ['parrot', 'owl'],
      {
        question: b('Which bird never builds its own nest?', 'कौन-सा पक्षी अपना घोंसला कभी नहीं बनाता?'),
        options: [hi('कोयल'), hi('तोता'), hi('उल्लू')],
        answer: 0,
        why: b('The koel never builds a nest of her own.', 'कोयल अपना घोंसला नहीं बनाती।'),
      },
    ),
  ],
};

const quickRiddles: Lesson = {
  id: 'c4-hindi-ch1-quick-riddles',
  section: 'more',
  title: b('Quick riddles', 'बोलिए फटाफट'),
  steps: [
    step(
      'pea-cane',
      b('Green little ones packed in a green bag: मटर (peas). A stick with sweet juice inside: गन्ना (sugarcane).', 'हरी थैली में हरे-हरे दाने: मटर। जिस लाठी के अंदर मीठा रस भरा हो: गन्ना।'),
      d => {
        glyph(d, peaPod, { at: [90, 100], size: 56 });
        glyph(d, sugarcane, { at: [230, 170], size: 70, standing: true, start: 0.6 });
        lab(d, [90, 160], hi('मटर'), { size: 20 });
        lab(d, [230, 200], hi('गन्ना'), { size: 20, at: 1 });
      },
      ['juice', 'sweet'],
    ),
    step(
      'three',
      b('Coins on its tail: मोर (peacock). A box of pearl-like seeds: अनार. Goes everywhere, never moves: सड़क (road).', 'पूँछ पर पैसे: मोर। डिब्बी में मोती जैसे दाने: अनार। हर जगह जाती है, पर हिलती नहीं: सड़क।'),
      d => {
        const x = xs(3, 100);
        glyph(d, peacock, { at: [nth(x, 0), 160], size: 46, standing: true });
        glyph(d, pomegranate, { at: [nth(x, 1), 120], size: 34, start: 0.5 });
        glyph(d, road, { at: [nth(x, 2), 120], size: 40, start: 1 });
        (['मोर', 'अनार', 'सड़क'] as const).forEach((w, i) => lab(d, [nth(x, i), 196], hi(w), { size: 18, at: 0.3 + i * 0.5 }));
      },
      ['peacock', 'pomegranate', 'road'],
      {
        question: b('It goes everywhere but never moves. What is it?', 'हर जगह जाती है, पर हिलती नहीं। क्या है?'),
        options: [hi('सड़क'), hi('मोर'), hi('गन्ना')],
        answer: 0,
        why: b('A road reaches every place, yet it stays still.', 'सड़क हर जगह पहुँचती है, फिर भी अपनी जगह रहती है।'),
      },
    ),
  ],
};

const sarla: Lesson = {
  id: 'c4-hindi-ch1-sarla',
  section: 'more',
  title: b('Sarla Thakral flies', 'मति की उड़ान'),
  steps: [
    step(
      'born',
      b(`Meet सरला ठकराल. She was born in Delhi in ${SARLA.born}. People called her मति with love.`, `मिलो सरला ठकराल से। वे सन् ${SARLA.born} में दिल्ली में जन्मी थीं। सब उन्हें प्यार से मति बुलाते थे।`),
      d => {
        ground(d);
        front(d, { at: [90, G], pose: 'wave', look: 'woman', height: 120 });
        card(d, [226, 80], 120, 34, hi('सरला ठकराल'), { size: 16, at: 0.6 });
        card(d, [226, 130], 120, 34, b(`${SARLA.born} · Delhi`, `${SARLA.born} · दिल्ली`), { size: 16, at: 1 });
      },
      ['lady', 'delhi'],
    ),
    step(
      'licence',
      b(`She was the first Indian woman to get a pilot’s licence, at just ${SARLA.licenceAge}. She had flown ${thousands(SARLA.hours)} hours to learn.`, `वे भारत की पहली महिला थीं जिन्हें पायलट का लाइसेंस मिला। तब वे ${SARLA.licenceAge} साल की थीं। सीखने में ${thousands(SARLA.hours)} घंटे उड़ीं।`),
      d => {
        card(d, [160, 60], 170, 40, b('pilot’s licence', 'पायलट का लाइसेंस'), { size: 16, mark: true });
        lab(d, [90, 130], b(`age ${SARLA.licenceAge}`, `उम्र ${SARLA.licenceAge}`), { size: 20, at: 0.6 });
        lab(d, [230, 130], b(`${thousands(SARLA.hours)} hours`, `${thousands(SARLA.hours)} घंटे`), { size: 20, at: 1 });
        glyph(d, plane, { at: [160, 180], size: 30, start: 1.4 });
      },
      ['pilot', 'practice', 'hour'],
      {
        question: b('How old was she when she got her licence?', 'लाइसेंस मिलते समय उनकी उम्र कितनी थी?'),
        options: [SARLA.licenceAge, SARLA.licenceAge + 10, SARLA.licenceAge - 10].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`She was only ${SARLA.licenceAge} years old.`, `वे सिर्फ़ ${SARLA.licenceAge} साल की थीं।`),
      },
    ),
    step(
      'solo',
      b(`In ${SARLA.soloYear}, at Lahore, she flew a plane all by herself: the Gypsy Moth, with ${SARLA.seats} seats. She flew in a sari!`, `सन् ${SARLA.soloYear} में लाहौर में उन्होंने अकेले विमान उड़ाया। नाम था जिप्सी मॉथ, उसमें ${SARLA.seats} सीटें थीं। उन्होंने साड़ी पहनकर उड़ान भरी!`),
      d => {
        thing(d, 'cloud', { at: [80, 50], size: 22 });
        thing(d, 'cloud', { at: [250, 170], size: 20 });
        glyph(d, plane, { at: [90, 120], size: 50, start: 0.3, move: { at: 0.6, dur: 1.6, translate: [130, -20] } });
        lab(d, [160, 210], hi('जिप्सी मॉथ'), { size: 18, at: 1.6 });
      },
      ['aeroplane', 'alone', 'sari', 'flight'],
      {
        question: b('What did Sarla Thakral wear when she flew?', 'उड़ान भरते समय सरला ठकराल ने क्या पहना था?'),
        options: [b('a sari', 'साड़ी'), b('a raincoat', 'बरसाती'), b('a sweater', 'स्वेटर')],
        answer: 0,
        why: b('She was the first woman to fly a plane in a sari.', 'उनसे पहले किसी महिला ने साड़ी पहनकर विमान नहीं उड़ाया था।'),
      },
    ),
  ],
};

const bigWorld: Lesson = {
  id: 'c4-hindi-ch1-big-world',
  section: 'more',
  title: b('A big world to see', 'देखने को बड़ा संसार'),
  steps: [
    step(
      'below',
      b('Flying high, a bird sees mountains (पहाड़), a river (नदी), trees (पेड़) and fields (खेत) far below.', 'ऊँचा उड़ता पक्षी नीचे दूर तक पहाड़, नदी, पेड़ और खेत देखता है।'),
      d => {
        glyph(d, flyingBird, { at: [160, 40], size: 20 });
        thing(d, 'mountain', { at: [60, 170], size: 36, start: 0.3 });
        thing(d, 'river', { at: [136, 150], size: 24, start: 0.6 });
        thing(d, 'tree', { at: [206, 170], size: 24, start: 0.9 });
        glyph(d, field, { at: [268, 170], size: 24, standing: true, start: 1.2 });
        (['पहाड़', 'नदी', 'पेड़', 'खेत'] as const).forEach((w, i) => lab(d, [nth([60, 136, 206, 268], i), 200], hi(w), { size: 16, at: 0.5 + i * 0.3 }));
      },
      ['mountain', 'river', 'tree', 'fly'],
    ),
    step(
      'first',
      b('Have you seen these? A रेलगाड़ी (train), a जलयान (ship), a वायुयान (aeroplane). जल is water and वायु is air.', 'क्या तुमने इन्हें देखा है? रेलगाड़ी, जलयान, वायुयान। जल यानी पानी, वायु यानी हवा।'),
      d => {
        glyph(d, train, { at: [70, 150], size: 40, standing: true });
        glyph(d, ship, { at: [170, 130], size: 36, start: 0.5 });
        glyph(d, plane, { at: [262, 100], size: 32, start: 1 });
        lab(d, [70, 186], hi('रेलगाड़ी'), { size: 16 });
        lab(d, [170, 186], hi('जलयान'), { size: 16, at: 0.5 });
        lab(d, [262, 186], hi('वायुयान'), { size: 16, at: 1 });
      },
      ['train', 'ship', 'aeroplane'],
      {
        question: b('Which one moves on water?', 'इनमें से कौन पानी पर चलता है?'),
        options: [hi('जलयान'), hi('रेलगाड़ी'), hi('वायुयान')],
        answer: 0,
        why: b('जल means water, so a जलयान is a ship.', 'जल यानी पानी, इसलिए जलयान पानी पर चलता है।'),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 1,
  topicId: 'class4.hindi.1',
  title: chapterTitle(4, 'hindi', 1),
  sections: [
    { id: 'prayer', title: b('The prayer: ऐसा वर दो', 'प्रार्थना: ऐसा वर दो'), ref: '1' },
    { id: 'poem', title: b('The poem', 'कविता'), ref: '1' },
    { id: 'words', title: b('Words and meanings', 'शब्द और अर्थ'), ref: '1' },
    { id: 'more', title: b('Birds, riddles and more', 'पक्षी, पहेलियाँ और भी'), ref: '1' },
  ],
  lessons: [prayer, eggHome, sky, growing, nestFacts, shapes, suWords, opposites, howMuch, birdFood, oneMany, birdHunt, riddles, quickRiddles, sarla, bigWorld],
};
