/**
 * Picture lessons for Class 3 Hindi, chapter 11: A Magic Box (एक जादुई पिटारा). Book: Veena, chve111.pdf.
 * The silly chain poem (retold in our own words, one link per step: a box, a ball, a puppet, camels, a betel nut,
 * flour, a horse, the sky, a balloon with holes, an engine, buffaloes, grain), the numbers in it, words that end
 * alike, one and many, three games from the book's pictures, jumbled akshar blocks, and the comic about seasons.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch11-`. Test: __tests__/lineart/class3/hindi/chapter11.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, buffalo, camelStanding, coconut, engine, heap, peg, pitara, plough, riderPose, supari } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { akshars, arrow, b, blocks, bubble, card, commonEnd, endBlocks, hi, lab } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The numbers in the poem (page 94, question 2): the word, and its value computed. */
export const CAMELS = 9 * 100;
export const FLOUR_MAN = 9;
export const HOLES = 12;
export const BUFFALOES = 2;
export const GRAIN_SER = 12 * 100;
export const POEM_NUMBERS: ReadonlyArray<{ word: string; value: number }> = [
  { word: 'नौ सौ', value: CAMELS },
  { word: 'नौ', value: FLOUR_MAN },
  { word: 'बारह', value: HOLES },
  { word: 'दो', value: BUFFALOES },
  { word: 'बारह सौ', value: GRAIN_SER },
];

/** The chain of the poem: each thing, and what came out of it or happened next (our short words). */
export const CHAIN = ['पिटारा', 'गोला', 'कठपुतली', 'ऊँट', 'सुपारी', 'आटा', 'घोड़ा', 'आसमान', 'गुब्बारा', 'इंजन', 'भैंसे', 'नाज'] as const;

/** Rhyming pairs (page 94): the word, and its partner in the poem. */
export const RHYMES = [
  ['खोला', 'गोला'],
  ['खूँट', 'ऊँट'],
  ['सवारी', 'सुपारी'],
  ['सुतली', 'कठपुतली'],
] as const;

/** One and many (page 94): a word ending in ा ends in े; भैंस takes ें. */
export const pluralOf = (word: string): string => (word.endsWith('ा') ? `${word.slice(0, -1)}े` : `${word}ें`);
export const ONE_WORDS = ['गोला', 'पिटारा', 'घोड़ा', 'गुब्बारा', 'भैंस'] as const;

/** Jumbled akshar blocks (page 96), as the book prints them, and the word they make. */
export const JUMBLED: ReadonlyArray<{ mixed: readonly string[]; word: string }> = [
  { mixed: ['ड़ा', 'घो'], word: 'घोड़ा' },
  { mixed: ['चा', 'ना'], word: 'नाचा' },
  { mixed: ['रा', 'टा', 'पि'], word: 'पिटारा' },
  { mixed: ['ला', 'क', 'नि'], word: 'निकला' },
  { mixed: ['ला', 'गो'], word: 'गोला' },
  { mixed: ['श', 'का', 'आ'], word: 'आकाश' },
];

const G = 196;

/** A string puppet: a front figure hanging from a cross-bar by three strings. */
function puppet(d: Draw, at: Pt, height: number, start: number): void {
  const top = at[1] - height;
  d.line([at[0] - 40, top - 30], [at[0] + 40, top - 30], { stroke: 4, at: start });
  front(d, { at, pose: 'armsOut', look: 'girl', height, start: start + 0.3 });
  const arm = height * 0.42;
  ([
    [at[0] - arm, top + height * 0.32],
    [at[0], top + 2],
    [at[0] + arm, top + height * 0.32],
  ] as Pt[]).forEach((p, i) => d.line([at[0] - 36 + i * 36, top - 30], p, { role: 'grid', stroke: 1.5, at: start + 0.6 }));
}

