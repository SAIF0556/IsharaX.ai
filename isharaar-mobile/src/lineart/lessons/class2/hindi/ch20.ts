/**
 * Picture lessons for Class 2 Hindi, chapter 20: Hide and Seek (छुपन-छुपाई). Book: Sarangi, bhsr120.pdf.
 * The story (Barkha series), retold in our own words: it is Jeet's turn, so he counts to a hundred and goes to find
 * everyone. Mohit is behind the door, Babli behind the cupboard, Maria under the bed, Simran behind Dadi. Nazia is
 * not behind the sheet; Jeet stands under a tree, thinking, and she jumps down and touches his back: धप्पा! Jeet
 * must count again. Then the place words (पीछे, नीचे, ऊपर), the book's "who can hide behind whom" animals and the
 * word chain (शब्द अंत्याक्षरी), turned into a letter game. Hindi words being taught stay in Hindi in both fields;
 * the English explains. Lesson ids start with `c2-hindi-ch20-`. Test: __tests__/lineart/class2/hindi/chapter20.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { crow, cupboard, door, fox, sarus, sheetOnLine, snake } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, arrow, b, blocks, bubble, card, cross, hi, lab, nth, tick, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Jeet counts up to this before he looks (page 96). */
export const COUNT_TO = 100;
/** Who was found where, in the story's order (pages 97-99). Nazia was up the tree and found Jeet instead. */
export const FOUND = [
  ['मोहित', 'दरवाज़े के पीछे'],
  ['बबली', 'अलमारी के पीछे'],
  ['मारिया', 'पलंग के नीचे'],
  ['सिमरन', 'दादी के पीछे'],
] as const;
export const HIDER_NOT_FOUND = 'नाज़िया';
/** How many children Jeet found (the book's question on page 100). */
export const FOUND_BY_JEET = FOUND.length;
/** The animals on page 100. */
export const ANIMALS = ['कौआ', 'हाथी', 'साँप', 'लोमड़ी', 'चींटी', 'सारस'] as const;
/** Our word chains: each word starts with the last letter of the one before (the book's first chain starts खेल, लड्डू, डफली). */
export const CHAINS = [
  ['खेल', 'लड्डू', 'डफली', 'लट्टू'],
  ['पानी', 'नमक', 'कमल', 'लड्डू'],
  ['मोहित', 'तारा', 'राजा', 'जामुन'],
] as const;

/** The consonant a word's last akshar is built on (लड्डू → ड, डफली → ल, खेल → ल). */
export function lastLetter(word: string): string {
  const last = akshars(word).pop() ?? '';
  const consonants = [...last].filter(c => /[\u0915-\u0939]/.test(c));
  return consonants[consonants.length - 1] ?? '';
}
/** The first consonant or vowel of a word. */
export const firstOf = (word: string): string => [...word][0] ?? '';

const G = 196;
const KID = 92;

/** A hidden child: drawn dashed, behind something. */
function hidden(d: Draw, x: number, look: 'boy' | 'girl', o: { height?: number; facing?: 'left' | 'right' } = {}) {
  person(d, { at: [x, G], pose: 'stand', look, height: o.height ?? KID, facing: o.facing, dash: true, far: 'primary' });
}

