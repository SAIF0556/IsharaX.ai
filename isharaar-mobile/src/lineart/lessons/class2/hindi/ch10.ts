/**
 * Picture lessons for Class 2 Hindi, chapter 10: Who? (कौन). Book: Sarangi, bhsr110.pdf.
 * The poem by बालस्वरूप राही, retold (never quoted whole): each verse asks what we would miss without a thing in
 * nature: the moon shows the way at night, the sun makes the day shine, rivers quench thirst, hills send waterfalls,
 * trees make the earth green, flowers smile, clouds make a rainbow, and we are the ones who ask. Then the question
 * words of the "think and write" page (कौन, क्या, कहाँ, कब...), the "अगर ... न होते तो" sentences and the
 * rainbow's seven colour words. Hindi words being taught stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c2-hindi-ch10-`. Test: __tests__/lineart/class2/hindi/chapter10.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { waterfall } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { b, bubble, card, cross, face, hi, lab, letterTile, nth, rainbow, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** The poem's things in the order the verses name them, and what each one does for us. */
export const POEM: ReadonlyArray<{ thing: string; does: Bi }> = [
  { thing: 'चाँद', does: b('shows the way at night', 'रात में दिशा दिखाता') },
  { thing: 'सूरज', does: b('makes the day shine', 'दिन को चमकाता') },
  { thing: 'नदियाँ', does: b('quench our thirst', 'प्यास बुझाती हैं') },
  { thing: 'पर्वत', does: b('send waterfalls', 'झरने बहाते हैं') },
  { thing: 'पेड़', does: b('spread green', 'हरियाली फैलाते') },
  { thing: 'फूल', does: b('bloom and smile', 'खिलकर मुस्काते') },
  { thing: 'बादल', does: b('make a rainbow', 'इंद्रधनुष बनाते') },
  { thing: 'हम', does: b('ask these questions', 'ये प्रश्न पूछते') },
];
/** What a thing does in the poem (throws for a thing the poem does not name). */
export function doesOf(name: string): Bi {
  const found = POEM.find(p => p.thing === name);
  if (!found) {
    throw new Error(`The poem has no ${name}`);
  }
  return found.does;
}

/** Question words from the "think and write" page, with what each one asks about. */
export const QUESTION_WORDS: ReadonlyArray<{ word: string; asks: Bi }> = [
  { word: 'कौन', asks: b('a person', 'व्यक्ति') },
  { word: 'क्या', asks: b('a thing', 'चीज़') },
  { word: 'कहाँ', asks: b('a place', 'जगह') },
  { word: 'कब', asks: b('a time', 'समय') },
  { word: 'कैसे', asks: b('the way', 'तरीका') },
  { word: 'क्यों', asks: b('a reason', 'कारण') },
];
export const asksOf = (word: string): Bi => QUESTION_WORDS.find(q => q.word === word)?.asks ?? b('', '');

/** The rainbow's colours, from the outside in, as the book's "make a rainbow" page lists them (page 39). */
export const RAINBOW = ['लाल', 'नारंगी', 'पीला', 'हरा', 'नीला', 'जामुनी', 'बैंगनी'] as const;

const G = 196;

/** A night sky: the moon and a few stars. */
function night(d: Draw) {
  thing(d, 'moon', { at: [262, 46], size: 22 });
  [[60, 40], [120, 30], [190, 52], [96, 80]].forEach(([x, y]) => thing(d, 'star', { at: [x ?? 0, y ?? 0], size: 7 }));
}

