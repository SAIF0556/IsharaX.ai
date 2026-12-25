/**
 * Picture lessons for Class 2 Hindi, chapter 11: Purple Jojo (बैंगनी जोजो). Book: Sarangi, bhsr111.pdf.
 * The story by समीरा ज़ीया कुरेशी, retold in our own words: Jojo, a white dog, wakes up under a tree with purple
 * spots. He asks the cloud, the sun, the crow, the balloon and the grass; each says "not me" and names its own
 * colour. Poor Jojo cries, then jamun fruits drop on him: it was the jamun tree. Then the book's tasks: whom he asked
 * in order, the story's picture words (भौं भौं, ऊँ ऊँ, टप टप) and the colour-word puzzle. Hindi words being taught
 * stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch11-`.
 * Test: __tests__/lineart/class2/hindi/chapter11.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { balloon, crow, dogLying, grass, jamunFruit, spot } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, b, bubble, burst, card, hi, lab, nth, sleepZ, tears, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Jojo's own colour and the colour of his spots. */
export const JOJO = { colour: 'सफ़ेद', spots: 'बैंगनी' } as const;
/** Whom Jojo asked, in the story's order, and the colour each one says it is (page 40-42). */
export const ASKED = [
  { who: 'बादल', colour: 'सफ़ेद' },
  { who: 'सूरज', colour: 'पीला' },
  { who: 'कौआ', colour: 'काला' },
  { who: 'गुब्बारा', colour: 'लाल' },
  { who: 'घास', colour: 'हरी' },
] as const;
export type Asked = (typeof ASKED)[number]['who'];
export const colourOf = (who: Asked): string => ASKED.find(a => a.who === who)?.colour ?? '';
/** Who really gave the spots. */
export const CULPRIT = 'जामुन का पेड़';

/** Our own colour-word puzzle: four rows of akshar; each row hides one colour word starting at `from`. */
export const PUZZLE = [
  { row: ['ह', 'रा', 'प', 'त'], from: 0, word: 'हरा' },
  { row: ['क', 'नी', 'ला', 'म'], from: 1, word: 'नीला' },
  { row: ['गु', 'ला', 'बी', 'स'], from: 0, word: 'गुलाबी' },
  { row: ['द', 'का', 'ला', 'न'], from: 1, word: 'काला' },
] as const;

const G = 196;

/** Where the kit dog's head is, for a dog standing at `at` (measured on the kit drawing). */
export function headOf(at: Pt, scale: number, facing: 'left' | 'right' = 'right'): Pt {
  return [at[0] + (facing === 'left' ? -41 : 41) * scale, at[1] - 44 * scale];
}

/** Jojo standing, facing `facing`, with purple spots (filled dots) along his back. */
function jojo(d: Draw, at: Pt, o: { scale?: number; facing?: 'left' | 'right'; spots?: boolean; start?: number } = {}) {
  const { scale = 1.4, facing = 'right', spots = true } = o;
  animal(d, 'dog', { at, scale, facing, start: o.start });
  if (spots) {
    const flip = facing === 'left' ? -1 : 1;
    ([-20, -9, 2, 13] as const).forEach((dx, i) =>
      glyph(d, spot, { at: [at[0] + dx * flip * scale, at[1] - 27.5 * scale], size: 2.6 * scale, start: (o.start ?? d.t) + 0.5 + i * 0.15 }),
    );
  }
}

/** Jojo on the left asking someone on the right, who answers in a bubble. */
function asks(d: Draw, who: Asked, pic: (d: Draw) => void) {
  jojo(d, [70, G], { scale: 1.3 });
  bubble(d, [80, 70], 60, 34, '?', [80, 110], { size: 22 });
  d.after(0.5);
  pic(d);
  d.after(0.5);
  bubble(d, [238, 40], 132, 34, hi(`मैं ${colourOf(who)} हूँ`), [230, 64], { size: 18 });
  lab(d, [238, 222], hi(who), { size: 16 });
  ground(d);
}