/** Two buffaloes and a plough on a field: the ploughing picture. */
function ploughing(d: Draw, start: number): void {
  glyph(d, buffalo, { at: [196, G], size: 34, standing: true, start });
  glyph(d, buffalo, { at: [272, G], size: 34, standing: true, start: start + 0.3 });
  glyph(d, plough, { at: [120, G], size: 40, standing: true, start: start + 0.6 });
  d.line([150, 170], [176, 172], { stroke: 2.5, at: start + 0.6 });
  person(d, { at: [80, G], pose: 'push', look: 'adult', height: 110, start: start + 0.9 });
  ground(d);
}

const box: Lesson = {
  id: 'c3-hindi-ch11-box',
  section: 'poem',
  title: b('The box, the ball and the puppet', 'पिटारा, गोला और कठपुतली'),
  steps: [
    step(
      'open',
      b('A happy silly poem. We open a पिटारा (a big basket box). Out comes a round ball: गप्पू गोला!', 'एक मज़ेदार कविता। हमने एक पिटारा खोला। उसमें से एक गोल गोला निकला: गप्पू गोला!'),
      d => {
        glyph(d, pitara, { at: [110, 150], size: 60 });
        d.circle([210, 120], 28, { stroke: 3, role: 'primary', move: { at: 1, dur: 1, translate: [0, -30] }, at: 0.8 });
        lab(d, [210, 200], hi('गप्पू गोला'), { size: 18, at: 1.6 });
      },
      ['box', 'ball'],
    ),
    step(
      'puppet',
      b('We tie a सुतली (thin rope) to the ball. It starts to dance like a कठपुतली (a string puppet).', 'गोले पर सुतली बाँधी, तो वह कठपुतली बनकर नाचने लगा।'),
      d => {
        puppet(d, [160, 200], 120, 0);
        card(d, [262, 60], 90, 30, hi('कठपुतली'), { mark: true, at: 1.4 });
      },
      ['puppet', 'thread'],
      {
        question: b('What came out of the पिटारा first?', 'पिटारे से सबसे पहले क्या निकला?'),
        options: [b('a round ball', 'एक गोला'), b('a horse', 'एक घोड़ा'), b('an engine', 'एक इंजन')],
        answer: 0,
        why: b('The box opened and गप्पू गोला came out.', 'पिटारा खुला और गप्पू गोला निकला।'),
      },
    ),
  ],
};

const camels: Lesson = {
  id: 'c3-hindi-ch11-camels',
  section: 'poem',
  title: b(`${CAMELS} camels and a betel nut`, `${CAMELS} ऊँट और एक सुपारी`),
  steps: [
    step(
      'pegs',
      b(`The puppet drives in खूँटे (wooden stakes). Out of them come नौ सौ (${CAMELS}) camels!`, `कठपुतली ने खूँटे गाड़े। उनमें से नौ सौ (${CAMELS}) ऊँट निकले!`),
      d => {
        [50, 90].forEach((x, i) => glyph(d, peg, { at: [x, G], size: 30, standing: true, start: i * 0.3 }));
        [150, 210, 270].forEach((x, i) => glyph(d, camelStanding, { at: [x, G], size: 36, standing: true, start: 0.8 + i * 0.3 }));
        lab(d, [210, 70], b(`${CAMELS} camels`, `${CAMELS} ऊँट`), { size: 18, at: 1.8 });
        ground(d);
      },
      ['camel'],
    ),
    step(
      'ride',
      b('We ride on the camels (सवारी). On the way we find a सुपारी (a betel nut).', 'हमने ऊँटों पर सवारी की। रास्ते में एक सुपारी मिली।'),
      d => {
        glyph(d, camelStanding, { at: [110, G], size: 52, standing: true, move: { at: 0.6, dur: 1.4, translate: [40, 0] } });
        person(d, { at: [100, 124], pose: riderPose(64, 0), look: 'boy', height: 64, start: 0.3, move: { at: 0.6, dur: 1.4, translate: [40, 0] } });
        glyph(d, supari(false), { at: [262, 186], size: 12, start: 2 });
        lab(d, [262, 160], hi('सुपारी'), { size: 16, at: 2.2 });
        ground(d);
      },
      ['camel', 'ride'],
      {
        question: b('How many camels come out of the stakes?', 'खूँटों से कितने ऊँट निकले?'),
        options: [CAMELS, 9, 90].map(n => hi(String(n))),
        answer: 0,
        why: b(`नौ सौ means 9 hundreds: ${CAMELS}.`, `नौ सौ यानी 9 सौ: ${CAMELS}।`),
      },
    ),
  ],
};

