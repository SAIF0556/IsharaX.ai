/**
 * Picture lessons for Class 4 Hindi, chapter 9: The Sweets’ Conference (मिठाइयों का सम्मेलन). Book: Veena, dhve109.pdf.
 * The play retold in our own words (a sweet shop shuts, the sweets meet, why doctors warn people, too much brings
 * harm, Grandpa Laddoo’s decision), then words (family names, one and many, sweets named from two words, tastes,
 * what sweets are made of, food idioms) and more (sweets of the states, a vegetables’ meeting, a chaat recipe, the
 * jalebi poem). Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch9-`. Test: __tests__/lineart/class4/hindi/chapter9.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { barfi, brinjal, grapes, greenChilli, gujhia, gulabJamun, jalebi, kadhai, karela, onion, peda, rasgulla, samosa, sweetShop, tomato } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { arrow, b, bubble, card, cross, face, hi, lab, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { heart } from '@/lineart/gen/hindi/ch1-kit';
import { laddoo, lemon, potato } from '@/lineart/gen/science/ch3-food';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The sweets in the play and how each is drawn. */
const ART = {
  लड्डू: laddoo,
  बरफ़ी: barfi,
  जलेबी: jalebi,
  रसगुल्ला: rasgulla,
  गुलाबजामुन: gulabJamun,
  पेड़ा: peda,
  कलाकंद: barfi,
  सोनपापड़ी: barfi,
  मैसूरपाक: barfi,
  इमरती: jalebi,
  गुझिया: gujhia,
} as const;
type SweetName = keyof typeof ART;

/** How the play calls each sweet, like a family member (page 105). */
export const FAMILY_NAMES = [
  ['लड्डू', 'दादा'],
  ['बरफ़ी', 'बहन'],
  ['जलेबी', 'बहन'],
  ['कलाकंद', 'भाई'],
  ['रबड़ी', 'जी'],
] as const;

/** One and many (page 111): ी → ियाँ, ई → इयाँ, ा → े; a word ending in ू stays the same. */
export function manyOf(word: string): string {
  if (word.endsWith('ी')) {
    return `${word.slice(0, -1)}ियाँ`;
  }
  if (word.endsWith('ई')) {
    return `${word.slice(0, -1)}इयाँ`;
  }
  if (word.endsWith('ा')) {
    return `${word.slice(0, -1)}े`;
  }
  return word;
}
export const ONE_WORDS = ['मिठाई', 'जलेबी', 'इमरती', 'रसगुल्ला', 'पेड़ा', 'लड्डू'] as const;

/** Sweets whose names join two words (page 111). */
export const JOINED = [
  ['रस', 'मलाई'],
  ['गुलाब', 'जामुन'],
  ['बालू', 'शाही'],
  ['मोहन', 'भोग'],
  ['कला', 'कंद'],
  ['काजू', 'कतली'],
  ['सोन', 'पापड़ी'],
  ['अंगूरी', 'पेठा'],
] as const;
export const join = ([a, c]: readonly [string, string]): string => a + c;

/** Four tastes with a food for each, and the naming word made from three of them (page 109). */
export const TASTES = [
  { taste: 'मीठा', en: 'sweet', food: 'रसगुल्ला' },
  { taste: 'खट्टा', en: 'sour', food: 'नींबू' },
  { taste: 'नमकीन', en: 'salty', food: 'समोसा' },
  { taste: 'कड़वा', en: 'bitter', food: 'करेला' },
] as const;
export const TASTE_NOUNS = [
  ['मीठा', 'मिठास'],
  ['खट्टा', 'खटास'],
  ['कड़वा', 'कड़वाहट'],
] as const;

/** What sweets are made from: the six groups of page 110, and one sweet for four of them. */
export const GROUPS = ['अनाज', 'फल-फूल', 'सूखे मेवे', 'दलहन', 'तिलहन', 'साग-भाजी'] as const;
export const MADE_FROM = [
  { sweet: 'खीर', from: 'चावल', group: 'अनाज' },
  { sweet: 'बेसन के लड्डू', from: 'चना', group: 'दलहन' },
  { sweet: 'तिल के लड्डू', from: 'तिल', group: 'तिलहन' },
  { sweet: 'गाजर का हलवा', from: 'गाजर', group: 'साग-भाजी' },
  { sweet: 'काजू कतली', from: 'काजू', group: 'सूखे मेवे' },
  { sweet: 'नारियल बरफ़ी', from: 'नारियल', group: 'फल-फूल' },
] as const;

/** Food idioms (page 110) with their meanings. */
export const IDIOMS = [
  { idiom: 'मन में लड्डू फूटना', en: 'to feel very happy', meaning: 'बहुत खुश होना' },
  { idiom: 'अंगूर खट्टे हैं', en: 'calling bad what you cannot get', meaning: 'जो न मिले, उसे बुरा बताना' },
  { idiom: 'दाल में काला होना', en: 'something is wrong', meaning: 'कुछ गड़बड़ होना' },
  { idiom: 'ऊँट के मुँह में जीरा', en: 'far too little', meaning: 'ज़रूरत से बहुत कम' },
] as const;

/** Sweets of some states: the first two are the book’s (page 109), the rest are ours. */
export const STATE_SWEETS = [
  { state: 'गोवा', sweet: 'बेबिंका' },
  { state: 'ओडिशा', sweet: 'छेना पोड़ा' },
  { state: 'पश्चिम बंगाल', sweet: 'संदेश' },
  { state: 'कर्नाटक', sweet: 'मैसूर पाक' },
  { state: 'राजस्थान', sweet: 'घेवर' },
] as const;

/** The jalebi poem: one पाव (a quarter kilo, 250 g) costs 20 rupees. */
export const PAV_GRAMS = 250;
export const PAV_PRICE = 20;
export const PAV_IN_KILO = 1000 / PAV_GRAMS;
export const priceOf = (pav: number): number => pav * PAV_PRICE;

