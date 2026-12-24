/**
 * Picture lessons for Class 2 Hindi, chapter 1: Neema’s Grandmother (नीमा की दादी). Book: Sarangi, bhsr101.pdf.
 * The unit poster (families on a day out), the story by शशि सबलोक retold in pictures (Neema comes home at two, Dadi
 * waits for her, Dadi’s time does not pass, Neema takes her to play), then the word games: words with न and द,
 * letters and matras that make words, the vowel train, and the bindi (अनुस्वार). Hindi letters and words stay in
 * Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch1-`.
 * Test: __tests__/lineart/class2/hindi/chapter1.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, betelLeaf, boat, bus, conch, dalBowl, door, grapes, key, monkey, padlock, plate, slippers, tap, temple } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import {
  akshars,
  arrow,
  b,
  BINDI,
  blocks,
  bubble,
  card,
  firstLetter,
  hi,
  lab,
  letterTile,
  MATRA,
  nth,
  partsWith,
  shake,
  tick,
  VOWELS,
  withBindi,
} from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { waves } from '@/lineart/gen/hindi/ch1-kit';
import { clock } from '@/lineart/gen/social/ch1-geo';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The story’s facts (pages 2 and 3): the hours, what Neema brings, where they go. */
export const STORY = { homeAt: 2, playAt: 5, playEndsAt: 6, feelsLike: 10, brings: 'चप्पलें', goTo: 'खेल का मैदान' } as const;
/** Minutes from the time Neema goes to play to the time it is over (the book’s “in ten minutes it is six”). */
export const PLAY_MINUTES = (STORY.playEndsAt - STORY.playAt) * 60;
/** The families on the poster page we draw (each a grown-up and a child on a mat). */
export const FAMILIES = [58, 150, 240] as const;
/** Words with न and with द (page 4 asks for a list of each). */
export const NA_WORDS = ['नाव', 'नल', 'नानी'] as const;
export const DA_WORDS = ['दरवाज़ा', 'दाल', 'दस'] as const;
/** The letter and matra grid of page 5, row by row, as the book prints it. */
export const GRID = [
  ['ल', 'ज', 'ब', 'प', MATRA['आ'], 'आ'],
  ['र', 'म', 'स', 'घ', MATRA['इ'], 'इ'],
  ['त', 'ख', 'च', 'न', MATRA['ई'], 'ई'],
] as const;
/** Words made from the grid, as the letters and signs that join to make them (the pictures on page 5). */
export const MADE = [
  ['त', MATRA['आ'], 'ल', MATRA['आ']],
  ['च', MATRA['आ'], 'ब', MATRA['ई']],
  ['घ', 'र'],
  ['ब', 'स'],
  ['प', MATRA['आ'], 'न'],
] as const;
export const MADE_WORDS = MADE.map(parts => parts.join(''));
/** The anusvara page (page 6): each word without its bindi and the akshar the bindi sits on. */
export const BINDI_WORDS = [
  { plain: 'शख', at: 0 },
  { plain: 'पतग', at: 1 },
  { plain: 'बदर', at: 0 },
  { plain: 'मदिर', at: 0 },
  { plain: 'अगूर', at: 0 },
] as const;
export const WITH_BINDI = BINDI_WORDS.map(w => withBindi(w.plain, w.at));
/** The vowels left empty in our vowel train, as in the book’s puzzle (the book shows अ, उ and ए). */
export const SHOWN_VOWELS = ['अ', 'उ', 'ए'] as const;
/** The vowel after a given one in the train. */
export const nextVowel = (v: (typeof VOWELS)[number]): string => nth(VOWELS, VOWELS.indexOf(v) + 1);

const G = 196;
type Move = NonNullable<Parameters<typeof person>[1]['move']>;

/** Dadi sitting cross-legged on a mat, front view. */
function dadi(d: Draw, at: Pt, o: { height?: number; start?: number } = {}) {
  thing(d, 'mat', { at: [at[0], at[1] + 2], size: 34, start: o.start });
  front(d, { at, pose: 'sitCrossed', look: 'woman', height: o.height ?? 96, start: o.start });
}