const flour: Lesson = {
  id: 'c3-hindi-ch11-flour',
  section: 'poem',
  title: b('Flour, a coconut and a horse', 'आटा, नारियल और घोड़ा'),
  steps: [
    step(
      'cut',
      b(`We cut the betel nut. Out comes ${FLOUR_MAN} मन of आटा (flour)! मन is an old, big measure of weight.`, `सुपारी को काटा, तो उसमें से ${FLOUR_MAN} मन आटा निकला! मन वज़न का एक पुराना, बड़ा माप है।`),
      d => {
        glyph(d, supari(true), { at: [80, 120], size: 30 });
        arrow(d, [120, 120], [160, 140], { at: 0.8 });
        glyph(d, heap, { at: [230, G], size: 46, standing: true, start: 1 });
        lab(d, [230, 90], b(`${FLOUR_MAN} मन flour`, `${FLOUR_MAN} मन आटा`), { size: 16, at: 1.4 });
      },
      ['flour'],
    ),
    step(
      'horse',
      b('We break a नारियल (coconut) on the flour. Out jumps a घोड़ा (horse)!', 'आटे पर नारियल फोड़ा, तो उसमें से एक घोड़ा निकल पड़ा!'),
      d => {
        glyph(d, heap, { at: [80, G], size: 40, standing: true });
        glyph(d, coconut, { at: [80, 80], size: 22, move: { at: 0.6, dur: 0.6, translate: [0, 30] } });
        arrow(d, [130, 150], [170, 150], { at: 1.2 });
        animal(d, 'horse', { at: [240, G], scale: 0.8, start: 1.5 });
        lab(d, [240, 80], hi('घोड़ा'), { size: 18, at: 2 });
        ground(d);
      },
      ['coconut', 'horse'],
      {
        question: b('Where did the nine मन of flour come from?', 'नौ मन आटा किसमें से निकला?'),
        options: [b('the betel nut', 'सुपारी'), b('the coconut', 'नारियल'), b('the box', 'पिटारा')],
        answer: 0,
        why: b('They cut the betel nut and flour came out.', 'सुपारी काटी तो आटा निकला।'),
      },
    ),
  ],
};

const sky: Lesson = {
  id: 'c3-hindi-ch11-sky',
  section: 'poem',
  title: b('Up to the sky', 'आसमान तक'),
  steps: [
    step(
      'spur',
      b('We press our heels into the horse (एड़ लगाई). It takes us right up to the आसमान (sky)!', 'घोड़े को एड़ लगाई, तो वह हमें आसमान तक ले पहुँचा!'),
      d => {
        thing(d, 'cloud', { at: [80, 50], size: 26 });
        thing(d, 'cloud', { at: [250, 40], size: 22 });
        horseToSky(d);
        lab(d, [160, 226], hi('आसमान'), { size: 18, at: 2.4 });
      },
      ['horse', 'sky'],
    ),
    step(
      'balloon',
      b(`Up there we find a गुब्बारा (balloon) with ${HOLES} holes in it. Count them.`, `वहाँ एक गुब्बारा मिला, जिसमें ${HOLES} छेद थे। गिनो।`),
      d => {
        glyph(d, balloon(HOLES), { at: [160, 116], size: 90 });
        lab(d, [262, 60], hi(String(HOLES)), { size: 22, role: 'accent', at: 1 });
      },
      ['balloon'],
    ),
    step(
      'engine',
      b('At one hole there is a station. An इंजन (engine) stands at the station.', 'एक छेद पर स्टेशन था। स्टेशन पर एक इंजन खड़ा था।'),
      d => {
        d.rect([24, 130], [124, 186], { role: 'grid', stroke: 2.5 });
        d.line([24, 186], [300, 186], { stroke: 2 });
        d.line([24, 192], [300, 192], { stroke: 2 });
        glyph(d, engine, { at: [220, 148], size: 46, start: 0.6 });
        card(d, [74, 100], 96, 30, b('station', 'स्टेशन'), { at: 1.2 });
      },
      ['engine', 'station', 'train'],
      {
        question: b('How many holes did the balloon have?', 'गुब्बारे में कितने छेद थे?'),
        options: [HOLES, 2, 9].map(n => hi(String(n))),
        answer: 0,
        why: b(`The poem says बारह: ${HOLES} holes.`, `कविता कहती है बारह: ${HOLES} छेद।`),
      },
    ),
  ],
};

