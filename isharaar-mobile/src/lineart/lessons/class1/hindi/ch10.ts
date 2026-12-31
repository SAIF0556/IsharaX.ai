/**
 * Picture lessons for Class 1 Hindi, chapter 10: Swinging (झूलम-झूली). Book: Sarangi, ahsr110.pdf.
 * The joyful poem by श्याम सुशील, retold (never quoted whole): children play with clay and water, sow seeds, hide,
 * swing, play catch up a tree and jump. Then the play-word pairs (छुप्पम-छुप्पी…), the letters झ छ ख, new words
 * made by adding ु or ू (फल → फूल), the खट-पट rhyme retold as a little story, the village poster with its machan,
 * and how a roti reaches our plate. Hindi letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch10-`. Test: __tests__/lineart/class1/hindi/chapter10.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bridge, flag, machan, peaPod, plate, roti, sack, surahi, swing, umbrella } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, card, hi, lab, letterTile, MATRA, nth, xs, type Vowel } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { wheat } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The games of the poem, in its order. */
export const PLAYS = [
  { name: 'माटी-माटी', en: 'clay play' },
  { name: 'पानी-पानी', en: 'water play' },
  { name: 'खेल किसानी', en: 'farming play' },
  { name: 'छुप्पम-छुप्पी', en: 'hide and seek' },
  { name: 'झूलम-झूली', en: 'swinging' },
  { name: 'पकड़म-पकड़ी', en: 'catch' },
  { name: 'कूदम-कूदी', en: 'jumping' },
] as const;
/** The play words of the word game: each has a partner that ends in ी instead of म. */
export const PAIR_FIRSTS = ['छुप्पम', 'झूलम', 'पकड़म', 'कूदम'] as const;
export const partnerOf = (w: string): string => (w.endsWith('म') ? `${w.slice(0, -1)}${MATRA['ई']}` : w);
/** The letters of the teacher note, with the book’s words for them. */
export const LETTER_WORDS = {
  झ: ['झूला', 'झंडा'],
  छ: ['छतरी', 'छुप्पम'],
  ख: ['खेत', 'खेल'],
} as const;
/** The book’s new-word exercise: add ु or ू to the first letter. */
export const NEW_WORDS: readonly { from: string; vowel: Vowel }[] = [
  { from: 'फल', vowel: 'ऊ' },
  { from: 'पल', vowel: 'उ' },
  { from: 'परी', vowel: 'ऊ' },
  { from: 'सराही', vowel: 'उ' },
];
/** Puts the sign on the first letter: फल + ू → फूल. */
export const addSign = (w: string, vowel: Vowel): string => `${[...w][0] ?? ''}${MATRA[vowel]}${[...w].slice(1).join('')}`;
/** How a roti reaches our plate, in order. */
export const ROTI_STEPS = [
  { en: 'Wheat grows in the field', hi: 'खेत में गेहूँ उगता है' },
  { en: 'The wheat is cut', hi: 'गेहूँ काटा जाता है' },
  { en: 'Grain is ground to flour', hi: 'चक्की में आटा पिसता है' },
  { en: 'Flour becomes dough', hi: 'आटा गूँधा जाता है' },
  { en: 'Roti is cooked', hi: 'तवे पर रोटी सिकती है' },
  { en: 'Roti on our plate', hi: 'थाली में रोटी' },
] as const;
/** The index of each part of a word that has this letter or sign. */
export const partsWith = (word: string, mark: string): number[] => akshars(word).flatMap((p, i) => (p.includes(mark) ? [i] : []));

