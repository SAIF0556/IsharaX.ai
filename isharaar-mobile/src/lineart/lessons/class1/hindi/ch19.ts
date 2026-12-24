/**
 * Picture lessons for Class 1 Hindi, chapter 19: The Moon's Baby (चाँद का बच्चा). Book: Sarangi, ahsr119.pdf.
 * The poem by Afsar Merathi (its meaning in our own words: a child shows अम्मा a thin new moon and calls it the
 * moon's baby; the other day the moon was big and round and played with the clouds; one day this baby will be
 * round too; and why did अम्मा call the child "my moon"?), round, square and three-cornered things, rhyming
 * words, the thirsty crow picture story (our own drawings), "यह एक … है" sentences, the "three things in the
 * garden" rhyme game and sorting words into the houses of ठ, ध, ढ and ष.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch19-`. Test: __tests__/lineart/class1/hindi/chapter19.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bear,
  beetroot,
  chest,
  crow,
  cucumber,
  flyingCrow,
  fullMoon,
  halfMoon,
  log,
  monkey,
  pebble,
  potWith,
  samosa,
  spider,
  thinMoon,
  wheel,
} from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, arrow, b, blocks, bubble, card, hasLetter, hi, lab, labelAbove, nth, tail, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { potato } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Page 105's shapes, and our own thing for each. */
export const SHAPES = [
  { word: 'गोल', thing: 'पहिया', en: 'round' },
  { word: 'चौकोर', thing: 'संदूक', en: 'square' },
  { word: 'तिकोना', thing: 'समोसा', en: 'three-cornered' },
] as const;

/** Page 105's rhyming pairs: the word and its rhyme from the cloud. */
export const RHYMES = [
  ['गोल', 'बोल'],
  ['चाँद', 'माँद'],
  ['बड़ा', 'खड़ा'],
  ['छोटा', 'लोटा'],
] as const;

/** Page 109–110's "three things in the garden": who we saw, what it ate. */
export const GARDEN = [
  { saw: 'मकड़ी', ate: 'ककड़ी', near: 'लकड़ी' },
  { saw: 'भालू', ate: 'आलू' },
  { saw: 'बंदर', ate: 'चुकंदर' },
] as const;

/** Page 110's words and the four letter houses. */
export const HOUSE_LETTERS = ['ठ', 'ध', 'ढ', 'ष'] as const;
export const HOUSE_WORDS = ['ठाठ', 'धोती', 'ढक्कन', 'धनुष', 'साठ', 'ढोलक', 'धान', 'बैठ', 'ढीला', 'उषा', 'ठेला', 'षट्कोण', 'धागा'] as const;
/** The words in one letter's house (धनुष lives in two houses: it has ध and ष). */
export const house = (letter: string): string[] => HOUSE_WORDS.filter(w => hasLetter(w, letter));

/** The "यह एक … है" sentences under our own pictures. */
export const THIS_IS = ['पेड़', 'फूल', 'कौआ', 'मटका'] as const;

const G = 196;

/** Labels the figure drawn by `draw` with a name above it. */
function named(d: Draw, name: string, draw: () => void): void {
  const n = d.items.length;
  draw();
  labelAbove(d, n, hi(name));
}

