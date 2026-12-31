/**
 * Picture lessons for Class 4 Hindi, chapter 3: Neem (नीम). Book: Veena, dhve103.pdf.
 * The poem’s ideas in our own words (the neem sways and is cheerful, loves the birds, drives away illness, cleans
 * the air, is bitter but teaches a sweet heart, gives everything and takes nothing), then: लिंग (स्त्रीलिंग and
 * पुल्लिंग), words with प्र, doing words, leaves and their uses, facts about the neem, medicine plants, riddles,
 * planting a seed in a pot, and leaves of many shapes (the reading piece).
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch3-`. Test: __tests__/lineart/class4/hindi/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bananaLeaf,
  blackBird,
  cactus,
  coconutHalf,
  coconutLeaf,
  datun,
  factory,
  flowerPot,
  kachnarLeaf,
  mangoLeaf,
  mapSheet,
  neemLeaf,
  neemTree,
  papayaLeaf,
  parrot,
  peepalLeaf,
  semalLeaf,
  tamarindLeaf,
  toran,
  tulsi,
  wristwatch,
} from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { akshars, arrow, b, blocks, card, face, hi, lab, nth, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The birds named in the poem (page 28 asks for them). */
export const POEM_BIRDS = ['चिड़िया', 'कौआ', 'तोता'] as const;

/** What the neem gives, though it takes nothing. */
export const NEEM_GIVES = [
  { en: 'shade', hi: 'छाया' },
  { en: 'clean air', hi: 'शुद्ध हवा' },
  { en: 'medicine', hi: 'दवा' },
  { en: 'a home for birds', hi: 'पक्षियों का घर' },
] as const;

/** Is a doing word (in the present) for a female (ती) or a male (ता, ते) person or thing? */
export function genderOfVerb(word: string): 'स्त्रीलिंग' | 'पुल्लिंग' {
  const w = word.replace(/ (है|हैं)$/, '');
  if (w.endsWith('ती')) {
    return 'स्त्रीलिंग';
  }
  if (w.endsWith('ता') || w.endsWith('ते')) {
    return 'पुल्लिंग';
  }
  throw new Error(`Cannot tell the gender of ${word}`);
}

/** Doing words in the poem that end in ता: they show that नीम is पुल्लिंग. */
export const NEEM_VERBS = ['लहराता', 'हँसता', 'जताता', 'भगाता', 'बनाता', 'सिखाता'] as const;

/** Sentences like the page 30 ones, as subject, object and doing word. */
export const GENDER_SENTENCES = [
  { who: 'लड़की', what: 'पुस्तक', verb: 'पढ़ती है' },
  { who: 'लड़का', what: 'पुस्तक', verb: 'पढ़ता है' },
  { who: 'मनीषा', what: 'पतंग', verb: 'उड़ाती है' },
  { who: 'अरविंद', what: 'झूला', verb: 'झूलता है' },
] as const;

/** Fruit and vegetables like those in the page 31 basket, by gender. */
export const BASKET = {
  स्त्रीलिंग: ['लौकी', 'भिंडी', 'मिर्च', 'फूलगोभी', 'ककड़ी'],
  पुल्लिंग: ['सेब', 'आलू', 'बैंगन', 'संतरा', 'केला'],
} as const;

/** Words that begin with प्र, like प्रदूषित (page 31). */
export const PRA = 'प्र';
export const PRA_WORDS = ['प्रदूषित', 'प्रकाश', 'प्रणाम', 'प्रश्न', 'प्रसन्न'] as const;

/** Doing words to act out (page 32). */
export const ACTIONS = [
  { word: 'लहराना', en: 'to sway', hi: 'हवा में झूमना' },
  { word: 'हँसना', en: 'to laugh', hi: 'खुश होकर हँसना' },
  { word: 'भगाना', en: 'to chase away', hi: 'दूर करना' },
  { word: 'नेह जताना', en: 'to show love', hi: 'प्यार दिखाना' },
] as const;

/** Medicine plants (page 35). */
export const MEDICINE_PLANTS = ['नीम', 'तुलसी', 'आँवला', 'हल्दी', 'गिलोय'] as const;

/** The first riddle: गरी hides in पगरी, गगरी and नगरी. */
export const GARI = 'गरी';
export const GARI_WORDS = ['पगरी', 'गगरी', 'नगरी'] as const;
/** The riddle answers (page 36). */
export const RIDDLE_ANSWERS = ['गरी', 'हाथ घड़ी', 'मानचित्र', 'छाया'] as const;

/** Planting a seed in a pot (page 37), in order. */
export const PLANT_STEPS = [
  { en: 'make a hole in the pot’s bottom', hi: 'गमले की तली में छेद' },
  { en: 'cover the hole with pebbles', hi: 'छेद पर कंकड़ रखो' },
  { en: 'fill soil and manure', hi: 'मिट्टी और खाद भरो' },
  { en: 'sow a seed', hi: 'बीज बोओ' },
  { en: 'sprinkle a little water', hi: 'थोड़ा पानी छिड़को' },
] as const;

