/**
 * Picture lessons for Class 5 Hindi, chapter 8: A Trip to Kaziranga National Park (काजीरंगा राष्ट्रीय उद्यान की
 * यात्रा). Book: Veena, ehve108.pdf. Uncle अरूप's letter from Kaziranga retold in our own words (an elephant ride at
 * dawn, the one-horned rhino and the mahout's story about its armour, why rhinos became few, a mother rhino, deer,
 * the बील full of birds, a herd of wild elephants, the tiger nobody saw), then the book's language work (look-alike
 * words, group words, one word for many) and its pages on national parks, लोकतक झील and कूर्ग.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch8-`. Test: __tests__/lineart/class5/hindi/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  beehive,
  boar,
  buffalo,
  deer,
  egret,
  grapes,
  hills,
  jeep,
  keyBunch,
  logBundle,
  otter,
  pelican,
  phumdi,
  rhino,
  sarus,
  tiger,
  wave,
} from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The four kinds of deer at Kaziranga (page 86). */
export const DEER_KINDS = [
  { hi: 'भौंकने वाला हिरण', en: 'barking deer' },
  { hi: 'बौना सूअर हिरण', en: 'hog deer' },
  { hi: 'दलदली हिरण', en: 'swamp deer' },
  { hi: 'साँभर हिरण', en: 'sambar' },
] as const;

/** The birds at the बील (lake), page 87. */
export const BEEL_BIRDS = ['पेलिकन', 'सारस', 'बगुला', 'कलहोन'] as const;

/** Babies in the wild elephant herd: "five or six" (page 87). */
export const HERD_BABIES = [5, 6] as const;

/** National parks in India, says the Wildlife Institute of India (page 94). */
export const NATIONAL_PARKS_IN_INDIA = 106;

/** The book's map of national parks (page 93): park, state, and what it is known for. */
export const PARKS = [
  { park: 'काजीरंगा', state: 'असम', en: 'one-horned rhino', hi: 'एक सींग वाला गैंडा' },
  { park: 'सुंदरबन', state: 'पश्चिम बंगाल', en: 'Royal Bengal tiger', hi: 'रॉयल बंगाल टाइगर' },
  { park: 'पेरियार', state: 'केरल', en: 'elephants', hi: 'हाथी' },
  { park: 'कान्हा', state: 'मध्य प्रदेश', en: 'बारहसिंगा (swamp deer)', hi: 'बारहसिंगा' },
  { park: 'रणथंभौर', state: 'राजस्थान', en: 'tigers', hi: 'बाघ' },
  { park: 'जिम कॉर्बेट', state: 'उत्तराखंड', en: 'first and oldest park', hi: 'पहला और सबसे पुराना' },
  { park: 'दुधवा', state: 'उत्तर प्रदेश', en: 'rare animals in danger', hi: 'दुर्लभ और लुप्तप्राय जीव' },
  { park: 'सिमलिपाल', state: 'ओडिशा', en: 'a tiger reserve', hi: 'बाघ अभयारण्य' },
  { park: 'ग्रेट हिमालयन', state: 'हिमाचल प्रदेश', en: 'many kinds of life', hi: 'जैव विविधता' },
] as const;
export type ParkName = (typeof PARKS)[number]['park'];
export function parkOf(park: ParkName): (typeof PARKS)[number] {
  const p = PARKS.find(x => x.park === park);
  if (!p) {
    throw new Error(`No park ${park}`);
  }
  return p;
}

/** Group words (pages 90 and 91): the word, and what it is a group of. */
export const GROUPS = [
  { word: 'झुंड', of: { en: 'elephants', hi: 'हाथियों का' } },
  { word: 'छत्ता', of: { en: 'bees', hi: 'मधुमक्खियों का' } },
  { word: 'गुच्छा', of: { en: 'keys', hi: 'चाबियों का' } },
  { word: 'गट्ठर', of: { en: 'logs', hi: 'लकड़ियों का' } },
  { word: 'रेवड़', of: { en: 'sheep', hi: 'भेड़ों का' } },
  { word: 'भीड़', of: { en: 'people', hi: 'लोगों की' } },
  { word: 'कक्षा', of: { en: 'students', hi: 'विद्यार्थियों की' } },
] as const;

/** One word for many (page 92): the phrase and the single word that says the same. */
export const ONE_WORD = [
  { phrase: 'घास खाने वाला', word: 'शाकाहारी', en: 'eats plants' },
  { phrase: 'मांस खाने वाला', word: 'मांसाहारी', en: 'eats meat' },
  { phrase: 'देखने योग्य', word: 'दर्शनीय', en: 'worth seeing' },
  { phrase: 'प्रशंसा के योग्य', word: 'प्रशंसनीय', en: 'worth praising' },
  { phrase: 'मधुर बोलने वाला', word: 'मृदुभाषी', en: 'speaks sweetly' },
  { phrase: 'सप्ताह में एक बार', word: 'साप्ताहिक', en: 'once a week' },
  { phrase: 'बड़ा भाई', word: 'अग्रज', en: 'elder brother' },
] as const;

/** The look-alike word pairs of page 90, each with our own sentence; `answer` is the index in `pair`. */
export const LOOK_ALIKE = [
  { pair: ['और', 'ओर'], answer: 1, en: 'Turn towards the lake: झील की ___ मुड़ो।', hi: 'झील की ___ मुड़ो।', why: { en: 'ओर means towards; और means and.', hi: 'ओर = तरफ़; और = तथा।' } },
  { pair: ['कि', 'की'], answer: 0, en: 'गाइड ने कहा ___ बाघ रात में निकलते हैं।', hi: 'गाइड ने कहा ___ बाघ रात में निकलते हैं।', why: { en: 'कि joins two parts of a sentence.', hi: '"कि" वाक्य के दो हिस्सों को जोड़ता है।' } },
  { pair: ['पहले', 'पहली'], answer: 1, en: 'मैंने ___ बार गैंडा देखा। (first time)', hi: 'मैंने ___ बार गैंडा देखा।', why: { en: 'बार is feminine, so पहली.', hi: '"बार" के साथ "पहली" आता है।' } },
  { pair: ['धीरे', 'जल्दी'], answer: 1, en: 'मज़ेदार यात्रा बहुत ___ खत्म हो गई। (soon)', hi: 'मज़ेदार यात्रा बहुत ___ खत्म हो गई।', why: { en: 'He wanted more, so it felt quick.', hi: 'मन नहीं भरा, इसलिए यात्रा जल्दी लगी।' } },
] as const;

/** लोकतक झील (page 96): the biggest फुमदी, in square kilometres. */
export const PHUMDI_BIGGEST_KM2 = 40;
/** कूर्ग's three taluks (page 96). */
export const COORG_TALUKS = ['मडिकेरी', 'सोमवारपेट', 'विराजपेट'] as const;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

const G = 196;