const count: Lesson = {
  id: 'c2-hindi-ch20-count',
  section: 'story',
  title: b('Jeet’s turn', 'जीत की बारी'),
  steps: [
    step(
      'turn',
      b('The friends play hide and seek. Today it is Jeet’s turn to find them.', 'सब दोस्त छुपन-छुपाई खेलते हैं। आज ढूँढ़ने की बारी जीत की है।'),
      d => {
        person(d, { at: [70, G], pose: 'point', look: 'boy', height: KID });
        lab(d, [70, 222], hi('जीत'));
        xs(3, 56, 210).forEach((x, i) => person(d, { at: [x, G], pose: 'run', look: i === 1 ? 'boy' : 'girl', height: 80, start: d.t + i * 0.3 }));
        ground(d);
      },
      ['friend', 'turn', 'find'],
    ),
    step(
      'count',
      b(`Jeet shuts his eyes and counts up to ${COUNT_TO} (सौ). Then he goes looking.`, `जीत आँखें बंद करके ${COUNT_TO} (सौ) तक गिनता है। फिर ढूँढ़ने निकलता है।`),
      d => {
        d.rect([196, 60], [212, G], { role: 'ink', stroke: 3 });
        person(d, { at: [170, G], pose: 'stand', look: 'boy', height: KID });
        d.after(0.4);
        bubble(d, [110, 56], 150, 44, `1, 2, 3 … ${COUNT_TO}`, [150, 94], { size: 20 });
        ground(d);
      },
      ['turn'],
      {
        question: b('Up to what number does Jeet count?', 'जीत कितने तक गिनता है?'),
        options: [COUNT_TO, 10, 50].map(n => hi(String(n))),
        answer: 0,
        why: b(`He counts all the way to ${COUNT_TO}, सौ.`, `वह ${COUNT_TO} यानी सौ तक गिनता है।`),
      },
    ),
  ],
};

const room: Lesson = {
  id: 'c2-hindi-ch20-room',
  section: 'story',
  title: b('Found in the house', 'घर में कौन मिला?'),
  steps: [
    step(
      'door',
      b('Mohit is behind the door. Jeet finds him first.', 'मोहित दरवाज़े के पीछे मिलता है। सबसे पहले वही मिला।'),
      d => {
        hidden(d, 200, 'boy');
        glyph(d, door, { at: [190, G], size: 50, standing: true });
        person(d, { at: [80, G], pose: 'point', look: 'boy', height: KID });
        lab(d, [200, 222], hi(FOUND[0][0]));
        ground(d);
      },
      ['door', 'behind', 'find'],
    ),
    step(
      'cupboard',
      b('Jeet looks in the room. Babli is behind the cupboard (अलमारी).', 'जीत कमरे में ढूँढ़ता है। बबली अलमारी के पीछे मिलती है।'),
      d => {
        hidden(d, 214, 'girl');
        glyph(d, cupboard, { at: [196, G], size: 50, standing: true });
        person(d, { at: [80, G], pose: 'point', look: 'boy', height: KID });
        lab(d, [214, 222], hi(FOUND[1][0]));
        ground(d);
      },
      ['cupboard', 'room', 'behind'],
    ),
    step(
      'bed',
      b('Maria is under the bed (पलंग).', 'मारिया पलंग के नीचे मिलती है।'),
      d => {
        person(d, { at: [252, 190], pose: 'stand', look: 'girl', height: 76, rotate: -90 });
        d.rect([150, 140], [280, 152], { role: 'ink', stroke: 3, fill: 'tint' });
        [154, 276].forEach(x => d.line([x, 152], [x, G], { role: 'ink', stroke: 3.5 }));
        d.rect([150, 124], [178, 140], { role: 'ink', stroke: 2 });
        person(d, { at: [70, G], pose: 'point', look: 'boy', height: KID });
        lab(d, [216, 222], hi(FOUND[2][0]));
        ground(d);
      },
      ['under', 'room'],
      {
        question: b('Where was Maria?', 'मारिया कहाँ मिली?'),
        options: [hi('पलंग के नीचे'), hi('दरवाज़े के पीछे'), hi('पेड़ पर')],
        answer: 0,
        why: b('She hid under the bed.', 'वह पलंग के नीचे छिपी थी।'),
      },
    ),
  ],
};

