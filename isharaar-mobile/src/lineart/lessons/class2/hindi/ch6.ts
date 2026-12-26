/**
 * Picture lessons for Class 2 Hindi, chapter 6: The Ant (चींटा). Book: Sarangi, bhsr106.pdf.
 * A play song (from एकलव्य), retold, never quoted whole: the boy ant (चींटा) is asked to bring milk and set curd, bring
 * sugarcane and make sugar, bring sugar and make sharbat, build a house and go to the market; the girl ant (चींटी)
 * comes hungry, thirsty, or hot from the sun, and is happy and full of praise. Then चींटा / चींटी (ा and ी), the
 * ant’s jobs as sentences (the book’s drawing task), and a thank-you card. Hindi words being taught stay in Hindi in
 * both fields; the English explains. Lesson ids start with `c2-hindi-ch6-`.
 * Test: __tests__/lineart/class2/hindi/chapter6.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { dalBowl, roti, sharbat, stall, sugarcane, sugarHeap } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { arrow, b, blocks, card, hi, lab, nth, shake, tick } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The two ants: चींटा (he) does the jobs, चींटी (she) comes and enjoys them. */
export const ANTS = { he: 'चींटा', she: 'चींटी' } as const;
/** What the ant brings and what he makes from it, in the song’s order. */
export const BRING_MAKE = [
  { bring: { hi: 'दूध', en: 'milk' }, make: { hi: 'दही', en: 'curd' } },
  { bring: { hi: 'गन्ना', en: 'sugarcane' }, make: { hi: 'शक्कर', en: 'sugar' } },
  { bring: { hi: 'शक्कर', en: 'sugar' }, make: { hi: 'शरबत', en: 'sharbat' } },
] as const;
/** How the girl ant comes, and what she does then. */
export const SHE_COMES = [
  { how: { hi: 'भूखी', en: 'hungry' }, does: { hi: 'खा जाएगी', en: 'eats it up' }, what: 'शक्कर' },
  { how: { hi: 'प्यासी', en: 'thirsty' }, does: { hi: 'पी जाएगी', en: 'drinks it up' }, what: 'शरबत' },
] as const;
/** The market list. */
export const MARKET = ['शक्कर', 'चावल', 'रोटी', 'पानी'] as const;
/** The ant’s jobs, in the song’s order, as the book’s drawing task writes them (“चींटे को दूध लाना है।”). */
export const JOBS = ['दूध लाना', 'दही जमाना', 'गन्ना लाना', 'शक्कर बनाना', 'शरबत बनाना', 'घर बनाना', 'बाज़ार जाना'] as const;
export const jobLine = (job: string): string => `चींटे को ${job} है।`;
/** Pairs like चींटा / चींटी: the ा word is a he, the ी word is a she. */
export const HE_SHE = [
  ['चींटा', 'चींटी'],
  ['घोड़ा', 'घोड़ी'],
  ['बकरा', 'बकरी'],
  ['लड़का', 'लड़की'],
] as const;
export const isShe = (w: string): boolean => w.endsWith('ी');

const G = 196;

/** चींटा, the boy ant. */
function chinta(d: Draw, at: Pt, o: { scale?: number; facing?: 'left' | 'right'; start?: number; move?: { at: number; dur: number; translate: Pt } } = {}) {
  animal(d, 'ant', { at, scale: o.scale ?? 2.2, facing: o.facing, start: o.start, move: o.move });
}
/** चींटी, the girl ant: the same ant with a little bow on her head. */
function chinti(d: Draw, at: Pt, o: { scale?: number; facing?: 'left' | 'right'; start?: number } = {}) {
  const s = o.scale ?? 2.2;
  animal(d, 'ant', { at, scale: s, facing: o.facing, start: o.start });
  const dir = o.facing === 'left' ? -1 : 1;
  const bow: Pt = [at[0] + dir * 14 * s, at[1] - 12 * s];
  d.path([[bow[0] - 6, bow[1] - 4], [bow[0] + 6, bow[1] + 4], [bow[0] + 6, bow[1] - 4], [bow[0] - 6, bow[1] + 4], [bow[0] - 6, bow[1] - 4]], { role: 'accent', stroke: 2.5, at: o.start });
}