/** A rider (a small person) sitting on an elephant's back at `at` (the seat). */
function rider(d: Draw, at: Pt, t: number): void {
  d.circle([at[0], at[1] - 30], 8, { role: 'ink', stroke: 3, at: t });
  d.line([at[0], at[1] - 22], [at[0], at[1]], { role: 'ink', stroke: 3.5, at: t });
  d.path([[at[0], at[1]], [at[0] + 10, at[1] + 12], [at[0] + 8, at[1] + 22]], { role: 'ink', stroke: 3, at: t });
  d.path([[at[0], at[1] - 16], [at[0] + 14, at[1] - 8]], { role: 'ink', stroke: 3, at: t });
}

/** An elephant with riders on its back, standing on the ground at `x`. */
function elephantRide(d: Draw, x: number, riders: number, o: { at?: number; scale?: number; move?: { at: number; dur: number; translate: Pt } } = {}): void {
  const k = o.scale ?? 2;
  const t = o.at ?? d.t;
  animal(d, 'elephant', { at: [x, G], scale: k, start: t, move: o.move });
  const s = 26 * k;
  xs(riders, 18, x - 0.1 * s).forEach((rx, i) => {
    const seat: Pt = [rx, G - 1.45 * s];
    if (o.move) {
      // A rider moves with the elephant: draw them where it stops.
      rider(d, [seat[0] + o.move.translate[0], seat[1] + o.move.translate[1]], o.move.at + o.move.dur + 0.1 * i);
    } else {
      rider(d, seat, t + 0.3 + 0.1 * i);
    }
  });
}

/** A few grass tufts along the ground. */
function grass(d: Draw, xsAt: readonly number[], o: { at?: number } = {}): void {
  xsAt.forEach(x => d.path([[x - 6, G], [x - 3, G - 10], [x, G], [x + 3, G - 12], [x + 6, G]], { role: 'primary', stroke: 2, at: o.at }));
}

// ---------------------------------------------------------------------------------------------------
// The letter, in the order uncle अरूप tells it.

const letter: Lesson = {
  id: 'c5-hindi-ch8-letter',
  section: 'letter',
  title: b('A letter from Kaziranga', 'काजीरंगा से एक पत्र'),
  steps: [
    step(
      'who',
      b('This lesson is a letter (पत्र). चाचा अरूप writes it to the children of his family, from a trip.', 'यह पाठ एक पत्र है। चाचा अरूप यात्रा पर गए हैं और वहीं से घर के बच्चों को पत्र लिख रहे हैं।'),
      d => {
        d.rect([60, 40], [200, 170], { role: 'ink', stroke: 3, fill: 'tint' });
        lab(d, [130, 66], hi('प्रिय बच्चो,'), { size: 16, at: 0.3 });
        [90, 110, 130].forEach((y, i) => d.line([78, y], [182, y], { role: 'grid', stroke: 2, at: 0.5 + i * 0.2 }));
        lab(d, [160, 158], hi('चाचा अरूप'), { size: 14, at: 1.2 });
        arrow(d, [210, 110], [250, 110], { role: 'accent', stroke: 2.5, at: 1.4 });
        lab(d, [280, 96], b('children', 'बच्चे'), { size: 14, at: 1.5 });
      },
      ['meet'],
    ),
    step(
      'where',
      b('He is at काजीरंगा राष्ट्रीय उद्यान (national park). It is in असम, on the bank of the ब्रह्मपुत्र river.', 'चाचा काजीरंगा राष्ट्रीय उद्यान में हैं। यह असम में ब्रह्मपुत्र नदी के किनारे है।'),
      d => {
        d.path(wave([20, 70], [300, 80], 6, 3), { role: 'primary', stroke: 3 });
        d.path(wave([20, 92], [300, 102], 6, 3), { role: 'primary', stroke: 3 });
        lab(d, [160, 50], hi('ब्रह्मपुत्र'), { size: 16, at: 0.4 });
        ground(d);
        thing(d, 'tree', { at: [50, G], size: 30, start: 0.6 });
        glyph(d, rhino, { at: [170, G], size: 36, standing: true, start: 0.9 });
        thing(d, 'tree', { at: [280, G], size: 28, start: 0.7 });
        lab(d, [170, 132], b('Kaziranga, असम', 'काजीरंगा, असम'), { size: 16, at: 1.3 });
      },
      ['assam', 'national park', 'river'],
      {
        question: b('Where is Kaziranga?', 'काजीरंगा कहाँ है?'),
        options: [hi('असम'), hi('केरल'), hi('राजस्थान')],
        answer: 0,
        why: b('It is in असम, by the ब्रह्मपुत्र.', 'यह असम में, ब्रह्मपुत्र के किनारे है।'),
      },
    ),
  ],
};

const ride: Lesson = {
  id: 'c5-hindi-ch8-elephant-ride',
  section: 'letter',
  title: b('An elephant ride at dawn', 'भोर में हाथी की सवारी'),
  steps: [
    step(
      'early',
      b('They got up so early that the sun had not risen. Then they climbed on elephants to see the park.', 'वे इतनी सुबह उठे कि सूरज भी नहीं निकला था। फिर वे हाथियों पर बैठकर उद्यान देखने निकले।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 178], size: 14, start: 0.3, move: { at: 0.3, dur: 2.5, translate: [0, -50] } });
        elephantRide(d, 60, 2, { at: 0.2, move: { at: 0.6, dur: 1.6, translate: [70, 0] } });
      },
      ['elephant', 'early morning'],
    ),
    step(
      'herds',
      b('There were hundreds of animals. Herds (झुंड) of deer and wild buffalo grazed calmly, with a few one-horned rhinos.', 'उद्यान में सैकड़ों पशु थे। हिरणों और जंगली भैंसों के झुंड आराम से घास चर रहे थे; कुछ एक सींग वाले गैंडे भी थे।'),
      d => {
        ground(d);
        grass(d, [30, 130, 215, 300]);
        xs(3, 36, 66).forEach((x, i) => glyph(d, deer, { at: [x, G], size: 20, standing: true, start: 0.2 + i * 0.2 }));
        glyph(d, buffalo, { at: [176, G], size: 26, standing: true, start: 0.9 });
        glyph(d, rhino, { at: [266, G], size: 34, standing: true, start: 1.3 });
        lab(d, [66, 140], b('deer', 'हिरण'), { size: 14, at: 0.8 });
        lab(d, [176, 150], b('buffalo', 'भैंस'), { size: 14, at: 1.1 });
        lab(d, [266, 140], b('rhino', 'गैंडा'), { size: 14, at: 1.5 });
      },
      ['herd', 'deer', 'buffalo', 'grass'],
      {
        question: b('When did they set out on the elephants?', 'वे हाथियों पर कब निकले?'),
        options: [b('before sunrise', 'सूरज निकलने से पहले'), b('at noon', 'दोपहर को'), b('at night', 'रात को')],
        answer: 0,
        why: b('They woke very early; the sun was not up yet.', 'वे बहुत सवेरे उठे; तब सूरज नहीं निकला था।'),
      },
    ),
  ],
};