const courtyard: Lesson = {
  id: 'c2-hindi-ch20-courtyard',
  section: 'story',
  title: b('In the courtyard', 'आँगन में'),
  steps: [
    step(
      'dadi',
      b('Jeet goes to the courtyard. Simran is behind Dadi (grandmother).', 'जीत आँगन में जाता है। सिमरन दादी के पीछे मिलती है।'),
      d => {
        hidden(d, 214, 'girl', { height: 84, facing: 'left' });
        person(d, { at: [196, G], pose: 'stand', look: 'woman', height: 110, facing: 'left' });
        lab(d, [196, 222], hi('दादी'));
        lab(d, [280, 128], hi(FOUND[3][0]), { size: 16 });
        arrow(d, [254, 132], [228, 140], { role: 'accent', stroke: 2 });
        person(d, { at: [70, G], pose: 'point', look: 'boy', height: KID });
        ground(d);
      },
      ['grandmother', 'behind'],
    ),
    step(
      'sheet',
      b('Jeet looks for Nazia behind the sheet (चादर). She is not there!', 'जीत नाज़िया को चादर के पीछे देखता है। वह वहाँ नहीं है!'),
      d => {
        glyph(d, sheetOnLine, { at: [210, G], size: 62, standing: true });
        person(d, { at: [70, G], pose: 'point', look: 'boy', height: KID });
        d.after(0.5);
        cross(d, [210, 50], 14);
        ground(d);
      },
      ['behind'],
      {
        question: b('Who hid behind Dadi?', 'दादी के पीछे कौन छिपी थी?'),
        options: [hi('सिमरन'), hi('नाज़िया'), hi('मारिया')],
        answer: 0,
        why: b('Simran hid behind Dadi in the courtyard.', 'सिमरन आँगन में दादी के पीछे थी।'),
      },
    ),
  ],
};

const dhappa: Lesson = {
  id: 'c2-hindi-ch20-dhappa',
  section: 'story',
  title: b('धप्पा!', 'धप्पा!'),
  steps: [
    step(
      'tree',
      b('Jeet goes outside. He stands under a tree and wonders: where is Nazia?', 'जीत बाहर आता है। पेड़ के नीचे खड़ा होकर सोचता है: नाज़िया कहाँ है?'),
      d => {
        thing(d, 'tree', { at: [150, G], size: 80 });
        person(d, { at: [150, 96], pose: 'stand', look: 'girl', height: 54, dash: true, far: 'primary' });
        person(d, { at: [210, G], pose: 'stand', look: 'boy', height: KID, facing: 'left' });
        d.after(0.4);
        bubble(d, [270, 70], 60, 40, '?', [226, 96], { size: 24 });
        ground(d);
      },
      ['tree', 'under'],
    ),
    step(
      'jump',
      b('Nazia jumps down from the tree and taps his back: “धप्पा!” Jeet must count again.', 'नाज़िया पेड़ से कूदकर उसकी पीठ थपथपाती है: “धप्पा!” अब जीत फिर गिनेगा।'),
      d => {
        thing(d, 'tree', { at: [90, G], size: 70 });
        person(d, { at: [236, G], pose: 'stand', look: 'boy', height: KID });
        person(d, { at: [180, 168], pose: 'jump', look: 'girl', height: 84 });
        arrow(d, [130, 70], [160, 92], { role: 'grid', stroke: 2, dash: true });
        d.after(0.4);
        bubble(d, [262, 48], 100, 42, hi('धप्पा!'), [214, 88], { size: 22 });
        ground(d);
      },
      ['jump', 'back', 'touch'],
      {
        question: b('Where was Nazia hiding?', 'नाज़िया कहाँ छिपी थी?'),
        options: [hi('पेड़ पर'), hi('चादर के पीछे'), hi('पलंग के नीचे')],
        answer: 0,
        why: b('She jumped down from above, from the tree.', 'वह ऊपर से, पेड़ से कूदी।'),
      },
    ),
  ],
};