const moonSun: Lesson = {
  id: 'c2-hindi-ch10-moon-sun',
  section: 'poem',
  title: b('चाँद and सूरज', 'चाँद और सूरज'),
  steps: [
    step(
      'moon',
      b('At night the चाँद shines. Its light shows us the way (दिशा).', 'रात में चाँद चमकता है। उसकी रोशनी हमें दिशा दिखाती है।'),
      d => {
        night(d);
        d.after(0.4);
        d.path([[30, 200], [110, 186], [190, 192], [290, 180]], { role: 'grid', stroke: 2, dash: true });
        person(d, { at: [120, 188], pose: 'walk', look: 'boy', height: 90 });
      },
      ['moon', 'night', 'way'],
    ),
    step(
      'sun',
      b('By day the सूरज shines. It makes everything glow like gold (सोने-सा).', 'दिन में सूरज चमकता है। वह सब कुछ सोने-सा चमका देता है।'),
      d => {
        thing(d, 'sun', { at: [160, 60], size: 34 });
        d.after(0.5);
        thing(d, 'house', { at: [70, G], size: 36 });
        thing(d, 'tree', { at: [250, G], size: 40 });
        ground(d);
      },
      ['sun', 'day', 'shine'],
      {
        question: b('Who shows us the way at night?', 'रात में हमें दिशा कौन दिखाता है?'),
        options: [hi('चाँद'), hi('सूरज'), hi('बादल')],
        answer: 0,
        why: b('The poem says the चाँद shows the way at night.', 'कविता कहती है कि रात में चाँद दिशा दिखाता है।'),
      },
    ),
  ],
};

const riversHills: Lesson = {
  id: 'c2-hindi-ch10-rivers-hills',
  section: 'poem',
  title: b('नदियाँ and पर्वत', 'नदियाँ और पर्वत'),
  steps: [
    step(
      'river',
      b('Clean rivers (निर्मल नदियाँ) give us water. People and animals drink it.', 'साफ़ नदियाँ हमें पानी देती हैं। लोग और जानवर उसे पीते हैं।'),
      d => {
        thing(d, 'river', { at: [110, 150], size: 70 });
        d.after(0.5);
        animal(d, 'cow', { at: [240, 196], scale: 1.6, facing: 'left' });
        thing(d, 'glass', { at: [270, 90], size: 16 });
      },
      ['river', 'water'],
    ),
    step(
      'hill',
      b('Sweet waterfalls (झरने) come down from the hills (पर्वत).', 'पर्वतों से मीठे झरने नीचे बहते हैं।'),
      d => {
        thing(d, 'mountain', { at: [80, G], size: 56 });
        d.after(0.3);
        glyph(d, waterfall, { at: [210, G], size: 70, standing: true });
        ground(d);
      },
      ['mountain', 'waterfall'],
      {
        question: b('Where do waterfalls come from?', 'झरने कहाँ से बहते हैं?'),
        options: [hi('पर्वत'), hi('पेड़'), hi('फूल')],
        answer: 0,
        why: b('The poem says the पर्वत send the waterfalls.', 'कविता के अनुसार पर्वत झरने बहाते हैं।'),
      },
    ),
  ],
};

const treesFlowers: Lesson = {
  id: 'c2-hindi-ch10-trees-flowers',
  section: 'poem',
  title: b('पेड़ and फूल', 'पेड़ और फूल'),
  steps: [
    step(
      'trees',
      b('Trees (पेड़) make the land green. This green is हरियाली.', 'पेड़ों से धरती हरी-भरी होती है। इसे हरियाली कहते हैं।'),
      d => {
        xs(4, 70).forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 36, start: d.t + i * 0.3 }));
        ground(d);
      },
      ['tree', 'green'],
      {
        question: b('What do trees spread, says the poem?', 'कविता के अनुसार पेड़ क्या फैलाते हैं?'),
        options: [hi('हरियाली'), hi('अँधेरा'), hi('पानी')],
        answer: 0,
        why: b('Trees make the land green: हरियाली.', 'पेड़ों से हरियाली फैलती है।'),
      },
    ),
    step(
      'flowers',
      b('Flowers (फूल) open up. They look as if they smile.', 'फूल खिलते हैं। ऐसा लगता है, जैसे वे मुस्कुरा रहे हों।'),
      d => {
        xs(3, 90).forEach((x, i) => {
          thing(d, 'flower', { at: [x, 130], size: 40, start: d.t + i * 0.4 });
          face(d, [x, 52], 14, 1, { at: d.t + 1.4 + i * 0.2, stroke: 2 });
        });
      },
      ['flower', 'smile'],
    ),
  ],
};

