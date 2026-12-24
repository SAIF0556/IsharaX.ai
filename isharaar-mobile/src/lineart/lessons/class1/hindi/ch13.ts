/**
 * Picture lessons for Class 1 Hindi, chapter 13: The Fair (मेला). Book: Sarangi, ahsr113.pdf.
 * The fair poster, the poem by Ramesh Thanvi (its meaning, retold verse by verse in our own words), the word
 * games (words that end alike, the letter ठ, the matras े and ै, making words from blocks) and making a toran.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch13-`. Test: __tests__/lineart/class1/hindi/chapter13.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloons, brinjal, bunting, cart, doll, giantWheel, jalebi, money, specs, swing, toran } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, arrow, b, blocks, card, face, hasVowel, hi, indexIn, lab, labelAbove, letterGrid, letterTile, matraSign, nth, tail, xs } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem's answers: where the fair was, what the children ate, what they bought and how many. */
export const WHERE = 'घर के पास';
export const ATE = 'चाट';
export const TOY_COUNT = 4;
export const POEM_ORDER = ['चाट', 'झूले', 'खिलौने', 'हाट'] as const;
export const CHILDREN = ['गुड़िया', 'गुनगुन', 'छोटू'] as const;
export const HAND_HOLDER = 'छोटू';

/** Words that end alike (मेला-ठेला and the poem's ठाट, हाट, चाट). */
export const ELA_WORDS = ['मेला', 'ठेला', 'केला'] as const;
export const AAT_WORDS = ['चाट', 'ठाट', 'हाट'] as const;

/** Page 83's picture words, by matra: े (or ए) and ै (or ऐ). पैसे has both. */
export const E_WORDS = ['एक', 'ठेला', 'जलेबी', 'सेब'] as const;
export const AI_WORDS = ['ऐनक', 'थैला', 'बैंगन'] as const;
export const BOTH_WORD = 'पैसे';

/** Page 83's blocks, as printed in rows, and words made from them (our choice). */
export const SYLLABLES = [
  ['शे', 'रे', 'ला'],
  ['ब', 'मे', 'रा'],
  ['से', 'थै', 'र'],
  ['पै', 'ते', 'घे'],
] as const;
export const MADE = [
  ['शे', 'र'],
  ['मे', 'ला'],
  ['थै', 'ला'],
  ['पै', 'से'],
  ['से', 'ब'],
  ['घे', 'रा'],
] as const;

const G = 196;

/** The grid cell [column, row] holding a block. */
export function cellOf(part: string): Pt {
  for (let r = 0; r < SYLLABLES.length; r++) {
    const c = (nth(SYLLABLES, r) as readonly string[]).indexOf(part);
    if (c >= 0) {
      return [c, r];
    }
  }
  throw new Error(`cellOf: ${part} is not in the grid`);
}

/** A labelled person or group: draws it, then the name just above. */
function named(d: Draw, name: string, draw: () => void): void {
  const n = d.items.length;
  draw();
  labelAbove(d, n, hi(name));
}

/** A cart (ठेला) with something on it. */
function foodCart(d: Draw, at: Pt, size: number, food: 'jalebi' | 'chaat', o: { at?: number } = {}): void {
  glyph(d, cart, { at, size, standing: true, start: o.at });
  const top: Pt = [at[0] - size * 0.1, at[1] - size * 0.95];
  if (food === 'jalebi') {
    glyph(d, jalebi, { at: [top[0] - size * 0.35, top[1]], size: size * 0.22, start: o.at });
    glyph(d, jalebi, { at: [top[0] + size * 0.15, top[1]], size: size * 0.22, start: o.at });
  } else {
    thing(d, 'bowl', { at: [top[0] - size * 0.35, top[1] + size * 0.06], size: size * 0.2, start: o.at });
    thing(d, 'bowl', { at: [top[0] + size * 0.15, top[1] + size * 0.06], size: size * 0.2, start: o.at });
  }
}