const moonBaby: Lesson = {
  id: 'c1-hindi-ch19-moon-baby',
  section: 'poem',
  title: b('Poem: the moon’s baby', 'कविता: चाँद का बच्चा'),
  steps: [
    step(
      'thin',
      b('A poem: a child shows अम्मा the moon. It is so thin and small, like a baby moon!', 'कविता: बच्चा अम्मा को चाँद दिखाता है। चाँद इतना पतला और छोटा, जैसे चाँद का बच्चा!'),
      d => {
        named(d, 'अम्मा', () => front(d, { at: [70, G], pose: 'stand', look: 'woman', height: 110 }));
        person(d, { at: [140, G], pose: 'point', look: 'boy', height: 76 });
        d.after(0.4);
        glyph(d, thinMoon, { at: [250, 70], size: 30 });
        ([[200, 40], [290, 130], [214, 120]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 6, start: d.t + i * 0.2 }));
        ground(d);
      },
      ['moon', 'mother'],
      {
        question: b('How does the moon look today?', 'आज चाँद कैसा दिख रहा है?'),
        options: [b('Thin and small', 'पतला और छोटा'), b('Big and round', 'गोल और बड़ा')],
        answer: 0,
        why: b('A thin moon, like a baby.', 'पतला चाँद, जैसे बच्चा।'),
      },
    ),
    step(
      'round',
      b('The other day the moon was big and round. It played with the clouds: hiding, then coming out.', 'उस दिन चाँद गोल और बड़ा था। वह बादलों से खेल रहा था: कभी छिपता, कभी निकलता।'),
      d => {
        glyph(d, fullMoon, { at: [160, 100], size: 40, hideAt: 1.8 });
        thing(d, 'cloud', { at: [40, 100], size: 56, start: 0.6, move: { at: 0.8, dur: 1.0, translate: [120, 0] } });
        glyph(d, fullMoon, { at: [264, 80], size: 34, start: 2.4 });
        lab(d, [160, 200], b('hide and seek', 'छुपन-छुपाई'), { size: 18, role: 'primary', at: 2.8 });
      },
      ['moon', 'cloud', 'round'],
      {
        question: b('What did the round moon play with?', 'गोल चाँद किससे खेल रहा था?'),
        options: [hi('बादल'), hi('तारे'), hi('पेड़')],
        answer: 0,
        why: b('It hid behind the clouds and came out again.', 'वह बादलों में छिपता और फिर निकल आता।'),
      },
    ),
  ],
};

const moonGrows: Lesson = {
  id: 'c1-hindi-ch19-moon-grows',
  section: 'poem',
  title: b('Poem: the baby moon will grow', 'कविता: छोटा चाँद बड़ा होगा'),
  steps: [
    step(
      'sent',
      b('The child wonders: maybe the big moon stayed at home and sent its little one out.', 'बच्चा सोचता है: शायद बड़ा चाँद घर पर रुका है और उसने छोटे चाँद को बाहर भेज दिया।'),
      d => {
        thing(d, 'house', { at: [80, 170], size: 50 });
        glyph(d, fullMoon, { at: [56, 146], size: 12, start: 0.4 });
        d.after(0.4);
        arrow(d, [124, 120], [210, 80], { role: 'accent', stroke: 2.5, dash: true });
        glyph(d, thinMoon, { at: [250, 70], size: 30, start: d.t + 0.2 });
      },
      ['moon'],
    ),
    step(
      'grow',
      b('Little by little, this baby moon will grow until it is fully round.', 'यह छोटा चाँद भी धीरे-धीरे बढ़कर पूरा गोल हो जाएगा।'),
      d => {
        const x = xs(3, 104);
        glyph(d, thinMoon, { at: [nth(x, 0), 100], size: 30 });
        arrow(d, [nth(x, 0) + 32, 100], [nth(x, 1) - 36, 100], { role: 'accent', stroke: 2.5, at: 0.6 });
        glyph(d, halfMoon, { at: [nth(x, 1), 100], size: 32, start: 0.9 });
        arrow(d, [nth(x, 1) + 36, 100], [nth(x, 2) - 40, 100], { role: 'accent', stroke: 2.5, at: 1.4 });
        glyph(d, fullMoon, { at: [nth(x, 2), 100], size: 34, start: 1.7 });
        lab(d, [nth(x, 0), 170], hi('पतला'), { size: 18 });
        lab(d, [nth(x, 2), 170], hi('गोल'), { size: 18, at: 1.9 });
      },
      ['moon', 'round'],
      {
        question: b('Is the moon always round?', 'क्या चाँद हमेशा गोल दिखता है?'),
        options: [b('No, sometimes it is thin', 'नहीं, कभी पतला भी'), b('Yes, always', 'हाँ, हमेशा')],
        answer: 0,
        why: b('The moon looks thin some days and round on others.', 'चाँद कभी पतला दिखता है, कभी गोल।'),
      },
    ),
    step(
      'my-moon',
      b('Then the child remembers: yesterday अम्मा called them “मेरा चाँद” (my moon). It is a loving name.', 'फिर बच्चे को याद आता है: कल अम्मा ने उसे “मेरा चाँद” कहकर पुकारा था। यह प्यार का नाम है।'),
      d => {
        front(d, { at: [110, G], pose: 'stand', look: 'woman', height: 110 });
        front(d, { at: [180, G], pose: 'stand', look: 'boy', height: 76 });
        d.after(0.4);
        bubble(d, [110, 48], 120, 34, hi('मेरा चाँद'), [104, 82]);
        glyph(d, fullMoon, { at: [262, 64], size: 22, start: d.t + 0.6 });
        ground(d);
      },
      ['mother', 'love', 'child'],
      {
        question: b('Why did अम्मा say “मेरा चाँद”?', 'अम्मा ने “मेरा चाँद” क्यों कहा?'),
        options: [b('Out of love', 'प्यार से'), b('Out of anger', 'गुस्से से')],
        answer: 0,
        why: b('Mothers give loving names to their children.', 'माँ प्यार से बच्चे को ऐसे नाम से बुलाती है।'),
      },
    ),
  ],
};

