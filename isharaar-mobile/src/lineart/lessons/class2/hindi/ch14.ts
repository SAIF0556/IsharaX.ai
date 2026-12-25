/**
 * Picture lessons for Class 2 Hindi, chapter 14: The Seed (बीज). Book: Sarangi, bhsr114.pdf.
 * The piece by दीपा बलसावर, retold in our own words: a child finds a seed, puts it in a pot, gives it water and lots
 * of sun, then wonders what it will be: a tree or a bush, with flowers, with fruit, tall or small. The child does
 * not know, and that is fine. Then the book's "find out" activity (black chana sprouting in an old pot) and its
 * talk blanks (a seed needs soil, water and sun; a plant may have flowers and fruit). Hindi words being taught stay
 * in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch14-`.
 * Test: __tests__/lineart/class2/hindi/chapter14.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { flowerpot, sprout } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { arrow, b, bubble, card, hi, lab, nth, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { gramSeed, shrub } from '@/lineart/gen/science/ch2-living';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** What the child does with the seed, in order (page 60). */
export const CARE = ['बीज मिला', 'गमले में डाला', 'पानी दिया', 'धूप दी'] as const;
/** What the child wonders about the seed (page 60). */
export const WONDERS = [
  { q: b('A tree?', 'पेड़?'), word: 'पेड़' },
  { q: b('A bush?', 'झाड़ी?'), word: 'झाड़ी' },
  { q: b('Flowers?', 'फूल?'), word: 'फूल' },
  { q: b('Fruit?', 'फल?'), word: 'फल' },
] as const;
/** What a seed needs to grow (the book's talk blank 5) and what a plant may give (blank 6). */
export const NEEDS = ['मिट्टी', 'पानी', 'धूप'] as const;
export const MAY_HAVE = ['फूल', 'फल'] as const;
/** The sprouting chana of the "find out" activity: what shows on each day we draw (our own day numbers). */
export const CHANA_DAYS = [
  { day: 1, shows: b('seeds in soil', 'मिट्टी में चने') },
  { day: 3, shows: b('small stems', 'छोटे डंठल') },
  { day: 6, shows: b('green leaves', 'हरे पत्ते') },
] as const;

const G = 196;

/** A pot of soil at x; returns the y of the soil top so things can stand in it. */
function pot(d: Draw, x: number, size = 34): number {
  glyph(d, flowerpot, { at: [x, G], size, standing: true });
  return G - 1.2 * size;
}

const foundSeed: Lesson = {
  id: 'c2-hindi-ch14-found-seed',
  section: 'poem',
  title: b('I found a seed', 'मुझे एक बीज मिला'),
  steps: [
    step(
      'found',
      b('A child finds a seed (बीज) on the ground.', 'एक बच्चे को ज़मीन पर एक बीज मिलता है।'),
      d => {
        person(d, { at: [120, G], pose: 'bend', look: 'girl', height: 110 });
        d.after(0.5);
        thing(d, 'seed', { at: [176, 188], size: 9 });
        d.circle([176, 188], 18, { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['find', 'seed'],
    ),
    step(
      'pot',
      b('She puts the seed in a pot of soil: a गमला.', 'वह बीज को मिट्टी भरे गमले में डाल देती है।'),
      d => {
        const top = pot(d, 200, 40);
        lab(d, [200, 224], hi('गमला'), { size: 16 });
        person(d, { at: [100, G], pose: 'hold', look: 'girl', height: 110 });
        d.after(0.4);
        thing(d, 'seed', { at: [200, top - 40], size: 8, move: { at: d.t + 0.2, dur: 0.8, translate: [0, 36] } });
        ground(d);
      },
      ['seed', 'soil'],
      {
        question: b('Where does she put the seed?', 'वह बीज कहाँ डालती है?'),
        options: [b('In a pot (गमला)', 'गमले में'), b('In her pocket', 'जेब में'), b('In a cup of milk', 'दूध में')],
        answer: 0,
        why: b('She puts it in a pot of soil.', 'वह उसे मिट्टी वाले गमले में डालती है।'),
      },
    ),
  ],
};

const waterSun: Lesson = {
  id: 'c2-hindi-ch14-water-sun',
  section: 'poem',
  title: b('Water and sunshine', 'पानी और धूप'),
  steps: [
    step(
      'water',
      b('She waters the pot every day: पानी.', 'वह गमले में पानी डालती है।'),
      d => {
        pot(d, 200, 40);
        person(d, { at: [110, G], pose: 'hold', look: 'girl', height: 110 });
        thing(d, 'bucket', { at: [150, 120], size: 14, rotate: 40 });
        d.after(0.4);
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [170 + i * 10, 136 + i * 8], size: 6, start: d.t + i * 0.2 }));
        ground(d);
      },
      ['water'],
    ),
    step(
      'sun',
      b('She keeps it in lots of sunshine: धूप.', 'वह उसे खूब सारी धूप में रखती है।'),
      d => {
        thing(d, 'sun', { at: [90, 60], size: 30 });
        d.after(0.4);
        pot(d, 210, 40);
        [0, 1, 2].forEach(i => d.line([120 + i * 8, 80 + i * 10], [176 + i * 6, 120 + i * 10], { role: 'accent', stroke: 2, dash: true }));
        ground(d);
      },
      ['sun'],
      {
        question: b('What did she give the seed?', 'उसने बीज को क्या दिया?'),
        options: [b('Water and sun', 'पानी और धूप'), b('Milk and roti', 'दूध और रोटी'), b('Toys', 'खिलौने')],
        answer: 0,
        why: b('A seed in soil needs water and sunshine.', 'मिट्टी में बीज को पानी और धूप चाहिए।'),
      },
    ),
  ],
};