const poster: Lesson = {
  id: 'c1-hindi-ch13-poster',
  section: 'poster',
  title: b('Picture: the fair', 'चित्र: मेला'),
  steps: [
    step(
      'rides',
      b('A fair (मेला)! There is a big wheel, a swing (झूला) and balloons.', 'मेला लगा है! बड़ा झूला है, छोटा झूला है और गुब्बारे हैं।'),
      d => {
        glyph(d, bunting, { at: [160, 112], size: 150 });
        lab(d, [176, 96], hi('मेला'), { size: 20, role: 'primary' });
        glyph(d, giantWheel, { at: [80, G], size: 62, standing: true });
        d.after(0.6);
        glyph(d, swing, { at: [176, 150], size: 34 });
        d.after(0.6);
        glyph(d, balloons, { at: [262, 150], size: 34 });
        ground(d);
      },
      ['fair', 'swing', 'balloon'],
    ),
    step(
      'food',
      b('Carts (ठेला) sell जलेबी and चाट.', 'ठेलों पर जलेबी और चाट मिल रही है।'),
      d => {
        foodCart(d, [90, G], 58, 'jalebi');
        lab(d, [84, 100], hi('जलेबी'), { size: 18 });
        d.after(0.6);
        foodCart(d, [236, G], 58, 'chaat');
        lab(d, [230, 100], hi('चाट'), { size: 18 });
        ground(d);
      },
      ['jalebi', 'fair'],
      {
        question: b('What can you ride at the fair?', 'मेले में किस पर बैठकर घूमते हैं?'),
        options: [hi('झूला'), hi('ठेला'), hi('जलेबी')],
        answer: 0,
        why: b('We ride a झूला. A ठेला is a cart that sells food.', 'झूले पर बैठते हैं। ठेले पर चीज़ें बिकती हैं।'),
      },
    ),
  ],
};

const poemChaat: Lesson = {
  id: 'c1-hindi-ch13-chaat',
  section: 'poem',
  title: b('Poem: a fair near home', 'कविता: घर के पास मेला'),
  steps: [
    step(
      'near-home',
      b('A poem: a fair comes up near our home (घर के पास).', 'कविता: हमारे घर के पास मेला लगा।'),
      d => {
        thing(d, 'house', { at: [80, G], size: 52 });
        lab(d, [80, 220], hi('घर'), { size: 18 });
        d.after(0.6);
        glyph(d, bunting, { at: [228, 72], size: 90 });
        glyph(d, giantWheel, { at: [228, G], size: 56, standing: true });
        lab(d, [228, 220], hi('मेला'), { size: 18, role: 'primary' });
        ground(d);
      },
      ['fair'],
      {
        question: b('Where is the fair?', 'मेला कहाँ लगा था?'),
        options: [hi(WHERE), b('At school', 'स्कूल में'), b('In the forest', 'जंगल में')],
        answer: 0,
        why: b('The poem says the fair was near home.', 'कविता में मेला घर के पास लगा था।'),
      },
    ),
    step(
      'eat',
      b('A chaat cart (ठेला) comes. We go and eat चाट. What fun!', 'मेले में चाट बेचने वाला ठेला भी था। बच्चों ने वहाँ चाट खाई।'),
      d => {
        foodCart(d, [96, G], 60, 'chaat');
        lab(d, [90, 96], hi('चाट का ठेला'), { size: 18 });
        d.after(0.6);
        person(d, { at: [216, G], pose: 'eat', look: 'girl', height: 84, facing: 'left' });
        person(d, { at: [270, G], pose: 'eat', look: 'boy', height: 84, facing: 'left' });
        ground(d);
      },
      ['eat', 'fair'],
      {
        question: b('What do the children eat at the fair?', 'बच्चों ने मेले में क्या खाया?'),
        options: [hi(ATE), hi('जलेबी'), hi('केला')],
        answer: 0,
        why: b('They go to the cart and eat चाट.', 'बच्चों ने ठेले पर जाकर चाट खाई।'),
      },
    ),
  ],
};

