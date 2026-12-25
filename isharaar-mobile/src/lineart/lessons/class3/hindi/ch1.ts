/**
 * Picture lessons for Class 3 Hindi, chapter 1: Learn (सीखो). Book: Veena, chve101.pdf.
 * The poem by श्रीनाथ सिंह (its meaning, retold in our own words: what we learn from flowers, trees, wind, milk and
 * water, the sun, a creeper, a lamp, the earth, a stream and smoke), its new words, the word pairs हँसना/हँसाना,
 * words starting with स and प, the letters ड़ and ढ़, and the two riddles.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch1-`. Test: __tests__/lineart/class3/hindi/chapter1.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bentTree, flyingBird, gulabJamun, jamunFruit, mixGlass, rat, rose, smoke, vineTree, wave } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, card, face, hasLetter, hi, lab, letterTile, nth, xs } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { wind } from '@/lineart/gen/hindi/ch11-arms';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who teaches what in the poem, in the poem's order (our short wording of each idea). */
export const TEACHERS = [
  { who: 'फूल', what: 'हँसना' },
  { who: 'भौंरा', what: 'गाना' },
  { who: 'तरु', what: 'शीश झुकाना' },
  { who: 'हवा', what: 'कोमल भाव' },
  { who: 'दूध-पानी', what: 'मिलना-मिलाना' },
  { who: 'सूरज', what: 'जगना-जगाना' },
  { who: 'लता', what: 'गले लगाना' },
  { who: 'दीपक', what: 'अँधेरा हरना' },
  { who: 'पृथ्वी', what: 'सेवा करना' },
  { who: 'जलधारा', what: 'आगे बढ़ना' },
  { who: 'धुआँ', what: 'ऊँचे चढ़ना' },
] as const;
export type Teacher = (typeof TEACHERS)[number]['who'];

/** What a teacher in the poem teaches. */
export function lessonOf(who: Teacher): string {
  const t = TEACHERS.find(x => x.who === who);
  if (!t) {
    throw new Error(`${who} is not in the poem`);
  }
  return t.what;
}

/** The word list of page 6: word and meaning. */
export const MEANINGS = [
  ['तरु', 'पेड़'],
  ['शीश', 'सिर'],
  ['पृथ्वी', 'धरती'],
  ['हरना', 'दूर करना'],
  ['पथ', 'रास्ता'],
] as const;

/** Doing it yourself, and making someone else do it (page 6: मिलना और मिलाना, हँसना और हँसाना, खाना और खिलाना). */
export const CAUSATIVE = [
  ['हँसना', 'हँसाना'],
  ['खाना', 'खिलाना'],
  ['मिलना', 'मिलाना'],
  ['जगना', 'जगाना'],
] as const;

/** Poem words that begin with स and with प (page 7). */
export const SA_WORDS = ['सीखो', 'सूरज', 'सबको', 'सेवा'] as const;
export const PA_WORDS = ['पानी', 'पेड़ों', 'पृथ्वी', 'पथ'] as const;

/** The book's ड़ / ढ़ table (page 7): each pair has one word with ड़ and one with ढ़. */
export const RA = 'ड़';
export const RHA = 'ढ़';
export const RA_RHA_PAIRS = [
  ['पड़ा', 'पढ़ा'],
  ['बड़ा', 'बढ़ा'],
  ['अड़ना', 'बढ़ना'],
  ['उड़ना', 'पढ़ना'],
  ['कड़ाई', 'कढ़ाई'],
  ['लड़ाई', 'चढ़ाई'],
] as const;

/** The riddles (page 8). */
export const SWEET_RIDDLE = { flower: 'गुलाब', fruit: 'जामुन', answer: 'गुलाब जामुन' } as const;
export const ANIMAL_RIDDLE = 'चूहा';

const G = 196;

/** A word card whose first akshar block is marked. */
function firstMarked(d: Draw, at: Pt, word: string, o: { at?: number } = {}): void {
  blocks(d, at, word, { w: 40, h: 36, size: 20, mark: [0], ...o });
}

