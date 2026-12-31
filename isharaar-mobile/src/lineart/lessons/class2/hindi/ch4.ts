/**
 * Picture lessons for Class 2 Hindi, chapter 4: Mother (माँ). Book: Sarangi, bhsr104.pdf.
 * The poem by अनुभव राज, retold (never quoted whole): a child tells Maa she is simple and lovely, true at heart and
 * sweet like misri, unlike anyone in the world; from her come the child’s energy, light, courage and trust. Then the
 * chandrabindu: मा + ँ = माँ, and the book’s picture words (आँख, बाँस, दाँत, बाँसुरी, साँप), and the poem’s kind words
 * used for other family members. Hindi words being taught stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c2-hindi-ch4-`. Test: __tests__/lineart/class2/hindi/chapter4.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { bamboo, eyeFront, misri, snake, teeth } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { arrow, b, blocks, card, CHANDRABINDU, hi, lab, nth, partsWith, signOnCircle, tick, withChandrabindu } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem’s facts: the four words the child uses for Maa, what she is sweet like, and the four things the child gets from her. */
export const POEM = {
  kindWords: ['भोली-भाली', 'प्यारी-प्यारी', 'दिल से सच्ची', 'जग से न्यारी'],
  sweetAs: 'मिसरी',
  fromHer: [
    { hi: 'जोश', en: 'energy' },
    { hi: 'प्रकाश', en: 'light' },
    { hi: 'साहस', en: 'courage' },
    { hi: 'विश्वास', en: 'trust' },
  ],
} as const;
/** The book’s chandrabindu picture words (page 15): the word without the mark, and which akshar takes it. */
export const CHANDRA_WORDS = [
  { plain: 'आख', at: 0, en: 'eye' },
  { plain: 'बास', at: 0, en: 'bamboo' },
  { plain: 'दात', at: 0, en: 'teeth' },
  { plain: 'बासुरी', at: 0, en: 'flute' },
  { plain: 'साप', at: 0, en: 'snake' },
] as const;
/** Each picture word, with its chandrabindu put on. */
export const WITH_CHANDRA = CHANDRA_WORDS.map(w => withChandrabindu(w.plain, w.at));

const G = 196;

/** Maa and her child side by side, both facing us. */
function maaAndChild(d: Draw, at: Pt = [160, G], o: { start?: number } = {}) {
  front(d, { at: [at[0] - 40, at[1]], pose: 'stand', look: 'woman', height: 128, start: o.start });
  front(d, { at: [at[0] + 34, at[1]], pose: 'wave', look: 'girl', height: 90, start: o.start });
}

const simpleLovely: Lesson = {
  id: 'c2-hindi-ch4-simple-lovely',
  section: 'poem',
  title: b('Maa, so simple and lovely', 'भोली-भाली, प्यारी-प्यारी माँ'),
  steps: [
    step(
      'simple',
      b('The child tells Maa: you are so simple (भोली-भाली) and so lovely (प्यारी-प्यारी)!', 'बच्चा माँ से कहता है: तुम बहुत भोली-भाली और प्यारी-प्यारी हो!'),
      d => {
        maaAndChild(d, [120, G]);
        d.after(0.6);
        heart(d, [258, 62], 20, { role: 'accent', stroke: 3 });
        card(d, [258, 116], 110, 34, hi(nth(POEM.kindWords, 0)), { size: 17 });
        card(d, [258, 158], 110, 34, hi(nth(POEM.kindWords, 1)), { size: 17, at: d.t + 0.4 });
        ground(d);
      },
      ['mother', 'love'],
    ),
    step(
      'pairs',
      b('प्यारी-प्यारी says one word twice. In भोली-भाली the second word changes a little.', 'प्यारी-प्यारी में एक ही शब्द दो बार आया है। भोली-भाली में दूसरा शब्द थोड़ा बदल गया है।'),
      d => {
        blocks(d, [90, 70], 'प्यारी', { w: 46, h: 42, size: 20 });
        blocks(d, [230, 70], 'प्यारी', { w: 46, h: 42, size: 20 });
        lab(d, [160, 76], '=', { size: 26 });
        d.after(0.8);
        blocks(d, [90, 160], 'भोली', { w: 46, h: 42, size: 20, mark: [0] });
        blocks(d, [230, 160], 'भाली', { w: 46, h: 42, size: 20, mark: [0] });
        lab(d, [160, 166], '~', { size: 26 });
      },
      ['same', 'different'],
      {
        question: b('What does the child call Maa?', 'बच्चा माँ को कैसी कहता है?'),
        options: [hi('प्यारी-प्यारी'), hi('छोटी-छोटी'), hi('ठंडी-ठंडी')],
        answer: 0,
        why: b('Maa is simple (भोली-भाली) and lovely (प्यारी-प्यारी).', 'माँ भोली-भाली और प्यारी-प्यारी है।'),
      },
    ),
  ],
};