const poemSwings: Lesson = {
  id: 'c1-hindi-ch13-swings',
  section: 'poem',
  title: b('Poem: on the swings', 'कविता: झूले झूले'),
  steps: [
    step(
      'ride',
      b('A swing man (झूलेवाला) comes. We ride the swings again and again.', 'मेले में झूलेवाला भी आया था। बच्चे बार-बार झूलों पर बैठे।'),
      d => {
        glyph(d, giantWheel, { at: [100, G], size: 72, standing: true });
        d.after(0.6);
        glyph(d, swing, { at: [240, 130], size: 50 });
        front(d, { at: [240, 176], pose: 'sitCrossed', look: 'girl', height: 54, move: { at: d.t, dur: 0.8, translate: [0, -4] } });
        ground(d);
      },
      ['swing', 'fair'],
    ),
    step(
      'happy',
      b('We are so happy, our hearts are full! (मन में नहीं समाये फूले)', 'हम इतने खुश हुए कि मन में खुशी नहीं समाई।'),
      d => {
        face(d, [106, 120], 50, 1);
        face(d, [214, 120], 50, 1);
        d.after(0.6);
        ([[160, 44], [282, 60], [38, 60]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 14, start: d.t + i * 0.3 }));
      },
      ['happy'],
      {
        question: b('How do the children feel on the swings?', 'झूले झूलकर बच्चों को कैसा लगा?'),
        options: [b('Very happy', 'बहुत खुश'), b('Sad', 'दुखी'), b('Scared', 'डरे हुए')],
        answer: 0,
        why: b('They are so happy that the joy will not fit inside.', 'वे इतने खुश थे कि खुशी मन में नहीं समाई।'),
      },
    ),
  ],
};

const poemToys: Lesson = {
  id: 'c1-hindi-ch13-toys',
  section: 'poem',
  title: b('Poem: four toys', 'कविता: चार खिलौने'),
  steps: [
    step(
      'seller',
      b('A toy seller (खिलौनेवाला) comes to the fair.', 'मेले में एक खिलौनेवाला आया।'),
      d => {
        named(d, 'खिलौनेवाला', () => person(d, { at: [80, G], pose: 'stand', look: 'adult', height: 100 }));
        d.rect([130, 172], [300, 182], { role: 'grid', stroke: 2.5 });
        d.after(0.4);
        glyph(d, doll, { at: [156, 150], size: 20 });
        thing(d, 'ball', { at: [196, 160], size: 12 });
        thing(d, 'drum', { at: [236, 156], size: 16 });
        thing(d, 'kite', { at: [276, 146], size: 18 });
        ground(d);
      },
      ['toy', 'fair'],
    ),
    step(
      'four',
      b('We bring home four (चार) toys. They are colourful and very pretty.', 'बच्चे घर चार खिलौने लाए। खिलौने रंग-बिरंगे और बहुत सुंदर थे।'),
      d => {
        const x = xs(TOY_COUNT, 70);
        glyph(d, doll, { at: [nth(x, 0), 100], size: 30 });
        thing(d, 'ball', { at: [nth(x, 1), 108], size: 20, start: 0.4 });
        thing(d, 'drum', { at: [nth(x, 2), 104], size: 26, start: 0.8 });
        thing(d, 'kite', { at: [nth(x, 3), 100], size: 28, start: 1.2 });
        x.forEach((cx, i) => lab(d, [cx, 170], String(i + 1), { size: 22, role: 'accent', at: 0.2 + i * 0.4 }));
        lab(d, [160, 214], hi('चार खिलौने'), { size: 20, role: 'primary', at: 2 });
      },
      ['toy', 'colours'],
      {
        question: b('How many toys do they bring?', 'बच्चे कितने खिलौने लाए?'),
        options: [b('Four (4)', 'चार (4)'), b('Two (2)', 'दो (2)'), b('Six (6)', 'छह (6)')],
        answer: 0,
        why: b('They bring four toys: count them, 1, 2, 3, 4.', 'वे चार खिलौने लाए: 1, 2, 3, 4।'),
      },
    ),
  ],
};

