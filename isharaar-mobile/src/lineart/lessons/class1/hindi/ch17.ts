/**
 * Picture lessons for Class 1 Hindi, chapter 17: The Wind (हवा). Book: Sarangi, ahsr117.pdf.
 * The poem by Shivcharan Saroha (its meaning in our own words: the wind blows every way, teases मुन्नी, climbs a
 * tree and boasts it cannot be caught; मुन्नी laughs and says she will catch it in a balloon), the two words for
 * balloon, where things are around मुन्नी (our own scene) and the maze where the horse walks only on ओ (our own
 * grid). The poem's sound word for the wind is shown as moving lines, never as a sound task.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch17-`. Test: __tests__/lineart/class1/hindi/chapter17.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, gust } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { arrow, b, blocks, bubble, card, hi, lab, labelAbove, letterGrid, letterTile, nth } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who the wind teases, and where मुन्नी will keep the wind. */
export const GIRL = 'मुन्नी';
export const CATCH_IN = 'फुग्गा';
/** Two words for a balloon (both on page 95's word list). */
export const BALLOON_WORDS = ['फुग्गा', 'गुब्बारा'] as const;
/** The four ways the wind blows in the poem's first line. */
export const WAYS = ['ऊपर', 'नीचे', 'दाएँ', 'बाएँ'] as const;

/** Our own scene for "around मुन्नी": what is on each side of her. */
export const AROUND = { front: 'पेड़', behind: 'कुत्ता', right: 'फुग्गा', left: 'पतंग' } as const;

/** Our own maze: the horse steps only on ओ, from the top-left cell to the forest on the right. */
export const MAZE = [
  ['ओ', 'औ', 'क', 'ज', 'ट', 'प'],
  ['ओ', 'ओ', 'औ', 'स', 'म', 'ल'],
  ['औ', 'ओ', 'ओ', 'ओ', 'र', 'न'],
  ['छ', 'औ', 'ठ', 'ओ', 'ओ', 'अ'],
  ['ब', 'ग', 'व', 'औ', 'ओ', 'ओ'],
] as const;
/** The horse's path through the maze, cells [column, row]. */
export const PATH: readonly Pt[] = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4], [5, 4]];

const G = 196;
const CELL = 32;
const MAZE_AT: Pt = [40, 34];

/** A labelled person: draws it, then the name above. */
function named(d: Draw, name: string, draw: () => void): void {
  const n = d.items.length;
  draw();
  labelAbove(d, n, hi(name));
}

/** A tree with leaves that blow off to the right. */
function windyTree(d: Draw, at: Pt, size: number, start: number): void {
  thing(d, 'tree', { at, size });
  ([[0.2, -1.6], [0.5, -1.9], [0.1, -2.1]] as Pt[]).forEach(([x, y], i) =>
    thing(d, 'leaf', { at: [at[0] + x * size, at[1] + y * size], size: 6, start, move: { at: start + i * 0.2, dur: 1.4, translate: [60, 10] } }),
  );
}

