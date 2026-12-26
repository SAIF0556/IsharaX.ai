/**
 * Picture lessons for Class 2 Hindi, chapter 8: Three Friends (तीन दोस्त). Book: Sarangi, bhsr108.pdf.
 * The story by इंदु हरिकुमार, retold: long ago there were only three colours, लाल, पीला and नीला; they were best
 * friends and went out to find more; red and yellow found नारंगी, yellow and blue found हरा, red and blue found बैंगनी;
 * the world became friendly and colourful. Then colour names with and without the ा sign, a favourite colour, and the
 * nature poster (प्रकृति के रंग). Our palette has no red, yellow or blue, and high contrast swaps colours anyway, so
 * every colour WORD is tied to a thing the child knows (टमाटर लाल, सूरज पीला, आसमान नीला, पत्ता हरा, बैंगन → बैंगनी);
 * nothing asks the child to see a colour. Hindi words being taught stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c2-hindi-ch8-`. Test: __tests__/lineart/class2/hindi/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { brinjal, cherries, orangeFruit, rose, sunflower, tomato, watermelon } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { b, blocks, card, hasMatra, hi, lab, nth, partsWith, tick } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart, waves } from '@/lineart/gen/hindi/ch1-kit';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { caterpillar } from '@/lineart/gen/science/ch1-glyphs';
import { earthworm } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three first colours, each with a thing from the story that has it. */
export const FIRST = [
  { name: 'लाल', en: 'red', thing: 'टमाटर' },
  { name: 'पीला', en: 'yellow', thing: 'सूरज' },
  { name: 'नीला', en: 'blue', thing: 'आसमान' },
] as const;
/** The red things of the story (page 27). */
export const RED_THINGS = ['टमाटर', 'सेब', 'चेरी', 'आलूबुखारा'] as const;
/** The blue things of the story. */
export const BLUE_THINGS = ['आसमान', 'समुंदर', 'बारिश'] as const;
/** The three mixes: two first colours (by index into FIRST) make a new friend, shown with a thing that has it. */
export const MIXES = [
  { a: 0, b: 1, makes: 'नारंगी', en: 'orange', thing: 'संतरा' },
  { a: 1, b: 2, makes: 'हरा', en: 'green', thing: 'पत्ता' },
  { a: 0, b: 2, makes: 'बैंगनी', en: 'purple', thing: 'बैंगन' },
] as const;
export const mixOf = (a: number, c: number): string => MIXES.find(m => (m.a === a && m.b === c) || (m.a === c && m.b === a))?.makes ?? '';
/** Colour names for the ा task (page 30). */
export const COLOUR_NAMES = ['लाल', 'पीला', 'नीला', 'हरा', 'नारंगी', 'बैंगनी', 'सफ़ेद'] as const;
export const hasAa = (w: string): boolean => hasMatra(w, 'आ');
/** The nature poster’s words (pages 32 and 33). */
export const POSTER = ['केला', 'इल्ली', 'गुलाब', 'माली', 'खोदना', 'मिट्टी', 'सूरजमुखी', 'भँवरा', 'केंचुआ', 'बीज', 'तरबूज़'] as const;

const G = 196;

/** A colour word on a card with a thing below that has the colour. */
function colourCard(d: Draw, x: number, name: string, pic: (at: Pt) => void, o: { mark?: boolean } = {}) {
  pic([x, 80]);
  d.after(0.3);
  card(d, [x, 170], 80, 40, name, { size: 20, mark: o.mark });
}

/** Draws the thing that stands for colour `i` of FIRST. */
const firstPic = (d: Draw, i: number) => (at: Pt) => {
  if (i === 0) glyph(d, tomato, { at, size: 34 });
  else if (i === 1) thing(d, 'sun', { at, size: 30 });
  else {
    thing(d, 'cloud', { at: [at[0], at[1] - 6], size: 22 });
    waves(d, at[1] + 26, at[0] - 30, at[0] + 30, 4, { role: 'primary', stroke: 2 });
  }
};