const sweetMisri: Lesson = {
  id: 'c2-hindi-ch4-sweet-misri',
  section: 'poem',
  title: b('Sweet like misri', 'मिसरी जैसी मीठी'),
  steps: [
    step(
      'true-heart',
      b('Maa is true at heart (दिल से सच्ची).', 'माँ दिल से सच्ची है।'),
      d => {
        front(d, { at: [100, G], pose: 'armsOut', look: 'woman', height: 128 });
        d.after(0.5);
        heart(d, [100, 124], 10, { role: 'accent', stroke: 3 });
        card(d, [234, 100], 130, 40, hi(nth(POEM.kindWords, 2)), { size: 18 });
        ground(d);
      },
      ['heart', 'true'],
    ),
    step(
      'misri',
      b('She is sweet like misri: lumps of crystal sugar.', 'वह मिसरी जैसी मीठी है। मिसरी चीनी के डले होते हैं।'),
      d => {
        glyph(d, misri, { at: [96, 110], size: 56 });
        lab(d, [96, 200], hi(POEM.sweetAs), { size: 20 });
        d.after(0.6);
        arrow(d, [160, 110], [196, 110], { role: 'accent', stroke: 2.5 });
        heart(d, [250, 104], 28, { role: 'accent', stroke: 3 });
        lab(d, [250, 200], b('sweet', 'मीठी'), { size: 18 });
      },
      ['sweet', 'sugar'],
    ),
    step(
      'world',
      b('In the whole world there is nobody like her (जग से न्यारी).', 'सारी दुनिया में माँ जैसा कोई नहीं। वह जग से न्यारी है।'),
      d => {
        thing(d, 'globe', { at: [110, 120], size: 70 });
        d.after(0.6);
        front(d, { at: [250, G], pose: 'stand', look: 'woman', height: 120 });
        [[222, 60], [278, 60], [250, 40]].forEach(([x = 0, y = 0], i) => heart(d, [x, y], 8, { role: 'accent', stroke: 2.5, at: d.t + i * 0.2 }));
        ground(d);
      },
      ['earth', 'special'],
      {
        question: b('In the poem, Maa is sweet like what?', 'कविता में माँ किसके जैसी मीठी है?'),
        options: [hi('मिसरी'), hi('नमक'), hi('नींबू')],
        answer: 0,
        why: b('Sweet like misri (crystal sugar).', 'माँ मिसरी जैसी मीठी है।'),
      },
    ),
  ],
};

const fromHer: Lesson = {
  id: 'c2-hindi-ch4-from-her',
  section: 'poem',
  title: b('What Maa gives me', 'माँ से मिलता है'),
  steps: [
    step(
      'josh',
      b(`From Maa comes my ${POEM.fromHer[0].en}: ${POEM.fromHer[0].hi}. I want to run and do things!`, `माँ से ही मेरे मन में ${POEM.fromHer[0].hi} आता है। मैं दौड़ना और कुछ करना चाहती हूँ!`),
      d => {
        person(d, { at: [80, G], pose: 'stand', look: 'woman', height: 118 });
        d.after(0.4);
        person(d, { at: [190, G], pose: 'jump', look: 'girl', height: 88 });
        card(d, [262, 60], 80, 40, hi(POEM.fromHer[0].hi), { size: 20, mark: true });
        ground(d);
      },
      ['mother', 'energy'],
    ),
    step(
      'prakash',
      b(`From her comes ${POEM.fromHer[1].en}: ${POEM.fromHer[1].hi}, like a lamp in the dark.`, `उसी से ${POEM.fromHer[1].hi} मिलता है, जैसे अँधेरे में दीया।`),
      d => {
        thing(d, 'diya', { at: [120, 150], size: 40 });
        d.after(0.4);
        Array.from({ length: 7 }, (_, i) => (Math.PI * (i + 1)) / 8).forEach((a, i) =>
          d.line([120 - 50 * Math.cos(a), 118 - 50 * Math.sin(a)], [120 - 74 * Math.cos(a), 118 - 74 * Math.sin(a)], { role: 'accent', stroke: 2.5, at: d.t + i * 0.08 }),
        );
        card(d, [252, 110], 96, 40, hi(POEM.fromHer[1].hi), { size: 20, mark: true });
      },
      ['light', 'lamp'],
    ),
    step(
      'sahas',
      b(`From her comes ${POEM.fromHer[2].en}: ${POEM.fromHer[2].hi}. I try new things without fear.`, `माँ से ही मुझमें ${POEM.fromHer[2].hi} आता है। मैं बिना डरे नई चीज़ें करती हूँ।`),
      d => {
        [0, 1, 2].forEach(k => d.rect([110 + k * 40, G - 24 * (k + 1)], [150 + k * 40, G], { role: 'ink', stroke: 2.5 }));
        person(d, { at: [60, G], pose: 'stand', look: 'woman', height: 118 });
        d.after(0.5);
        person(d, { at: [190, G - 72], pose: 'armsUp', look: 'girl', height: 80 });
        card(d, [262, 50], 80, 40, hi(POEM.fromHer[2].hi), { size: 20, mark: true });
        ground(d);
      },
      ['climb'],
    ),
    step(
      'vishwas',
      b(`And ${POEM.fromHer[3].en}: ${POEM.fromHer[3].hi}. I know Maa is there for me.`, `और ${POEM.fromHer[3].hi} भी माँ से ही आता है। मुझे पता है, माँ मेरे साथ है।`),
      d => {
        person(d, { at: [110, G], pose: 'hold', look: 'woman', height: 120 });
        person(d, { at: [160, G], pose: 'stand', look: 'girl', height: 86, facing: 'left' });
        d.after(0.5);
        d.circle([136, 120], 10, { role: 'accent', stroke: 2.5 });
        card(d, [262, 70], 96, 40, hi(POEM.fromHer[3].hi), { size: 20, mark: true });
        ground(d);
      },
      ['trust', 'hand'],
      {
        question: b('What does the child get from Maa?', 'बच्चे को माँ से क्या मिलता है?'),
        options: [hi('साहस'), hi('डर'), hi('नींद')],
        answer: 0,
        why: b('Energy, light, courage (साहस) and trust come from her.', 'माँ से जोश, प्रकाश, साहस और विश्वास मिलता है।'),
      },
    ),
  ],
};