const G = 196;
type Mini = (d: Draw, at: Pt, h?: number) => void;
/** A small picture of each play, standing on `at`, about `h` tall. */
const PLAY_ART: Record<string, Mini> = {
  'माटी-माटी': (d, [x, y], h = 64) => {
    person(d, { at: [x - 8, y], pose: 'squat', look: 'girl', height: h });
    [0, 12].forEach(dx => d.circle([x + 14 + dx, y - 5], 5, { role: 'accent', fill: 'accent', fillOpacity: 1 }));
  },
  'पानी-पानी': (d, [x, y], h = 64) => {
    person(d, { at: [x, y], pose: 'armsUp', look: 'boy', height: h });
    ([[-18, -h * 0.9], [18, -h * 0.95], [-24, -h * 0.55], [22, -h * 0.5]] as Pt[]).forEach(([dx, dy]) => thing(d, 'drop', { at: [x + dx, y + dy], size: 5 }));
  },
  'खेल किसानी': (d, [x, y], h = 64) => {
    person(d, { at: [x - 10, y], pose: 'bend', look: 'girl', height: h });
    [12, 22, 32].forEach(dx => thing(d, 'plant', { at: [x + dx, y], size: 6 }));
  },
  'छुप्पम-छुप्पी': (d, [x, y], h = 64) => {
    thing(d, 'tree', { at: [x - 6, y], size: h * 0.55 });
    person(d, { at: [x + 16, y], pose: 'bend', look: 'boy', height: h * 0.7, facing: 'left' });
  },
  'झूलम-झूली': (d, [x, y], h = 64) => {
    glyph(d, swing, { at: [x, y - h * 0.62], size: h * 0.6 });
    person(d, { at: [x, y + h * 0.04], pose: 'sit', look: 'girl', height: h * 0.75 });
  },
  'पकड़म-पकड़ी': (d, [x, y], h = 64) => {
    thing(d, 'tree', { at: [x, y], size: h * 0.6 });
    person(d, { at: [x + 2, y - h * 0.7], pose: 'armsUp', look: 'boy', height: h * 0.5 });
    person(d, { at: [x + 38, y], pose: 'point', look: 'girl', height: h * 0.7, facing: 'left' });
  },
  'कूदम-कूदी': (d, [x, y], h = 64) => {
    person(d, { at: [x, y - 14], pose: 'jump', look: 'boy', height: h });
    d.line([x - 16, y - 4], [x + 16, y - 4], { role: 'grid', stroke: 2, dash: true });
  },
};
const play = (name: string, d: Draw, at: Pt, h?: number) => PLAY_ART[name]?.(d, at, h);

/** A row of plays with their names under them. */
function playRow(d: Draw, names: readonly string[]) {
  const x = xs(names.length, names.length > 2 ? 104 : 140);
  names.forEach((n, i) => {
    play(n, d, [nth(x, i), 176]);
    lab(d, [nth(x, i), 214], hi(n), { size: 15 });
    d.after(0.8);
  });
  ground(d, 176);
}

/** The poem’s plays retold, as four short sentences (our words) for the matching step. */
export const MATCH_LINES = [
  { play: 'पकड़म-पकड़ी', en: 'They climb a tree to play catch', hi: 'पेड़ पर चढ़कर पकड़म-पकड़ी' },
  { play: 'झूलम-झूली', en: 'They play on the swing', hi: 'झूले पर झूलम-झूली' },
  { play: 'छुप्पम-छुप्पी', en: 'They play hide and seek', hi: 'छुपन-छुपाई का खेल' },
  { play: 'खेल किसानी', en: 'They sow seeds in the earth', hi: 'धरती में बीज बोना' },
] as const;
const MATCH_ORDER = [1, 3, 0, 2] as const;

const plays: Lesson = {
  id: 'c1-hindi-ch10-plays',
  section: 'poem',
  title: b('Come and play!', 'आओ खेलें!'),
  steps: [
    step(
      'earth',
      b('The children play with clay and with water. They sow seeds in the earth, like farmers.', 'बच्चे माटी से और पानी से खेलते हैं। किसान बनकर धरती में बीज बोते हैं।'),
      d => playRow(d, PLAYS.slice(0, 3).map(p => p.name)),
      ['play', 'water', 'seed', 'farmer'],
    ),
    step(
      'hide',
      b('Then they play hide and seek, and take turns on the swing.', 'फिर वे छुप्पम-छुप्पी खेलते हैं और झूला झूलते हैं।'),
      d => playRow(d, PLAYS.slice(3, 5).map(p => p.name)),
      ['play', 'swing'],
      {
        question: b('Which game is played on a swing?', 'झूले पर कौन-सा खेल होता है?'),
        options: [hi('झूलम-झूली'), hi('छुप्पम-छुप्पी'), hi('माटी-माटी')],
        answer: 0,
        why: b('झूला is a swing: झूलम-झूली.', 'झूले पर झूलम-झूली।'),
      },
    ),
    step(
      'climb',
      b('They climb a tree to play catch, and they jump and jump!', 'पेड़ पर चढ़कर पकड़म-पकड़ी खेलते हैं और कूदम-कूदी करते हैं!'),
      d => playRow(d, PLAYS.slice(5).map(p => p.name)),
      ['climb', 'catch', 'jump'],
    ),
    step(
      'match',
      b('Read each sentence and follow the line to its picture.', 'हर वाक्य पढ़ो और रेखा से उसका चित्र देखो।'),
      d => {
        const rowY = (r: number) => 36 + r * 56;
        MATCH_LINES.forEach((m, r) => play(m.play, d, [40, rowY(r) + 20], 36));
        MATCH_ORDER.forEach((li, r) => card(d, [222, rowY(r)], 180, 32, b(nth(MATCH_LINES, li).en, nth(MATCH_LINES, li).hi), { size: 12 }));
        d.after(0.6);
        MATCH_LINES.forEach((_, i) => {
          const r = MATCH_ORDER.indexOf(i as never);
          d.line([82, rowY(i)], [130, rowY(r)], { role: 'accent', stroke: 2.5, dash: true });
          d.after(0.5);
        });
      },
      ['play'],
      {
        question: b('In which game do you hide?', 'किस खेल में छुपते हैं?'),
        options: [hi('छुप्पम-छुप्पी'), hi('कूदम-कूदी'), hi('पानी-पानी')],
        answer: 0,
        why: b('छुप्पम-छुप्पी is hide and seek.', 'छुप्पम-छुप्पी में छुपते हैं।'),
      },
    ),
  ],
};