const threeColours: Lesson = {
  id: 'c2-hindi-ch8-three-colours',
  section: 'story',
  title: b('Only three colours', 'बस तीन रंग'),
  steps: [
    step(
      'three',
      b(`Long, long ago there were only three colours: ${FIRST.map(f => f.name).join(', ')}.`, `बहुत पुरानी बात है। तब बस तीन ही रंग थे: ${FIRST.map(f => f.name).join(', ')}।`),
      d => FIRST.forEach((f, i) => colourCard(d, 60 + i * 100, f.name, firstPic(d, i))),
      ['red', 'yellow', 'blue', 'colour'],
    ),
    step(
      'red',
      b(`लाल lived in tasty things: ${RED_THINGS.join(', ')}.`, `लाल रंग स्वादिष्ट चीज़ों में रहता था: ${RED_THINGS.join(', ')}।`),
      d => {
        glyph(d, tomato, { at: [60, 90], size: 32 });
        thing(d, 'apple', { at: [140, 90], size: 30 });
        glyph(d, cherries, { at: [220, 90], size: 32 });
        d.after(0.4);
        [0, 1, 2].forEach(i => lab(d, [60 + i * 80, 150], nth(RED_THINGS, i), { size: 16 }));
        card(d, [160, 200], 80, 34, 'लाल', { size: 18, mark: true });
      },
      ['red', 'tomato', 'apple', 'cherry'],
    ),
    step(
      'yellow-blue',
      b('पीला made the sun shine. The sky, the sea and even the rain were नीला.', 'पीले रंग ने सूरज को चमकाया। आसमान, समुंदर और बारिश, सब नीले थे।'),
      d => {
        thing(d, 'sun', { at: [70, 80], size: 36 });
        card(d, [70, 170], 80, 36, 'पीला', { size: 18, mark: true });
        d.after(0.5);
        thing(d, 'cloud', { at: [230, 50], size: 26 });
        thing(d, 'rain', { at: [230, 90], size: 18 });
        waves(d, 130, 170, 300, 5, { role: 'primary', stroke: 2.5 });
        card(d, [230, 170], 80, 36, 'नीला', { size: 18, mark: true });
      },
      ['sun', 'sky', 'sea', 'rain'],
      {
        question: b('Which thing was लाल in the story?', 'कहानी में कौन-सी चीज़ लाल थी?'),
        options: [hi('टमाटर'), hi('सूरज'), hi('आसमान')],
        answer: 0,
        why: b('Tomatoes, apples, cherries and plums were red.', 'टमाटर, सेब, चेरी और आलूबुखारे लाल थे।'),
      },
    ),
  ],
};

const newFriends: Lesson = {
  id: 'c2-hindi-ch8-new-friends',
  section: 'story',
  title: b('Let’s make new friends', 'चलो नए दोस्त बनाएँ'),
  steps: [
    step(
      'best-friends',
      b('The three colours were best friends. One day they said, “We want more friends!”', 'तीनों रंगों में पक्की दोस्ती थी। एक दिन वे बोले, “चलो, और दोस्त बनाते हैं!”'),
      d => {
        FIRST.forEach((f, i) => {
          const x = 80 + i * 80;
          d.circle([x, 100], 28, { role: 'ink', stroke: 3 });
          lab(d, [x, 106], f.name, { size: 16 });
          if (i < 2) d.line([x + 28, 120], [x + 52, 120], { role: 'ink', stroke: 3 });
        });
        d.after(0.6);
        heart(d, [160, 40], 14, { role: 'accent', stroke: 2.5 });
        lab(d, [160, 190], b('best friends', 'पक्के दोस्त'), { size: 18 });
      },
      ['friend', 'colour'],
    ),
    step(
      'set-off',
      b('So off they went to look for new friends. And look what happened!', 'वे नए दोस्तों की तलाश में निकल पड़े। और देखो क्या हुआ!'),
      d => {
        FIRST.forEach((f, i) => {
          const x = 50 + i * 50;
          d.circle([x, 140], 20, { role: 'ink', stroke: 3, move: { at: d.t + 0.3, dur: 1.4, translate: [90, 0] } });
          lab(d, [x, 146], f.name, { size: 13, move: { at: d.t + 0.3, dur: 1.4, translate: [90, 0] } });
        });
        lab(d, [270, 100], '?', { size: 36, role: 'accent' });
        ground(d);
      },
      ['new', 'friend'],
      {
        question: b('Why did the colours go out?', 'रंग बाहर क्यों निकले?'),
        options: [b('To make new friends', 'नए दोस्त बनाने'), b('To go to school', 'स्कूल जाने'), b('To buy fruit', 'फल खरीदने')],
        answer: 0,
        why: b('They wanted more friends.', 'उन्हें और दोस्त चाहिए थे।'),
      },
    ),
  ],
};