/** One “bring → make” row: the thing brought, an arrow, the thing made. */
function bringMake(d: Draw, from: Glyph | null, to: Glyph, i: number, o: { fromThing?: 'glass' } = {}) {
  const pair = nth(BRING_MAKE, i);
  chinta(d, [36, 150], { scale: 1.4 });
  if (o.fromThing) thing(d, o.fromThing, { at: [118, 120], size: 30 });
  else if (from) glyph(d, from, { at: [118, 150], size: 40, standing: true });
  lab(d, [118, 210], hi(pair.bring.hi), { size: 18 });
  d.after(0.6);
  arrow(d, [160, 120], [196, 120], { role: 'accent', stroke: 2.5 });
  glyph(d, to, { at: [250, 120], size: 40 });
  lab(d, [250, 210], hi(pair.make.hi), { size: 18 });
}

const bringMakeLesson: Lesson = {
  id: 'c2-hindi-ch6-bring-make',
  section: 'song',
  title: b('Ant, bring it and make it!', 'चींटा-चींटा ला और बना!'),
  steps: [
    step(
      'milk-curd',
      b(`The song asks the ant: bring ${BRING_MAKE[0].bring.en} and set it into tasty sweet-and-sour curd (दही).`, `गीत चींटे से कहता है: दूध ला और उससे बढ़िया खट्टा-मीठा दही जमा।`),
      d => bringMake(d, null, dalBowl, 0, { fromThing: 'glass' }),
      ['ant', 'milk', 'curd'],
    ),
    step(
      'cane-sugar',
      b(`Bring ${BRING_MAKE[1].bring.en} (गन्ना) and make ${BRING_MAKE[1].make.en} (शक्कर).`, 'गन्ना ला और उससे शक्कर बना।'),
      d => bringMake(d, sugarcane, sugarHeap, 1),
      ['sugar'],
    ),
    step(
      'sugar-sharbat',
      b(`Bring ${BRING_MAKE[2].bring.en} and make a sweet drink, शरबत.`, 'शक्कर ला और उससे मीठा शरबत बना।'),
      d => bringMake(d, sugarHeap, sharbat, 2),
      ['sugar', 'drink', 'juice'],
      {
        question: b('What does the ant make from sugarcane?', 'चींटा गन्ने से क्या बनाता है?'),
        options: [hi(BRING_MAKE[1].make.hi), hi('दही'), hi('रोटी')],
        answer: 0,
        why: b('Sugarcane gives sugar (शक्कर).', 'गन्ने से शक्कर बनती है।'),
      },
    ),
  ],
};

const hungryThirsty: Lesson = {
  id: 'c2-hindi-ch6-hungry-thirsty',
  section: 'song',
  title: b('Hungry and thirsty चींटी', 'भूखी-प्यासी चींटी'),
  steps: [
    step(
      'hungry',
      b(`${ANTS.she} (the girl ant) will come ${SHE_COMES[0].how.en} and quickly eat the sugar.`, `${ANTS.she} ${SHE_COMES[0].how.hi} आएगी और झटपट शक्कर ${SHE_COMES[0].does.hi}।`),
      d => {
        glyph(d, sugarHeap, { at: [200, 150], size: 50 });
        d.after(0.4);
        chinti(d, [80, 170], { start: d.t });
        d.after(0.4);
        lab(d, [80, 100], hi(SHE_COMES[0].how.hi), { size: 18 });
        shake(d, [200, 130], { r: 30 });
      },
      ['ant', 'hungry', 'quickly'],
    ),
    step(
      'thirsty',
      b(`She will come ${SHE_COMES[1].how.en} and quickly drink the sharbat.`, `वह ${SHE_COMES[1].how.hi} आएगी और झटपट शरबत ${SHE_COMES[1].does.hi}।`),
      d => {
        glyph(d, sharbat, { at: [210, 130], size: 50 });
        d.after(0.4);
        chinti(d, [80, 170], { start: d.t });
        d.after(0.4);
        lab(d, [80, 100], hi(SHE_COMES[1].how.hi), { size: 18 });
      },
      ['thirsty', 'drink'],
      {
        question: b('When चींटी is thirsty, what does she drink?', 'प्यासी चींटी क्या पीती है?'),
        options: [hi(SHE_COMES[1].what), hi('दूध'), hi('चाय')],
        answer: 0,
        why: b('The sharbat the ant made.', 'चींटे का बनाया शरबत।'),
      },
    ),
  ],
};