const G = 200;

/** A sweet with its name below it. */
function sweet(d: Draw, name: SweetName, at: Pt, o: { size?: number; start?: number; label?: string; labelSize?: number } = {}): void {
  const size = o.size ?? 20;
  const start = o.start ?? d.t;
  glyph(d, ART[name], { at, size, start });
  lab(d, [at[0], at[1] + size + 18], hi(o.label ?? name), { size: o.labelSize ?? 15, at: start + 0.2 });
}

/** A bowl of rabri: a bowl with thick wavy cream. */
function rabri(d: Draw, at: Pt, start: number): void {
  thing(d, 'bowl', { at, size: 22, start });
  d.path([[at[0] - 16, at[1] - 6], [at[0] - 8, at[1] - 10], [at[0], at[1] - 6], [at[0] + 8, at[1] - 10], [at[0] + 16, at[1] - 6]], { role: 'accent', stroke: 2, at: start + 0.2 });
  lab(d, [at[0], at[1] + 40], hi('रबड़ी'), { size: 15, at: start + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// The meeting.

const shop: Lesson = {
  id: 'c4-hindi-ch9-shop',
  section: 'meeting',
  title: b('A meeting in a closed shop', 'बंद दुकान में सम्मेलन'),
  steps: [
    step(
      'close',
      b('छगनलाल the sweet-maker (हलवाई) shuts his shop and goes home. The sweets get their chance and hold a meeting (सम्मेलन).', 'छगनलाल हलवाई दुकान बंद करके घर चले जाते हैं। मौका पाकर मिठाइयाँ एक सम्मेलन करती हैं।'),
      d => {
        ground(d, G);
        glyph(d, sweetShop, { at: [100, 120], size: 76 });
        lab(d, [100, 72], hi('मिठाई'), { size: 16, at: 0.2 });
        person(d, { at: [220, G], pose: 'walk', look: 'adult', height: 100, start: 0.6, move: { at: 1, dur: 1.5, translate: [60, 0] } });
      },
      ['sweets', 'shop'],
    ),
    step(
      'chair',
      b('लड्डू दादा is made the chair (अध्यक्ष). The others sit and listen: इमरती, पेड़ा, बरफ़ी बहन, रसगुल्ला, जलेबी बहन and more.', 'लड्डू दादा अध्यक्ष बनते हैं। बाकी सब सुनने बैठते हैं: इमरती, पेड़ा, बरफ़ी बहन, रसगुल्ला, जलेबी बहन और दूसरी मिठाइयाँ।'),
      d => {
        d.rect([110, 20], [210, 90], { role: 'accent', stroke: 2.5, at: 0 });
        sweet(d, 'लड्डू', [160, 46], { size: 18, label: 'लड्डू दादा', start: 0.2 });
        (['इमरती', 'पेड़ा', 'बरफ़ी', 'रसगुल्ला', 'जलेबी'] as const).forEach((n, i) => sweet(d, n, [nth(xs(5, 60), i), 140], { size: 18, start: 0.8 + i * 0.25 }));
      },
      ['sweets'],
      {
        question: b('Who chairs the sweets’ meeting?', 'सम्मेलन का अध्यक्ष कौन है?'),
        options: [hi('लड्डू दादा'), hi('बरफ़ी बहन'), hi('छगनलाल')],
        answer: 0,
        why: b('The sweets make लड्डू दादा the chair.', 'मिठाइयाँ लड्डू दादा को अध्यक्ष बनाती हैं।'),
      },
    ),
  ],
};

const doctors: Lesson = {
  id: 'c4-hindi-ch9-doctors',
  section: 'meeting',
  title: b('Why do doctors stop people?', 'डॉक्टर क्यों रोकते हैं?'),
  steps: [
    step(
      'warn',
      b('कलाकंद भाई says: these days doctors tell some people not to eat us. सोनपापड़ी asks: do you know why?', 'कलाकंद भाई बताते हैं: आजकल डॉक्टर कुछ लोगों को हमें खाने से मना करते हैं। सोनपापड़ी पूछती है: क्यों, पता है?'),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'point', look: 'adult', height: 100 });
        sweet(d, 'कलाकंद', [220, 110], { size: 26, start: 0.4 });
        cross(d, [220, 110], 30, { at: 1 });
      },
      ['doctor', 'sweets'],
    ),
    step(
      'tease',
      b('जलेबी बहन teases: बरफ़ी बहन, you tell us! बरफ़ी is hurt: please do not make fun of me like this.', 'जलेबी बहन चिढ़ाती है: बरफ़ी बहन, तुम्हीं बता दो! बरफ़ी को बुरा लगता है: मेरा ऐसे मज़ाक मत उड़ाओ।'),
      d => {
        sweet(d, 'जलेबी', [80, 140], { size: 26 });
        sweet(d, 'बरफ़ी', [240, 140], { size: 26, start: 0.8 });
        bubble(d, [90, 50], 110, 32, b('You tell!', 'तुम बताओ!'), [84, 108], { at: 0.4 });
        bubble(d, [230, 50], 120, 32, b('Don’t tease!', 'मज़ाक मत करो!'), [236, 108], { at: 1.2 });
      },
      [],
    ),
    step(
      'sweet-words',
      b('मैसूरपाक reminds them both: our taste is sweet, so our words must be sweet too. Open your heart and spread sweetness.', 'मैसूरपाक दोनों को याद दिलाता है: हमारा स्वाद मीठा है, तो बोल भी मीठे हों। मन खोलकर मिठास फैलाओ।'),
      d => {
        sweet(d, 'मैसूरपाक', [90, 130], { size: 30 });
        heart(d, [220, 100], 30, { role: 'accent', at: 0.8 });
        xs(3, 40, 220).forEach((x, i) => d.circle([x, 170], 4, { role: 'accent', fill: 'accent', at: 1.2 + i * 0.2 }));
      },
      ['sweet', 'heart'],
      {
        question: b('What does मैसूरपाक ask everyone to do?', 'मैसूरपाक सबसे क्या करने को कहता है?'),
        options: [b('speak sweet words', 'मीठे बोल बोलना'), b('eat more sugar', 'और शक्कर खाना'), b('close the shop', 'दुकान बंद करना')],
        answer: 0,
        why: b('Sweets should spread sweetness in words too.', 'मिठाइयों को बोली में भी मिठास फैलानी चाहिए।'),
      },
    ),
  ],
};