/** Neema with her school bag. */
function neema(d: Draw, at: Pt, o: { pose?: 'walk' | 'stand' | 'run' | 'say'; facing?: 'left' | 'right'; height?: number; start?: number; move?: Move } = {}) {
  person(d, { at, pose: o.pose ?? 'stand', look: 'girl', height: o.height ?? 100, facing: o.facing, start: o.start, move: o.move });
}

/** A clock with its hour written under it (“2 बजे”). */
function hourClock(d: Draw, at: Pt, h: number, r = 30) {
  clock(d, at, r, h);
  lab(d, [at[0], at[1] + r + 22], b(`${h} o’clock`, `${h} बजे`), { size: 15 });
}

const dayOut: Lesson = {
  id: 'c2-hindi-ch1-day-out',
  section: 'poster',
  title: b('A day out by the river', 'नदी किनारे परिवार'),
  steps: [
    step(
      'river',
      b('Look: families have come to a river for a day out. They have mats to sit on.', 'देखो: कई परिवार नदी किनारे घूमने आए हैं। सबके पास बैठने को दरी है।'),
      d => {
        [40, 56].forEach(y => waves(d, y, 20, 300, 4, { role: 'primary', stroke: 2 }));
        glyph(d, boat, { at: [100, 34], size: 22 });
        d.after(0.4);
        FAMILIES.forEach((x, i) => {
          thing(d, 'mat', { at: [x, G + 2], size: 30, start: d.t + i * 0.4 });
          front(d, { at: [x - 12, G], pose: 'stand', look: i === 1 ? 'adult' : 'woman', height: 74, start: d.t + i * 0.4 });
          front(d, { at: [x + 16, G], pose: i === 2 ? 'wave' : 'stand', look: i === 0 ? 'girl' : 'boy', height: 50, start: d.t + i * 0.4 });
        });
        glyph(d, balloon, { at: [168, 108], size: 14, start: d.t + 1 });
        thing(d, 'tree', { at: [298, G], size: 20 });
        ground(d);
      },
      ['family', 'river', 'boat'],
    ),
    step(
      'count',
      b(`Count the families on the mats: ${FAMILIES.length}.`, `दरी पर बैठे परिवार गिनो: ${FAMILIES.length}।`),
      d => {
        [40, 56].forEach(y => waves(d, y, 20, 300, 4, { role: 'primary', stroke: 2, dur: 0.01 }));
        FAMILIES.forEach(x => {
          thing(d, 'mat', { at: [x, G + 2], size: 30, dur: 0.01 });
          front(d, { at: [x - 12, G], pose: 'stand', look: 'woman', height: 74, dur: 0.01 });
          front(d, { at: [x + 16, G], pose: 'stand', look: 'boy', height: 50, dur: 0.01 });
        });
        FAMILIES.forEach((x, i) => {
          d.after(0.6);
          d.circle([x, 92], 14, { role: 'accent', stroke: 3 });
          lab(d, [x, 98], String(i + 1), { size: 18 });
        });
        ground(d);
      },
      ['family', 'group'],
      {
        question: b('How many families are on the mats?', 'दरी पर कितने परिवार हैं?'),
        options: [2, 3, 4].map(n => hi(String(n))),
        answer: [2, 3, 4].indexOf(FAMILIES.length),
        why: b(`We counted 1, 2, ${FAMILIES.length}.`, `हमने गिना: 1, 2, ${FAMILIES.length}।`),
      },
    ),
  ],
};