/** The picture for one of our shape things. */
function shapeThing(d: Draw, word: string, at: Pt, size: number, start: number): void {
  const g = word === 'पहिया' ? wheel : word === 'संदूक' ? chest : samosa;
  glyph(d, g, { at, size, start });
}

const shapes: Lesson = {
  id: 'c1-hindi-ch19-shapes',
  section: 'words',
  title: b('Round, square, three-cornered', 'गोल, चौकोर, तिकोना'),
  steps: [
    step(
      'three',
      b('Three shapes: गोल (round), चौकोर (square) and तिकोना (three corners; for many things, तिकोनी).', 'तीन आकार: गोल, चौकोर और तिकोना (बहुत सारी चीज़ों के लिए तिकोनी)।'),
      d => {
        const x = xs(3, 104);
        d.circle([nth(x, 0), 100], 36, { role: 'accent', stroke: 3.5 });
        d.rect([nth(x, 1) - 34, 66], [nth(x, 1) + 34, 134], { role: 'accent', stroke: 3.5, at: 0.5 });
        d.poly([[nth(x, 2), 62], [nth(x, 2) + 40, 134], [nth(x, 2) - 40, 134]], { role: 'accent', stroke: 3.5, at: 1 });
        SHAPES.forEach((s, i) => lab(d, [nth(x, i), 176], hi(s.word), { size: 20, at: 0.3 + i * 0.5 }));
      },
      ['circle', 'square', 'triangle', 'shape'],
      {
        question: b('Which shape has three corners?', 'किस आकार के तीन कोने हैं?'),
        options: [hi('तिकोना'), hi('गोल'), hi('चौकोर')],
        answer: 0,
        why: b('तिकोना: three corners.', 'तिकोने के तीन कोने होते हैं।'),
      },
    ),
    step(
      'things',
      b(`Our things: a wheel (${SHAPES[0].thing}) is गोल, a box (${SHAPES[1].thing}) is चौकोर, a samosa (${SHAPES[2].thing}) is तिकोना.`, `पहिया गोल है, संदूक चौकोर है, समोसा तिकोना है।`),
      d => {
        const x = xs(3, 104);
        SHAPES.forEach((s, i) => {
          shapeThing(d, s.thing, [nth(x, i), 74], 32, i * 0.6);
          lab(d, [nth(x, i), 136], hi(s.thing), { size: 18, at: i * 0.6 + 0.2 });
          card(d, [nth(x, i), 184], 84, 32, hi(s.word), { size: 18, mark: true, at: i * 0.6 + 0.4 });
        });
      },
      ['shape', 'round', 'square', 'triangle'],
      {
        question: b('What shape is a wheel?', 'पहिया कैसा होता है?'),
        options: [hi('चौकोर'), hi('गोल'), hi('तिकोना')],
        answer: 1,
        why: b('A wheel is round.', 'पहिया गोल होता है।'),
      },
    ),
  ],
};