/** A horse with a rider galloping up into the sky (both slide up and to the right together). */
function horseToSky(d: Draw): void {
  const move = { at: 0.8, dur: 1.4, translate: [90, -60] as Pt };
  animal(d, 'horse', { at: [90, G], scale: 0.8, action: 'run', move });
  person(d, { at: [84, 158], pose: riderPose(60, 0), look: 'girl', height: 60, start: 0.4, move });
}

const field: Lesson = {
  id: 'c3-hindi-ch11-field',
  section: 'poem',
  title: b('Buffaloes, a field and grain', 'भैंसे, खेत और नाज'),
  steps: [
    step(
      'wash',
      b(`We wash the engine. Out come ${BUFFALOES} भैंसे (buffaloes)!`, `इंजन को धोया, तो उसमें से ${BUFFALOES} भैंसे निकल पड़े!`),
      d => {
        glyph(d, engine, { at: [80, 150], size: 46 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [60 + i * 20, 80 + (i % 2) * 10], size: 8, start: 0.3 + i * 0.2 }));
        glyph(d, buffalo, { at: [186, G], size: 36, standing: true, start: 1 });
        glyph(d, buffalo, { at: [268, G], size: 36, standing: true, start: 1.3 });
        ground(d);
      },
      ['buffalo', 'wash'],
    ),
    step(
      'plough',
      b('The buffaloes pull a हल (plough) to dig the field. Farmers use buffaloes, oxen or a tractor for this.', 'भैंसों से खेत जोता। किसान खेत जोतने के लिए भैंसे, बैल या ट्रैक्टर लगाते हैं।'),
      d => ploughing(d, 0),
      ['plough', 'farmer', 'buffalo'],
    ),
    step(
      'grain',
      b(`The field gives ${GRAIN_SER} सेर of नाज (grain). They eat and eat, then walk about merrily (मस्ताने)!`, `खेत में ${GRAIN_SER} सेर नाज हुआ। सब खा-खाकर मस्ती से चलने लगे!`),
      d => {
        glyph(d, heap, { at: [90, G], size: 46, standing: true });
        lab(d, [90, 90], b(`${GRAIN_SER} सेर grain`, `${GRAIN_SER} सेर नाज`), { size: 16, at: 0.6 });
        glyph(d, buffalo, { at: [230, G], size: 40, standing: true, start: 1, move: { at: 1.4, dur: 1.2, translate: [30, 0] } });
        ground(d);
      },
      ['grain'],
      {
        question: b('What did the buffaloes do in the field?', 'भैंसों ने खेत में क्या किया?'),
        options: [b('pulled the plough', 'हल खींचा'), b('flew a kite', 'पतंग उड़ाई'), b('washed the engine', 'इंजन धोया')],
        answer: 0,
        why: b('Buffaloes pull the plough to dig the field.', 'भैंसे हल खींचकर खेत जोतते हैं।'),
      },
    ),
  ],
};