const house: Lesson = {
  id: 'c2-hindi-ch6-house',
  section: 'song',
  title: b('A house for चींटी', 'चींटी के लिए घर'),
  steps: [
    step(
      'build',
      b('Ant, build a house!', 'चींटा-चींटा घर बना!'),
      d => {
        chinta(d, [70, 186], { scale: 1.8 });
        d.after(0.4);
        thing(d, 'hut', { at: [210, G], size: 56 });
        ground(d);
      },
      ['ant'],
    ),
    step(
      'from-sun',
      b(`${ANTS.she} comes in from the hot sun. She sees the house, is happy, and stays.`, `${ANTS.she} धूप से आएगी। घर देखकर खुश हो जाएगी और रुक जाएगी।`),
      d => {
        thing(d, 'sun', { at: [50, 50], size: 30 });
        thing(d, 'hut', { at: [230, G], size: 56 });
        d.after(0.4);
        chinti(d, [120, 186], { scale: 1.8, start: d.t });
        d.after(0.5);
        heart(d, [150, 120], 12, { role: 'accent', stroke: 2.5 });
        ground(d);
      },
      ['sun', 'hot', 'happy'],
      {
        question: b('Why is चींटी happy?', 'चींटी खुश क्यों हो जाती है?'),
        options: [b('She sees the new house', 'नया घर देखकर'), b('It starts to rain', 'बारिश होने से')],
        answer: 0,
        why: b('She comes from the hot sun and finds a house.', 'धूप से आकर उसे घर मिल जाता है।'),
      },
    ),
  ],
};

/** The market list, each with a small picture. */
function marketList(d: Draw) {
  const pics: Array<(at: Pt) => void> = [
    at => glyph(d, sugarHeap, { at, size: 22 }),
    at => {
      thing(d, 'bowl', { at, size: 20 });
      [-8, 0, 8, -4, 4].forEach((dx, k) => d.circle([at[0] + dx, at[1] - 6 - (k > 2 ? 5 : 0)], 2, { role: 'accent', stroke: 1.5 }));
    },
    at => glyph(d, roti, { at, size: 22 }),
    at => thing(d, 'bottle', { at, size: 20 }),
  ];
  MARKET.forEach((w, i) => {
    const x = 50 + i * 74;
    pics[i]?.([x, 92]);
    lab(d, [x, 146], w, { size: 17 });
    d.after(0.3);
  });
}