/** One mix: colour A’s thing + colour B’s thing = the new colour’s thing, with the words below. */
function mixRow(d: Draw, m: (typeof MIXES)[number], newPic: (at: Pt) => void) {
  firstPic(d, m.a)([46, 80]);
  lab(d, [96, 86], '+', { size: 26 });
  firstPic(d, m.b)([146, 80]);
  lab(d, [196, 86], '=', { size: 26 });
  d.after(0.8);
  newPic([256, 80]);
  card(d, [46, 170], 70, 36, nth(FIRST, m.a).name, { size: 16 });
  card(d, [146, 170], 70, 36, nth(FIRST, m.b).name, { size: 16 });
  card(d, [256, 170], 90, 36, m.makes, { size: 18, mark: true });
}

const mixing: Lesson = {
  id: 'c2-hindi-ch8-mixing',
  section: 'story',
  title: b('Two colours make a new friend', 'दो रंग मिले, नया दोस्त बना'),
  steps: [
    step(
      'orange',
      b(`लाल and पीला walked together and found a new friend: ${MIXES[0].makes} (like an orange).`, `लाल और पीला साथ चले, तो नया दोस्त मिला: ${MIXES[0].makes} (संतरे जैसा)।`),
      d => mixRow(d, MIXES[0], at => glyph(d, orangeFruit, { at, size: 32 })),
      ['red', 'yellow', 'orange', 'mix'],
    ),
    step(
      'green',
      b(`पीला and नीला shook hands: a new friend, ${MIXES[1].makes} (like a leaf).`, `पीले और नीले ने हाथ मिलाया, तो नया दोस्त मिला: ${MIXES[1].makes} (पत्ते जैसा)।`),
      d => mixRow(d, MIXES[1], at => thing(d, 'leaf', { at, size: 30 })),
      ['green', 'mix'],
    ),
    step(
      'purple',
      b(`लाल came close to नीला: a new friend, ${MIXES[2].makes}. बैंगनी comes from बैंगन (brinjal)!`, `लाल और नीला पास आए, तो नया दोस्त मिला: ${MIXES[2].makes}। बैंगनी नाम बैंगन से बना है!`),
      d => mixRow(d, MIXES[2], at => glyph(d, brinjal, { at, size: 34 })),
      ['purple', 'mix'],
      {
        question: b('लाल + पीला = ?', 'लाल + पीला = ?'),
        options: [hi(mixOf(0, 1)), hi(mixOf(1, 2)), hi(mixOf(0, 2))],
        answer: 0,
        why: b(`Red and yellow make ${mixOf(0, 1)}.`, `लाल और पीला मिलकर ${mixOf(0, 1)} बनता है।`),
      },
    ),
  ],
};

const colourful: Lesson = {
  id: 'c2-hindi-ch8-colourful',
  section: 'story',
  title: b('A friendly, colourful world', 'दोस्ताना और रंगीन दुनिया'),
  steps: [
    step(
      'world',
      b('And so they made the world friendly and full of colour.', 'इस तरह उन्होंने दुनिया को दोस्ताना और रंगीन बना दिया।'),
      d => {
        thing(d, 'sun', { at: [50, 46], size: 24 });
        thing(d, 'tree', { at: [100, G], size: 50 });
        glyph(d, sunflower, { at: [170, G], size: 40, standing: true });
        glyph(d, rose, { at: [220, G], size: 34, standing: true });
        d.after(0.5);
        glyph(d, orangeFruit, { at: [270, 170], size: 18 });
        glyph(d, brinjal, { at: [300, 170], size: 20 });
        animal(d, 'butterfly', { at: [200, 70], scale: 0.8 });
        ground(d);
      },
      ['colour', 'tree', 'sunflower', 'rose'],
    ),
    step(
      'why-friends',
      b('They were already best friends, so why new ones? Because more friends make more fun!', 'वे पक्के दोस्त थे, फिर भी नए दोस्त बनाए, क्योंकि ज़्यादा दोस्तों के साथ ज़्यादा मज़ा आता है!'),
      d => {
        [...FIRST.map(f => f.name), ...MIXES.map(m => m.makes)].forEach((n, i) => {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const c: Pt = [160 + 90 * Math.cos(a), 118 + 74 * Math.sin(a)];
          d.circle(c, 24, { role: i < 3 ? 'ink' : 'accent', stroke: 3, at: d.t + i * 0.2 });
          lab(d, [c[0], c[1] + 6], n, { size: 14, at: d.t + i * 0.2 });
        });
        d.after(1.4);
        heart(d, [160, 120], 20, { role: 'accent', stroke: 3 });
      },
      ['friend', 'happy'],
      {
        question: b('How many colours are there at the end?', 'अंत में कितने रंग हो गए?'),
        options: [hi(`${FIRST.length + MIXES.length}`), hi(`${FIRST.length}`), hi('4')],
        answer: 0,
        why: b('Three old friends and three new ones: six.', 'तीन पुराने और तीन नए: छह।'),
      },
    ),
  ],
};