/** The elephant-ear leaf grows this many feet long (page 38). */
export const ELEPHANT_EAR_FEET = 6;
/** Leaves and what their shape is like (page 38). */
export const LEAF_SHAPES = [
  { leaf: 'पपीता', en: 'a star', hi: 'तारा' },
  { leaf: 'पीपल', en: 'a heart', hi: 'दिल' },
  { leaf: 'सेमल', en: 'a hand', hi: 'पंजा' },
  { leaf: 'कचनार', en: 'a camel’s foot', hi: 'ऊँट का पैर' },
  { leaf: 'नारियल', en: 'a paper fan', hi: 'कागज़ी पंखा' },
] as const;

const G = 196;

/** A neem tree standing at `x`. */
function neem(d: Draw, x: number, size = 70, start?: number): void {
  glyph(d, neemTree, { at: [x, G], size, standing: true, start });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const sways: Lesson = {
  id: 'c4-hindi-ch3-sways',
  section: 'poem',
  title: b('The happy neem', 'खुश रहने वाला नीम'),
  steps: [
    step(
      'sway',
      b('In the wind, the neem tree sways and bends this way and that: लहराता-बलखाता.', 'हवा में नीम का पेड़ इधर-उधर झूमता और लचकता है: लहराता-बलखाता।'),
      d => {
        ground(d);
        neem(d, 170, 80);
        [0, 1, 2].forEach(i => d.path([[24, 60 + i * 30], [44, 54 + i * 30], [64, 60 + i * 30]], { role: 'grid', stroke: 2, at: 0.4 + i * 0.2 }));
        lab(d, [170, 222], hi('नीम'), { size: 18, at: 1 });
      },
      ['tree'],
    ),
    step(
      'happy',
      b('All day it seems to laugh and sing. The neem is always cheerful (प्रसन्न).', 'दिन भर वह हँसता-गाता लगता है। नीम हमेशा प्रसन्न रहता है।'),
      d => {
        ground(d);
        neem(d, 110, 70);
        face(d, [250, 80], 30, 1, { at: 0.6 });
      },
      ['laugh', 'happy'],
      {
        question: b('“The neem is happy all day.” Which word means happy?', '“नीम दिन भर खुश रहता है।” खुश के लिए कौन-सा शब्द?'),
        options: [hi('प्रसन्न'), hi('प्रदूषित'), hi('कड़वा')],
        answer: 0,
        why: b('प्रसन्न means happy.', 'प्रसन्न यानी खुश।'),
      },
    ),
  ],
};

const birds: Lesson = {
  id: 'c4-hindi-ch3-birds',
  section: 'poem',
  title: b('The neem loves the birds', 'नीम का पक्षियों से नेह'),
  steps: [
    step(
      'birds',
      b(`Three birds come to the neem in the poem: ${POEM_BIRDS.join(', ')}.`, `कविता में तीन पक्षी नीम पर आते हैं: ${POEM_BIRDS.join(', ')}।`),
      d => {
        ground(d);
        neem(d, 160, 80);
        animal(d, 'bird', { at: [60, 120], scale: 0.7, start: 0.3 });
        glyph(d, blackBird(false), { at: [160, 40], size: 18, start: 0.6 });
        glyph(d, parrot, { at: [262, 120], size: 20, start: 0.9 });
        POEM_BIRDS.forEach((w, i) => lab(d, [nth([60, 230, 262], i), nth([160, 30, 166], i)], hi(w), { size: 16, at: 0.5 + i * 0.3 }));
      },
      ['sparrow', 'parrot'],
    ),
    step(
      'love',
      b('It shows them its love (नेह): shade to rest in, branches for their nests, and fruit to eat.', 'वह उनसे अपना नेह जताता है: आराम को छाया, घोंसले के लिए डालियाँ और खाने को फल।'),
      d => {
        ground(d);
        neem(d, 100, 80);
        card(d, [250, 60], 110, 30, b('shade', 'छाया'), { size: 15, at: 0.4 });
        card(d, [250, 110], 110, 30, b('nests', 'घोंसले'), { size: 15, at: 0.8 });
        card(d, [250, 160], 110, 30, b('fruit', 'फल'), { size: 15, at: 1.2 });
      },
      ['love', 'nest'],
      {
        question: b('In the poem, नेह means…', 'कविता में नेह का अर्थ है…'),
        options: [b('love', 'प्यार'), b('anger', 'गुस्सा'), b('rain', 'बारिश')],
        answer: 0,
        why: b('नेह means love and care (स्नेह).', 'नेह यानी प्यार और स्नेह।'),
      },
    ),
  ],
};

const doctor: Lesson = {
  id: 'c4-hindi-ch3-doctor',
  section: 'poem',
  title: b('Not a doctor, but it heals', 'डॉक्टर नहीं, फिर भी इलाज'),
  steps: [
    step(
      'doctor',
      b('The neem is not a doctor. Still, it helps drive away many illnesses (रोग).', 'नीम डॉक्टर नहीं है। फिर भी वह कई रोग दूर भगाने में मदद करता है।'),
      d => {
        glyph(d, neemLeaf, { at: [160, 90], size: 80 });
        card(d, [160, 190], 170, 34, b('drives away illness', 'रोग भगाए'), { size: 16, mark: true, at: 0.8 });
      },
      ['doctor', 'sickness', 'medicine'],
    ),
    step(
      'how',
      b('Bathing in water boiled with neem leaves is good for the skin. A soft neem twig cleans teeth: a दातुन.', 'नीम की पत्तियाँ उबले पानी से नहाना त्वचा के लिए अच्छा है। नीम की कोमल टहनी से दाँत साफ़ होते हैं: दातुन।'),
      d => {
        thing(d, 'pot', { at: [80, 130], size: 36 });
        glyph(d, neemLeaf, { at: [80, 66], size: 30, start: 0.3 });
        glyph(d, datun, { at: [230, 110], size: 50, start: 0.8 });
        lab(d, [230, 170], hi('दातुन'), { size: 18, at: 1.2 });
      },
      ['leaf'],
      {
        question: b('What do we call a neem twig used to clean teeth?', 'दाँत साफ़ करने वाली नीम की टहनी को क्या कहते हैं?'),
        options: [hi('दातुन'), hi('निबौरी'), hi('बंदनवार')],
        answer: 0,
        why: b('A दातुन is a twig for cleaning teeth.', 'दाँत साफ़ करने की टहनी को दातुन कहते हैं।'),
      },
    ),
  ],
};

const cleanAir: Lesson = {
  id: 'c4-hindi-ch3-clean-air',
  section: 'poem',
  title: b('Making the air clean', 'हवा को शुद्ध बनाना'),
  steps: [
    step(
      'smoke',
      b('Sometimes smoke from factories and vehicles makes the air dirty. Dirty air is प्रदूषित वायु.', 'कभी कारखानों और गाड़ियों के धुएँ से हवा गंदी हो जाती है। गंदी हवा को प्रदूषित वायु कहते हैं।'),
      d => {
        ground(d);
        glyph(d, factory, { at: [90, G], size: 60, standing: true });
        lab(d, [240, 90], hi('प्रदूषित वायु'), { size: 18, at: 0.8 });
      },
      ['smoke', 'factory', 'air'],
    ),
    step(
      'clean',
      b('Trees like the neem help make that air clean again. Clean air is शुद्ध वायु.', 'नीम जैसे पेड़ उस हवा को फिर से साफ़ करने में मदद करते हैं। साफ़ हवा को शुद्ध वायु कहते हैं।'),
      d => {
        ground(d);
        glyph(d, factory, { at: [56, G], size: 40, standing: true });
        neem(d, 170, 60, 0.3);
        arrow(d, [90, 100], [118, 110], { role: 'grid', stroke: 2.5, at: 0.6 });
        arrow(d, [222, 110], [254, 100], { role: 'primary', stroke: 2.5, at: 1 });
        lab(d, [280, 90], hi('शुद्ध'), { size: 18, role: 'primary', at: 1.2 });
      },
      ['pure', 'tree'],
      {
        question: b('What is प्रदूषित वायु?', 'प्रदूषित वायु क्या है?'),
        options: [b('dirty air', 'गंदी हवा'), b('cool air', 'ठंडी हवा'), b('fresh air', 'ताज़ी हवा')],
        answer: 0,
        why: b('प्रदूषित means dirty; वायु means air.', 'प्रदूषित यानी गंदी, वायु यानी हवा।'),
      },
    ),
  ],
};

const bitterSweet: Lesson = {
  id: 'c4-hindi-ch3-bitter-sweet',
  section: 'poem',
  title: b('Bitter outside, sweet inside', 'तन कड़वा, मन मीठा'),
  steps: [
    step(
      'bitter',
      b('Neem leaves taste bitter (कड़वा). Its body is bitter, all through.', 'नीम की पत्तियाँ कड़वी होती हैं। उसका तन कड़वा है।'),
      d => {
        glyph(d, neemLeaf, { at: [100, 100], size: 60 });
        face(d, [240, 100], 30, -1, { at: 0.6 });
        lab(d, [160, 200], hi('कड़वा'), { size: 22, at: 1 });
      },
      ['leaf'],
    ),
    step(
      'sweet',
      b('Yet it teaches us: even when things are bitter, keep your heart sweet (मीठा) and kind.', 'फिर भी वह हमें सिखाता है: बातें कड़वी हों, तब भी मन मीठा और दयालु रखो।'),
      d => {
        ground(d);
        neem(d, 80, 60);
        front(d, { at: [200, G], pose: 'wave', look: 'girl', height: 100, start: 0.4 });
        front(d, { at: [270, G], pose: 'wave', look: 'boy', height: 96, start: 0.6 });
        lab(d, [236, 50], hi('मन मीठा'), { size: 20, role: 'primary', at: 1 });
      },
      ['sweet', 'bitter'],
      {
        question: b('What does the neem teach us?', 'नीम हमें क्या सिखाता है?'),
        options: [b('keep a sweet heart', 'मन मीठा रखना'), b('eat bitter food', 'कड़वा खाना'), b('stay angry', 'गुस्सा रहना')],
        answer: 0,
        why: b('Bitter on the outside, sweet in the heart.', 'तन कड़वा, पर मन मीठा।'),
      },
    ),
  ],
};

const gives: Lesson = {
  id: 'c4-hindi-ch3-gives',
  section: 'poem',
  title: b('It gives and gives', 'देता ही देता'),
  steps: [
    step(
      'swing',
      b('When the wind blows, the neem swings and cheers everyone up. Children swing from its branches.', 'हवा चले तो नीम झूमकर सबका मन बहलाता है। बच्चे उसकी डाल पर झूला झूलते हैं।'),
      d => {
        ground(d);
        neem(d, 140, 90);
        d.line([196, 118], [196, 164], { stroke: 2, at: 0.4 });
        d.line([244, 118], [244, 164], { stroke: 2, at: 0.4 });
        d.line([190, 164], [250, 164], { stroke: 4, at: 0.4 });
        person(d, { at: [220, 180], pose: 'sit', look: 'girl', height: 66, start: 0.6 });
      },
      ['tree', 'swing'],
    ),
    step(
      'gives',
      b(`It takes nothing from anyone, yet gives so much: ${NEEM_GIVES.map(g => g.en).join(', ')}.`, `वह किसी से कुछ नहीं लेता, पर कितना देता है: ${NEEM_GIVES.map(g => g.hi).join(', ')}।`),
      d => {
        ground(d);
        neem(d, 70, 64);
        NEEM_GIVES.forEach((g, i) => card(d, [230, 40 + i * 40], 150, 30, b(g.en, g.hi), { size: 14, at: 0.4 + i * 0.4 }));
      },
      ['tree'],
      {
        question: b('What does the neem take from us?', 'नीम हमसे क्या लेता है?'),
        options: [b('nothing', 'कुछ नहीं'), b('water every hour', 'हर घंटे पानी'), b('a lot of care', 'बहुत देखभाल')],
        answer: 0,
        why: b('It gives a lot but asks for nothing.', 'वह बहुत देता है, पर कुछ नहीं माँगता।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const gender: Lesson = {
  id: 'c4-hindi-ch3-gender',
  section: 'words',
  title: b('लिंग: स्त्रीलिंग and पुल्लिंग', 'लिंग: स्त्रीलिंग और पुल्लिंग'),
  steps: [
    step(
      'girl-boy',
      b('लड़की पुस्तक पढ़ती है. लड़का पुस्तक पढ़ता है. For the girl: पढ़ती. For the boy: पढ़ता. The change comes from लिंग.', 'लड़की के लिए पढ़ती, लड़के के लिए पढ़ता। यह बदलाव लिंग के कारण है।'),
      d => {
        ground(d);
        person(d, { at: [80, G], pose: 'hold', look: 'girl', height: 100, holding: 'book' });
        person(d, { at: [240, G], pose: 'hold', look: 'boy', height: 100, holding: 'book', facing: 'left', start: 0.4 });
        card(d, [80, 50], 100, 32, hi('पढ़ती'), { size: 18, mark: true, at: 0.8 });
        card(d, [240, 50], 100, 32, hi('पढ़ता'), { size: 18, mark: true, at: 1.2 });
      },
      ['book', 'read'],
    ),
    step(
      'names',
      b('A word for a female is स्त्रीलिंग; for a male, पुल्लिंग. Things have it too: इमली खट्टी, टमाटर खट्टा.', 'स्त्री के लिए शब्द स्त्रीलिंग, पुरुष के लिए पुल्लिंग। चीज़ों का भी लिंग होता है: इमली खट्टी, टमाटर खट्टा।'),
      d => {
        card(d, [86, 40], 130, 32, hi('स्त्रीलिंग'), { size: 16 });
        card(d, [234, 40], 130, 32, hi('पुल्लिंग'), { size: 16, at: 0.3 });
        lab(d, [86, 100], hi('इमली खट्टी'), { size: 18, at: 0.8 });
        lab(d, [234, 100], hi('टमाटर खट्टा'), { size: 18, at: 1 });
        lab(d, [86, 150], hi('माँ गाती है'), { size: 16, at: 1.4 });
        lab(d, [234, 150], hi('पिताजी गाते हैं'), { size: 16, at: 1.6 });
      },
      ['tamarind', 'gender'],
    ),
    step(
      'neem',
      b(`नीम is पुल्लिंग. The poem uses ${NEEM_VERBS.slice(0, 3).join(', ')}: all end in ता.`, `नीम पुल्लिंग है। कविता में ${NEEM_VERBS.slice(0, 3).join(', ')} आए हैं: सबके अंत में ता है।`),
      d => {
        NEEM_VERBS.slice(0, 3).forEach((w, i) => blocks(d, [160, 40 + i * 52], w, { w: 44, h: 40, size: 20, mark: [akshars(w).length - 1], at: 0.3 + i * 0.4 }));
        lab(d, [160, 210], hi('नीम: पुल्लिंग'), { size: 18, role: 'primary', at: 1.6 });
      },
      [],
      {
        question: b('मनीषा पतंग ___ है. Which word fits?', 'मनीषा पतंग ___ है। कौन-सा शब्द ठीक है?'),
        options: [hi('उड़ाती'), hi('उड़ाता'), hi('उड़ाते')],
        answer: 0,
        why: b('मनीषा is a girl: उड़ाती (ती).', 'मनीषा लड़की है: उड़ाती (ती)।'),
      },
    ),
  ],
};

const basket: Lesson = {
  id: 'c4-hindi-ch3-basket',
  section: 'words',
  title: b('Gender in the vegetable basket', 'टोकरी में लिंग'),
  steps: [
    step(
      'sort',
      b(`स्त्रीलिंग: ${BASKET.स्त्रीलिंग.slice(0, 3).join(', ')}. पुल्लिंग: ${BASKET.पुल्लिंग.slice(0, 3).join(', ')}.`, `स्त्रीलिंग: ${BASKET.स्त्रीलिंग.slice(0, 3).join(', ')}। पुल्लिंग: ${BASKET.पुल्लिंग.slice(0, 3).join(', ')}।`),
      d => {
        thing(d, 'basket', { at: [86, 170], size: 30 });
        thing(d, 'basket', { at: [234, 170], size: 30, start: 0.3 });
        lab(d, [86, 36], hi('स्त्रीलिंग'), { size: 16 });
        lab(d, [234, 36], hi('पुल्लिंग'), { size: 16, at: 0.3 });
        BASKET.स्त्रीलिंग.slice(0, 3).forEach((w, i) => lab(d, [86, 66 + i * 24], hi(w), { size: 15, at: 0.6 + i * 0.2 }));
        BASKET.पुल्लिंग.slice(0, 3).forEach((w, i) => lab(d, [234, 66 + i * 24], hi(w), { size: 15, at: 1.2 + i * 0.2 }));
      },
      ['vegetables', 'gender'],
    ),
    step(
      'test',
      b('Test it with a describing word: भिंडी ताज़ी है (स्त्रीलिंग). आलू ताज़ा है (पुल्लिंग).', 'विशेषता वाले शब्द से परखो: भिंडी ताज़ी है (स्त्रीलिंग)। आलू ताज़ा है (पुल्लिंग)।'),
      d => {
        card(d, [86, 80], 130, 36, hi('भिंडी ताज़ी है'), { size: 16 });
        card(d, [234, 80], 130, 36, hi('आलू ताज़ा है'), { size: 16, at: 0.5 });
        lab(d, [86, 150], hi('ी'), { size: 30, role: 'primary', at: 1 });
        lab(d, [234, 150], hi('ा'), { size: 30, role: 'primary', at: 1.2 });
      },
      [],
      {
        question: b('Which one is स्त्रीलिंग?', 'इनमें से स्त्रीलिंग कौन-सा है?'),
        options: [hi('लौकी'), hi('आलू'), hi('सेब')],
        answer: 0,
        why: b('We say लौकी ताज़ी है.', 'हम कहते हैं: लौकी ताज़ी है।'),
      },
    ),
  ],
};

const pra: Lesson = {
  id: 'c4-hindi-ch3-pra',
  section: 'words',
  title: b('Words with प्र', 'प्र वाले शब्द'),
  steps: [
    step(
      'letters',
      b('प्रदूषित begins with प्र. In प्र, a small र joins प: प + ् + र = प्र.', 'प्रदूषित की शुरुआत प्र से होती है। प्र में प के साथ छोटा र जुड़ा है: प + ् + र = प्र।'),
      d => {
        card(d, [60, 70], 46, 46, hi('प'), { size: 26 });
        lab(d, [96, 78], '+', { size: 22 });
        card(d, [132, 70], 46, 46, hi('र'), { size: 26, at: 0.3 });
        arrow(d, [164, 70], [196, 70], { role: 'accent', stroke: 3, at: 0.6 });
        card(d, [240, 70], 60, 56, hi(PRA), { size: 32, mark: true, at: 0.8 });
        blocks(d, [160, 170], 'प्रदूषित', { w: 50, h: 44, size: 22, mark: [0], at: 1.2 });
      },
      [],
    ),
    step(
      'words',
      b(`More words with प्र: ${PRA_WORDS.slice(1).join(', ')}.`, `प्र वाले और शब्द: ${PRA_WORDS.slice(1).join(', ')}।`),
      d => {
        PRA_WORDS.slice(1).forEach((w, i) => {
          const at: Pt = [nth([86, 234, 86, 234], i), nth([70, 70, 150, 150], i)];
          blocks(d, at, w, { w: 40, h: 40, size: 20, mark: [0], at: 0.3 + i * 0.4 });
        });
      },
      [],
      {
        question: b('Which word begins with प्र?', 'कौन-सा शब्द प्र से शुरू होता है?'),
        options: [hi('प्रकाश'), hi('पकाना'), hi('परी')],
        answer: 0,
        why: b('प्रकाश starts with प्र; the others start with प.', 'प्रकाश प्र से शुरू होता है, बाकी प से।'),
      },
    ),
  ],
};

const actions: Lesson = {
  id: 'c4-hindi-ch3-actions',
  section: 'words',
  title: b('Doing words from the poem', 'कविता के क्रिया शब्द'),
  steps: [
    step(
      'show',
      b('The poem has many doing words (क्रिया). Act them out: लहराना (sway), हँसना (laugh).', 'कविता में कई क्रिया शब्द हैं। करके दिखाओ: लहराना, हँसना।'),
      d => {
        ground(d);
        front(d, { at: [90, G], pose: 'sideBend', look: 'girl', height: 110 });
        face(d, [230, 120], 36, 1, { at: 0.6 });
        lab(d, [90, 40], hi('लहराना'), { size: 18, at: 0.3 });
        lab(d, [230, 50], hi('हँसना'), { size: 18, at: 0.8 });
      },
      ['laugh'],
    ),
    step(
      'more',
      b('भगाना: to chase away. नेह जताना: to show love, like a hug.', 'भगाना: दूर करना। नेह जताना: प्यार दिखाना, जैसे गले लगाना।'),
      d => {
        ground(d);
        person(d, { at: [60, G], pose: 'push', look: 'boy', height: 100 });
        animal(d, 'hen', { at: [120, G], scale: 0.5, start: 0.4, move: { at: 0.6, dur: 1, translate: [24, 0] } });
        front(d, { at: [220, G], pose: 'armsOut', look: 'woman', height: 110, start: 0.6 });
        front(d, { at: [270, G], pose: 'armsUp', look: 'girl', height: 70, start: 0.8 });
        lab(d, [90, 40], hi('भगाना'), { size: 18, at: 0.3 });
        lab(d, [244, 40], hi('नेह जताना'), { size: 18, at: 1 });
      },
      ['love', 'hug'],
      {
        question: b('Which one is a doing word (क्रिया)?', 'इनमें क्रिया शब्द कौन-सा है?'),
        options: [hi('लहराना'), hi('नीम'), hi('कड़वा')],
        answer: 0,
        why: b('लहराना tells us what someone does.', 'लहराना बताता है कि कोई क्या करता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Trees and leaves.

const leaves: Lesson = {
  id: 'c4-hindi-ch3-leaves',
  section: 'trees',
  title: b('Leaves and their uses', 'पत्तियाँ और उनके काम'),
  steps: [
    step(
      'mango',
      b('आम leaves are long and pointed. On happy days we string them over the door: a बंदनवार.', 'आम की पत्तियाँ लंबी और नुकीली होती हैं। खुशी के दिन इन्हें दरवाज़े पर बाँधते हैं: बंदनवार।'),
      d => {
        glyph(d, mangoLeaf, { at: [80, 80], size: 50 });
        lab(d, [80, 130], hi('आम'), { size: 18 });
        d.rect([170, 50], [290, 210], { stroke: 3, at: 0.4 });
        glyph(d, toran, { at: [230, 84], size: 56, start: 0.8 });
        lab(d, [230, 190], hi('बंदनवार'), { size: 16, at: 1.2 });
      },
      ['mango', 'leaf'],
    ),
    step(
      'others',
      b('केला leaves are huge. तुलसी leaves are small and round. A leaf’s shape and size tell you its plant.', 'केले के पत्ते बहुत बड़े होते हैं। तुलसी की पत्तियाँ छोटी और गोल। आकार देखकर पौधा पहचानो।'),
      d => {
        ground(d);
        glyph(d, bananaLeaf, { at: [100, 100], size: 70 });
        glyph(d, tulsi, { at: [240, G], size: 50, standing: true, start: 0.5 });
        lab(d, [100, 160], hi('केला'), { size: 18 });
        lab(d, [240, 222], hi('तुलसी'), { size: 18, at: 0.6 });
      },
      ['leaf', 'banana'],
      {
        question: b('Which leaves are strung into a बंदनवार?', 'बंदनवार किसकी पत्तियों से बनता है?'),
        options: [hi('आम'), hi('तुलसी'), hi('धनिया')],
        answer: 0,
        why: b('Mango leaves are hung over doors on happy days.', 'खुशी के दिन आम की पत्तियाँ दरवाज़े पर लगाते हैं।'),
      },
    ),
  ],
};

const neemFacts: Lesson = {
  id: 'c4-hindi-ch3-neem-facts',
  section: 'trees',
  title: b('I am the neem', 'मैं नीम हूँ'),
  steps: [
    step(
      'leaf',
      b('My leaves are thin and pointed. Their edges have teeth like a saw. They taste bitter.', 'मेरी पत्तियाँ पतली और नुकीली हैं। किनारे आरी जैसे दाँतेदार हैं। स्वाद कड़वा है।'),
      d => {
        glyph(d, neemLeaf, { at: [160, 110], size: 100 });
      },
      ['leaf'],
    ),
    step(
      'uses',
      b('Every part of me is useful. My fruit is called निबौरी. My dry leaves are kept with grain and clothes to keep insects away.', 'मेरा हर भाग काम का है। मेरे फल को निबौरी कहते हैं। सूखी पत्तियाँ अनाज और कपड़ों में रखते हैं, ताकि कीड़े न लगें।'),
      d => {
        xs(4, 20, 80).forEach((x, i) => d.circle([x, 90 + (i % 2) * 12], 7, { role: 'primary', stroke: 2.5, at: 0.3 + i * 0.1 }));
        lab(d, [80, 140], hi('निबौरी'), { size: 18, at: 0.8 });
        thing(d, 'bowl', { at: [234, 110], size: 40, start: 1 });
        glyph(d, neemLeaf, { at: [234, 80], size: 24, start: 1.3 });
        lab(d, [234, 160], b('in the grain', 'अनाज में'), { size: 15, at: 1.5 });
      },
      ['insect', 'seed'],
    ),
    step(
      'medicine',
      b(`So the neem is a medicine tree (औषधीय वृक्ष). Others: ${MEDICINE_PLANTS.slice(1).join(', ')}.`, `इसीलिए नीम को औषधीय वृक्ष कहते हैं। और भी हैं: ${MEDICINE_PLANTS.slice(1).join(', ')}।`),
      d => {
        ground(d);
        neem(d, 70, 60);
        glyph(d, tulsi, { at: [170, G], size: 40, standing: true, start: 0.4 });
        lab(d, [170, 100], hi('तुलसी'), { size: 16, at: 0.6 });
        MEDICINE_PLANTS.slice(2).forEach((w, i) => lab(d, [264, 80 + i * 32], hi(w), { size: 16, at: 0.9 + i * 0.2 }));
      },
      ['tree', 'medicine'],
      {
        question: b('What is the neem’s fruit called?', 'नीम के फल को क्या कहते हैं?'),
        options: [hi('निबौरी'), hi('दातुन'), hi('गरी')],
        answer: 0,
        why: b('Neem fruit is called निबौरी.', 'नीम के फल को निबौरी कहते हैं।'),
      },
    ),
  ],
};

const leafShapes: Lesson = {
  id: 'c4-hindi-ch3-leaf-shapes',
  section: 'trees',
  title: b('Leaves of many shapes', 'भाँति-भाँति की पत्तियाँ'),
  steps: [
    step(
      'big-small',
      b(`हाथीकान leaves grow up to ${ELEPHANT_EAR_FEET} feet long, longer than most people are tall. इमली leaflets are tinier than your little fingernail.`, `हाथीकान के पत्ते ${ELEPHANT_EAR_FEET} फ़ीट तक लंबे होते हैं। इमली की पत्तियाँ छोटी उँगली के नाखून से भी छोटी।`),
      d => {
        ground(d);
        d.path([[70, G], [70, 110]], { role: 'primary', stroke: 3 });
        d.poly([[70, 110], [30, 66], [56, 26], [100, 30], [120, 74]], { role: 'primary', stroke: 3, fill: 'tint' });
        person(d, { at: [140, G], pose: 'stand', look: 'boy', height: 110, start: 0.3 });
        lab(d, [70, 222], hi('हाथीकान'), { size: 15, at: 0.6 });
        glyph(d, tamarindLeaf, { at: [250, 120], size: 50, start: 0.9 });
        lab(d, [250, 170], hi('इमली'), { size: 16, at: 1.2 });
      },
      ['tamarind', 'leaf'],
    ),
    step(
      'shapes',
      b('Some leaves look like things: पपीता like a star, पीपल like a heart, सेमल like a hand, कचनार like a camel’s foot.', 'कुछ पत्तियाँ चीज़ों जैसी दिखती हैं: पपीता तारे जैसी, पीपल दिल जैसी, सेमल पंजे जैसी, कचनार ऊँट के पैर जैसी।'),
      d => {
        [papayaLeaf, peepalLeaf, semalLeaf, kachnarLeaf].forEach((leaf, i) => {
          const x = 46 + i * 76;
          const s = nth(LEAF_SHAPES, i);
          glyph(d, leaf, { at: [x, 90], size: 30, start: 0.2 + i * 0.4 });
          lab(d, [x, 150], hi(s.leaf), { size: 16, at: 0.3 + i * 0.4 });
          lab(d, [x, 176], b(s.en, s.hi), { size: 12, role: 'primary', at: 0.4 + i * 0.4 });
        });
      },
      ['leaf'],
    ),
    step(
      'more',
      b('नारियल leaves look like a paper fan. नागफनी is thorny and needs little water. We eat food on केला leaves.', 'नारियल की पत्तियाँ कागज़ी पंखे जैसी। नागफनी काँटेदार, कम पानी वाली। केले के पत्ते पर खाना खाते हैं।'),
      d => {
        ground(d);
        glyph(d, coconutLeaf, { at: [60, 100], size: 44 });
        glyph(d, cactus, { at: [160, G], size: 50, standing: true, start: 0.4 });
        glyph(d, bananaLeaf, { at: [260, 120], size: 46, start: 0.8 });
        thing(d, 'food', { at: [260, 116], size: 12, start: 1 });
        lab(d, [60, 170], hi('नारियल'), { size: 15 });
        lab(d, [160, 222], hi('नागफनी'), { size: 15, at: 0.4 });
        lab(d, [260, 170], hi('केला'), { size: 15, at: 0.8 });
      },
      ['leaf', 'coconut'],
      {
        question: b('Which leaf is shaped like a heart?', 'किसकी पत्ती दिल जैसी होती है?'),
        options: [hi('पीपल'), hi('पपीता'), hi('इमली')],
        answer: 0,
        why: b('Peepal leaves are heart-shaped with a long tip.', 'पीपल की पत्ती दिल जैसी होती है, लंबी नोक वाली।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const riddles: Lesson = {
  id: 'c4-hindi-ch3-riddles',
  section: 'more',
  title: b('Guess and you know (riddles)', 'बूझो तो जानें'),
  steps: [
    step(
      'gari',
      b(`Find a word hidden in पगरी, गगरी and नगरी. You eat it raw or ripe, and its oil goes on hair. It is ${GARI} (coconut)!`, `पगरी, गगरी, नगरी में छिपा शब्द ढूँढ़ो। उसे कच्चा-पक्का खाते हैं, उसका तेल बालों में लगाते हैं। वह है ${GARI}!`),
      d => {
        GARI_WORDS.forEach((w, i) => blocks(d, [100, 44 + i * 52], w, { w: 40, h: 40, size: 20, mark: [1, 2], at: 0.3 + i * 0.4 }));
        glyph(d, coconutHalf, { at: [240, 100], size: 50, start: 1.4 });
        lab(d, [240, 170], hi(GARI), { size: 20, at: 1.6 });
      },
      ['coconut'],
    ),
    step(
      'watch-map',
      b('It cannot run away, yet people tie it on: a हाथ घड़ी (watch). Rivers and seas, but no cars: a मानचित्र (map).', 'वह भाग नहीं सकती, फिर भी लोग उसे बाँधते हैं: हाथ घड़ी। नदी, समुद्र हैं, पर गाड़ियाँ नहीं: मानचित्र।'),
      d => {
        glyph(d, wristwatch, { at: [90, 100], size: 50 });
        glyph(d, mapSheet, { at: [230, 100], size: 60, start: 0.6 });
        lab(d, [90, 180], hi('हाथ घड़ी'), { size: 18, at: 0.3 });
        lab(d, [230, 180], hi('मानचित्र'), { size: 18, at: 0.9 });
      },
      ['clock', 'map'],
    ),
    step(
      'shadow',
      b('You can see it, but you can never touch it. It is छाया (shadow).', 'उसे देख सकते हो, पर छू नहीं सकते। वह है छाया।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [50, 50], size: 20 });
        person(d, { at: [120, G], pose: 'stand', look: 'girl', height: 110 });
        d.poly([[112, G], [130, G], [292, 220], [252, 230]], { role: 'grid', fill: 'ink', fillOpacity: 0.3, stroke: 1.5, at: 0.6 });
        lab(d, [240, 160], hi('छाया'), { size: 20, at: 1 });
      },
      [],
      {
        question: b('Which word hides inside पगरी, गगरी and नगरी?', 'पगरी, गगरी और नगरी में कौन-सा शब्द छिपा है?'),
        options: [hi(GARI), hi('नग'), hi('पग')],
        answer: 0,
        why: b('All three end in गरी.', 'तीनों के अंत में गरी है।'),
      },
    ),
  ],
};

const myPlant: Lesson = {
  id: 'c4-hindi-ch3-my-plant',
  section: 'more',
  title: b('My own plant', 'मेरा पौधा'),
  steps: [
    step(
      'pot',
      b('Take a pot. With an elder’s help, make a hole in its bottom so extra water can drain. Cover the hole with pebbles.', 'एक गमला लो। बड़ों की मदद से उसकी तली में छेद करो, ताकि फ़ालतू पानी निकले। छेद पर कंकड़ रखो।'),
      d => {
        ground(d);
        glyph(d, flowerPot, { at: [160, G], size: 70, standing: true });
        d.circle([160, 190], 5, { role: 'accent', fill: 'accent', at: 0.6 });
        xs(3, 14, 160).forEach((x, i) => d.circle([x, 178], 6, { stroke: 2, at: 1 + i * 0.15 }));
        lab(d, [260, 120], hi('गमला'), { size: 18, at: 0.3 });
      },
      ['water'],
    ),
    step(
      'sow',
      b('Fill it with crumbly soil mixed with manure. Sow a seed and sprinkle a little water.', 'उसमें खाद मिली भुरभुरी मिट्टी भरो। बीज बोओ और थोड़ा-सा पानी छिड़को।'),
      d => {
        ground(d);
        glyph(d, flowerPot, { at: [130, G], size: 60, standing: true });
        d.path([[96, 126], [164, 126]], { stroke: 2, dash: true });
        thing(d, 'seed', { at: [130, 40], size: 10, start: 0.4, move: { at: 0.6, dur: 0.6, translate: [0, 80] } });
        thing(d, 'bucket', { at: [256, 70], size: 26, start: 1 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [206 - i * 14, 96 + i * 8], size: 6, start: 1.3 + i * 0.1 }));
      },
      ['seed', 'water'],
    ),
    step(
      'watch',
      b('Look at it every day. One day the seed sprouts, and you can watch your plant grow!', 'रोज़ उसे देखो। एक दिन बीज अंकुरित होगा, और तुम अपना पौधा बढ़ता देखोगे!'),
      d => {
        ground(d);
        glyph(d, flowerPot, { at: [160, G], size: 56, standing: true });
        thing(d, 'plant', { at: [160, 114], size: 30, start: 0.5 });
        thing(d, 'sun', { at: [270, 50], size: 18 });
      },
      ['grow', 'seed'],
      {
        question: b('Why do we make a hole in the pot’s bottom?', 'गमले की तली में छेद क्यों करते हैं?'),
        options: [b('so extra water can drain', 'ताकि फ़ालतू पानी निकले'), b('so the seed can fall out', 'ताकि बीज गिर जाए'), b('to make it light', 'ताकि गमला हल्का हो')],
        answer: 0,
        why: b('Too much water would harm the plant.', 'ज़्यादा पानी पौधे को नुकसान पहुँचाता है।'),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 3,
  topicId: 'class4.hindi.3',
  title: chapterTitle(4, 'hindi', 3),
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '3' },
    { id: 'words', title: b('Language', 'भाषा की बात'), ref: '3' },
    { id: 'trees', title: b('Trees and leaves', 'पेड़ और पत्तियाँ'), ref: '3' },
    { id: 'more', title: b('Riddles and my plant', 'पहेलियाँ और मेरा पौधा'), ref: '3' },
  ],
  lessons: [sways, birds, doctor, cleanAir, bitterSweet, gives, gender, basket, pra, actions, leaves, neemFacts, leafShapes, riddles, myPlant],
};