const doubt: Lesson = {
  id: 'c5-hindi-ch8-suspicion',
  section: 'letter',
  title: b('Who moved away, who stayed?', 'कौन हटा, कौन डटा रहा?'),
  steps: [
    step(
      'move',
      b('The deer and the buffaloes looked at them with doubt (संदेह) and moved away.', 'हिरणों और भैंसों ने उन्हें शक भरी नज़र (संदेह की दृष्टि) से देखा और दूर हट गए।'),
      d => {
        ground(d);
        elephantRide(d, 70, 1, { scale: 1.6 });
        glyph(d, deer, { at: [180, G], size: 22, standing: true, start: 0.4, move: { at: 1, dur: 1, translate: [110, 0] } });
        glyph(d, buffalo, { at: [200, G], size: 22, standing: true, start: 0.5, move: { at: 1, dur: 1, translate: [40, 0] } });
        lab(d, [230, 70], hi('संदेह'), { size: 18, at: 0.8 });
        lab(d, [230, 100], '?', { size: 24, at: 0.8 });
      },
      ['deer', 'buffalo'],
    ),
    step(
      'stay',
      b('But the rhinos did not move at all. It was the first time he had seen a one-horned rhino.', 'पर गैंडे वहीं जमे रहे। चाचा ने एक सींग वाला गैंडा पहली बार देखा।'),
      d => {
        ground(d);
        elephantRide(d, 70, 1, { scale: 1.6 });
        glyph(d, rhino, { at: [230, G], size: 46, standing: true, start: 0.4 });
        tick(d, [230, 110], 12, { at: 1 });
        lab(d, [230, 84], b('stays', 'जमा रहा'), { size: 16, at: 1.1 });
      },
      ['rhinoceros'],
      {
        question: b('Who looked at them with doubt and moved away?', 'किन्होंने संदेह से देखा और हट गए?'),
        options: [b('the deer and buffaloes', 'हिरण और भैंसें'), b('the rhinos', 'गैंडे'), b('the elephants', 'हाथी')],
        answer: 0,
        why: b('The rhinos stayed; the deer and buffaloes moved off.', 'गैंडे डटे रहे; हिरण और भैंसें हट गए।'),
      },
    ),
  ],
};

const rhinoFacts: Lesson = {
  id: 'c5-hindi-ch8-rhino',
  section: 'letter',
  title: b('The one-horned rhino', 'एक सींग वाला गैंडा'),
  steps: [
    step(
      'big',
      b('After the elephant, the rhino is the biggest animal in India. Kaziranga is famous all over the world for it.', 'हाथी के बाद गैंडा भारत का सबसे बड़ा पशु है। इसी के कारण काजीरंगा पूरी दुनिया में प्रसिद्ध है।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [90, G], scale: 2.4 });
        lab(d, [90, 66], b('1st: elephant', 'पहला: हाथी'), { size: 14, at: 0.4 });
        glyph(d, rhino, { at: [240, G], size: 48, standing: true, start: 0.8 });
        lab(d, [240, 112], b('2nd: rhino', 'दूसरा: गैंडा'), { size: 14, at: 1.2 });
      },
      ['rhinoceros', 'elephant', 'famous'],
    ),
    step(
      'where',
      b('It is called the Indian rhino (भारतीय गैंडा). It lives only in the forests of India and Nepal.', 'इसे भारतीय गैंडा (इंडियन राइनो) भी कहते हैं। यह केवल भारत और नेपाल के जंगलों में मिलता है।'),
      d => {
        card(d, [100, 50], 110, 40, hi('भारत'), { size: 20, mark: true });
        card(d, [230, 50], 110, 40, hi('नेपाल'), { size: 20, mark: true, at: 0.4 });
        ground(d);
        glyph(d, rhino, { at: [160, G], size: 50, standing: true, start: 0.8 });
      },
      ['rhinoceros'],
    ),
    step(
      'armour',
      b('Its body has thick folds of skin. They look like armour (कवच) that it is wearing.', 'इसके शरीर की खाल पर मोटी तहें होती हैं, मानो इसने कवच पहन रखा हो।'),
      d => {
        ground(d);
        glyph(d, rhino, { at: [160, G], size: 80, standing: true });
        [-0.45, 0.05, 0.4].forEach((x, i) =>
          d.path(
            ([[x, -0.4], [x - 0.08, 0.05], [x, 0.55]] as Pt[]).map(([u, v]) => [160 + u * 80, G + (v - 1) * 80] as Pt),
            { role: 'accent', stroke: 4, at: 0.6 + i * 0.3 },
          ),
        );
        lab(d, [160, 50], hi('कवच जैसी तहें'), { size: 18, at: 1.6 });
      },
      ['armour'],
      {
        question: b('Where is the Indian rhino found?', 'भारतीय गैंडा कहाँ पाया जाता है?'),
        options: [b('only in India and Nepal', 'केवल भारत और नेपाल में'), b('all over the world', 'पूरी दुनिया में'), b('only in zoos', 'केवल चिड़ियाघर में')],
        answer: 0,
        why: b('The letter says it lives only in India and Nepal.', 'पत्र के अनुसार यह केवल भारत और नेपाल में मिलता है।'),
      },
    ),
  ],
};

