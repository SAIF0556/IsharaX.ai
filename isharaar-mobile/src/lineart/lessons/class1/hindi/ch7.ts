/**
 * Picture lessons for Class 1 Hindi, chapter 7: Wow, My Horse! (वाह, मेरे घोड़े!). Book: Sarangi, ahsr107.pdf.
 * The joyful poem by रमेश तैलंग, retold (never quoted whole): a child rides a horse, one step, two, three; off to
 * Nainital; a bowl of chana dal; then a show of tricks. Then the ाल word family (ताल, चाल, दाल, कमाल), the letters
 * त घ ड़ with picture words, and the look-alike letters ड / ड़ and घ / ध. Hindi letters and words stay in Hindi in
 * both fields; the English explains. Lesson ids start with `c1-hindi-ch7-`.
 * Test: __tests__/lineart/class1/hindi/chapter7.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing, type AnimalOptions } from '@/lineart/gen/figures';
import { net, padlock, parrot, road, spool } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, bubble, card, face, hasLetter, hi, lab, letterTile, nth, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The counting words of the poem’s steps, with their numbers. */
export const STEP_WORDS = [
  { word: 'एक', n: 1 },
  { word: 'दो', n: 2 },
  { word: 'तीन', n: 3 },
] as const;
/** The four words of the book’s word game: they all end in ाल. */
export const AL_WORDS = ['ताल', 'चाल', 'दाल', 'कमाल'] as const;
/** Our own words with the same ending, each with a picture. */
export const MORE_AL = ['डाल', 'जाल', 'बाल'] as const;
export const AL = 'ाल';
/** The letters of the word game, with the book’s picture words that have them. */
export const LETTER_WORDS = {
  त: ['ताला', 'तोता'],
  घ: ['घोड़ा', 'घर'],
  ड़: ['घोड़ा', 'पेड़', 'सड़क'],
} as const;
/** The book’s words that have none of त घ ड़ (they have the look-alikes ड, द, ध). */
export const LOOK_ALIKES = ['डाल', 'दाल', 'धागा'] as const;
/** The index of each part of a word that has this letter (ड is not ड़). */
export const partsWith = (word: string, letter: string): number[] => akshars(word).flatMap((p, i) => (hasLetter(p, letter) ? [i] : []));

const G = 196;
type Art = (d: Draw, at: Pt) => void;
/** A picture for each word (`at` is the foot for standing things, else the centre). */
const PICTURES: Record<string, Art> = {
  घोड़ा: (d, at) => animal(d, 'horse', { at, scale: 0.55 }),
  ताला: (d, at) => glyph(d, padlock, { at: [at[0], at[1] - 28], size: 28 }),
  पेड़: (d, at) => thing(d, 'tree', { at, size: 28 }),
  तोता: (d, at) => glyph(d, parrot, { at, size: 30, standing: true }),
  घर: (d, at) => thing(d, 'house', { at: [at[0], at[1] - 26], size: 28 }),
  सड़क: (d, at) => glyph(d, road, { at, size: 30, standing: true }),
  धागा: (d, at) => glyph(d, spool, { at: [at[0], at[1] - 22], size: 22 }),
  दाल: (d, at) => thing(d, 'bowl', { at: [at[0], at[1] - 16], size: 20 }),
  डाल: (d, at) => {
    thing(d, 'tree', { at, size: 28 });
    d.path([[at[0] + 6, at[1] - 40], [at[0] + 30, at[1] - 52], [at[0] + 40, at[1] - 50]], { role: 'accent', stroke: 4 });
  },
  जाल: (d, at) => glyph(d, net, { at: [at[0], at[1] - 26], size: 26 }),
  बाल: (d, at) => {
    face(d, [at[0], at[1] - 28], 22, 1);
    d.path(arc([at[0], at[1] - 30], 25, 190, 350, 10, 26), { role: 'accent', stroke: 4 });
  },
};
const pic = (word: string, d: Draw, at: Pt) => PICTURES[word]?.(d, at);