const smile: Lesson = {
  id: 'c3-hindi-ch1-smile',
  section: 'poem',
  title: b('Learn from flowers and bees', 'फूलों और भौंरों से सीखो'),
  steps: [
    step(
      'flowers',
      b('A poem by श्रीनाथ सिंह. Look: the फूल are open and bright, as if they smile. Learn to smile (हँसना) from them.', 'श्रीनाथ सिंह की कविता। देखो: फूल खिले हुए हैं, मानो मुस्कुरा रहे हों। इनसे हँसना सीखो।'),
      d => {
        xs(3, 70, 130).forEach((x, i) => thing(d, 'flower', { at: [x, 150], size: 34, start: i * 0.3 }));
        d.after(1.2);
        face(d, [262, 100], 28, 1, { role: 'accent', stroke: 3 });
        lab(d, [262, 152], hi('हँसना'), { size: 20, role: 'primary' });
        ground(d);
      },
      ['flower', 'laugh'],
    ),
    step(
      'bee',
      b('A भौंरा (a big bee) goes from flower to flower all day. The poem says: learn to sing (गाना) from it.', 'भौंरा दिन भर एक फूल से दूसरे फूल पर जाता है। कविता कहती है: इससे गाना सीखो।'),
      d => {
        thing(d, 'flower', { at: [80, 150], size: 32 });
        thing(d, 'flower', { at: [240, 150], size: 32 });
        glyph(d, bee, { at: [90, 92], size: 22, move: { at: 0.6, dur: 2, translate: [140, 0] } });
        lab(d, [160, 60], hi('भौंरा'), { size: 20, at: 0.4 });
        ground(d);
      },
      ['flower'],
      {
        question: b('In the poem, what do we learn from फूल?', 'कविता के अनुसार फूलों से क्या सीखें?'),
        options: [hi('हँसना'), hi('रोना'), hi('सोना')],
        answer: 0,
        why: b('Open flowers look as if they smile, so we learn हँसना.', 'खिले फूल मुस्कुराते-से लगते हैं, इसलिए उनसे हँसना सीखें।'),
      },
    ),
  ],
};