/** The chain as cards with arrows, from `from` to `to` (indices into CHAIN), in rows of four. */
function chainCards(d: Draw, from: number, to: number): void {
  const part = CHAIN.slice(from, to + 1);
  part.forEach((w, i) => {
    const row = Math.floor(i / 3);
    const col = row % 2 === 0 ? i % 3 : 2 - (i % 3);
    const at: Pt = [62 + col * 98, 70 + row * 90];
    card(d, at, 84, 36, hi(w), { size: 18, at: i * 0.5 });
    const next = i + 1;
    if (next < part.length) {
      const nrow = Math.floor(next / 3);
      const ncol = nrow % 2 === 0 ? next % 3 : 2 - (next % 3);
      const to2: Pt = [62 + ncol * 98, 70 + nrow * 90];
      const a: Pt = nrow === row ? [at[0] + (ncol > col ? 43 : -43), at[1]] : [at[0], at[1] + 19];
      const z: Pt = nrow === row ? [to2[0] + (ncol > col ? -43 : 43), to2[1]] : [to2[0], to2[1] - 19];
      arrow(d, a, z, { stroke: 2, at: i * 0.5 + 0.3 });
    }
  });
}

const chain: Lesson = {
  id: 'c3-hindi-ch11-chain',
  section: 'poem',
  title: b('One thing comes out of another', 'एक से निकली दूसरी चीज़'),
  steps: [
    step(
      'first',
      b('The poem is a chain. Follow the arrows: पिटारा, गोला, कठपुतली, ऊँट, सुपारी, आटा.', 'कविता एक कड़ी जैसी है। तीर देखो: पिटारा, गोला, कठपुतली, ऊँट, सुपारी, आटा।'),
      d => chainCards(d, 0, 5),
      [],
    ),
    step(
      'second',
      b('Then: घोड़ा, आसमान, गुब्बारा, इंजन, भैंसे, नाज. Can any of this really happen? No, it is for fun!', 'फिर: घोड़ा, आसमान, गुब्बारा, इंजन, भैंसे, नाज। क्या यह सच हो सकता है? नहीं, यह मज़े के लिए है!'),
      d => chainCards(d, 6, 11),
      [],
      {
        question: b('What came out when the engine was washed?', 'इंजन धोने पर क्या निकला?'),
        options: [hi('भैंसे'), hi('ऊँट'), hi('आटा')],
        answer: 0,
        why: b('In the chain, इंजन is followed by भैंसे.', 'कड़ी में इंजन के बाद भैंसे आते हैं।'),
      },
    ),
  ],
};

const numbers: Lesson = {
  id: 'c3-hindi-ch11-numbers',
  section: 'poem',
  title: b('Numbers in the poem', 'कविता में गिनती'),
  steps: [
    step(
      'find',
      b(`The poem has ${POEM_NUMBERS.length} numbers. Each word has its number.`, `कविता में ${POEM_NUMBERS.length} गिनतियाँ आई हैं। हर शब्द की संख्या देखो।`),
      d => {
        POEM_NUMBERS.forEach((n, i) => {
          const y = 34 + i * 40;
          card(d, [110, y], 110, 32, hi(n.word), { size: 18, at: i * 0.5 });
          d.line([170, y], [200, y], { role: 'grid', stroke: 2, at: i * 0.5 + 0.2 });
          card(d, [240, y], 80, 32, hi(String(n.value)), { size: 18, mark: true, at: i * 0.5 + 0.3 });
        });
      },
      [],
    ),
    step(
      'hundreds',
      b(`सौ means 100. नौ सौ = 9 × 100 = ${CAMELS}. बारह सौ = 12 × 100 = ${GRAIN_SER}.`, `सौ यानी 100। नौ सौ = 9 × 100 = ${CAMELS}। बारह सौ = 12 × 100 = ${GRAIN_SER}।`),
      d => {
        card(d, [90, 70], 120, 40, hi('नौ सौ'), { size: 20 });
        lab(d, [230, 78], `9 × 100 = ${CAMELS}`, { size: 20, at: 0.6 });
        card(d, [90, 150], 120, 40, hi('बारह सौ'), { size: 20, at: 1.2 });
        lab(d, [230, 158], `12 × 100 = ${GRAIN_SER}`, { size: 20, at: 1.8 });
      },
      [],
      {
        question: b('How much grain did the field give, in सेर?', 'खेत में कितने सेर नाज हुआ?'),
        options: [GRAIN_SER, 12, 120].map(n => hi(String(n))),
        answer: 0,
        why: b(`बारह सौ = 12 × 100 = ${GRAIN_SER}.`, `बारह सौ = 12 × 100 = ${GRAIN_SER}।`),
      },
    ),
  ],
};

