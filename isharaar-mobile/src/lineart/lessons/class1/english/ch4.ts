/**
 * Picture lessons for Class 1 English, chapter 4: The Cap-seller and the Monkeys (टोपीवाला और बंदर). Book: Mridang,
 * aemr104.pdf (pages 54 to 74). English words stay in English in both languages; the Hindi caption explains them.
 * The song "Butterflies" is shown as movement; clapping for words and syllables becomes counting word cards and
 * word parts; "first sound" becomes first letter.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, draw, pic, say, spread, tick } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

// ---------------------------------------------------------------------------------------------------
// The story (pages 54 to 56), in our own words and drawings.

const TREE_X = 236;
const BRANCH_Y = 100;
/** Where the monkeys sit on the branch. */
export const MONKEY_XS = [112, 152, 192] as const;
const MONKEY_SIZE = 14;
/** Top of a sitting monkey's head (where its cap goes). */
const capOn = (x: number): Pt => [x, BRANCH_Y - MONKEY_SIZE * 1.8];

/** The tree of the story: trunk on the right, a branch for the monkeys. */
function capTree(d: Draw, at = 0): void {
  ground(d);
  d.path([[TREE_X - 9, 196], [TREE_X - 9, 60]], { stroke: 4, at });
  d.path([[TREE_X + 9, 196], [TREE_X + 9, 60]], { stroke: 4, at });
  d.path([[TREE_X - 9, BRANCH_Y + 4], [86, BRANCH_Y - 2]], { stroke: 5, at: at + 0.1 });
  ([[TREE_X, 40, 30], [TREE_X - 46, 50, 20], [TREE_X + 44, 52, 20]] as Array<[number, number, number]>).forEach(([x, y, r], i) =>
    d.circle([x, y], r, { role: 'primary', stroke: 3, at: at + 0.2 + i * 0.1 }),
  );
}

/** The monkeys on the branch; with `caps`, each wears a cap. */
function monkeys(d: Draw, at: number, caps = false): void {
  MONKEY_XS.forEach((x, i) => {
    draw(d, 'monkey', { at: [x, BRANCH_Y], size: MONKEY_SIZE, start: at + i * 0.2 });
    if (caps) {
      draw(d, 'cap', { at: capOn(x), size: 7, start: at + 0.4 + i * 0.2 });
    }
  });
}

/** A basket on the ground with `n` caps in it. */
function basketOfCaps(d: Draw, c: Pt, n: number, at: number): void {
  thing(d, 'basket', { at: c, size: 16, start: at });
  for (let i = 0; i < n; i++) {
    draw(d, 'cap', { at: [c[0] - 8 + i * 8, c[1] - 16], size: 6, start: at + 0.2 });
  }
}

/** The basket of caps on the head of a man `h` tall standing at `foot` (his head top is about 1.19 h up). */
function basketOnHead(d: Draw, foot: Pt, h: number, at: number, move?: { at: number; dur: number; translate: Pt }): void {
  const top = foot[1] - 1.19 * h;
  thing(d, 'basket', { at: [foot[0], top - 11], size: 12, start: at, move });
  [0, 1, 2].forEach(i => draw(d, 'cap', { at: [foot[0] - 8 + i * 8, top - 24], size: 6, start: at + 0.3, move }));
}

/** Little marks beside something that moves (shaking, waving). */
function shakes(d: Draw, c: Pt, at: number): void {
  d.path([[c[0] - 8, c[1] - 6], [c[0] - 12, c[1]], [c[0] - 8, c[1] + 6]], { role: 'accent', stroke: 2, at });
  d.path([[c[0] + 8, c[1] - 6], [c[0] + 12, c[1]], [c[0] + 8, c[1] + 6]], { role: 'accent', stroke: 2, at });
}

const storyA: Lesson = {
  id: 'c1-english-ch4-cap-seller',
  section: 'story',
  title: bi('The cap-seller sleeps', 'टोपीवाला सो जाता है'),
  steps: [
    step(
      'seller',
      bi('A man sold caps. He carried them in a basket on his head.', 'एक आदमी टोपियाँ (caps) बेचता था। वह उन्हें सिर पर टोकरी (basket) में रखता था।'),
      d => {
        ground(d);
        person(d, { at: [130, 196], pose: 'walk', look: 'adult', height: 120 });
        basketOnHead(d, [134, 196], 120, 0.6);
        d.text([240, 90], 'cap-seller', { size: 16, at: 1.4, role: 'accent' });
      },
      ['cap', 'basket'],
      q(bi('What did the man sell?', 'वह आदमी क्या बेचता था?'), [w('caps'), w('mangoes'), w('books')], 0, bi('He was a cap-seller.', 'वह टोपीवाला (cap-seller) था।')),
    ),
    step(
      'sleep',
      bi('One day he slept under a tree. Monkeys were on the tree.', 'एक दिन वह पेड़ के नीचे सो गया। पेड़ पर बंदर थे।'),
      d => {
        capTree(d);
        monkeys(d, 0.6);
        person(d, { at: [215, 190], pose: 'stand', look: 'adult', height: 110, rotate: -90, start: 1.2 });
        basketOfCaps(d, [278, 182], 3, 1.6);
        d.text([100, 150], 'z', { size: 14, at: 2.2, role: 'accent' });
        d.text([84, 136], 'Z', { size: 18, at: 2.5, role: 'accent' });
      },
      ['tree', 'monkey', 'sleep'],
    ),
    step(
      'take',
      bi('The monkeys came down. They took away all the caps.', 'बंदर नीचे आए। वे सारी टोपियाँ ले गए।'),
      d => {
        capTree(d);
        monkeys(d, 0.2);
        person(d, { at: [215, 190], pose: 'stand', look: 'adult', height: 110, rotate: -90, start: 0.4 });
        thing(d, 'basket', { at: [278, 182], size: 16, start: 0.6 });
        MONKEY_XS.forEach((x, i) => {
          const from: Pt = [270 + i * 8, 166];
          const to = capOn(x);
          draw(d, 'cap', { at: from, size: 7, start: 0.8, move: { at: 1.6 + i * 0.5, dur: 0.6, translate: [to[0] - from[0], to[1] - from[1]] } });
        });
      },
      ['cap'],
      q(bi('Who took the caps?', 'टोपियाँ कौन ले गया?'), [w('the monkeys'), w('the man'), w('a cat')], 0, bi('The monkeys came down and took them.', 'बंदर नीचे आए और टोपियाँ ले गए।')),
    ),
  ],
};

