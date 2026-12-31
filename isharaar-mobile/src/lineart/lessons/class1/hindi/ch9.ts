/**
 * Picture lessons for Class 1 Hindi, chapter 9: The Potato Road (आलू की सड़क). Book: Sarangi, ahsr109.pdf.
 * The story by चंदन यादव, retold: a bear sets off for Nani’s house with a sack of potatoes that has a hole, and a
 * monkey finds the way by the potato trail. Then pictures and sentences, the letter ब, उ and ऊ with their signs
 * ु and ू, the लू word family (भालू, कालू, बालू…), naming pictures and the biggest leaf. Sound games of the chapter
 * are left out (see the notes). Hindi letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c1-hindi-ch9-`. Test: __tests__/lineart/class1/hindi/chapter9.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { bear, damru, jalebi, kurta, owl, road, sack, schoolBag, surahi, tomato, woolBall } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, bubble, card, hi, lab, letterTile, MATRA, nth, tick, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { monkey } from '@/lineart/gen/hindi/ch12-art';
import { potato } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The story’s facts (page 57 asks about them). */
export const STORY = { tree: 'पीपल', goingTo: 'नानी के घर', inSack: 'आलू' } as const;
/** The book’s three sentences to match with pictures, in the story order. */
export const SENTENCES = [
  { en: 'Bear puts a sack on his back', hi: 'भालू ने बोरा पीठ पर रखा' },
  { en: 'A monkey sits on a peepal tree', hi: 'पीपल के पेड़ पर बंदर बैठा था' },
  { en: 'Potatoes lie on the road', hi: 'रास्ते में आलू पड़े थे' },
] as const;
/** The words of the ब game: only one starts with ब. */
export const BA_WORDS = ['जलेबी', 'डमरू', 'तारा', 'बस्ता'] as const;
/** उ and ऊ as letters, and words with their signs ु and ू (the book’s picture names). */
export const U_WORDS = { उ: 'उल्लू', ऊ: 'ऊन' } as const;
export const SIGN_WORDS = { उ: ['कुरता', 'सुराही'], ऊ: ['फूल', 'सूरज'] } as const;
/** The लू family: भा + लू = भालू, and the book’s other first parts. */
export const LU = 'लू';
export const LU_STARTS = ['का', 'ला', 'ता', 'बा', 'शा'] as const;
/** The picture names to read, and the leaf sizes of the biggest-leaf game. */
export const NAMES = ['भालू', 'सड़क', 'टमाटर', 'सूरज'] as const;
export const LEAF_SIZES = [12, 30, 18, 24] as const;
export const BIGGEST_LEAF = LEAF_SIZES.indexOf(Math.max(...LEAF_SIZES) as never);
/** The index of each part of a word that has this letter or sign. */
export const partsWith = (word: string, mark: string): number[] => akshars(word).flatMap((p, i) => (p.includes(mark) ? [i] : []));

const G = 196;
type Move = NonNullable<Parameters<typeof glyph>[2]['move']>;

/** The bear walking with the sack on his back. */
function bearWithSack(d: Draw, at: Pt, o: { move?: Move; size?: number; dur?: number } = {}) {
  const s = o.size ?? 26;
  glyph(d, bear, { at, size: s, standing: true, move: o.move, dur: o.dur });
  glyph(d, sack, { at: [at[0] - s * 0.35, at[1] - s * 1.55], size: s * 0.55, rotate: -15, move: o.move, dur: o.dur });
}
const spud = (d: Draw, at: Pt, o: { at?: number; size?: number; dur?: number } = {}) => glyph(d, potato, { at, size: o.size ?? 7, start: o.at, dur: o.dur });