/** The pair `RHYMES[i]` as two rows of akshar blocks, the shared ending marked. */
function rhymeRows(d: Draw, pairs: ReadonlyArray<readonly [string, string]>, start: number): void {
  pairs.forEach(([a, c], k) => {
    const end = [...commonEnd(a, c)].length;
    const y = 50 + k * 100;
    blocks(d, [160, y], a, { w: 44, h: 40, size: 22, mark: endBlocks(a, end), at: start + k * 1.2 });
    blocks(d, [160, y + 44], c, { w: 44, h: 40, size: 22, mark: endBlocks(c, end), at: start + k * 1.2 + 0.5 });
  });
}

const rhymes: Lesson = {
  id: 'c3-hindi-ch11-rhymes',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'kho',
      b('खोला and गोला end alike. खूँट and ऊँट end alike. Look at the marked blocks.', 'खोला और गोला का अंत एक जैसा है। खूँट और ऊँट का भी। निशान वाले खाने देखो।'),
      d => rhymeRows(d, RHYMES.slice(0, 2), 0),
      ['rhyme'],
    ),
    step(
      'sa',
      b('सवारी ends like सुपारी. सुतली ends like कठपुतली.', 'सवारी का अंत सुपारी जैसा है। सुतली का अंत कठपुतली जैसा है।'),
      d => rhymeRows(d, RHYMES.slice(2, 4), 0),
      [],
      {
        question: b('Which word ends like सुतली?', 'कौन-सा शब्द सुतली जैसे अंत वाला है?'),
        options: [hi('कठपुतली'), hi('सुपारी'), hi('घोड़ा')],
        answer: 0,
        why: b('सुतली and कठपुतली both end in तली.', 'सुतली और कठपुतली दोनों के अंत में तली है।'),
      },
    ),
  ],
};

const oneMany: Lesson = {
  id: 'c3-hindi-ch11-one-many',
  section: 'words',
  title: b('One and many', 'एक और अनेक'),
  steps: [
    step(
      'gola',
      b(`One गोला, many ${pluralOf('गोला')}. The ा at the end becomes े.`, `एक गोला, अनेक ${pluralOf('गोला')}। अंत का ा बदलकर े हो जाता है।`),
      d => {
        d.circle([80, 110], 24, { role: 'primary', stroke: 3 });
        lab(d, [80, 170], hi('गोला'), { size: 20, at: 0.4 });
        [0, 1, 2].forEach(i => d.circle([200 + i * 40, 110 - (i % 2) * 14], 18, { role: 'primary', stroke: 3, at: 0.8 + i * 0.2 }));
        lab(d, [240, 170], hi(pluralOf('गोला')), { size: 20, at: 1.6 });
      },
      [],
    ),
    step(
      'more',
      b('More words: पिटारा, घोड़ा, गुब्बारा, भैंस. भैंस has no ा, so it takes ें.', 'और शब्द: पिटारा, घोड़ा, गुब्बारा, भैंस। भैंस के अंत में ा नहीं, इसलिए ें लगता है।'),
      d => {
        ONE_WORDS.slice(1).forEach((w, i) => {
          const y = 36 + i * 44;
          card(d, [100, y], 100, 34, hi(w), { size: 18, at: i * 0.6 });
          arrow(d, [154, y], [186, y], { role: 'grid', stroke: 2, at: i * 0.6 + 0.2 });
          card(d, [236, y], 100, 34, hi(pluralOf(w)), { size: 18, mark: true, at: i * 0.6 + 0.4 });
        });
      },
      [],
      {
        question: b('One घोड़ा. Many?', 'एक घोड़ा। अनेक?'),
        options: [hi(pluralOf('घोड़ा')), hi('घोड़ाएँ'), hi('घोड़ी')],
        answer: 0,
        why: b('घोड़ा ends in ा, so many is घोड़े.', 'घोड़ा के अंत में ा है, इसलिए अनेक होंगे घोड़े।'),
      },
    ),
  ],
};