const blows: Lesson = {
  id: 'c1-hindi-ch17-blows',
  section: 'poem',
  title: b('Poem: the wind blows', 'कविता: हवा चली'),
  steps: [
    step(
      'ways',
      b(`A poem: the wind blows up, down, right and left (${WAYS.join(', ')}). It rushes: साँय-साँय!`, `कविता: हवा ${WAYS.join(', ')} हर तरफ़ चली। तेज़ हवा साँय-साँय चली।`),
      d => {
        glyph(d, gust, { at: [160, 112], size: 34 });
        const c: Pt = [160, 112];
        ([[0, -1, 'ऊपर'], [0, 1, 'नीचे'], [1, 0, 'दाएँ'], [-1, 0, 'बाएँ']] as const).forEach(([dx, dy, w], i) => {
          const at = 0.6 + i * 0.5;
          arrow(d, [c[0] + dx * 46, c[1] + dy * 46], [c[0] + dx * 82, c[1] + dy * 72], { role: 'accent', stroke: 3, at });
          lab(d, [c[0] + dx * 120, c[1] + dy * 96 + (dy === 0 ? 6 : dy < 0 ? 4 : 10)], hi(w), { size: 18, at });
        });
      },
      ['wind', 'left', 'right'],
      {
        question: b('Which way does the wind blow in the poem?', 'कविता में हवा किस तरफ़ चली?'),
        options: [b('Every way', 'हर तरफ़'), b('Only up', 'बस ऊपर'), b('It does not blow', 'हवा नहीं चली')],
        answer: 0,
        why: b('Up, down, right and left: every way.', 'ऊपर-नीचे, दाएँ-बाएँ: हर तरफ़।'),
      },
    ),
    step(
      'tease',
      b(`The wind teases ${GIRL}: it blows her hair. Then it climbs up a tree.`, `हवा ने ${GIRL} को छेड़ा, उसके बाल उड़ा दिए। फिर हवा पेड़ पर चढ़ गई।`),
      d => {
        named(d, GIRL, () => front(d, { at: [86, G], pose: 'stand', look: 'girl', height: 100 }));
        glyph(d, gust, { at: [40, 80], size: 18 });
        d.after(0.6);
        windyTree(d, [236, G], 40, d.t);
        glyph(d, gust, { at: [196, 64], size: 16, start: d.t + 0.4 });
        ground(d);
      },
      ['wind', 'tree'],
      {
        question: b('Whom does the wind tease?', 'हवा ने किसे छेड़ा?'),
        options: [hi(GIRL), b('A horse', 'घोड़े को'), b('A bird', 'चिड़िया को')],
        answer: 0,
        why: b(`The wind teases ${GIRL}.`, `हवा ने ${GIRL} को छेड़ा।`),
      },
    ),
  ],
};

const catchIt: Lesson = {
  id: 'c1-hindi-ch17-catch',
  section: 'poem',
  title: b('Poem: catch the wind', 'कविता: हवा को पकड़ो'),
  steps: [
    step(
      'boast',
      b('From the tree, the wind boasts: “You cannot catch me! I will fly far away.”', 'पेड़ से हवा बोली: “तुम मुझे पकड़ नहीं पाओगी! मैं दूर उड़ जाऊँगी।”'),
      d => {
        windyTree(d, [230, G], 44, 0.2);
        d.after(0.4);
        bubble(d, [132, 60], 170, 34, b('You can’t catch me!', 'पकड़ नहीं पाओगी!'), [196, 96]);
        front(d, { at: [80, G], pose: 'armsUp', look: 'girl', height: 90 });
        ground(d);
      },
      ['wind', 'tree'],
    ),
    step(
      'balloon',
      b(`${GIRL} laughs: “Stop now, queen wind! I will catch you and fill you in a balloon (${CATCH_IN}).”`, `${GIRL} हँस पड़ी: “हवा रानी, अब रुक जाओ! मैं तुम्हें पकड़कर फुग्गे में भर लूँगी।”`),
      d => {
        person(d, { at: [96, G], pose: 'hold', look: 'girl', height: 100 });
        d.after(0.4);
        glyph(d, balloon, { at: [150, 112], size: 34, move: { at: d.t, dur: 1.2, translate: [0, -10] } });
        glyph(d, gust, { at: [230, 100], size: 22, start: d.t + 0.4 });
        arrow(d, [214, 130], [180, 120], { role: 'accent', stroke: 2.5, at: d.t + 0.8 });
        lab(d, [150, 196 + 24], hi(CATCH_IN), { size: 18, role: 'primary', at: d.t + 1 });
        ground(d);
      },
      ['balloon', 'girl'],
      {
        question: b(`Where will ${GIRL} keep the wind?`, `${GIRL} हवा को कहाँ ले जाएगी?`),
        options: [b('In a balloon', 'फुग्गे में'), b('In a box', 'डिब्बे में'), b('In a bag', 'थैले में')],
        answer: 0,
        why: b('A balloon holds air inside it.', 'फुग्गे के अंदर हवा भरी रहती है।'),
      },
    ),
  ],
};