const storyB: Lesson = {
  id: 'c1-english-ch4-cap-seller-idea',
  section: 'story',
  title: bi('The cap-seller has an idea', 'टोपीवाले की तरकीब'),
  steps: [
    step(
      'wake',
      bi('He woke up. The basket was empty! The monkeys wore his caps.', 'वह जागा। टोकरी ख़ाली थी! बंदरों ने उसकी टोपियाँ पहन रखी थीं।'),
      d => {
        capTree(d);
        monkeys(d, 0.2, true);
        front(d, { at: [280, 196], pose: 'stand', look: 'adult', height: 115, start: 0.8 });
        thing(d, 'basket', { at: [60, 184], size: 16, start: 1.2 });
        d.text([60, 150], 'empty', { size: 14, at: 1.6, role: 'accent' });
      },
      ['cap'],
      q(bi('Where were the caps now?', 'अब टोपियाँ कहाँ थीं?'), [w('on the monkeys'), w('in the basket'), w('on the ground')], 0, bi('The monkeys were wearing the caps.', 'बंदरों ने टोपियाँ पहन रखी थीं।')),
    ),
    step(
      'copy',
      bi('He shook his fists. He scratched his head. The monkeys did the same.', 'उसने मुट्ठियाँ हिलाईं, सिर खुजाया। बंदरों ने भी वैसा ही किया।'),
      d => {
        capTree(d);
        monkeys(d, 0.2, true);
        front(d, { at: [280, 196], pose: 'armsUp', look: 'adult', height: 115, start: 0.6 });
        shakes(d, [280, 70], 1.2);
        MONKEY_XS.forEach((x, i) => shakes(d, [x, BRANCH_Y - 14], 1.8 + i * 0.2));
        d.text([150, 140], 'the same!', { size: 16, at: 2.6, role: 'accent' });
      },
      [],
      q(bi('The man scratched his head. What did the monkeys do?', 'आदमी ने सिर खुजाया। बंदरों ने क्या किया?'), [w('scratched their heads'), w('went to sleep'), w('ate mangoes')], 0, bi('The monkeys copied the man.', 'बंदर आदमी की नकल कर रहे थे।')),
    ),
    step(
      'idea',
      bi('He threw his cap into the basket. The monkeys did the same!', 'उसने अपनी टोपी टोकरी में फेंकी। बंदरों ने भी वैसा ही किया!'),
      d => {
        capTree(d);
        monkeys(d, 0.2);
        person(d, { at: [290, 196], pose: 'throw', look: 'adult', height: 100, facing: 'left', start: 0.4 });
        thing(d, 'basket', { at: [70, 184], size: 18, start: 0.4 });
        draw(d, 'cap', { at: [262, 100], size: 8, start: 0.8, move: { at: 1.2, dur: 0.8, translate: [-196, 70] } });
        MONKEY_XS.forEach((x, i) => {
          const from = capOn(x);
          draw(d, 'cap', { at: from, size: 7, start: 0.4, move: { at: 2.4 + i * 0.4, dur: 0.6, translate: [60 + i * 6 - from[0], 168 - from[1]] } });
        });
      },
      ['cap', 'basket'],
      q(bi('What did the monkeys do with the caps?', 'बंदरों ने टोपियों का क्या किया?'), [w('threw them down'), w('ate them'), w('kept them')], 0, bi('They copied him and threw the caps down.', 'उन्होंने नकल की और टोपियाँ नीचे फेंक दीं।')),
    ),
    step(
      'happy',
      bi('He got all his caps back and went away happily.', 'उसे सारी टोपियाँ वापस मिल गईं। वह ख़ुशी से चला गया।'),
      d => {
        capTree(d);
        monkeys(d, 0.2);
        const away = { at: 1.4, dur: 1.4, translate: [-30, 0] as Pt };
        person(d, { at: [80, 196], pose: 'walk', look: 'adult', height: 115, facing: 'left', start: 0.6, move: away });
        basketOnHead(d, [78, 196], 115, 0.8, away);
        d.text([150, 160], 'happy', { size: 16, at: 2.8, role: 'accent' });
      },
      ['happy'],
    ),
  ],
};

/** Page 58: the four pictures of the story, in the story's order. */
export const STORY_ORDER: readonly Bi[] = [
  bi('He slept under a tree.', 'वह पेड़ के नीचे सोया।'),
  bi('The monkeys took the caps.', 'बंदर टोपियाँ ले गए।'),
  bi('He threw his cap down.', 'उसने अपनी टोपी फेंकी।'),
  bi('He got his caps back.', 'उसे टोपियाँ वापस मिलीं।'),
];
/** Where each story picture sits on the page (a mixed order). */
const PANEL_AT: readonly Pt[] = [[240, 64], [80, 64], [240, 166], [80, 166]];

/** One small story picture, centred at `c`. */
function panel(d: Draw, k: number, c: Pt, at: number): void {
  const [x, y] = c;
  d.rect([x - 70, y - 44], [x + 70, y + 44], { role: 'grid', stroke: 2, at });
  const base = y + 36;
  if (k === 0) {
    person(d, { at: [x + 40, base], pose: 'stand', look: 'adult', height: 60, rotate: -90, start: at + 0.2 });
    d.text([x - 40, y - 12], 'Z', { size: 14, at: at + 0.4, role: 'accent' });
  } else if (k === 1) {
    [-30, 0, 30].forEach((dx, i) => {
      draw(d, 'monkey', { at: [x + dx, base], size: 12, start: at + 0.2 + i * 0.1 });
      draw(d, 'cap', { at: [x + dx, base - 26], size: 6, start: at + 0.4 });
    });
  } else if (k === 2) {
    person(d, { at: [x + 40, base], pose: 'throw', look: 'adult', height: 64, facing: 'left', start: at + 0.2 });
    thing(d, 'basket', { at: [x - 40, base - 10], size: 12, start: at + 0.2 });
    draw(d, 'cap', { at: [x - 10, y - 14], size: 6, start: at + 0.4 });
  } else {
    person(d, { at: [x, base], pose: 'walk', look: 'adult', height: 64, start: at + 0.2 });
    basketOnHead(d, [x + 1, base], 64, at + 0.4);
  }
}