const tooSweet: Lesson = {
  id: 'c4-hindi-ch9-too-sweet',
  section: 'meeting',
  title: b('Too much sweetness', 'बहुत ज़्यादा मिठास'),
  steps: [
    step(
      'reason',
      b('रसगुल्ला says: our very great sweetness (अति मिठास) is the reason people now keep away from us.', 'रसगुल्ला कहता है: हमारी अति मिठास ही वजह है कि लोग अब हमसे दूर रहते हैं।'),
      d => {
        sweet(d, 'रसगुल्ला', [90, 120], { size: 34 });
        ([0, 1, 2] as const).forEach(i => d.rect([190 + i * 30, 120 - i * 26], [214 + i * 30, 144 - i * 26], { stroke: 2, at: 0.6 + i * 0.3 }));
        lab(d, [230, 180], hi('अति मिठास'), { size: 17, role: 'accent', at: 1.6 });
      },
      ['sweet'],
    ),
    step(
      'tongue',
      b('गुलाबजामुन agrees: a greedy tongue (चटोरी जीभ) keeps asking for more. गुझिया adds: sugar is rising in some people’s bodies.', 'गुलाबजामुन मानता है: चटोरी जीभ और माँगती रहती है। गुझिया जोड़ती है: कुछ लोगों के शरीर में शक्कर बढ़ रही है।'),
      d => {
        sweet(d, 'गुलाबजामुन', [70, 60], { size: 22 });
        sweet(d, 'गुझिया', [70, 136], { size: 20, start: 0.6 });
        ground(d, G);
        person(d, { at: [210, G], pose: 'stand', look: 'adult', height: 110, start: 0.8 });
        arrow(d, [270, 170], [270, 70], { role: 'accent', stroke: 3, at: 1.4 });
        lab(d, [270, 54], hi('शक्कर'), { size: 15, at: 1.6 });
      },
      ['sugar', 'body'],
      {
        question: b('Rasgulla says why people avoid sweets. What is it?', 'रसगुल्ले के अनुसार लोग मिठाइयों से क्यों बचते हैं?'),
        options: [b('their great sweetness', 'उनकी अति मिठास'), b('their high price', 'उनका ऊँचा दाम'), b('their colour', 'उनका रंग')],
        answer: 0,
        why: b('Too much sweetness is the reason he gives.', 'वह अति मिठास को ही कारण बताता है।'),
      },
    ),
  ],
};

const tooMuch: Lesson = {
  id: 'c4-hindi-ch9-too-much',
  section: 'meeting',
  title: b('Too much brings harm', 'जहाँ अति, वहाँ क्षति'),
  steps: [
    step(
      'harm',
      b('रबड़ी जी says: जहाँ अति, वहाँ क्षति. अति means too much; क्षति means harm. Too much of anything hurts.', 'रबड़ी जी कहती हैं: जहाँ अति, वहाँ क्षति। अति यानी ज़रूरत से ज़्यादा; क्षति यानी नुकसान।'),
      d => {
        rabri(d, [160, 50], 0);
        glyph(d, laddoo, { at: [80, 150], size: 18, start: 0.6 });
        tick(d, [80, 196], 12, { at: 1 });
        ([[220, 160], [250, 160], [280, 160], [235, 134], [265, 134], [250, 108]] as Pt[]).forEach((c, i) => glyph(d, laddoo, { at: c, size: 14, start: 1.2 + i * 0.1 }));
        cross(d, [250, 200], 10, { at: 2 });
      },
      ['sweets'],
    ),
    step(
      'suffer',
      b('People eat too many sweets and suffer for it later.', 'लोग मिठाई खाते समय अति कर देते हैं और बाद में भुगतते हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [130, G], pose: 'bend', look: 'adult', height: 100 });
        face(d, [240, 90], 30, -1, { stroke: 2.5, at: 0.8 });
      },
      ['sad'],
      {
        question: b('What does अति mean?', 'अति का अर्थ क्या है?'),
        options: [b('too much', 'ज़रूरत से ज़्यादा'), b('a little', 'थोड़ा-सा'), b('sweet', 'मीठा')],
        answer: 0,
        why: b('अति is too much; and too much brings क्षति, harm.', 'अति यानी बहुत ज़्यादा; और अति से क्षति होती है।'),
      },
    ),
  ],
};

