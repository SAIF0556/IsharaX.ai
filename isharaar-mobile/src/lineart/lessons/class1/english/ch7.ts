/**
 * Picture lessons for Class 1 English, chapter 7: The Food we Eat (हमारा भोजन). Book: Mridang, aemr107.pdf
 * (pages 98 to 108). English words stay in English in both languages; the Hindi caption explains them.
 * Clapping for syllables becomes word cards split into parts with a dot per part; the riddles are retold in
 * our own words.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, pic, say, spread } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

// ---------------------------------------------------------------------------------------------------
// Pages 98 to 100: lunch boxes and sharing (our own pictures).

/** What each child brought, as the book lists it. */
export const LUNCH: ReadonlyArray<readonly [string, string]> = [
  ['poori with aloo sabzi', 'poori'],
  ['roti with sabzi', 'roti'],
  ['fruits', 'banana'],
  ['idli with chutney', 'idli'],
  ['gobhi paratha', 'paratha'],
  ['chilla', 'chilla'],
];

/** Two children, each with a lunch box at the side and a bubble saying what is in it. */
function lunchPair(d: Draw, a: readonly [string, string], b: readonly [string, string]): void {
  ground(d);
  [a, b].forEach(([words, food], i) => {
    const x = i ? 240 : 70;
    const at = i * 1.6;
    front(d, { at: [x, 196], pose: 'stand', look: i ? 'boy' : 'girl', height: 76, start: at });
    draw(d, 'lunchbox', { at: [x + (i ? -34 : 34), 168], size: 16, start: at + 0.3 });
    pic(d, food, [x + (i ? -34 : 34), 140], 12, at + 0.6);
    say(d, i ? [196, 70] : [124, 26], `I have ${words}.`, [x, 96], { at: at + 0.9, size: 12, w: 200 });
  });
}

const lunchBoxes: Lesson = {
  id: 'c1-english-ch7-lunch-boxes',
  section: 'lunch',
  title: bi('What is in your lunch box?', 'तुम्हारे टिफ़िन में क्या है?'),
  steps: [
    step('poori-roti', bi('I have poori with aloo sabzi. I have roti with sabzi.', 'मेरे पास आलू सब्ज़ी के साथ poori है। मेरे पास सब्ज़ी के साथ roti है।'), d => lunchPair(d, LUNCH[0] ?? ['', ''], LUNCH[1] ?? ['', '']), ['lunch', 'have']),
    step(
      'fruits-idli',
      bi('I have fruits. I got idli with chutney.', 'मेरे पास फल (fruits) हैं। मैं चटनी के साथ idli लाया।'),
      d => lunchPair(d, LUNCH[2] ?? ['', ''], LUNCH[3] ?? ['', '']),
      ['fruits'],
      q(bi('What did the boy bring?', 'लड़का क्या लाया?'), [w('idli with chutney'), w('roti'), w('fruits')], 0, bi('He got idli with chutney.', 'वह चटनी के साथ idli लाया।')),
    ),
    step('paratha-chilla', bi('I brought gobhi paratha. I have chilla in my box. Another child got Godok.', 'मैं गोभी paratha लाई। मेरे डिब्बे में chilla है। एक बच्चा Godok लाया।'), d => lunchPair(d, LUNCH[4] ?? ['', ''], LUNCH[5] ?? ['', '']), ['food']),
  ],
};