const aaMatra: Lesson = {
  id: 'c2-hindi-ch8-aa-matra',
  section: 'words',
  title: b('Colour names with ा', '‘आ’ की मात्रा वाले रंग'),
  steps: [
    step(
      'with-aa',
      b('These colour names have the ा sign: लाल, पीला, नीला, हरा, नारंगी.', 'इन रंगों के नाम में ‘आ’ की मात्रा (ा) है: लाल, पीला, नीला, हरा, नारंगी।'),
      d => {
        COLOUR_NAMES.filter(hasAa).slice(0, 4).forEach((w, i) => {
          blocks(d, [i % 2 === 0 ? 90 : 230, 60 + Math.floor(i / 2) * 70], w, { w: 40, h: 40, size: 19, mark: partsWith(w, 'ा') });
        });
        d.after(0.6);
        card(d, [160, 210], 160, 34, 'ा', { size: 22, mark: true });
      },
      ['colour', 'letter'],
    ),
    step(
      'without-aa',
      b('These have no ा: बैंगनी, सफ़ेद (white).', 'इनमें ‘आ’ की मात्रा नहीं है: बैंगनी, सफ़ेद।'),
      d => {
        ['बैंगनी', 'सफ़ेद'].forEach((w, i) => blocks(d, [160, 70 + i * 80], w, { w: 44, h: 42, size: 20 }));
        d.after(0.5);
        tick(d, [270, 70], 10);
      },
      ['purple', 'white'],
      {
        question: b('Which colour name has the ा sign?', 'किस रंग के नाम में ‘आ’ की मात्रा है?'),
        options: [hi('हरा'), hi('बैंगनी'), hi('सफ़ेद')],
        answer: 0,
        why: b('ह + ा + र + ा: हरा has two!', 'हरा में दो बार ‘आ’ की मात्रा है।'),
      },
    ),
  ],
};

const myColour: Lesson = {
  id: 'c2-hindi-ch8-my-colour',
  section: 'words',
  title: b('My favourite colour', 'मेरा पसंदीदा रंग'),
  steps: [
    step(
      'green',
      b('Think of your favourite colour. Say हरा: it reminds you of leaves, grass and a parrot.', 'अपने पसंदीदा रंग के बारे में सोचो। हरा रंग पत्तों, घास और तोते की याद दिलाता है।'),
      d => {
        card(d, [160, 40], 90, 38, 'हरा', { size: 20, mark: true });
        d.after(0.4);
        thing(d, 'leaf', { at: [60, 120], size: 30 });
        [130, 150, 170, 190].forEach((x, k) => d.path([[x - 6, 176], [x, 150 + (k % 2) * 8], [x + 6, 176]], { role: 'primary', stroke: 2.5 }));
        animal(d, 'bird', { at: [260, 150], scale: 0.8 });
        lab(d, [60, 200], hi('पत्ता'), { size: 16 });
        lab(d, [160, 222], hi('घास'), { size: 16 });
        lab(d, [260, 200], hi('तोता'), { size: 16 });
      },
      ['favourite', 'green', 'colour'],
    ),
    step(
      'sentence',
      b('Write a sentence: “मुझे हरा रंग पसंद है। यह मुझे पत्तों की याद दिलाता है।”', 'एक वाक्य लिखो: “मुझे हरा रंग पसंद है। यह मुझे पत्तों की याद दिलाता है।”'),
      d => {
        person(d, { at: [50, G], pose: 'stand', look: 'girl', height: 84 });
        card(d, [190, 70], 200, 40, hi('मुझे हरा रंग पसंद है।'), { size: 16 });
        card(d, [190, 130], 200, 40, hi('यह पत्तों की याद दिलाता है।'), { size: 15, at: d.t + 0.5 });
        ground(d);
      },
      ['favourite'],
      {
        question: b('What can remind you of हरा?', 'हरा रंग किसकी याद दिलाता है?'),
        options: [hi('पत्ता'), hi('दूध'), hi('टमाटर')],
        answer: 0,
        why: b('Leaves are हरा; milk is सफ़ेद; a tomato is लाल.', 'पत्ता हरा, दूध सफ़ेद और टमाटर लाल होता है।'),
      },
    ),
  ],
};