const krishna: Lesson = {
  id: 'c5-hindi-ch8-krishna',
  section: 'letter',
  title: b('The mahout’s story', 'महावत की कहानी'),
  steps: [
    step(
      'idea',
      b('The mahout (महावत, the elephant driver) told a story. Once Lord कृष्ण thought: let a rhino go to battle, not an elephant.', 'हाथी चलाने वाले महावत ने एक कहानी सुनाई। एक बार भगवान कृष्ण ने सोचा: युद्ध में हाथी की जगह गैंडे को भेजें।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [70, G], scale: 1.8 });
        cross(d, [70, 130], 18, { at: 0.8 });
        arrow(d, [125, 160], [175, 160], { role: 'accent', stroke: 2.5, at: 1 });
        glyph(d, rhino, { at: [250, G], size: 44, standing: true, start: 1.2 });
        bubble(d, [180, 50], 150, 34, b('a rhino for war?', 'युद्ध में गैंडा?'), [240, 130], { at: 1.5 });
      },
      ['driver', 'elephant'],
    ),
    step(
      'train',
      b('He put armour on the rhino and trained it. But the rhino could not follow the orders.', 'उन्होंने गैंडे को कवच पहनाया और अभ्यास कराया। पर गैंडा आदेश नहीं मान पाया।'),
      d => {
        ground(d);
        glyph(d, rhino, { at: [190, G], size: 56, standing: true });
        d.rect([150, 152], [222, 168], { role: 'accent', stroke: 3, fill: 'tint', at: 0.6 });
        lab(d, [190, 102], hi('कवच'), { size: 16, at: 0.8 });
        person(d, { at: [60, G], pose: 'point', look: 'adult', height: 110, start: 0.3 });
        lab(d, [280, 80], '?', { size: 30, at: 1.4 });
      },
      ['armour'],
    ),
    step(
      'back',
      b('So कृष्ण sent it back to the forest, armour and all. That, says the story, is why it still wears its "armour".', 'तब कृष्ण ने उसे कवच समेत ही वन में लौटा दिया। कहानी कहती है, इसीलिए गैंडे पर आज भी "कवच" है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [250, G], size: 40 });
        thing(d, 'tree', { at: [295, G], size: 32, start: 0.2 });
        glyph(d, rhino, { at: [60, G], size: 40, standing: true, start: 0.3, move: { at: 0.6, dur: 1.6, translate: [110, 0] } });
        lab(d, [270, 70], b('forest', 'वन'), { size: 16, at: 1.8 });
      },
      ['armour', 'rhinoceros'],
      {
        question: b('Why did कृष्ण give up the idea?', 'कृष्ण ने यह विचार क्यों छोड़ दिया?'),
        options: [b('the rhino could not obey orders', 'गैंडा आदेश नहीं मान पाया'), b('the rhino was too small', 'गैंडा बहुत छोटा था'), b('the armour broke', 'कवच टूट गया')],
        answer: 0,
        why: b('Trained in armour, it still could not follow orders.', 'कवच और अभ्यास के बाद भी वह आदेश नहीं मान पाया।'),
      },
    ),
  ],
};

const hunting: Lesson = {
  id: 'c5-hindi-ch8-hunting',
  section: 'letter',
  title: b('Why rhinos became few', 'गैंडे कम क्यों हुए'),
  steps: [
    step(
      'once',
      b('Hundreds of years ago, rhinos lived all the way from पेशावर in the west to असम in the east.', 'बहुत पुराने समय में गैंडे दूर-दूर तक फैले थे: पश्चिम के पेशावर से पूर्व के असम तक।'),
      d => {
        d.line([30, 110], [290, 110], { role: 'grid', stroke: 2 });
        lab(d, [50, 92], hi('पेशावर'), { size: 15 });
        lab(d, [270, 92], hi('असम'), { size: 15 });
        lab(d, [50, 134], b('west', 'पश्चिम'), { size: 13 });
        lab(d, [270, 134], b('east', 'पूर्व'), { size: 13 });
        xs(4, 70).forEach((x, i) => glyph(d, rhino, { at: [x, 210], size: 22, standing: true, start: 0.4 + i * 0.3 }));
      },
      ['west', 'rhinoceros'],
    ),
    step(
      'horn',
      b('People hunted them for their horn. They believed the horn worked as a medicine. Scientists later proved it does not.', 'लोगों ने सींग के लिए उनका शिकार किया। वे सींग को दवा मानते थे। बाद में वैज्ञानिकों ने बताया कि उसमें ऐसा कुछ नहीं।'),
      d => {
        glyph(d, rhino, { at: [100, 190], size: 56, standing: true });
        d.circle([100 + 0.9 * 56, 190 - 56 - 0.03 * 56], 14, { role: 'accent', stroke: 3, at: 0.6 });
        lab(d, [100, 70], b('horn = medicine?', 'सींग = दवा?'), { size: 16, at: 0.8 });
        cross(d, [250, 100], 24, { at: 1.4 });
        lab(d, [250, 150], b('scientists: no', 'वैज्ञानिक: नहीं'), { size: 15, at: 1.6 });
      },
      ['medicine', 'scientist'],
    ),
    step(
      'kaziranga',
      b('So many were killed that few are left. More than half of them live in Kaziranga, so animal lovers come from all over the world.', 'इतना शिकार हुआ कि अब गैंडे कम बचे हैं। उनमें आधे से ज़्यादा काजीरंगा में हैं; दुनिया भर से पशु-प्रेमी उन्हें देखने आते हैं।'),
      d => {
        d.rect([40, 50], [280, 100], { role: 'ink', stroke: 2.5 });
        d.rect([40, 50], [175, 100], { role: 'accent', stroke: 3, fill: 'tint', at: 0.6 });
        lab(d, [108, 82], hi('काजीरंगा'), { size: 16, at: 0.9 });
        lab(d, [228, 82], b('elsewhere', 'बाकी'), { size: 14, at: 0.9 });
        lab(d, [160, 132], b('more than half', 'आधे से ज़्यादा'), { size: 18, at: 1.2 });
        glyph(d, rhino, { at: [160, 214], size: 26, standing: true, start: 1.4 });
      },
      ['rhinoceros', 'famous'],
      {
        question: b('Why were rhinos hunted?', 'गैंडों का शिकार क्यों हुआ?'),
        options: [b('for their horn', 'सींग के लिए'), b('for their milk', 'दूध के लिए'), b('for their wool', 'ऊन के लिए')],
        answer: 0,
        why: b('People wrongly thought the horn was a medicine.', 'लोग गलती से सींग को दवा मानते थे।'),
      },
    ),
  ],
};

const mother: Lesson = {
  id: 'c5-hindi-ch8-mother',
  section: 'letter',
  title: b('A mother rhino and her baby', 'मादा गैंडा और उसका बच्चा'),
  steps: [
    step(
      'see',
      b('Further on they saw a mother (मादा) rhino with her baby. The mahout did not take them close.', 'आगे एक मादा गैंडा अपने बच्चे के साथ दिखी। महावत उन्हें पास नहीं ले गए।'),
      d => {
        ground(d);
        elephantRide(d, 60, 2, { scale: 1.6 });
        glyph(d, rhino, { at: [220, G], size: 40, standing: true, start: 0.5 });
        glyph(d, rhino, { at: [286, G], size: 20, standing: true, start: 0.8 });
        d.line([135, 110], [135, 196], { role: 'accent', stroke: 2.5, dash: true, at: 1.1 });
        lab(d, [220, 126], hi('मादा'), { size: 15, at: 1 });
        lab(d, [286, 150], b('baby', 'बच्चा'), { size: 14, at: 1.1 });
      },
      ['female', 'rhinoceros'],
    ),
    step(
      'why',
      b('A mother rhino with a baby can turn fierce (हिंसक). If an elephant comes near, she may attack it.', 'बच्चा साथ हो तो मादा गैंडा हिंसक हो जाती है। हाथी पास आए तो वह हमला कर सकती है।'),
      d => {
        ground(d);
        glyph(d, rhino, { at: [180, G], size: 50, standing: true, facing: 'left' });
        glyph(d, rhino, { at: [276, G], size: 22, standing: true, start: 0.3, facing: 'left' });
        arrow(d, [120, 150], [50, 150], { role: 'accent', stroke: 3, at: 0.8 });
        lab(d, [180, 96], hi('हिंसक'), { size: 18, at: 1 });
      },
      ['rhinoceros'],
      {
        question: b('When does a mother rhino become fierce?', 'मादा गैंडा कब हिंसक हो जाती है?'),
        options: [b('when her baby is with her', 'जब बच्चा साथ हो'), b('when it rains', 'जब बारिश हो'), b('when she is asleep', 'जब वह सो रही हो')],
        answer: 0,
        why: b('She guards her baby and may attack.', 'वह बच्चे की रक्षा के लिए हमला कर सकती है।'),
      },
    ),
  ],
};