const pairs: Lesson = {
  id: 'c1-hindi-ch10-pairs',
  section: 'words',
  title: b('Word partners', 'शब्दों के साथी'),
  steps: [
    step(
      'partners',
      b(`Each play word has a partner: ${PAIR_FIRSTS.map(w => `${w}-${partnerOf(w)}`).join(', ')}.`, `हर खेल-शब्द का एक साथी है: ${PAIR_FIRSTS.map(w => `${w}-${partnerOf(w)}`).join(', ')}।`),
      d => {
        PAIR_FIRSTS.forEach((w, i) => {
          const y = 36 + i * 54;
          card(d, [96, y], 110, 40, w, { size: 20 });
          lab(d, [160, y + 6], '–', { size: 20 });
          card(d, [224, y], 110, 40, partnerOf(w), { size: 20, mark: true, at: d.t + 0.4 });
          d.after(0.8);
        });
      },
      ['play'],
    ),
    step(
      'pattern',
      b(`See the pattern: the first word ends in म; its partner ends in ${MATRA['ई']} instead.`, `पैटर्न देखो: पहला शब्द म पर खत्म होता है, साथी ${MATRA['ई']} पर।`),
      d => {
        PAIR_FIRSTS.slice(0, 2).forEach((w, i) => {
          const y = 50 + i * 100;
          blocks(d, [90, y], w, { w: 36, h: 38, size: 20, mark: [akshars(w).length - 1] });
          arrow(d, [156, y], [184, y], { role: 'grid', stroke: 2, at: d.t + 0.4 });
          const p = partnerOf(w);
          blocks(d, [246, y], p, { w: 36, h: 38, size: 20, mark: [akshars(p).length - 1], at: d.t + 0.6 });
          d.after(1);
        });
      },
      [],
      {
        question: b('What is the partner of कूदम?', 'कूदम का साथी कौन है?'),
        options: [hi(partnerOf('कूदम')), hi('कूदा'), hi('झूली')],
        answer: 0,
        why: b(`कूदम-कूदी: म becomes ${MATRA['ई']}.`, `कूदम-कूदी: म की जगह ${MATRA['ई']}।`),
      },
    ),
  ],
};

const LETTER_PICS: Record<string, (d: Draw, at: Pt) => void> = {
  झूला: (d, at) => glyph(d, swing, { at: [at[0], at[1] - 22], size: 22 }),
  झंडा: (d, at) => glyph(d, flag, { at, size: 22, standing: true }),
  छतरी: (d, at) => glyph(d, umbrella, { at: [at[0], at[1] - 22], size: 22 }),
  छुप्पम: (d, at) => play('छुप्पम-छुप्पी', d, at, 46),
  खेत: (d, at) => [-14, 0, 14].forEach(dx => glyph(d, wheat, { at: [at[0] + dx, at[1] - 18], size: 18 })),
  खेल: (d, at) => {
    person(d, { at: [at[0] - 10, at[1]], pose: 'kick', look: 'boy', height: 44 });
    thing(d, 'ball', { at: [at[0] + 16, at[1] - 6], size: 6 });
  },
};