const sharing: Lesson = {
  id: 'c1-english-ch7-sharing',
  section: 'lunch',
  title: bi('Sharing lunch', 'खाना बाँटना'),
  steps: [
    step('no-lunch', bi('"My mother is sick. No lunch for me," says a girl.', 'एक लड़की कहती है, "मेरी माँ बीमार है। आज मेरे लिए खाना नहीं।"'), d => {
      ground(d);
      front(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 100 });
      say(d, [200, 50], 'No lunch for me.', [130, 76], { at: 0.6, size: 15 });
    }, ['sick', 'lunch']),
    step(
      'share',
      bi('Her friends share. "Have my paratha." "Take my chilla."', 'उसके दोस्त बाँटते हैं। "मेरा paratha लो।" "मेरा chilla लो।"'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'stand', look: 'girl', height: 90 });
        front(d, { at: [60, 196], pose: 'armsOut', look: 'boy', height: 90, start: 0.4 });
        front(d, { at: [260, 196], pose: 'armsOut', look: 'girl', height: 90, start: 1.4 });
        pic(d, 'paratha', [100, 110], 14, 0.6);
        say(d, [70, 36], 'Have my paratha.', [64, 76], { at: 0.8, size: 12, w: 120 });
        pic(d, 'chilla', [220, 110], 14, 1.6);
        say(d, [250, 36], 'Take my chilla.', [256, 76], { at: 1.8, size: 12, w: 120 });
      },
      ['share'],
    ),
    step(
      'thank-you',
      bi('"Thank you!" she says, smiling.', 'वह मुस्कुराकर कहती है, "Thank you! (धन्यवाद)"'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'namaste', look: 'girl', height: 100 });
        say(d, [240, 60], 'Thank you!', [180, 80], { at: 0.6, size: 18 });
      },
      ['today'],
      q(bi('What does the girl say to her friends?', 'लड़की दोस्तों से क्या कहती है?'), [w('Thank you!'), w('Go away!'), w('No lunch.')], 0, bi('They shared, so she says thank you.', 'दोस्तों ने खाना बाँटा, तो वह धन्यवाद कहती है।')),
    ),
  ],
};

/** Page 100: new words, by picture. */
export const NEW_WORDS = ['lunch', 'share', 'sick', 'smiling', 'fruits', 'thank you'] as const;