const sackLesson: Lesson = {
  id: 'c1-hindi-ch9-sack',
  section: 'story',
  title: b('The sack of potatoes', 'आलू का बोरा'),
  steps: [
    step(
      'nani',
      b('A bear has to go far, to Nani’s house. For the way, he puts a big sack of potatoes on his back.', 'एक भालू को दूर नानी के घर जाना था। रास्ते के लिए उसने बोरा-भर आलू पीठ पर रख लिए।'),
      d => {
        thing(d, 'house', { at: [272, 150], size: 30 });
        lab(d, [272, 222], b('Nani’s house', 'नानी का घर'), { size: 15 });
        d.after(0.4);
        bearWithSack(d, [80, G]);
        d.after(0.4);
        d.path([[120, 190], [180, 186], [236, 182]], { role: 'grid', stroke: 2, dash: true });
        ground(d);
      },
      ['bear', 'grandmother', 'potato'],
    ),
    step(
      'hole',
      b('But the sack has a hole! As the bear walks on, potatoes drop out, one by one.', 'पर बोरे में तो छेद था! भालू आगे बढ़ता जाता और बोरे से आलू गिरते जाते।'),
      d => {
        const t0 = d.t + 0.4;
        bearWithSack(d, [60, G], { move: { at: t0, dur: 3, translate: [180, 0] } });
        [80, 116, 152, 188, 224].forEach((x, i) => spud(d, [x - 24, 190], { at: t0 + 0.3 + i * 0.55 }));
        ground(d);
      },
      ['potato', 'walk'],
      {
        question: b('What was in the sack?', 'बोरे में क्या था?'),
        options: [hi(STORY.inSack), hi('मूली'), hi('आम')],
        answer: 0,
        why: b('A sackful of potatoes (आलू).', 'बोरा-भर आलू।'),
      },
    ),
  ],
};