const cloudsRainbow: Lesson = {
  id: 'c2-hindi-ch10-clouds-rainbow',
  section: 'poem',
  title: b('बादल and the rainbow', 'बादल और इंद्रधनुष'),
  steps: [
    step(
      'rainbow',
      b('The poem says clouds (बादल) in the sky (नभ) make the rainbow (इंद्रधनुष).', 'कविता कहती है: नभ में बादल इंद्रधनुष रचते हैं।'),
      d => {
        thing(d, 'rain', { at: [70, 70], size: 34 });
        thing(d, 'sun', { at: [270, 50], size: 20 });
        d.after(0.5);
        rainbow(d, [170, 196], 110, 7, { gap: 9 });
      },
      ['cloud', 'sky', 'rainbow'],
    ),
    step(
      'we',
      b('And who asks all these questions? We do: हम.', 'और ये सारे प्रश्न कौन पूछता है? हम पूछते हैं।'),
      d => {
        person(d, { at: [100, G], pose: 'point', look: 'girl', height: 100 });
        person(d, { at: [200, G], pose: 'say', look: 'boy', height: 100, facing: 'left' });
        d.after(0.5);
        bubble(d, [150, 50], 120, 40, hi('कौन?'), [130, 92], { size: 22 });
        ground(d);
      },
      ['question'],
      {
        question: b('In the poem, who asks the questions?', 'कविता में प्रश्न कौन पूछता है?'),
        options: [hi('हम'), hi('फूल'), hi('चाँद')],
        answer: 0,
        why: b('The last verse says we (हम) ask them.', 'आखिरी पंक्तियाँ कहती हैं कि हम ही पूछते हैं।'),
      },
    ),
  ],
};

/** A question word in a card with the picture of what it asks about under it. */
function askCard(d: Draw, x: number, word: string, pic: (d: Draw, x: number) => void) {
  card(d, [x, 56], 100, 44, `${word}?`, { size: 24, mark: true });
  d.after(0.3);
  pic(d, x);
  lab(d, [x, 222], asksOf(word), { size: 15 });
  d.after(0.4);
}

const questionWords: Lesson = {
  id: 'c2-hindi-ch10-question-words',
  section: 'words',
  title: b('Words that ask', 'प्रश्न पूछने वाले शब्द'),
  steps: [
    step(
      'who-what',
      b('कौन asks about a person. क्या asks about a thing.', 'कौन से व्यक्ति के बारे में पूछते हैं। क्या से किसी चीज़ के बारे में।'),
      d => {
        askCard(d, 90, 'कौन', (dd, x) => person(dd, { at: [x, 200], pose: 'stand', look: 'girl', height: 96 }));
        askCard(d, 230, 'क्या', (dd, x) => thing(dd, 'ball', { at: [x, 160], size: 28 }));
      },
      ['question', 'what'],
    ),
    step(
      'where-when',
      b('कहाँ asks about a place. कब asks about a time.', 'कहाँ से जगह के बारे में पूछते हैं। कब से समय के बारे में।'),
      d => {
        askCard(d, 90, 'कहाँ', (dd, x) => thing(dd, 'house', { at: [x, 200], size: 40 }));
        askCard(d, 230, 'कब', (dd, x) => {
          thing(dd, 'sun', { at: [x - 26, 150], size: 18 });
          thing(dd, 'moon', { at: [x + 28, 150], size: 18 });
        });
      },
      ['where', 'when'],
    ),
    step(
      'mark',
      b('A question ends with the mark ?. Look: तुम कहाँ रहते हो?', 'प्रश्न के अंत में ? का चिह्न लगता है। देखो: तुम कहाँ रहते हो?'),
      d => {
        card(d, [130, 100], 200, 50, hi('तुम कहाँ रहते हो'), { size: 22 });
        d.after(0.6);
        letterTile(d, [270, 100], '?', { side: 56 });
      },
      ['question'],
      {
        question: b('Which word asks about a place?', 'कौन-सा शब्द जगह के बारे में पूछता है?'),
        options: [hi('कहाँ'), hi('कब'), hi('कौन')],
        answer: 0,
        why: b('कहाँ asks about a place; कब asks about a time.', 'कहाँ जगह पूछता है; कब समय पूछता है।'),
      },
    ),
  ],
};