const comesHome: Lesson = {
  id: 'c2-hindi-ch1-comes-home',
  section: 'story',
  title: b('Neema comes home', 'नीमा घर लौटती है'),
  steps: [
    step(
      'two',
      b(`Neema comes home from school at ${STORY.homeAt} o’clock. Only Dadi is at home.`, `नीमा दो बजे स्कूल से लौटती है। घर पर सिर्फ़ दादी होती हैं।`),
      d => {
        thing(d, 'house', { at: [80, G], size: 46 });
        hourClock(d, [266, 50], STORY.homeAt, 26);
        d.after(0.5);
        neema(d, [184, G], { pose: 'walk', facing: 'left' });
        glyph(d, door, { at: [80, G], size: 16, standing: true, dur: 0.3 });
        ground(d);
      },
      ['girl', 'school', 'clock'],
    ),
    step(
      'cuts',
      b('Dadi does not go out. Sometimes she sits and cuts vegetables.', 'दादी कहीं नहीं आती-जाती। कभी बैठे-बैठे सब्ज़ी काटती हैं।'),
      d => {
        dadi(d, [110, G]);
        lab(d, [110, 222], hi('दादी'), { size: 16 });
        d.after(0.5);
        thing(d, 'bowl', { at: [210, 178], size: 22 });
        thing(d, 'carrot', { at: [250, 182], size: 14 });
        thing(d, 'carrot', { at: [268, 186], size: 12 });
        ground(d);
      },
      ['grandmother', 'cut'],
      {
        question: b('When does Neema come home from school?', 'नीमा स्कूल से कब लौटती है?'),
        options: [STORY.homeAt, STORY.playAt, STORY.playEndsAt].map(h => b(`At ${h} o’clock`, `${h} बजे`)),
        answer: 0,
        why: b(`She comes home at ${STORY.homeAt} o’clock.`, `वह दो बजे लौटती है।`),
      },
    ),
  ],
};

const dadiWaits: Lesson = {
  id: 'c2-hindi-ch1-dadi-waits',
  section: 'story',
  title: b('Dadi waits for Neema', 'दादी का इंतज़ार'),
  steps: [
    step(
      'knees',
      b('Dadi’s knees hurt. So she rubs oil on her knees.', 'दादी के घुटनों में दर्द रहता है। इसलिए वे घुटनों पर तेल मलती हैं।'),
      d => {
        dadi(d, [120, G]);
        d.after(0.5);
        shake(d, [120, 184], { r: 34 });
        thing(d, 'bottle', { at: [214, 172], size: 18 });
        lab(d, [214, 222], hi('तेल'), { size: 16 });
        ground(d);
      },
      ['grandmother', 'knee', 'oil'],
    ),
    step(
      'lunch',
      b('Dadi waits for Neema. Neema eats and tells her about school.', 'दादी को नीमा का इंतज़ार होता है। नीमा खाते-खाते स्कूल की बातें सुनाती है।'),
      d => {
        dadi(d, [90, G], { height: 90 });
        front(d, { at: [236, G], pose: 'sitCrossed', look: 'girl', height: 76 });
        glyph(d, plate, { at: [163, 186], size: 22 });
        d.after(0.6);
        bubble(d, [236, 50], 96, 64, '', [236, 100]);
        thing(d, 'school', { at: [236, 76], size: 22 });
        ground(d);
      },
      ['wait', 'lunch', 'school'],
      {
        question: b('Why does Dadi rub oil on her knees?', 'दादी घुटनों पर तेल क्यों मलती हैं?'),
        options: [b('Her knees hurt', 'घुटनों में दर्द है'), b('To cook food', 'खाना बनाने के लिए')],
        answer: 0,
        why: b('Her knees hurt, so she rubs oil on them.', 'उनके घुटनों में दर्द रहता है।'),
      },
    ),
  ],
};