const decision: Lesson = {
  id: 'c4-hindi-ch9-decision',
  section: 'meeting',
  title: b('Grandpa Laddoo decides', 'लड्डू दादा का फ़ैसला'),
  steps: [
    step(
      'less',
      b('लड्डू दादा says: we must put less sugar in ourselves. गुलाबजामुन worries: then who will call us sweets?', 'लड्डू दादा कहते हैं: हमें अपने अंदर शक्कर कम करनी चाहिए। गुलाबजामुन घबराता है: फिर हमें मिठाई कौन कहेगा?'),
      d => {
        sweet(d, 'लड्डू', [80, 110], { size: 30, label: 'लड्डू दादा' });
        ([0, 1, 2] as const).forEach(i => d.rect([180 + i * 30, 70], [204 + i * 30, 94], { stroke: 2, at: 0.6, hideAt: 1.4 + i * 0.3 }));
        arrow(d, [300, 60], [300, 130], { role: 'accent', stroke: 3, at: 1.4 });
        bubble(d, [210, 180], 140, 32, b('Still sweets?', 'फिर भी मिठाई?'), [150, 140], { at: 2.2, size: 15 });
      },
      ['sugar'],
    ),
    step(
      'hearts',
      b('Laddoo explains: with less sugar we can make people’s hearts sweeter. पेड़ा adds: no one can stop sharing sweets on happy days.', 'लड्डू दादा समझाते हैं: शक्कर कम होने से ही लोगों के मन में मिठास बढ़ेगी। पेड़ा कहता है: शुभ दिनों पर मिठाई बाँटना कोई नहीं रोक सकता।'),
      d => {
        heart(d, [90, 90], 34, { role: 'accent' });
        sweet(d, 'पेड़ा', [230, 80], { size: 26, start: 0.6 });
        ground(d, G);
        xs(3, 40, 230).forEach((x, i) => person(d, { at: [x, G], pose: i === 1 ? 'hold' : 'wave', look: i === 1 ? 'girl' : 'boy', height: 60, start: 1 + i * 0.2 }));
      },
      ['heart', 'share'],
    ),
    step(
      'control',
      b('People too must control their tongue: eat sweets, but not too many; keep the body working and stay healthy. The meeting ends.', 'लोग भी जीभ पर काबू रखें: मिठाई खाएँ, पर अति न करें; मेहनत करते रहें और स्वस्थ रहें। सम्मेलन खत्म होता है।'),
      d => {
        ground(d, G);
        glyph(d, laddoo, { at: [70, 130], size: 20 });
        tick(d, [70, 176], 12, { at: 0.4 });
        person(d, { at: [200, G], pose: 'run', look: 'girl', height: 100, start: 0.8 });
      },
      ['exercise', 'health'],
      {
        question: b('Which was NOT one of Grandpa Laddoo’s ideas?', 'लड्डू दादा ने कौन-सी बात नहीं कही?'),
        options: [b('never eat sweets again', 'मिठाई कभी मत खाओ'), b('put less sugar in sweets', 'मिठाई में शक्कर कम हो'), b('exercise and stay healthy', 'मेहनत करो, स्वस्थ रहो')],
        answer: 0,
        why: b('He said eat sweets, but not too many.', 'उन्होंने कहा: मिठाई खाओ, पर अति मत करो।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const names: Lesson = {
  id: 'c4-hindi-ch9-names',
  section: 'words',
  title: b('Sweets with family names', 'मिठाइयों के प्यारे नाम'),
  steps: [
    step(
      'family',
      b('In the play the sweets are called like family: लड्डू दादा, बरफ़ी बहन, कलाकंद भाई, रबड़ी जी.', 'पाठ में मिठाइयों को घर के लोगों की तरह पुकारा गया है: लड्डू दादा, बरफ़ी बहन, कलाकंद भाई, रबड़ी जी।'),
      d => {
        FAMILY_NAMES.slice(0, 4).forEach(([s, n], i) => {
          const x = nth(xs(4, 76), i);
          if (s === 'रबड़ी') {
            rabri(d, [x, 80], i * 0.4);
          } else {
            sweet(d, s, [x, 80], { size: 22, start: i * 0.4 });
          }
          card(d, [x, 170], 70, 32, hi(n), { size: 16, mark: true, at: 0.3 + i * 0.4 });
        });
      },
      ['grandfather', 'sister'],
    ),
    step(
      'new',
      b('Give your own names! The book’s example: गुलाबजामुन मामा. Ours: गुझिया चाची, पेड़ा चाचा.', 'तुम भी नाम दो! पुस्तक का उदाहरण: गुलाबजामुन मामा। हमारे: गुझिया चाची, पेड़ा चाचा।'),
      d => {
        sweet(d, 'गुलाबजामुन', [60, 90], { size: 22, label: 'गुलाबजामुन मामा', labelSize: 14 });
        sweet(d, 'गुझिया', [170, 90], { size: 22, label: 'गुझिया चाची', labelSize: 14, start: 0.6 });
        sweet(d, 'पेड़ा', [270, 90], { size: 22, label: 'पेड़ा चाचा', labelSize: 14, start: 1.2 });
      },
      ['uncle', 'aunt'],
      {
        question: b('In the play, who is called बहन?', 'पाठ में किसे बहन कहा गया है?'),
        options: [hi('बरफ़ी'), hi('लड्डू'), hi('कलाकंद')],
        answer: 0,
        why: b('बरफ़ी बहन and जलेबी बहन; लड्डू is दादा.', 'बरफ़ी बहन और जलेबी बहन; लड्डू तो दादा हैं।'),
      },
    ),
  ],
};

const many: Lesson = {
  id: 'c4-hindi-ch9-one-many',
  section: 'words',
  title: b('One and many', 'एकवचन और बहुवचन'),
  steps: [
    step(
      'i',
      b(`Words ending in ी or ई: जलेबी → ${manyOf('जलेबी')}, इमरती → ${manyOf('इमरती')}, मिठाई → ${manyOf('मिठाई')}.`, `ी या ई वाले शब्द: जलेबी → ${manyOf('जलेबी')}, इमरती → ${manyOf('इमरती')}, मिठाई → ${manyOf('मिठाई')}।`),
      d => {
        (['जलेबी', 'इमरती', 'मिठाई'] as const).forEach((w, i) => {
          const y = 50 + i * 62;
          card(d, [80, y], 100, 38, hi(w), { size: 18, at: i * 0.5 });
          arrow(d, [136, y], [170, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.5 });
          card(d, [240, y], 120, 38, hi(manyOf(w)), { size: 18, mark: true, at: 0.4 + i * 0.5 });
        });
      },
      ['sweets'],
    ),
    step(
      'a',
      b(`Words ending in ा change to े: रसगुल्ला → ${manyOf('रसगुल्ला')}, पेड़ा → ${manyOf('पेड़ा')}. But लड्डू stays ${manyOf('लड्डू')}!`, `ा वाले शब्द े में बदलते हैं: रसगुल्ला → ${manyOf('रसगुल्ला')}, पेड़ा → ${manyOf('पेड़ा')}। पर लड्डू तो ${manyOf('लड्डू')} ही रहता है!`),
      d => {
        sweet(d, 'रसगुल्ला', [60, 50], { size: 18 });
        arrow(d, [100, 50], [140, 50], { role: 'accent', stroke: 2.5, at: 0.4 });
        card(d, [210, 50], 110, 36, hi(manyOf('रसगुल्ला')), { size: 18, mark: true, at: 0.6 });
        xs(3, 40, 90).forEach((x, i) => glyph(d, laddoo, { at: [x, 160], size: 15, start: 1.2 + i * 0.15 }));
        card(d, [230, 160], 100, 36, hi(manyOf('लड्डू')), { size: 18, mark: true, at: 1.8 });
      },
      [],
      {
        question: b('One पेड़ा, many…?', 'एक पेड़ा, अनेक…?'),
        options: [hi(manyOf('पेड़ा')), hi('पेड़ियाँ'), hi('पेड़ाएँ')],
        answer: 0,
        why: b('The ending ा becomes े: पेड़े.', 'अंत का ा बदलकर े: पेड़े।'),
      },
    ),
  ],
};

const joined: Lesson = {
  id: 'c4-hindi-ch9-joined-names',
  section: 'words',
  title: b('Two words make one sweet', 'दो शब्द, एक मिठाई'),
  steps: [
    step(
      'three',
      b(`Some sweet names join two words: रस + मलाई = ${join(nth(JOINED, 0))}, गुलाब + जामुन = ${join(nth(JOINED, 1))}.`, `कुछ मिठाइयों के नाम दो शब्दों से बनते हैं: रस + मलाई = ${join(nth(JOINED, 0))}, गुलाब + जामुन = ${join(nth(JOINED, 1))}।`),
      d => {
        JOINED.slice(0, 3).forEach((pair, i) => {
          const y = 46 + i * 64;
          card(d, [50, y], 70, 36, hi(pair[0]), { size: 17, at: i * 0.6 });
          lab(d, [96, y + 6], '+', { size: 20, at: 0.1 + i * 0.6 });
          card(d, [142, y], 70, 36, hi(pair[1]), { size: 17, at: 0.2 + i * 0.6 });
          lab(d, [190, y + 6], '=', { size: 20, at: 0.3 + i * 0.6 });
          card(d, [254, y], 104, 36, hi(join(pair)), { size: 17, mark: true, at: 0.4 + i * 0.6 });
        });
      },
      ['sweets'],
    ),
    step(
      'more',
      b('More: मोहन + भोग, कला + कंद, काजू + कतली, सोन + पापड़ी, अंगूरी + पेठा.', 'और भी: मोहन + भोग, कला + कंद, काजू + कतली, सोन + पापड़ी, अंगूरी + पेठा।'),
      d => {
        JOINED.slice(3).forEach((pair, i) => {
          const y = 30 + i * 42;
          lab(d, [100, y + 6], `${pair[0]} + ${pair[1]}`, { size: 16, at: i * 0.4 });
          arrow(d, [170, y], [196, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          card(d, [254, y], 104, 32, hi(join(pair)), { size: 16, mark: true, at: 0.3 + i * 0.4 });
        });
      },
      [],
      {
        question: b('काजू + ? = काजूकतली', 'काजू + ? = काजूकतली'),
        options: [hi('कतली'), hi('भोग'), hi('शाही')],
        answer: 0,
        why: b('काजू and कतली join to make काजूकतली.', 'काजू और कतली मिलकर काजूकतली।'),
      },
    ),
  ],
};

const tastes: Lesson = {
  id: 'c4-hindi-ch9-tastes',
  section: 'words',
  title: b('Sweet, sour, salty, bitter', 'मीठा, खट्टा, नमकीन, कड़वा'),
  steps: [
    step(
      'four',
      b('Four tastes and a food for each: मीठा रसगुल्ला, खट्टा नींबू, नमकीन समोसा, कड़वा करेला.', 'चार स्वाद, हर एक की एक चीज़: मीठा रसगुल्ला, खट्टा नींबू, नमकीन समोसा, कड़वा करेला।'),
      d => {
        const x = xs(4, 76);
        glyph(d, rasgulla, { at: [nth(x, 0), 90], size: 24 });
        glyph(d, lemon, { at: [nth(x, 1), 90], size: 24, start: 0.4 });
        glyph(d, samosa, { at: [nth(x, 2), 90], size: 24, start: 0.8 });
        glyph(d, karela, { at: [nth(x, 3), 90], size: 26, start: 1.2 });
        TASTES.forEach((t, i) => {
          card(d, [nth(x, i), 150], 68, 32, hi(t.taste), { size: 16, mark: true, at: 0.2 + i * 0.4 });
          lab(d, [nth(x, i), 190], hi(t.food), { size: 14, at: 0.3 + i * 0.4 });
        });
      },
      ['sweet', 'bitter', 'lemon'],
    ),
    step(
      'nouns',
      b('A taste word makes a naming word: मीठा → मिठास, खट्टा → खटास, कड़वा → कड़वाहट.', 'स्वाद वाले शब्द से संज्ञा बनती है: मीठा → मिठास, खट्टा → खटास, कड़वा → कड़वाहट।'),
      d => {
        TASTE_NOUNS.forEach(([t, n], i) => {
          const y = 50 + i * 62;
          card(d, [90, y], 100, 38, hi(t), { size: 18, at: i * 0.5 });
          arrow(d, [146, y], [180, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.5 });
          card(d, [240, y], 110, 38, hi(n), { size: 18, mark: true, at: 0.4 + i * 0.5 });
        });
      },
      [],
      {
        question: b('Which taste is करेला?', 'करेला कैसा होता है?'),
        options: TASTES.map(t => hi(t.taste)),
        answer: TASTES.findIndex(t => t.food === 'करेला'),
        why: b('करेला is bitter: कड़वा.', 'करेला कड़वा होता है।'),
      },
    ),
  ],
};

const madeOf: Lesson = {
  id: 'c4-hindi-ch9-made-of',
  section: 'words',
  title: b('What sweets are made of', 'मिठाई किससे बनती है'),
  steps: [
    step(
      'groups',
      b(`Sweets are made from ${GROUPS.length} groups of things: grains, fruits and flowers, dry fruits, pulses, oilseeds and vegetables.`, `मिठाइयाँ ${GROUPS.length} तरह की चीज़ों से बनती हैं: ${GROUPS.join(', ')}।`),
      d => {
        GROUPS.forEach((gname, i) => card(d, [70 + (i % 3) * 90, 70 + Math.floor(i / 3) * 70], 84, 38, hi(gname), { size: 16, at: i * 0.3 }));
        glyph(d, barfi, { at: [160, 200], size: 20, start: 2 });
      },
      ['grain', 'fruits', 'vegetables'],
    ),
    step(
      'examples',
      b('खीर is made from rice (अनाज), बेसन के लड्डू from gram (दलहन), तिल के लड्डू from sesame (तिलहन), गाजर का हलवा from carrots (साग-भाजी).', 'खीर चावल (अनाज) से, बेसन के लड्डू चने (दलहन) से, तिल के लड्डू तिल (तिलहन) से, गाजर का हलवा गाजर (साग-भाजी) से।'),
      d => {
        MADE_FROM.slice(0, 4).forEach((m, i) => {
          const y = 36 + i * 48;
          card(d, [80, y], 130, 34, hi(m.sweet), { size: 15, at: i * 0.4 });
          arrow(d, [150, y], [178, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.4 });
          lab(d, [246, y + 6], hi(`${m.from} (${m.group})`), { size: 15, at: 0.3 + i * 0.4 });
        });
      },
      ['rice', 'carrot'],
      {
        question: b('तिल (sesame) belongs to which group?', 'तिल किस समूह में आता है?'),
        options: [hi('तिलहन'), hi('दलहन'), hi('अनाज')],
        answer: 0,
        why: b('Seeds that give oil, like तिल, are तिलहन.', 'तेल देने वाले बीज, जैसे तिल, तिलहन हैं।'),
      },
    ),
  ],
};

const idioms: Lesson = {
  id: 'c4-hindi-ch9-idioms',
  section: 'words',
  title: b('Food idioms (मुहावरे)', 'खाने वाले मुहावरे'),
  steps: [
    step(
      'laddoo',
      b(`${nth(IDIOMS, 0).idiom} means ${nth(IDIOMS, 0).en}. Seeing the fair ticket, रानी felt laddoos burst in her heart!`, `${nth(IDIOMS, 0).idiom} यानी ${nth(IDIOMS, 0).meaning}। मेले का टिकट देखकर रानी के मन में लड्डू फूटने लगे!`),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'jump', look: 'girl', height: 100 });
        heart(d, [220, 90], 36, { role: 'accent', at: 0.6 });
        xs(3, 24, 220).forEach((x, i) => glyph(d, laddoo, { at: [x, 86], size: 9, start: 1 + i * 0.2 }));
      },
      ['happy'],
    ),
    step(
      'grapes',
      b(`${nth(IDIOMS, 1).idiom}: when we cannot get something, we say it is no good anyway.`, `${nth(IDIOMS, 1).idiom}: जो चीज़ न मिले, उसे बुरा बता देना।`),
      d => {
        ground(d, G);
        glyph(d, grapes, { at: [230, 40], size: 22 });
        person(d, { at: [160, G], pose: 'armsUp', look: 'boy', height: 100, start: 0.4 });
        bubble(d, [80, 70], 110, 32, b('Sour anyway!', 'खट्टे हैं!'), [140, 96], { at: 1.2 });
      },
      ['grapes', 'taste'],
    ),
    step(
      'two',
      b(`${nth(IDIOMS, 2).idiom}: ${nth(IDIOMS, 2).en}. ${nth(IDIOMS, 3).idiom}: ${nth(IDIOMS, 3).en}.`, `${nth(IDIOMS, 2).idiom}: ${nth(IDIOMS, 2).meaning}। ${nth(IDIOMS, 3).idiom}: ${nth(IDIOMS, 3).meaning}।`),
      d => {
        IDIOMS.slice(2).forEach((x, i) => {
          const y = 60 + i * 90;
          card(d, [160, y], 220, 36, hi(x.idiom), { size: 17, mark: true, at: i * 0.8 });
          lab(d, [160, y + 42], hi(x.meaning), { size: 16, role: 'primary', at: 0.4 + i * 0.8 });
        });
      },
      [],
      {
        question: b('Which idiom means to feel very happy?', 'किस मुहावरे का अर्थ बहुत खुश होना है?'),
        options: IDIOMS.slice(0, 3).map(x => hi(x.idiom)),
        answer: 0,
        why: b('मन में लड्डू फूटना: joy bursting inside.', 'मन में लड्डू फूटना: मन में खुशी फूट पड़ना।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const states: Lesson = {
  id: 'c4-hindi-ch9-state-sweets',
  section: 'more',
  title: b('Sweets of the states', 'प्रदेशों की मिठाइयाँ'),
  steps: [
    step(
      'book',
      b('Each state has its own sweets. The book names two: बेबिंका from गोवा and छेना पोड़ा from ओडिशा.', 'हर प्रदेश की अपनी मिठाइयाँ हैं। पुस्तक में दो हैं: गोवा की बेबिंका और ओडिशा का छेना पोड़ा।'),
      d => {
        STATE_SWEETS.slice(0, 2).forEach((s, i) => {
          const x = 90 + i * 140;
          card(d, [x, 70], 120, 38, hi(s.state), { size: 18, at: i * 0.6 });
          arrow(d, [x, 92], [x, 128], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.6 });
          card(d, [x, 150], 120, 38, hi(s.sweet), { size: 18, mark: true, at: 0.4 + i * 0.6 });
        });
      },
      ['state', 'sweets', 'goa'],
    ),
    step(
      'more',
      b('A few more: संदेश from West Bengal, मैसूर पाक from Karnataka, घेवर from Rajasthan.', 'कुछ और: पश्चिम बंगाल का संदेश, कर्नाटक का मैसूर पाक, राजस्थान का घेवर।'),
      d => {
        STATE_SWEETS.slice(2).forEach((s, i) => {
          const y = 50 + i * 60;
          card(d, [90, y], 130, 36, hi(s.state), { size: 16, at: i * 0.5 });
          arrow(d, [160, y], [190, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.5 });
          card(d, [250, y], 110, 36, hi(s.sweet), { size: 16, mark: true, at: 0.3 + i * 0.5 });
        });
      },
      ['karnataka', 'rajasthan'],
      {
        question: b('Which sweet does the book give for Goa?', 'पुस्तक में गोवा की कौन-सी मिठाई है?'),
        options: [hi('बेबिंका'), hi('छेना पोड़ा'), hi('घेवर')],
        answer: 0,
        why: b('Goa: बेबिंका. Odisha: छेना पोड़ा.', 'गोवा: बेबिंका। ओडिशा: छेना पोड़ा।'),
      },
    ),
  ],
};

const veggies: Lesson = {
  id: 'c4-hindi-ch9-vegetables',
  section: 'more',
  title: b('The vegetables’ meeting', 'साग-भाजियों का सम्मेलन'),
  steps: [
    step(
      'king',
      b('In the kitchen the vegetables talk too. आलू says: I am the king of vegetables! बैंगन replies: I am just as tasty!', 'रसोई में साग-भाजियाँ भी बातें करती हैं। आलू: मैं सब्ज़ियों का राजा हूँ! बैंगन: मैं भी कम स्वादिष्ट नहीं!'),
      d => {
        glyph(d, potato, { at: [80, 150], size: 34 });
        lab(d, [80, 200], hi('आलू'), { size: 16, at: 0.2 });
        glyph(d, brinjal, { at: [240, 150], size: 34, start: 0.8 });
        lab(d, [240, 200], hi('बैंगन'), { size: 16, at: 1 });
        bubble(d, [90, 50], 120, 32, b('I am king!', 'मैं राजा!'), [84, 116], { at: 0.4 });
        bubble(d, [230, 50], 120, 32, b('Me too, tasty!', 'मैं भी स्वादिष्ट!'), [236, 116], { at: 1.2 });
      },
      ['potato', 'king', 'delicious'],
    ),
    step(
      'more',
      b('Our own lines: टमाटर: I make food tangy. मिर्च: small but hot. करेला: bitter, but good for health. प्याज: I am in every curry.', 'हमारी पंक्तियाँ: टमाटर: खाना चटपटा बनाता हूँ। मिर्च: छोटी हूँ, तीखी हूँ। करेला: कड़वा, पर सेहत के लिए अच्छा। प्याज: हर सब्ज़ी में मैं।'),
      d => {
        const x = xs(4, 74);
        glyph(d, tomato, { at: [nth(x, 0), 100], size: 24 });
        glyph(d, greenChilli, { at: [nth(x, 1), 100], size: 24, start: 0.4 });
        glyph(d, karela, { at: [nth(x, 2), 100], size: 26, start: 0.8 });
        glyph(d, onion, { at: [nth(x, 3), 100], size: 24, start: 1.2 });
        (['टमाटर', 'मिर्च', 'करेला', 'प्याज'] as const).forEach((n, i) => lab(d, [nth(x, i), 160], hi(n), { size: 16, at: 0.2 + i * 0.4 }));
      },
      ['tomato', 'chilli', 'onion'],
      {
        question: b('Who calls himself the king of vegetables?', 'कौन खुद को सब्ज़ियों का राजा कहता है?'),
        options: [hi('आलू'), hi('बैंगन'), hi('करेला')],
        answer: 0,
        why: b('आलू says every vegetable dish needs him.', 'आलू कहता है: मेरे बिना सब अधूरी हैं।'),
      },
    ),
  ],
};

const chaat: Lesson = {
  id: 'c4-hindi-ch9-chaat',
  section: 'more',
  title: b('Make a tasty chaat', 'चटपटी चाट'),
  steps: [
    step(
      'bowl',
      b('Put sprouted moong and chana (अंकुरित मूँग और चने) in a bowl.', 'अंकुरित मूँग और चने एक कटोरे में लो।'),
      d => {
        thing(d, 'bowl', { at: [160, 140], size: 60 });
        xs(7, 14).forEach((x, i) => d.circle([x, 118 - (i % 2) * 6], 5, { role: 'primary', stroke: 2, at: 0.6 + i * 0.1 }));
        lab(d, [160, 210], hi('अंकुरित मूँग, चने'), { size: 16, at: 1.4 });
      },
      ['bowl'],
    ),
    step(
      'add',
      b('Add onion, tomato, cucumber, boiled potato, chilli and coriander, cut small by an elder.', 'अब प्याज, टमाटर, खीरा, उबला आलू, हरी मिर्च, धनिया मिलाओ। इन्हें कोई बड़ा बारीक काटे।'),
      d => {
        thing(d, 'bowl', { at: [160, 170], size: 50 });
        glyph(d, onion, { at: [50, 60], size: 18 });
        glyph(d, tomato, { at: [110, 50], size: 18, start: 0.3 });
        glyph(d, potato, { at: [170, 50], size: 18, start: 0.6 });
        glyph(d, greenChilli, { at: [230, 50], size: 18, start: 0.9 });
        thing(d, 'leaf', { at: [285, 60], size: 16, start: 1.2 });
        arrow(d, [160, 84], [160, 124], { role: 'accent', stroke: 3, at: 1.6 });
      },
      ['onion', 'tomato', 'potato'],
    ),
    step(
      'mix',
      b('Add salt, chaat masala, lemon juice and roasted cumin. Mix well. Your tasty, healthy chaat is ready!', 'नमक, चाट मसाला, नींबू का रस और भुना जीरा डालो। अच्छी तरह मिलाओ। स्वादिष्ट, पौष्टिक चाट तैयार!'),
      d => {
        thing(d, 'bowl', { at: [140, 160], size: 56 });
        xs(7, 14, 140).forEach((x, i) => d.circle([x, 140 - (i % 2) * 6], 5, { role: 'primary', stroke: 2, at: 0.2 }));
        glyph(d, lemon, { at: [260, 70], size: 22 });
        thing(d, 'spoon', { at: [150, 110], size: 30, start: 0.6, move: { at: 1, dur: 1.2, rotate: { c: [150, 140], deg: 40 } } });
        tick(d, [270, 170], 14, { at: 2 });
      },
      ['lemon', 'salt', 'mix'],
      {
        question: b('What goes into the bowl first?', 'कटोरे में सबसे पहले क्या डालते हैं?'),
        options: [b('sprouted moong and chana', 'अंकुरित मूँग और चने'), b('lemon juice', 'नींबू का रस'), b('chaat masala', 'चाट मसाला')],
        answer: 0,
        why: b('Start with the sprouts; add the rest after.', 'पहले अंकुरित दाने, बाकी सब बाद में।'),
      },
    ),
  ],
};

const jalebiPoem: Lesson = {
  id: 'c4-hindi-ch9-jalebi-poem',
  section: 'more',
  title: b('The jalebi poem', 'कविता: जलेबी'),
  steps: [
    step(
      'seller',
      b(`चंदू चाचा sells hot jalebis: one पाव (${PAV_GRAMS} g) for ${PAV_PRICE} rupees.`, `चंदू चाचा गरमागरम जलेबियाँ बेचते हैं: एक पाव (${PAV_GRAMS} ग्राम) ${PAV_PRICE} रुपये में।`),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'hold', look: 'adult', height: 110 });
        d.rect([140, 130], [290, 200], { stroke: 3, at: 0.4 });
        xs(3, 40, 215).forEach((x, i) => glyph(d, jalebi, { at: [x, 112], size: 16, start: 0.8 + i * 0.2 }));
        card(d, [215, 166], 110, 34, hi(`1 पाव = ₹${PAV_PRICE}`), { size: 16, mark: true, at: 1.6 });
      },
      ['uncle', 'sell'],
    ),
    step(
      'shape',
      b('A jalebi is twisty inside and round outside. Granny (दादी) wonders: how does the juice get in?', 'जलेबी अंदर से टेढ़ी-मेढ़ी, बाहर से गोल है। दादी सोचती हैं: इसमें रस कैसे भरता है?'),
      d => {
        glyph(d, jalebi, { at: [100, 110], size: 60 });
        ground(d, G);
        person(d, { at: [250, G], pose: 'stand', look: 'woman', height: 110, facing: 'left', start: 0.6 });
        lab(d, [250, 40], '?', { size: 30, role: 'accent', at: 1.2 });
      },
      ['grandmother'],
    ),
    step(
      'syrup',
      b('It is fried in a hot pan (कड़ाही), then dipped in sugar syrup (चाशनी). It turns juicy, and they sell fast!', 'पहले गरम कड़ाही में तली जाती है, फिर चाशनी में डूबती है। रसीली हो जाती है, और फटाफट बिकती है!'),
      d => {
        glyph(d, kadhai, { at: [90, 130], size: 56 });
        glyph(d, jalebi, { at: [90, 132], size: 18, start: 0.4 });
        arrow(d, [160, 120], [200, 120], { role: 'accent', stroke: 3, at: 1 });
        thing(d, 'bowl', { at: [255, 140], size: 44, start: 1.2 });
        glyph(d, jalebi, { at: [255, 140], size: 18, start: 1.6 });
        lab(d, [255, 200], hi('चाशनी'), { size: 16, at: 1.8 });
      },
      ['sugar'],
      {
        question: b(`One पाव costs ₹${PAV_PRICE}. What do 2 पाव cost?`, `एक पाव ₹${PAV_PRICE} का। 2 पाव कितने के?`),
        options: [priceOf(2), PAV_PRICE + 2, priceOf(4)].map(n => b(`₹${n}`, `₹${n}`)),
        answer: 0,
        why: b(`${PAV_PRICE} + ${PAV_PRICE} = ${priceOf(2)}.`, `${PAV_PRICE} + ${PAV_PRICE} = ${priceOf(2)}।`),
      },
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 9,
  topicId: 'class4.hindi.9',
  title: chapterTitle(4, 'hindi', 9),
  sections: [
    { id: 'meeting', title: b('The sweets’ meeting', 'मिठाइयों का सम्मेलन'), ref: '9' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '9' },
    { id: 'more', title: b('More to enjoy', 'और भी मिठास'), ref: '9' },
  ],
  lessons: [shop, doctors, tooSweet, tooMuch, decision, names, many, joined, tastes, madeOf, idioms, states, veggies, chaat, jalebiPoem],
};
