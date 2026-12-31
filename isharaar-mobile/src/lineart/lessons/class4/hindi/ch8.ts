/**
 * Picture lessons for Class 4 Hindi, chapter 8: Colours of Onam (ओणम के रंग). Book: Veena, dhve108.pdf.
 * The essay retold in our own words: the boat race, the flower rangoli, Kerala's harvest season, the story of
 * Mahabali and Vamana, the folk song's picture of a fair kingdom, the Onam day and its games; then words (doubled
 * describing words, विशेषण, three action words, words that read the same both ways) and India's dances and
 * harvest festivals.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch8-`. Test: __tests__/lineart/class4/hindi/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { king, palm, papad, paddy, pookkalam, shirt, snakeBoat, swing, tallLamp, umbrella } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { akshars, arrow, b, blocks, bubble, card, cross, hi, lab, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { bonfire, crown, pongalPot } from '@/lineart/gen/social/ch7-9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The three worlds of Mahabali's kingdom, top to bottom (page 92). */
export const WORLDS = ['स्वर्ग', 'पृथ्वी', 'पाताल'] as const;
/** Vamana asked for three steps of land; two steps covered all three worlds, so none was left for the third. */
export const STEPS_ASKED = 3;
export const STEPS_TAKEN = 2;
export const STEPS_LEFT = STEPS_ASKED - STEPS_TAKEN;
/** Mahabali visits once a year: one month of twelve (Onam falls in श्रावण). */
export const MONTHS = 12;
export const VISITS_A_YEAR = 1;
/** Where Onam sits in our twelve-box year picture (श्रावण falls around August). */
export const ONAM_MONTH = 7;
/** Mahabali goes back to पाताल on the third day after तिरुवोणम; the courtyard art stays until then. */
export const DAYS_HE_STAYS = 3;

/** The Onam feast, as the essay lists it (page 94). */
export const FEAST = [
  { word: 'चावल', en: 'rice' },
  { word: 'सब्ज़ियाँ', en: 'vegetables' },
  { word: 'खीर', en: 'kheer' },
  { word: 'पापड़', en: 'papad' },
  { word: 'फल', en: 'fruits' },
] as const;

/** What the folk song says was never found in Mahabali's kingdom (page 93), in our own short words. */
export const NEVER_IN_HIS_KINGDOM = [
  { word: 'गरीबी', en: 'poverty' },
  { word: 'चोरी-डाका', en: 'robbery' },
  { word: 'धोखा', en: 'cheating' },
  { word: 'झूठ', en: 'lies' },
  { word: 'जाली तराजू', en: 'false scales' },
] as const;

/** A describing word said twice (page 101): हल्की → हल्की-हल्की. */
export const doubled = (word: string): string => `${word}-${word}`;
export const DOUBLES = ['हल्की', 'ऊँचे', 'नन्हे', 'ठंडी'] as const;

/** Describing words (विशेषण) from the essay with the naming word each one describes. */
export const DESCRIBING = [
  ['सफ़ेद', 'फूल'],
  ['ठंडी', 'हवा'],
  ['स्वादिष्ट', 'फल'],
  ['निर्मल', 'जल'],
  ['नए', 'कपड़े'],
] as const;

/** Our own sentences for the three action words of page 102. */
export const ACTION_SENTENCES = [
  { word: 'चमकना', en: 'to shine', sentence: 'रात को तारे चमकते हैं।' },
  { word: 'मँडराना', en: 'to hover', sentence: 'तितली फूल पर मँडराती है।' },
  { word: 'थमना', en: 'to stop', sentence: 'बारिश थम गई, चलो खेलें।' },
] as const;

/** A word read backwards, akshar by akshar: मलयालम → मलयालम, कमल → लमक. */
export const backwards = (word: string): string => akshars(word).reverse().join('');
export const readsBothWays = (word: string): boolean => backwards(word) === word;
/** Words that read the same both ways (page 102 gives the first three) and some that do not. */
export const BOTH_WAYS = ['मलयालम', 'सरस', 'जहाज', 'नयन', 'कनक', 'नवजीवन'] as const;
export const ONE_WAY = ['कमल', 'नमक', 'केरल', 'ओणम'] as const;

/** Dances of India from the page 98-99 pictures, with the state each comes from. */
export const DANCES = [
  { name: 'कथकली', state: 'केरल', classical: true },
  { name: 'मोहिनीअट्टम', state: 'केरल', classical: true },
  { name: 'भरतनाट्यम', state: 'तमिलनाडु', classical: true },
  { name: 'कुचिपुड़ी', state: 'आंध्र प्रदेश', classical: true },
  { name: 'ओडिसी', state: 'ओडिशा', classical: true },
  { name: 'कथक', state: 'उत्तर प्रदेश', classical: true },
  { name: 'बिहू', state: 'असम', classical: false },
  { name: 'भांगड़ा', state: 'पंजाब', classical: false },
  { name: 'गरबा', state: 'गुजरात', classical: false },
  { name: 'लावणी', state: 'महाराष्ट्र', classical: false },
  { name: 'कालबेलिया', state: 'राजस्थान', classical: false },
] as const;

/** Harvest festivals of page 100 and the state each belongs to. */
export const HARVEST_FESTIVALS = [
  { name: 'ओणम', state: 'केरल' },
  { name: 'लोहड़ी', state: 'पंजाब' },
  { name: 'पोंगल', state: 'तमिलनाडु' },
  { name: 'बिहू', state: 'असम' },
  { name: 'छठ', state: 'बिहार' },
  { name: 'फूलदेई', state: 'उत्तराखंड' },
  { name: 'साङकेन', state: 'अरुणाचल प्रदेश' },
] as const;

const G = 200;
const danceOf = (name: string) => nth(DANCES.filter(x => x.name === name), 0);
const festivalOf = (name: string) => nth(HARVEST_FESTIVALS.filter(x => x.name === name), 0);

/** Wavy water lines across the picture between y0 and y1. */
function water(d: Draw, y0: number, y1: number, o: { at?: number; x0?: number; x1?: number } = {}): void {
  const { x0 = 10, x1 = 310 } = o;
  const rows = Math.max(2, Math.round((y1 - y0) / 14));
  Array.from({ length: rows }, (_, r) => y0 + ((y1 - y0) * r) / (rows - 1)).forEach((y, r) =>
    d.path(
      Array.from({ length: Math.round((x1 - x0) / 16) + 1 }, (_, k) => [x0 + k * 16, y + (k % 2 ? 3 : -3)] as Pt),
      { role: 'primary', stroke: r === 0 ? 2.5 : 1.5, at: o.at },
    ),
  );
}