/** A poster word under its picture. */
function posterItem(d: Draw, x: number, y: number, word: string, g: Glyph | null, o: { thing?: 'banana' | 'seed'; size?: number; standing?: boolean } = {}) {
  if (o.thing) thing(d, o.thing, { at: [x, y], size: o.size ?? 22 });
  else if (g) glyph(d, g, { at: [x, y], size: o.size ?? 24, standing: o.standing });
  lab(d, [x, (o.standing ? y : y + 30) + 20], word, { size: 15 });
  d.after(0.3);
}

const poster: Lesson = {
  id: 'c2-hindi-ch8-nature-poster',
  section: 'poster',
  title: b('Colours of nature', 'प्रकृति के रंग'),
  steps: [
    step(
      'garden',
      b('The gardener (माली) digs (खोदना) the soil (मिट्टी). In it: a seed (बीज) and an earthworm (केंचुआ).', 'बगीचे में माली मिट्टी खोद रहा है। मिट्टी में बीज है और केंचुआ भी।'),
      d => {
        person(d, { at: [80, 170], pose: 'dig', look: 'adult', height: 110 });
        lab(d, [80, 34], hi('माली'), { size: 15 });
        d.path([[10, 170], [310, 170]], { role: 'ink', stroke: 2 });
        lab(d, [160, 160], hi('मिट्टी · खोदना'), { size: 14, role: 'grid' });
        thing(d, 'seed', { at: [200, 192], size: 8 });
        lab(d, [200, 226], hi('बीज'), { size: 15 });
        glyph(d, earthworm, { at: [270, 196], size: 22 });
        lab(d, [270, 226], hi('केंचुआ'), { size: 15 });
      },
      ['gardener', 'soil', 'seed'],
    ),
    step(
      'flowers',
      b('A rose (गुलाब), a sunflower (सूरजमुखी) and a bumblebee (भँवरा) flying near them.', 'गुलाब, सूरजमुखी, और उनके पास उड़ता भँवरा।'),
      d => {
        posterItem(d, 70, 170, 'गुलाब', rose, { size: 50, standing: true });
        posterItem(d, 170, 170, 'सूरजमुखी', sunflower, { size: 56, standing: true });
        glyph(d, bee, { at: [262, 70], size: 24 });
        lab(d, [262, 112], hi('भँवरा'), { size: 15 });
      },
      ['rose', 'sunflower'],
    ),
    step(
      'fruit',
      b('A banana (केला), a caterpillar (इल्ली) and a watermelon (तरबूज़).', 'केला, इल्ली और तरबूज़।'),
      d => {
        posterItem(d, 60, 90, 'केला', null, { thing: 'banana', size: 28 });
        posterItem(d, 160, 90, 'इल्ली', caterpillar, { size: 30 });
        posterItem(d, 260, 90, 'तरबूज़', watermelon, { size: 30 });
      },
      ['banana', 'watermelon'],
      {
        question: b('Who digs the soil?', 'मिट्टी कौन खोदता है?'),
        options: [hi('माली'), hi('भँवरा'), hi('इल्ली')],
        answer: 0,
        why: b('The gardener (माली) digs.', 'माली मिट्टी खोदता है।'),
      },
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 8,
  topicId: 'class2.hindi.8',
  title: chapterTitle(2, 'hindi', 8),
  sections: [
    { id: 'story', title: b('Story: Three Friends', 'कहानी: तीन दोस्त'), ref: '8' },
    { id: 'words', title: b('Colour words', 'रंगों के नाम'), ref: '8' },
    { id: 'poster', title: b('Poster: Colours of nature', 'चित्र: प्रकृति के रंग'), ref: '8' },
  ],
  lessons: [threeColours, newFriends, mixing, colourful, aaMatra, myColour, poster],
};