const sleeps: Lesson = {
  id: 'c2-hindi-ch11-jojo-sleeps',
  section: 'story',
  title: b('जोजो wakes up', 'जोजो जाग गया'),
  steps: [
    step(
      'sleep',
      b(`जोजो is a ${JOJO.colour} (white) dog. He is fast asleep under a tree.`, `जोजो ${JOJO.colour} रंग का कुत्ता है। पेड़ के नीचे वह गहरी नींद में है।`),
      d => {
        thing(d, 'tree', { at: [100, G], size: 60 });
        glyph(d, dogLying, { at: [190, G], size: 44, standing: true });
        d.after(0.5);
        sleepZ(d, [222, 130]);
        ground(d);
      },
      ['dog', 'white', 'sleep', 'tree'],
    ),
    step(
      'spots',
      b(`He wakes up. There are ${JOJO.spots} spots (धब्बे) all over him! Who did it?`, `जागकर वह देखता है: उस पर ${JOJO.spots} धब्बे हैं! किसने लगाए?`),
      d => {
        jojo(d, [160, G], { scale: 2 });
        d.after(0.8);
        bubble(d, [200, 60], 60, 36, '?', [184, 100], { size: 24 });
        ground(d);
      },
      ['wake', 'purple', 'spot'],
      {
        question: b('What colour is जोजो himself?', 'जोजो खुद किस रंग का है?'),
        options: [hi(JOJO.colour), hi('काला'), hi('पीला')],
        answer: 0,
        why: b(`जोजो is a ${JOJO.colour} dog; only the spots are ${JOJO.spots}.`, `जोजो ${JOJO.colour} है; सिर्फ़ धब्बे ${JOJO.spots} हैं।`),
      },
    ),
  ],
};

const cloudSun: Lesson = {
  id: 'c2-hindi-ch11-cloud-sun',
  section: 'story',
  title: b('The cloud and the sun', 'बादल और सूरज'),
  steps: [
    step(
      'cloud',
      b(`जोजो asks the बादल (cloud). “Not me,” it says. “I am ${colourOf('बादल')}.”`, `जोजो बादल से पूछता है। बादल बोला: मैं तो ${colourOf('बादल')} हूँ, मैंने नहीं लगाए।`),
      d => asks(d, 'बादल', dd => thing(dd, 'cloud', { at: [240, 120], size: 46 })),
      ['cloud', 'white'],
    ),
    step(
      'sun',
      b(`Then he asks the सूरज (sun). “Not me. I am ${colourOf('सूरज')}.”`, `फिर वह सूरज से पूछता है। सूरज बोला: मैं तो ${colourOf('सूरज')} हूँ।`),
      d => asks(d, 'सूरज', dd => thing(dd, 'sun', { at: [240, 120], size: 40 })),
      ['sun', 'yellow'],
      {
        question: b('The cloud says it is which colour?', 'बादल अपना कौन-सा रंग बताता है?'),
        options: [hi(colourOf('बादल')), hi(JOJO.spots), hi(colourOf('कौआ'))],
        answer: 0,
        why: b(`The cloud is ${colourOf('बादल')}, so it did not make purple spots.`, `बादल ${colourOf('बादल')} है, इसलिए धब्बे उसने नहीं लगाए।`),
      },
    ),
  ],
};

const crowBalloonGrass: Lesson = {
  id: 'c2-hindi-ch11-crow-balloon-grass',
  section: 'story',
  title: b('The crow, the balloon, the grass', 'कौआ, गुब्बारा और घास'),
  steps: [
    step(
      'crow',
      b(`He asks the कौआ (crow). “No! I am ${colourOf('कौआ')}.”`, `वह कौए से पूछता है। कौआ बोला: नहीं, मैं तो ${colourOf('कौआ')} हूँ।`),
      d => asks(d, 'कौआ', dd => glyph(dd, crow, { at: [240, 150], size: 40, facing: 'left' })),
      ['black'],
    ),
    step(
      'balloon',
      b(`He asks the गुब्बारा (balloon). “No! I am ${colourOf('गुब्बारा')}.”`, `फिर गुब्बारे से पूछता है। गुब्बारा बोला: मैं तो ${colourOf('गुब्बारा')} हूँ।`),
      d => asks(d, 'गुब्बारा', dd => glyph(dd, balloon, { at: [240, 130], size: 54 })),
      ['balloon', 'red'],
    ),
    step(
      'grass',
      b(`He asks the घास (grass). “No! I am ${colourOf('घास')}.”`, `अब घास से पूछता है। घास बोली: मैं तो ${colourOf('घास')} हूँ।`),
      d => asks(d, 'घास', dd => glyph(dd, grass, { at: [240, G], size: 40, standing: true })),
      ['grass', 'green'],
      {
        question: b('Who says, “I am काला”?', '“मैं काला हूँ” कौन कहता है?'),
        options: [hi('कौआ'), hi('घास'), hi('गुब्बारा')],
        answer: 0,
        why: b(`The crow is ${colourOf('कौआ')}.`, `कौआ ${colourOf('कौआ')} होता है।`),
      },
    ),
  ],
};

/** The jamun tree: a kit tree with dark fruits hanging in its crown. */
function jamunTree(d: Draw, x: number, size = 60) {
  thing(d, 'tree', { at: [x, G], size });
  ([[-0.37, -1.6], [0.1, -1.73], [0.4, -1.4], [-0.07, -1.2]] as const).forEach(([fx, fy]) =>
    glyph(d, jamunFruit, { at: [x + fx * size, G + fy * size], size: 6 }),
  );
}