const storyOrder: Lesson = {
  id: 'c1-english-ch4-story-order',
  section: 'story',
  title: bi('Put the story in order', 'कहानी को क्रम में लगाओ'),
  steps: [
    step('mixed', bi('These pictures are mixed up. Which one comes first?', 'ये चित्र मिले-जुले हैं। पहले कौन-सा आता है?'), d => {
      PANEL_AT.forEach((c, k) => panel(d, k, c, k * 0.6));
    }, []),
    step(
      'ordered',
      bi('1 he sleeps, 2 monkeys take the caps, 3 he throws his cap, 4 caps back.', '1 सोया, 2 बंदर टोपियाँ ले गए, 3 टोपी फेंकी, 4 टोपियाँ वापस।'),
      d => {
        PANEL_AT.forEach((c, k) => {
          panel(d, k, c, 0);
          d.circle([c[0] - 58, c[1] - 32], 11, { role: 'accent', stroke: 2.5, at: 1 + k * 0.8 });
          d.text([c[0] - 58, c[1] - 27], String(k + 1), { size: 14, at: 1 + k * 0.8, role: 'accent' });
        });
      },
      [],
      q(bi('What happened first?', 'सबसे पहले क्या हुआ?'), [w('He slept under a tree.'), w('He threw his cap down.'), w('He got his caps back.')], 0, bi('First he slept. Then the monkeys came.', 'पहले वह सोया, फिर बंदर आए।')),
    ),
  ],
};

/** Page 60: "a tree, a monkey, a cap, a basket". */
export const STORY_THINGS = ['tree', 'monkey', 'cap', 'basket'] as const;