/** A big chandrabindu: the half moon (चंद्र) with a dot (बिंदु) on top. */
function bigChandrabindu(d: Draw, c: Pt, r: number) {
  d.path(Array.from({ length: 11 }, (_, i) => [c[0] - r + (2 * r * i) / 10, c[1] + Math.sqrt(Math.max(0, r * r - (r - (2 * r * i) / 10) ** 2)) * 0.6] as Pt), { role: 'accent', stroke: 4 });
  d.circle([c[0], c[1] - r * 0.3], r * 0.18, { role: 'accent', stroke: 3, fill: 'accent' });
}

const chandrabindu: Lesson = {
  id: 'c2-hindi-ch4-chandrabindu',
  section: 'words',
  title: b('The chandrabindu', 'चंद्रबिंदु का कमाल'),
  steps: [
    step(
      'ma',
      b('Put a chandrabindu (ँ) on top of मा and it becomes माँ.', 'मा के ऊपर चंद्रबिंदु (ँ) लगाओ, तो माँ बन जाता है।'),
      d => {
        card(d, [60, 100], 70, 60, 'मा', { size: 30 });
        lab(d, [118, 108], '+', { size: 28 });
        card(d, [170, 100], 60, 60, signOnCircle(CHANDRABINDU), { size: 30, mark: true });
        lab(d, [222, 108], '=', { size: 28 });
        d.after(0.6);
        card(d, [272, 100], 70, 60, 'माँ', { size: 30, mark: true });
        tick(d, [272, 160], 10);
      },
      ['mother', 'dot'],
    ),
    step(
      'moon-dot',
      b('Its shape: a half moon (चंद्र) with a dot (बिंदु) above it.', 'इसका आकार: आधा चाँद (चंद्र) और उसके ऊपर एक बिंदु।'),
      d => {
        bigChandrabindu(d, [100, 110], 50);
        d.after(0.6);
        lab(d, [60, 200], b('half moon', 'चंद्र'), { size: 16 });
        lab(d, [150, 50], b('dot', 'बिंदु'), { size: 16 });
        arrow(d, [140, 60], [110, 86], { role: 'ink', stroke: 2 });
        thing(d, 'moon', { at: [250, 110], size: 40 });
      },
      ['moon', 'dot'],
      {
        question: b('Which word has a chandrabindu?', 'किस शब्द में चंद्रबिंदु है?'),
        options: [hi('माँ'), hi('मा')],
        answer: 0,
        why: b('माँ has the half moon and dot on top.', 'माँ के ऊपर चंद्रबिंदु लगा है।'),
      },
    ),
  ],
};

/** One picture word: the picture on top, the word in blocks below with the chandrabindu akshar marked. */
function chandraWord(d: Draw, i: number, x: number, g: Glyph | null, o: { size?: number; standing?: boolean; flute?: boolean } = {}) {
  const word = nth(WITH_CHANDRA, i);
  if (o.flute) thing(d, 'flute', { at: [x, 90], size: 46 });
  else if (g) glyph(d, g, { at: [x, o.standing ? 130 : 90], size: o.size ?? 40, standing: o.standing });
  d.after(0.4);
  blocks(d, [x, 180], word, { w: 34, h: 34, size: 17, mark: partsWith(word, CHANDRABINDU) });
}