const sitAWhile: Lesson = {
  id: 'c2-hindi-ch1-sit-a-while',
  section: 'story',
  title: b('Sit with me a little', 'थोड़ी देर बैठ जा'),
  steps: [
    step(
      'evening',
      b('In the evening Neema goes out to play. One day Dadi says: sit with me a little.', 'नीमा हर शाम खेलने निकलती है। एक दिन दादी ने उसे रोका: “थोड़ी देर बैठ जा।”'),
      d => {
        dadi(d, [80, G], { height: 90 });
        neema(d, [236, G], { pose: 'walk' });
        d.after(0.6);
        bubble(d, [120, 52], 160, 34, hi('थोड़ी देर बैठ जा।'), [86, 104], { size: 16 });
        ground(d);
      },
      ['evening', 'play', 'grandmother'],
    ),
    step(
      'why',
      b('Neema asks: why? Dadi says: my time does not pass.', 'नीमा ने पूछा, “क्यों?” दादी बोलीं, “मेरा समय नहीं कटता।”'),
      d => {
        dadi(d, [80, G], { height: 90 });
        neema(d, [236, G], { pose: 'say', facing: 'left' });
        d.after(0.4);
        bubble(d, [250, 50], 70, 32, hi('क्यों?'), [240, 84], { size: 16 });
        d.after(0.6);
        bubble(d, [110, 40], 170, 32, hi('मेरा समय नहीं कटता।'), [86, 100], { size: 15 });
        ground(d);
      },
      ['why', 'time'],
    ),
    step(
      'slippers',
      b('Neema runs and brings Dadi’s slippers. Come and play with me, Dadi!', 'नीमा दौड़कर दादी की चप्पलें ले आई। “दादी, आप भी मेरे साथ खेलने चलिए।”'),
      d => {
        dadi(d, [80, G], { height: 90 });
        neema(d, [250, G], { pose: 'run', facing: 'left', move: { at: d.t + 0.3, dur: 1.2, translate: [-60, 0] } });
        glyph(d, slippers, { at: [238, 140], size: 12, move: { at: d.t + 0.3, dur: 1.2, translate: [-60, 0] } });
        d.after(1.6);
        bubble(d, [200, 44], 150, 32, hi('खेलने चलिए!'), [196, 84], { size: 16 });
        ground(d);
      },
      ['slippers', 'run', 'play'],
      {
        question: b('What does Neema bring for Dadi?', 'नीमा दादी के लिए क्या लाई?'),
        options: [hi(STORY.brings), hi('किताब'), hi('तेल')],
        answer: 0,
        why: b('Her slippers, so Dadi can come out to play.', 'चप्पलें, ताकि दादी भी खेलने चलें।'),
      },
    ),
  ],
};

const playTime: Lesson = {
  id: 'c2-hindi-ch1-play-time',
  section: 'story',
  title: b('Time runs fast in play', 'खेल में समय जल्दी कटता है'),
  steps: [
    step(
      'five-six',
      b(`Neema says: I go to play at ${STORY.playAt}. In ${STORY.feelsLike} minutes it is ${STORY.playEndsAt}!`, `नीमा कहती है: पाँच बजे खेलने जाओ, तो लगता है दस मिनट में ही छह बज गए!`),
      d => {
        hourClock(d, [80, 100], STORY.playAt, 40);
        d.after(0.6);
        arrow(d, [134, 100], [186, 100], { role: 'accent', stroke: 3 });
        hourClock(d, [240, 100], STORY.playEndsAt, 40);
        d.after(0.5);
        bubble(d, [160, 34], 120, 32, b(`${STORY.feelsLike} minutes?`, `${STORY.feelsLike} मिनट?`), [160, 74], { size: 16 });
      },
      ['play', 'clock', 'minute'],
    ),
    step(
      'hour',
      b(`From ${STORY.playAt} to ${STORY.playEndsAt} is one hour: ${PLAY_MINUTES} minutes. In play it feels short.`, `${STORY.playAt} से ${STORY.playEndsAt} बजे तक एक घंटा है: ${PLAY_MINUTES} मिनट। खेल में यह कम लगता है।`),
      d => {
        clock(d, [100, 90], 40, STORY.playEndsAt);
        lab(d, [100, 166], b(`${STORY.playEndsAt} o’clock`, `${STORY.playEndsAt} बजे`), { size: 15 });
        d.after(0.4);
        d.path(
          Array.from({ length: 25 }, (_, i) => {
            const a = ((i * 15 - 90) * Math.PI) / 180;
            return [100 + 50 * Math.cos(a), 90 + 50 * Math.sin(a)] as Pt;
          }),
          { role: 'accent', stroke: 3, dur: 1.5 },
        );
        d.after(1.6);
        card(d, [238, 90], 120, 44, b(`${PLAY_MINUTES} minutes`, `${PLAY_MINUTES} मिनट`), { size: 18, mark: true });
      },
      ['hour', 'minute', 'time'],
      {
        question: b(`How long is it really from ${STORY.playAt} to ${STORY.playEndsAt} o’clock?`, `${STORY.playAt} से ${STORY.playEndsAt} बजे तक सच में कितना समय है?`),
        options: [b(`${PLAY_MINUTES} minutes`, `${PLAY_MINUTES} मिनट`), b(`${STORY.feelsLike} minutes`, `${STORY.feelsLike} मिनट`)],
        answer: 0,
        why: b(`One hour is ${PLAY_MINUTES} minutes. It only feels like ${STORY.feelsLike}.`, `एक घंटे में ${PLAY_MINUTES} मिनट होते हैं। बस ${STORY.feelsLike} जैसे लगते हैं।`),
      },
    ),
    step(
      'park',
      b('Dadi laughs out loud. Then they both walk to the playground.', 'यह सुनकर दादी खूब हँसीं। फिर दादी और नीमा मैदान की ओर चल दीं।'),
      d => {
        thing(d, 'tree', { at: [262, G], size: 40 });
        thing(d, 'tree', { at: [300, G], size: 26 });
        d.after(0.3);
        bubble(d, [70, 40], 110, 32, b('Ha ha ha!', 'हा हा हा!'), [60, 72], { size: 16 });
        d.after(0.4);
        const walk = { at: d.t + 0.3, dur: 1.4, translate: [70, 0] as Pt };
        person(d, { at: [50, G], pose: 'walk', look: 'woman', height: 112, move: walk });
        neema(d, [110, G], { pose: 'walk', height: 92, move: walk });
        ground(d);
      },
      ['laugh', 'walk', 'park'],
    ),
  ],
};