const showGames: Lesson = {
  id: 'c3-hindi-ch11-shows',
  section: 'words',
  title: b('Three games and shows', 'तीन खेल-तमाशे'),
  steps: [
    step(
      'puppet',
      b('कठपुतली का खेल: puppets on strings dance and tell a story.', 'कठपुतली का खेल: धागों से बँधी कठपुतलियाँ नाचती हैं और कहानी दिखाती हैं।'),
      d => {
        puppet(d, [110, 200], 110, 0);
        puppet(d, [230, 200], 110, 0.6);
      },
      ['puppet'],
    ),
    step(
      'rope',
      b('रस्सी कूदना: swing a rope over your head and jump each time it comes under your feet.', 'रस्सी कूदना: रस्सी को सिर के ऊपर से घुमाओ और पैरों के नीचे आते ही कूदो।'),
      d => {
        front(d, { at: [160, 176], pose: 'armsOut', look: 'girl', height: 120 });
        d.path([[110, 81], [98, 128], [112, 176], [160, 192], [208, 176], [222, 128], [210, 81]], { role: 'accent', stroke: 3, at: 0.6 });
        ground(d);
      },
      [],
    ),
    step(
      'magic',
      b('जादूगर का खेल: a magician (जादूगर) shows tricks, like pulling things out of a box.', 'जादूगर का खेल: जादूगर करतब दिखाता है, जैसे डिब्बे में से चीज़ें निकालना।'),
      d => {
        person(d, { at: [100, G], pose: 'point', look: 'adult', height: 120 });
        d.poly([[86, 46], [116, 46], [111, 24], [91, 24]], { stroke: 3, fill: 'ink', at: 0.3 });
        glyph(d, pitara, { at: [220, 166], size: 34, start: 0.6 });
        [0, 1, 2].forEach(i => thing(d, 'star', { at: [196 + i * 24, 110 - (i % 2) * 16], size: 9, start: 1 + i * 0.3 }));
        ground(d);
      },
      ['magician', 'magic'],
      {
        question: b('In which show do figures dance on strings?', 'किस खेल में आकृतियाँ धागों पर नाचती हैं?'),
        options: [b('the puppet show', 'कठपुतली का खेल'), b('skipping rope', 'रस्सी कूदना'), b('the magic show', 'जादूगर का खेल')],
        answer: 0,
        why: b('A कठपुतली hangs from strings and dances.', 'कठपुतली धागों से लटकती है और नाचती है।'),
      },
    ),
  ],
};

const jumbled: Lesson = {
  id: 'c3-hindi-ch11-jumbled',
  section: 'words',
  title: b('Put the blocks in order', 'अक्षरों को क्रम से लगाओ'),
  steps: [
    step(
      'example',
      b('The book’s example: ड़ा and घो are mixed up. Swap them and read: घोड़ा.', 'किताब का उदाहरण: ड़ा और घो उलटे हैं। जगह बदलो और पढ़ो: घोड़ा।'),
      d => {
        const mixed = JUMBLED[0]?.mixed ?? [];
        mixed.forEach((a, i) => card(d, [130 + i * 60, 60], 54, 50, hi(a), { size: 26 }));
        arrow(d, [160, 96], [160, 128], { role: 'grid', stroke: 2, at: 0.8 });
        blocks(d, [160, 164], JUMBLED[0]?.word ?? '', { w: 60, h: 50, size: 26, mark: [0, 1], at: 1.2 });
      },
      [],
    ),
    step(
      'more',
      b('Now these: पि टा रा makes पिटारा; नि क ला makes निकला; आ का श makes आकाश (sky).', 'अब ये: पि टा रा से पिटारा; नि क ला से निकला; आ का श से आकाश।'),
      d => {
        JUMBLED.filter(j => j.mixed.length === 3).forEach((j, i) => {
          const y = 40 + i * 64;
          j.mixed.forEach((a, k) => card(d, [40 + k * 38, y], 34, 36, hi(a), { size: 18, at: i * 0.8 }));
          arrow(d, [140, y], [168, y], { stroke: 2, at: i * 0.8 + 0.3 });
          blocks(d, [236, y], j.word, { w: 40, h: 36, size: 18, mark: akshars(j.word).map((_, k) => k), at: i * 0.8 + 0.5 });
        });
      },
      [],
      {
        question: b('Put ला गो in order. Which word is it?', 'ला गो को क्रम से लगाओ। कौन-सा शब्द बना?'),
        options: [hi('गोला'), hi('लागो'), hi('गोली')],
        answer: 0,
        why: b('गो comes first, then ला: गोला.', 'पहले गो, फिर ला: गोला।'),
      },
    ),
  ],
};