/** A horse with a child sitting on its back. */
function rider(d: Draw, at: Pt, o: Omit<AnimalOptions, 'at'> = {}) {
  animal(d, 'horse', { scale: 1, ...o, at });
  person(d, { at: [at[0] - 2, at[1] - 38], pose: 'sit', look: 'boy', height: 52, start: o.start, dur: o.dur, move: o.move });
}

const steps: Lesson = {
  id: 'c1-hindi-ch7-steps',
  section: 'poem',
  title: b('One step, two steps, three', 'एक कदम, दो कदम, तीन'),
  steps: [
    step(
      'count',
      b('A child rides a horse. The horse walks: one step, two steps, three steps (एक कदम, दो कदम, तीन कदम).', 'एक बच्चा घोड़े पर सवार है। घोड़ा चलता है: एक कदम, दो कदम, तीन कदम।'),
      d => {
        rider(d, [96, G]);
        d.after(0.6);
        STEP_WORDS.forEach((s, i) => {
          const x = 170 + i * 52;
          d.circle([x, G - 4], 5, { role: 'ink', stroke: 2.5 });
          lab(d, [x, 150], String(s.n), { size: 20, role: 'accent' });
          lab(d, [x, 222], hi(s.word), { size: 18 });
          d.after(0.6);
        });
        ground(d);
      },
      ['horse', 'walk', 'step'],
      {
        question: b('How many steps does the horse take in each line?', 'हर पंक्ति में घोड़ा कितने कदम चलता है?'),
        options: [hi('तीन'), hi('दो'), hi('एक')],
        answer: 0,
        why: b('एक, दो, तीन: three steps each time.', 'एक, दो, तीन: हर बार तीन कदम।'),
      },
    ),
    step(
      'wah',
      b('The child is so happy and says: Wah (वाह)! What a fine walk, my horse!', 'बच्चा खुश होकर कहता है: वाह! मेरे घोड़े की चाल कितनी अच्छी है!'),
      d => {
        rider(d, [150, G]);
        d.after(0.4);
        bubble(d, [226, 64], 76, 34, hi('वाह!'), [164, 128]);
        ground(d);
      },
      ['horse', 'happy'],
    ),
  ],
};

const ride: Lesson = {
  id: 'c1-hindi-ch7-ride',
  section: 'poem',
  title: b('Off we go!', 'चल मेरे घोड़े!'),
  steps: [
    step(
      'nainital',
      b('Run, my horse! The child wants to go all the way to Nainital, a town by a lake in the hills.', 'भाग मेरे घोड़े! बच्चा नैनीताल जाना चाहता है। वहाँ पहाड़ों के बीच एक झील है।'),
      d => {
        thing(d, 'mountain', { at: [244, 120], size: 30 });
        thing(d, 'mountain', { at: [290, 126], size: 24 });
        d.path(arc([262, 172], 40, 0, 360, 24, 10), { role: 'primary', stroke: 2.5, fill: 'tint' });
        lab(d, [262, 222], hi('नैनीताल'), { size: 16 });
        d.after(0.4);
        rider(d, [76, G], { action: 'run', move: { at: d.t + 0.4, dur: 1.6, translate: [24, 0] } });
        ground(d);
      },
      ['horse', 'run', 'mountain', 'lake'],
    ),
    step(
      'dal',
      b('The child gives the horse a bowl of chana dal (चने की दाल) to eat.', 'बच्चा घोड़े को चने की दाल खाने को देता है।'),
      d => {
        animal(d, 'horse', { at: [120, G], action: 'eat' });
        d.after(0.4);
        person(d, { at: [250, G], pose: 'hold', look: 'boy', height: 80, facing: 'left' });
        thing(d, 'bowl', { at: [196, 186], size: 16 });
        lab(d, [196, 222], b('chana dal', 'चने की दाल'), { size: 15 });
        ground(d);
      },
      ['horse', 'food'],
      {
        question: b('What does the child give the horse?', 'बच्चा घोड़े को क्या खाने को देता है?'),
        options: [b('Chana dal', 'चने की दाल'), b('Grass', 'घास'), b('A carrot', 'गाजर')],
        answer: 0,
        why: b('A bowl of chana dal.', 'चने की दाल।'),
      },
    ),
    step(
      'kamaal',
      b('After eating, the child says: now show me something amazing (कमाल)! And the horse jumps high.', 'खाकर घोड़ा अपना कमाल दिखाए! घोड़ा ऊँची छलाँग लगाता है।'),
      d => {
        d.path(arc([160, G], 80, 180, 360, 16, 70), { role: 'grid', stroke: 2, dash: true });
        rider(d, [100, G], { action: 'jump', move: { at: d.t + 0.4, dur: 1.4, translate: [60, -40] } });
        bubble(d, [66, 44], 84, 34, hi('कमाल!'), [100, 96], { at: d.t + 1.8 });
        ground(d);
      },
      ['horse', 'jump'],
    ),
  ],
};