const balloonWords: Lesson = {
  id: 'c1-hindi-ch17-balloon-words',
  section: 'words',
  title: b('Two words for a balloon', 'फुग्गा और गुब्बारा'),
  steps: [
    step(
      'same',
      b(`${BALLOON_WORDS[0]} and ${BALLOON_WORDS[1]} mean the same thing: a balloon.`, `${BALLOON_WORDS[0]} और ${BALLOON_WORDS[1]} का एक ही मतलब है।`),
      d => {
        glyph(d, balloon, { at: [160, 80], size: 40 });
        card(d, [90, 176], 100, 40, hi(BALLOON_WORDS[0]), { size: 22, at: 0.6 });
        lab(d, [160, 182], '=', { size: 26, role: 'accent', at: 0.9 });
        card(d, [230, 176], 100, 40, hi(BALLOON_WORDS[1]), { size: 22, at: 1.2 });
      },
      ['balloon'],
      {
        question: b(`Which word means the same as ${BALLOON_WORDS[0]}?`, `${BALLOON_WORDS[0]} का मतलब किस शब्द जैसा है?`),
        options: [hi(BALLOON_WORDS[1]), hi('पतंग'), hi('हवा')],
        answer: 0,
        why: b('Both mean a balloon.', 'दोनों का मतलब है गुब्बारा।'),
      },
    ),
    step(
      'double',
      b(`Look: फुग्गा has ग्ग, गुब्बारा has ब्ब, and ${GIRL} has न्न: one letter joined to the same letter.`, `देखो: फुग्गा में ग्ग, गुब्बारा में ब्ब और ${GIRL} में न्न है: एक ही अक्षर दो बार जुड़ा है।`),
      d => {
        blocks(d, [160, 50], 'फुग्गा', { w: 54, h: 42, size: 24, mark: [1] });
        blocks(d, [160, 116], 'गुब्बारा', { w: 54, h: 42, size: 24, mark: [1], at: 0.6 });
        blocks(d, [160, 182], GIRL, { w: 54, h: 42, size: 24, mark: [1], at: 1.2 });
      },
      ['word'],
    ),
  ],
};

const around: Lesson = {
  id: 'c1-hindi-ch17-around',
  section: 'where',
  title: b(`Around ${GIRL}`, `${GIRL} के आस-पास`),
  steps: [
    step(
      'front-back',
      b(`${GIRL} walks to the right. In front of her is a tree (${AROUND.front}). Behind her is a dog (${AROUND.behind}).`, `${GIRL} दाईं ओर चल रही है। उसके आगे ${AROUND.front} है। उसके पीछे ${AROUND.behind} है।`),
      d => {
        named(d, GIRL, () => person(d, { at: [160, G], pose: 'walk', look: 'girl', height: 96 }));
        d.after(0.4);
        thing(d, 'tree', { at: [262, G], size: 34 });
        lab(d, [262, 222], b('in front', 'आगे'), { size: 16, role: 'primary' });
        d.after(0.4);
        animal(d, 'dog', { at: [58, G], scale: 0.7 });
        lab(d, [58, 222], b('behind', 'पीछे'), { size: 16, role: 'primary' });
        ground(d);
      },
      ['tree', 'behind'],
      {
        question: b(`What is in front of ${GIRL}?`, `${GIRL} के आगे क्या है?`),
        options: [hi(AROUND.front), hi(AROUND.behind), hi(AROUND.right)],
        answer: 0,
        why: b('She walks towards the tree: it is in front.', 'वह पेड़ की ओर जा रही है, पेड़ आगे है।'),
      },
    ),
    step(
      'left-right',
      b(`We see ${GIRL} from behind, so her right is on our right: a balloon. On her left: a kite (${AROUND.left}).`, `हम ${GIRL} को पीछे से देख रहे हैं। उसके दाईं ओर फुग्गा है, बाईं ओर ${AROUND.left} है।`),
      d => {
        front(d, { at: [160, G], pose: 'armsOut', look: 'girl', height: 96 });
        lab(d, [160, 52], b(`${GIRL} (from behind)`, `${GIRL} (पीछे से)`), { size: 16 });
        d.after(0.4);
        glyph(d, balloon, { at: [270, 120], size: 30 });
        lab(d, [270, 222], b('right', 'दाईं ओर'), { size: 16, role: 'primary' });
        d.after(0.4);
        thing(d, 'kite', { at: [50, 110], size: 26 });
        lab(d, [50, 222], b('left', 'बाईं ओर'), { size: 16, role: 'primary' });
        ground(d);
      },
      ['left', 'right', 'balloon'],
      {
        question: b(`What is on ${GIRL}’s right?`, `${GIRL} के दाईं ओर क्या है?`),
        options: [hi(AROUND.right), hi(AROUND.left), hi(AROUND.front)],
        answer: 0,
        why: b('From behind, her right is our right: the balloon.', 'पीछे से देखने पर उसका दायाँ हमारा दायाँ है: फुग्गा।'),
      },
    ),
  ],
};