/** A letter tile on the left and its two picture words. */
function letterRow(d: Draw, letter: keyof typeof LETTER_WORDS) {
  letterTile(d, [48, 70], letter, { side: 60 });
  LETTER_WORDS[letter].forEach((w, i) => {
    const x = 160 + i * 104;
    LETTER_PICS[w]?.(d, [x, 140]);
    blocks(d, [x, 184], w, { w: 32, h: 34, size: 18, mark: partsWith(w, letter), at: d.t + 0.4 });
    d.after(0.8);
  });
}

const letters: Lesson = {
  id: 'c1-hindi-ch10-letters',
  section: 'words',
  title: b('The letters झ छ ख', 'झ छ ख'),
  steps: [
    step('jha', b(`झ is in ${LETTER_WORDS.झ.join(' and ')}.`, `${LETTER_WORDS.झ.join(' और ')} में झ है।`), d => letterRow(d, 'झ'), ['swing', 'flag']),
    step('chha', b(`छ is in ${LETTER_WORDS.छ.join(' and ')}.`, `${LETTER_WORDS.छ.join(' और ')} में छ है।`), d => letterRow(d, 'छ'), ['umbrella']),
    step(
      'kha',
      b(`ख is in ${LETTER_WORDS.ख.join(' and ')}. खेत and खेल differ only in the last letter.`, `${LETTER_WORDS.ख.join(' और ')} में ख है। खेत और खेल में बस आखिरी अक्षर अलग है।`),
      d => letterRow(d, 'ख'),
      ['farm', 'game'],
      {
        question: b('Which word starts with छ?', 'कौन-सा शब्द छ से शुरू होता है?'),
        options: [hi('छतरी'), hi('झंडा'), hi('खेत')],
        answer: 0,
        why: b('छतरी = छ + त + री.', 'छतरी = छ + त + री।'),
      },
    ),
  ],
};

const NEW_PICS: Record<string, (d: Draw, at: Pt) => void> = {
  फूल: (d, at) => thing(d, 'flower', { at, size: 16 }),
  पुल: (d, at) => glyph(d, bridge, { at: [at[0], at[1] - 8], size: 22 }),
  पूरी: (d, at) => glyph(d, roti, { at, size: 16 }),
  सुराही: (d, at) => glyph(d, surahi, { at, size: 18 }),
};

const newWords: Lesson = {
  id: 'c1-hindi-ch10-new-words',
  section: 'words',
  title: b('A sign makes a new word', 'मात्रा से नया शब्द'),
  steps: [
    step(
      'add',
      b(`Add ${MATRA['उ']} or ${MATRA['ऊ']}: ${NEW_WORDS.map(n => `${n.from} → ${addSign(n.from, n.vowel)}`).join(', ')}.`, `${MATRA['उ']} या ${MATRA['ऊ']} लगाओ: ${NEW_WORDS.map(n => `${n.from} → ${addSign(n.from, n.vowel)}`).join(', ')}।`),
      d => {
        NEW_WORDS.forEach((n, i) => {
          const y = 32 + i * 54;
          blocks(d, [70, y], n.from, { w: 30, h: 36, size: 18 });
          arrow(d, [128, y], [156, y], { role: 'accent', stroke: 2.5, at: d.t + 0.3 });
          const w = addSign(n.from, n.vowel);
          blocks(d, [208, y], w, { w: 30, h: 36, size: 18, mark: [0], at: d.t + 0.5 });
          NEW_PICS[w]?.(d, [290, y]);
          d.after(0.9);
        });
      },
      ['flower', 'bridge'],
      {
        question: b(`What does फल become with ${MATRA['ऊ']}?`, `फल में ${MATRA['ऊ']} लगाने पर क्या बनेगा?`),
        options: [hi('फूल'), hi('फुल'), hi('फाल')],
        answer: 0,
        why: b(`फ + ${MATRA['ऊ']} = फू, so फल becomes फूल (flower).`, `फ + ${MATRA['ऊ']} = फू, फल से फूल बना।`),
      },
    ),
    step(
      'fruit-flower',
      b('फल is a fruit; फूल is a flower. One small sign, a new word!', 'फल और फूल: एक छोटी-सी मात्रा, नया शब्द!'),
      d => {
        thing(d, 'apple', { at: [90, 100], size: 30 });
        blocks(d, [90, 176], 'फल', { w: 44, h: 42, size: 24 });
        d.after(0.6);
        arrow(d, [140, 120], [180, 120], { role: 'accent', stroke: 3 });
        thing(d, 'flower', { at: [230, 100], size: 30 });
        blocks(d, [230, 176], 'फूल', { w: 44, h: 42, size: 24, mark: [0] });
      },
      ['fruits', 'flower'],
    ),
  ],
};