const jamun: Lesson = {
  id: 'c2-hindi-ch11-jamun',
  section: 'story',
  title: b('It was the jamun tree!', 'वह तो जामुन का पेड़ था!'),
  steps: [
    step(
      'cry',
      b('Nobody gave the spots. Poor जोजो is sad and starts to cry: ऊँ, ऊँ!', 'किसी ने धब्बे नहीं लगाए। बेचारा जोजो उदास होकर रोने लगा: ऊँ, ऊँ!'),
      d => {
        jojo(d, [140, G], { scale: 2 });
        d.after(0.6);
        const [hx, hy] = headOf([140, G], 2);
        tears(d, [hx + 4, hy + 22]);
        ground(d);
      },
      ['sad'],
    ),
    step(
      'drop',
      b('टप, टप, टप! Jamun fruits drop from the tree onto him.', 'टप, टप, टप! पेड़ से जामुन उस पर गिरने लगे।'),
      d => {
        jamunTree(d, 100, 80);
        jojo(d, [150, G], { scale: 1.1 });
        d.after(0.4);
        [0, 1, 2].forEach(i =>
          glyph(d, jamunFruit, { at: [125 + i * 13, 128], size: 6, start: d.t + i * 0.5, move: { at: d.t + i * 0.5 + 0.2, dur: 0.8, translate: [0, 32] } }),
        );
        ground(d);
      },
      ['jamun', 'drop'],
    ),
    step(
      'aha',
      b(`Aha! It was the ${CULPRIT}. Jamun juice is ${JOJO.spots}.`, `अहा! धब्बे ${CULPRIT} ने लगाए थे। जामुन का रस ${JOJO.spots} होता है।`),
      d => {
        jamunTree(d, 110);
        jojo(d, [230, G], { scale: 1.5, facing: 'left' });
        d.after(0.6);
        card(d, [110, 222], 140, 30, hi(CULPRIT), { size: 16, mark: true });
        ground(d);
      },
      ['jamun', 'tree', 'purple'],
      {
        question: b('Who gave जोजो the purple spots?', 'जोजो को बैंगनी धब्बे किसने दिए?'),
        options: [hi(CULPRIT), hi('कौआ'), hi('बादल')],
        answer: 0,
        why: b('Jamun fruits fell on him and left purple marks.', 'जामुन उस पर गिरे और बैंगनी निशान छोड़ गए।'),
      },
    ),
  ],
};

/** The small picture of each one Jojo asked, centred on `at`. */
function askedPic(d: Draw, who: Asked, at: Pt, start: number) {
  const [x, y] = at;
  if (who === 'बादल') thing(d, 'cloud', { at, size: 22, start });
  else if (who === 'सूरज') thing(d, 'sun', { at, size: 20, start });
  else if (who === 'कौआ') glyph(d, crow, { at, size: 22, start });
  else if (who === 'गुब्बारा') glyph(d, balloon, { at: [x, y - 4], size: 26, start });
  else glyph(d, grass, { at: [x, y + 20], size: 22, standing: true, start });
}

const whoFirst: Lesson = {
  id: 'c2-hindi-ch11-who-first',
  section: 'story',
  title: b('Whom did जोजो ask?', 'जोजो किस-किस के पास गया?'),
  steps: [
    step(
      'row',
      b(`जोजो asked ${ASKED.length}, one after another. Read them in order.`, `जोजो ${ASKED.length} के पास गया, एक के बाद एक। क्रम से पढ़ो।`),
      d => {
        xs(ASKED.length, 60).forEach((x, i) => {
          const a = nth(ASKED, i);
          lab(d, [x, 40], String(i + 1), { size: 16, at: d.t + i * 0.5 });
          askedPic(d, a.who, [x, 100], d.t + i * 0.5);
          card(d, [x, 160], 56, 30, a.who, { size: 14, at: d.t + i * 0.5 });
        });
      },
      ['order'],
    ),
    step(
      'first-last',
      b(`First the ${nth(ASKED, 0).who}. Last the ${nth(ASKED, -1).who}.`, `सबसे पहले ${nth(ASKED, 0).who}। सबसे आखिर में ${nth(ASKED, -1).who}।`),
      d => {
        xs(ASKED.length, 60).forEach((x, i) => {
          const a = nth(ASKED, i);
          lab(d, [x, 40], String(i + 1), { size: 16 });
          askedPic(d, a.who, [x, 100], d.t);
          card(d, [x, 160], 56, 30, a.who, { size: 14, mark: i === 0 || i === ASKED.length - 1, at: d.t + (i === 0 || i === ASKED.length - 1 ? 0.6 : 0) });
        });
      },
      ['first', 'order'],
      {
        question: b('Whom did जोजो ask first?', 'जोजो सबसे पहले किसके पास गया?'),
        options: [hi(nth(ASKED, 0).who), hi(nth(ASKED, -1).who), hi(nth(ASKED, 2).who)],
        answer: 0,
        why: b(`He saw the ${nth(ASKED, 0).who} first, moving in the sky.`, `उसने सबसे पहले आकाश में चलता ${nth(ASKED, 0).who} देखा।`),
      },
    ),
  ],
};