const maze: Lesson = {
  id: 'c1-hindi-ch17-maze',
  section: 'maze',
  title: b('Maze: walk on ओ', 'भूल-भुलैया: ओ पर चलो'),
  steps: [
    step(
      'rule',
      b('The horse walks only on ओ and stops at any other letter. ओ has one stroke on top, औ has two.', 'घोड़ा केवल ओ पर चलता है, बाकी अक्षरों पर रुकता है। ओ के ऊपर एक रेखा है, औ के ऊपर दो।'),
      d => {
        letterTile(d, [90, 90], 'ओ', { side: 80 });
        letterTile(d, [230, 90], 'औ', { side: 80, role: 'grid' });
        d.after(0.6);
        animal(d, 'horse', { at: [160, G], scale: 0.5 });
        ground(d);
      },
      ['horse', 'letter'],
      {
        question: b('Which letter does the horse walk on?', 'घोड़ा किस अक्षर पर चलता है?'),
        options: [hi('ओ'), hi('औ')],
        answer: 0,
        why: b('Only on ओ, with one stroke on top.', 'केवल ओ पर, जिसके ऊपर एक रेखा है।'),
      },
    ),
    step(
      'path',
      b('Follow the ओ cells, one by one, and the horse reaches the forest (जंगल)!', 'ओ वाले खानों पर एक-एक करके चलो, घोड़ा जंगल पहुँच जाएगा!'),
      d => {
        const centre = letterGrid(d, MAZE_AT, CELL, MAZE, { size: 18 });
        PATH.forEach(([c, r], i) => {
          const [x, y] = centre(c, r);
          d.circle([x, y], CELL / 2 - 2, { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.3 });
        });
        const end = centre(nth(PATH, -1)[0], nth(PATH, -1)[1]);
        thing(d, 'tree', { at: [end[0] + 44, end[1] + 16], size: 14 });
        thing(d, 'tree', { at: [end[0] + 64, end[1] + 16], size: 18 });
        lab(d, [end[0] + 56, end[1] - 34], hi('जंगल'), { size: 16, role: 'primary' });
        animal(d, 'horse', { at: [20, MAZE_AT[1] + CELL - 4], scale: 0.2 });
      },
      ['horse', 'forest'],
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 17,
  topicId: 'class1.hindi.17',
  title: chapterTitle(1, 'hindi', 17),
  sections: [
    { id: 'poem', title: b('Poem: the wind', 'कविता: हवा'), ref: '17' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '17' },
    { id: 'where', title: b('Where is it?', 'कहाँ है?'), ref: '17' },
    { id: 'maze', title: b('Maze', 'भूल-भुलैया'), ref: '17' },
  ],
  lessons: [blows, catchIt, balloonWords, around, maze],
};