const together: Lesson = {
  id: 'c1-hindi-ch13-together',
  section: 'poem',
  title: b('Poem: all of the fair', 'कविता: मन-भर मेला'),
  steps: [
    step(
      'hands',
      b(`We see all of the fair. ${CHILDREN[0]} and ${CHILDREN[1]} stay together. ${HAND_HOLDER} holds a hand.`, `बच्चों ने पूरा मेला जी भरकर देखा। ${CHILDREN[0]} और ${CHILDREN[1]} साथ-साथ रहीं। ${HAND_HOLDER} ने किसी का हाथ थामे रखा।`),
      d => {
        named(d, CHILDREN[0], () => front(d, { at: [90, G], pose: 'armsOut', look: 'girl', height: 96 }));
        named(d, CHILDREN[1], () => front(d, { at: [160, G], pose: 'armsOut', look: 'girl', height: 96 }));
        named(d, HAND_HOLDER, () => front(d, { at: [230, G], pose: 'armsOut', look: 'boy', height: 80 }));
        d.after(0.4);
        d.circle([196, 148], 12, { role: 'accent', stroke: 3 });
        ground(d);
      },
      ['friend', 'child'],
      {
        question: b('Who holds a hand at the fair?', 'मेले में किसने हाथ पकड़ा था?'),
        options: CHILDREN.map(hi),
        answer: indexIn(CHILDREN, HAND_HOLDER),
        why: b(`${HAND_HOLDER}, the smallest, holds a hand so he does not get lost.`, `${HAND_HOLDER} ने हाथ पकड़ा था, ताकि वह खो न जाए।`),
      },
    ),
    step(
      'haat',
      b('Such a grand fair: swings, carts and a lovely market (हाट)!', 'कितना बढ़िया मेला था: झूले थे, ठेले थे और सुंदर बाज़ार (हाट) था।'),
      d => {
        glyph(d, swing, { at: [60, 150], size: 32 });
        lab(d, [60, 216], hi('झूले'), { size: 18 });
        foodCart(d, [160, G], 46, 'jalebi', { at: 0.5 });
        lab(d, [156, 216], hi('ठेले'), { size: 18, at: 0.5 });
        d.at(1);
        d.poly([[220, 110], [300, 110], [290, 88], [230, 88]], { role: 'accent', fill: 'tint', stroke: 3 });
        d.line([226, 110], [226, G], { stroke: 2.5 });
        d.line([294, 110], [294, G], { stroke: 2.5 });
        d.rect([226, 150], [294, 160], { role: 'grid', stroke: 2.5 });
        glyph(d, balloons, { at: [260, 136], size: 14 });
        lab(d, [260, 216], hi('हाट'), { size: 18 });
        ground(d);
      },
      ['market', 'fair'],
    ),
  ],
};

/** Words stacked as blocks, the shared written ending marked. */
function endingStack(d: Draw, words: readonly string[], x: number): void {
  words.forEach((w, i) => {
    const parts = akshars(w);
    const mark = parts.length === 2 ? [1] : [];
    blocks(d, [x, 50 + i * 56], w, { w: 50, h: 42, size: 22, mark, at: 0.3 + i * 0.6 });
  });
}

const wordPairs: Lesson = {
  id: 'c1-hindi-ch13-word-pairs',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'ela',
      b(`मेला-ठेला: ${ELA_WORDS.join(', ')} all end the same way: ◌${tail('मेला')}.`, `मेला-ठेला: ${ELA_WORDS.join(', ')} का अंत एक जैसा है: ◌${tail('मेला')}।`),
      d => {
        endingStack(d, ELA_WORDS, 120);
        card(d, [258, 106], 76, 48, hi(`◌${tail('मेला')}`), { size: 26, mark: true, at: 2.2 });
      },
      ['fair', 'banana'],
    ),
    step(
      'aat',
      b(`The poem’s ${AAT_WORDS.join(', ')} all end with ◌${tail('चाट')}.`, `कविता के ${AAT_WORDS.join(', ')} का अंत एक जैसा है: ◌${tail('चाट')}।`),
      d => {
        AAT_WORDS.forEach((w, i) => card(d, [120, 50 + i * 56], 96, 42, hi(w), { size: 24, at: 0.3 + i * 0.6 }));
        card(d, [258, 106], 76, 48, hi(`◌${tail('चाट')}`), { size: 26, mark: true, at: 2.2 });
      },
      ['market'],
      {
        question: b('Which word ends like मेला?', 'किस शब्द का अंत मेला जैसा है?'),
        options: [hi('ठेला'), hi('चाट'), hi('सेब')],
        answer: ['ठेला', 'चाट', 'सेब'].findIndex(w => tail(w) === tail('मेला')),
        why: b('ठेला ends with ◌ेला, like मेला.', 'ठेला के अंत में भी ◌ेला है।'),
      },
    ),
  ],
};

