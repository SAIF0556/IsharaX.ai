/**
 * Picture lessons for Class 1 English, chapter 6: Fun with Pictures (चित्रों के साथ मज़ा). Book: Mridang,
 * aemr106.pdf (pages 84 to 97). English words stay in English in both languages; the Hindi caption explains
 * them. The song "Fruits for all" is retold in our own words as a sharing picture; colours are always named.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, pic, say, spread } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

/** A row of labelled pictures. */
function labelled(d: Draw, words: readonly string[], y = 96, size = 24, at = 0): void {
  const xs = spread(words.length, words.length > 4 ? 62 : 76);
  words.forEach((word, i) => {
    const x = xs[i] ?? 160;
    pic(d, word, [x, y], size, at + i * 0.4);
    d.text([x, y + size + 30], word, { size: words.length > 4 ? 13 : 15, at: at + i * 0.4 + 0.2 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Pages 84 and 85: fruits and vegetables (our own picture).

export const FRUITS = ['mango', 'apple', 'banana', 'orange', 'grapes'] as const;
export const VEGETABLES = ['tomato', 'potato', 'carrot', 'cabbage', 'peas'] as const;
/** Red ones and green ones in our picture. */
export const RED = ['apple', 'tomato'] as const;
export const GREEN = ['cabbage', 'peas'] as const;

const fruitsVeg: Lesson = {
  id: 'c1-english-ch6-fruits-vegetables',
  section: 'picture',
  title: bi('Fruits and vegetables', 'फल और सब्ज़ियाँ'),
  steps: [
    step('fruits', bi('Fruits: mango, apple, banana, orange, grapes.', 'फल (fruits): mango, apple, banana, orange, grapes।'), d => labelled(d, FRUITS), ['mango', 'apple', 'banana', 'orange']),
    step('vegetables', bi('Vegetables: tomato, potato, carrot, cabbage, peas.', 'सब्ज़ियाँ (vegetables): tomato, potato, carrot, cabbage, peas।'), d => labelled(d, VEGETABLES), ['tomato', 'potato', 'carrot', 'cabbage', 'peas']),
    step(
      'count',
      bi('Count the fruits: 1, 2, 3, 4, 5. There are 5 fruits.', 'फल गिनो: 1, 2, 3, 4, 5। कुल 5 फल हैं।'),
      d => {
        labelled(d, FRUITS);
        spread(5, 62).forEach((x, i) => {
          d.circle([x, 190], 12, { role: 'accent', stroke: 2.5, at: 2.2 + i * 0.4 });
          d.text([x, 195], String(i + 1), { size: 14, at: 2.2 + i * 0.4, role: 'accent' });
        });
      },
      [],
      q(bi('How many fruits are there?', 'कितने फल हैं?'), [w('5'), w('3'), w('7')], 0, bi('mango, apple, banana, orange, grapes: 5.', 'mango, apple, banana, orange, grapes: 5।')),
    ),
    step(
      'red-green',
      bi('Red: apple, tomato. Green: cabbage, peas.', 'लाल (red): apple, tomato। हरा (green): cabbage, peas।'),
      d => {
        d.text([80, 40], 'red', { size: 18, role: 'accent' });
        d.text([240, 40], 'green', { size: 18, role: 'primary' });
        d.line([160, 30], [160, 210], { role: 'grid', stroke: 2 });
        RED.forEach((word, i) => {
          pic(d, word, [45 + i * 70, 110], 24, 0.3 + i * 0.4);
          d.text([45 + i * 70, 170], word, { size: 15, at: 0.5 + i * 0.4 });
        });
        GREEN.forEach((word, i) => {
          pic(d, word, [205 + i * 70, 110], 24, 1.4 + i * 0.4);
          d.text([205 + i * 70, 170], word, { size: 15, at: 1.6 + i * 0.4 });
        });
      },
      ['red', 'green'],
      q(bi('Which fruit is red?', 'कौन-सा फल लाल (red) है?'), [w('apple'), w('banana'), w('grapes')], 0, bi('An apple is red.', 'apple (सेब) लाल होता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 86 and 87: "Fruits for all", retold: a tree shares its five mangoes.

/** Who gets a mango from the tree, in the song's order (the last one is shared by you and me). */
export const SHARERS = ['traveller', 'bird', 'squirrel', 'rabbit', 'you and me'] as const;
export const MANGOES = 5;

const TREE_X = 160;
/** The mango tree with `left` mangoes still hanging. */
function mangoTree(d: Draw, left: number, at = 0): void {
  ground(d);
  d.path([[TREE_X - 10, 196], [TREE_X - 10, 100]], { stroke: 4, at });
  d.path([[TREE_X + 10, 196], [TREE_X + 10, 100]], { stroke: 4, at });
  d.circle([TREE_X, 70], 58, { role: 'primary', stroke: 3, at: at + 0.1 });
  spread(MANGOES, 22).slice(0, left).forEach((x, i) => draw(d, 'mango', { at: [x, 72 + (i % 2) * 18], size: 8, start: at + 0.3 + i * 0.1 }));
}

const fruitsForAll: Lesson = {
  id: 'c1-english-ch6-fruits-for-all',
  section: 'song',
  title: bi('Fruits for all', 'सबके लिए फल'),
  steps: [
    step('tree', bi('Five yellow mangoes hang on a tree.', 'एक पेड़ पर पाँच पीले आम (mangoes) लटक रहे हैं।'), d => {
      mangoTree(d, 5);
      d.text([270, 60], '5 mangoes', { size: 16, at: 1.4, role: 'accent' });
    }, ['mango', 'tree', 'fruits']),
    step(
      'traveller-bird',
      bi('One for the traveller resting under the tree. One for the bird with a nest on it.', 'एक आम पेड़ के नीचे आराम करते यात्री का। एक घोंसले वाली चिड़िया का।'),
      d => {
        mangoTree(d, 3);
        person(d, { at: [250, 196], pose: 'sit', look: 'adult', height: 90, facing: 'left', start: 0.4 });
        draw(d, 'nest', { at: [120, 40], size: 14, start: 0.8 });
        animal(d, 'bird', { at: [120, 34], scale: 0.6, start: 1 });
        d.text([250, 222], 'traveller', { size: 14, at: 1.4 });
      },
      [],
      q(bi('Who rests under the tree?', 'पेड़ के नीचे कौन आराम करता है?'), [w('the traveller'), w('the bird'), w('the squirrel')], 0, bi('The traveller rests under the tree.', 'यात्री (traveller) पेड़ के नीचे आराम करता है।')),
    ),
    step('squirrel-rabbit', bi('One for the squirrel running up the tree. One for the rabbit living under it.', 'एक ऊपर दौड़ती गिलहरी (squirrel) का। एक पेड़ के नीचे रहने वाले ख़रगोश (rabbit) का।'), d => {
      mangoTree(d, 1);
      draw(d, 'squirrel', { at: [TREE_X - 22, 180], size: 12, start: 0.4, rotate: -80, move: { at: 0.8, dur: 1.2, translate: [0, -50] } });
      draw(d, 'rabbit', { at: [70, 196], size: 16, start: 1.2 });
      d.text([70, 222], 'rabbit', { size: 14, at: 1.6 });
      d.text([250, 140], 'squirrel', { size: 14, at: 1.6 });
    }, ['squirrel']),
    step(
      'share',
      bi('The last one is for you, to share with me. Then the tree shares five red apples too.', 'आख़िरी आम तुम्हारा, मेरे साथ बाँटने के लिए। फिर पेड़ पाँच लाल सेब भी बाँटता है।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: 'stand', look: 'girl', height: 100 });
        front(d, { at: [220, 196], pose: 'stand', look: 'boy', height: 100, start: 0.2 });
        draw(d, 'mango', { at: [150, 120], size: 12, start: 0.6 });
        draw(d, 'mango', { at: [170, 120], size: 12, start: 1.2 });
        d.line([160, 104], [160, 136], { role: 'accent', stroke: 2, dash: true, at: 1 });
        d.text([160, 60], 'share', { size: 20, at: 1.6, role: 'accent' });
      },
      ['share'],
      q(bi('How many mangoes did the tree give away?', 'पेड़ ने कितने आम बाँटे?'), [w('5'), w('2'), w('10')], 0, bi('Five mangoes: one each for five.', 'पाँच आम: पाँचों को एक-एक।')),
    ),
  ],
};

/** Lines with "for" and "on" in them (our own, for circling the words). */
export const FOR_ON: ReadonlyArray<readonly [string, 'for' | 'on']> = [
  ['One mango for the bird.', 'for'],
  ['The nest is on the tree.', 'on'],
  ['One mango for the rabbit.', 'for'],
  ['The mangoes are on the tree.', 'on'],
];

/** Writes a line with `word` circled: the text before it ends at the circle, the text after starts there. */
function circledLine(d: Draw, y: number, line: string, word: string, at: number): void {
  const parts = line.split(' ');
  const k = parts.indexOf(word);
  const before = parts.slice(0, k).join(' ');
  const after = parts.slice(k + 1).join(' ');
  const size = 18;
  const r = word.length * size * 0.3 + 8;
  const x = 160 + (before.length - after.length) * size * 0.26;
  d.text([x - r - 4, y], before, { size, at, anchor: 'end' });
  d.text([x, y], word, { size, at, role: 'accent' });
  d.text([x + r + 4, y], after, { size, at, anchor: 'start' });
  d.circle([x, y - 6], r, { role: 'accent', stroke: 2.5, at: at + 1 });
}

const forOn: Lesson = {
  id: 'c1-english-ch6-for-on',
  section: 'song',
  title: bi('Find for and on', 'for और on ढूँढो'),
  steps: (['for', 'on'] as const).map(word =>
    step(
      word,
      bi(`Find the word ${word} and circle it.`, `शब्द ${word} ढूँढो और उस पर घेरा लगाओ।${word === 'on' ? ' on = ऊपर' : ' for = के लिए'}`),
      d => {
        FOR_ON.filter(([, x]) => x === word).forEach(([line], i) => circledLine(d, 70 + i * 80, line, word, i * 1.6));
      },
      [],
      word === 'on'
        ? q(bi('The nest is ___ the tree.', 'घोंसला पेड़ के ___ है।'), [w('on'), w('for'), w('under')], 0, bi('The nest sits on the tree.', 'घोंसला पेड़ के ऊपर (on) है।'))
        : q(bi('One mango ___ the bird.', 'एक आम चिड़िया ___।'), [w('for'), w('on'), w('in')], 0, bi('The mango is given to the bird: for.', 'आम चिड़िया के लिए (for) है।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 88 to 90: Mini goes to the market (in our own words and pictures).

const market1: Lesson = {
  id: 'c1-english-ch6-market',
  section: 'market',
  title: bi("Mini's father is a farmer", 'मिनी के पिता किसान हैं'),
  steps: [
    step('farmer', bi("Mini's father is a farmer. He grows vegetables on his farm.", 'मिनी के पिता किसान (farmer) हैं। वे अपने खेत में सब्ज़ियाँ उगाते हैं।'), d => {
      draw(d, 'field', { at: [210, 196], size: 100, start: 0 });
      front(d, { at: [60, 196], pose: 'stand', look: 'adult', height: 110, start: 0.6 });
      ['cabbage', 'carrot', 'tomato'].forEach((word, i) => pic(d, word, [170 + i * 44, 150], 12, 1 + i * 0.3));
    }, ['farmer', 'vegetables']),
    step(
      'saturday',
      bi('Every Saturday he sells them in the market. Mini goes with him.', 'हर शनिवार (Saturday) वे बाज़ार (market) में सब्ज़ियाँ बेचते हैं। मिनी साथ जाती है।'),
      d => {
        ground(d);
        draw(d, 'stall', { at: [200, 196], size: 70, start: 0 });
        front(d, { at: [200, 196], pose: 'stand', look: 'adult', height: 80, start: 0.6 });
        front(d, { at: [60, 196], pose: 'wave', look: 'girl', height: 80, start: 1 });
        d.text([60, 222], 'Mini', { size: 15, at: 1.4 });
      },
      ['market'],
      q(bi('When does Mini go to the market?', 'मिनी बाज़ार कब जाती है?'), [w('every Saturday'), w('every night'), w('never')], 0, bi('She goes with her father every Saturday.', 'वह हर शनिवार पिता के साथ जाती है।')),
    ),
    step('buying', bi('Many people buy vegetables, fruits, flowers and toys there.', 'वहाँ बहुत लोग सब्ज़ियाँ, फल, फूल और खिलौने ख़रीदते हैं।'), d => {
      ground(d);
      labelled(d, ['potato', 'banana', 'flower', 'kite'], 60, 22);
      spread(4, 76).forEach((x, i) => front(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'boy' : 'woman', height: 46, start: 1.8 + i * 0.2 }));
    }, ['flower']),
  ],
};

/** Where each fruit is on the stall, from Mini's questions. */
export const STALL: ReadonlyArray<readonly [string, string]> = [
  ['apples', 'in the middle'],
  ['pineapples', 'behind the apples'],
  ['oranges', 'on the right of the apples'],
  ['watermelon', 'on the left of the apples'],
];

const market2: Lesson = {
  id: 'c1-english-ch6-flowers-fruits',
  section: 'market',
  title: bi('Flowers and fruits at the market', 'बाज़ार में फूल और फल'),
  steps: [
    step('flowers', bi('These are roses. These are marigolds. Those are jasmine.', 'ये गुलाब (roses) हैं। ये गेंदे (marigolds) हैं। वे चमेली (jasmine) हैं।'), d => labelled(d, ['rose', 'marigold', 'jasmine'], 96, 30), ['rose', 'jasmine']),
    step(
      'stall',
      bi('Apples in the middle, pineapples behind, oranges on the right, a watermelon on the left.', 'बीच में सेब, पीछे अनानास, दाएँ संतरे, बाएँ तरबूज़।'),
      d => {
        d.line([20, 170], [300, 170], { stroke: 3 });
        [130, 160, 190].forEach((x, i) => pic(d, 'pineapple', [x, 104], 18, 0.6 + i * 0.1));
        [138, 160, 182].forEach((x, i) => pic(d, 'apple', [x, 150], 12, i * 0.1));
        [240, 262, 251].forEach((x, i) => pic(d, 'orange', [x, i === 2 ? 136 : 154], 11, 1.2 + i * 0.1));
        pic(d, 'watermelon', [62, 146], 26, 1.8);
        d.text([160, 196], 'apples', { size: 13, at: 0.4 });
        d.text([160, 60], 'pineapples', { size: 13, at: 0.9 });
        d.text([251, 196], 'oranges', { size: 13, at: 1.5 });
        d.text([62, 196], 'watermelon', { size: 13, at: 2.1 });
      },
      ['apple', 'orange'],
      q(bi('What is behind the apples?', 'सेबों के पीछे क्या है?'), [w('pineapples'), w('oranges'), w('a watermelon')], 0, bi('The big pineapples are behind the apples.', 'बड़े अनानास (pineapples) सेबों के पीछे हैं।')),
    ),
    step(
      'home',
      bi('Mini goes home with a small basket of flowers. Father has a bag of fruits.', 'मिनी फूलों की छोटी टोकरी लेकर घर जाती है। पिता के पास फलों का थैला है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [270, 196], size: 44, start: 0 });
        front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 80, start: 0.4 });
        thing(d, 'basket', { at: [100, 140], size: 10, start: 0.8 });
        [94, 104].forEach(x => pic(d, 'flower', [x, 126], 6, 1));
        front(d, { at: [170, 196], pose: 'stand', look: 'adult', height: 110, start: 1.2 });
        thing(d, 'bag', { at: [196, 136], size: 14, start: 1.6 });
      },
      ['basket', 'bag'],
      q(bi('What does Mini carry home?', 'मिनी घर क्या ले जाती है?'), [w('a basket of flowers'), w('a bag of fruits'), w('a watermelon')], 0, bi('Mini has the flowers. Father has the fruits.', 'मिनी के पास फूल हैं, पिता के पास फल।')),
    ),
  ],
};

/** Sight words of page 90 shown by picture: near (these) and far (those); he and her. */
const sightWords: Lesson = {
  id: 'c1-english-ch6-these-those',
  section: 'market',
  title: bi('these, those, he, her', 'पास-दूर, वह: these, those, he'),
  steps: [
    step(
      'these-those',
      bi('these: near me. those: far away. These are roses. Those are jasmine.', 'these: मेरे पास वाले। those: दूर वाले। These are roses. Those are jasmine.'),
      d => {
        ground(d);
        front(d, { at: [50, 196], pose: 'stand', look: 'adult', height: 100 });
        [90, 110].forEach((x, i) => pic(d, 'rose', [x, 150], 14, 0.4 + i * 0.1));
        d.text([100, 210], 'these', { size: 16, at: 0.8, role: 'accent' });
        pic(d, 'jasmine', [260, 150], 16, 1.2);
        d.text([260, 210], 'those', { size: 16, at: 1.6, role: 'accent' });
        arrow(d, [80, 80], [240, 120], { at: 2, role: 'accent' });
      },
      [],
      q(bi('The flowers are far away. Which word?', 'फूल दूर हैं। कौन-सा शब्द?'), [w('those'), w('these'), w('her')], 0, bi('Far away things are those.', 'दूर की चीज़ों के लिए: those।')),
    ),
    step(
      'he-her',
      bi('he: Mini\'s father. her: Mini. He takes her around the market.', 'he: मिनी के पिता। her: मिनी। He takes her around the market.'),
      d => {
        ground(d);
        front(d, { at: [120, 196], pose: 'stand', look: 'adult', height: 120 });
        front(d, { at: [200, 196], pose: 'stand', look: 'girl', height: 80, start: 0.3 });
        d.text([120, 222], 'he', { size: 18, at: 0.8, role: 'accent' });
        d.text([200, 222], 'her', { size: 18, at: 1.2, role: 'accent' });
      },
      ['he', 'her'],
      q(bi('He takes her around. Who is her?', 'He takes her around. her कौन है?'), [w('Mini'), w('the father'), w('the farmer')], 0, bi('her means Mini, the girl.', 'her यानी मिनी (लड़की)।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 91 to 93: many of a thing, and sentences with pictures.

/** One and many, as the book prints them on page 91 and 92. */
export const MANY: ReadonlyArray<readonly [string, string]> = [
  ['tomato', 'tomatoes'],
  ['potato', 'potatoes'],
  ['mango', 'mangoes'],
  ['orange', 'oranges'],
  ['onion', 'onions'],
  ['carrot', 'carrots'],
  ['brinjal', 'brinjals'],
  ['cabbage', 'cabbages'],
];

const many: Lesson = {
  id: 'c1-english-ch6-many',
  section: 'words',
  title: bi('One tomato, many tomatoes', 'एक tomato, कई tomatoes'),
  steps: [0, 4].map((from, k) =>
    step(
      k ? 'add-s' : 'add-es',
      k
        ? bi('One orange, many oranges: add s. onions, carrots, brinjals, cabbages too.', 'एक orange, कई oranges: आख़िर में s लगाओ। onions, carrots भी।')
        : bi('One tomato, many tomatoes: add es. potatoes, mangoes too.', 'एक tomato, कई tomatoes: आख़िर में es लगाओ। potatoes, mangoes भी।'),
      d => {
        MANY.slice(from, from + 3).forEach(([one, more], i) => {
          const y = 44 + i * 66;
          const at = i * 1.2;
          pic(d, one, [40, y], 16, at);
          d.text([100, y + 6], one, { size: 16, at: at + 0.2 });
          [0, 1, 2].forEach(j => pic(d, one, [180 + j * 26, y], 11, at + 0.5));
          const stem = more.slice(0, one.length);
          d.text([292, y + 6], stem, { size: 16, at: at + 0.7, anchor: 'end' });
          d.text([292, y + 6], more.slice(one.length), { size: 16, at: at + 0.8, anchor: 'start', role: 'accent' });
        });
      },
      [],
      k
        ? q(bi('one carrot, two ___', 'एक carrot, दो ___'), [w('carrots'), w('carrotes'), w('carrot')], 0, bi('carrot + s = carrots.', 'carrot में s लगाकर carrots।'))
        : q(bi('one mango, two ___', 'एक mango, दो ___'), [w('mangoes'), w('mangos'), w('mango')], 0, bi('mango + es = mangoes, like tomatoes.', 'mango में es लगाकर mangoes, tomatoes की तरह।')),
    ),
  ),
};

/** Page 93: our own sentences, with a picture where a word goes. */
export const PICTURE_SENTENCES: ReadonlyArray<readonly [string, string, string]> = [
  ['My father took me to the', 'market', '.'],
  ['I saw many', 'mangoes', 'there.'],
  ['My mother bought me an', 'apple', '.'],
];

const pictureSentences: Lesson = {
  id: 'c1-english-ch6-picture-sentences',
  section: 'words',
  title: bi('Read the picture sentences', 'चित्र वाले वाक्य पढ़ो'),
  steps: PICTURE_SENTENCES.map(([before, word, after], k) =>
    step(
      word,
      bi(`${before} ${word}${after === '.' ? '.' : ` ${after}`}`, `चित्र की जगह शब्द पढ़ो: ${word}।`),
      d => {
        d.text([160, 50], before, { size: 18 });
        if (word === 'market') {
          draw(d, 'stall', { at: [160, 150], size: 34, start: 0.6 });
        } else {
          pic(d, word === 'mangoes' ? 'mango' : word, [160, 112], 28, 0.6);
        }
        d.text([160, 190], `${word}${after === '.' ? '.' : ` ${after}`}`, { size: 20, at: 1.8, role: 'accent' });
      },
      [],
      k === 2 ? q(bi('My mother bought me an ___.', 'चित्र देखो: My mother bought me an ___.'), [w('apple'), w('market'), w('father')], 0, bi('The picture shows an apple.', 'चित्र में सेब (apple) है।')) : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 95 to 97: colour and name; "Are these ...? Yes, they are. / No, they are not."

export const COLOUR_NAMES: ReadonlyArray<readonly [string, string]> = [
  ['yellow', 'mango'],
  ['red', 'apple'],
  ['yellow', 'banana'],
  ['green', 'guava'],
  ['purple', 'brinjal'],
  ['brown', 'potato'],
  ['orange', 'carrot'],
  ['white', 'radish'],
];

const colourNames: Lesson = {
  id: 'c1-english-ch6-colour-names',
  section: 'words',
  title: bi('yellow mango, red apple', 'रंग और नाम: yellow mango'),
  steps: [
    ...[0, 4].map((from, k) =>
      step(
        k ? 'purple-white' : 'yellow-green',
        bi(`${COLOUR_NAMES.slice(from, from + 4).map(([c, n]) => `${c} ${n}`).join(', ')}.`, `रंग फिर नाम: ${COLOUR_NAMES.slice(from, from + 4).map(([c, n]) => `${c} ${n}`).join(', ')}।`),
        d => {
          spread(4, 76).forEach((x, i) => {
            const [colour, name] = COLOUR_NAMES[from + i] ?? ['', ''];
            pic(d, name, [x, 90], 24, i * 0.5);
            d.text([x, 150], colour, { size: 15, at: i * 0.5 + 0.2, role: 'accent' });
            d.text([x, 172], name, { size: 15, at: i * 0.5 + 0.3 });
          });
        },
        k ? ['purple', 'brown', 'white'] : ['yellow', 'red', 'green'],
        k ? q(bi('What colour is a brinjal?', 'brinjal (बैंगन) किस रंग का है?'), [w('purple'), w('yellow'), w('white')], 0, bi('A brinjal is purple.', 'बैंगन बैंगनी (purple) होता है।')) : undefined,
      ),
    ),
    step('health', bi('Vegetables are good for health. Eat them every day. Do not waste food.', 'सब्ज़ियाँ सेहत के लिए अच्छी हैं। रोज़ खाओ। खाना बर्बाद मत करो।'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'armsUp', look: 'boy', height: 110 });
      thing(d, 'bowl', { at: [220, 150], size: 34, start: 0.6 });
      ['carrot', 'peas', 'tomato'].forEach((word, i) => pic(d, word, [196 + i * 24, 130], 10, 1 + i * 0.2));
    }, ['vegetables']),
  ],
};

/** Page 96 and 97: question, answer, and what the picture really shows. */
export const ARE_THESE: ReadonlyArray<readonly [string, string, boolean]> = [
  ['onions', 'onions', true],
  ['tomatoes', 'brinjals', false],
  ['carrots', 'carrots', true],
  ['roses', 'marigolds', false],
];
const singular = (plural: string): string => (plural.endsWith('oes') ? plural.slice(0, -2) : plural.slice(0, -1));

const areThese: Lesson = {
  id: 'c1-english-ch6-are-these',
  section: 'words',
  title: bi('Are these onions? Yes, they are.', 'Are these onions? हाँ या ना'),
  steps: ARE_THESE.map(([asked, shown, yes], k) =>
    step(
      asked,
      bi(`Are these ${asked}? ${yes ? 'Yes, they are.' : 'No, they are not.'} These are ${shown}.`, `क्या ये ${asked} हैं? ${yes ? 'Yes (हाँ)' : 'No (नहीं)'}। ये ${shown} हैं।`),
      d => {
        [120, 160, 200].forEach((x, i) => pic(d, singular(shown), [x, 110], 18, i * 0.2));
        say(d, [100, 30], `Are these ${asked}?`, [130, 80], { at: 0.8, size: 14, w: 170 });
        card(d, [160, 172], yes ? 'Yes, they are.' : 'No, they are not.', { size: 15, w: 170, h: 30, at: 1.8, role: yes ? 'primary' : 'accent' });
        d.text([160, 214], `These are ${shown}.`, { size: 16, at: 2.6 });
      },
      [],
      k === 1 ? q(bi('Are these tomatoes?', 'क्या ये tomatoes हैं?'), [w('No, they are not.'), w('Yes, they are.')], 0, bi('They are brinjals, not tomatoes.', 'ये brinjals (बैंगन) हैं, tomatoes नहीं।')) : k === 3 ? q(bi('These are not roses. What are they?', 'ये roses नहीं हैं। ये क्या हैं?'), [w('marigolds'), w('jasmine'), w('onions')], 0, bi('They are marigolds.', 'ये गेंदे (marigolds) हैं।')) : undefined,
    ),
  ),
};

export const CHAPTER_6: Chapter = {
  klass: 1,
  subject: 'english',
  number: 6,
  topicId: 'class1.english.6',
  title: chapterTitle(1, 'english', 6),
  sections: [
    { id: 'picture', title: bi('Fruits and vegetables', 'फल और सब्ज़ियाँ'), ref: '6' },
    { id: 'song', title: bi('Fruits for all', 'सबके लिए फल'), ref: '6' },
    { id: 'market', title: bi('A visit to the market', 'बाज़ार की सैर'), ref: '6' },
    { id: 'words', title: bi('Words and sentences', 'शब्द और वाक्य'), ref: '6' },
  ],
  lessons: [fruitsVeg, fruitsForAll, forOn, market1, market2, sightWords, many, pictureSentences, colourNames, areThese],
};