const seasons: Lesson = {
  id: 'c3-hindi-ch11-seasons',
  section: 'comic',
  title: b('A comic: which season?', 'चित्रकथा: कौन-सा मौसम?'),
  steps: [
    step(
      'ask',
      b('A girl asks a boy: which season do you like, गरमी (summer) or सर्दी (winter)? He says: both!', 'एक लड़की लड़के से पूछती है: तुम्हें कौन-सा मौसम पसंद है, गरमी या सर्दी? वह कहता है: दोनों!'),
      d => {
        person(d, { at: [90, G], pose: 'point', look: 'girl', height: 110 });
        person(d, { at: [230, G], pose: 'stand', look: 'boy', height: 110, facing: 'left', start: 0.4 });
        bubble(d, [96, 40], 150, 34, b('summer or winter?', 'गरमी या सर्दी?'), [96, 74], { at: 0.8 });
        bubble(d, [236, 50], 90, 34, b('both!', 'दोनों!'), [232, 82], { at: 1.6 });
        ground(d);
      },
      ['season', 'summer', 'winter'],
    ),
    step(
      'how',
      b('How? He likes something cool in summer and something warm in winter: गरमी में सर्दी, सर्दी में गरमी!', 'कैसे? उसे गरमी में ठंडक और सर्दी में गरमाहट पसंद है: गरमी में सर्दी, सर्दी में गरमी!'),
      d => {
        d.line([160, 30], [160, 210], { role: 'grid', stroke: 2, dash: true });
        thing(d, 'sun', { at: [80, 60], size: 22 });
        thing(d, 'glass', { at: [80, 150], size: 20, start: 0.6 });
        lab(d, [80, 214], b('summer: cool drink', 'गरमी: ठंडा पानी'), { size: 14, at: 0.9 });
        thing(d, 'cloud', { at: [240, 60], size: 24, start: 1.2 });
        thing(d, 'sun', { at: [240, 150], size: 20, start: 1.6 });
        lab(d, [240, 214], b('winter: warm sun', 'सर्दी: गुनगुनी धूप'), { size: 14, at: 1.9 });
      },
      [],
      {
        question: b('Which season does the boy like?', 'लड़के को कौन-सा मौसम पसंद है?'),
        options: [b('both', 'दोनों'), b('only summer', 'सिर्फ़ गरमी'), b('only winter', 'सिर्फ़ सर्दी')],
        answer: 0,
        why: b('He says दोनों: he enjoys cool things in summer and warm things in winter.', 'वह कहता है दोनों: गरमी में ठंडक और सर्दी में गरमाहट का मज़ा।'),
      },
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 11,
  topicId: 'class3.hindi.11',
  title: chapterTitle(3, 'hindi', 11),
  sections: [
    { id: 'poem', title: b('The magic box poem', 'जादुई पिटारे की कविता'), ref: '11' },
    { id: 'words', title: b('Word play', 'खोजिए और लिखिए'), ref: '11' },
    { id: 'comic', title: b('A comic to read', 'पढ़ने के लिए चित्रकथा'), ref: '11' },
  ],
  lessons: [box, camels, flour, sky, field, chain, numbers, rhymes, oneMany, showGames, jumbled, seasons],
};