const deerKinds: Lesson = {
  id: 'c5-hindi-ch8-deer',
  section: 'letter',
  title: b('Four kinds of deer', 'चार तरह के हिरण'),
  steps: [
    step(
      'four',
      b(`Kaziranga has ${DEER_KINDS.length} kinds of deer: ${DEER_KINDS.map(k => k.en).join(', ')}.`, `काजीरंगा में ${DEER_KINDS.length} तरह के हिरण हैं: ${DEER_KINDS.map(k => k.hi).join(', ')}।`),
      d => {
        DEER_KINDS.forEach((k, i) => {
          const x = i % 2 ? 236 : 84;
          const y = i < 2 ? 100 : 206;
          glyph(d, deer, { at: [x, y], size: 22, standing: true, start: i * 0.5 });
          lab(d, [x, y - 56], hi(k.hi), { size: 14, at: i * 0.5 + 0.2 });
        });
      },
      ['deer'],
    ),
    step(
      'boar',
      b('They also saw wild boars (जंगली सूअर) in the park.', 'उन्हें वहाँ जंगली सूअर भी दिखाई दिए।'),
      d => {
        ground(d);
        grass(d, [40, 170, 300]);
        glyph(d, boar, { at: [110, G], size: 40, standing: true });
        glyph(d, boar, { at: [236, G], size: 30, standing: true, start: 0.4, facing: 'left' });
        lab(d, [170, 90], hi('जंगली सूअर'), { size: 18, at: 0.8 });
      },
      [],
      {
        question: b('How many kinds of deer live in Kaziranga?', 'काजीरंगा में कितनी तरह के हिरण हैं?'),
        options: [2, DEER_KINDS.length, 6].map(n => hi(String(n))),
        answer: 1,
        why: b('भौंकने वाला, बौना सूअर, दलदली and साँभर: four.', 'भौंकने वाला, बौना सूअर, दलदली और साँभर: चार।'),
      },
    ),
  ],
};

const beel: Lesson = {
  id: 'c5-hindi-ch8-beel',
  section: 'letter',
  title: b('The बील full of birds', 'पक्षियों से भरी बील'),
  steps: [
    step(
      'jeep',
      b('The first trip ended too soon; he wanted more. Next day, after breakfast, they went by jeep with a forest guard.', 'पहली यात्रा जल्दी खत्म हो गई; मन नहीं भरा। अगले दिन नाश्ते के बाद वे जीप में निकले; साथ में वन संरक्षक था।'),
      d => {
        ground(d);
        glyph(d, jeep, { at: [60, G], size: 44, standing: true, move: { at: 0.3, dur: 1.6, translate: [150, 0] } });
        lab(d, [210, 120], hi('जीप'), { size: 18, at: 2 });
      },
      ['जीप', 'driver'],
    ),
    step(
      'birds',
      b('The driver took them to a बील, which means a lake (झील). Hundreds of birds were there: pelicans, सारस, बगुले, कलहोन.', 'ड्राइवर उन्हें एक बील यानी झील पर ले गया। वहाँ सैकड़ों पक्षी थे: पेलिकन, सारस, बगुले और कलहोन।'),
      d => {
        d.path(wave([20, 200], [300, 200], 3, 6), { role: 'primary', stroke: 2.5 });
        glyph(d, pelican, { at: [60, 190], size: 30, standing: true });
        glyph(d, sarus, { at: [130, 190], size: 40, standing: true, start: 0.3 });
        glyph(d, egret, { at: [200, 190], size: 34, standing: true, start: 0.6 });
        animal(d, 'bird', { at: [270, 190], scale: 0.7, start: 0.9 });
        BEEL_BIRDS.forEach((w, i) => lab(d, [nth([60, 130, 200, 270], i), 224], hi(w), { size: 13, at: 1.1 + i * 0.2 }));
      },
      ['lake', 'aquatic'],
    ),
    step(
      'otters',
      b('Some otters (ऊदबिलाव) were jumping and playing in the water. He had never seen so many birds in one place.', 'बील के पानी में कुछ ऊदबिलाव उछल-कूद कर रहे थे। एक जगह इतने पक्षी चाचा ने पहले कभी नहीं देखे थे।'),
      d => {
        glyph(d, otter, { at: [100, 140], size: 60 });
        glyph(d, otter, { at: [240, 150], size: 44, start: 0.5, facing: 'left' });
        lab(d, [170, 60], hi('ऊदबिलाव'), { size: 18, at: 1 });
      },
      ['aquatic'],
      {
        question: b('What is a बील?', '"बील" का अर्थ क्या है?'),
        options: [b('a lake', 'झील'), b('a hill', 'पहाड़ी'), b('a road', 'सड़क')],
        answer: 0,
        why: b('The letter says बील means a झील, a lake.', 'पत्र में बताया है: बील यानी झील।'),
      },
    ),
  ],
};

const herd: Lesson = {
  id: 'c5-hindi-ch8-herd',
  section: 'letter',
  title: b('A herd of wild elephants', 'जंगली हाथियों का झुंड'),
  steps: [
    step(
      'herd',
      b(`On the way back they were in luck: a herd of wild elephants, with ${HERD_BABIES[0]} or ${HERD_BABIES[1]} babies!`, `लौटते समय किस्मत खुल गई: सामने जंगली हाथियों का झुंड था, जिसमें ${HERD_BABIES[0]}-${HERD_BABIES[1]} बच्चे थे!`),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [60, G], scale: 1.8 });
        xs(HERD_BABIES[0], 40, 210).forEach((x, i) => animal(d, 'elephant', { at: [x, G], scale: 0.7, start: 0.4 + i * 0.2 }));
        lab(d, [210, 120], b(`${HERD_BABIES[0]}–${HERD_BABIES[1]} babies`, `${HERD_BABIES[0]}-${HERD_BABIES[1]} बच्चे`), { size: 16, at: 1.6 });
      },
      ['elephant', 'herd'],
    ),
    step(
      'guard',
      b('One huge elephant stood and kept watch (निगरानी) until the whole herd had crossed the road.', 'जब तक पूरे झुंड ने रास्ता पार नहीं किया, एक विशाल हाथी खड़ा होकर निगरानी करता रहा।'),
      d => {
        ground(d);
        d.line([110, 206], [310, 206], { role: 'grid', stroke: 2, dash: true });
        animal(d, 'elephant', { at: [60, G], scale: 2.2 });
        lab(d, [60, 66], hi('निगरानी'), { size: 16, at: 0.3 });
        xs(3, 44, 150).forEach((x, i) => animal(d, 'elephant', { at: [x, G], scale: 0.8, start: 0.3 + i * 0.1, move: { at: 0.6, dur: 1.8, translate: [90, 0] } }));
      },
      ['elephant', 'निगरानी'],
      {
        question: b('How long did the big elephant keep watch?', 'विशाल हाथी कब तक निगरानी करता रहा?'),
        options: [b('till the whole herd crossed', 'जब तक पूरा झुंड पार न हुआ'), b('till the jeep left', 'जब तक जीप न गई'), b('till the tiger left', 'जब तक बाघ न गया')],
        answer: 0,
        why: b('It stood guard while the herd crossed the road.', 'झुंड के रास्ता पार करने तक वह पहरा देता रहा।'),
      },
    ),
  ],
};