const tha: Lesson = {
  id: 'c1-hindi-ch13-tha',
  section: 'words',
  title: b('Find ठ in the poem', 'कविता में ठ खोजो'),
  steps: [
    step(
      'shapes',
      b('ठ is round and closed. ट is open. Look closely!', 'ठ गोल और बंद है। ट खुला है। ध्यान से देखो!'),
      d => {
        letterTile(d, [100, 110], 'ठ', { side: 100 });
        d.after(0.6);
        letterTile(d, [220, 110], 'ट', { side: 100, role: 'grid' });
        lab(d, [100, 204], hi('ठ'), { size: 18, role: 'primary' });
        lab(d, [220, 204], hi('ट'), { size: 18 });
      },
      ['letter', 'shape'],
    ),
    step(
      'words',
      b('ठेला and ठाट start with ठ. चाट and हाट end with ट.', 'ठेला और ठाट ठ से शुरू होते हैं। चाट और हाट के अंत में ट है।'),
      d => {
        blocks(d, [90, 64], 'ठेला', { w: 50, h: 42, size: 22, mark: [0] });
        blocks(d, [230, 64], 'ठाट', { w: 50, h: 42, size: 22, mark: [0], at: 0.5 });
        d.at(1.2);
        blocks(d, [90, 160], 'चाट', { w: 50, h: 42, size: 22, mark: [1] });
        blocks(d, [230, 160], 'हाट', { w: 50, h: 42, size: 22, mark: [1], at: 1.6 });
      },
      ['letter', 'market'],
      {
        question: b('Which word starts with ठ?', 'कौन-सा शब्द ठ से शुरू होता है?'),
        options: [hi('ठेला'), hi('चाट'), hi('हाट')],
        answer: 0,
        why: b('ठेला starts with ठ, the closed round one.', 'ठेला ठ से शुरू होता है।'),
      },
    ),
  ],
};

/** A picture for one of page 83's words. */
function eaiPicture(d: Draw, word: string, at: Pt, size: number): void {
  const pictures: Record<string, () => void> = {
    'एक': () => lab(d, [at[0], at[1] + size * 0.5], '1', { size: size * 1.6, role: 'accent' }),
    'ठेला': () => glyph(d, cart, { at, size }),
    'जलेबी': () => glyph(d, jalebi, { at, size: size * 0.8 }),
    'सेब': () => thing(d, 'apple', { at, size: size * 0.8 }),
    'ऐनक': () => glyph(d, specs, { at, size }),
    'थैला': () => thing(d, 'bag', { at, size: size * 0.9 }),
    'बैंगन': () => glyph(d, brinjal, { at, size: size * 0.9 }),
    'पैसे': () => glyph(d, money, { at, size }),
  };
  pictures[word]?.();
}

/** A row of picture words with the blocks that carry the matra marked. */
function matraRow(d: Draw, words: readonly string[], vowel: 'ए' | 'ऐ'): void {
  const x = xs(words.length, 300 / words.length);
  words.forEach((w, i) => {
    eaiPicture(d, w, [nth(x, i), 84], 26);
    const parts = akshars(w);
    const mark = parts.map((p, k) => (hasVowel(p, vowel) ? k : -1)).filter(k => k >= 0);
    blocks(d, [nth(x, i), 150], w, { w: 26, h: 30, size: 16, mark, at: 0.4 + i * 0.4 });
  });
}