const market: Lesson = {
  id: 'c2-hindi-ch6-market',
  section: 'song',
  title: b('Off to the market', 'बाज़ार जा'),
  steps: [
    step(
      'list',
      b(`Ant, go to the market! Bring sugar, rice, roti and water: ${MARKET.join(', ')}.`, `चींटा-चींटा बाज़ार जा! ${MARKET.join(', ')} ला।`),
      d => {
        d.rect([14, 50], [306, 170], { role: 'grid', stroke: 2 });
        marketList(d);
      },
      ['market', 'sugar', 'rice', 'water'],
    ),
    step(
      'quick',
      b('Go quickly, come back quickly!', 'झटपट जा, झटपट आ!'),
      d => {
        glyph(d, stall, { at: [260, G], size: 50, standing: true });
        thing(d, 'hut', { at: [50, G], size: 40 });
        d.after(0.4);
        chinta(d, [120, 186], { scale: 1.4, move: { at: d.t, dur: 1, translate: [50, 0] } });
        d.after(1);
        arrow(d, [106, 112], [200, 112], { role: 'accent', stroke: 2.5 });
        arrow(d, [200, 132], [106, 132], { role: 'accent', stroke: 2.5, at: d.t + 0.4 });
        ground(d);
      },
      ['go', 'come', 'quickly'],
    ),
    step(
      'praise',
      b(`When ${ANTS.she} comes home, she is happy and sings his praises.`, `${ANTS.she} जब घर आएगी, खुश हो जाएगी और चींटे के गुण गाएगी।`),
      d => {
        thing(d, 'hut', { at: [70, G], size: 50 });
        chinta(d, [160, 186], { scale: 1.8 });
        chinti(d, [250, 186], { scale: 1.8, facing: 'left' });
        d.after(0.5);
        [[200, 110], [226, 92], [176, 92]].forEach(([x = 0, y = 0], i) => heart(d, [x, y], 9, { role: 'accent', stroke: 2.5, at: d.t + i * 0.2 }));
        ground(d);
      },
      ['happy', 'praise'],
      {
        question: b('Which is on the market list?', 'बाज़ार से क्या लाना है?'),
        options: [hi(nth(MARKET, 1)), hi('आइसक्रीम'), hi('पतंग')],
        answer: 0,
        why: b(`The list: ${MARKET.join(', ')}.`, `${MARKET.join(', ')} लाना है।`),
      },
    ),
  ],
};

const heShe: Lesson = {
  id: 'c2-hindi-ch6-chinta-chinti',
  section: 'words',
  title: b('चींटा or चींटी?', 'चींटा या चींटी?'),
  steps: [
    step(
      'ants',
      b(`${ANTS.he} ends with ा: a he. ${ANTS.she} ends with ी: a she.`, `${ANTS.he} के अंत में ा है। ${ANTS.she} के अंत में ी है।`),
      d => {
        chinta(d, [80, 100], { scale: 1.8 });
        chinti(d, [240, 100], { scale: 1.8, facing: 'left' });
        d.after(0.5);
        blocks(d, [80, 180], ANTS.he, { w: 44, h: 42, size: 20, mark: [1] });
        blocks(d, [240, 180], ANTS.she, { w: 44, h: 42, size: 20, mark: [1] });
      },
      ['ant'],
    ),
    step(
      'more',
      b('More pairs like this: घोड़ा / घोड़ी, बकरा / बकरी, लड़का / लड़की.', 'ऐसी और जोड़ियाँ: घोड़ा / घोड़ी, बकरा / बकरी, लड़का / लड़की।'),
      d => {
        HE_SHE.slice(1).forEach(([he, she], i) => {
          const y = 56 + i * 64;
          card(d, [96, y], 100, 42, he, { size: 18, at: d.t + i * 0.4 });
          card(d, [224, y], 100, 42, she, { size: 18, mark: true, at: d.t + i * 0.4 + 0.2 });
        });
        lab(d, [96, 230], b('he (ा)', 'ा वाले'), { size: 14, role: 'grid' });
        lab(d, [224, 230], b('she (ी)', 'ी वाले'), { size: 14, role: 'grid' });
      },
      ['same', 'different'],
      {
        question: b('Which one is the girl ant?', 'इनमें से मादा चींटी कौन-सी है?'),
        options: [hi(ANTS.she), hi(ANTS.he)],
        answer: 0,
        why: b(`${ANTS.she} ends with ी.`, `${ANTS.she} के अंत में ी है।`),
      },
    ),
  ],
};

/** A job line with a small picture to its left. */
function jobRow(d: Draw, y: number, job: string, pic: (at: Pt) => void) {
  pic([40, y]);
  card(d, [186, y], 230, 40, jobLine(job), { size: 16 });
  d.after(0.5);
}