const tigerNight: Lesson = {
  id: 'c5-hindi-ch8-tiger',
  section: 'letter',
  title: b('The tiger nobody saw, and a lesson', 'जो बाघ नहीं दिखा, और एक सीख'),
  steps: [
    step(
      'night',
      b('Kaziranga has meat-eating Royal Bengal tigers too, but they saw none. The guide said tigers come out only at night.', 'यहाँ मांस खाने वाले रॉयल बंगाल टाइगर भी रहते हैं, पर उन्हें एक भी नहीं दिखा। गाइड बोला: बाघ तो रात को ही बाहर आते हैं।'),
      d => {
        thing(d, 'moon', { at: [260, 54], size: 20 });
        ([[60, 50], [120, 40], [190, 60]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 7, start: 0.2 + i * 0.1 }));
        ground(d);
        glyph(d, tiger, { at: [150, G], size: 60, standing: true, start: 0.6 });
        lab(d, [150, 84], b('only at night', 'केवल रात में'), { size: 16, at: 1.2 });
      },
      ['night'],
    ),
    step(
      'peace',
      b('Many kinds of animals live there side by side, in peace. Uncle wonders: why can’t people live like that too?', 'वहाँ अलग-अलग जाति के पशु शांति से साथ-साथ रहते हैं। चाचा सोचते हैं: मनुष्य भी ऐसे मिल-जुलकर क्यों न रहे?'),
      d => {
        ground(d);
        glyph(d, deer, { at: [44, G], size: 20, standing: true });
        glyph(d, rhino, { at: [116, G], size: 26, standing: true, start: 0.2 });
        animal(d, 'elephant', { at: [200, G], scale: 1.2, start: 0.4 });
        person(d, { at: [276, G], pose: 'wave', look: 'girl', height: 80, facing: 'left', start: 0.8 });
        lab(d, [160, 80], b('together, in peace', 'साथ-साथ, शांति से'), { size: 18, at: 1.2 });
      },
      ['natural'],
      {
        question: b('Why did they not see a tiger?', 'उन्हें बाघ क्यों नहीं दिखा?'),
        options: [b('tigers come out only at night', 'बाघ रात में ही निकलते हैं'), b('there are no tigers there', 'वहाँ बाघ हैं ही नहीं'), b('tigers live in the lake', 'बाघ झील में रहते हैं')],
        answer: 0,
        why: b('The guide said tigers are hard to see by day.', 'गाइड ने कहा कि बाघ दिन में मुश्किल से दिखते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const lookAlike: Lesson = {
  id: 'c5-hindi-ch8-look-alike',
  section: 'language',
  title: b('Words that look almost alike', 'मिलते-जुलते शब्द'),
  steps: [
    step(
      'aur-or',
      b('और (and) and ओर (towards) differ by one mark. कि joins two parts of a sentence; की shows "of".', 'और (तथा) और ओर (तरफ़) में बस एक मात्रा का फ़र्क है। "कि" वाक्य जोड़ता है; "की" संबंध बताता है।'),
      d => {
        card(d, [90, 50], 100, 50, hi('और'), { size: 26 });
        card(d, [230, 50], 100, 50, hi('ओर'), { size: 26, mark: true, at: 0.4 });
        lab(d, [90, 96], b('and', 'तथा'), { size: 14, at: 0.3 });
        lab(d, [230, 96], b('towards', 'तरफ़'), { size: 14, at: 0.5 });
        card(d, [90, 150], 100, 50, hi('कि'), { size: 26, at: 0.8 });
        card(d, [230, 150], 100, 50, hi('की'), { size: 26, mark: true, at: 1.1 });
        lab(d, [90, 196], b('joins', 'जोड़ता'), { size: 14, at: 0.9 });
        lab(d, [230, 196], b('of', 'संबंध'), { size: 14, at: 1.2 });
      },
      [],
    ),
    step(
      'pahli',
      b('पहले means earlier; पहली means first, used with a feminine word like बार: "पहली बार".', '"पहले" का अर्थ है पहले समय में; "पहली" स्त्रीलिंग शब्द के साथ आता है, जैसे "पहली बार"।'),
      d => {
        card(d, [90, 70], 110, 50, hi('पहले'), { size: 24 });
        card(d, [230, 70], 110, 50, hi('पहली'), { size: 24, mark: true, at: 0.4 });
        lab(d, [230, 140], hi('पहली बार'), { size: 22, at: 0.8 });
        glyph(d, rhino, { at: [230, 214], size: 20, standing: true, start: 1 });
      },
      [],
      {
        question: b('Which fits? "झील की ___ चलो" (walk towards the lake)', 'कौन-सा ठीक है? "झील की ___ चलो"'),
        options: [hi('ओर'), hi('और')],
        answer: 0,
        why: b('ओर means towards.', '"ओर" का अर्थ है तरफ़।'),
      },
    ),
  ],
};

const groups: Lesson = {
  id: 'c5-hindi-ch8-groups',
  section: 'language',
  title: b('Words for a group', 'समूह के शब्द'),
  steps: [
    step(
      'jhund',
      b('"हाथियों का झुंड" means a group of elephants. Many groups have their own word, like अंगूरों का गुच्छा.', '"हाथियों का झुंड" यानी हाथियों का समूह। अलग समूहों के अपने शब्द होते हैं, जैसे अंगूरों का गुच्छा।'),
      d => {
        ground(d);
        xs(3, 60, 96).forEach((x, i) => animal(d, 'elephant', { at: [x, G], scale: i === 1 ? 1.1 : 0.8, start: i * 0.2 }));
        lab(d, [90, 120], hi('झुंड'), { size: 18, at: 0.8 });
        glyph(d, grapes, { at: [240, 110], size: 40, start: 1 });
        lab(d, [240, 176], hi('गुच्छा'), { size: 18, at: 1.3 });
      },
      ['herd', 'cluster'],
    ),
    step(
      'more',
      b('मधुमक्खियों का छत्ता, चाबियों का गुच्छा, लकड़ियों का गट्ठर: each group has its word.', 'मधुमक्खियों का छत्ता, चाबियों का गुच्छा, लकड़ियों का गट्ठर: हर समूह का अपना शब्द है।'),
      d => {
        glyph(d, beehive, { at: [60, 100], size: 40 });
        lab(d, [60, 172], hi('छत्ता'), { size: 18, at: 0.3 });
        glyph(d, keyBunch, { at: [160, 100], size: 40, start: 0.6 });
        lab(d, [160, 172], hi('गुच्छा'), { size: 18, at: 0.9 });
        glyph(d, logBundle, { at: [260, 140], size: 40, standing: true, start: 1.2 });
        lab(d, [260, 172], hi('गट्ठर'), { size: 18, at: 1.5 });
      },
      ['cluster'],
    ),
    step(
      'people',
      b('भेड़ों का रेवड़ (sheep), लोगों की भीड़ (people) and विद्यार्थियों की कक्षा (students).', 'भेड़ों का रेवड़, लोगों की भीड़ और विद्यार्थियों की कक्षा।'),
      d => {
        ground(d);
        animal(d, 'lamb', { at: [36, G], scale: 0.7 });
        animal(d, 'lamb', { at: [92, G], scale: 0.7, start: 0.2 });
        lab(d, [60, 130], hi('रेवड़'), { size: 18, at: 0.4 });
        xs(4, 20, 170).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 70 + (i % 2) * 8, start: 0.6 + i * 0.1 }));
        lab(d, [170, 96], hi('भीड़'), { size: 18, at: 1.1 });
        d.rect([244, 160], [304, 168], { role: 'ink', stroke: 3, at: 1.3 });
        [252, 296].forEach(x => d.line([x, 168], [x, G], { role: 'ink', stroke: 2.5, at: 1.3 }));
        thing(d, 'book', { at: [274, 148], size: 10, start: 1.4 });
        lab(d, [274, 116], hi('कक्षा'), { size: 18, at: 1.5 });
      },
      ['भीड़'],
      {
        question: b('A group of bees is called…', 'मधुमक्खियों के समूह को कहते हैं…'),
        options: [hi('छत्ता'), hi('रेवड़'), hi('गट्ठर')],
        answer: 0,
        why: b('Bees live together in a छत्ता.', 'मधुमक्खियाँ छत्ते में साथ रहती हैं।'),
      },
    ),
  ],
};