/** A small box, and a ball placed on it, under a table, or behind the box. */
const placeWords: Lesson = {
  id: 'c2-hindi-ch20-where-words',
  section: 'words',
  title: b('Where is it? पीछे, नीचे, ऊपर', 'कहाँ है? पीछे, नीचे, ऊपर'),
  steps: [
    step(
      'three',
      b('Look at the ball: ऊपर is on top, नीचे is under, पीछे is behind (hidden).', 'गेंद देखो: ऊपर रखी है, नीचे रखी है, पीछे छिपी है।'),
      d => {
        const x = xs(3, 100);
        // ऊपर: the ball on a box.
        d.rect([nth(x, 0) - 26, 120], [nth(x, 0) + 26, 170], { role: 'ink', stroke: 3 });
        thing(d, 'ball', { at: [nth(x, 0), 108], size: 12 });
        // नीचे: the ball under a table.
        d.line([nth(x, 1) - 34, 120], [nth(x, 1) + 34, 120], { role: 'ink', stroke: 4, at: d.t + 0.5 });
        [-30, 30].forEach(dx => d.line([nth(x, 1) + dx, 120], [nth(x, 1) + dx, 170], { role: 'ink', stroke: 3, at: d.t + 0.5 }));
        thing(d, 'ball', { at: [nth(x, 1), 158], size: 12, start: d.t + 0.5 });
        // पीछे: the ball half hidden behind a box, drawn dashed.
        d.circle([nth(x, 2) + 14, 112], 12, { role: 'grid', stroke: 2, dash: true, at: d.t + 1 });
        d.rect([nth(x, 2) - 26, 120], [nth(x, 2) + 26, 170], { role: 'ink', stroke: 3, at: d.t + 1 });
        ['ऊपर', 'नीचे', 'पीछे'].forEach((w, i) => card(d, [nth(x, i), 198], 70, 30, hi(w), { size: 17, at: d.t + i * 0.5 }));
      },
      ['above', 'under', 'behind'],
    ),
    step(
      'story',
      b('In the story: Mohit पीछे the door, Maria नीचे the bed, Nazia ऊपर in the tree.', 'कहानी में: मोहित दरवाज़े के पीछे, मारिया पलंग के नीचे, नाज़िया पेड़ के ऊपर।'),
      d => {
        [['मोहित', 'पीछे'], ['मारिया', 'नीचे'], ['नाज़िया', 'ऊपर']].forEach(([who, where], i) => {
          const y = 56 + i * 58;
          const start = d.t + i * 0.5;
          card(d, [96, y], 100, 38, hi(who ?? ''), { size: 17, at: start });
          arrow(d, [150, y], [190, y], { role: 'accent', stroke: 2.5, at: start });
          card(d, [236, y], 80, 38, hi(where ?? ''), { size: 17, mark: true, at: start });
        });
      },
      ['behind', 'below', 'above'],
      {
        question: b('Maria was ___ the bed.', 'मारिया पलंग के ___ थी।'),
        options: [hi('नीचे'), hi('ऊपर'), hi('पीछे')],
        answer: 0,
        why: b('She hid under it: नीचे.', 'वह पलंग के नीचे छिपी थी।'),
      },
    ),
  ],
};

const whoCanHide: Lesson = {
  id: 'c2-hindi-ch20-who-can-hide',
  section: 'words',
  title: b('Who can hide behind whom?', 'कौन किसके पीछे छिप सकता है?'),
  steps: [
    step(
      'animals',
      b('Look at six animals: crow, elephant, snake, fox, ant and crane.', 'छह जानवर देखो: कौआ, हाथी, साँप, लोमड़ी, चींटी और सारस।'),
      d => {
        const x = xs(3, 100);
        const draw = [
          (cx: number, gy: number, s: number) => glyph(d, crow, { at: [cx, gy], size: 18, standing: true, start: s }),
          (cx: number, gy: number, s: number) => animal(d, 'elephant', { at: [cx, gy], scale: 1.2, start: s }),
          (cx: number, gy: number, s: number) => glyph(d, snake, { at: [cx, gy - 24], size: 26, start: s }),
          (cx: number, gy: number, s: number) => glyph(d, fox, { at: [cx, gy], size: 22, standing: true, start: s }),
          (cx: number, gy: number, s: number) => animal(d, 'ant', { at: [cx, gy], scale: 0.7, start: s }),
          (cx: number, gy: number, s: number) => glyph(d, sarus, { at: [cx, gy], size: 26, standing: true, start: s }),
        ];
        draw.forEach((f, i) => {
          const cx = nth(x, i % 3);
          const gy = i < 3 ? 86 : 186;
          const start = d.t + i * 0.3;
          f(cx, gy, start);
          lab(d, [cx, gy + 20], hi(nth(ANIMALS, i)), { size: 15, at: start });
        });
      },
      ['elephant', 'snake', 'fox', 'ant'],
    ),
    step(
      'hide',
      b('The tiny ant can hide behind any of them. The big elephant cannot hide behind anyone.', 'छोटी चींटी किसी के भी पीछे छिप सकती है। बड़ा हाथी किसी के पीछे नहीं छिप सकता।'),
      d => {
        glyph(d, fox, { at: [90, G], size: 30, standing: true });
        animal(d, 'ant', { at: [96, G], scale: 0.6, dash: true });
        tick(d, [90, 100], 14);
        glyph(d, crow, { at: [230, G], size: 22, standing: true });
        animal(d, 'elephant', { at: [230, G], scale: 2.4, dash: true, role: 'grid' });
        cross(d, [230, 56], 14);
        ground(d);
      },
      ['small', 'big', 'ant', 'elephant'],
      {
        question: b('Who cannot hide behind any of these animals?', 'इनमें से कौन किसी के पीछे नहीं छिप सकता?'),
        options: [hi('हाथी'), hi('चींटी'), hi('कौआ')],
        answer: 0,
        why: b('The elephant is the biggest, so it always shows.', 'हाथी सबसे बड़ा है, वह दिख ही जाता है।'),
      },
    ),
  ],
};