/** A small picture for each न and द word. */
const WORD_PICS: Record<string, (d: Draw, at: Pt) => void> = {
  नाव: (d, at) => glyph(d, boat, { at, size: 18 }),
  नल: (d, at) => glyph(d, tap, { at, size: 18 }),
  नानी: (d, [x, y]) => front(d, { at: [x, y + 20], pose: 'stand', look: 'woman', height: 40 }),
  दरवाज़ा: (d, [x, y]) => glyph(d, door, { at: [x, y + 20], size: 18, standing: true }),
  दाल: (d, at) => glyph(d, dalBowl, { at, size: 18 }),
  दस: (d, at) => lab(d, [at[0], at[1] + 8], '10', { size: 22 }),
};

const naDa: Lesson = {
  id: 'c2-hindi-ch1-na-da',
  section: 'words',
  title: b('Words with न and द', 'न और द वाले शब्द'),
  steps: [
    step(
      'names',
      b('नीमा starts with न. दादी starts with द.', 'नीमा शब्द न से शुरू होता है। दादी शब्द द से शुरू होता है।'),
      d => {
        letterTile(d, [84, 62], 'न', { side: 70 });
        letterTile(d, [236, 62], 'द', { side: 70 });
        d.after(0.6);
        blocks(d, [84, 160], 'नीमा', { w: 46, h: 46, size: 24, mark: [0] });
        blocks(d, [236, 160], 'दादी', { w: 46, h: 46, size: 24, mark: [0] });
      },
      ['letter'],
    ),
    step(
      'more',
      b(`${NA_WORDS.join(', ')} start with न. ${DA_WORDS.join(', ')} start with द.`, `${NA_WORDS.join(', ')} न से शुरू होते हैं। ${DA_WORDS.join(', ')} द से।`),
      d => {
        ([NA_WORDS, DA_WORDS] as const).forEach((words, col) => {
          const x = 84 + col * 152;
          letterTile(d, [x, 26], col === 0 ? 'न' : 'द', { side: 34 });
          words.forEach((w, i) => {
            const y = 74 + i * 58;
            WORD_PICS[w]?.(d, [x - 46, y]);
            blocks(d, [x + 26, y], w, { w: 26, h: 30, size: 16, mark: [0], at: d.t + 0.2 });
            d.after(0.5);
          });
        });
      },
      ['boat', 'door'],
      {
        question: b('Which word starts with द?', 'कौन-सा शब्द द से शुरू होता है?'),
        options: [hi(nth(DA_WORDS, 0)), hi(nth(NA_WORDS, 0)), hi(nth(NA_WORDS, 1))],
        answer: 0,
        why: b(`${nth(DA_WORDS, 0)} = ${akshars(nth(DA_WORDS, 0)).join(' + ')}. It starts with द.`, `${nth(DA_WORDS, 0)} = ${akshars(nth(DA_WORDS, 0)).join(' + ')}। यह द से शुरू होता है।`),
      },
    ),
  ],
};