/** A written ending as shown on its own: a leading matra gets the dotted circle (◌ोल); a consonant does not. */
const shown = (end: string): string => (/^[\u0900-\u0903\u093e-\u094c]/.test(end) ? `◌${end}` : end);

const rhymes: Lesson = {
  id: 'c1-hindi-ch19-rhymes',
  section: 'words',
  title: b('Words that rhyme', 'तुक वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('Find the partner that ends the same way: गोल–बोल, चाँद–माँद, बड़ा–खड़ा, छोटा–लोटा.', 'एक जैसे अंत वाले शब्द: गोल–बोल, चाँद–माँद, बड़ा–खड़ा, छोटा–लोटा।'),
      d => {
        RHYMES.forEach(([a, c], i) => {
          const y = 40 + i * 48;
          const at = i * 0.6;
          card(d, [96, y], 100, 38, hi(a), { size: 20, at });
          arrow(d, [150, y], [168, y], { role: 'grid', stroke: 2, at: at + 0.2 });
          card(d, [222, y], 100, 38, hi(c), { size: 20, at: at + 0.3 });
          lab(d, [298, y + 6], hi(shown(tail(a))), { size: 16, role: 'primary', at: at + 0.4 });
        });
      },
      ['word'],
      {
        question: b('Which word rhymes with चाँद?', 'चाँद से तुक मिलाने वाला शब्द कौन-सा है?'),
        options: [hi('माँद'), hi('लोटा'), hi('खड़ा')],
        answer: 0,
        why: b('चाँद and माँद both end in ाँद.', 'चाँद और माँद दोनों का अंत ाँद है।'),
      },
    ),
    step(
      'meaning',
      b('What do they mean? माँद is a den, an animal’s home. लोटा is a small water pot.', 'इनका मतलब: माँद यानी जानवर का घर। लोटा यानी पानी का छोटा बर्तन।'),
      d => {
        d.path([[30, G], [40, 120], [80, 96], [130, 110], [150, G]], { role: 'ink', stroke: 3 });
        d.path([[60, G], [70, 150], [90, 140], [110, 150], [120, G]], { role: 'grid', stroke: 2 });
        glyph(d, bear, { at: [90, G], size: 22, standing: true, start: 0.4 });
        lab(d, [90, 222], hi('माँद'), { size: 18, role: 'primary' });
        d.after(0.6);
        glyph(d, potWith(0.6), { at: [236, 160], size: 32 });
        lab(d, [236, 222], hi('लोटा'), { size: 18, role: 'primary' });
        ground(d);
      },
      ['bear', 'water'],
    ),
  ],
};

/** The crow's pot at the side of the scene. */
const POT: Pt = [190, 150];