const treeOrBush: Lesson = {
  id: 'c2-hindi-ch14-tree-or-bush',
  section: 'poem',
  title: b('A tree or a bush?', 'पेड़ या झाड़ी?'),
  steps: [
    step(
      'tree',
      b('Will it be a पेड़ (tree)? A tree is tall, with one thick trunk.', 'क्या यह पेड़ बनेगा? पेड़ ऊँचा होता है, उसका एक मोटा तना होता है।'),
      d => {
        thing(d, 'tree', { at: [160, G], size: 80 });
        lab(d, [160, 224], hi('पेड़'), { size: 17 });
        ground(d);
      },
      ['tree', 'tall'],
    ),
    step(
      'bush',
      b('Or a झाड़ी (bush)? A bush is short, with many thin stems.', 'या झाड़ी बनेगी? झाड़ी छोटी होती है, उसमें कई पतली डंडियाँ होती हैं।'),
      d => {
        thing(d, 'tree', { at: [80, G], size: 60 });
        lab(d, [80, 224], hi('पेड़'), { size: 16 });
        d.after(0.5);
        glyph(d, shrub, { at: [230, G], size: 44, standing: true });
        lab(d, [230, 224], hi('झाड़ी'), { size: 16 });
        ground(d);
      },
      ['shrub', 'short'],
      {
        question: b('Which one is short with many stems?', 'कौन छोटी है और उसमें कई डंडियाँ हैं?'),
        options: [hi('झाड़ी'), hi('पेड़')],
        answer: 0,
        why: b('A bush (झाड़ी) is short; a tree is tall with one trunk.', 'झाड़ी छोटी होती है; पेड़ ऊँचा, एक तने वाला।'),
      },
    ),
  ],
};

const dontKnow: Lesson = {
  id: 'c2-hindi-ch14-dont-know',
  section: 'poem',
  title: b('I don’t know, and that is fine!', 'मुझे नहीं पता, कोई बात नहीं!'),
  steps: [
    step(
      'wonder',
      b('Will it have flowers? Fruit? Will it grow tall, or stay small?', 'क्या इसमें फूल आएँगे? फल लगेंगे? यह ऊँचा होगा या छोटा रहेगा?'),
      d => {
        pot(d, 160, 30);
        xs(WONDERS.length, 78).forEach((x, i) => {
          const w = nth(WONDERS, i);
          card(d, [x, 46], 74, 36, w.q, { size: 15, at: d.t + i * 0.4 });
        });
        d.after(1.8);
        [[66, 90], [254, 90]].forEach(([x, y]) => arrow(d, [x ?? 0, y ?? 0], [x === 66 ? 130 : 190, 140], { role: 'grid', stroke: 2, dash: true }));
        ground(d);
      },
      ['flower', 'question'],
    ),
    step(
      'fine',
      b('The child says: “I don’t know. It does not matter!” She just waits and watches.', 'बच्चा कहता है: मुझे नहीं पता। इससे कोई फ़र्क नहीं पड़ता! वह बस देखती रहती है।'),
      d => {
        person(d, { at: [100, G], pose: 'stand', look: 'girl', height: 110 });
        const top = pot(d, 210, 34);
        glyph(d, sprout, { at: [210, top], size: 18, standing: true });
        d.after(0.5);
        bubble(d, [120, 40], 120, 36, hi('पता नहीं!'), [110, 80], { size: 18 });
        ground(d);
      },
      ['know'],
      {
        question: b('Does the child know what the seed will be?', 'क्या बच्चे को पता है कि बीज क्या बनेगा?'),
        options: [b('No, and it is fine', 'नहीं, और कोई बात नहीं'), b('Yes, a mango tree', 'हाँ, आम का पेड़')],
        answer: 0,
        why: b('The child says, “I don’t know”, and is happy to wait.', 'बच्चा कहता है “मुझे नहीं पता”, और खुशी से इंतज़ार करता है।'),
      },
    ),
  ],
};