const alWords: Lesson = {
  id: 'c1-hindi-ch7-al-words',
  section: 'words',
  title: b('Words that end in ाल', 'ाल वाले शब्द'),
  steps: [
    step(
      'first-last',
      b(`Look at ${AL_WORDS.join(', ')}. The first letters differ. All four end in ल.`, `${AL_WORDS.join(', ')} देखो। पहले अक्षर अलग हैं। चारों के अंत में ल है।`),
      d => {
        AL_WORDS.forEach((w, i) => {
          const n = akshars(w).length;
          blocks(d, [140, 36 + i * 50], w, { w: 44, h: 40, size: 22, mark: [0, n - 1], at: d.t + i * 0.4 });
        });
        d.after(1.8);
        lab(d, [276, 120], hi('ल'), { size: 40, role: 'accent' });
      },
      [],
      {
        question: b('Which letter is at the end of all four?', 'चारों शब्दों के अंत में कौन-सा अक्षर है?'),
        options: [hi('ल'), hi('त'), hi('च')],
        answer: 0,
        why: b(`ता + ल, चा + ल, दा + ल, क + मा + ल.`, `ता + ल, चा + ल, दा + ल, क + मा + ल।`),
      },
    ),
    step(
      'swap',
      b(`Keep ${AL} and change the first letter: त, च, द make ताल, चाल, दाल.`, `${AL} वही रखो, पहला अक्षर बदलो: त, च, द से ताल, चाल, दाल।`),
      d => {
        AL_WORDS.slice(0, 3).forEach((w, i) => {
          const y = 46 + i * 66;
          card(d, [56, y], 44, 44, [...w][0] ?? '', { size: 24, mark: true });
          lab(d, [96, y + 7], '+', { size: 20 });
          card(d, [140, y], 64, 44, `◌${AL}`, { size: 22, at: d.t + 0.3 });
          lab(d, [188, y + 7], '=', { size: 20, at: d.t + 0.6 });
          card(d, [250, y], 84, 44, w, { size: 24, mark: true, at: d.t + 0.8 });
          d.after(1.2);
        });
      },
      [],
    ),
    step(
      'more',
      b(`More words that end in ${AL}: ${MORE_AL.join(', ')}.`, `${AL} वाले और शब्द: ${MORE_AL.join(', ')}।`),
      d => {
        const x = xs(3, 100);
        MORE_AL.forEach((w, i) => {
          pic(w, d, [nth(x, i), 150]);
          blocks(d, [nth(x, i), 190], w, { w: 34, h: 34, size: 18, mark: [1], at: d.t + 0.4 });
          d.after(0.8);
        });
      },
      ['tree', 'hair', 'net'],
      {
        question: b('Which word ends like ताल?', 'कौन-सा शब्द ताल की तरह खत्म होता है?'),
        options: [hi('जाल'), hi('घर'), hi('तोता')],
        answer: 0,
        why: b(`जाल = जा + ल, just like ताल = ता + ल.`, `जाल = जा + ल, जैसे ताल = ता + ल।`),
      },
    ),
  ],
};

/** A letter tile on the left and its picture words in a row, the letter’s block marked. */
function letterRow(d: Draw, letter: string, words: readonly string[]) {
  letterTile(d, [44, 70], letter, { side: 56 });
  const x = xs(words.length, words.length > 2 ? 84 : 110, words.length > 2 ? 190 : 196);
  words.forEach((w, i) => {
    pic(w, d, [nth(x, i), 140]);
    blocks(d, [nth(x, i), 184], w, { w: 28, h: 34, size: 18, mark: partsWith(w, letter), at: d.t + 0.4 });
    d.after(0.8);
  });
}