const crowStory: Lesson = {
  id: 'c1-hindi-ch19-crow',
  section: 'story',
  title: b('Picture story: the crow', 'चित्र-कहानी: कौए की कहानी'),
  steps: [
    step(
      'thirsty',
      b('A picture story: on a hot day, a crow is very thirsty.', 'चित्र-कहानी: गरमी के दिन एक कौआ बहुत प्यासा है।'),
      d => {
        thing(d, 'sun', { at: [270, 50], size: 30 });
        glyph(d, flyingCrow, { at: [70, 110], size: 34, move: { at: 0.6, dur: 1.6, translate: [100, 10] } });
        lab(d, [160, 200], b('thirsty', 'प्यासा'), { size: 18, role: 'primary', at: 1.6 });
      },
      ['thirsty', 'sun'],
    ),
    step(
      'pot',
      b('It finds a pot, but the water is far down. Its beak cannot reach it.', 'उसे एक मटका मिला, पर पानी बहुत नीचे है। चोंच वहाँ तक नहीं पहुँचती।'),
      d => {
        glyph(d, potWith(0.2), { at: POT, size: 46 });
        glyph(d, crow, { at: [108, 112], size: 30, standing: true, start: 0.6 });
        lab(d, [POT[0] + 74, POT[1] + 20], '?', { size: 30, role: 'accent', at: 1.2 });
        ground(d);
      },
      ['water', 'thirsty'],
      {
        question: b('Why can’t the crow drink?', 'कौआ पानी क्यों नहीं पी पा रहा?'),
        options: [b('The water is too low', 'पानी बहुत नीचे है'), b('The pot is closed', 'मटका बंद है')],
        answer: 0,
        why: b('Its beak cannot reach the water.', 'उसकी चोंच पानी तक नहीं पहुँचती।'),
      },
    ),
    step(
      'stones',
      b('The crow drops pebbles into the pot, one by one. The water comes up!', 'कौआ एक-एक करके कंकड़ मटके में डालता है। पानी ऊपर आ जाता है!'),
      d => {
        glyph(d, potWith(0.2), { at: POT, size: 46, hideAt: 1.4 });
        glyph(d, potWith(0.5), { at: POT, size: 46, start: 1.4, dur: 0, hideAt: 2.6 });
        glyph(d, potWith(0.85), { at: POT, size: 46, start: 2.6, dur: 0 });
        glyph(d, crow, { at: [108, 112], size: 30, standing: true });
        [0, 1, 2, 3].forEach(i =>
          glyph(d, pebble, { at: [POT[0] - 6 + (i % 2) * 12, 40], size: 6, start: 0.4 + i * 0.6, move: { at: 0.6 + i * 0.6, dur: 0.5, translate: [0, 110] }, hideAt: 1.2 + i * 0.6 }),
        );
        ([[POT[0] - 12, 186], [POT[0] + 10, 188], [POT[0], 178], [POT[0] - 18, 176]] as Pt[]).forEach((c, i) => glyph(d, pebble, { at: c, size: 6, start: 1.2 + i * 0.6 }));
        ground(d);
      },
      ['stone', 'water'],
      {
        question: b('What does the crow drop into the pot?', 'कौआ मटके में क्या डालता है?'),
        options: [b('Pebbles', 'कंकड़'), b('Leaves', 'पत्ते'), b('Seeds', 'बीज')],
        answer: 0,
        why: b('Pebbles push the water up.', 'कंकड़ डालने से पानी ऊपर आता है।'),
      },
    ),
    step(
      'drink',
      b('Now the crow drinks the water and flies away happy.', 'अब कौआ पानी पीकर खुशी-खुशी उड़ गया।'),
      d => {
        glyph(d, potWith(0.85), { at: POT, size: 46 });
        glyph(d, crow, { at: [150, 90], size: 30, standing: true, hideAt: 1.4 });
        glyph(d, flyingCrow, { at: [150, 80], size: 30, start: 1.4, dur: 0, move: { at: 1.5, dur: 1.4, translate: [110, -40] } });
        ground(d);
      },
      ['water', 'happy'],
    ),
  ],
};

/** Our picture for one "यह एक … है" word. */
function thisIsPicture(d: Draw, word: string, at: Pt, size: number): void {
  if (word === 'पेड़') thing(d, 'tree', { at: [at[0], at[1] + size], size: size * 0.8 });
  else if (word === 'फूल') thing(d, 'flower', { at, size });
  else if (word === 'कौआ') glyph(d, crow, { at, size });
  else glyph(d, potWith(0.5), { at, size });
}