const chain: Lesson = {
  id: 'c2-hindi-ch20-word-chain',
  section: 'game',
  title: b('A word chain (अंत्याक्षरी)', 'शब्द अंत्याक्षरी'),
  steps: [
    step(
      'rule',
      b('A word chain: the next word begins with the last letter. खेल ends in ल, so लड्डू comes next.', 'अगला शब्द पिछले शब्द के आखिरी अक्षर से शुरू होता है। खेल के बाद लड्डू।'),
      d => {
        const [w1, w2] = [CHAINS[0][0], CHAINS[0][1]];
        blocks(d, [90, 90], w1, { mark: [akshars(w1).length - 1] });
        d.after(0.5);
        arrow(d, [140, 90], [180, 90], { role: 'accent', stroke: 3 });
        blocks(d, [240, 90], w2, { mark: [0] });
        d.after(0.4);
        card(d, [160, 170], 120, 44, `${lastLetter(w1)} = ${firstOf(w2)}`, { size: 24, mark: true });
      },
      ['word', 'chain', 'letter', 'first'],
    ),
    step(
      'chain',
      b(`Follow the chain: ${CHAINS[0].join(' → ')}.`, `शब्दों की कड़ी देखो: ${CHAINS[0].join(' → ')}।`),
      d => {
        const words = CHAINS[0];
        const x = xs(words.length, 76);
        words.forEach((w, i) => {
          const start = d.t + i * 0.5;
          card(d, [nth(x, i), 100], 66, 40, hi(w), { size: 17, at: start });
          lab(d, [nth(x, i), 146], firstOf(w), { size: 18, role: 'accent', at: start });
          if (i > 0) arrow(d, [nth(x, i) - 42, 100], [nth(x, i) - 34, 100], { role: 'accent', stroke: 2.5, at: start });
        });
      },
      ['chain', 'word'],
      {
        question: b('Which word can come after पानी?', 'पानी के बाद कौन-सा शब्द आएगा?'),
        options: [hi('नमक'), hi('घर'), hi('कमल')],
        answer: 0,
        why: b('पानी ends in न; नमक begins with न.', 'पानी का आखिरी अक्षर न है; नमक न से शुरू होता है।'),
      },
    ),
  ],
};

export const CHAPTER_20: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 20,
  topicId: 'class2.hindi.20',
  title: chapterTitle(2, 'hindi', 20),
  sections: [
    { id: 'story', title: b('Read together: छुपन-छुपाई', 'मिलकर पढ़िए: छुपन-छुपाई'), ref: '20' },
    { id: 'words', title: b('Hide and seek words', 'छुपन-छुपाई के शब्द'), ref: '20' },
    { id: 'game', title: b('Word game', 'शब्दों का खेल'), ref: '20' },
  ],
  lessons: [count, room, courtyard, dhappa, placeWords, whoCanHide, chain],
};