/** Pictures of the words made from the grid. */
const MADE_PICS: ((d: Draw, at: Pt) => void)[] = [
  (d, at) => glyph(d, padlock, { at, size: 20 }),
  (d, at) => glyph(d, key, { at, size: 20 }),
  (d, [x, y]) => thing(d, 'house', { at: [x, y + 20], size: 20 }),
  (d, at) => glyph(d, bus, { at, size: 20 }),
  (d, at) => glyph(d, betelLeaf, { at, size: 18 }),
];

/** One row: the letters and signs joined with “+”, then “=” and the word, with its picture on the left. */
function joinRow(d: Draw, y: number, i: number) {
  const parts = nth(MADE, i);
  nth(MADE_PICS, i)(d, [40, y]);
  const x0 = 84;
  parts.forEach((p, k) => {
    card(d, [x0 + k * 40, y], 28, 30, /^[\u093E-\u094C]$/.test(p) ? `\u25CC${p}` : p, { size: 17 });
    if (k < parts.length - 1) {
      lab(d, [x0 + k * 40 + 20, y + 6], '+', { size: 14 });
    }
  });
  const xe = x0 + parts.length * 40 - 14;
  lab(d, [xe, y + 6], '=', { size: 16 });
  card(d, [xe + 42, y], 60, 32, nth(MADE_WORDS, i), { size: 19, mark: true, at: d.t + 0.4 });
}

const makeWords: Lesson = {
  id: 'c2-hindi-ch1-make-words',
  section: 'words',
  title: b('Letters and signs make words', 'वर्ण और मात्रा से शब्द'),
  steps: [
    step(
      'grid',
      b('Look at the letters and the signs (मात्रा). Join them to make words.', 'वर्ण और मात्राएँ देखो। इन्हें जोड़कर शब्द बनाओ।'),
      d => {
        GRID.forEach((row, r) =>
          row.forEach((c, k) => {
            const isSign = /[\u093E-\u094C]/.test(c);
            card(d, [60 + k * 40, 60 + r * 48], 36, 40, isSign ? `\u25CC${c}` : c, { size: 22, mark: isSign, at: d.t + (r * 6 + k) * 0.08 });
          }),
        );
        d.after(1.8);
        lab(d, [140, 214], b('letters', 'वर्ण'), { size: 15 });
        lab(d, [260, 214], b('signs', 'मात्राएँ'), { size: 15 });
      },
      ['letter'],
    ),
    step(
      'lock-key',
      b(`${MADE[0].join(' + ')} = ${MADE_WORDS[0]} (lock). ${MADE[1].join(' + ')} = ${MADE_WORDS[1]} (key).`, `${MADE[0].join(' + ')} = ${MADE_WORDS[0]}। ${MADE[1].join(' + ')} = ${MADE_WORDS[1]}।`),
      d => {
        joinRow(d, 70, 0);
        d.after(1);
        joinRow(d, 160, 1);
      },
      ['lock', 'key'],
    ),
    step(
      'more',
      b(`${MADE_WORDS[2]} (house), ${MADE_WORDS[3]} (bus), ${MADE_WORDS[4]} (betel leaf): made from the same letters.`, `${MADE_WORDS[2]}, ${MADE_WORDS[3]}, ${MADE_WORDS[4]}: ये भी इन्हीं वर्णों से बने हैं।`),
      d => {
        [2, 3, 4].forEach((i, k) => {
          joinRow(d, 46 + k * 74, i);
          d.after(0.9);
        });
      },
      ['bus'],
      {
        question: b(`Which word do ${MADE[1].join(' + ')} make?`, `${MADE[1].join(' + ')} से कौन-सा शब्द बनता है?`),
        options: [hi(nth(MADE_WORDS, 1)), hi(nth(MADE_WORDS, 0)), hi(nth(MADE_WORDS, 3))],
        answer: 0,
        why: b(`च + ${MATRA['आ']} = चा, ब + ${MATRA['ई']} = बी: ${nth(MADE_WORDS, 1)}.`, `च + ${MATRA['आ']} = चा, ब + ${MATRA['ई']} = बी: ${nth(MADE_WORDS, 1)}।`),
      },
    ),
  ],
};