const chandraWords: Lesson = {
  id: 'c2-hindi-ch4-chandra-words',
  section: 'words',
  title: b('Words with a chandrabindu', 'चंद्रबिंदु वाले शब्द'),
  steps: [
    step(
      'eye-teeth',
      b(`${WITH_CHANDRA[0]} (eye) and ${WITH_CHANDRA[2]} (teeth): the chandrabindu sits on the first akshar.`, `${WITH_CHANDRA[0]} और ${WITH_CHANDRA[2]}: चंद्रबिंदु पहले अक्षर के ऊपर लगा है।`),
      d => {
        chandraWord(d, 0, 90, eyeFront, { size: 44 });
        chandraWord(d, 2, 230, teeth, { size: 50 });
      },
      ['eye', 'tooth'],
    ),
    step(
      'bamboo-flute',
      b(`${WITH_CHANDRA[1]} is bamboo. A ${WITH_CHANDRA[3]} (flute) is made from bamboo!`, `${WITH_CHANDRA[1]} से ${WITH_CHANDRA[3]} बनती है!`),
      d => {
        chandraWord(d, 1, 80, bamboo, { size: 46, standing: true });
        d.after(0.3);
        arrow(d, [130, 90], [170, 90], { role: 'accent', stroke: 2.5 });
        chandraWord(d, 3, 236, null, { flute: true });
      },
      ['bamboo', 'flute'],
    ),
    step(
      'snake',
      b(`${WITH_CHANDRA[4]} is a snake. Can you find the chandrabindu?`, `${WITH_CHANDRA[4]}: इसमें चंद्रबिंदु कहाँ है?`),
      d => {
        chandraWord(d, 4, 160, snake, { size: 70 });
      },
      ['snake'],
      {
        question: b('Which word names a snake?', 'साँप के लिए कौन-सा शब्द है?'),
        options: [hi(nth(WITH_CHANDRA, 4)), hi(nth(WITH_CHANDRA, 1)), hi(nth(WITH_CHANDRA, 2))],
        answer: 0,
        why: b(`${WITH_CHANDRA[4]} is the snake.`, `${WITH_CHANDRA[4]} रेंगकर चलता है।`),
      },
    ),
  ],
};

/** The family members the kind-words lesson describes, with a sentence for each (our own lines). */
export const KIND_LINES = [
  { who: 'दादी', look: 'woman', line: 'मेरी दादी भोली-भाली है।', en: 'My grandmother is so simple and kind.' },
  { who: 'दीदी', look: 'girl', line: 'मेरी दीदी प्यारी-प्यारी है।', en: 'My big sister is so lovely.' },
] as const;

const kindWords: Lesson = {
  id: 'c2-hindi-ch4-kind-words',
  section: 'words',
  title: b('Kind words for my family', 'परिवार के लिए प्यारे शब्द'),
  steps: [
    step(
      'grandmother',
      b(`Use the poem’s words for others too. ${KIND_LINES[0].en}`, `कविता के शब्द दूसरों के लिए भी लिखो: ${KIND_LINES[0].line}`),
      d => {
        person(d, { at: [70, G], pose: 'stand', look: 'woman', height: 116 });
        d.after(0.4);
        card(d, [210, 90], 196, 44, KIND_LINES[0].line, { size: 17 });
        heart(d, [210, 150], 14, { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['grandmother', 'love'],
    ),
    step(
      'sister',
      b(KIND_LINES[1].en, KIND_LINES[1].line),
      d => {
        person(d, { at: [70, G], pose: 'wave', look: 'girl', height: 100 });
        d.after(0.4);
        card(d, [210, 90], 196, 44, KIND_LINES[1].line, { size: 17 });
        heart(d, [210, 150], 14, { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['sister'],
      {
        question: b('Which words are from the poem?', 'इनमें से कविता के शब्द कौन-से हैं?'),
        options: [hi(nth(POEM.kindWords, 3)), hi('खट्टी-खट्टी'), hi('ऊँची-ऊँची')],
        answer: 0,
        why: b(`The poem says ${POEM.kindWords.join(', ')}.`, `कविता में ${POEM.kindWords.join(', ')} आए हैं।`),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 4,
  topicId: 'class2.hindi.4',
  title: chapterTitle(2, 'hindi', 4),
  sections: [
    { id: 'poem', title: b('Poem: Mother', 'कविता: माँ'), ref: '4' },
    { id: 'words', title: b('The chandrabindu and kind words', 'चंद्रबिंदु और प्यारे शब्द'), ref: '4' },
  ],
  lessons: [simpleLovely, sweetMisri, fromHer, chandrabindu, chandraWords, kindWords],
};