const khatPat: Lesson = {
  id: 'c1-hindi-ch10-khat-pat',
  section: 'rhyme',
  title: b('खट and पट', 'खट और पट'),
  steps: [
    step(
      'pea',
      b('A fun rhyme: two brothers, खट and पट, find one pea pod (मटर). Both run to it at once!', 'एक मज़ेदार कविता: दो भाई खट और पट। उन्हें एक मटर मिली। दोनों झट दौड़े!'),
      d => {
        glyph(d, peaPod, { at: [160, 150], size: 18 });
        d.after(0.4);
        person(d, { at: [60, G], pose: 'run', look: 'boy', height: 72, move: { at: d.t + 0.3, dur: 1, translate: [50, 0] } });
        person(d, { at: [260, G], pose: 'run', look: 'boy', height: 72, facing: 'left', move: { at: d.t + 0.3, dur: 1, translate: [-50, 0] } });
        lab(d, [110, 222], hi('खट'), { size: 16, at: d.t + 1.4 });
        lab(d, [210, 222], hi('पट'), { size: 16, at: d.t + 1.4 });
        ground(d);
      },
      ['run'],
    ),
    step(
      'share',
      b('They share it: half for खट, half for पट. Then they sleep side by side.', 'आधी खट ने खाई, आधी पट ने। फिर दोनों साथ-साथ सो गए।'),
      d => {
        glyph(d, peaPod, { at: [120, 60], size: 14 });
        glyph(d, peaPod, { at: [200, 60], size: 14 });
        lab(d, [120, 92], hi('खट'), { size: 15 });
        lab(d, [200, 92], hi('पट'), { size: 15 });
        d.after(0.8);
        thing(d, 'mat', { at: [160, 200], size: 70 });
        person(d, { at: [214, 184], pose: 'stand', look: 'boy', height: 60, rotate: -90 });
        person(d, { at: [200, 172], pose: 'stand', look: 'boy', height: 60, rotate: -90 });
      },
      ['half', 'share', 'sleep'],
      {
        question: b('How do खट and पट share the pea?', 'खट और पट ने मटर कैसे बाँटी?'),
        options: [b('Half each', 'आधी-आधी'), b('खट eats it all', 'सारी खट ने खाई')],
        answer: 0,
        why: b('Half for खट, half for पट.', 'आधी खट ने, आधी पट ने।'),
      },
    ),
  ],
};

const village: Lesson = {
  id: 'c1-hindi-ch10-village',
  section: 'picture',
  title: b('My village', 'मेरा गाँव'),
  steps: [
    step(
      'fields',
      b('In the village: huts, fields of wheat, a farmer at work and a machan (मचान) in the field.', 'गाँव में: झोंपड़ियाँ, गेहूँ के खेत, काम करता किसान और खेत में मचान।'),
      d => {
        thing(d, 'hut', { at: [46, G], size: 30 });
        d.after(0.3);
        [96, 112, 128, 144].forEach((x, i) => glyph(d, wheat, { at: [x, 178], size: 18, start: d.t + i * 0.1 }));
        d.after(0.6);
        person(d, { at: [210, G], pose: 'dig', look: 'adult', height: 72, facing: 'left' });
        glyph(d, machan, { at: [276, G], size: 30, standing: true });
        ground(d);
      },
      ['village', 'farmer', 'farm'],
    ),
    step(
      'machan',
      b('Why a machan? Sitting up high, the farmer can watch over the crop and keep birds and animals away.', 'मचान क्यों? ऊपर बैठकर किसान फसल की रखवाली करता है, पक्षी और जानवर भगाता है।'),
      d => {
        [40, 58, 76, 94, 112].forEach(x => glyph(d, wheat, { at: [x, 178], size: 18 }));
        glyph(d, machan, { at: [200, G], size: 44, standing: true });
        person(d, { at: [196, 152], pose: 'sit', look: 'adult', height: 50 });
        d.after(0.6);
        animal(d, 'bird', { at: [90, 70], scale: 0.6, move: { at: d.t + 0.3, dur: 1.2, translate: [-60, -30] } });
        ground(d);
      },
      ['farmer', 'crop', 'birds'],
      {
        question: b('Why is a machan built in a field?', 'खेत में मचान क्यों बनाते हैं?'),
        options: [b('To watch over the crop', 'फसल की रखवाली के लिए'), b('To cook food', 'खाना पकाने के लिए')],
        answer: 0,
        why: b('From up high the farmer sees the whole field.', 'ऊपर से किसान पूरा खेत देख सकता है।'),
      },
    ),
  ],
};