/** The vowel train: an engine and a box for each vowel, five in the top row and six below. Returns box centres. */
function vowelTrain(d: Draw, o: { show: (v: string) => boolean; fill?: string }): Pt[] {
  const centres: Pt[] = VOWELS.map((_, i) => (i < 5 ? [104 + i * 44, 60] : [50 + (i - 5) * 44, 150]) as Pt);
  // Engine: a cab, a boiler, a chimney and wheels, in front of the top row.
  d.rect([20, 56], [50, 84], { role: 'ink', stroke: 2.5 });
  d.rect([50, 36], [80, 84], { role: 'ink', stroke: 2.5 });
  d.line([32, 56], [32, 42], { role: 'ink', stroke: 3 });
  [32, 68].forEach(x => d.circle([x, 90], 7, { role: 'ink', stroke: 2.5 }));
  VOWELS.forEach((v, i) => {
    const [x, y] = nth(centres, i);
    const shown = o.show(v);
    d.rect([x - 18, y - 20], [x + 18, y + 20], { role: shown ? 'ink' : 'grid', stroke: 2, dash: !shown, at: d.t + i * 0.08 });
    [x - 10, x + 10].forEach(wx => d.circle([wx, y + 27], 4, { role: 'grid', stroke: 2, at: d.t + i * 0.08 }));
    if (shown) {
      lab(d, [x, y + 8], v, { size: 22, at: d.t + i * 0.08 });
    }
  });
  return centres;
}

const vowelTrainLesson: Lesson = {
  id: 'c2-hindi-ch1-vowel-train',
  section: 'words',
  title: b('The vowel train', 'स्वरों की रेल'),
  steps: [
    step(
      'train',
      b(`The vowels (स्वर) ride the train in this order: ${VOWELS.join(' ')}.`, `स्वर इसी क्रम में रेल में बैठे हैं: ${VOWELS.join(' ')}।`),
      d => {
        vowelTrain(d, { show: () => true });
      },
      ['vowel', 'train'],
    ),
    step(
      'missing',
      b(`Some boxes are empty. Which vowel comes after इ? It is ${nextVowel('इ')}.`, `कुछ डिब्बे खाली हैं। इ के बाद कौन-सा स्वर आता है? ${nextVowel('इ')}।`),
      d => {
        const centres = vowelTrain(d, { show: v => (SHOWN_VOWELS as readonly string[]).includes(v) });
        d.after(1.4);
        const i = VOWELS.indexOf('ई');
        const [x, y] = nth(centres, i);
        lab(d, [x, y + 8], 'ई', { size: 22, role: 'accent' });
        d.rect([x - 21, y - 23], [x + 21, y + 23], { role: 'accent', stroke: 3 });
        tick(d, [x, y - 34], 9);
      },
      ['vowel'],
      {
        question: b('Which vowel comes after ए?', 'ए के बाद कौन-सा स्वर आता है?'),
        options: [hi(nextVowel('ए')), hi('ओ'), hi('ई')],
        answer: 0,
        why: b(`The train goes ए, ${nextVowel('ए')}, ओ, औ.`, `रेल में क्रम है: ए, ${nextVowel('ए')}, ओ, औ।`),
      },
    ),
  ],
};

/** Pictures of the bindi words. */
const BINDI_PICS: ((d: Draw, at: Pt) => void)[] = [
  (d, at) => glyph(d, conch, { at, size: 20 }),
  (d, at) => thing(d, 'kite', { at, size: 20 }),
  (d, at) => glyph(d, monkey, { at, size: 20 }),
  (d, [x, y]) => glyph(d, temple, { at: [x, y + 20], size: 20, standing: true }),
  (d, at) => glyph(d, grapes, { at, size: 20 }),
];