const chana: Lesson = {
  id: 'c2-hindi-ch14-chana',
  section: 'activity',
  title: b('Grow black chana', 'काले चने उगाओ'),
  steps: [
    step(
      'sow',
      b('Try it: put a few black chana (काले चने) in an old pot of soil.', 'करके देखो: पुराने गमले की मिट्टी में कुछ काले चने बो दो।'),
      d => {
        const top = pot(d, 210, 40);
        [0, 1, 2].forEach(i => glyph(d, gramSeed, { at: [80 + i * 26, 110], size: 10, start: d.t + i * 0.2 }));
        lab(d, [106, 150], hi('काले चने'), { size: 16 });
        d.after(0.6);
        arrow(d, [140, 110], [196, top - 6], { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['chana', 'seed', 'soil'],
    ),
    step(
      'sprout',
      b('Water it and keep it in the sun. In a few days, green stems and leaves come up.', 'पानी दो, धूप में रखो। कुछ ही दिनों में हरे डंठल और पत्ते निकल आते हैं।'),
      d => {
        CHANA_DAYS.forEach((c, i) => {
          const x = 60 + i * 100;
          const start = d.t + i * 0.8;
          glyph(d, flowerpot, { at: [x, 170], size: 26, standing: true, start });
          if (i === 1) glyph(d, sprout, { at: [x, 139], size: 10, standing: true, start: start + 0.3 });
          if (i === 2) glyph(d, sprout, { at: [x, 139], size: 22, standing: true, start: start + 0.3 });
          lab(d, [x, 196], b(`Day ${c.day}`, `दिन ${c.day}`), { size: 14, at: start });
          lab(d, [x, 220], c.shows, { size: 13, at: start });
        });
      },
      ['grow', 'leaf', 'day'],
      {
        question: b('What comes out of the chana first?', 'चने से सबसे पहले क्या निकलता है?'),
        options: [b('Small green stems', 'छोटे हरे डंठल'), b('Big fruits', 'बड़े फल'), b('Flowers', 'फूल')],
        answer: 0,
        why: b('First small stems come up, then leaves.', 'पहले छोटे डंठल निकलते हैं, फिर पत्ते।'),
      },
    ),
  ],
};

const needs: Lesson = {
  id: 'c2-hindi-ch14-needs',
  section: 'activity',
  title: b('What a seed needs', 'बीज को क्या चाहिए'),
  steps: [
    step(
      'three',
      b(`To grow, a seed needs ${NEEDS.join(', ')}.`, `उगने के लिए बीज को ${NEEDS.join(', ')} चाहिए।`),
      d => {
        xs(NEEDS.length, 96).forEach((x, i) => {
          const start = d.t + i * 0.6;
          if (i === 0) glyph(d, flowerpot, { at: [x, 130], size: 30, standing: true, start });
          if (i === 1) thing(d, 'drop', { at: [x, 96], size: 24, start });
          if (i === 2) thing(d, 'sun', { at: [x, 96], size: 28, start });
          card(d, [x, 170], 80, 36, nth(NEEDS, i), { size: 18, mark: true, at: start });
        });
      },
      ['soil', 'water', 'sun', 'seed'],
    ),
    step(
      'may-have',
      b(`A plant from a seed may have ${MAY_HAVE[0]} (flowers) and ${MAY_HAVE[1]} (fruit) too.`, `बीज से उगे पौधे में ${MAY_HAVE[0]} भी लग सकते हैं और ${MAY_HAVE[1]} भी।`),
      d => {
        thing(d, 'flower', { at: [100, 120], size: 40 });
        lab(d, [100, 200], hi(MAY_HAVE[0]), { size: 17 });
        d.after(0.6);
        thing(d, 'apple', { at: [220, 110], size: 30 });
        lab(d, [220, 200], hi(MAY_HAVE[1]), { size: 17 });
      },
      ['flower', 'grow'],
      {
        question: b('Which one does a seed need to grow?', 'उगने के लिए बीज को क्या चाहिए?'),
        options: [hi('धूप'), hi('चीनी'), hi('कपड़ा')],
        answer: 0,
        why: b(`A seed needs ${NEEDS.join(', ')}.`, `बीज को ${NEEDS.join(', ')} चाहिए।`),
      },
    ),
  ],
};

export const CHAPTER_14: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 14,
  topicId: 'class2.hindi.14',
  title: chapterTitle(2, 'hindi', 14),
  sections: [
    { id: 'poem', title: b('Read together: बीज', 'मिलकर पढ़िए: बीज'), ref: '14' },
    { id: 'activity', title: b('Find out', 'खोजें-जानें'), ref: '14' },
  ],
  lessons: [foundSeed, waterSun, treeOrBush, dontKnow, chana, needs],
};