const monkeyLesson: Lesson = {
  id: 'c1-hindi-ch9-monkey',
  section: 'story',
  title: b('The monkey finds the way', 'बंदर ने पता लगाया'),
  steps: [
    step(
      'asks',
      b('A monkey on a peepal tree asks: where are you going, brother? The bear walks on and does not answer.', 'पीपल के पेड़ पर बैठे बंदर ने पूछा, “कहाँ जा रहे हो, भैया?” भालू ने उत्तर नहीं दिया।'),
      d => {
        thing(d, 'tree', { at: [64, G], size: 48 });
        glyph(d, monkey, { at: [70, 104], size: 16, standing: true });
        d.after(0.4);
        bubble(d, [190, 44], 190, 32, hi('कहाँ जा रहे हो, भैया?'), [90, 80], { size: 15 });
        d.after(0.6);
        bearWithSack(d, [230, G]);
        [150, 180].forEach(x => spud(d, [x, 190]));
        ground(d);
      },
      ['monkey', 'tree', 'bear'],
    ),
    step(
      'trail',
      b('The monkey looks down: potatoes all along the road! Happy, he climbs down. Now he can find the bear.', 'बंदर ने नीचे देखा: रास्ते में आलू पड़े थे! वह खुश होकर नीचे उतरा। अब वह पता लगा सकता है।'),
      d => {
        thing(d, 'tree', { at: [64, G], size: 48, dur: 0.01 });
        [110, 150, 190, 230, 270].forEach((x, i) => spud(d, [x, 190], { at: d.t + i * 0.15 }));
        d.after(0.6);
        glyph(d, monkey, { at: [70, 104], size: 16, standing: true, move: { at: d.t + 0.2, dur: 1, translate: [26, 92] } });
        d.after(1.4);
        arrow(d, [120, 160], [280, 160], { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['monkey', 'follow', 'happy'],
      {
        question: b('How can the monkey find where the bear went?', 'बंदर कैसे पता लगाएगा कि भालू कहाँ गया?'),
        options: [b('Follow the potatoes', 'आलू के पीछे-पीछे चलकर'), b('Ask the tree', 'पेड़ से पूछकर')],
        answer: 0,
        why: b('The potatoes make a trail on the road.', 'रास्ते में गिरे आलू रास्ता बताते हैं।'),
      },
    ),
  ],
};

/** Small pictures for the three sentences, each centred on `at`. */
const MINI: ((d: Draw, at: Pt) => void)[] = [
  (d, [x, y]) => bearWithSack(d, [x, y + 26], { size: 16 }),
  (d, [x, y]) => {
    thing(d, 'tree', { at: [x, y + 28], size: 18 });
    glyph(d, monkey, { at: [x + 4, y - 6], size: 8, standing: true });
  },
  (d, [x, y]) => {
    d.line([x - 34, y + 14], [x + 34, y + 14], { role: 'grid', stroke: 2 });
    [-22, 0, 22].forEach(dx => spud(d, [x + dx, y + 8], { size: 6 }));
  },
];
/** Which sentence card sits in each row (shuffled, so the lines cross). */
const CARD_ORDER = [2, 0, 1] as const;

const picturesLesson: Lesson = {
  id: 'c1-hindi-ch9-pictures',
  section: 'story',
  title: b('Pictures and sentences', 'चित्र और वाक्य'),
  steps: [
    step(
      'match',
      b('Match each picture with its sentence. Follow the lines.', 'हर चित्र को उसके वाक्य से मिलाओ। रेखाएँ देखो।'),
      d => {
        const rowY = (r: number) => 44 + r * 76;
        MINI.forEach((m, r) => m(d, [46, rowY(r)]));
        CARD_ORDER.forEach((s, r) => card(d, [228, rowY(r)], 176, 34, b(nth(SENTENCES, s).en, nth(SENTENCES, s).hi), { size: 12 }));
        d.after(0.6);
        MINI.forEach((_, i) => {
          const r = CARD_ORDER.indexOf(i as never);
          d.line([84, rowY(i)], [138, rowY(r)], { role: 'accent', stroke: 2.5, dash: true });
          d.after(0.5);
        });
      },
      ['bear', 'monkey', 'potato'],
    ),
    step(
      'peepal',
      b('The monkey sat on a peepal tree (पीपल). A peepal leaf is shaped like a heart with a long tip.', 'बंदर पीपल के पेड़ पर बैठा था। पीपल का पत्ता दिल जैसा होता है, आगे लंबी नोक।'),
      d => {
        thing(d, 'tree', { at: [90, G], size: 52 });
        glyph(d, monkey, { at: [96, 100], size: 16, standing: true });
        lab(d, [90, 222], hi(STORY.tree), { size: 18 });
        d.after(0.6);
        const leaf: Pt[] = [[236, 160], [206, 120], [204, 92], [220, 78], [236, 88], [252, 78], [268, 92], [266, 120], [236, 160]];
        d.path(leaf, { role: 'primary', stroke: 3, fill: 'tint' });
        d.line([236, 160], [236, 196], { role: 'primary', stroke: 2.5 });
        d.line([236, 82], [236, 52], { role: 'primary', stroke: 2.5 });
        d.line([236, 150], [236, 92], { role: 'primary', stroke: 1.5 });
      },
      ['monkey', 'tree', 'leaf'],
      {
        question: b('Which tree did the monkey sit on?', 'बंदर कौन-से पेड़ पर बैठा था?'),
        options: [hi(STORY.tree), hi('बेर')],
        answer: 0,
        why: b('A peepal tree.', 'पीपल के पेड़ पर।'),
      },
    ),
  ],
};

const BA_PICS: ((d: Draw, at: Pt) => void)[] = [
  (d, at) => glyph(d, jalebi, { at, size: 22 }),
  (d, at) => glyph(d, damru, { at, size: 22 }),
  (d, at) => thing(d, 'star', { at, size: 22 }),
  (d, at) => glyph(d, schoolBag, { at, size: 22 }),
];

const ba: Lesson = {
  id: 'c1-hindi-ch9-ba',
  section: 'words',
  title: b('Which starts with ब?', 'ब से शुरू होने वाले शब्द'),
  steps: [
    step(
      'find',
      b(`${BA_WORDS.join(', ')}: only बस्ता starts with ब. जलेबी has ब too, but at the end.`, `${BA_WORDS.join(', ')}: केवल बस्ता ब से शुरू होता है। जलेबी में ब अंत में है।`),
      d => {
        const x = xs(4, 76);
        BA_WORDS.forEach((w, i) => {
          nth(BA_PICS, i)(d, [nth(x, i), 80]);
          blocks(d, [nth(x, i), 140], w, { w: 24, h: 30, size: 15, mark: partsWith(w, 'ब'), at: d.t + 0.3 });
          d.after(0.6);
        });
        tick(d, [nth(x, 3), 184], 12);
      },
      ['jalebi', 'drum', 'star', 'school bag'],
      {
        question: b('Which word starts with ब?', 'कौन-सा शब्द ब से शुरू होता है?'),
        options: [hi('बस्ता'), hi('जलेबी'), hi('तारा')],
        answer: 0,
        why: b('बस्ता = ब + स्ता. जलेबी ends with बी.', 'बस्ता = ब + स्ता। जलेबी के अंत में बी है।'),
      },
    ),
    step(
      'more',
      b('बस्ता (school bag) and भालू look alike at the start, but ब and भ are different letters.', 'बस्ता और भालू: ब और भ अलग-अलग अक्षर हैं।'),
      d => {
        letterTile(d, [84, 70], 'ब', { side: 64 });
        letterTile(d, [236, 70], 'भ', { side: 64 });
        d.after(0.4);
        glyph(d, schoolBag, { at: [84, 150], size: 22 });
        glyph(d, bear, { at: [236, 176], size: 22, standing: true });
        blocks(d, [84, 206], 'बस्ता', { w: 34, h: 30, size: 16, mark: [0] });
        blocks(d, [236, 206], 'भालू', { w: 34, h: 30, size: 16, mark: [0] });
      },
      ['school bag', 'bear'],
    ),
  ],
};

const U_PICS: Record<string, (d: Draw, at: Pt) => void> = {
  उल्लू: (d, at) => glyph(d, owl, { at: [at[0], at[1] + 22], size: 22, standing: true }),
  ऊन: (d, at) => glyph(d, woolBall, { at, size: 20 }),
  कुरता: (d, at) => glyph(d, kurta, { at, size: 22 }),
  सुराही: (d, at) => glyph(d, surahi, { at, size: 22 }),
  फूल: (d, at) => thing(d, 'flower', { at, size: 20 }),
  सूरज: (d, at) => thing(d, 'sun', { at, size: 20 }),
};

const uUu: Lesson = {
  id: 'c1-hindi-ch9-u-uu',
  section: 'words',
  title: b('उ and ऊ, ु and ू', 'उ, ऊ और ु, ू'),
  steps: [
    step(
      'letters',
      b(`${U_WORDS.उ} (owl) starts with उ. ${U_WORDS.ऊ} (wool) starts with ऊ. ऊ is like उ with an extra tail.`, `${U_WORDS.उ} उ से शुरू होता है। ${U_WORDS.ऊ} ऊ से शुरू होता है। ऊ में उ के साथ एक और पूँछ है।`),
      d => {
        (['उ', 'ऊ'] as const).forEach((l, i) => {
          const y = 62 + i * 110;
          letterTile(d, [56, y], l, { side: 64 });
          U_PICS[U_WORDS[l]]?.(d, [158, y]);
          blocks(d, [256, y], U_WORDS[l], { w: 40, h: 36, size: 20, mark: [0], at: d.t + 0.4 });
          d.after(1);
        });
      },
      ['owl', 'wool'],
    ),
    step(
      'signs',
      b(`The signs ${MATRA['उ']} and ${MATRA['ऊ']} sit under a letter: कु, सु have ${MATRA['उ']}; फू, सू have ${MATRA['ऊ']}.`, `${MATRA['उ']} और ${MATRA['ऊ']} की मात्रा अक्षर के नीचे लगती है: कु, सु में ${MATRA['उ']}; फू, सू में ${MATRA['ऊ']}।`),
      d => {
        (['उ', 'ऊ'] as const).forEach((v, row) =>
          SIGN_WORDS[v].forEach((w, i) => {
            const x = 84 + i * 152;
            const y = 56 + row * 112;
            U_PICS[w]?.(d, [x - 50, y]);
            blocks(d, [x + 26, y], w, { w: 30, h: 34, size: 18, mark: partsWith(w, MATRA[v]), at: d.t + 0.3 });
            d.after(0.6);
          }),
        );
      },
      ['kurta', 'flower', 'sun'],
      {
        question: b(`Which part has the sign ${MATRA['ऊ']}?`, `किस अक्षर में ${MATRA['ऊ']} की मात्रा है?`),
        options: [hi('फू'), hi('कु'), hi('सु')],
        answer: 0,
        why: b(`फू = फ + ${MATRA['ऊ']}, as in फूल.`, `फू = फ + ${MATRA['ऊ']}, जैसे फूल में।`),
      },
    ),
  ],
};

const luFamily: Lesson = {
  id: 'c1-hindi-ch9-lu-family',
  section: 'words',
  title: b('Words with लू', 'लू वाले शब्द'),
  steps: [
    step(
      'bhalu',
      b(`भालू is भा + ${LU}. Keep ${LU} and change the first part to make new words.`, `भालू में भा और ${LU} जुड़े हैं। ${LU} वही रखो, पहला अक्षर बदलो।`),
      d => {
        glyph(d, bear, { at: [70, 150], size: 30, standing: true });
        d.after(0.4);
        card(d, [150, 100], 50, 46, 'भा', { size: 24 });
        lab(d, [190, 108], '+', { size: 22 });
        card(d, [230, 100], 50, 46, LU, { size: 24, mark: true });
        d.after(0.6);
        arrow(d, [190, 132], [190, 160], { role: 'accent', stroke: 2.5 });
        card(d, [190, 196], 100, 46, 'भालू', { size: 26, mark: true });
      },
      ['bear'],
    ),
    step(
      'swap',
      b(`${LU_STARTS.map(s => s + LU).join(', ')}: बालू is sand; कालू, लालू, शालू can be names.`, `${LU_STARTS.map(s => s + LU).join(', ')}: बालू यानी रेत; कालू, लालू, शालू नाम हो सकते हैं।`),
      d => {
        LU_STARTS.forEach((s, i) => {
          const y = 28 + i * 44;
          card(d, [70, y], 46, 36, s, { size: 20 });
          lab(d, [108, y + 7], '+', { size: 18 });
          card(d, [146, y], 46, 36, LU, { size: 20, mark: true });
          lab(d, [186, y + 7], '=', { size: 18 });
          card(d, [240, y], 80, 36, s + LU, { size: 20, mark: true, at: d.t + 0.3 });
          d.after(0.7);
        });
      },
      ['sand'],
      {
        question: b(`What is बा + ${LU}?`, `बा + ${LU} = ?`),
        options: [hi('बालू'), hi('भालू'), hi('तालू')],
        answer: 0,
        why: b(`बा + ${LU} = बालू (sand).`, `बा + ${LU} = बालू।`),
      },
    ),
  ],
};

const NAME_PICS: ((d: Draw, at: Pt) => void)[] = [
  (d, at) => glyph(d, bear, { at: [at[0], at[1] + 22], size: 20, standing: true }),
  (d, at) => glyph(d, road, { at: [at[0], at[1] + 24], size: 24, standing: true }),
  (d, at) => glyph(d, tomato, { at, size: 20 }),
  (d, at) => thing(d, 'sun', { at, size: 20 }),
];

const look: Lesson = {
  id: 'c1-hindi-ch9-look',
  section: 'words',
  title: b('Name and look', 'नाम बताओ, ध्यान से देखो'),
  steps: [
    step(
      'names',
      b(`Read the names of the pictures: ${NAMES.join(', ')}.`, `चित्रों के नाम पढ़ो: ${NAMES.join(', ')}।`),
      d => {
        NAMES.forEach((w, i) => {
          const at: Pt = [nth([84, 236], i % 2), i < 2 ? 50 : 146];
          nth(NAME_PICS, i)(d, at);
          blocks(d, [at[0], at[1] + 48], w, { w: 30, h: 30, size: 16, at: d.t + 0.3 });
          d.after(0.6);
        });
      },
      ['bear', 'road', 'tomato', 'sun'],
    ),
    step(
      'biggest-leaf',
      b('Look at the four leaves. Which one is the biggest?', 'चारों पत्ते देखो। सबसे बड़ा पत्ता कौन-सा है?'),
      d => {
        const x = xs(4, 74);
        LEAF_SIZES.forEach((s, i) => {
          thing(d, 'leaf', { at: [nth(x, i), 110], size: s });
          lab(d, [nth(x, i), 176], String(i + 1), { size: 18 });
          d.after(0.3);
        });
        d.after(0.6);
        tick(d, [nth(x, BIGGEST_LEAF), 206], 12);
      },
      ['leaf', 'big'],
      {
        question: b('Which leaf is the biggest?', 'सबसे बड़ा पत्ता कौन-सा है?'),
        options: [hi(String(BIGGEST_LEAF + 1)), hi('1'), hi('3')],
        answer: 0,
        why: b(`Leaf ${BIGGEST_LEAF + 1} is the biggest.`, `पत्ता ${BIGGEST_LEAF + 1} सबसे बड़ा है।`),
      },
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 9,
  topicId: 'class1.hindi.9',
  title: chapterTitle(1, 'hindi', 9),
  sections: [
    { id: 'story', title: b('Story: The Potato Road', 'कहानी: आलू की सड़क'), ref: '9' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '9' },
  ],
  lessons: [sackLesson, monkeyLesson, picturesLesson, ba, uUu, luFamily, look],
};