const newWords: Lesson = {
  id: 'c1-english-ch7-new-words',
  section: 'lunch',
  title: bi('New words: lunch, share, sick', 'नए शब्द: lunch, share, sick'),
  steps: [
    step('lunch-share-sick', bi('lunch: food at midday. share: give some to others. sick: not well.', 'lunch: दोपहर का खाना। share: दूसरों को देना। sick: बीमार।'), d => {
      ground(d);
      draw(d, 'lunchbox', { at: [60, 150], size: 30, start: 0 });
      d.text([60, 222], 'lunch', { size: 16, at: 0.3 });
      front(d, { at: [140, 196], pose: 'armsOut', look: 'boy', height: 70, start: 0.6 });
      front(d, { at: [190, 196], pose: 'stand', look: 'girl', height: 70, start: 0.7 });
      d.text([165, 222], 'share', { size: 16, at: 0.9 });
      thing(d, 'bed', { at: [270, 196], size: 34, start: 1.2 });
      d.circle([248, 160], 9, { stroke: 3, at: 1.4 });
      d.text([270, 222], 'sick', { size: 16, at: 1.6 });
    }, ['lunch', 'share', 'sick']),
    step(
      'smiling-fruits-thanks',
      bi('smiling: a happy face. fruits: mango, apple. thank you: said when someone helps.', 'smiling: ख़ुश चेहरा। fruits: फल। thank you: मदद मिलने पर कहते हैं।'),
      d => {
        d.circle([60, 100], 34, { stroke: 3 });
        d.dot([[48, 92]], { r: 3 });
        d.dot([[72, 92]], { r: 3 });
        d.path([[44, 110], [52, 118], [60, 120], [68, 118], [76, 110]], { stroke: 3, at: 0.3 });
        d.text([60, 170], 'smiling', { size: 15, at: 0.5 });
        pic(d, 'mango', [150, 100], 16, 0.8);
        pic(d, 'apple', [180, 100], 16, 0.9);
        d.text([165, 170], 'fruits', { size: 15, at: 1.1 });
        front(d, { at: [270, 140], pose: 'namaste', look: 'boy', height: 60, start: 1.4 });
        d.text([270, 170], 'thank you', { size: 15, at: 1.6 });
      },
      ['fruits', 'have'],
      q(bi('Your friend gives you a mango. What do you say?', 'दोस्त तुम्हें आम देता है। तुम क्या कहोगे?'), [w('thank you'), w('sick'), w('lunch')], 0, bi('We say thank you when someone shares.', 'कोई बाँटे तो हम thank you कहते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 101: food from farmers (picture sentences, in our own words).

export const FROM: ReadonlyArray<readonly [string, string]> = [
  ['bees', 'honey'],
  ['cows', 'milk'],
  ['milk', 'curd'],
  ['milk', 'butter'],
];

const farmers: Lesson = {
  id: 'c1-english-ch7-farmers',
  section: 'farm',
  title: bi('Food from farmers', 'किसानों से भोजन'),
  steps: [
    step('grow', bi('We eat fruits and vegetables. Farmers grow them.', 'हम फल और सब्ज़ियाँ खाते हैं। किसान (farmers) इन्हें उगाते हैं।'), d => {
      draw(d, 'field', { at: [200, 196], size: 100, start: 0 });
      front(d, { at: [50, 196], pose: 'stand', look: 'adult', height: 110, start: 0.4 });
      ['mango', 'carrot', 'cabbage'].forEach((word, i) => pic(d, word, [160 + i * 44, 150], 12, 0.8 + i * 0.3));
    }, ['farmer', 'food']),
    step(
      'bees',
      bi('Some farmers keep bees. We get honey from bees.', 'कुछ किसान मधुमक्खियाँ पालते हैं। मधुमक्खियों से शहद (honey) मिलता है।'),
      d => {
        draw(d, 'hive', { at: [70, 110], size: 40, start: 0 });
        [0, 1, 2].forEach(i => draw(d, 'bee', { at: [130 + i * 22, 60 + (i % 2) * 20], size: 10, start: 0.4 + i * 0.2 }));
        arrow(d, [120, 130], [200, 130], { at: 1.2, role: 'accent' });
        draw(d, 'honey', { at: [250, 120], size: 34, start: 1.6 });
        d.text([250, 190], 'honey', { size: 16, at: 2, role: 'accent' });
      },
      ['honey'],
      q(bi('We get honey from ...', 'शहद हमें ... से मिलता है।'), [w('bees'), w('cows'), w('trees')], 0, bi('Bees make honey.', 'मधुमक्खियाँ (bees) शहद बनाती हैं।')),
    ),
    step('cows', bi('Some farmers keep cows. We get milk from cows.', 'कुछ किसान गाय पालते हैं। गाय से दूध (milk) मिलता है।'), d => {
      ground(d);
      animal(d, 'cow', { at: [100, 196], scale: 2, start: 0 });
      arrow(d, [170, 150], [220, 150], { at: 0.8, role: 'accent' });
      draw(d, 'milk', { at: [262, 150], size: 30, start: 1.2 });
      d.text([262, 222], 'milk', { size: 16, at: 1.6, role: 'accent' });
    }, ['cow', 'milk']),
    step(
      'curd-butter',
      bi('We make curd and butter from milk. Say thank you to farmers!', 'दूध से दही (curd) और मक्खन (butter) बनता है। किसानों को thank you कहो!'),
      d => {
        draw(d, 'milk', { at: [60, 110], size: 34, start: 0 });
        arrow(d, [100, 100], [170, 70], { at: 0.6, role: 'accent' });
        arrow(d, [100, 120], [170, 150], { at: 0.6, role: 'accent' });
        draw(d, 'curd', { at: [220, 64], size: 30, start: 1 });
        d.text([290, 70], 'curd', { size: 15, at: 1.2 });
        draw(d, 'butter', { at: [220, 160], size: 30, start: 1.4 });
        d.text([290, 166], 'butter', { size: 15, at: 1.6 });
      },
      ['curd', 'butter'],
      q(bi('We make butter from ...', 'मक्खन ... से बनता है।'), [w('milk'), w('honey'), w('bread')], 0, bi('Curd and butter come from milk.', 'दही और मक्खन दूध से बनते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 103: food and its shape.

export const SHAPES: ReadonlyArray<readonly [string, string]> = [
  ['roti', 'circle'],
  ['samosa', 'triangle'],
  ['bread', 'square'],
  ['biscuit', 'rectangle'],
];

/** Draws a shape by name, centred at `c`. */
function shape(d: Draw, name: string, c: Pt, r: number, at: number): void {
  const [x, y] = c;
  if (name === 'circle') {
    d.circle(c, r, { stroke: 3, at });
  } else if (name === 'triangle') {
    d.poly([[x, y - r], [x + r, y + r * 0.8], [x - r, y + r * 0.8]], { stroke: 3, at });
  } else if (name === 'square') {
    d.rect([x - r * 0.85, y - r * 0.85], [x + r * 0.85, y + r * 0.85], { stroke: 3, at });
  } else {
    d.rect([x - r * 1.2, y - r * 0.6], [x + r * 1.2, y + r * 0.6], { stroke: 3, at });
  }
}

const shapes: Lesson = {
  id: 'c1-english-ch7-shapes',
  section: 'farm',
  title: bi('Food and its shape', 'भोजन और उसका आकार'),
  steps: [0, 2].map((from, k) =>
    step(
      k ? 'bread-biscuit' : 'roti-samosa',
      bi(SHAPES.slice(from, from + 2).map(([f, s]) => `A ${f} is a ${s}.`).join(' '), SHAPES.slice(from, from + 2).map(([f, s]) => `${f} का आकार: ${s}।`).join(' ')),
      d => {
        SHAPES.slice(from, from + 2).forEach(([food, name], i) => {
          const y = 64 + i * 96;
          const at = i * 1.6;
          pic(d, food, [70, y], 30, at);
          arrow(d, [120, y], [190, y], { at: at + 0.5, role: 'accent' });
          shape(d, name, [240, y - 6], 26, at + 0.8);
          d.text([240, y + 40], name, { size: 14, at: at + 1, role: 'accent' });
        });
      },
      k ? ['square', 'rectangle'] : ['circle', 'triangle'],
      k
        ? q(bi('What shape is a biscuit?', 'बिस्कुट का आकार क्या है?'), [w('rectangle'), w('circle'), w('triangle')], 0, bi('This biscuit is long with four sides: a rectangle.', 'यह बिस्कुट लंबा है, चार भुजाएँ: rectangle।'))
        : q(bi('What shape is a samosa?', 'समोसे का आकार क्या है?'), [w('triangle'), w('circle'), w('square')], 0, bi('A samosa has three sides: a triangle.', 'समोसे की तीन भुजाएँ हैं: triangle।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 104 and 105: words in one part and in two parts (claps become dots).

export const ONE_PART = ['man', 'food', 'cat', 'hut', 'eat', 'mat', 'go', 'come', 'sit'] as const;
export const TWO_PART: ReadonlyArray<readonly [string, string]> = [
  ['far', 'mer'],
  ['car', 'rot'],
  ['mar', 'ket'],
  ['brin', 'jal'],
  ['man', 'go'],
  ['break', 'fast'],
  ['din', 'ner'],
];

const onePart: Lesson = {
  id: 'c1-english-ch7-one-part',
  section: 'words',
  title: bi('Words in one part', 'एक हिस्से वाले शब्द'),
  steps: [0, 5].map((from, k) =>
    step(
      k ? 'words-2' : 'words-1',
      bi(`${ONE_PART.slice(from, from + 5).join(', ')}: one part, one dot.`, `${ONE_PART.slice(from, from + 5).join(', ')}: एक हिस्सा, एक बिंदु।`),
      d => {
        ONE_PART.slice(from, from + 5).forEach((word, i) => {
          const x = spread(Math.min(5, ONE_PART.length - from), 62)[i] ?? 160;
          card(d, [x, 100], word, { size: 18, w: 54, h: 36, at: i * 0.5 });
          d.dot([[x, 140]], { r: 6, role: 'accent', at: i * 0.5 + 0.3 });
        });
      },
      [],
      k ? q(bi('How many parts does come have?', 'come के कितने हिस्से हैं?'), [w('1'), w('2'), w('3')], 0, bi('come is said in one go: one part.', 'come एक बार में बोला जाता है: एक हिस्सा।')) : undefined,
    ),
  ),
};

const twoParts: Lesson = {
  id: 'c1-english-ch7-two-parts',
  section: 'words',
  title: bi('Words in two parts', 'दो हिस्सों वाले शब्द'),
  steps: [
    [0, 1, 2, 3],
    [4, 5, 6],
  ].map((idx, k) =>
    step(
      k ? 'mango-dinner' : 'farmer-brinjal',
      bi(`${idx.map(i => (TWO_PART[i] ?? []).join('-')).join(', ')}: two parts, two dots.`, `${idx.map(i => (TWO_PART[i] ?? []).join('-')).join(', ')}: दो हिस्से, दो बिंदु।`),
      d => {
        idx.forEach((i, r) => {
          const [a, b] = TWO_PART[i] ?? ['', ''];
          const y = 40 + r * 48;
          const at = r * 0.7;
          card(d, [110, y], a, { size: 17, w: 70, h: 32, at });
          card(d, [184, y], b, { size: 17, w: 70, h: 32, at: at + 0.2, role: 'accent' });
          d.dot([[40, y - 4], [56, y - 4]], { r: 5, role: 'accent', at: at + 0.3 });
          d.text([270, y + 6], a + b, { size: 16, at: at + 0.4 });
        });
      },
      k ? ['mango'] : ['farmer', 'market'],
      k
        ? q(bi('break + fast makes which word?', 'break + fast से कौन-सा शब्द बनता है?'), [w('breakfast'), w('dinner'), w('lunch')], 0, bi('break and fast make breakfast.', 'break और fast मिलकर breakfast (नाश्ता)।'))
        : q(bi('How many parts does farmer have?', 'farmer के कितने हिस्से हैं?'), [w('2'), w('1'), w('3')], 0, bi('far-mer: two parts.', 'far-mer: दो हिस्से।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 106: pictures and sentences (this for one, these for many).

export const SENTENCES: ReadonlyArray<readonly [string, string]> = [
  ['This cow is brown.', 'cow'],
  ['These are four oranges.', 'orange'],
  ['This is a purple cap.', 'cap'],
  ['This is my lunch.', 'lunchbox'],
  ['This is a green jeep.', 'jeep'],
];

const sentences: Lesson = {
  id: 'c1-english-ch7-this-these',
  section: 'words',
  title: bi('This is ..., These are ...', 'This (एक) और These (कई)'),
  steps: [
    [0, 1],
    [2, 3, 4],
  ].map((idx, k) =>
    step(
      k ? 'cap-lunch-jeep' : 'cow-oranges',
      bi(idx.map(i => SENTENCES[i]?.[0]).join(' '), `${idx.map(i => SENTENCES[i]?.[0]).join(' ')} (this: एक, these: कई)`),
      d => {
        idx.forEach((i, r) => {
          const [sentence, word] = SENTENCES[i] ?? ['', ''];
          const rows = idx.length;
          const y = 50 + r * (rows === 2 ? 90 : 66);
          const at = r * 1.2;
          if (word === 'orange') {
            [0, 1, 2, 3].forEach(j => pic(d, 'orange', [36 + j * 22, y], 10, at + j * 0.1));
          } else if (word === 'cow') {
            animal(d, 'cow', { at: [70, y + 22], scale: 1, start: at });
          } else {
            pic(d, word, [70, y], 20, at);
          }
          d.text([210, y + 6], sentence, { size: 15, at: at + 0.4 });
        });
      },
      k ? ['cap', 'jeep'] : ['cow', 'orange'],
      k
        ? q(bi('This is a green ___.', 'यह एक हरी ___ है।'), [w('jeep'), w('cow'), w('cap')], 0, bi('The green one in the picture is a jeep.', 'चित्र में हरी चीज़ jeep है।'))
        : q(bi('These are four ___.', 'ये चार ___ हैं।'), [w('oranges'), w('cows'), w('caps')], 0, bi('Four oranges: many, so these.', 'चार संतरे: कई हैं, इसलिए these।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 107: riddles, told in our own words (answers on the book's page 118).

export const RIDDLES: ReadonlyArray<readonly [Bi, string]> = [
  [bi('I am a fruit. My name is also my colour.', 'मैं एक फल हूँ। मेरा नाम ही मेरा रंग है।'), 'orange'],
  [bi('I am brown and hard outside, white and soft inside.', 'मैं बाहर से भूरा और सख़्त, अंदर से सफ़ेद और नरम हूँ।'), 'coconut'],
  [bi('I am a pink or white vegetable. Cut me and you cry.', 'मैं गुलाबी या सफ़ेद सब्ज़ी हूँ। मुझे काटो तो आँसू आते हैं।'), 'onion'],
  [bi('I am a green or purple fruit. I grow in a bunch.', 'मैं हरा या बैंगनी फल हूँ। मैं गुच्छे में उगता हूँ।'), 'grapes'],
];

const riddleChecks: ReadonlyArray<Check | undefined> = [
  undefined,
  q(bi('Brown outside, white inside. Who am I?', 'बाहर भूरा, अंदर सफ़ेद। मैं कौन हूँ?'), [w('coconut'), w('onion'), w('orange')], 0, bi('A coconut is brown outside and white inside.', 'नारियल (coconut) बाहर भूरा और अंदर सफ़ेद होता है।')),
  undefined,
  q(bi('I grow in a bunch. Who am I?', 'मैं गुच्छे में उगता हूँ। मैं कौन हूँ?'), [w('grapes'), w('coconut'), w('onion')], 0, bi('Grapes grow in a bunch.', 'अंगूर (grapes) गुच्छे में उगते हैं।')),
];

const riddles: Lesson = {
  id: 'c1-english-ch7-riddles',
  section: 'riddles',
  title: bi('Riddles: who am I?', 'पहेलियाँ: मैं कौन हूँ?'),
  steps: RIDDLES.map(([clue, answer], k) =>
    step(
      answer,
      bi(`${clue.en} Who am I? I am ${answer === 'grapes' ? 'grapes' : `an ${answer}`.replace(/^an ([^aeiou])/, 'a $1')}.`, `${clue.hi} उत्तर: ${answer}।`),
      d => {
        d.text([160, 60], '?', { size: 60, role: 'accent' });
        pic(d, answer, [160, 130], 34, 2);
        d.text([160, 214], answer, { size: 20, at: 2.4 });
      },
      [answer === 'grapes' ? 'grapes' : answer],
      riddleChecks[k],
    ),
  ),
};

export const CHAPTER_7: Chapter = {
  klass: 1,
  subject: 'english',
  number: 7,
  topicId: 'class1.english.7',
  title: chapterTitle(1, 'english', 7),
  sections: [
    { id: 'lunch', title: bi('Lunch time', 'खाने का समय'), ref: '7' },
    { id: 'farm', title: bi('Food from farmers', 'किसानों से भोजन'), ref: '7' },
    { id: 'words', title: bi('Fun with words', 'शब्दों का खेल'), ref: '7' },
    { id: 'riddles', title: bi('Riddles', 'पहेलियाँ'), ref: '7' },
  ],
  lessons: [lunchBoxes, sharing, newWords, farmers, shapes, onePart, twoParts, sentences, riddles],
};