const eAi: Lesson = {
  id: 'c1-hindi-ch13-e-ai',
  section: 'words',
  title: b('The matras े and ै', 'मात्राएँ े और ै'),
  steps: [
    step(
      'e',
      b(`ए and its matra ${matraSign('ए')} (one stroke): ${E_WORDS.join(', ')}.`, `ए और उसकी मात्रा ${matraSign('ए')} (एक रेखा): ${E_WORDS.join(', ')}।`),
      d => {
        lab(d, [160, 32], `ए  ${matraSign('ए')}`, { size: 26, role: 'primary' });
        matraRow(d, E_WORDS, 'ए');
      },
      ['apple', 'jalebi'],
    ),
    step(
      'ai',
      b(`ऐ and its matra ${matraSign('ऐ')} (two strokes): ${AI_WORDS.join(', ')}.`, `ऐ और उसकी मात्रा ${matraSign('ऐ')} (दो रेखाएँ): ${AI_WORDS.join(', ')}।`),
      d => {
        lab(d, [160, 32], `ऐ  ${matraSign('ऐ')}`, { size: 26, role: 'primary' });
        matraRow(d, AI_WORDS, 'ऐ');
      },
      ['spectacles', 'bag'],
      {
        question: b('Which word has the matra ै (two strokes)?', 'किस शब्द में ै (दो रेखाओं वाली) मात्रा है?'),
        options: [hi('थैला'), hi('ठेला'), hi('सेब')],
        answer: ['थैला', 'ठेला', 'सेब'].findIndex(w => hasVowel(w, 'ऐ')),
        why: b('थैला has ै. ठेला and सेब have े.', 'थैला में ै है। ठेला और सेब में े है।'),
      },
    ),
    step(
      'both',
      b(`${BOTH_WORD} (money) has both: पै has ${matraSign('ऐ')}, से has ${matraSign('ए')}.`, `${BOTH_WORD} में दोनों हैं: पै में ${matraSign('ऐ')}, से में ${matraSign('ए')}।`),
      d => {
        glyph(d, money, { at: [160, 66], size: 40 });
        d.after(0.6);
        blocks(d, [160, 156], BOTH_WORD, { w: 70, h: 60, size: 34, mark: [0, 1], every: 0.5 });
        lab(d, [125, 214], matraSign('ऐ'), { size: 22, role: 'accent', at: d.t + 0.6 });
        lab(d, [195, 214], matraSign('ए'), { size: 22, role: 'accent', at: d.t + 1.1 });
      },
      ['coin'],
      {
        question: b('ठेला has which matra?', 'ठेला में कौन-सी मात्रा है?'),
        options: [hi(matraSign('ए')), hi(matraSign('ऐ'))],
        answer: hasVowel('ठेला', 'ए') ? 0 : 1,
        why: b('ठे has one stroke on top: े.', 'ठे के ऊपर एक रेखा है: े।'),
      },
    ),
  ],
};

/** Marks two cells of the block grid (gold borders), shown from `at` until `hideAt` (if given). */
function markCells(d: Draw, centre: (c: number, r: number) => Pt, made: readonly string[], at: number, hideAt?: number): void {
  made.map(cellOf).forEach(([c, r], i) => {
    const [x, y] = centre(c, r);
    d.rect([x - 20, y - 20], [x + 20, y + 20], { role: 'accent', stroke: 4, at: at + i * 0.4, hideAt });
  });
}

/** The word two blocks make, in a card on the right of the grid. */
function makeWord(d: Draw, made: readonly string[], y: number, at: number): void {
  arrow(d, [184, y], [206, y], { role: 'grid', stroke: 2, at });
  card(d, [262, y], 104, 34, hi(`${made.join(' + ')} = ${made.join('')}`), { size: 15, mark: true, at: at + 0.2 });
}

const CELL = 44;
const GRID_AT: Pt = [22, 30];