const storyThings: Lesson = {
  id: 'c1-english-ch4-story-things',
  section: 'story',
  title: bi('a tree, a monkey, a cap, a basket', 'कहानी की चीज़ें: a tree, a cap'),
  steps: [
    step('things', bi('a tree, a monkey, a cap, a basket.', 'a tree (पेड़), a monkey (बंदर), a cap (टोपी), a basket (टोकरी)।'), d => {
      spread(4, 76).forEach((x, i) => {
        const word = STORY_THINGS[i] ?? 'cap';
        pic(d, word, [x, 100], word === 'tree' ? 40 : 26, i * 0.5);
        d.text([x, 176], `a ${word}`, { size: 16, at: i * 0.5 + 0.3 });
      });
    }, ['tree', 'monkey', 'cap', 'basket']),
    step(
      'which',
      bi('The man carried his caps in it. What is it?', 'आदमी इसमें अपनी टोपियाँ रखता था। यह क्या है?'),
      d => {
        thing(d, 'basket', { at: [140, 130], size: 40, start: 0 });
        [0, 1, 2].forEach(i => draw(d, 'cap', { at: [118 + i * 22, 86], size: 12, start: 0.4 }));
        d.text([250, 140], '?', { size: 48, at: 1, role: 'accent' });
      },
      [],
      q(bi('What is it?', 'यह क्या है?'), [w('a basket'), w('a tree'), w('a cap')], 0, bi('He carried the caps in a basket.', 'वह टोपियाँ टोकरी (basket) में रखता था।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 57: first letters, and circling the words that start the same.

/** Page 57 rows: three words with the same first letter. */
export const FIRST_ROWS: ReadonlyArray<readonly string[]> = [
  ['cap', 'cat', 'coat'],
  ['monkey', 'mango', 'mouse'],
  ['basket', 'bat', 'ball'],
];

/** A word with its first letter apart, in the accent colour. */
function firstWord(d: Draw, c: Pt, word: string, at: number, size = 18): void {
  d.text([c[0] - word.length * size * 0.14, c[1]], word.charAt(0), { size, at, role: 'accent', anchor: 'end' });
  d.text([c[0] - word.length * size * 0.14, c[1]], word.slice(1), { size, at: at + 0.1, anchor: 'start' });
}

const firstLetters: Lesson = {
  id: 'c1-english-ch4-first-letter',
  section: 'letters',
  title: bi('Same first letter', 'एक जैसा पहला अक्षर'),
  steps: FIRST_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      bi(`${row.join(', ')}: they all start with ${row[0]?.charAt(0)}.`, `${row.join(', ')}: सब ${row[0]?.charAt(0)} से शुरू होते हैं।`),
      d => {
        spread(3, 100).forEach((x, i) => {
          const word = row[i] ?? '';
          pic(d, word, [x, 80], word === 'basket' ? 24 : 30, i * 0.5);
          firstWord(d, [x, 160], word, i * 0.5 + 0.3, 20);
        });
        card(d, [160, 212], row[0]?.charAt(0) ?? '', { size: 20, w: 40, h: 32, at: 2 });
      },
      [],
      k === 2 ? q(bi('basket, bat, ball: what is the first letter?', 'basket, bat, ball: पहला अक्षर कौन-सा है?'), [w('b'), w('d'), w('t')], 0, bi('All three start with b.', 'तीनों b से शुरू होते हैं।')) : undefined,
    ),
  ),
};

/** Page 57: circle the words that start like the first one. */
export const CIRCLE_ROWS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['c', ['car', 'tap', 'can', 'rat', 'cat', 'hat', 'cow']],
  ['m', ['mat', 'man', 'pan', 'mango', 'banana', 'mug', 'rug']],
];

const circleSame: Lesson = {
  id: 'c1-english-ch4-circle-same',
  section: 'letters',
  title: bi('Circle the same first letter', 'एक जैसे पहले अक्षर पर घेरा'),
  steps: CIRCLE_ROWS.map(([letter, words], k) =>
    step(
      letter,
      bi(`Circle the words that start with ${letter}.`, `${letter} से शुरू होने वाले शब्दों पर घेरा लगाओ।`),
      d => {
        card(d, [160, 36], letter, { size: 26, w: 46, h: 42, at: 0 });
        words.forEach((word, i) => {
          const x = 160 + ((i % 4) - (i < 4 ? 1.5 : 1)) * 74;
          const y = i < 4 ? 110 : 170;
          d.text([x, y], word, { size: 18, at: 0.3 + i * 0.2 });
          if (word.startsWith(letter)) {
            d.circle([x, y - 6], 30, { role: 'accent', stroke: 2.5, at: 2 + i * 0.2 });
          }
        });
      },
      [],
      k
        ? q(bi('Which word starts like mat?', 'कौन-सा शब्द mat की तरह शुरू होता है?'), [w('mug'), w('rug'), w('pan')], 0, bi('mat and mug both start with m.', 'mat और mug दोनों m से शुरू होते हैं।'))
        : q(bi('Which word starts like cat?', 'कौन-सा शब्द cat की तरह शुरू होता है?'), [w('cow'), w('hat'), w('rat')], 0, bi('cat and cow both start with c.', 'cat और cow दोनों c से शुरू होते हैं।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 60 to 62: animals and things from A to Z.

/** The book's A to Z list (one word for each letter). */
export const ABC_WORDS = [
  'ant', 'bee', 'cat', 'dog', 'elephant', 'fish', 'goat', 'hen', 'inkpot', 'jug', 'kite', 'lion', 'monkey',
  'nest', 'owl', 'parrot', 'quill', 'rat', 'snake', 'tiger', 'uniform', 'van', 'whale', 'x-ray', 'yak', 'zebra',
] as const;

/** A row of pictures with "Aa" above and the word under each. */
function abcRow(d: Draw, words: readonly string[]): void {
  const xs = spread(words.length, words.length > 3 ? 76 : 96);
  words.forEach((word, i) => {
    const x = xs[i] ?? 160;
    const at = i * 0.6;
    d.text([x, 40], `${word.charAt(0).toUpperCase()}${word.charAt(0)}`, { size: 22, at, role: 'accent' });
    pic(d, word, [x, 106], 26, at + 0.2);
    d.text([x, 170], word.charAt(0).toUpperCase() + word.slice(1), { size: 16, at: at + 0.4 });
  });
}

const abcLesson = (id: string, title: Bi, rows: ReadonlyArray<readonly string[]>, check: Check): Lesson => ({
  id,
  section: 'abc',
  title,
  steps: rows.map((row, k) =>
    step(
      row.map(x => x.charAt(0)).join(''),
      bi(`${row.map(x => `${x.charAt(0).toUpperCase()}${x.charAt(0)}: ${x}`).join(', ')}.`, `${row.map(x => `${x.charAt(0).toUpperCase()}${x.charAt(0)}: ${x}`).join(', ')}। (अक्षर और शब्द)`),
      d => abcRow(d, row),
      [],
      k === rows.length - 1 ? check : undefined,
    ),
  ),
});

const abc1 = abcLesson(
  'c1-english-ch4-abc-a-h',
  bi('Ant, Bee, Cat: A to H', 'Ant, Bee, Cat: A से H'),
  [ABC_WORDS.slice(0, 4), ABC_WORDS.slice(4, 8)],
  q(bi('Which word starts with G?', 'कौन-सा शब्द G से शुरू होता है?'), [w('Goat'), w('Hen'), w('Fish')], 0, bi('Gg: Goat.', 'Gg से Goat।')),
);
const abc2 = abcLesson(
  'c1-english-ch4-abc-i-p',
  bi('Inkpot, Jug, Kite: I to P', 'Inkpot, Jug, Kite: I से P'),
  [ABC_WORDS.slice(8, 12), ABC_WORDS.slice(12, 16)],
  q(bi('Which word starts with O?', 'कौन-सा शब्द O से शुरू होता है?'), [w('Owl'), w('Nest'), w('Parrot')], 0, bi('Oo: Owl.', 'Oo से Owl।')),
);
const abc3 = abcLesson(
  'c1-english-ch4-abc-q-z',
  bi('Quill, Rat, Snake: Q to Z', 'Quill, Rat, Snake: Q से Z'),
  [ABC_WORDS.slice(16, 19), ABC_WORDS.slice(19, 22), ABC_WORDS.slice(22, 26)],
  q(bi('Which word starts with W?', 'कौन-सा शब्द W से शुरू होता है?'), [w('Whale'), w('Van'), w('Yak')], 0, bi('Ww: Whale.', 'Ww से Whale।')),
);

// ---------------------------------------------------------------------------------------------------
// Pages 63 to 65: the song "Butterflies" (up, down, in, out) shown as movement, and "on the tree / on the
// ground / in the sky".

/** The song's four moves, in order. */
export const MOVES = ['up', 'down', 'in', 'out'] as const;

const flyMove = (move: (typeof MOVES)[number]): { from: Pt[]; by: Pt } => {
  const row = (y: number): Pt[] => [[100, y], [150, y + 10], [200, y]];
  if (move === 'up') {
    return { from: row(170), by: [0, -110] };
  }
  if (move === 'down') {
    return { from: row(50), by: [0, 110] };
  }
  if (move === 'in') {
    return { from: [[60, 70], [150, 40], [260, 70]], by: [0, 0] };
  }
  return { from: [[150, 160], [160, 166], [170, 160]], by: [0, 0] };
};

/** Where the butterflies fly when they come out of the box. */
const OUT: readonly Pt[] = [[-90, -100], [0, -130], [100, -100]];

const butterflies: Lesson = {
  id: 'c1-english-ch4-butterflies',
  section: 'song',
  title: bi('Butterflies: up, down, in, out', 'तितलियाँ: up, down, in, out'),
  steps: [
    ...MOVES.map((move, k) =>
      step(
        move,
        bi(`Butterflies, butterflies, ${move}, ${move}, ${move}.`, `तितलियाँ (butterflies) ${move === 'up' ? 'ऊपर' : move === 'down' ? 'नीचे' : move === 'in' ? 'अंदर' : 'बाहर'} जाती हैं: ${move}।`),
        d => {
          const { from, by } = flyMove(move);
          if (move === 'in' || move === 'out') {
            draw(d, 'boxOpen', { at: [160, 170], size: 30, start: 0 });
          }
          from.forEach((p, i) => {
            const target: Pt = move === 'in' ? [146 + i * 14 - p[0], 184 - p[1]] : move === 'out' ? (OUT[i] ?? by) : by;
            animal(d, 'butterfly', { at: p, scale: 0.8, start: 0.2 + i * 0.2, move: { at: 1.2 + i * 0.3, dur: 1.2, translate: target } });
          });
          if (move === 'up' || move === 'down') {
            arrow(d, [270, move === 'up' ? 180 : 40], [270, move === 'up' ? 40 : 180], { at: 0.6, role: 'accent' });
          }
          d.text([60, 214], move, { size: 22, at: 0.6, role: 'accent' });
        },
        k === 0 ? ['butterfly'] : [],
        k === 2 ? q(bi('The butterflies go into the box. Which word?', 'तितलियाँ डिब्बे के अंदर जाती हैं। कौन-सा शब्द?'), [w('in'), w('out'), w('up')], 0, bi('Into the box is in.', 'अंदर जाना: in।')) : undefined,
      ),
    ),
    step(
      'count',
      bi('Count the words in one line: 5 words.', 'एक पंक्ति के शब्द गिनो: 5 शब्द।'),
      d => {
        const words = ['Butterflies,', 'butterflies,', 'up,', 'up,', 'up.'];
        const xs = [52, 140, 210, 248, 286];
        words.forEach((word, i) => {
          d.text([xs[i] ?? 0, 100], word, { size: 16, at: i * 0.6 });
          d.circle([xs[i] ?? 0, 140], 12, { role: 'accent', stroke: 2.5, at: i * 0.6 + 0.3 });
          d.text([xs[i] ?? 0, 145], String(i + 1), { size: 14, at: i * 0.6 + 0.3, role: 'accent' });
        });
      },
      [],
      q(bi('How many words are in the line?', 'पंक्ति में कितने शब्द हैं?'), [w('5'), w('3'), w('4')], 0, bi('Butterflies, butterflies, up, up, up: 5 words.', 'Butterflies, butterflies, up, up, up: 5 शब्द।')),
    ),
  ],
};

/** "I see ___ on the tree / on the ground / in the sky." */
const whereSee: Lesson = {
  id: 'c1-english-ch4-where',
  section: 'song',
  title: bi('On the tree, on the ground, in the sky', 'पेड़ पर, ज़मीन पर, आसमान में'),
  steps: [
    step('tree', bi('Look up! I see a monkey on the tree.', 'ऊपर देखो! I see a monkey on the tree.'), d => {
      capTree(d);
      draw(d, 'monkey', { at: [140, BRANCH_Y], size: 20, start: 0.8 });
      arrow(d, [60, 190], [60, 120], { at: 1.4, role: 'accent' });
      d.text([140, 214], 'on the tree', { size: 18, at: 1.6, role: 'accent' });
    }, ['monkey', 'tree']),
    step('ground', bi('Look down! I see a cat on the ground.', 'नीचे देखो! I see a cat on the ground.'), d => {
      capTree(d);
      animal(d, 'cat', { at: [110, 196], scale: 1.2, start: 0.8 });
      d.text([110, 222], 'on the ground', { size: 18, at: 1.6, role: 'accent' });
    }, ['cat']),
    step(
      'sky',
      bi('Look up! I see a bird in the sky.', 'ऊपर देखो! I see a bird in the sky.'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [260, 50], size: 20, start: 0.2 });
        thing(d, 'cloud', { at: [80, 60], size: 26, start: 0.4 });
        animal(d, 'bird', { at: [170, 80], scale: 1, start: 0.8 });
        d.text([170, 150], 'in the sky', { size: 18, at: 1.6, role: 'accent' });
      },
      ['sky'],
      q(bi('Where is the bird?', 'चिड़िया कहाँ है?'), [w('in the sky'), w('on the ground'), w('in a box')], 0, bi('The bird flies in the sky.', 'चिड़िया आसमान (sky) में उड़ती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 66 and 67: words with p, matching letters, same first letters, words in two parts.

/** Page 66: the words of the "p" box; `true` when the word has p in it. */
export const P_WORDS = ['put', 'mat', 'sat', 'cap', 'top', 'cat', 'pat', 'fan', 'apple', 'pink', 'tan', 'tap'] as const;
export const hasP = (word: string): boolean => word.includes('p');

const pWords: Lesson = {
  id: 'c1-english-ch4-letter-p',
  section: 'words',
  title: bi('Words with p in them', 'p वाले शब्द'),
  steps: [0, 6].map((from, k) =>
    step(
      k ? 'row-2' : 'row-1',
      bi('Look for p in each word. Circle the words with p.', 'हर शब्द में p ढूँढो। p वाले शब्दों पर घेरा लगाओ।'),
      d => {
        P_WORDS.slice(from, from + 6).forEach((word, i) => {
          const x = 160 + ((i % 3) - 1) * 96;
          const y = i < 3 ? 80 : 160;
          [...word].forEach((ch, j) => d.text([x + (j - (word.length - 1) / 2) * 15, y], ch, { size: 24, at: i * 0.3, role: ch === 'p' ? 'accent' : 'ink' }));
          if (hasP(word)) {
            d.circle([x, y - 8], 16 + word.length * 6, { role: 'accent', stroke: 2.5, at: 2.2 + i * 0.2 });
          }
        });
      },
      [],
      k
        ? q(bi('Which word has p in it?', 'किस शब्द में p है?'), [w('tap'), w('fan'), w('tan')], 0, bi('t-a-p: tap has p at the end.', 't-a-p: tap के आख़िर में p है।'))
        : q(bi('Which word has p in it?', 'किस शब्द में p है?'), [w('top'), w('mat'), w('cat')], 0, bi('t-o-p: top has p at the end.', 't-o-p: top के आख़िर में p है।')),
    ),
  ),
};

/** Page 66: rows of letters; the letter that is there twice is the matching one. */
export const MATCH_ROWS: ReadonlyArray<readonly string[]> = [
  ['T', 'F', 'p', 'F', 'r'],
  ['b', 'C', 'd', 'b', 'q'],
  ['o', 'q', 'n', 'o', 'r'],
  ['W', 'x', 'M', 'W', 'V'],
];
export const matching = (row: readonly string[]): string => row.find(l => row.filter(m => m === l).length === 2) ?? '';

const matchLetters: Lesson = {
  id: 'c1-english-ch4-matching-letters',
  section: 'words',
  title: bi('Find the matching letters', 'एक जैसे अक्षर ढूँढो'),
  steps: [0, 2].map((from, k) =>
    step(
      k ? 'rows-3-4' : 'rows-1-2',
      bi('One letter is there two times. Circle both.', 'एक अक्षर दो बार आया है। दोनों पर घेरा लगाओ।'),
      d => {
        MATCH_ROWS.slice(from, from + 2).forEach((row, r) => {
          const y = 80 + r * 90;
          const same = matching(row);
          row.forEach((l, i) => {
            const x = 160 + (i - 2) * 56;
            d.text([x, y], l, { size: 36, at: r * 1.6 + i * 0.2 });
            if (l === same) {
              d.circle([x, y - 12], 24, { role: 'accent', stroke: 3, at: r * 1.6 + 1.2 });
            }
          });
        });
      },
      [],
      k
        ? q(bi('Which letter is the same as W?', 'कौन-सा अक्षर W जैसा है?'), [w('W'), w('M'), w('V')], 0, bi('M is W upside down; it is not the same.', 'M उल्टा W जैसा दिखता है, पर अलग अक्षर है।'))
        : q(bi('Which letter is the same as b?', 'कौन-सा अक्षर b जैसा है?'), [w('b'), w('d'), w('q')], 0, bi('d and q face other ways. Only b matches.', 'd और q दूसरी ओर मुड़े हैं। सिर्फ़ b मेल खाता है।')),
    ),
  ),
};

/** Page 67: pairs of words with the same first letter. */
export const SAME_START: ReadonlyArray<readonly [string, string]> = [
  ['hop', 'hide'],
  ['sand', 'socks'],
  ['jump', 'jet'],
  ['run', 'rat'],
  ['dance', 'dog'],
];
/** The right column as the book prints it (mixed up). */
export const SAME_START_RIGHT = ['dog', 'hide', 'socks', 'rat', 'jet'] as const;

const sameStart: Lesson = {
  id: 'c1-english-ch4-same-start',
  section: 'words',
  title: bi('Match the same first letter', 'एक जैसे पहले अक्षर मिलाओ'),
  steps: [
    step(
      'match',
      bi('Join each word to a word with the same first letter.', 'हर शब्द को उसी पहले अक्षर वाले शब्द से जोड़ो।'),
      d => {
        SAME_START.forEach(([left, right], i) => {
          const y = 34 + i * 38;
          const j = SAME_START_RIGHT.indexOf(right as (typeof SAME_START_RIGHT)[number]);
          const yr = 34 + j * 38;
          firstWord(d, [80, y + 6], left, i * 0.2, 18);
          firstWord(d, [250, yr + 6], SAME_START_RIGHT[j] ?? '', i * 0.2, 18);
          d.line([120, y], [205, yr], { role: 'accent', stroke: 2, at: 1.6 + i * 0.5 });
        });
      },
      [],
      q(bi('Which word starts like run?', 'कौन-सा शब्द run की तरह शुरू होता है?'), [w('rat'), w('dog'), w('jet')], 0, bi('run and rat both start with r.', 'run और rat दोनों r से शुरू होते हैं।')),
    ),
    step(
      'pictures',
      bi('hop and hide: both start with h. jump and jet: both start with j.', 'hop और hide: दोनों h से। jump और jet: दोनों j से।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'oneLeg', look: 'girl', height: 90 });
        firstWord(d, [60, 220], 'hop', 0.3);
        thing(d, 'table', { at: [130, 196], size: 30, start: 0.6 });
        front(d, { at: [130, 196], pose: 'squat', look: 'boy', height: 60, start: 0.8 });
        firstWord(d, [130, 220], 'hide', 1);
        front(d, { at: [210, 180], pose: 'armsUp', look: 'boy', height: 90, start: 1.4 });
        firstWord(d, [210, 220], 'jump', 1.6);
        d.path([[246, 56], [296, 56], [304, 52], [296, 48], [254, 48], [246, 38], [240, 38], [244, 52]], { stroke: 2.5, at: 2 });
        d.path([[262, 52], [276, 70], [284, 70], [278, 52]], { stroke: 2.5, at: 2.1 });
        firstWord(d, [276, 96], 'jet', 2.3);
      },
      [],
      q(bi('Which word starts like jump?', 'कौन-सा शब्द jump की तरह शुरू होता है?'), [w('jet'), w('hide'), w('dog')], 0, bi('jump and jet both start with j.', 'jump और jet दोनों j से शुरू होते हैं।')),
    ),
  ],
};

/** Page 67: words made of two parts. */
export const TWO_PARTS: ReadonlyArray<readonly [string, string]> = [
  ['mon', 'key'],
  ['sell', 'er'],
  ['bas', 'ket'],
  ['don', 'key'],
];

const twoParts: Lesson = {
  id: 'c1-english-ch4-two-parts',
  section: 'words',
  title: bi('Words in two parts', 'दो हिस्सों वाले शब्द'),
  steps: [
    step(
      'parts',
      bi('Some words have two parts: mon-key, sell-er, bas-ket, don-key.', 'कुछ शब्दों के दो हिस्से होते हैं: mon-key, sell-er, bas-ket, don-key।'),
      d => {
        TWO_PARTS.forEach(([a, b], i) => {
          const y = 40 + i * 48;
          card(d, [130, y], a, { size: 18, w: 70, h: 32, at: i * 0.7 });
          card(d, [204, y], b, { size: 18, w: 70, h: 32, at: i * 0.7 + 0.2, role: 'accent' });
          d.text([280, y + 6], a + b, { size: 16, at: i * 0.7 + 0.4 });
          d.dot([[80, y - 4], [90, y - 4]], { r: 4, role: 'accent', at: i * 0.7 + 0.5 });
        });
      },
      [],
      q(bi('bas + ket makes which word?', 'bas + ket से कौन-सा शब्द बनता है?'), [w('basket'), w('blanket'), w('pocket')], 0, bi('bas and ket make basket.', 'bas और ket मिलकर basket बनता है।')),
    ),
    step(
      'monkey',
      bi('mon + key = monkey. Two parts, so two dots.', 'mon + key = monkey। दो हिस्से, इसलिए दो बिंदु।'),
      d => {
        draw(d, 'monkey', { at: [80, 170], size: 34, start: 0 });
        card(d, [180, 90], 'mon', { size: 22, w: 76, h: 40, at: 0.6 });
        card(d, [262, 90], 'key', { size: 22, w: 76, h: 40, at: 0.9, role: 'accent' });
        d.dot([[180, 130]], { r: 6, role: 'accent', at: 1.3 });
        d.dot([[262, 130]], { r: 6, role: 'accent', at: 1.5 });
        d.text([221, 180], 'monkey', { size: 24, at: 1.9 });
      },
      ['monkey'],
      q(bi('How many parts does monkey have?', 'monkey के कितने हिस्से हैं?'), [w('2'), w('1'), w('3')], 0, bi('mon and key: 2 parts.', 'mon और key: 2 हिस्से।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 68 to 70: the story "Catch me if you can", in our own words.

/** A mouse hole (the rat's home) at `c`. */
function ratHome(d: Draw, c: Pt, at: number): void {
  d.path([[c[0] - 22, c[1]], ...[0, 1, 2, 3, 4, 5, 6].map(i => [c[0] - 22 * Math.cos((i * Math.PI) / 6), c[1] - 26 * Math.sin((i * Math.PI) / 6)] as Pt)], { role: 'ink', stroke: 3, fill: 'ink', at });
}

const catchMe1: Lesson = {
  id: 'c1-english-ch4-catch-me',
  section: 'cat-rat',
  title: bi('Catch me if you can', 'पकड़ सको तो पकड़ो'),
  steps: [
    step(
      'mat',
      bi('A fat cat sat on a mat. "I can catch you, little rat!" said the cat.', 'एक मोटी बिल्ली चटाई (mat) पर बैठी थी। बोली, "मैं तुम्हें पकड़ लूँगी, छोटे चूहे!"'),
      d => {
        ground(d);
        thing(d, 'mat', { at: [100, 196], size: 50, start: 0 });
        animal(d, 'cat', { at: [100, 190], scale: 1.3, action: 'sit', start: 0.4 });
        draw(d, 'rat', { at: [260, 196], size: 16, start: 0.8, facing: 'left' });
        say(d, [170, 50], 'I can catch you!', [120, 110], { at: 1.4, size: 15 });
      },
      ['cat', 'mat'],
    ),
    step(
      'hat',
      bi('The little rat saw her. It hid in a hat. "No, no, you can\'t!" said the rat.', 'छोटे चूहे ने उसे देखा और टोपी (hat) में छिप गया। बोला, "नहीं, नहीं, तुम नहीं पकड़ सकतीं!"'),
      d => {
        ground(d);
        thing(d, 'mat', { at: [100, 196], size: 50, start: 0 });
        animal(d, 'cat', { at: [100, 190], scale: 1.3, action: 'sit', start: 0 });
        draw(d, 'rat', { at: [230, 196], size: 16, start: 0.2, facing: 'left', move: { at: 0.8, dur: 0.8, translate: [30, 0] } });
        draw(d, 'hat', { at: [262, 180], size: 22, start: 1.6 });
        say(d, [200, 56], "No, no, you can't!", [250, 150], { at: 2.2, size: 15 });
      },
      ['hat'],
      q(bi('Where did the rat hide first?', 'चूहा पहले कहाँ छिपा?'), [w('in a hat'), w('in a box'), w('on a mat')], 0, bi('First the rat hid in a hat.', 'पहले चूहा टोपी (hat) में छिपा।')),
    ),
  ],
};

const catchMe2: Lesson = {
  id: 'c1-english-ch4-catch-me-box',
  section: 'cat-rat',
  title: bi('The rat hides in a box', 'चूहा डिब्बे में छिपता है'),
  steps: [
    step(
      'run',
      bi('The cat ran to catch the rat. The rat ran and hid in a box.', 'बिल्ली चूहे को पकड़ने दौड़ी। चूहा दौड़कर डिब्बे (box) में छिप गया।'),
      d => {
        ground(d);
        animal(d, 'cat', { at: [60, 196], scale: 1.2, action: 'walk', start: 0, move: { at: 0.8, dur: 2, translate: [90, 0] } });
        draw(d, 'rat', { at: [170, 196], size: 14, start: 0.2, move: { at: 0.8, dur: 1, translate: [80, -14] } });
        draw(d, 'boxOpen', { at: [262, 176], size: 24, start: 0.4 });
        draw(d, 'box', { at: [262, 176], size: 24, start: 2.2 });
      },
      ['box'],
    ),
    step(
      'lid',
      bi('The lid did not open. "Ha, ha! You can\'t catch me, big cat!"', 'ढक्कन नहीं खुला। "हा हा! तुम मुझे नहीं पकड़ सकतीं, बड़ी बिल्ली!"'),
      d => {
        ground(d);
        animal(d, 'cat', { at: [160, 196], scale: 1.2, action: 'sit', start: 0 });
        draw(d, 'box', { at: [262, 176], size: 24, start: 0 });
        cross(d, [262, 130], 1);
        say(d, [200, 60], 'Ha, ha!', [250, 146], { at: 1.6, size: 16 });
      },
      [],
      q(bi('Why could the cat not catch the rat?', 'बिल्ली चूहे को क्यों नहीं पकड़ पाई?'), [w('the lid was shut'), w('the cat was asleep'), w('the rat flew away')], 0, bi('The box lid did not open.', 'डिब्बे का ढक्कन नहीं खुला।')),
    ),
    step(
      'home',
      bi('Help the rat reach its home: follow the path.', 'चूहे को उसके घर तक पहुँचाओ: रास्ता देखो।'),
      d => {
        ground(d);
        ratHome(d, [280, 196], 0);
        const path: Pt[] = [[40, 190], [40, 120], [140, 120], [140, 60], [230, 60], [230, 170], [270, 170]];
        d.path(path, { role: 'grid', stroke: 10, at: 0.2 });
        d.path(path, { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 2 });
        draw(d, 'rat', { at: [40, 198], size: 12, start: 0.4 });
        tick(d, [280, 140], 3.2);
      },
      ['home'],
    ),
  ],
};

/** Page 71: one letter before "at" makes a word. */
export const AT_LETTERS = ['B', 'C', 'M', 'F', 'R', 'H'] as const;

const atWords: Lesson = {
  id: 'c1-english-ch4-at-words',
  section: 'cat-rat',
  title: bi('Bat, Cat, Mat, Rat, Hat', '-at वाले शब्द: Bat, Cat, Mat'),
  steps: [
    step(
      'make',
      bi('Put one letter before at: Bat, Cat, Mat, Fat, Rat, Hat.', 'at से पहले एक अक्षर लगाओ: Bat, Cat, Mat, Fat, Rat, Hat।'),
      d => {
        AT_LETTERS.forEach((l, i) => {
          const x = 160 + ((i % 3) - 1) * 96;
          const y = i < 3 ? 70 : 150;
          card(d, [x - 22, y], l, { size: 22, w: 36, h: 38, at: i * 0.5 });
          card(d, [x + 16, y], 'at', { size: 22, w: 44, h: 38, at: i * 0.5 + 0.2, role: 'accent' });
          d.text([x - 4, y + 44], `${l}at`, { size: 16, at: i * 0.5 + 0.4 });
        });
      },
      ['cat', 'hat', 'mat'],
      q(bi('R + at makes which word?', 'R + at से कौन-सा शब्द बनता है?'), [w('Rat'), w('Hat'), w('Bat')], 0, bi('R and at make Rat.', 'R और at मिलकर Rat बनता है।')),
    ),
    step(
      'pictures',
      bi('bat, cat, mat, rat, hat: all end with at.', 'bat, cat, mat, rat, hat: सब at पर ख़त्म होते हैं।'),
      d => {
        const words = ['bat', 'cat', 'mat', 'rat', 'hat'];
        spread(5, 60).forEach((x, i) => {
          const word = words[i] ?? '';
          pic(d, word, [x, 100], word === 'mat' ? 26 : 22, i * 0.4);
          d.text([x - 2, 170], word.charAt(0), { size: 18, at: i * 0.4 + 0.2, anchor: 'end' });
          d.text([x - 2, 170], 'at', { size: 18, at: i * 0.4 + 0.3, anchor: 'start', role: 'accent' });
        });
      },
      [],
      q(bi('Which word ends with at?', 'कौन-सा शब्द at पर ख़त्म होता है?'), [w('hat'), w('cap'), w('box')], 0, bi('h-a-t: hat ends with at.', 'h-a-t: hat, at पर ख़त्म होता है।')),
    ),
  ],
};

const actions: Lesson = {
  id: 'c1-english-ch4-actions',
  section: 'cat-rat',
  title: bi('catch, throw, hide, open, close', 'काम के शब्द: catch, throw, hide'),
  steps: [
    step(
      'catch-throw',
      bi('throw: send the ball away. catch: take it in your hands.', 'throw: गेंद फेंको। catch: गेंद हाथों में पकड़ो।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'throw', look: 'girl', height: 110 });
        person(d, { at: [250, 196], pose: 'catch', look: 'boy', height: 110, facing: 'left', start: 0.4 });
        thing(d, 'ball', { at: [100, 96], size: 8, start: 0.8, move: { at: 1.2, dur: 1.2, translate: [120, 10] } });
        d.text([70, 222], 'throw', { size: 16, at: 1, role: 'accent' });
        d.text([250, 222], 'catch', { size: 16, at: 2.4, role: 'accent' });
      },
      ['throw'],
      q(bi('He gets the ball in his hands. Which word?', 'वह गेंद हाथों में पकड़ता है। कौन-सा शब्द?'), [w('catch'), w('throw'), w('hide')], 0, bi('To take the ball in your hands is catch.', 'गेंद हाथ में पकड़ना: catch।')),
    ),
    step(
      'hide-open',
      bi('hide: go where no one can see you. open and close a box.', 'hide: ऐसी जगह जाओ जहाँ कोई न देखे। डिब्बा open (खोलो) और close (बंद करो)।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [80, 196], size: 46, start: 0 });
        front(d, { at: [80, 196], pose: 'squat', look: 'girl', height: 70, start: 0.4 });
        d.text([80, 222], 'hide', { size: 16, at: 0.8, role: 'accent' });
        draw(d, 'boxOpen', { at: [200, 170], size: 22, start: 1.2 });
        d.text([200, 222], 'open', { size: 16, at: 1.4, role: 'accent' });
        draw(d, 'box', { at: [275, 170], size: 22, start: 1.8 });
        d.text([275, 222], 'close', { size: 16, at: 2, role: 'accent' });
      },
      ['hide', 'open', 'close'],
      q(bi('The lid is shut. The box is ...', 'ढक्कन बंद है। डिब्बा ...'), [w('closed'), w('open'), w('hidden')], 0, bi('A shut lid means the box is closed.', 'ढक्कन बंद है, तो डिब्बा closed है।')),
    ),
    step(
      'hurray',
      bi('Say hurray! We are happy.', 'Hurray! कहो। हम ख़ुश हैं।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'armsUp', look: 'girl', height: 120 });
        say(d, [250, 60], 'Hurray!', [190, 80], { at: 0.8, size: 18 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 74: help these animals find their homes.

/** Page 74: each animal and its home. */
export const HOMES: ReadonlyArray<readonly [string, string]> = [
  ['rabbit', 'burrow'],
  ['spider', 'web'],
  ['ant', 'anthill'],
  ['bee', 'hive'],
  ['lion', 'den'],
];

/** "a rabbit", "an ant" (`big` starts with a capital). */
const aOrAn = (word: string, big = false): string => `${/^[aeiou]/.test(word) ? 'an' : 'a'} ${word}`.replace(/^a/, big ? 'A' : 'a');

/** Draws an animal or a home by name, centred at `c`. */
function homePic(d: Draw, name: string, c: Pt, at: number): void {
  if (name === 'ant') {
    animal(d, 'ant', { at: [c[0], c[1] + 16], scale: 1.6, start: at });
    return;
  }
  pic(d, name, c, 24, at);
}

const animalHomes: Lesson = {
  id: 'c1-english-ch4-animal-homes',
  section: 'homes',
  title: bi('Animals and their homes', 'जानवर और उनके घर'),
  steps: [
    [0, 1],
    [2, 3, 4],
  ].map((rows, k) =>
    step(
      k ? 'ant-bee-lion' : 'rabbit-spider',
      bi(
        rows.map(i => `${aOrAn(HOMES[i]?.[0] ?? '', true)} lives in ${aOrAn(HOMES[i]?.[1] ?? '')}`).join('. ') + '.',
        rows.map(i => `${HOMES[i]?.[0]} का घर: ${HOMES[i]?.[1]}`).join('। ') + '।',
      ),
      d => {
        rows.forEach((i, r) => {
          const [who, home] = HOMES[i] ?? ['', ''];
          const y = 40 + r * (k ? 70 : 100);
          homePic(d, who, [60, y], r * 1.2);
          d.text([60, y + 38], who, { size: 14, at: r * 1.2 + 0.2 });
          arrow(d, [100, y], [200, y], { at: r * 1.2 + 0.5, role: 'accent' });
          homePic(d, home, [250, y], r * 1.2 + 0.8);
          d.text([250, y + 38], home, { size: 14, at: r * 1.2 + 1 });
        });
      },
      k ? ['lion'] : [],
      k
        ? q(bi('Where does a bee live?', 'मधुमक्खी (bee) कहाँ रहती है?'), [w('in a hive'), w('in a den'), w('in a web')], 0, bi('Bees live in a hive.', 'मधुमक्खी छत्ते (hive) में रहती है।'))
        : q(bi('Where does a spider live?', 'मकड़ी (spider) कहाँ रहती है?'), [w('in a web'), w('in a burrow'), w('in a hive')], 0, bi('A spider makes a web and lives in it.', 'मकड़ी जाला (web) बनाकर उसमें रहती है।')),
    ),
  ),
};

export const CHAPTER_4: Chapter = {
  klass: 1,
  subject: 'english',
  number: 4,
  topicId: 'class1.english.4',
  title: chapterTitle(1, 'english', 4),
  sections: [
    { id: 'story', title: bi('The Cap-seller and the Monkeys', 'टोपीवाला और बंदर'), ref: '4' },
    { id: 'letters', title: bi('First letters', 'पहला अक्षर'), ref: '4' },
    { id: 'abc', title: bi('A to Z', 'A से Z'), ref: '4' },
    { id: 'song', title: bi('Butterflies', 'तितलियाँ'), ref: '4' },
    { id: 'words', title: bi('Letters and word parts', 'अक्षर और शब्दों के हिस्से'), ref: '4' },
    { id: 'cat-rat', title: bi('Catch me if you can', 'पकड़ सको तो पकड़ो'), ref: '4' },
    { id: 'homes', title: bi('Animal homes', 'जानवरों के घर'), ref: '4' },
  ],
  lessons: [storyA, storyB, storyOrder, storyThings, firstLetters, circleSame, abc1, abc2, abc3, butterflies, whereSee, pWords, matchLetters, sameStart, twoParts, catchMe1, catchMe2, atWords, actions, animalHomes],
};