const bow: Lesson = {
  id: 'c3-hindi-ch1-bow',
  section: 'poem',
  title: b('Bend like the branches', 'डालियों की तरह झुको'),
  steps: [
    step(
      'heavy',
      b('Look at this तरु (tree). Its branches are full of fruit, so they bend down low.', 'इस तरु (पेड़) को देखो। फलों से लदी डालियाँ नीचे झुक गई हैं।'),
      d => {
        glyph(d, bentTree, { at: [160, G], size: 80, standing: true });
        d.after(0.8);
        card(d, [262, 60], 76, 32, hi('तरु = पेड़'), { size: 16 });
        ground(d);
      },
      ['tree', 'branch'],
    ),
    step(
      'bow',
      b('The poem says: learn from them to bow your शीश (head). Be polite. Never be proud.', 'कविता कहती है: इनसे शीश (सिर) झुकाना सीखो। यानी विनम्र रहो, घमंड मत करो।'),
      d => {
        glyph(d, bentTree, { at: [80, G], size: 54, standing: true });
        person(d, { at: [190, G], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        d.after(0.6);
        front(d, { at: [256, G], pose: 'namaste', look: 'girl', height: 90 });
        lab(d, [250, 64], hi('शीश झुकाना'), { size: 16, role: 'primary' });
        ground(d);
      },
      ['head', 'branch'],
      {
        question: b('What do the bent branches teach us?', 'झुकी डालियाँ हमें क्या सिखाती हैं?'),
        options: [hi('शीश झुकाना'), hi('ऊपर चढ़ना'), hi('तेज़ दौड़ना')],
        answer: 0,
        why: b('Branches full of fruit bend low: we learn to bow our head and be polite.', 'फलों से लदी डालियाँ झुकती हैं: हम भी सिर झुकाकर विनम्र रहें।'),
      },
    ),
  ],
};

const windWater: Lesson = {
  id: 'c3-hindi-ch1-wind-water',
  section: 'poem',
  title: b('Wind, milk and water', 'हवा, दूध और पानी'),
  steps: [
    step(
      'wind',
      b('हवा (the wind) never stops. Its soft gusts cool us. Learn from it to be gentle and to keep working.', 'हवा कभी नहीं रुकती। उसके हल्के झोंके ठंडक देते हैं। इससे कोमल रहना और काम करते रहना सीखो।'),
      d => {
        thing(d, 'tree', { at: [230, G], size: 46 });
        glyph(d, wind, { at: [90, 90], size: 40, every: 0.3 });
        lab(d, [90, 150], hi('हवा'), { size: 20, at: 1.2 });
        ground(d);
      },
      ['wind'],
    ),
    step(
      'mix',
      b('Pour दूध (milk) and पानी (water) together. They mix into one. Learn to get along, and to bring others together.', 'दूध और पानी साथ डालो तो दोनों घुल-मिल जाते हैं। इनसे मिलना और मिलाना सीखो।'),
      d => {
        thing(d, 'glass', { at: [60, 90], size: 26 });
        lab(d, [60, 140], hi('दूध'), { size: 18 });
        thing(d, 'glass', { at: [60, 172], size: 18 });
        lab(d, [104, 186], hi('पानी'), { size: 18 });
        d.after(0.6);
        arrow(d, [100, 96], [190, 120], { role: 'accent', stroke: 3 });
        arrow(d, [90, 170], [190, 136], { role: 'accent', stroke: 3 });
        d.after(0.6);
        glyph(d, mixGlass, { at: [240, 128], size: 40 });
        lab(d, [240, 196], hi('मिलना'), { size: 18, role: 'primary' });
      },
      ['milk', 'water', 'meet'],
      {
        question: b('What do दूध and पानी teach us?', 'दूध और पानी हमें क्या सिखाते हैं?'),
        options: [hi('मिलना और मिलाना'), hi('हँसना'), hi('शीश झुकाना')],
        answer: 0,
        why: b('Milk and water mix into one. We should also get along.', 'दूध और पानी घुल-मिल जाते हैं। हम भी मिल-जुलकर रहें।'),
      },
    ),
  ],
};

const sunLamp: Lesson = {
  id: 'c3-hindi-ch1-sun-lamp',
  section: 'poem',
  title: b('The sun and the lamp', 'सूरज और दीपक'),
  steps: [
    step(
      'sun',
      b('In the morning the सूरज rises. Its rays wake the birds and the people. Learn to wake up and to wake others.', 'सुबह सूरज उगता है। उसकी किरणें चिड़ियों और लोगों को जगा देती हैं। इससे जगना और जगाना सीखो।'),
      d => {
        thing(d, 'sun', { at: [160, 170], size: 30, move: { at: 0, dur: 1.6, translate: [0, -110] } });
        d.at(1.8);
        glyph(d, flyingBird, { at: [70, 70], size: 16 });
        glyph(d, flyingBird, { at: [100, 50], size: 12 });
        d.after(0.4);
        front(d, { at: [250, G], pose: 'armsUp', look: 'boy', height: 100 });
        lab(d, [250, 78], hi('जगना'), { size: 18, role: 'primary' });
        ground(d);
      },
      ['sun', 'morning', 'wake'],
    ),
    step(
      'lamp',
      b('At night a दीपक (lamp) burns. It takes away the dark, as much as it can.', 'रात में दीपक जलता है। जितना हो सके, वह अँधेरा दूर करता है।'),
      d => {
        d.rect([28, 24], [292, 188], { role: 'grid', fill: 'grid', fillOpacity: 0.35, stroke: 1 });
        thing(d, 'moon', { at: [258, 52], size: 16 });
        d.after(0.6);
        d.circle([160, 130], 60, { role: 'glow', fill: 'glow', fillOpacity: 0.6, noStroke: true });
        thing(d, 'diya', { at: [160, 150], size: 30 });
        lab(d, [160, 214], hi('दीपक'), { size: 20 });
      },
      ['lamp', 'light'],
      {
        question: b('What do we learn from a दीपक?', 'दीपक से हम क्या सीखते हैं?'),
        options: [hi('अँधेरा दूर करना'), hi('जगना और जगाना'), hi('गीत गाना')],
        answer: 0,
        why: b('A lamp takes away the dark. जगना और जगाना is what the sun teaches.', 'दीपक अँधेरा दूर करता है। जगना-जगाना तो सूरज सिखाता है।'),
      },
    ),
  ],
};

const hug: Lesson = {
  id: 'c3-hindi-ch1-hug',
  section: 'poem',
  title: b('The creeper and the earth', 'लता और पृथ्वी'),
  steps: [
    step(
      'creeper',
      b('A लता (creeper) holds the tree tight, like a hug. Learn to hug everyone: love all.', 'लता पेड़ से लिपटी रहती है, जैसे गले लगी हो। इनसे सबको गले लगाना सीखो।'),
      d => {
        glyph(d, vineTree, { at: [150, G], size: 80, standing: true });
        d.after(0.8);
        card(d, [262, 150], 60, 30, hi('लता'), { size: 18, mark: true });
        arrow(d, [232, 150], [172, 150], { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['tree'],
    ),
    step(
      'earth',
      b('पृथ्वी (the earth) gives food, water and a home to every living thing. Learn to truly serve others.', 'पृथ्वी हर प्राणी को भोजन, पानी और घर देती है। इससे सबकी सच्ची सेवा करना सीखो।'),
      d => {
        thing(d, 'globe', { at: [160, 92], size: 40 });
        lab(d, [160, 36], hi('पृथ्वी'), { size: 20, role: 'primary' });
        d.after(0.6);
        animal(d, 'cow', { at: [64, G], scale: 0.7, start: d.t });
        thing(d, 'plant', { at: [118, G], size: 18, start: d.t + 0.3 });
        person(d, { at: [222, G], pose: 'stand', look: 'girl', height: 60, start: d.t + 0.6, facing: 'left' });
        animal(d, 'hen', { at: [266, G], scale: 0.6, start: d.t + 0.9, facing: 'left' });
        ground(d);
      },
      ['earth'],
      {
        question: b('In the poem, what does पृथ्वी teach us?', 'कविता के अनुसार पृथ्वी क्या सिखाती है?'),
        options: [hi('सेवा करना'), hi('ऊँचे चढ़ना'), hi('हँसना')],
        answer: 0,
        why: b('The earth looks after every living thing: we learn to serve.', 'धरती हर प्राणी का ध्यान रखती है: उससे सेवा करना सीखें।'),
      },
    ),
  ],
};

const forwardUp: Lesson = {
  id: 'c3-hindi-ch1-forward-up',
  section: 'poem',
  title: b('The stream and the smoke', 'जलधारा और धुआँ'),
  steps: [
    step(
      'stream',
      b('A जलधारा (stream of water) always flows forward. Learn to keep going ahead on the path of life.', 'जलधारा हमेशा आगे बहती रहती है। इससे जीवन के रास्ते पर आगे बढ़ते रहना सीखो।'),
      d => {
        [110, 140, 170].forEach((y, i) => d.path(wave([30, y], [290, y], 5, 4, 32), { role: 'primary', stroke: 2.5, at: i * 0.2 }));
        d.after(0.8);
        arrow(d, [60, 80], [140, 80], { role: 'accent', stroke: 3, move: { at: d.t, dur: 2, translate: [120, 0] } });
        lab(d, [160, 206], hi('जलधारा'), { size: 20 });
      },
      ['river', 'path'],
    ),
    step(
      'smoke',
      b('धुआँ (smoke) always rises up. Learn to aim high, always.', 'धुआँ हमेशा ऊपर ही उठता है। इससे सदा ऊँचा उठना सीखो।'),
      d => {
        glyph(d, smoke, { at: [130, 110], size: 62, every: 0.2 });
        d.after(0.8);
        arrow(d, [230, 170], [230, 60], { role: 'accent', stroke: 3.5 });
        lab(d, [262, 120], hi('ऊपर'), { size: 18 });
        lab(d, [130, 206], hi('धुआँ'), { size: 20 });
      },
      ['smoke'],
      {
        question: b('Which way does धुआँ go?', 'धुआँ किस ओर जाता है?'),
        options: [b('Up', 'ऊपर'), b('Down', 'नीचे'), b('Back', 'पीछे')],
        answer: 0,
        why: b('Smoke always rises. The poem says: aim high like it.', 'धुआँ सदा ऊपर उठता है। कविता कहती है: उसकी तरह ऊँचा उठो।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c3-hindi-ch1-meanings',
  section: 'words',
  title: b('Words and their meanings', 'शब्द और उनके अर्थ'),
  steps: [
    step(
      'taru-shish',
      b('Two poem words: तरु means पेड़ (tree). शीश means सिर (head).', 'कविता के दो शब्द: तरु का अर्थ है पेड़। शीश का अर्थ है सिर।'),
      d => {
        thing(d, 'tree', { at: [80, 150], size: 40 });
        card(d, [80, 186], 100, 30, hi('तरु = पेड़'), { size: 16 });
        d.after(0.8);
        d.circle([232, 80], 26, { stroke: 3 });
        d.path([[196, 150], [210, 112], [254, 112], [268, 150]], { stroke: 3 });
        arrow(d, [290, 46], [258, 66], { role: 'accent', stroke: 2.5 });
        card(d, [232, 186], 100, 30, hi('शीश = सिर'), { size: 16 });
      },
      ['tree', 'head'],
    ),
    step(
      'prithvi-path',
      b('पृथ्वी means धरती (the earth). पथ means रास्ता (a path, a road).', 'पृथ्वी का अर्थ है धरती। पथ का अर्थ है रास्ता।'),
      d => {
        thing(d, 'globe', { at: [80, 100], size: 40 });
        card(d, [80, 186], 110, 30, hi('पृथ्वी = धरती'), { size: 16 });
        d.after(0.8);
        d.path([[200, 160], [226, 60]], { stroke: 3 });
        d.path([[268, 160], [242, 60]], { stroke: 3 });
        d.path([[234, 150], [234, 130]], { role: 'grid', stroke: 3 });
        d.path([[234, 110], [234, 92]], { role: 'grid', stroke: 3 });
        card(d, [234, 186], 110, 30, hi('पथ = रास्ता'), { size: 16 });
      },
      ['earth', 'road'],
    ),
    step(
      'harna',
      b('हरना means दूर करना (to take away). A दीपक takes the dark away.', 'हरना का अर्थ है दूर करना। दीपक अँधेरा हर लेता है, यानी दूर कर देता है।'),
      d => {
        d.rect([40, 40], [140, 160], { role: 'grid', fill: 'grid', fillOpacity: 0.35, stroke: 1 });
        thing(d, 'diya', { at: [90, 132], size: 18 });
        d.after(0.6);
        arrow(d, [150, 100], [176, 100], { role: 'accent', stroke: 3 });
        d.circle([236, 100], 52, { role: 'glow', fill: 'glow', fillOpacity: 0.6, noStroke: true });
        thing(d, 'diya', { at: [236, 120], size: 22 });
        card(d, [160, 196], 150, 30, hi('हरना = दूर करना'), { size: 16 });
      },
      ['lamp'],
      {
        question: b('What does पथ mean?', 'पथ का अर्थ क्या है?'),
        options: [hi('रास्ता'), hi('पेड़'), hi('सिर')],
        answer: 0,
        why: b('पथ means रास्ता. तरु means पेड़; शीश means सिर.', 'पथ का अर्थ है रास्ता। पेड़ तरु का और सिर शीश का अर्थ है।'),
      },
    ),
  ],
};

const makeOthers: Lesson = {
  id: 'c3-hindi-ch1-make-others',
  section: 'words',
  title: b('हँसना and हँसाना', 'हँसना और हँसाना'),
  steps: [
    step(
      'self',
      b('हँसना: I laugh myself. Look: the boy laughs.', 'हँसना: मैं खुद हँसता हूँ। देखो, लड़का हँस रहा है।'),
      d => {
        front(d, { at: [120, G], pose: 'stand', look: 'boy', height: 110 });
        d.after(0.4);
        face(d, [220, 80], 30, 1, { role: 'accent', stroke: 3 });
        card(d, [220, 150], 90, 34, hi('हँसना'), { size: 20, mark: true });
        ground(d);
      },
      ['laugh'],
    ),
    step(
      'other',
      b('हँसाना: I make someone else laugh. The boy pulls a funny face, and his friend laughs.', 'हँसाना: मैं किसी और को हँसाता हूँ। लड़का मज़ेदार मुँह बनाता है, तो दोस्त हँसता है।'),
      d => {
        face(d, [90, 80], 28, 2, { stroke: 3 });
        lab(d, [90, 132], hi('लड़का'), { size: 16 });
        d.after(0.6);
        arrow(d, [128, 80], [190, 80], { role: 'accent', stroke: 3 });
        face(d, [230, 80], 28, 1, { role: 'accent', stroke: 3 });
        lab(d, [230, 132], hi('दोस्त'), { size: 16 });
        d.after(0.4);
        card(d, [160, 180], 100, 34, hi('हँसाना'), { size: 20, mark: true });
      },
      ['laugh'],
    ),
    step(
      'pattern',
      b('Other words change the same way: खाना becomes खिलाना, मिलना becomes मिलाना, जगना becomes जगाना.', 'ऐसे ही और शब्द बदलते हैं: खाना से खिलाना, मिलना से मिलाना, जगना से जगाना।'),
      d => {
        lab(d, [90, 34], b('myself', 'खुद'), { size: 16, role: 'primary' });
        lab(d, [230, 34], b('someone else', 'दूसरे को'), { size: 16, role: 'primary' });
        CAUSATIVE.forEach(([own, other], i) => {
          const y = 66 + i * 40;
          card(d, [90, y], 100, 32, hi(own), { size: 18, at: 0.3 + i * 0.5 });
          arrow(d, [144, y], [174, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.5 });
          card(d, [230, y], 100, 32, hi(other), { size: 18, at: 0.6 + i * 0.5, mark: true });
        });
      },
      [],
      {
        question: b('Which word means: to make someone eat?', 'किसी और को खाना देने के लिए कौन-सा शब्द है?'),
        options: [hi(nth(CAUSATIVE, 1)[1]), hi(nth(CAUSATIVE, 1)[0]), hi('हँसना')],
        answer: 0,
        why: b('खाना: I eat. खिलाना: I make someone else eat.', 'खाना: मैं खाता हूँ। खिलाना: मैं किसी और को खिलाता हूँ।'),
      },
    ),
  ],
};

const saPa: Lesson = {
  id: 'c3-hindi-ch1-sa-pa',
  section: 'words',
  title: b('Words with स and प', 'स और प से शुरू होने वाले शब्द'),
  steps: [
    step(
      'sa',
      b(`These poem words begin with स: ${SA_WORDS.join(', ')}.`, `कविता के इन शब्दों का पहला वर्ण स है: ${SA_WORDS.join(', ')}।`),
      d => {
        letterTile(d, [60, 120], 'स', { side: 70 });
        SA_WORDS.forEach((w, i) => firstMarked(d, [200, 48 + i * 48], w, { at: 0.4 + i * 0.4 }));
      },
      [],
    ),
    step(
      'pa',
      b(`These begin with प: ${PA_WORDS.join(', ')}.`, `इन शब्दों का पहला वर्ण प है: ${PA_WORDS.join(', ')}।`),
      d => {
        letterTile(d, [60, 120], 'प', { side: 70 });
        PA_WORDS.forEach((w, i) => firstMarked(d, [200, 48 + i * 48], w, { at: 0.4 + i * 0.4 }));
      },
      [],
      {
        question: b('Which word begins with प?', 'किस शब्द का पहला वर्ण प है?'),
        options: [hi('पथ'), hi('सूरज'), hi('दीपक')],
        answer: 0,
        why: b('पथ begins with प. दीपक has a प too, but not at the start.', 'पथ प से शुरू होता है। दीपक में भी प है, पर शुरू में नहीं।'),
      },
    ),
  ],
};

const raRha: Lesson = {
  id: 'c3-hindi-ch1-ra-rha',
  section: 'words',
  title: b(`${RA} and ${RHA}`, `${RA} और ${RHA}`),
  steps: [
    step(
      'shapes',
      b(`Look closely: ${RA} and ${RHA} both have a dot below. ${RHA} has one more small curl at the bottom.`, `ध्यान से देखो: ${RA} और ${RHA} दोनों के नीचे बिंदु है। ${RHA} के नीचे एक छोटा घुमाव और है।`),
      d => {
        letterTile(d, [100, 110], RA, { side: 100 });
        d.after(0.6);
        letterTile(d, [220, 110], RHA, { side: 100 });
        d.after(0.4);
        arrow(d, [290, 180], [246, 140], { role: 'primary', stroke: 3 });
      },
      [],
    ),
    step(
      'fly-read',
      b(`उड़ना: a bird flies (${RA}). पढ़ना: a girl reads a book (${RHA}).`, `उड़ना: चिड़िया उड़ती है (${RA})। पढ़ना: लड़की किताब पढ़ती है (${RHA})।`),
      d => {
        const [fly, read] = nth(RA_RHA_PAIRS, 3);
        glyph(d, flyingBird, { at: [80, 70], size: 30, move: { at: 0.2, dur: 1.4, translate: [0, -20] } });
        blocks(d, [80, 150], fly, { w: 40, h: 36, size: 20, mark: [1] });
        d.after(1);
        person(d, { at: [236, 120], pose: 'hold', look: 'girl', height: 80, holding: 'book' });
        blocks(d, [236, 150], read, { w: 40, h: 36, size: 20, mark: [1] });
      },
      ['fly', 'read', 'book'],
    ),
    step(
      'more',
      b(`More pairs from the book: बड़ा (big) and बढ़ा (grew); लड़ाई (a fight) and चढ़ाई (a climb). Find the dot letter.`, `किताब के और जोड़े: बड़ा और बढ़ा, लड़ाई और चढ़ाई। हर जोड़े में एक में ${RA} है, दूसरे में ${RHA}।`),
      d => {
        [nth(RA_RHA_PAIRS, 1), nth(RA_RHA_PAIRS, 5)].forEach(([ra, rha], i) => {
          const y = 70 + i * 80;
          const mark = (w: string) => [akIndex(w)];
          blocks(d, [90, y], ra, { w: 40, h: 36, size: 20, mark: mark(ra), at: 0.3 + i * 0.8 });
          blocks(d, [230, y], rha, { w: 40, h: 36, size: 20, mark: mark(rha), at: 0.7 + i * 0.8 });
        });
        lab(d, [90, 210], hi(RA), { size: 22, role: 'primary' });
        lab(d, [230, 210], hi(RHA), { size: 22, role: 'primary' });
      },
      ['big', 'fight', 'climb'],
      {
        question: b(`Which word has ${RHA}?`, `किस शब्द में ${RHA} है?`),
        options: [hi('चढ़ाई'), hi('लड़ाई'), hi('उड़ना')],
        answer: 0,
        why: b(`चढ़ाई has ${RHA}, with the extra curl. लड़ाई and उड़ना have ${RA}.`, `चढ़ाई में ${RHA} है। लड़ाई और उड़ना में ${RA} है।`),
      },
    ),
  ],
};

/** Index of the akshar block holding ड़ or ढ़ in a word. */
function akIndex(word: string): number {
  return akshars(word).findIndex(p => hasLetter(p, RA) || hasLetter(p, RHA));
}

const riddles: Lesson = {
  id: 'c3-hindi-ch1-riddles',
  section: 'riddles',
  title: b('Two riddles', 'दो पहेलियाँ'),
  steps: [
    step(
      'sweet',
      b(`Riddle 1: a flower and a fruit join to make a sweet. Flower ${SWEET_RIDDLE.flower} + fruit ${SWEET_RIDDLE.fruit} = ?`, `पहेली 1: एक फूल और एक फल मिलकर मिठाई बनते हैं। ${SWEET_RIDDLE.flower} + ${SWEET_RIDDLE.fruit} = ?`),
      d => {
        glyph(d, rose, { at: [70, 100], size: 40 });
        lab(d, [70, 170], hi(SWEET_RIDDLE.flower), { size: 18 });
        d.text([130, 110], '+', { size: 30 });
        d.after(0.6);
        glyph(d, jamunFruit, { at: [190, 100], size: 40 });
        lab(d, [190, 170], hi(SWEET_RIDDLE.fruit), { size: 18 });
        d.text([250, 110], '=', { size: 30 });
        d.after(0.4);
        d.text([284, 114], '?', { size: 40, role: 'accent' });
      },
      ['rose', 'flower'],
    ),
    step(
      'sweet-answer',
      b(`The answer is ${SWEET_RIDDLE.answer}: round sweets in syrup.`, `उत्तर है ${SWEET_RIDDLE.answer}: चाशनी में डूबी गोल मिठाई।`),
      d => {
        glyph(d, gulabJamun, { at: [160, 110], size: 70 });
        card(d, [160, 196], 140, 34, hi(SWEET_RIDDLE.answer), { size: 20, mark: true });
      },
      ['sweet'],
    ),
    step(
      'clues',
      b('Riddle 2: a long tail with no hair. Awake all night. It cuts paper and cloth. It sleeps in a hole under the ground.', 'पहेली 2: बिना बालों वाली लंबी पूँछ। रात भर जागता है। कागज़-कपड़े कुतरता है। ज़मीन के नीचे बिल में सोता है।'),
      d => {
        d.path(wave([40, 70], [120, 70], 8, 1.5, 16), { stroke: 3 });
        lab(d, [80, 104], b('tail', 'पूँछ'), { size: 16 });
        thing(d, 'moon', { at: [240, 70], size: 22, start: 0.8 });
        lab(d, [240, 104], b('night', 'रात'), { size: 16, at: 0.8 });
        d.at(1.6);
        d.path([[50, 140], [110, 140], [104, 150], [114, 160], [104, 170], [110, 180], [50, 180]], { stroke: 2.5 });
        lab(d, [80, 204], b('paper', 'कागज़'), { size: 16 });
        d.at(2.4);
        d.line([180, 150], [300, 150], { role: 'grid', stroke: 2 });
        d.path(arcPts([240, 150], 26), { stroke: 3 });
        lab(d, [240, 204], b('hole', 'बिल'), { size: 16 });
        d.text([160, 120], '?', { size: 40, role: 'accent', at: 3 });
      },
      [],
    ),
    step(
      'rat',
      b(`The answer is ${ANIMAL_RIDDLE} (a rat).`, `उत्तर है ${ANIMAL_RIDDLE}।`),
      d => {
        d.line([20, 158], [300, 158], { role: 'grid', stroke: 2 });
        d.path(arcPts([250, 158], 30), { stroke: 3 });
        glyph(d, rat, { at: [140, 110], size: 60 });
        card(d, [130, 200], 90, 34, hi(ANIMAL_RIDDLE), { size: 20, mark: true });
      },
      ['mouse'],
      {
        question: b('Which animal is riddle 2 about?', 'दूसरी पहेली किस जीव की है?'),
        options: [hi(ANIMAL_RIDDLE), hi('बिल्ली'), hi('गाय')],
        answer: 0,
        why: b('A rat has a bare tail, wakes at night, cuts paper and lives in a hole.', 'चूहे की पूँछ पर बाल नहीं होते। वह रात में जागता है और बिल में रहता है।'),
      },
    ),
  ],
};

/** A hole: half an ellipse under the ground line at `c`. */
function arcPts(c: Pt, r: number): Pt[] {
  return Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI;
    return [c[0] + r * Math.cos(a), c[1] + r * 0.6 * Math.sin(a)] as Pt;
  });
}

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 1,
  topicId: 'class3.hindi.1',
  title: chapterTitle(3, 'hindi', 1),
  sections: [
    { id: 'poem', title: b('Poem: Learn', 'कविता: सीखो'), ref: '1' },
    { id: 'words', title: b('Words and letters', 'शब्द और वर्ण'), ref: '1' },
    { id: 'riddles', title: b('Riddles', 'बूझो तो जानें'), ref: '1' },
  ],
  lessons: [smile, bow, windWater, sunLamp, hug, forwardUp, meanings, makeOthers, saPa, raRha, riddles],
};