const ROTI_PICS: ((d: Draw, at: Pt) => void)[] = [
  (d, [x, y]) => [-12, 0, 12].forEach(dx => glyph(d, wheat, { at: [x + dx, y], size: 18 })),
  (d, [x, y]) => {
    [-8, 8].forEach(dx => glyph(d, wheat, { at: [x + dx, y + 6], size: 14, rotate: 80 }));
    glyph(d, sack, { at: [x + 2, y - 14], size: 12 });
  },
  (d, [x, y]) => {
    thing(d, 'bowl', { at: [x, y + 6], size: 22 });
    d.path([[x - 14, y - 2], [x, y - 14], [x + 14, y - 2]], { role: 'grid', stroke: 2.5, fill: 'tint' });
  },
  (d, [x, y]) => {
    thing(d, 'bowl', { at: [x, y + 6], size: 22 });
    d.circle([x, y - 6], 10, { role: 'accent', stroke: 2.5, fill: 'tint' });
  },
  (d, [x, y]) => {
    d.path([[x - 24, y + 6], [x + 24, y + 6]], { role: 'ink', stroke: 4 });
    glyph(d, roti, { at: [x, y], size: 18 });
  },
  (d, [x, y]) => {
    glyph(d, plate, { at: [x, y + 4], size: 24 });
    glyph(d, roti, { at: [x, y], size: 14 });
  },
];

/** Three steps of the roti story, with arrows between them. */
function rotiRow(d: Draw, from: number) {
  const x = xs(3, 104);
  [0, 1, 2].forEach(i => {
    nth(ROTI_PICS, from + i)(d, [nth(x, i), 110]);
    lab(d, [nth(x, i), 166], String(from + i + 1), { size: 18, role: 'accent' });
    if (i < 2) {
      arrow(d, [nth(x, i) + 34, 110], [nth(x, i + 1) - 34, 110], { role: 'grid', stroke: 2.5 });
    }
    d.after(0.8);
  });
}

const rotiLesson: Lesson = {
  id: 'c1-hindi-ch10-roti',
  section: 'make',
  title: b('How a roti reaches our plate', 'रोटी थाली तक कैसे पहुँचती है?'),
  steps: [
    step(
      'field-to-flour',
      b('Wheat grows in the field. It is cut, and the grain is ground into flour (आटा) at a mill.', 'खेत में गेहूँ उगता है। उसे काटते हैं। चक्की में गेहूँ से आटा बनता है।'),
      d => rotiRow(d, 0),
      ['flour', 'farm'],
    ),
    step(
      'dough-to-plate',
      b('The flour is mixed with water into dough. The roti is cooked on a tawa and comes to our plate!', 'आटे को पानी से गूँधते हैं। तवे पर रोटी सिकती है और थाली में आती है!'),
      d => rotiRow(d, 3),
      ['flour', 'water', 'plate'],
      {
        question: b('What is a roti made from?', 'रोटी किससे बनती है?'),
        options: [b('Wheat flour', 'गेहूँ का आटा'), b('Milk', 'दूध')],
        answer: 0,
        why: b('Wheat is ground into flour, and flour is made into roti.', 'गेहूँ से आटा, आटे से रोटी।'),
      },
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 10,
  topicId: 'class1.hindi.10',
  title: chapterTitle(1, 'hindi', 10),
  sections: [
    { id: 'poem', title: b('Poem: Swinging', 'कविता: झूलम-झूली'), ref: '10' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '10' },
    { id: 'rhyme', title: b('Rhyme: खट and पट', 'झटपट कहिए: खट-पट'), ref: '10' },
    { id: 'picture', title: b('Picture: my village', 'चित्र: मेरा गाँव'), ref: '10' },
    { id: 'make', title: b('Drawing: from field to plate', 'चित्रकारी: खेत से थाली तक'), ref: '10' },
  ],
  lessons: [plays, pairs, letters, newWords, khatPat, village, rotiLesson],
};