const oneWord: Lesson = {
  id: 'c5-hindi-ch8-one-word',
  section: 'language',
  title: b('One word for many', 'अनेक शब्दों के लिए एक शब्द'),
  steps: [
    step(
      'grass',
      b('"घोड़ा घास खाता है" and "घोड़ा शाकाहारी है" say the same thing. One word, शाकाहारी, stands for "घास खाने वाला".', '"घोड़ा घास खाता है" और "घोड़ा शाकाहारी है" का अर्थ एक है। "घास खाने वाला" की जगह एक शब्द: शाकाहारी।'),
      d => {
        ground(d);
        animal(d, 'horse', { at: [90, G], scale: 0.9 });
        grass(d, [150, 162]);
        card(d, [240, 60], 130, 36, hi('घास खाने वाला'), { size: 15, at: 0.6 });
        arrow(d, [240, 80], [240, 110], { role: 'accent', stroke: 2.5, at: 0.9 });
        card(d, [240, 130], 130, 36, hi('शाकाहारी'), { size: 17, mark: true, at: 1.1 });
      },
      ['herbivore', 'horse', 'grass'],
    ),
    step(
      'tiger',
      b('The tiger eats meat: it is मांसाहारी. The deer and the rhino eat plants: they are शाकाहारी.', 'बाघ मांस खाता है, वह मांसाहारी है। हिरण और गैंडा घास-पत्ते खाते हैं, वे शाकाहारी हैं।'),
      d => {
        ground(d);
        glyph(d, tiger, { at: [80, G], size: 44, standing: true });
        lab(d, [80, 116], hi('मांसाहारी'), { size: 16, at: 0.5 });
        glyph(d, deer, { at: [200, G], size: 26, standing: true, start: 0.8 });
        glyph(d, rhino, { at: [272, G], size: 26, standing: true, start: 1 });
        lab(d, [236, 116], hi('शाकाहारी'), { size: 16, at: 1.2 });
      },
      ['herbivore'],
    ),
    step(
      'more',
      b('More pairs: देखने योग्य = दर्शनीय, प्रशंसा के योग्य = प्रशंसनीय, मधुर बोलने वाला = मृदुभाषी, सप्ताह में एक बार = साप्ताहिक.', 'और जोड़ियाँ: देखने योग्य = दर्शनीय, प्रशंसा के योग्य = प्रशंसनीय, मधुर बोलने वाला = मृदुभाषी, सप्ताह में एक बार = साप्ताहिक।'),
      d => {
        ONE_WORD.slice(2, 6).forEach((p, i) => {
          const y = 40 + i * 50;
          card(d, [96, y], 156, 38, hi(p.phrase), { size: 14, at: i * 0.4 });
          arrow(d, [178, y], [202, y], { role: 'accent', stroke: 2, at: i * 0.4 + 0.2 });
          card(d, [256, y], 100, 38, hi(p.word), { size: 15, mark: true, at: i * 0.4 + 0.3 });
        });
      },
      [],
      {
        question: b('One word for "बड़ा भाई" (elder brother)?', '"बड़ा भाई" के लिए एक शब्द?'),
        options: [hi('अग्रज'), hi('मृदुभाषी'), hi('साप्ताहिक')],
        answer: 0,
        why: b('अग्रज means the one born first: an elder brother.', 'अग्रज = जो पहले जन्मा, यानी बड़ा भाई।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// National parks and two places to visit.

const parks: Lesson = {
  id: 'c5-hindi-ch8-parks',
  section: 'parks',
  title: b('National parks of India', 'भारत के राष्ट्रीय उद्यान'),
  steps: [
    step(
      'what',
      b(`A national park is land the government keeps safe for nature; plants and animals live there freely. India has ${NATIONAL_PARKS_IN_INDIA}.`, `राष्ट्रीय उद्यान वह क्षेत्र है जिसे सरकार प्रकृति की रक्षा के लिए सुरक्षित रखती है। भारत में ${NATIONAL_PARKS_IN_INDIA} राष्ट्रीय उद्यान हैं।`),
      d => {
        ground(d);
        d.path([[30, G], [30, 120], [290, 120], [290, G]], { role: 'accent', stroke: 2.5, dash: true });
        thing(d, 'tree', { at: [70, G], size: 30, start: 0.3 });
        glyph(d, deer, { at: [146, G], size: 20, standing: true, start: 0.5 });
        glyph(d, rhino, { at: [226, G], size: 26, standing: true, start: 0.7 });
        animal(d, 'bird', { at: [262, 110], scale: 0.5, start: 0.9 });
        card(d, [160, 54], 120, 44, String(NATIONAL_PARKS_IN_INDIA), { size: 26, mark: true, at: 1.2 });
      },
      ['national park', 'natural', 'sanctuary'],
    ),
    step(
      'famous',
      b('Each park is known for something: काजीरंगा (असम) for the one-horned rhino, सुंदरबन (पश्चिम बंगाल) for the Royal Bengal tiger.', 'हर उद्यान किसी खास बात के लिए प्रसिद्ध है: काजीरंगा (असम) एक सींग वाले गैंडे के लिए, सुंदरबन (पश्चिम बंगाल) बाघ के लिए।'),
      d => {
        card(d, [82, 40], 140, 34, hi('काजीरंगा, असम'), { size: 14 });
        glyph(d, rhino, { at: [82, 160], size: 42, standing: true, start: 0.3 });
        card(d, [240, 40], 140, 34, hi('सुंदरबन, प. बंगाल'), { size: 14, at: 0.8 });
        glyph(d, tiger, { at: [240, 160], size: 42, standing: true, start: 1.1 });
        ground(d, 160);
      },
      ['assam', 'west bengal', 'famous'],
    ),
    step(
      'more',
      b('पेरियार (केरल): elephants. कान्हा (मध्य प्रदेश): बारहसिंगा. जिम कॉर्बेट (उत्तराखंड): India’s first and oldest park.', 'पेरियार (केरल): हाथी। कान्हा (मध्य प्रदेश): बारहसिंगा। जिम कॉर्बेट (उत्तराखंड): भारत का पहला और सबसे पुराना उद्यान।'),
      d => {
        (['पेरियार', 'कान्हा', 'जिम कॉर्बेट'] as const).forEach((name, i) => {
          const p = parkOf(name);
          const y = 50 + i * 64;
          card(d, [86, y], 156, 44, hi(`${p.park}, ${p.state}`), { size: 14, at: i * 0.6 });
          card(d, [240, y], 140, 44, b(p.en, p.hi), { size: 12, mark: true, at: i * 0.6 + 0.3 });
        });
      },
      ['kerala', 'madhya pradesh', 'elephant'],
      {
        question: b('Which park is famous for the one-horned rhino?', 'कौन-सा उद्यान एक सींग वाले गैंडे के लिए प्रसिद्ध है?'),
        options: [hi('काजीरंगा'), hi('पेरियार'), hi('रणथंभौर')],
        answer: 0,
        why: b('काजीरंगा, in असम, has more than half of these rhinos.', 'असम के काजीरंगा में आधे से ज़्यादा गैंडे रहते हैं।'),
      },
    ),
  ],
};

const places: Lesson = {
  id: 'c5-hindi-ch8-places',
  section: 'parks',
  title: b('लोकतक झील and कूर्ग', 'लोकतक झील और कूर्ग'),
  steps: [
    step(
      'loktak',
      b('लोकतक झील in मणिपुर seems to float. Mats of thick grass called फुमदी drift on it, and fishermen build huts on them.', 'मणिपुर की लोकतक झील तैरती-सी दिखती है। उस पर घनी घास के बड़े टुकड़े (फुमदी) तैरते हैं; मछुआरे उन पर झोंपड़ी बनाते हैं।'),
      d => {
        glyph(d, phumdi, { at: [160, 110], size: 96 });
        lab(d, [160, 34], hi('फुमदी'), { size: 18, at: 0.8 });
        lab(d, [160, 226], hi('लोकतक झील, मणिपुर'), { size: 14, at: 1 });
      },
      ['manipur', 'lake', 'fisherman'],
    ),
    step(
      'park',
      b(`The biggest फुमदी is ${PHUMDI_BIGGEST_KM2} square km. On it is the world’s only floating national park, केइबुल लामजाओ, home of the संगई deer.`, `सबसे बड़ी फुमदी ${PHUMDI_BIGGEST_KM2} वर्ग किलोमीटर की है। उस पर दुनिया का एकमात्र तैरता उद्यान केइबुल लामजाओ है; वहाँ संगई हिरण घूमता है।`),
      d => {
        glyph(d, phumdi, { at: [110, 140], size: 90 });
        glyph(d, deer, { at: [256, 160], size: 26, standing: true, start: 0.6 });
        lab(d, [256, 94], hi('संगई'), { size: 16, at: 0.9 });
        card(d, [110, 30], 150, 34, b(`${PHUMDI_BIGGEST_KM2} sq km`, `${PHUMDI_BIGGEST_KM2} वर्ग कि.मी.`), { size: 15, at: 1.1 });
      },
      ['island', 'deer', 'national park'],
    ),
    step(
      'coorg',
      b('कूर्ग in कर्नाटक has green hills, thick forests, spices, tea and coffee gardens. The कावेरी river starts there.', 'कर्नाटक का कूर्ग हरे-भरे पहाड़ों, घने जंगलों, मसालों और चाय-कॉफ़ी के बागानों से भरा है। कावेरी नदी यहीं से निकलती है।'),
      d => {
        glyph(d, hills, { at: [160, 200], size: 130, standing: true });
        thing(d, 'cloud', { at: [70, 50], size: 22, start: 0.6 });
        thing(d, 'cloud', { at: [250, 44], size: 18, start: 0.8 });
        lab(d, [160, 40], hi('कूर्ग, कर्नाटक'), { size: 16, at: 1 });
        COORG_TALUKS.forEach((t, i) => lab(d, [nth(xs(3, 100), i), 228], hi(t), { size: 13, at: 1.3 + i * 0.2 }));
      },
      ['karnataka', 'coffee', 'tea'],
      {
        question: b('What is a फुमदी?', '"फुमदी" क्या है?'),
        options: [b('a floating mat of thick grass', 'तैरती घनी घास का टुकड़ा'), b('a kind of deer', 'एक तरह का हिरण'), b('a hill in Coorg', 'कूर्ग की पहाड़ी')],
        answer: 0,
        why: b('फुमदी float on लोकतक झील; huts stand on them.', 'फुमदी लोकतक झील पर तैरती हैं; उन पर झोंपड़ियाँ हैं।'),
      },
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 8,
  topicId: 'class5.hindi.8',
  title: chapterTitle(5, 'hindi', 8),
  sections: [
    { id: 'letter', title: b('The letter', 'पत्र'), ref: '8' },
    { id: 'language', title: b('Language', 'भाषा की बात'), ref: '8' },
    { id: 'parks', title: b('Parks and places', 'उद्यान और स्थान'), ref: '8' },
  ],
  lessons: [letter, ride, doubt, rhinoFacts, krishna, hunting, mother, deerKinds, beel, herd, tigerNight, lookAlike, groups, oneWord, parks, places],
};