const sentences: Lesson = {
  id: 'c1-hindi-ch19-this-is',
  section: 'words',
  title: b('Sentences: यह एक … है', 'वाक्य बनाओ: यह एक … है'),
  steps: [
    step(
      'pattern',
      b('Look and make a sentence: यह एक पेड़ है (this is a tree). Only the name changes.', 'देखो और वाक्य बनाओ: यह एक पेड़ है। बस नाम बदलता है।'),
      d => {
        const x = xs(4, 76);
        THIS_IS.forEach((w, i) => {
          d.at(i * 0.7);
          thisIsPicture(d, w, [nth(x, i), 80], 26);
          card(d, [nth(x, i), 160], 72, 30, hi(w), { size: 16, mark: true });
        });
        lab(d, [160, 212], hi('यह एक ___ है।'), { size: 20, role: 'primary', at: 0.3 });
      },
      ['tree', 'flower', 'word'],
      {
        question: b('Fill in: यह एक ___ है (under a flower).', 'फूल के चित्र के नीचे: यह एक ___ है।'),
        options: [hi('फूल'), hi('पेड़'), hi('कौआ')],
        answer: 0,
        why: b('यह एक फूल है.', 'यह एक फूल है।'),
      },
    ),
    step(
      'blocks',
      b('यह, एक and है stay the same. Put a new name in the gap: यह एक कौआ है.', 'यह, एक और है वैसे ही रहते हैं। खाली जगह में नया नाम रखो: यह एक कौआ है।'),
      d => {
        ['यह', 'एक', '___', 'है।'].forEach((w, i) => card(d, [nth(xs(4, 74), i), 60], 66, 40, hi(w), { size: 20, mark: i === 2, at: i * 0.3 }));
        glyph(d, crow, { at: [160, 160], size: 36, start: 1.4 });
        lab(d, [nth(xs(4, 74), 2), 100], hi('कौआ'), { size: 18, role: 'primary', at: 1.8 });
      },
      ['word'],
    ),
  ],
};

const garden: Lesson = {
  id: 'c1-hindi-ch19-garden',
  section: 'garden',
  title: b('Three things in the garden', 'बाग में तीन चीज़ें'),
  steps: [
    step(
      'spider',
      b(`A rhyme game: in the garden a spider (${GARDEN[0].saw}) ate a cucumber (${GARDEN[0].ate}). Wood (${GARDEN[0].near}) lay near.`, `तुक का खेल: बाग में ${GARDEN[0].saw} ने ${GARDEN[0].ate} खाई, पास में ${GARDEN[0].near} थी।`),
      d => {
        glyph(d, spider, { at: [70, 90], size: 26 });
        glyph(d, cucumber, { at: [160, 100], size: 28, start: 0.6 });
        glyph(d, log, { at: [254, 100], size: 30, start: 1.2 });
        [GARDEN[0].saw, GARDEN[0].ate, GARDEN[0].near].forEach((w, i) => {
          const parts = akshars(w);
          blocks(d, [nth([70, 160, 254], i), 176], w, { w: 28, h: 34, size: 17, mark: [parts.length - 2, parts.length - 1], at: 0.3 + i * 0.6 });
        });
      },
      ['word'],
      {
        question: b(`Which word ends like ${GARDEN[0].saw}?`, `${GARDEN[0].saw} जैसे अंत वाला शब्द कौन-सा है?`),
        options: [hi(GARDEN[0].ate), hi('आलू'), hi('बंदर')],
        answer: 0,
        why: b('मकड़ी and ककड़ी both end in कड़ी.', 'मकड़ी और ककड़ी दोनों के अंत में कड़ी है।'),
      },
    ),
    step(
      'more',
      b(`Go on: a bear (${GARDEN[1].saw}) eats a potato (${GARDEN[1].ate}); a monkey (${GARDEN[2].saw}) eats a beetroot (${GARDEN[2].ate}).`, `आगे बढ़ाओ: ${GARDEN[1].saw} ${GARDEN[1].ate} खाता है, ${GARDEN[2].saw} ${GARDEN[2].ate} खाता है।`),
      d => {
        glyph(d, bear, { at: [64, 150], size: 34, standing: true });
        glyph(d, potato, { at: [124, 136], size: 12, start: 0.5 });
        lab(d, [94, 196], hi(`${GARDEN[1].saw} – ${GARDEN[1].ate}`), { size: 18, role: 'primary', at: 0.6 });
        d.after(0.8);
        glyph(d, monkey, { at: [210, 150], size: 34, standing: true });
        glyph(d, beetroot, { at: [272, 132], size: 16, start: d.t + 0.5 });
        lab(d, [240, 196], hi(`${GARDEN[2].saw} – ${GARDEN[2].ate}`), { size: 18, role: 'primary', at: d.t + 0.6 });
      },
      ['bear', 'monkey', 'potato'],
      {
        question: b(`What does the bear (${GARDEN[1].saw}) eat?`, `${GARDEN[1].saw} क्या खाता है?`),
        options: [hi(GARDEN[1].ate), hi(GARDEN[2].ate), hi(GARDEN[0].ate)],
        answer: 0,
        why: b('भालू and आलू rhyme.', 'भालू और आलू की तुक मिलती है।'),
      },
    ),
  ],
};