const jobs: Lesson = {
  id: 'c2-hindi-ch6-jobs',
  section: 'words',
  title: b('The ant’s jobs', 'चींटे के काम'),
  steps: [
    step(
      'first-jobs',
      b(`Say each job as a sentence: ${jobLine(nth(JOBS, 0))}`, `हर काम को वाक्य में लिखो: ${jobLine(nth(JOBS, 0))}`),
      d => {
        jobRow(d, 50, nth(JOBS, 0), at => thing(d, 'glass', { at, size: 18 }));
        jobRow(d, 120, nth(JOBS, 2), at => glyph(d, sugarcane, { at: [at[0], at[1] + 24], size: 26, standing: true }));
        jobRow(d, 190, nth(JOBS, 4), at => glyph(d, sharbat, { at, size: 22 }));
      },
      ['ant', 'milk'],
    ),
    step(
      'more-jobs',
      b(`More jobs: ${jobLine(nth(JOBS, 5))} ${jobLine(nth(JOBS, 6))}`, `और काम: ${jobLine(nth(JOBS, 5))} ${jobLine(nth(JOBS, 6))}`),
      d => {
        jobRow(d, 70, nth(JOBS, 5), at => thing(d, 'hut', { at: [at[0], at[1] + 22], size: 22 }));
        jobRow(d, 160, nth(JOBS, 6), at => glyph(d, stall, { at, size: 22 }));
      },
      ['market'],
      {
        question: b('Which is one of the ant’s jobs?', 'इनमें से चींटे का काम कौन-सा है?'),
        options: [hi(jobLine(nth(JOBS, 1))), hi('चींटे को पतंग उड़ानी है।'), hi('चींटे को सोना है।')],
        answer: 0,
        why: b('The song asks him to set curd.', 'गीत में चींटे से दही जमाने को कहा गया है।'),
      },
    ),
  ],
};

const thankYou: Lesson = {
  id: 'c2-hindi-ch6-thank-you',
  section: 'words',
  title: b('Make a thank-you card', 'धन्यवाद कार्ड बनाओ'),
  steps: [
    step(
      'card',
      b('चींटी thanks चींटा with praise. You can make a thank-you card (धन्यवाद कार्ड) for someone.', 'चींटी ने चींटे के गुण गाए। तुम भी किसी के लिए धन्यवाद कार्ड बना सकते हो।'),
      d => {
        d.path([[70, 50], [160, 40], [160, 200], [70, 210], [70, 50]], { role: 'ink', stroke: 3 });
        d.path([[160, 40], [250, 50], [250, 210], [160, 200]], { role: 'ink', stroke: 3 });
        d.after(0.5);
        heart(d, [115, 110], 20, { role: 'accent', stroke: 3 });
        lab(d, [205, 110], hi('धन्यवाद'), { size: 20 });
      },
      ['card', 'thank you'],
    ),
    step(
      'why',
      b('Write why you are saying thank you: “धन्यवाद माँ, मेरे लिए खाना बनाने के लिए!”', 'लिखो कि तुम धन्यवाद क्यों कह रहे हो: “धन्यवाद माँ, मेरे लिए खाना बनाने के लिए!”'),
      d => {
        person(d, { at: [60, G], pose: 'hold', look: 'girl', height: 86 });
        person(d, { at: [270, G], pose: 'stand', look: 'woman', height: 116, facing: 'left' });
        d.after(0.4);
        card(d, [160, 80], 150, 60, hi('धन्यवाद माँ!'), { size: 18, mark: true });
        heart(d, [160, 134], 10, { role: 'accent', stroke: 2.5 });
        tick(d, [210, 150], 9);
        ground(d);
      },
      ['thank you', 'mother', 'food'],
      {
        question: b('What do we write on a thank-you card?', 'धन्यवाद कार्ड पर क्या लिखते हैं?'),
        options: [hi('धन्यवाद'), hi('नमस्ते'), hi('अलविदा')],
        answer: 0,
        why: b('धन्यवाद means thank you.', 'धन्यवाद कहकर हम किसी का शुक्रिया करते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 6,
  topicId: 'class2.hindi.6',
  title: chapterTitle(2, 'hindi', 6),
  sections: [
    { id: 'song', title: b('Play song: The Ant', 'खेल गीत: चींटा'), ref: '6' },
    { id: 'words', title: b('Words, jobs and a card', 'शब्द, काम और कार्ड'), ref: '6' },
  ],
  lessons: [bringMakeLesson, hungryThirsty, house, market, heShe, jobs, thankYou],
};