const letters: Lesson = {
  id: 'c1-hindi-ch7-letters',
  section: 'words',
  title: b('The letters त घ ड़', 'त घ ड़'),
  steps: [
    step('ta', b(`Find त in ${LETTER_WORDS.त.join(' and ')}.`, `${LETTER_WORDS.त.join(' और ')} में त ढूँढो।`), d => letterRow(d, 'त', LETTER_WORDS.त), ['lock', 'parrot']),
    step('gha', b(`Find घ in ${LETTER_WORDS.घ.join(' and ')}.`, `${LETTER_WORDS.घ.join(' और ')} में घ ढूँढो।`), d => letterRow(d, 'घ', LETTER_WORDS.घ), ['horse']),
    step(
      'rra',
      b(`Find ड़ in ${LETTER_WORDS.ड़.join(', ')}.`, `${LETTER_WORDS.ड़.join(', ')} में ड़ ढूँढो।`),
      d => letterRow(d, 'ड़', LETTER_WORDS.ड़),
      ['horse', 'tree', 'road'],
      {
        question: b('Which word has ड़?', 'किस शब्द में ड़ है?'),
        options: [hi('पेड़'), hi('डाल'), hi('दाल')],
        answer: 0,
        why: b('पेड़ = पे + ड़. डाल has ड without the dot.', 'पेड़ = पे + ड़। डाल में बिना बिंदु वाला ड है।'),
      },
    ),
  ],
};

/** Two look-alike letters side by side, each with a picture word. */
function twins(d: Draw, pairs: readonly { letter: string; word: string }[]) {
  pairs.forEach((p, i) => {
    const x = 84 + i * 152;
    letterTile(d, [x, 64], p.letter, { side: 70, at: d.t + i * 0.6 });
    pic(p.word, d, [x, 174]);
    blocks(d, [x, 208], p.word, { w: 34, h: 32, size: 18, mark: partsWith(p.word, p.letter), at: d.t + 0.4 + i * 0.6 });
  });
  arrow(d, [136, 64], [180, 64], { role: 'grid', stroke: 2 });
  arrow(d, [180, 64], [136, 64], { role: 'grid', stroke: 2 });
}

const lookAlike: Lesson = {
  id: 'c1-hindi-ch7-look-alike',
  section: 'words',
  title: b('Letters that look alike', 'मिलते-जुलते अक्षर'),
  steps: [
    step(
      'dot',
      b('ड and ड़ look alike, but ड़ has a dot under it. डाल has ड; पेड़ has ड़.', 'ड और ड़ मिलते-जुलते हैं, पर ड़ के नीचे बिंदु है। डाल में ड है, पेड़ में ड़।'),
      d => {
        twins(d, [
          { letter: 'ड', word: 'डाल' },
          { letter: 'ड़', word: 'पेड़' },
        ]);
        d.after(1.6);
        d.circle([236, 90], 9, { role: 'accent', stroke: 2.5 });
      },
      ['tree', 'dot'],
      {
        question: b('Which letter has a dot under it?', 'किस अक्षर के नीचे बिंदु है?'),
        options: [hi('ड़'), hi('ड')],
        answer: 0,
        why: b('ड़ is ड with a dot under it.', 'ड़ में ड के नीचे बिंदु है।'),
      },
    ),
    step(
      'gha-dha',
      b('घ and ध look alike too. Look closely at the left side. घर has घ; धागा has ध.', 'घ और ध भी मिलते-जुलते हैं। बाईं ओर ध्यान से देखो। घर में घ है, धागा में ध।'),
      d =>
        twins(d, [
          { letter: 'घ', word: 'घर' },
          { letter: 'ध', word: 'धागा' },
        ]),
      ['thread'],
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 7,
  topicId: 'class1.hindi.7',
  title: chapterTitle(1, 'hindi', 7),
  sections: [
    { id: 'poem', title: b('Poem: Wow, My Horse!', 'कविता: वाह, मेरे घोड़े!'), ref: '7' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '7' },
  ],
  lessons: [steps, ride, alWords, letters, lookAlike],
};