const houses: Lesson = {
  id: 'c1-hindi-ch19-letter-houses',
  section: 'letters',
  title: b('Houses of ठ, ध, ढ and ष', 'ठ, ध, ढ और ष के घर'),
  steps: [
    step(
      'houses',
      b('Put each word in the house of its letter. धनुष has ध and ष, so it lives in two houses!', 'हर शब्द को उसके अक्षर के घर में रखो। धनुष में ध और ष दोनों हैं, वह दो घरों में रहता है!'),
      d => {
        const x = xs(4, 78);
        HOUSE_LETTERS.forEach((l, i) => {
          const c = nth(x, i);
          d.poly([[c - 32, 62], [c, 30], [c + 32, 62]], { role: 'grid', stroke: 2.5 });
          card(d, [c, 74], 64, 30, l, { size: 20, mark: true });
          house(l).forEach((w, k) => card(d, [c, 112 + k * 30], 72, 26, hi(w), { size: 15, at: 0.4 + i * 0.5 + k * 0.2 }));
        });
      },
      ['word', 'letter'],
      {
        question: b('Which house does ढोलक go to?', 'ढोलक किस घर में जाएगा?'),
        options: [hi('ढ'), hi('ठ'), hi('ध')],
        answer: 0,
        why: b('ढोलक starts with ढ.', 'ढोलक ढ से शुरू होता है।'),
      },
    ),
    step(
      'look',
      b('Look closely: ठ is round like a ball. ढ has a curl at the bottom. ष has a line cutting across.', 'ध्यान से देखो: ठ गेंद जैसा गोल है। ढ के नीचे घुमाव है। ष में बीच से कटी रेखा है।'),
      d => {
        const x = xs(4, 76);
        HOUSE_LETTERS.forEach((l, i) => card(d, [nth(x, i), 100], 64, 64, l, { size: 40, mark: i !== 1, at: i * 0.4 }));
      },
      ['letter', 'round'],
      {
        question: b('Which word has ठ?', 'किस शब्द में ठ है?'),
        options: [hi('ठेला'), hi('ढीला'), hi('धागा')],
        answer: 0,
        why: b('ठेला starts with ठ.', 'ठेला ठ से शुरू होता है।'),
      },
    ),
  ],
};

export const CHAPTER_19: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 19,
  topicId: 'class1.hindi.19',
  title: chapterTitle(1, 'hindi', 19),
  sections: [
    { id: 'poem', title: b('Poem: the moon’s baby', 'कविता: चाँद का बच्चा'), ref: '19' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '19' },
    { id: 'story', title: b('Picture story: the crow', 'चित्र-कहानी: कौआ'), ref: '19' },
    { id: 'garden', title: b('Read and write', 'पढ़िए और लिखिए'), ref: '19' },
    { id: 'letters', title: b('Letter houses', 'अक्षरों के घर'), ref: '19' },
  ],
  lessons: [moonBaby, moonGrows, shapes, rhymes, sentences, crowStory, garden, houses],
};