/** A small crowd: a row of little people seen from the front. */
function crowd(d: Draw, y: number, xsAt: readonly number[], start: number): void {
  xsAt.forEach((x, i) => front(d, { at: [x, y], height: 38, look: i % 2 ? 'girl' : 'boy', pose: i % 3 ? 'stand' : 'armsUp', start: start + i * 0.08 }));
}

/** Vamana: a short boy-sage holding an umbrella. */
function vamana(d: Draw, at: Pt, o: { height?: number; start?: number; facing?: 'left' | 'right'; dash?: boolean; hideAt?: number } = {}): void {
  const h = o.height ?? 62;
  const start = o.start ?? d.t;
  const side = o.facing === 'left' ? -1 : 1;
  person(d, { at, pose: 'hold', look: 'boy', height: h, facing: o.facing, start, dash: o.dash, hideAt: o.hideAt });
  glyph(d, umbrella, { at: [at[0] + side * h * 0.22, at[1] - h * 1.02], size: h * 0.34, start: start + 0.3, dash: o.dash, hideAt: o.hideAt });
}

/** A statue of a king on a block (the decorated idols of Vishnu and Mahabali). */
function idol(d: Draw, at: Pt, start: number): void {
  d.rect([at[0] - 22, at[1] - 16], [at[0] + 22, at[1]], { stroke: 2.5, at: start });
  front(d, { at: [at[0], at[1] - 16], height: 100, pose: 'namaste', start: start + 0.1 });
  glyph(d, crown, { at: [at[0], at[1] - 16 - 104], size: 9, start: start + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// The festival.

const boatRace: Lesson = {
  id: 'c4-hindi-ch8-boat-race',
  section: 'festival',
  title: b('The boat race', 'नौका-दौड़'),
  steps: [
    step(
      'boats',
      b('Look: long boats race on the river at आरन्मुला in Kerala. This boat race (नौका-दौड़) is part of the Onam festival.', 'देखो: केरल के आरन्मुला में नदी पर लंबी नावें दौड़ रही हैं। यह नौका-दौड़ ओणम के त्योहार का हिस्सा है।'),
      d => {
        water(d, 150, 212);
        glyph(d, snakeBoat, { at: [100, 142], size: 62, start: 0.2, move: { at: 0.8, dur: 2, translate: [40, 0] } });
        glyph(d, snakeBoat, { at: [130, 192], size: 62, start: 0.4, move: { at: 0.8, dur: 2, translate: [70, 0] } });
        thing(d, 'sun', { at: [270, 40], size: 20, start: 0.2 });
      },
      ['onam', 'boat', 'race', 'river'],
    ),
    step(
      'crowd',
      b('Thousands of people gather on the banks to watch and enjoy. Onam has many more joys too.', 'किनारों पर हज़ारों लोग दौड़ देखने इकट्ठे होते हैं और आनंद लेते हैं। ओणम में और भी बहुत कुछ है।'),
      d => {
        crowd(d, 80, xs(9, 32), 0);
        water(d, 130, 200, { at: 0.8 });
        glyph(d, snakeBoat, { at: [160, 170], size: 80, start: 1 });
      },
      ['festival'],
      {
        question: b('Where is the famous Onam boat race held?', 'ओणम की नौका-दौड़ कहाँ होती है?'),
        options: [hi('आरन्मुला'), hi('दिल्ली'), hi('जयपुर')],
        answer: 0,
        why: b('The essay says the race is at आरन्मुला, in Kerala.', 'पाठ में लिखा है: केरल के आरन्मुला में।'),
      },
    ),
  ],
};

const flowers: Lesson = {
  id: 'c4-hindi-ch8-pookkalam',
  section: 'festival',
  title: b('A rangoli of flowers', 'पूक्कलम: फूलों की रंगोली'),
  steps: [
    step(
      'pick',
      b('Early in the morning the children bathe, take baskets and go to the gardens to pick red, yellow and white flowers.', 'सुबह-सुबह बच्चे नहाकर टोकरी लेते हैं और बगीचे में लाल, पीले, सफ़ेद फूल चुनने जाते हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'hold', look: 'girl', holding: 'basket', height: 100 });
        person(d, { at: [165, G], pose: 'hold', look: 'boy', holding: 'flower', height: 90, start: 0.3 });
        xs(4, 34, 250).forEach((x, i) => thing(d, 'flower', { at: [x, 178], size: 14, start: 0.6 + i * 0.2 }));
      },
      ['morning', 'basket', 'flower'],
    ),
    step(
      'make',
      b('At sunrise they clean the courtyard and make a पूक्कलम: a rangoli made of flowers. With this, Onam begins.', 'सूरज उगते ही वे आँगन साफ़ करते हैं और पूक्कलम बनाते हैं: फूलों की रंगोली। इसी से ओणम शुरू होता है।'),
      d => {
        d.rect([40, 40], [280, 200], { role: 'grid', stroke: 2 });
        pookkalam(d, [160, 120], 66, { at: 0.3, every: 0.4 });
        lab(d, [160, 226], hi('पूक्कलम'), { size: 18, role: 'accent', at: 1.8 });
      },
      ['flower'],
      {
        question: b('What tells us Onam has begun?', 'किससे पता चलता है कि ओणम शुरू हो गया?'),
        options: [b('children make a पूक्कलम', 'बच्चे पूक्कलम बनाते हैं'), b('children go to the beach', 'बच्चे समुद्र-तट पर जाते हैं'), b('children help cut crops', 'बच्चे फ़सल काटते हैं')],
        answer: 0,
        why: b('The flower rangoli in the courtyard starts the festival.', 'आँगन में फूलों की रंगोली से त्योहार शुरू होता है।'),
      },
    ),
  ],
};

const nature: Lesson = {
  id: 'c4-hindi-ch8-nature',
  section: 'festival',
  title: b('Kerala gets ready', 'प्रकृति भी तैयार'),
  steps: [
    step(
      'east-west',
      b('The rain clouds go. The sun rises behind the सह्य hills in the east (पूर्व). Sea waves shine on the west (पश्चिम) coast.', 'बादल छँट जाते हैं। पूर्व में सह्य पर्वत के पीछे से सूरज निकलता है। पश्चिम के तट पर समुद्र की लहरें चमकती हैं।'),
      d => {
        water(d, 150, 200, { x0: 10, x1: 140 });
        thing(d, 'mountain', { at: [250, G], size: 60, start: 0.3 });
        thing(d, 'sun', { at: [250, 110], size: 22, start: 0.8, move: { at: 0.8, dur: 1.4, translate: [0, -70] } });
        d.line([10, G], [310, G], { role: 'grid', stroke: 2 });
        lab(d, [70, 130], hi('पश्चिम'), { size: 18, at: 1.6 });
        lab(d, [250, 222], hi('पूर्व'), { size: 18, at: 1.6 });
      },
      ['sun', 'east', 'west', 'wave'],
    ),
    step(
      'harvest',
      b('Coconut leaves sway, birds fly and butterflies visit the flowers. Farmers have cut their crop. Barns are full of paddy (धान).', 'नारियल के पत्ते लहराते हैं, पक्षी उड़ते हैं, तितलियाँ फूलों पर आती हैं। किसान फ़सल काट चुके हैं। खलिहान धान से भरे हैं।'),
      d => {
        ground(d, G);
        glyph(d, palm, { at: [50, G], size: 50, standing: true });
        glyph(d, palm, { at: [110, G], size: 40, standing: true, start: 0.2 });
        animal(d, 'bird', { at: [200, 50], scale: 0.6, start: 0.6 });
        animal(d, 'butterfly', { at: [170, 140], scale: 0.8, start: 0.8 });
        thing(d, 'flower', { at: [170, 182], size: 14, start: 0.8 });
        xs(3, 34, 262).forEach((x, i) => glyph(d, paddy, { at: [x, G], size: 22, standing: true, start: 1.2 + i * 0.2 }));
        lab(d, [262, 140], hi('धान'), { size: 18, role: 'accent', at: 1.9 });
      },
      ['coconut', 'butterfly', 'farmer', 'rice'],
      {
        question: b('Why is Onam called a harvest festival?', 'ओणम को फ़सल का त्योहार क्यों कहते हैं?'),
        options: [b('the crop has just been cut', 'फ़सल अभी-अभी कटी है'), b('it rains a lot', 'बहुत बारिश होती है'), b('the sea is calm', 'समुद्र शांत है')],
        answer: 0,
        why: b('Farmers have cut the crop and barns are full of paddy.', 'किसान फ़सल काट चुके हैं और खलिहान धान से भरे हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The story of Mahabali.

const mahabali: Lesson = {
  id: 'c4-hindi-ch8-mahabali',
  section: 'story',
  title: b('King Mahabali', 'राजा महाबली'),
  steps: [
    step(
      'worlds',
      b(`Long ago King Mahabali ruled Kerala. His kingdom reached all ${WORLDS.length} worlds: ${WORLDS.join(', ')} (the world below).`, `बहुत पहले राजा महाबली केरल पर राज करते थे। उनका राज्य ${WORLDS.length} लोकों तक फैला था: ${WORLDS.join(', ')}।`),
      d => {
        WORLDS.forEach((w, i) => {
          const y0 = 24 + i * 60;
          d.rect([20, y0], [190, y0 + 56], { role: i === 1 ? 'accent' : 'grid', stroke: 2, dash: i === 2, at: 0.3 + i * 0.4 });
          lab(d, [66, y0 + 34], hi(w), { size: 18, at: 0.4 + i * 0.4 });
        });
        thing(d, 'cloud', { at: [150, 50], size: 18, start: 0.4 });
        thing(d, 'tree', { at: [150, 136], size: 18, start: 0.8 });
        king(d, [255, G], { height: 110, facing: 'left', start: 1.4 });
      },
      ['king', 'earth', 'heaven'],
    ),
    step(
      'happy',
      b('In Mahabali’s rule the people were fully happy.', 'महाबली के राज में प्रजा पूरी तरह प्रसन्न थी।'),
      d => {
        ground(d, G);
        king(d, [60, G], { height: 100, start: 0 });
        xs(4, 50, 205).forEach((x, i) => person(d, { at: [x, G], pose: i % 2 ? 'wave' : 'stand', look: i % 2 ? 'girl' : 'adult', height: 80, facing: 'left', start: 0.5 + i * 0.2 }));
      },
      ['happy'],
      {
        question: b('Who ruled Kerala long ago?', 'बहुत पहले केरल पर किसका राज था?'),
        options: [b('King Mahabali', 'राजा महाबली'), b('Vamana', 'वामन'), b('a farmer', 'एक किसान')],
        answer: 0,
        why: b('Mahabali was the king of Kerala.', 'महाबली केरल के राजा थे।'),
      },
    ),
  ],
};

const vamanaLesson: Lesson = {
  id: 'c4-hindi-ch8-vamana',
  section: 'story',
  title: b('Three steps of land', 'तीन पग भूमि'),
  steps: [
    step(
      'ask',
      b(`One day Vishnu came to Mahabali as वामन, a very short sage. He asked for just ${STEPS_ASKED} steps (पग) of land.`, `एक दिन विष्णु वामन का रूप लेकर महाबली के पास आए। उन्होंने बस ${STEPS_ASKED} पग भूमि माँगी।`),
      d => {
        ground(d, G);
        king(d, [90, G], { height: 110 });
        vamana(d, [220, G], { facing: 'left', start: 0.5 });
        bubble(d, [220, 60], 110, 34, hi(`${STEPS_ASKED} पग भूमि`), [214, 112], { at: 1.2, size: 17 });
      },
      ['vishnu', 'demand'],
    ),
    step(
      'yes',
      b('It seemed such a small gift. Mahabali said yes at once.', 'यह दान बहुत छोटा लगा। महाबली ने तुरंत हाँ कह दी।'),
      d => {
        ground(d, G);
        king(d, [90, G], { height: 110, pose: 'say' });
        vamana(d, [220, G], { facing: 'left' });
        bubble(d, [190, 50], 80, 32, b('Yes!', 'हाँ!'), [130, 72], { at: 0.6, size: 18 });
      },
      ['donation', 'promise'],
    ),
    step(
      'grow',
      b(`Then Vamana grew huge: त्रिविक्रम. With only ${STEPS_TAKEN} steps he measured all ${WORLDS.length} worlds.`, `तब वामन बहुत विशाल हो गए: त्रिविक्रम। केवल ${STEPS_TAKEN} पगों में उन्होंने तीनों लोक नाप लिए।`),
      d => {
        ground(d, G);
        vamana(d, [160, G], { hideAt: 0.9 });
        person(d, { at: [160, G], pose: 'walk', look: 'adult', height: 140, start: 0.9 });
        Array.from({ length: STEPS_TAKEN }, (_, i) => card(d, [50 + i * 220, 60], 70, 32, b(`step ${i + 1}`, `पग ${i + 1}`), { size: 16, mark: true, at: 1.6 + i * 0.6 }));
      },
      ['tall', 'measure'],
      {
        question: b('How many steps of land did Vamana ask for?', 'वामन ने कितने पग भूमि माँगी?'),
        options: [STEPS_ASKED, STEPS_TAKEN, STEPS_ASKED + 1].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`He asked for ${STEPS_ASKED}, and ${STEPS_TAKEN} were enough to cover everything.`, `उन्होंने ${STEPS_ASKED} पग माँगे, और ${STEPS_TAKEN} पगों में सब नप गया।`),
      },
    ),
  ],
};

const promise: Lesson = {
  id: 'c4-hindi-ch8-promise',
  section: 'story',
  title: b('Mahabali bows his head', 'महाबली ने सिर झुकाया'),
  steps: [
    step(
      'head',
      b(`No place was left for step ${STEPS_ASKED}. Vishnu looked at Mahabali. Mahabali bowed and offered his own head for it.`, `तीसरा पग रखने को कोई जगह नहीं बची। विष्णु ने महाबली की ओर देखा। महाबली ने उसके लिए अपना सिर झुका दिया।`),
      d => {
        ground(d, G);
        king(d, [120, G], { height: 110, pose: 'bend' });
        card(d, [230, 60], 80, 34, b(`step ${STEPS_ASKED}?`, `पग ${STEPS_ASKED}?`), { size: 17, mark: true, at: 0.4 });
        arrow(d, [222, 80], [184, 134], { role: 'accent', stroke: 2.5, at: 1 });
      },
      ['head', 'third'],
    ),
    step(
      'gift',
      b('Pleased, Vishnu gave him the kingdom of पाताल. Mahabali asked one thing: to come and meet his people once a year.', 'प्रसन्न होकर विष्णु ने उन्हें पाताल का राज्य दे दिया। महाबली ने एक बात माँगी: साल में एक बार प्रजा से मिलने आना।'),
      d => {
        Array.from({ length: MONTHS }, (_, i) => {
          const c: Pt = [40 + (i % 6) * 48, 70 + Math.floor(i / 6) * 50];
          if (i === ONAM_MONTH) {
            card(d, c, 44, 40, hi('ओणम'), { size: 13, mark: true, at: 1.2 });
          } else {
            d.rect([c[0] - 20, c[1] - 20], [c[0] + 20, c[1] + 20], { role: 'grid', stroke: 2, at: 0.2 + i * 0.08 });
          }
        });
        lab(d, [160, 190], b('once a year', 'साल में एक बार'), { size: 18, role: 'accent', at: 1.6 });
      },
      ['year'],
    ),
    step(
      'welcome',
      b('People believe he visits Kerala every year. Onam is the festival to welcome him. It comes in the month of श्रावण.', 'लोग मानते हैं कि वे हर साल केरल आते हैं। उनके स्वागत में ओणम मनाया जाता है। यह श्रावण महीने में आता है।'),
      d => {
        ground(d, G);
        king(d, [80, G], { height: 100 });
        xs(3, 50, 220).forEach((x, i) => person(d, { at: [x, G], pose: 'wave', look: i === 1 ? 'girl' : 'boy', height: 80, facing: 'left', start: 0.4 + i * 0.2 }));
        pookkalam(d, [220, 60], 30, { at: 1.2, every: 0.2 });
      },
      ['welcome', 'onam'],
      {
        question: b('Why do people celebrate Onam?', 'लोग ओणम क्यों मनाते हैं?'),
        options: [b('to welcome Mahabali', 'महाबली के स्वागत में'), b('to see Vamana go', 'वामन को विदा करने'), b('to start the rains', 'बारिश बुलाने')],
        answer: 0,
        why: b('Onam welcomes Mahabali, who comes to see his people.', 'ओणम महाबली का स्वागत है, जो प्रजा से मिलने आते हैं।'),
      },
    ),
  ],
};

const looks: Lesson = {
  id: 'c4-hindi-ch8-looks',
  section: 'story',
  title: b('Size is not strength', 'कद से क्षमता नहीं'),
  steps: [
    step(
      'short',
      b('वामन is also a word for a short person. Mahabali may have thought: such a small sage can take only a little land.', 'छोटे कद वाले को भी वामन कहते हैं। महाबली ने शायद सोचा: इतने छोटे ऋषि थोड़ी-सी भूमि ही ले पाएँगे।'),
      d => {
        ground(d, G);
        vamana(d, [100, G]);
        person(d, { at: [230, G], pose: 'walk', look: 'adult', height: 140, dash: true, start: 0.8 });
      },
      ['small', 'tall'],
    ),
    step(
      'ability',
      b('We cannot judge what someone can do from how they look. Many people with a disability have done great things.', 'किसी को देखकर उसकी क्षमता नहीं आँकनी चाहिए। अक्षमता वाले बहुत से लोगों ने बड़े काम किए हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'armsUp', look: 'boy', height: 80 });
        person(d, { at: [210, G], pose: 'armsUp', look: 'girl', height: 120, start: 0.3 });
        tick(d, [90, 70], 12, { at: 0.8 });
        tick(d, [210, 40], 12, { at: 1 });
      },
      [],
      {
        question: b('Can we tell what someone can do from their size?', 'क्या कद देखकर क्षमता पता चलती है?'),
        options: [b('no', 'नहीं'), b('yes', 'हाँ')],
        answer: 0,
        why: b('Tiny Vamana became the biggest of all.', 'छोटे-से वामन सबसे विशाल निकले।'),
      },
    ),
  ],
};

const song: Lesson = {
  id: 'c4-hindi-ch8-folk-song',
  section: 'story',
  title: b('A fair kingdom', 'महाबली का राज'),
  steps: [
    step(
      'equal',
      b('A Malayalam folk song still tells of Mahabali’s rule: there, all people were equal (एक समान).', 'मलयालम का एक लोकगीत आज भी महाबली के राज की बात करता है: वहाँ सब लोग एक समान थे।'),
      d => {
        ground(d, G);
        xs(5, 54).forEach((x, i) => front(d, { at: [x, G], height: 90, look: i % 2 ? 'woman' : 'adult', start: i * 0.2 }));
        d.line([20, 98], [300, 98], { role: 'accent', stroke: 2.5, dash: true, at: 1.2 });
      },
      ['malayalam', 'equal', 'public'],
    ),
    step(
      'never',
      b('Nobody was poor. No robbery, no cheating, no lies, no false scales. Love and joy were everywhere.', 'कोई गरीब नहीं था। न डाका, न धोखा, न झूठ, न जाली तराजू। हर जगह प्रेम और खुशी थी।'),
      d => {
        NEVER_IN_HIS_KINGDOM.forEach((x, i) => {
          const c: Pt = [i < 3 ? 60 + i * 100 : 110 + (i - 3) * 100, i < 3 ? 60 : 140];
          card(d, c, 92, 40, hi(x.word), { size: 16, at: 0.2 + i * 0.3 });
          cross(d, [c[0] + 46, c[1] - 24], 7, { at: 0.4 + i * 0.3 });
        });
      },
      ['poverty', 'fraud', 'false', 'love'],
      {
        question: b('Which was NOT found in Mahabali’s kingdom?', 'महाबली के राज में क्या नहीं था?'),
        options: [hi('झूठ'), hi('प्रेम'), hi('खुशी')],
        answer: 0,
        why: b('The song says no one told lies there.', 'लोकगीत कहता है: वहाँ कोई झूठ नहीं बोलता था।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Onam day.

const onamDay: Lesson = {
  id: 'c4-hindi-ch8-thiruvonam',
  section: 'celebrate',
  title: b('The day of तिरुवोणम', 'तिरुवोणम का दिन'),
  steps: [
    step(
      'clothes',
      b('On तिरुवोणम, the main Onam day, all wake early. The head of the family gives each member new clothes.', 'तिरुवोणम, यानी ओणम के मुख्य दिन, सब जल्दी उठते हैं। घर के मुखिया हर सदस्य को नए कपड़े देते हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'hold', look: 'adult', height: 110 });
        glyph(d, shirt, { at: [160, 110], size: 22, start: 0.5, move: { at: 0.8, dur: 1, translate: [20, 0] } });
        person(d, { at: [240, G], pose: 'stand', look: 'girl', height: 90, facing: 'left', start: 0.3 });
      },
      ['new', 'dress', 'cloth'],
    ),
    step(
      'idols',
      b('They decorate idols of Vishnu and Mahabali with rice flour and tiny white flowers (द्रोण-पुष्प). Tall lamps (दीपदान) burn in front.', 'विष्णु और महाबली की मूर्तियाँ चावल के आटे और नन्हे सफ़ेद द्रोण-पुष्पों से सजती हैं। सामने ऊँचे दीपदान जलते हैं।'),
      d => {
        idol(d, [160, 170], 0);
        glyph(d, tallLamp, { at: [70, 190], size: 40, standing: true, start: 0.6 });
        glyph(d, tallLamp, { at: [250, 190], size: 40, standing: true, start: 0.8 });
        xs(6, 18).forEach((x, i) => d.circle([x, 186], 5, { role: 'ink', stroke: 1.5, at: 1.2 + i * 0.1 }));
        lab(d, [160, 222], hi('द्रोण-पुष्प'), { size: 16, at: 1.8 });
      },
      ['vishnu', 'lamp', 'flower', 'white'],
    ),
    step(
      'feast',
      b(`The Onam feast has ${FEAST.length} kinds of food: rice, vegetables, kheer, papad and tasty fruits.`, `ओणम के भोज में ${FEAST.length} तरह का खाना होता है: ${FEAST.map(f => f.word).join(', ')}।`),
      d => {
        const x = xs(FEAST.length, 60);
        thing(d, 'bowl', { at: [nth(x, 0), 110], size: 22 });
        thing(d, 'carrot', { at: [nth(x, 1), 110], size: 20, start: 0.3 });
        thing(d, 'bowl', { at: [nth(x, 2), 110], size: 22, start: 0.6 });
        glyph(d, papad, { at: [nth(x, 3), 110], size: 20, start: 0.9 });
        thing(d, 'apple', { at: [nth(x, 4), 110], size: 20, start: 1.2 });
        FEAST.forEach((f, i) => lab(d, [nth(x, i), 160], hi(f.word), { size: 15, at: 0.2 + i * 0.3 }));
      },
      ['banquet', 'rice', 'vegetables', 'papad'],
    ),
    step(
      'after',
      b('After the feast people play games, share poems, enjoy music or dance, as each one likes.', 'भोज के बाद लोग अपनी पसंद से खेल-कूद, कविता, संगीत या नृत्य में भाग लेते हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [60, G], pose: 'kick', look: 'boy', height: 90 });
        thing(d, 'ball', { at: [104, 186], size: 9, start: 0.3 });
        thing(d, 'book', { at: [160, 120], size: 20, start: 0.4 });
        front(d, { at: [250, G], pose: 'armsOut', look: 'woman', height: 110, start: 0.8 });
      },
      ['game', 'music', 'dance'],
      {
        question: b('Who gives new clothes on तिरुवोणम?', 'तिरुवोणम पर नए कपड़े कौन देता है?'),
        options: [b('the head of the family', 'घर का मुखिया'), b('the king', 'राजा'), b('the teacher', 'अध्यापक')],
        answer: 0,
        why: b('Each member takes new clothes from the head of the family.', 'हर सदस्य मुखिया के हाथ से नए कपड़े लेता है।'),
      },
    ),
  ],
};

const games: Lesson = {
  id: 'c4-hindi-ch8-games',
  section: 'celebrate',
  title: b('Games, dances and goodbye', 'खेल, नृत्य और विदाई'),
  steps: [
    step(
      'ball',
      b('In तलपंतुकली, one team throws a ball of coconut leaves (पंथु) over their heads. The other team leaps to catch it.', 'तलपंतुकली में एक दल नारियल के पत्तों की गेंद (पंथु) सिर के ऊपर से फेंकता है। दूसरा दल उसे लपककर पकड़ता है।'),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'throw', look: 'adult', height: 100 });
        person(d, { at: [240, G], pose: 'catch', look: 'adult', height: 100, facing: 'left', start: 0.3 });
        d.dot([[96, 70], [130, 36], [170, 30], [210, 50], [228, 78]], { role: 'accent', at: 0.8, dur: 1.4 });
        lab(d, [160, 226], hi('तलपंतुकली'), { size: 18, at: 1.6 });
      },
      ['coconut', 'game', 'ball'],
    ),
    step(
      'clap',
      b('Women and girls have their own dances and games, like the swing (झूला). In कैकोट्टिकलि they dance and keep time by clapping.', 'महिलाओं और लड़कियों के अपने नृत्य और खेल हैं, जैसे झूला। कैकोट्टिकलि में वे ताली बजाकर ताल देते हुए नाचती हैं।'),
      d => {
        ground(d, G);
        xs(3, 60, 110).forEach((x, i) => front(d, { at: [x, G], pose: i === 1 ? 'clap' : 'armsOut', look: 'woman', height: 100, start: i * 0.3 }));
        glyph(d, swing, { at: [262, 120], size: 40, start: 1 });
        lab(d, [110, 226], hi('कैकोट्टिकलि'), { size: 16, at: 1.4 });
        lab(d, [262, 226], hi('झूला'), { size: 16, at: 1.4 });
      },
      ['lady', 'dance', 'swing'],
    ),
    step(
      'goodbye',
      b(`On day ${DAYS_HE_STAYS} after तिरुवोणम, Mahabali goes back to पाताल. Only then is the courtyard rangoli removed.`, `तिरुवोणम के तीसरे (${DAYS_HE_STAYS}) दिन महाबली पाताल लौट जाते हैं। तभी आँगन की रंगोली हटाई जाती है।`),
      d => {
        Array.from({ length: DAYS_HE_STAYS }, (_, i) => card(d, [70 + i * 90, 50], 70, 36, b(`day ${i + 1}`, `दिन ${i + 1}`), { size: 16, mark: i === DAYS_HE_STAYS - 1, at: i * 0.4 }));
        pookkalam(d, [160, 150], 46, { at: 0.3, every: 0.1, hideAt: 2.4 });
        lab(d, [160, 150], b('rangoli removed', 'रंगोली हटी'), { size: 16, at: 2.4 });
      },
      ['third'],
      {
        question: b('Why is the courtyard art removed only after day 3?', 'आँगन की कलाकृतियाँ तीसरे दिन के बाद ही क्यों हटती हैं?'),
        options: [b('Mahabali leaves on day 3', 'तीसरे दिन महाबली लौटते हैं'), b('flowers fade in 3 days', 'फूल 3 दिन में मुरझाते हैं'), b('worship lasts 3 days', 'पूजा 3 दिन चलती है')],
        answer: 0,
        why: b('The art stays as long as Mahabali is with his people.', 'जब तक महाबली प्रजा के बीच हैं, कलाकृतियाँ रहती हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const doubles: Lesson = {
  id: 'c4-hindi-ch8-doubles',
  section: 'words',
  title: b('A describing word, twice', 'एक शब्द, दो बार'),
  steps: [
    step(
      'twice',
      b('The essay says हल्की-हल्की, ऊँचे-ऊँचे, नन्हे-नन्हे: a describing word written twice, with a hyphen (-).', 'पाठ में आया: हल्की-हल्की, ऊँचे-ऊँचे, नन्हे-नन्हे। विशेषता बताने वाला शब्द दो बार, बीच में (-)।'),
      d => {
        DOUBLES.slice(0, 3).forEach((w, i) => {
          const y = 50 + i * 60;
          card(d, [70, y], 90, 36, hi(w), { size: 17, at: i * 0.5 });
          arrow(d, [120, y], [158, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.5 });
          card(d, [232, y], 130, 36, hi(doubled(w)), { size: 17, mark: true, at: 0.4 + i * 0.5 });
        });
      },
      [],
    ),
    step(
      'stronger',
      b('Twice makes the picture stronger: ऊँचा दीपदान is one tall lamp; ऊँचे-ऊँचे दीपदान are many lamps, all of them tall.', 'दो बार से बात और गहरी होती है: ऊँचा दीपदान यानी एक दीपदान; ऊँचे-ऊँचे दीपदान यानी कई, सब ऊँचे।'),
      d => {
        glyph(d, tallLamp, { at: [60, 170], size: 34, standing: true });
        lab(d, [60, 200], hi('ऊँचा'), { size: 16, at: 0.4 });
        d.line([110, 30], [110, 210], { role: 'grid', stroke: 1.5, dash: true, at: 0.6 });
        xs(3, 58, 218).forEach((x, i) => glyph(d, tallLamp, { at: [x, 170], size: 34, standing: true, start: 0.8 + i * 0.2 }));
        lab(d, [220, 200], hi(doubled('ऊँचे')), { size: 16, role: 'accent', at: 1.8 });
      },
      ['lamp', 'tall'],
      {
        question: b('Which is a describing word said twice?', 'किसमें विशेषता बताने वाला शब्द दो बार है?'),
        options: [hi(doubled('नन्हे')), hi('नौका-दौड़'), hi('खेल-कूद')],
        answer: 0,
        why: b('नन्हे-नन्हे repeats the same word. The others join two different words.', 'नन्हे-नन्हे में एक ही शब्द दो बार है। बाकी में दो अलग शब्द हैं।'),
      },
    ),
  ],
};

const describing: Lesson = {
  id: 'c4-hindi-ch8-describing',
  section: 'words',
  title: b('Describing words (विशेषण)', 'विशेषण'),
  steps: [
    step(
      'pairs',
      b('A describing word (विशेषण) tells us more about a naming word: सफ़ेद फूल, ठंडी हवा, स्वादिष्ट फल. The gold card is the विशेषण.', 'विशेषण किसी संज्ञा की विशेषता बताता है: सफ़ेद फूल, ठंडी हवा, स्वादिष्ट फल। सुनहरा कार्ड विशेषण है।'),
      d => {
        DESCRIBING.slice(0, 3).forEach(([adj, noun], i) => {
          const y = 50 + i * 62;
          card(d, [110, y], 110, 38, hi(adj), { size: 18, mark: true, at: i * 0.5 });
          card(d, [230, y], 90, 38, hi(noun), { size: 18, at: 0.2 + i * 0.5 });
        });
      },
      ['white', 'cold', 'wind', 'fruits'],
    ),
    step(
      'more',
      b('More from the essay: निर्मल जल (clean water), नए कपड़े (new clothes), रंग-बिरंगी तितलियाँ (colourful butterflies).', 'पाठ से और: निर्मल जल, नए कपड़े, रंग-बिरंगी तितलियाँ।'),
      d => {
        water(d, 40, 80, { x0: 30, x1: 130 });
        lab(d, [80, 110], hi('निर्मल जल'), { size: 16, at: 0.3 });
        glyph(d, shirt, { at: [240, 60], size: 24, start: 0.6 });
        lab(d, [240, 110], hi('नए कपड़े'), { size: 16, at: 0.8 });
        xs(3, 46, 160).forEach((x, i) => animal(d, 'butterfly', { at: [x, 160], scale: 0.8, start: 1.1 + i * 0.2 }));
        lab(d, [160, 216], hi('रंग-बिरंगी तितलियाँ'), { size: 16, at: 1.8 });
      },
      ['water', 'new', 'butterfly'],
      {
        question: b('In ठंडी हवा, which word is the विशेषण?', 'ठंडी हवा में विशेषण कौन-सा है?'),
        options: [hi('ठंडी'), hi('हवा')],
        answer: 0,
        why: b('ठंडी tells us what the wind is like.', 'ठंडी बताता है कि हवा कैसी है।'),
      },
    ),
  ],
};

const actions: Lesson = {
  id: 'c4-hindi-ch8-action-words',
  section: 'words',
  title: b('Three action words', 'तीन क्रिया शब्द'),
  steps: [
    step(
      'shine-hover',
      b(`${ACTION_SENTENCES[0].word} (to shine): ${ACTION_SENTENCES[0].sentence} ${ACTION_SENTENCES[1].word} (to hover): ${ACTION_SENTENCES[1].sentence}`, `${ACTION_SENTENCES[0].word}: ${ACTION_SENTENCES[0].sentence} ${ACTION_SENTENCES[1].word}: ${ACTION_SENTENCES[1].sentence}`),
      d => {
        xs(3, 36, 80).forEach((x, i) => thing(d, 'star', { at: [x, 70 + (i % 2) * 20], size: 12, start: i * 0.3 }));
        lab(d, [80, 150], hi(ACTION_SENTENCES[0].word), { size: 18, role: 'accent', at: 1 });
        thing(d, 'flower', { at: [240, 120], size: 18, start: 0.6 });
        d.dot([[200, 70], [240, 56], [280, 70], [270, 96], [240, 84], [210, 96], [200, 70]], { role: 'accent', at: 1, dur: 2 });
        lab(d, [240, 170], hi(ACTION_SENTENCES[1].word), { size: 18, role: 'accent', at: 1.4 });
      },
      ['star', 'shine', 'butterfly'],
    ),
    step(
      'stop',
      b(`${ACTION_SENTENCES[2].word} (to stop): ${ACTION_SENTENCES[2].sentence}`, `${ACTION_SENTENCES[2].word}: ${ACTION_SENTENCES[2].sentence}`),
      d => {
        thing(d, 'cloud', { at: [110, 50], size: 30, hideAt: 1.6 });
        thing(d, 'rain', { at: [110, 100], size: 24, hideAt: 1.6 });
        thing(d, 'sun', { at: [110, 70], size: 24, start: 1.6 });
        ground(d, G);
        person(d, { at: [230, G], pose: 'jump', look: 'girl', height: 90, start: 1.8 });
        lab(d, [110, 170], hi(ACTION_SENTENCES[2].word), { size: 18, role: 'accent', at: 1.8 });
      },
      ['rain', 'play'],
      {
        question: b('The bee goes round and round the flower. Which word fits?', 'मधुमक्खी फूल के चारों ओर घूमती है। कौन-सा शब्द ठीक है?'),
        options: ACTION_SENTENCES.map(a => hi(a.word)),
        answer: 1,
        why: b('मँडराना is to hover round and round something.', 'मँडराना यानी किसी के चारों ओर घूमते रहना।'),
      },
    ),
  ],
};

const bothWays: Lesson = {
  id: 'c4-hindi-ch8-both-ways',
  section: 'words',
  title: b('Same both ways', 'उलटा-सीधा एक समान'),
  steps: [
    step(
      'malayalam',
      b(`Kerala’s main language is मलयालम. Read its blocks from the end: ${backwards('मलयालम')}. It stays the same!`, `केरल की मुख्य भाषा मलयालम है। इसे पीछे से पढ़ो: ${backwards('मलयालम')}। वही रहा!`),
      d => {
        blocks(d, [160, 70], 'मलयालम', { w: 50, h: 50, size: 26, every: 0.25 });
        arrow(d, [50, 115], [270, 115], { role: 'primary', stroke: 2.5, at: 1.4 });
        arrow(d, [270, 140], [50, 140], { role: 'accent', stroke: 2.5, at: 1.8 });
        blocks(d, [160, 190], backwards('मलयालम'), { w: 50, h: 50, size: 26, mark: [0, 1, 2, 3, 4], at: 2.2 });
      },
      ['malayalam', 'palindrome'],
    ),
    step(
      'more',
      b('More words like this: सरस, जहाज, नयन, कनक. Each one reads the same from the front and from the back.', 'ऐसे और शब्द: सरस, जहाज, नयन, कनक। आगे से पढ़ो या पीछे से, एक जैसे।'),
      d => {
        BOTH_WAYS.slice(1, 5).forEach((w, i) => {
          const y = 40 + i * 48;
          blocks(d, [90, y], w, { w: 40, h: 38, size: 20, at: i * 0.4 });
          arrow(d, [160, y], [190, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          blocks(d, [250, y], backwards(w), { w: 40, h: 38, size: 20, mark: akshars(w).map((_, k) => k), at: 0.3 + i * 0.4 });
        });
      },
      ['palindrome'],
      {
        question: b('Which word reads the same backwards?', 'कौन-सा शब्द पीछे से भी वैसा ही है?'),
        options: [hi('नवजीवन'), hi('कमल'), hi('नमक')],
        answer: 0,
        why: b(`नवजीवन backwards is ${backwards('नवजीवन')}. कमल becomes ${backwards('कमल')}.`, `नवजीवन उलटा भी ${backwards('नवजीवन')}। कमल उलटा ${backwards('कमल')} बनता है।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// India: dances and harvest festivals.

const dances: Lesson = {
  id: 'c4-hindi-ch8-dances',
  section: 'india',
  title: b('Dances of our country', 'हमारे देश के नृत्य'),
  steps: [
    step(
      'kerala',
      b('Kerala’s famous dance is कथकली. Other states have their own: बिहू in Assam, भांगड़ा in Punjab, गरबा in Gujarat.', 'केरल का प्रसिद्ध नृत्य कथकली है। दूसरे राज्यों के अपने नृत्य हैं: असम का बिहू, पंजाब का भांगड़ा, गुजरात का गरबा।'),
      d => {
        ground(d, 170);
        (['कथकली', 'बिहू', 'भांगड़ा', 'गरबा'] as const).forEach((n, i) => {
          const x = 46 + i * 76;
          front(d, { at: [x, 170], pose: (['armsOut', 'armsUp', 'star', 'clap'] as const)[i] ?? 'stand', look: i % 2 ? 'woman' : 'adult', height: 90, start: i * 0.4 });
          lab(d, [x, 192], hi(n), { size: 15, at: 0.2 + i * 0.4 });
          lab(d, [x, 214], hi(danceOf(n).state), { size: 13, role: 'primary', at: 0.3 + i * 0.4 });
        });
      },
      ['dance', 'kerala', 'assam', 'punjab'],
    ),
    step(
      'classical',
      b('Some dances are classical (शास्त्रीय), like भरतनाट्यम, कथक, ओडिसी. Others are folk dances (लोकनृत्य), like लावणी, कालबेलिया.', 'कुछ नृत्य शास्त्रीय हैं: भरतनाट्यम, कथक, ओडिसी। कुछ लोकनृत्य हैं: लावणी, कालबेलिया।'),
      d => {
        lab(d, [85, 32], hi('शास्त्रीय'), { size: 18, role: 'accent' });
        lab(d, [235, 32], hi('लोकनृत्य'), { size: 18, role: 'accent' });
        d.line([160, 20], [160, 210], { role: 'grid', stroke: 1.5, dash: true });
        (['भरतनाट्यम', 'कथक', 'ओडिसी'] as const).forEach((n, i) => card(d, [85, 70 + i * 50], 120, 36, hi(n), { size: 16, at: 0.3 + i * 0.3 }));
        (['लावणी', 'कालबेलिया', 'भांगड़ा'] as const).forEach((n, i) => card(d, [235, 70 + i * 50], 120, 36, hi(n), { size: 16, at: 1.2 + i * 0.3 }));
      },
      ['dance'],
      {
        question: b('Which state is कथकली from?', 'कथकली किस राज्य का नृत्य है?'),
        options: [hi(danceOf('कथकली').state), hi(danceOf('गरबा').state), hi(danceOf('बिहू').state)],
        answer: 0,
        why: b('कथकली is Kerala’s famous dance; many places hold it at Onam.', 'कथकली केरल का प्रसिद्ध नृत्य है; ओणम पर कई जगह होता है।'),
      },
    ),
  ],
};

const harvest: Lesson = {
  id: 'c4-hindi-ch8-harvest',
  section: 'india',
  title: b('Harvest festivals of India', 'उपज के त्योहार'),
  steps: [
    step(
      'four',
      b('Many festivals in India are linked to the harvest. ओणम is Kerala’s, लोहड़ी is Punjab’s, पोंगल is Tamil Nadu’s.', 'भारत के कई त्योहार खेतों की उपज से जुड़े हैं। ओणम केरल का, लोहड़ी पंजाब का, पोंगल तमिलनाडु का।'),
      d => {
        const x = xs(3, 100);
        glyph(d, paddy, { at: [nth(x, 0), 90], size: 32, standing: true });
        glyph(d, bonfire, { at: [nth(x, 1), 70], size: 30, start: 0.4 });
        glyph(d, pongalPot, { at: [nth(x, 2), 70], size: 30, start: 0.8 });
        (['ओणम', 'लोहड़ी', 'पोंगल'] as const).forEach((n, i) => {
          card(d, [nth(x, i), 135], 86, 34, hi(n), { size: 17, mark: true, at: 0.2 + i * 0.4 });
          lab(d, [nth(x, i), 180], hi(festivalOf(n).state), { size: 15, at: 0.3 + i * 0.4 });
        });
      },
      ['festival', 'yield', 'crop', 'state'],
    ),
    step(
      'more',
      b('More harvest festivals: बिहू (Assam), छठ (Bihar), फूलदेई (Uttarakhand), साङकेन (Arunachal Pradesh).', 'उपज के और त्योहार: बिहू (असम), छठ (बिहार), फूलदेई (उत्तराखंड), साङकेन (अरुणाचल प्रदेश)।'),
      d => {
        (['बिहू', 'छठ', 'फूलदेई', 'साङकेन'] as const).forEach((n, i) => {
          const y = 40 + i * 48;
          card(d, [90, y], 100, 36, hi(n), { size: 17, mark: true, at: i * 0.4 });
          arrow(d, [144, y], [176, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          lab(d, [244, y + 6], hi(festivalOf(n).state), { size: 16, at: 0.3 + i * 0.4 });
        });
      },
      ['festival', 'assam', 'bihar'],
      {
        question: b('Which festival belongs to Punjab?', 'पंजाब का त्योहार कौन-सा है?'),
        options: [hi('लोहड़ी'), hi('पोंगल'), hi('ओणम')],
        answer: 0,
        why: b('लोहड़ी is Punjab’s harvest festival, with a bonfire.', 'लोहड़ी पंजाब का उपज-त्योहार है, इसमें अलाव जलता है।'),
      },
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 8,
  topicId: 'class4.hindi.8',
  title: chapterTitle(4, 'hindi', 8),
  sections: [
    { id: 'festival', title: b('The festival', 'ओणम का त्योहार'), ref: '8' },
    { id: 'story', title: b('The story of Mahabali', 'महाबली की कथा'), ref: '8' },
    { id: 'celebrate', title: b('The Onam day', 'ओणम का दिन'), ref: '8' },
    { id: 'words', title: b('Words', 'शब्दों का चमत्कार'), ref: '8' },
    { id: 'india', title: b('One country, many colours', 'देश एक, रंग अनेक'), ref: '8' },
  ],
  lessons: [boatRace, flowers, nature, mahabali, vamanaLesson, promise, looks, song, onamDay, games, doubles, describing, actions, bothWays, dances, harvest],
};