/** One row: the word without its bindi, an arrow, the word with it (the bindi’s akshar marked), and a picture. */
function bindiRow(d: Draw, y: number, i: number) {
  const w = nth(BINDI_WORDS, i);
  const word = nth(WITH_BINDI, i);
  blocks(d, [74, y], w.plain, { w: 30, h: 32, size: 18 });
  d.after(0.3);
  arrow(d, [126, y], [150, y], { role: 'accent', stroke: 2.5 });
  blocks(d, [200, y], word, { w: 30, h: 32, size: 18, mark: partsWith(word, BINDI) });
  nth(BINDI_PICS, i)(d, [280, y]);
}

const bindi: Lesson = {
  id: 'c2-hindi-ch1-bindi',
  section: 'words',
  title: b('The dot on top: अनुस्वार', 'ऊपर की बिंदी: अनुस्वार'),
  steps: [
    step(
      'intezar',
      b('The story has the word इंतज़ार. The dot on top of इ is a bindi (अनुस्वार).', 'कहानी में ‘इंतज़ार’ शब्द आया है। इ के ऊपर लगी बिंदी अनुस्वार है।'),
      d => {
        blocks(d, [160, 60], 'इतज़ार', { w: 48, h: 48, size: 26 });
        d.after(0.6);
        arrow(d, [160, 94], [160, 124], { role: 'accent', stroke: 3 });
        d.after(0.3);
        blocks(d, [160, 160], 'इंतज़ार', { w: 48, h: 48, size: 26, mark: [0] });
      },
      ['dot', 'bindi', 'wait'],
    ),
    step(
      'shankh',
      b(`${BINDI_WORDS[0].plain} + bindi = ${WITH_BINDI[0]} (conch). ${BINDI_WORDS[1].plain} + bindi = ${WITH_BINDI[1]} (kite).`, `${BINDI_WORDS[0].plain} पर बिंदी लगी: ${WITH_BINDI[0]}। ${BINDI_WORDS[1].plain} पर बिंदी लगी: ${WITH_BINDI[1]}।`),
      d => {
        bindiRow(d, 70, 0);
        d.after(0.8);
        bindiRow(d, 160, 1);
      },
      ['bindi', 'kite'],
    ),
    step(
      'more',
      b(`More: ${[2, 3, 4].map(i => `${nth(BINDI_WORDS, i).plain} → ${nth(WITH_BINDI, i)}`).join(', ')}.`, `और शब्द: ${[2, 3, 4].map(i => `${nth(BINDI_WORDS, i).plain} → ${nth(WITH_BINDI, i)}`).join(', ')}।`),
      d => {
        [2, 3, 4].forEach((i, k) => {
          bindiRow(d, 44 + k * 74, i);
          d.after(0.8);
        });
      },
      ['monkey', 'temple', 'grapes'],
      {
        question: b(`Put a bindi on ${BINDI_WORDS[2].plain}. Which word is it?`, `${BINDI_WORDS[2].plain} पर बिंदी लगाओ। कौन-सा शब्द बना?`),
        options: [hi(nth(WITH_BINDI, 2)), hi(withBindi(BINDI_WORDS[2].plain, 1)), hi(withBindi(BINDI_WORDS[2].plain, 2))],
        answer: 0,
        why: b(`The bindi sits on ब: ${nth(WITH_BINDI, 2)}.`, `बिंदी ब के ऊपर लगती है: ${nth(WITH_BINDI, 2)}।`),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 1,
  topicId: 'class2.hindi.1',
  title: chapterTitle(2, 'hindi', 1),
  sections: [
    { id: 'poster', title: b('Picture talk: Family', 'चित्र और बातचीत: परिवार'), ref: '1' },
    { id: 'story', title: b('Story: Neema’s Grandmother', 'कहानी: नीमा की दादी'), ref: '1' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '1' },
  ],
  lessons: [dayOut, comesHome, dadiWaits, sitAWhile, playTime, naDa, makeWords, vowelTrainLesson, bindi],
};

/** For the games: the first letter of each न and द word, checked in the test. */
export const FIRST_LETTERS = [...NA_WORDS, ...DA_WORDS].map(firstLetter);