const ifNot: Lesson = {
  id: 'c2-hindi-ch10-if-not',
  section: 'words',
  title: b('If there were no...', 'अगर ... न होते तो'),
  steps: [
    step(
      'trees',
      b('अगर पेड़ न होते, तो हरियाली न होती. Without trees, no green land.', 'अगर पेड़ न होते, तो हरियाली न होती।'),
      d => {
        thing(d, 'tree', { at: [80, G], size: 44 });
        lab(d, [80, 222], hi('पेड़'), { size: 16 });
        d.after(0.8);
        thing(d, 'tree', { at: [240, G], size: 44, dash: true, role: 'grid' });
        cross(d, [240, 120], 26);
        ground(d);
      },
      ['tree', 'green'],
    ),
    step(
      'rivers',
      b('अगर नदियाँ न होतीं, तो पीने का पानी न मिलता.', 'अगर नदियाँ न होतीं, तो पीने का पानी न मिलता।'),
      d => {
        thing(d, 'river', { at: [80, 130], size: 56 });
        d.after(0.8);
        thing(d, 'glass', { at: [240, 120], size: 30, dash: true, role: 'grid' });
        cross(d, [240, 120], 26);
      },
      ['river', 'water'],
      {
        question: b('Without trees, what would we not have?', 'पेड़ न होते, तो क्या न होता?'),
        options: [hi('हरियाली'), hi('चाँद'), hi('बादल')],
        answer: 0,
        why: b('Trees give the land its green: हरियाली.', 'पेड़ों से ही हरियाली है।'),
      },
    ),
  ],
};

const rainbowColours: Lesson = {
  id: 'c2-hindi-ch10-rainbow-colours',
  section: 'rainbow',
  title: b('The rainbow’s colours', 'इंद्रधनुष के रंग'),
  steps: [
    step(
      'seven',
      b(`A rainbow (इंद्रधनुष) has ${RAINBOW.length} colours. Count the bands.`, `इंद्रधनुष में ${RAINBOW.length} रंग होते हैं। पट्टियाँ गिनो।`),
      d => {
        rainbow(d, [160, 190], 120, RAINBOW.length, { gap: 13, numbers: true, every: 0.4 });
      },
      ['rainbow', 'colour'],
    ),
    step(
      'names',
      b(`From the outside: ${RAINBOW.join(', ')}.`, `बाहर से अंदर की ओर: ${RAINBOW.join(', ')}।`),
      d => {
        RAINBOW.forEach((word, i) => {
          const row = i < 4 ? 0 : 1;
          const col = i < 4 ? i : i - 4;
          const x = row === 0 ? 46 + col * 76 : 84 + col * 76;
          const y = 64 + row * 80;
          lab(d, [x, y - 30], String(i + 1), { size: 13, at: d.t + i * 0.3 });
          card(d, [x, y], 68, 36, word, { size: 17, at: d.t + i * 0.3 });
        });
      },
      ['red', 'orange', 'yellow', 'green'],
      {
        question: b('How many colours does a rainbow have?', 'इंद्रधनुष में कितने रंग होते हैं?'),
        options: [RAINBOW.length, 5, 3].map(n => hi(String(n))),
        answer: 0,
        why: b(`We counted ${RAINBOW.length} bands: ${nth(RAINBOW, 0)} to ${nth(RAINBOW, -1)}.`, `हमने ${RAINBOW.length} पट्टियाँ गिनीं: ${nth(RAINBOW, 0)} से ${nth(RAINBOW, -1)} तक।`),
      },
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 10,
  topicId: 'class2.hindi.10',
  title: chapterTitle(2, 'hindi', 10),
  sections: [
    { id: 'poem', title: b('Poem: कौन', 'कविता: कौन'), ref: '10' },
    { id: 'words', title: b('Asking questions', 'प्रश्न बनाना'), ref: '10' },
    { id: 'rainbow', title: b('Make a rainbow', 'इंद्रधनुष बनाएँ'), ref: '10' },
  ],
  lessons: [moonSun, riversHills, treesFlowers, cloudsRainbow, questionWords, ifNot, rainbowColours],
};