/** The story's picture words and what each one shows. */
export const STORY_WORDS = [
  { word: 'भौं भौं', shows: b('a dog barking', 'कुत्ते का भौंकना') },
  { word: 'ऊँ, ऊँ', shows: b('someone crying', 'किसी का रोना') },
  { word: 'टप, टप', shows: b('drops falling', 'बूँदों का गिरना') },
] as const;

const storyWords: Lesson = {
  id: 'c2-hindi-ch11-story-words',
  section: 'words',
  title: b('Words that show what happens', 'भौं भौं, ऊँ ऊँ, टप टप'),
  steps: [
    step(
      'bark',
      b('भौं भौं shows a dog barking. Look at the lines near जोजो’s mouth.', 'भौं भौं से पता चलता है कि कुत्ता भौंक रहा है। मुँह के पास की लकीरें देखो।'),
      d => {
        jojo(d, [100, G], { scale: 2, spots: false });
        d.after(0.5);
        burst(d, headOf([100, G], 2), { r: 24 });
        card(d, [250, 50], 100, 40, hi(nth(STORY_WORDS, 0).word), { size: 20, mark: true });
        ground(d);
      },
      ['dog'],
    ),
    step(
      'cry-drop',
      b('ऊँ, ऊँ shows crying. टप, टप shows drops falling one by one.', 'ऊँ, ऊँ से रोना पता चलता है। टप, टप से एक-एक कर गिरना।'),
      d => {
        jojo(d, [70, G], { scale: 1.3 });
        const [hx, hy] = headOf([70, G], 1.3);
        tears(d, [hx + 3, hy + 15]);
        card(d, [80, 60], 90, 36, hi(nth(STORY_WORDS, 1).word), { size: 18, mark: true });
        d.after(0.8);
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [230, 100 + i * 30], size: 9, start: d.t + i * 0.3 }));
        card(d, [240, 60], 90, 36, hi(nth(STORY_WORDS, 2).word), { size: 18, mark: true });
        ground(d);
      },
      ['drop', 'sad'],
      {
        question: b('Which word goes with fruit falling down?', 'फल गिरने के साथ कौन-सा शब्द आता है?'),
        options: STORY_WORDS.map(s => hi(s.word)),
        answer: 2,
        why: b('टप, टप shows things dropping one by one.', 'टप, टप से चीज़ें एक-एक कर गिरती दिखती हैं।'),
      },
    ),
  ],
};

/** The puzzle grid: one row per colour word, the word's akshar marked. */
function puzzle(d: Draw, reveal: boolean) {
  const size = 44;
  PUZZLE.forEach((p, r) => {
    p.row.forEach((ak, c) => {
      const inWord = reveal && c >= p.from && c < p.from + akshars(p.word).length;
      card(d, [94 + c * size, 40 + r * size], size - 4, size - 4, ak, { size: 20, mark: inWord, at: reveal ? d.t + r * 0.6 : d.t });
    });
    if (reveal) {
      lab(d, [272, 47 + r * size], hi(p.word), { size: 16, at: d.t + r * 0.6 + 0.3 });
    }
  });
}

const colourWords: Lesson = {
  id: 'c2-hindi-ch11-colour-words',
  section: 'words',
  title: b('Find the colour words', 'रंगों के नाम खोजो'),
  steps: [
    step(
      'grid',
      b('Each row hides one colour word. Can you find it?', 'हर पंक्ति में एक रंग का नाम छिपा है। खोज पाओगे?'),
      d => puzzle(d, false),
      ['colour'],
    ),
    step(
      'found',
      b(`Here they are: ${PUZZLE.map(p => p.word).join(', ')}.`, `ये रहे: ${PUZZLE.map(p => p.word).join(', ')}।`),
      d => puzzle(d, true),
      ['green', 'pink', 'black'],
      {
        question: b('Which word names a colour?', 'कौन-सा शब्द रंग का नाम है?'),
        options: [hi('नीला'), hi('नदी'), hi('नमक')],
        answer: 0,
        why: b('नीला is a colour, like the sky.', 'नीला एक रंग है, आसमान जैसा।'),
      },
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 11,
  topicId: 'class2.hindi.11',
  title: chapterTitle(2, 'hindi', 11),
  sections: [
    { id: 'story', title: b('Story: बैंगनी जोजो', 'कहानी: बैंगनी जोजो'), ref: '11' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '11' },
  ],
  lessons: [sleeps, cloudSun, crowBalloonGrass, jamun, whoFirst, storyWords, colourWords],
};