const makeWords: Lesson = {
  id: 'c1-hindi-ch13-make-words',
  section: 'words',
  title: b('Make words from blocks', 'टुकड़ों से शब्द बनाओ'),
  steps: [
    step(
      'grid',
      b('Take two blocks from the grid and make a word: शे + र = शेर, मे + ला = मेला.', 'इन टुकड़ों में से दो लेकर शब्द बनाओ: शे + र = शेर, मे + ला = मेला।'),
      d => {
        const centre = letterGrid(d, GRID_AT, CELL, SYLLABLES, { size: 22 });
        markCells(d, centre, nth(MADE, 0), 0.6, 2.6);
        makeWord(d, nth(MADE, 0), 70, 1.6);
        markCells(d, centre, nth(MADE, 1), 2.8);
        makeWord(d, nth(MADE, 1), 140, 3.8);
      },
      ['word'],
    ),
    step(
      'more',
      b('More words from the same blocks: थैला, पैसे, सेब, घेरा.', 'इन्हीं टुकड़ों से और शब्द: थैला, पैसे, सेब, घेरा।'),
      d => {
        const centre = letterGrid(d, GRID_AT, CELL, SYLLABLES, { size: 22 });
        const rest = MADE.slice(2);
        rest.forEach((made, i) => {
          const at = 0.4 + i * 1.6;
          markCells(d, centre, made, at, i < rest.length - 1 ? at + 1.5 : undefined);
          makeWord(d, made, 42 + i * 48, at + 0.8);
        });
      },
      ['word', 'bag'],
      {
        question: b('शे + र makes which word?', 'शे + र से कौन-सा शब्द बनता है?'),
        options: [hi('शेर'), hi('मेला'), hi('सेब')],
        answer: 0,
        why: b('शे + र = शेर (a lion).', 'शे + र = शेर।'),
      },
    ),
  ],
};

const toranLesson: Lesson = {
  id: 'c1-hindi-ch13-toran',
  section: 'make',
  title: b('Let us make a toran', 'आओ, तोरण बनाएँ'),
  steps: [
    step(
      'door',
      b('On festivals we hang a तोरण over the door. It makes the house look lovely.', 'त्योहारों पर दरवाज़े पर तोरण लगाकर घर सजाते हैं।'),
      d => {
        d.rect([100, 60], [220, G], { stroke: 3.5 });
        d.line([160, 60], [160, G], { stroke: 2 });
        d.after(0.6);
        glyph(d, toran, { at: [160, 120], size: 70 });
        lab(d, [270, 70], hi('तोरण'), { size: 22, role: 'primary' });
        ground(d);
      },
      ['festival'],
      {
        question: b('Where do we hang a तोरण?', 'तोरण कहाँ लगाते हैं?'),
        options: [b('Over the door', 'दरवाज़े पर'), b('On a tree', 'पेड़ पर'), b('On a cart', 'ठेले पर')],
        answer: 0,
        why: b('We hang it over the door to decorate the house.', 'घर सजाने के लिए तोरण दरवाज़े पर लगाते हैं।'),
      },
    ),
    step(
      'make',
      b('Make one with friends: use leaves, flowers, paper shapes, wool or beads.', 'मित्रों के साथ पत्तों, फूलों, कागज़ की आकृतियों, ऊन या मोतियों से तोरण बनाओ।'),
      d => {
        const x = xs(4, 74);
        thing(d, 'leaf', { at: [nth(x, 0), 80], size: 22 });
        thing(d, 'flower', { at: [nth(x, 1), 80], size: 22, start: 0.4 });
        d.poly([[nth(x, 2) - 18, 64], [nth(x, 2) + 18, 64], [nth(x, 2), 98]], { role: 'accent', stroke: 3, at: 0.8 });
        [-12, 0, 12].forEach((dx, i) => d.circle([nth(x, 3) + dx, 80], 5, { role: 'primary', stroke: 2.5, at: 1.2 + i * 0.1 }));
        d.after(1.8);
        glyph(d, toran, { at: [160, 220], size: 120 });
      },
      ['leaf', 'flower'],
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 13,
  topicId: 'class1.hindi.13',
  title: chapterTitle(1, 'hindi', 13),
  sections: [
    { id: 'poster', title: b('Picture: the fair', 'चित्र: मेला'), ref: '13' },
    { id: 'poem', title: b('Poem: the fair', 'कविता: मेला'), ref: '13' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '13' },
    { id: 'make', title: b('Make something', 'चलिए, कुछ बनाते हैं'), ref: '13' },
  ],
  lessons: [poster, poemChaat, poemSwings, poemToys, together, wordPairs, tha, eAi, makeWords, toranLesson],
};
