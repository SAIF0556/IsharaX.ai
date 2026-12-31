/**
 * Picture lessons for Class 5 Hindi, chapter 4: Sangken (साङकेन). Book: Veena, ehve104.pdf.
 * The story retold in our own words (वल्लरी moves from Delhi to चौखाम in Arunachal Pradesh, visits her friend
 * चाऊतान, joins a procession to a new bamboo temple by the river, and is soaked with water on साङकेन, the new year),
 * then relatives and blessings, words that mean the same, “जहाँ देखो … ही …”, one and many (वचन), quotation
 * marks, alphabetical order, what grain and milk become, greetings, Arunachal Pradesh, the milk puzzle, and the
 * poem होली आई, होली आई.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch4-`. Test: __tests__/lineart/class5/hindi/chapter4.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bambooTemple,
  bonfire,
  bus,
  car,
  coconutTree,
  cymbals,
  milkCan,
  mustard,
  palanquin,
  pateela,
  seatedBuddha,
  sweetsPlate,
  wheat,
} from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { arrow, b, bubble, card, face, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** How the two places felt to वल्लरी (page 33). */
export const CONTRAST = {
  delhi: ['भीड़ वाली सड़कें', 'हॉर्न बजाती गाड़ियाँ', 'लंबी कतारें'],
  chaukham: ['खुला और शांत', 'हरियाली ही हरियाली', 'मुस्कुराते लोग'],
} as const;

/** The story in order, in our own words. */
export const STORY_EVENTS = [
  b('Vallari visits Chautan’s home', 'वल्लरी चाऊतान के घर जाती है'),
  b('a procession passes by', 'सड़क पर शोभायात्रा निकलती है'),
  b('the statues reach the new temple', 'मूर्तियाँ नए मंदिर पहुँचती हैं'),
  b('people splash water on each other', 'लोग एक-दूसरे पर पानी डालते हैं'),
  b('Vallari and her father get soaked', 'वल्लरी और पिताजी भीग जाते हैं'),
] as const;

/** साङकेन lasts three days; the statues go back to the vihara on the third. */
export const SANGKEN_DAYS = 3;

/** Relatives named in the story (page 36), and who they are. */
export const RELATIVES = [
  { name: 'ताऊजी', en: 'father’s elder brother', hi: 'पिताजी के बड़े भाई' },
  { name: 'ताईजी', en: 'wife of the ताऊजी', hi: 'ताऊजी की पत्नी' },
  { name: 'बुआजी', en: 'father’s sister', hi: 'पिताजी की बहन' },
  { name: 'फूफाजी', en: 'husband of the बुआजी', hi: 'बुआजी के पति' },
] as const;

/** Words that mean the same (page 39 Q1, and a few more from the story). */
export const SYNONYMS = [
  { word: 'मित्र', same: 'दोस्त' },
  { word: 'त्योहार', same: 'पर्व' },
  { word: 'बनाया', same: 'निर्माण किया' },
  { word: 'सजाई', same: 'सँवारी' },
  { word: 'मुख', same: 'चेहरा' },
  { word: 'सदैव', same: 'हमेशा' },
  { word: 'आरंभ', same: 'शुरू' },
] as const;
export const synonymOf = (w: string): string => {
  const s = SYNONYMS.find(x => x.word === w);
  if (!s) {
    throw new Error(`${w} has no synonym here`);
  }
  return s.same;
};

/** “जहाँ देखो, X ही X” (page 39 Q2): a place and what fills it. */
export const EVERYWHERE = [
  { place: 'चौखाम', what: 'हरियाली' },
  { place: 'समुद्र के किनारे', what: 'पानी' },
  { place: 'केरल', what: 'नारियल के पेड़' },
  { place: 'मिठाई की दुकान', what: 'मिठाई' },
] as const;
/** Says the pattern; for a phrase like “नारियल के पेड़” only the last word repeats. */
export const everywhere = (what: string): string => {
  const last = what.split(' ').pop() ?? what;
  return `जहाँ देखो, ${what} ही ${last}`;
};

/** One and many (वचन, page 39 Q3). */
export const NUMBER = [
  { one: 'मूर्ति', many: 'मूर्तियाँ' },
  { one: 'पालकी', many: 'पालकियाँ' },
  { one: 'नदी', many: 'नदियाँ' },
  { one: 'बालटी', many: 'बालटियाँ' },
  { one: 'खपच्ची', many: 'खपच्चियाँ' },
  { one: 'मिठाई', many: 'मिठाइयाँ' },
] as const;
/** Makes the plural of a feminine word ending in ि, ी or ई. */
export const plural = (w: string): string => {
  if (w.endsWith('ी')) {
    return `${w.slice(0, -1)}ियाँ`;
  }
  if (w.endsWith('ि')) {
    return `${w}याँ`;
  }
  if (w.endsWith('ई')) {
    return `${w.slice(0, -1)}इयाँ`;
  }
  throw new Error(`${w} does not end in ि, ी or ई`);
};

/** Words to put in alphabetical order (page 40 Q5). */
export const ABC_WORDS = ['करेला', 'समय', 'मठ', 'तट', 'नमकीन', 'जल', 'वन', 'मटका'] as const;
const VARNAMALA = 'अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह';
const rank = (ch: string): number => {
  const i = VARNAMALA.indexOf(ch);
  return i < 0 ? 100 + (ch.codePointAt(0) ?? 0) : i;
};
/** Compares two words letter by letter in the order of the Hindi alphabet. */
export const hindiCompare = (a: string, b2: string): number => {
  const [x, y] = [Array.from(a), Array.from(b2)];
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    const d = rank(x[i] ?? '') - rank(y[i] ?? '');
    if (d !== 0) {
      return d;
    }
  }
  return x.length - y.length;
};
export const ABC_SORTED = [...ABC_WORDS].sort(hindiCompare);

/** What grain, milk and cane become (page 41 Q2). */
export const CHAINS = [
  { from: 'गेहूँ', then: ['आटा', 'रोटी'] },
  { from: 'गेहूँ', then: ['दलिया', 'हलवा'] },
  { from: 'दूध', then: ['दही', 'लस्सी'] },
  { from: 'गन्ना', then: ['रस', 'गुड़'] },
  { from: 'चना', then: ['बेसन', 'पकौड़े'] },
  { from: 'चावल', then: ['चावल का आटा'] },
] as const;

/** Greetings in a few places (page 40). */
export const GREETINGS = [
  { place: 'दिल्ली', word: 'नमस्कार' },
  { place: 'पंजाब', word: 'सत श्री अकाल' },
  { place: 'तमिलनाडु', word: 'वणक्कम' },
  { place: 'लद्दाख', word: 'जुले' },
] as const;

/** Arunachal Pradesh in brief (page 43). */
export const ARUNACHAL = {
  capital: 'ईटानगर',
  states: ['असम', 'नागालैंड'],
  countries: ['भूटान', 'चीन', 'म्यांमार'],
} as const;

/** The milk puzzle (page 43): a 4-litre and a 3-litre measure make 5 litres. */
export const BIG = 4;
export const SMALL = 3;
export const WANT = 5;
export const LEFT_OVER = BIG - SMALL;
export const POURED = LEFT_OVER + BIG;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** Two people carrying a palanquin with a seated Buddha, centred on x. */
function carriers(d: Draw, x: number, h = 90, start = d.t): void {
  person(d, { at: [x - 46, G], pose: 'walk', look: 'adult', height: h, start });
  person(d, { at: [x + 46, G], pose: 'walk', look: 'adult', height: h, start, phase: 0.5 });
  const pole = G - h * 0.74;
  glyph(d, palanquin, { at: [x, pole], size: 44, start: start + 0.3 });
  glyph(d, seatedBuddha, { at: [x, pole - 16], size: 12, start: start + 0.5 });
}

/** Little drops flying from `from` towards `to`. */
function splash(d: Draw, from: Pt, to: Pt, start = d.t): void {
  [0, 1, 2, 3].forEach(i => {
    const t = (i + 1) / 5;
    const p: Pt = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - 18 * Math.sin(Math.PI * t)];
    thing(d, 'drop', { at: p, size: 6, start: start + i * 0.1 });
  });
}

/** A smiling face. */
function smiling(d: Draw, at: Pt, r: number, start = d.t): void {
  d.circle(at, r, { stroke: 2.5, at: start });
  face(d, at, r * 0.8, 1, { at: start, stroke: 2 });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const move: Lesson = {
  id: 'c5-hindi-ch4-move',
  section: 'story',
  title: b('From Delhi to Chaukham', 'दिल्ली से चौखाम'),
  steps: [
    step(
      'delhi',
      b('Vallari’s father works in चौखाम, Arunachal Pradesh. The family came from Delhi: crowded roads, honking cars, long queues.', 'वल्लरी के पिताजी अरुणाचल प्रदेश के चौखाम में काम करते हैं। परिवार दिल्ली से आया है: भीड़ भरी सड़कें, हॉर्न, लंबी कतारें।'),
      d => {
        ground(d);
        glyph(d, bus, { at: [90, 160], size: 50 });
        glyph(d, car, { at: [220, 172], size: 34, start: 0.3 });
        d.line([130, 120], [300, 120], { role: 'grid', stroke: 2, at: 0.4 });
        [150, 175, 200, 225, 250].forEach((x, i) => person(d, { at: [x, 120], pose: 'stand', look: i % 2 ? 'woman' : 'adult', height: 50, start: 0.5 + i * 0.1 }));
        lab(d, [160, 40], hi('दिल्ली'), { size: 20, at: 0.2 });
      },
      ['delhi', 'bus', 'car', 'queue'],
    ),
    step(
      'chaukham',
      b('Chaukham is open and quiet: green all around, flowers everywhere, and people who always seem to smile.', 'चौखाम खुला और शांत है: चारों ओर हरियाली, हर तरफ़ फूल, और हमेशा मुस्कुराते लोग।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [278, G], size: 34 });
        [40, 90].forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 42, start: i * 0.2 }));
        [130, 155, 180].forEach((x, i) => thing(d, 'flower', { at: [x, 184], size: 12, start: 0.4 + i * 0.1 }));
        front(d, { at: [225, G], pose: 'wave', look: 'adult', height: 90, start: 0.6 });
        smiling(d, [225, 80], 14, 0.9);
        lab(d, [160, 40], hi('चौखाम'), { size: 20, at: 0.2 });
      },
      ['arunachal pradesh', 'quiet', 'green', 'smile'],
      {
        question: b('“People here always have a smile on their faces” means…', '“यहाँ के लोगों के मुख पर सदा मुस्कान रहती है” का अर्थ है…'),
        options: [b('people here are always happy', 'यहाँ के लोग हमेशा खुश रहते हैं'), b('people pretend to be happy', 'लोग खुश होने का नाटक करते हैं'), b('people like to play', 'लोगों को खेलना पसंद है')],
        answer: 0,
        why: b('A smile on the face shows a happy mind.', 'चेहरे की मुस्कान खुश मन दिखाती है।'),
      },
    ),
  ],
};

const visit: Lesson = {
  id: 'c5-hindi-ch4-visit',
  section: 'story',
  title: b('A visit to Chautan’s home', 'चाऊतान के घर'),
  steps: [
    step(
      'invite',
      b('Her friend चाऊतान invites Vallari home. She goes with her father.', 'उसका दोस्त चाऊतान वल्लरी को घर बुलाता है। वह पिताजी के साथ जाती है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [250, G], size: 60 });
        person(d, { at: [80, G], pose: 'walk', look: 'adult', height: 110 });
        person(d, { at: [130, G], pose: 'walk', look: 'girl', height: 76, start: 0.2 });
      },
      ['friend', 'father', 'visit'],
    ),
    step(
      'welcome',
      b('Chautan’s father is cleaning the house. He stops at once and welcomes them warmly.', 'चाऊतान के पिताजी घर की सफ़ाई कर रहे हैं। वे काम छोड़कर दोनों का प्यार से स्वागत करते हैं।'),
      d => {
        ground(d);
        const n = d.items.length;
        front(d, { at: [210, G], pose: 'namaste', look: 'adult', height: 110 });
        labelAbove(d, n, hi('स्वागत'), { size: 16 });
        d.line([268, G], [282, 120], { stroke: 3, at: 0.3 });
        d.poly([[260, G], [290, G], [284, 176], [266, 176]], { role: 'grid', stroke: 2, at: 0.3 });
        person(d, { at: [90, G], pose: 'stand', look: 'adult', height: 110, start: 0.5 });
      },
      ['clean tidy', 'welcome', 'namaste'],
    ),
    step(
      'dishes',
      b('Chautan’s mother brings many tasty dishes for the guests.', 'चाऊतान की माताजी मेहमानों के लिए कई तरह के स्वादिष्ट पकवान लाती हैं।'),
      d => {
        glyph(d, sweetsPlate, { at: [110, 120], size: 50 });
        thing(d, 'bowl', { at: [230, 124], size: 34, start: 0.4 });
        lab(d, [160, 196], hi('पकवान'), { size: 20, at: 0.8 });
      },
      ['guest', 'sweets', 'mother'],
      {
        question: b('What did Chautan’s father do when the guests came?', 'मेहमान आए तो चाऊतान के पिताजी ने क्या किया?'),
        options: [b('stopped cleaning and welcomed them', 'सफ़ाई छोड़कर स्वागत किया'), b('went on cleaning', 'सफ़ाई करते रहे'), b('went out to work', 'काम पर चले गए')],
        answer: 0,
        why: b('Guests come first, so he left his work.', 'मेहमान पहले आते हैं, इसलिए उन्होंने काम छोड़ दिया।'),
      },
    ),
  ],
};

const procession: Lesson = {
  id: 'c5-hindi-ch4-procession',
  section: 'story',
  title: b('A procession on the road', 'सड़क पर शोभायात्रा'),
  steps: [
    step(
      'palanquins',
      b('A procession (शोभायात्रा) goes down the road. People carry palanquins (पालकी) on their shoulders, with big statues inside.', 'सड़क पर एक शोभायात्रा निकल रही है। लोग कंधों पर पालकियाँ उठाए हैं, जिनमें बड़ी-बड़ी मूर्तियाँ रखी हैं।'),
      d => {
        ground(d);
        carriers(d, 84, 86);
        carriers(d, 238, 86, 0.8);
        lab(d, [170, 36], hi('पालकी'), { size: 18, at: 1.4 });
      },
      ['procession', 'buddha statue'],
    ),
    step(
      'joy',
      b('Everyone in it is dancing and singing, with drums. They are full of joy.', 'सब लोग ढोलक के साथ नाचते-गाते चल रहे हैं। उनमें बहुत उत्साह है।'),
      d => {
        ground(d);
        front(d, { at: [80, G], pose: 'armsUp', look: 'boy', height: 100 });
        thing(d, 'drum', { at: [160, 150], size: 26, start: 0.4 });
        front(d, { at: [240, G], pose: 'armsOut', look: 'girl', height: 100, start: 0.6 });
      },
      ['dance', 'sing', 'dholak', 'happy'],
      {
        question: b('What was inside the palanquins?', 'पालकियों में क्या रखा था?'),
        options: [b('statues of the Buddha', 'भगवान बुद्ध की मूर्तियाँ'), b('sweets for the guests', 'मेहमानों के लिए मिठाई'), b('buckets of water', 'पानी की बालटियाँ')],
        answer: 0,
        why: b('The statues came from the Buddhist vihara.', 'मूर्तियाँ बौद्ध-विहार से लाई गई थीं।'),
      },
    ),
  ],
};

const temple: Lesson = {
  id: 'c5-hindi-ch4-temple',
  section: 'story',
  title: b('The new bamboo temple', 'बाँस का नया मंदिर'),
  steps: [
    step(
      'river',
      b(`Villagers have just built a temple by the river. The statues stay there ${SANGKEN_DAYS} days; people pour water on them daily.`, `गाँव वालों ने अभी नदी के किनारे एक मंदिर बनाया है। मूर्तियाँ ${SANGKEN_DAYS} दिन वहाँ रहेंगी, लोग रोज़ उन पर जल चढ़ाएँगे।`),
      d => {
        ground(d, 176);
        glyph(d, bambooTemple, { at: [190, 176], size: 56, standing: true });
        [192, 208, 224].forEach((y, i) => d.path(Array.from({ length: 17 }, (_, k) => [20 + k * 17.5, y + (k % 2 ? -4 : 4)] as Pt), { role: 'primary', stroke: 2.5, at: 0.5 + i * 0.15 }));
        lab(d, [70, 150], hi('नदी'), { size: 16, at: 0.9 });
      },
      ['temple', 'river', 'village'],
    ),
    step(
      'bamboo',
      b('Its latticed walls are made of bamboo and thin bamboo strips. Green branches and flowers are tucked in all over.', 'इसकी जालीदार दीवारें बाँस और बाँस की पतली खपच्चियों से बनी हैं। जगह-जगह हरी टहनियाँ और फूल खोंसे गए हैं।'),
      d => {
        glyph(d, bambooTemple, { at: [160, 210], size: 90, standing: true });
      },
      ['bamboo', 'branch', 'flower', 'decoration'],
      {
        question: b('Where was the new temple?', 'नया मंदिर कहाँ बना था?'),
        options: [b('by the sea', 'समुद्र के किनारे'), b('by the river', 'नदी के किनारे'), b('near the hospital', 'अस्पताल के पास')],
        answer: 1,
        why: b('The villagers built it on the river bank.', 'गाँव वालों ने इसे नदी के किनारे बनाया था।'),
      },
    ),
  ],
};

const water: Lesson = {
  id: 'c5-hindi-ch4-water',
  section: 'story',
  title: b('Water for everyone', 'सब पर पानी'),
  steps: [
    step(
      'monks',
      b('Buddhist monks (भिक्षु) say prayers, set the statues inside and pour water over them.', 'बौद्ध भिक्षु मंत्र पढ़ते हुए मूर्तियाँ मंदिर में रखते हैं और उन पर जल चढ़ाते हैं।'),
      d => {
        ground(d);
        glyph(d, seatedBuddha, { at: [200, 150], size: 44 });
        const n = d.items.length;
        person(d, { at: [80, G], pose: 'hold', look: 'adult', height: 110, holding: 'bucket' });
        labelAbove(d, n, hi('भिक्षु'), { size: 16 });
        splash(d, [110, 110], [180, 110], 0.6);
      },
      ['monk', 'prayer', 'water'],
    ),
    step(
      'buckets',
      b('Then people pour whole buckets of water on one another, and rub rice flour on each other’s faces.', 'फिर लोग एक-दूसरे पर बालटी भर-भरकर पानी डालते हैं और चेहरों पर चावल का आटा लगाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, G], pose: 'throw', look: 'boy', height: 100, holding: 'bucket' });
        splash(d, [110, 100], [220, 110], 0.4);
        person(d, { at: [240, G], pose: 'stand', look: 'girl', height: 96, facing: 'left', start: 0.2 });
      },
      ['bucket', 'water', 'rice', 'flour'],
      {
        question: b('Why did everyone keep splashing water for so long?', 'सब इतनी देर तक पानी क्यों उछालते रहे?'),
        options: [b('they felt hot', 'उन्हें गरमी लग रही थी'), b('they were bathing', 'वे नहा रहे थे'), b('they were celebrating साङकेन', 'वे साङकेन मना रहे थे')],
        answer: 2,
        why: b('Splashing water is how साङकेन is celebrated.', 'पानी डालना साङकेन मनाने का तरीका है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The festival.

const newYear: Lesson = {
  id: 'c5-hindi-ch4-new-year',
  section: 'festival',
  title: b('Sangken and Holi', 'साङकेन और होली'),
  steps: [
    step(
      'sangken',
      b('Vallari thinks it is Holi. Chautan laughs: today is साङकेन, and our new year begins today.', 'वल्लरी को लगता है कि होली है। चाऊतान बताता है: आज साङकेन है, आज से हमारा नया साल शुरू होता है।'),
      d => {
        ground(d);
        person(d, { at: [90, G], pose: 'stand', look: 'girl', height: 90 });
        person(d, { at: [220, G], pose: 'say', look: 'boy', height: 90, facing: 'left', start: 0.3 });
        bubble(d, [90, 50], 90, 32, hi('होली?'), [96, 96], { at: 0.2, size: 16 });
        bubble(d, [226, 50], 120, 32, hi('साङकेन!'), [216, 96], { at: 0.6, size: 16 });
      },
      ['holi', 'festival'],
    ),
    step(
      'holi',
      b('Vallari says: our new year begins with Holi. We splash coloured water and put on gulal, then visit friends and share sweets.', 'वल्लरी बताती है: हमारा नया साल होली से शुरू होता है। हम रंगीन पानी डालते, गुलाल लगाते, फिर मिलने जाकर मिठाई खिलाते हैं।'),
      d => {
        glyph(d, sweetsPlate, { at: [90, 120], size: 46 });
        thing(d, 'bucket', { at: [220, 120], size: 34, start: 0.4 });
        splash(d, [236, 100], [290, 70], 0.7);
        lab(d, [90, 186], hi('मिठाई'), { size: 16, at: 0.3 });
        lab(d, [220, 186], hi('रंगीन पानी'), { size: 16, at: 0.6 });
      },
      ['holi', 'colours', 'sweets', 'visit'],
      {
        question: b('Why is साङकेन celebrated?', 'साङकेन क्यों मनाया जाता है?'),
        options: [b('for Diwali', 'दीपावली के कारण'), b('because the new year begins', 'नया साल शुरू होने की खुशी में'), b('for Buddha Purnima', 'बुद्ध पूर्णिमा के कारण')],
        answer: 1,
        why: b('Chautan says their new year starts on साङकेन.', 'चाऊतान कहता है कि साङकेन से उनका नया साल शुरू होता है।'),
      },
    ),
  ],
};

const family: Lesson = {
  id: 'c5-hindi-ch4-family',
  section: 'festival',
  title: b('Elders and blessings', 'बड़ों का आशीर्वाद'),
  steps: [
    step(
      'elders',
      b('In the evening Chautan’s family will visit his ताऊजी and ताईजी. The children bow to them, and the elders bless them.', 'शाम को चाऊतान का परिवार ताऊजी-ताईजी के घर जाएगा। बच्चे उन्हें प्रणाम करेंगे और बड़े आशीर्वाद देंगे।'),
      d => {
        ground(d);
        person(d, { at: [210, G], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        person(d, { at: [100, G], pose: 'bend', look: 'boy', height: 80, start: 0.4 });
        lab(d, [210, 50], hi('आशीर्वाद'), { size: 16, at: 0.8 });
      },
      ['uncle', 'aunt', 'bless'],
    ),
    step(
      'relatives',
      b('Who is who? ताऊजी is father’s elder brother, बुआजी is father’s sister.', 'कौन कौन है? ताऊजी पिताजी के बड़े भाई हैं, बुआजी पिताजी की बहन हैं।'),
      d => {
        RELATIVES.forEach((r, i) => {
          const y = 44 + i * 46;
          card(d, [80, y], 100, 36, hi(r.name), { size: 16, mark: true, at: i * 0.4 });
          card(d, [222, y], 168, 36, b(r.en, r.hi), { size: 13, at: i * 0.4 + 0.2 });
        });
      },
      ['uncle', 'aunt', 'cousins'],
      {
        question: b('Who is your बुआजी?', 'बुआजी कौन होती हैं?'),
        options: [b('father’s sister', 'पिताजी की बहन'), b('mother’s sister', 'माँ की बहन'), b('father’s mother', 'पिताजी की माँ')],
        answer: 0,
        why: b('Mother’s sister is called मौसी; father’s sister is बुआ.', 'माँ की बहन मौसी कहलाती हैं; पिताजी की बहन बुआ।'),
      },
    ),
  ],
};

const threeDays: Lesson = {
  id: 'c5-hindi-ch4-three-days',
  section: 'festival',
  title: b(`${SANGKEN_DAYS} days of Sangken`, `साङकेन के ${SANGKEN_DAYS} दिन`),
  steps: [
    step(
      'days',
      b('साङकेन goes on for three days. On the third day the monks carry the statues back to the vihara and set them in their place.', 'साङकेन तीन दिन तक मनाया जाता है। तीसरे दिन भिक्षु मूर्तियों को वापस बौद्ध-विहार ले जाकर उनकी जगह रख देते हैं।'),
      d => {
        const x = xs(SANGKEN_DAYS, 96);
        const say = [b('statues come', 'मूर्तियाँ आईं'), b('water and joy', 'पानी और खुशी'), b('back to the vihara', 'वापस विहार')];
        x.forEach((cx, i) => {
          card(d, [cx, 60], 80, 36, b(`day ${i + 1}`, `दिन ${i + 1}`), { size: 15, mark: true, at: i * 0.5 });
          lab(d, [cx, 170], nth(say, i), { size: 13, at: i * 0.5 + 0.3 });
        });
        glyph(d, seatedBuddha, { at: [nth(x, 0), 120], size: 24, start: 0.2 });
        thing(d, 'bucket', { at: [nth(x, 1), 120], size: 22, start: 0.7 });
        glyph(d, palanquin, { at: [nth(x, 2), 130], size: 30, start: 1.2 });
      },
      ['monk', 'buddha statue'],
    ),
    step(
      'blessing',
      b('Villagers bow to the monks again and again. The monks wish them good crops, good health, dancing together and a happy new year.', 'गाँव वाले भिक्षुओं को बार-बार प्रणाम करते हैं। भिक्षु आशीष देते हैं: अच्छी फसल, अच्छी सेहत, मिलकर नाचना-गाना, खुशी भरा नया साल।'),
      d => {
        ground(d);
        glyph(d, wheat, { at: [60, G], size: 40, standing: true });
        smiling(d, [130, 120], 18, 0.4);
        front(d, { at: [200, G], pose: 'armsUp', look: 'girl', height: 90, start: 0.8 });
        front(d, { at: [260, G], pose: 'armsUp', look: 'boy', height: 90, start: 1 });
      },
      ['bless', 'monk', 'dance', 'happy'],
      {
        question: b('For how many days is साङकेन celebrated?', 'साङकेन कितने दिन मनाया जाता है?'),
        options: [b('one', 'एक'), b('two', 'दो'), b('three', 'तीन')],
        answer: 2,
        why: b('On the third day the statues go back to the vihara.', 'तीसरे दिन मूर्तियाँ वापस विहार जाती हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work.

const sameMeaning: Lesson = {
  id: 'c5-hindi-ch4-same-meaning',
  section: 'words',
  title: b('Words that mean the same', 'समान अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('Some words share a meaning: मित्र and दोस्त, त्योहार and पर्व, बनाया and निर्माण किया.', 'कुछ शब्दों का अर्थ एक-सा होता है: मित्र और दोस्त, त्योहार और पर्व, बनाया और निर्माण किया।'),
      d => {
        SYNONYMS.slice(0, 4).forEach((s, i) => {
          const y = 44 + i * 46;
          card(d, [90, y], 110, 36, hi(s.word), { size: 17, at: i * 0.4 });
          card(d, [244, y], 130, 36, hi(s.same), { size: 17, mark: true, at: i * 0.4 + 0.2 });
          lab(d, [162, y], hi('='), { size: 18, at: i * 0.4 + 0.1 });
        });
      },
      ['friend', 'festival', 'synonymy'],
    ),
    step(
      'more',
      b('More from the story: मुख is चेहरा, सदैव is हमेशा, आरंभ is शुरू.', 'कहानी से और: मुख यानी चेहरा, सदैव यानी हमेशा, आरंभ यानी शुरू।'),
      d => {
        SYNONYMS.slice(4).forEach((s, i) => {
          const y = 60 + i * 56;
          card(d, [90, y], 110, 40, hi(s.word), { size: 18, at: i * 0.4 });
          card(d, [244, y], 130, 40, hi(s.same), { size: 18, mark: true, at: i * 0.4 + 0.2 });
          lab(d, [162, y], hi('='), { size: 18, at: i * 0.4 + 0.1 });
        });
      },
      ['face', 'always', 'start'],
      {
        question: b('Which word means the same as त्योहार?', 'त्योहार का समान अर्थ वाला शब्द कौन-सा है?'),
        options: [hi('पर्व'), hi('मंदिर'), hi('पालकी')],
        answer: 0,
        why: b('पर्व and त्योहार both mean a festival.', 'पर्व और त्योहार, दोनों का अर्थ उत्सव है।'),
      },
    ),
  ],
};

const everywhereLesson: Lesson = {
  id: 'c5-hindi-ch4-everywhere',
  section: 'words',
  title: b('Wherever you look…', 'जहाँ देखो…'),
  steps: [
    step(
      'green',
      b(`In Chaukham: “${everywhere('हरियाली')}”. Saying the word twice with ही shows there is a lot of it.`, `चौखाम में: “${everywhere('हरियाली')}”। ही के साथ शब्द दोहराने से पता चलता है कि वह बहुत है।`),
      d => {
        ground(d);
        [40, 100, 160, 220, 280].forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 34, start: i * 0.2 }));
        lab(d, [160, 40], hi(everywhere('हरियाली')), { size: 18, at: 1 });
      },
      ['green', 'tree'],
    ),
    step(
      'sea',
      b(`At the seashore: “${everywhere('पानी')}”.`, `समुद्र के किनारे: “${everywhere('पानी')}”।`),
      d => {
        [90, 120, 150, 180].forEach((y, i) => d.path(Array.from({ length: 17 }, (_, k) => [20 + k * 17.5, y + (k % 2 ? -5 : 5)] as Pt), { role: 'primary', stroke: 2.5, at: i * 0.2 }));
        lab(d, [160, 40], hi(everywhere('पानी')), { size: 18, at: 0.9 });
      },
      ['sea', 'water'],
    ),
    step(
      'kerala',
      b(`In Kerala: “${everywhere('नारियल के पेड़')}”.`, `केरल में: “${everywhere('नारियल के पेड़')}”।`),
      d => {
        ground(d);
        [60, 160, 260].forEach((x, i) => glyph(d, coconutTree, { at: [x, G], size: 42, standing: true, start: i * 0.2 }));
        lab(d, [160, 36], hi(everywhere('नारियल के पेड़')), { size: 16, at: 1 });
      },
      ['kerala', 'coconut'],
      {
        question: b('In a sweet shop: “जहाँ देखो, मिठाई ही …”', 'मिठाई की दुकान में: “जहाँ देखो, मिठाई ही …”'),
        options: [hi('मिठाई'), hi('पानी'), hi('पेड़')],
        answer: 0,
        why: b('The same word comes again after ही.', 'ही के बाद वही शब्द दोबारा आता है।'),
      },
    ),
  ],
};

const numberLesson: Lesson = {
  id: 'c5-hindi-ch4-number',
  section: 'words',
  title: b('One and many (वचन)', 'एकवचन और बहुवचन'),
  steps: [
    step(
      'one-many',
      b('One statue is मूर्ति (एकवचन). Many statues are मूर्तियाँ (बहुवचन).', 'एक हो तो मूर्ति (एकवचन)। कई हों तो मूर्तियाँ (बहुवचन)।'),
      d => {
        glyph(d, seatedBuddha, { at: [70, 110], size: 30 });
        [190, 230, 270].forEach((x, i) => glyph(d, seatedBuddha, { at: [x, 110], size: 22, start: 0.4 + i * 0.15 }));
        lab(d, [70, 170], hi('मूर्ति'), { size: 18, at: 0.2 });
        lab(d, [230, 170], hi('मूर्तियाँ'), { size: 18, at: 0.9 });
      },
      ['singular plural', 'buddha statue'],
    ),
    step(
      'rule',
      b('Words ending in ी or ई change like this: नदी becomes नदियाँ, बालटी becomes बालटियाँ, मिठाई becomes मिठाइयाँ.', 'ी या ई पर खत्म होने वाले शब्द ऐसे बदलते हैं: नदी से नदियाँ, बालटी से बालटियाँ, मिठाई से मिठाइयाँ।'),
      d => {
        [nth(NUMBER, 2), nth(NUMBER, 3), nth(NUMBER, 5)].forEach((w, i) => {
          const y = 60 + i * 56;
          card(d, [90, y], 110, 40, hi(w.one), { size: 18, at: i * 0.5 });
          arrow(d, [150, y], [176, y], { role: 'accent', stroke: 2.5, at: i * 0.5 + 0.2 });
          card(d, [236, y], 120, 40, hi(w.many), { size: 18, mark: true, at: i * 0.5 + 0.3 });
        });
      },
      ['singular plural', 'river', 'bucket', 'sweets'],
      {
        question: b('One पालकी, many…?', 'एक पालकी, कई…?'),
        options: [hi('पालकियाँ'), hi('पालकीयाँ'), hi('पालके')],
        answer: 0,
        why: b('ी becomes ि before याँ: पालकियाँ.', 'याँ से पहले ी की जगह ि आती है: पालकियाँ।'),
      },
    ),
  ],
};

const quotes: Lesson = {
  id: 'c5-hindi-ch4-quotes',
  section: 'words',
  title: b('Quotation marks', 'उद्धरण चिह्न'),
  steps: [
    step(
      'marks',
      b('When we write someone’s exact words, we put them inside “ ”. These are उद्धरण चिह्न.', 'किसी की बात जैसी-की-तैसी लिखते हैं, तो उसे “ ” के बीच रखते हैं। ये उद्धरण चिह्न हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, G], pose: 'say', look: 'boy', height: 90 });
        card(d, [200, 90], 200, 44, hi('“आज साङकेन है।”'), { size: 18, mark: true, at: 0.4 });
        lab(d, [200, 150], hi('“  ”'), { size: 30, at: 0.8 });
        lab(d, [200, 180], hi('उद्धरण चिह्न'), { size: 16, at: 1 });
      },
      ['quotation marks'],
    ),
    step(
      'who-said',
      b('Words outside the marks tell us who spoke: पिताजी बोले, “चलो, हम भी चलें।”', 'चिह्नों के बाहर के शब्द बताते हैं कि कौन बोला: पिताजी बोले, “चलो, हम भी चलें।”'),
      d => {
        card(d, [90, 100], 110, 40, hi('पिताजी बोले,'), { size: 16 });
        card(d, [226, 100], 150, 40, hi('“चलो, हम भी चलें।”'), { size: 16, mark: true, at: 0.4 });
        lab(d, [90, 150], b('who spoke', 'कौन बोला'), { size: 13, at: 0.7 });
        lab(d, [226, 150], b('the exact words', 'उसकी अपनी बात'), { size: 13, at: 0.9 });
      },
      ['quotation marks', 'father'],
      {
        question: b('Which sentence uses quotation marks correctly?', 'किस वाक्य में उद्धरण चिह्न सही लगे हैं?'),
        options: [hi('वल्लरी बोली, “मैं भीग गई।”'), hi('“वल्लरी बोली, मैं भीग गई।'), hi('वल्लरी “बोली” मैं भीग गई।')],
        answer: 0,
        why: b('Only her own words go inside the marks.', 'चिह्नों के बीच सिर्फ़ उसकी अपनी बात आती है।'),
      },
    ),
  ],
};

const abc: Lesson = {
  id: 'c5-hindi-ch4-abc',
  section: 'words',
  title: b('Alphabetical order', 'वर्णमाला का क्रम'),
  steps: [
    step(
      'first-letter',
      b('Look at the first letter. क comes before ज, ज before त, and so on, as in the वर्णमाला.', 'पहला अक्षर देखो। वर्णमाला में क पहले आता है, फिर ज, फिर त, इसी तरह।'),
      d => {
        const x = xs(4, 70);
        ABC_SORTED.slice(0, 4).forEach((w, i) => card(d, [nth(x, i), 80], 64, 40, hi(w), { size: 16, at: i * 0.3 }));
        ABC_SORTED.slice(4).forEach((w, i) => card(d, [nth(x, i), 150], 64, 40, hi(w), { size: 16, at: 1.2 + i * 0.3 }));
      },
      ['alphabet', 'dictionary'],
    ),
    step(
      'second-letter',
      b('मटका and मठ both start with म. So look at the next letter: ट comes before ठ, so मटका comes first.', 'मटका और मठ, दोनों म से शुरू होते हैं। तब अगला अक्षर देखो: ट पहले आता है, ठ बाद में, इसलिए मटका पहले।'),
      d => {
        card(d, [100, 90], 110, 44, hi('मटका'), { size: 20, mark: true });
        card(d, [220, 90], 110, 44, hi('मठ'), { size: 20, at: 0.3 });
        lab(d, [100, 150], hi('ट'), { size: 24, at: 0.6 });
        lab(d, [220, 150], hi('ठ'), { size: 24, at: 0.8 });
        arrow(d, [124, 150], [196, 150], { role: 'accent', stroke: 2.5, at: 1 });
      },
      ['alphabet'],
      {
        question: b('Which comes first in the वर्णमाला order?', 'वर्णमाला के क्रम में पहले कौन आएगा?'),
        options: [hi('समय'), hi('वन'), hi('जल')],
        answer: 2,
        why: b('ज comes before व and स.', 'ज, व और स से पहले आता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const foodChain: Lesson = {
  id: 'c5-hindi-ch4-food-chain',
  section: 'more',
  title: b('What does it become?', 'किससे क्या बनता है?'),
  steps: [
    step(
      'wheat',
      b('Wheat (गेहूँ) is ground into flour (आटा), and flour becomes roti. Broken wheat (दलिया) can become halwa.', 'गेहूँ पीसकर आटा बनता है, आटे से रोटी। गेहूँ का दलिया बनता है, दलिये से हलवा।'),
      d => {
        CHAINS.slice(0, 2).forEach((c, r) => {
          const y = 70 + r * 80;
          card(d, [56, y], 76, 38, hi(c.from), { size: 16, mark: true, at: r * 0.8 });
          c.then.forEach((t, i) => {
            const x = 160 + i * 104;
            arrow(d, [i === 0 ? 98 : x - 60, y], [x - 44, y], { role: 'accent', stroke: 2.5, at: r * 0.8 + 0.2 + i * 0.3 });
            card(d, [x, y], 80, 38, hi(t), { size: 16, at: r * 0.8 + 0.3 + i * 0.3 });
          });
        });
      },
      ['chapati roti', 'flour'],
    ),
    step(
      'others',
      b('Milk becomes curd, and curd becomes lassi. Cane juice becomes jaggery (गुड़). Gram becomes besan.', 'दूध से दही, दही से लस्सी। गन्ने के रस से गुड़। चने से बेसन।'),
      d => {
        CHAINS.slice(2, 5).forEach((c, r) => {
          const y = 50 + r * 64;
          card(d, [56, y], 76, 36, hi(c.from), { size: 16, mark: true, at: r * 0.6 });
          c.then.forEach((t, i) => {
            const x = 160 + i * 104;
            arrow(d, [i === 0 ? 98 : x - 60, y], [x - 44, y], { role: 'accent', stroke: 2.5, at: r * 0.6 + 0.2 + i * 0.2 });
            card(d, [x, y], 80, 36, hi(t), { size: 15, at: r * 0.6 + 0.3 + i * 0.2 });
          });
        });
      },
      ['milk', 'chana chickpea gram'],
      {
        question: b('What is jaggery (गुड़) made from?', 'गुड़ किससे बनता है?'),
        options: [hi('चना'), hi('गन्ने का रस'), hi('दूध')],
        answer: 1,
        why: b('Cane juice is boiled down to make गुड़.', 'गन्ने के रस को पकाकर गुड़ बनता है।'),
      },
    ),
  ],
};

const greetings: Lesson = {
  id: 'c5-hindi-ch4-greetings',
  section: 'more',
  title: b('Greetings across India', 'अभिवादन के शब्द'),
  steps: [
    step(
      'states',
      b('People greet each other with different words: नमस्कार in Delhi, सत श्री अकाल in Punjab, वणक्कम in Tamil Nadu, जुले in Ladakh.', 'अलग-अलग जगह अभिवादन के अलग शब्द हैं: दिल्ली में नमस्कार, पंजाब में सत श्री अकाल, तमिलनाडु में वणक्कम, लद्दाख में जुले।'),
      d => {
        ground(d);
        front(d, { at: [60, G], pose: 'namaste', look: 'girl', height: 100 });
        GREETINGS.forEach((g, i) => {
          const y = 40 + i * 40;
          card(d, [170, y], 90, 32, hi(g.place), { size: 14, at: i * 0.4 });
          card(d, [264, y], 90, 32, hi(g.word), { size: 14, mark: true, at: i * 0.4 + 0.2 });
        });
      },
      ['namaste', 'delhi'],
    ),
    step(
      'no-words',
      b('A greeting does not need a spoken word: folded hands, a wave or a bow say hello just as well.', 'अभिवादन के लिए बोलना ज़रूरी नहीं: जुड़े हाथ, हिलता हाथ या झुका सिर भी नमस्ते कह देते हैं।'),
      d => {
        ground(d);
        front(d, { at: [60, G], pose: 'namaste', look: 'boy', height: 96 });
        front(d, { at: [160, G], pose: 'wave', look: 'girl', height: 96, start: 0.4 });
        person(d, { at: [262, G], pose: 'bend', look: 'adult', height: 96, facing: 'left', start: 0.8 });
      },
      ['namaste', 'gesture', 'sign'],
      {
        question: b('Which greeting is used in Tamil Nadu?', 'तमिलनाडु में किस शब्द से अभिवादन करते हैं?'),
        options: [hi('जुले'), hi('सत श्री अकाल'), hi('वणक्कम')],
        answer: 2,
        why: b('वणक्कम is the Tamil greeting.', 'वणक्कम तमिल भाषा का अभिवादन है।'),
      },
    ),
  ],
};

const arunachal: Lesson = {
  id: 'c5-hindi-ch4-arunachal',
  section: 'more',
  title: b('Arunachal Pradesh', 'अरुणाचल प्रदेश'),
  steps: [
    step(
      'facts',
      b(`Its capital is ${ARUNACHAL.capital}. It borders Assam and Nagaland, and the countries Bhutan, China and Myanmar.`, `इसकी राजधानी ${ARUNACHAL.capital} है। इसके पास असम और नागालैंड राज्य हैं, और भूटान, चीन, म्यांमार देश।`),
      d => {
        card(d, [160, 60], 150, 44, hi(ARUNACHAL.capital), { size: 20, mark: true });
        lab(d, [160, 100], b('capital', 'राजधानी'), { size: 14, at: 0.2 });
        ARUNACHAL.states.forEach((s, i) => card(d, [100 + i * 120, 140], 100, 32, hi(s), { size: 14, at: 0.4 + i * 0.2 }));
        ARUNACHAL.countries.forEach((s, i) => card(d, [nth(xs(3, 96), i), 190], 86, 32, hi(s), { size: 14, at: 0.9 + i * 0.2 }));
      },
      ['arunachal pradesh', 'assam'],
    ),
    step(
      'sunrise',
      b('Its name means “land of the rising sun”: the sun’s first rays in India reach here.', 'इसके नाम का अर्थ है “उगते सूरज की धरती”: देश में सूरज की पहली किरणें यहीं पहुँचती हैं।'),
      d => {
        ground(d, 180);
        thing(d, 'sun', { at: [160, 110], size: 30 });
        thing(d, 'mountain', { at: [90, 180], size: 56, start: 0.3 });
        thing(d, 'mountain', { at: [230, 180], size: 56, start: 0.4 });
      },
      ['sun', 'morning'],
      {
        question: b('What is the capital of Arunachal Pradesh?', 'अरुणाचल प्रदेश की राजधानी क्या है?'),
        options: [hi('दिल्ली'), hi(ARUNACHAL.capital), hi('चौखाम')],
        answer: 1,
        why: b(`${ARUNACHAL.capital} is the capital; चौखाम is a small town.`, `राजधानी ${ARUNACHAL.capital} है; चौखाम एक छोटी जगह है।`),
      },
    ),
  ],
};

const milkPuzzle: Lesson = {
  id: 'c5-hindi-ch4-milk-puzzle',
  section: 'more',
  title: b('The milk puzzle', 'दूध की पहेली'),
  steps: [
    step(
      'cans',
      b(`Jyoti needs ${WANT} litres of milk. The milkman has only a ${BIG}-litre and a ${SMALL}-litre measure. How can he give her ${WANT}?`, `ज्योति को ${WANT} लीटर दूध चाहिए। दूध वाले के पास बस ${BIG} लीटर और ${SMALL} लीटर के बरतन हैं। वह ${WANT} लीटर कैसे देगा?`),
      d => {
        glyph(d, milkCan(BIG), { at: [80, 120], size: 50 });
        glyph(d, milkCan(SMALL), { at: [170, 126], size: 44, start: 0.3 });
        glyph(d, pateela, { at: [260, 130], size: 40, start: 0.6 });
        lab(d, [260, 190], hi(`${WANT} लीटर?`), { size: 16, at: 0.9 });
      },
      ['milk', 'litre', 'puzzle'],
    ),
    step(
      'trick',
      b(`Fill the ${BIG}-litre can and pour it into the ${SMALL}-litre one: ${LEFT_OVER} litre is left. Put that in the pot, then add a full ${BIG} litres.`, `${BIG} लीटर का बरतन भरकर ${SMALL} लीटर वाले में डालो: ${LEFT_OVER} लीटर बचेगा। उसे पतीले में डालो, फिर पूरे ${BIG} लीटर और डालो।`),
      d => {
        glyph(d, milkCan(BIG), { at: [60, 100], size: 40 });
        arrow(d, [90, 100], [126, 100], { role: 'accent', stroke: 2.5, at: 0.3 });
        glyph(d, milkCan(SMALL), { at: [156, 104], size: 36, start: 0.4 });
        lab(d, [60, 160], hi(`${BIG} − ${SMALL} = ${LEFT_OVER}`), { size: 16, at: 0.6 });
        glyph(d, pateela, { at: [256, 110], size: 40, start: 0.9 });
        lab(d, [256, 170], hi(`${LEFT_OVER} + ${BIG} = ${POURED}`), { size: 16, at: 1.2 });
        tick(d, [256, 210], 10, { at: 1.5 });
      },
      ['milk', 'litre', 'measure'],
      {
        question: b(`${LEFT_OVER} litre is in the pot. How much after adding ${BIG} more litres?`, `पतीले में ${LEFT_OVER} लीटर है। ${BIG} लीटर और डालें तो कितना होगा?`),
        options: [WANT, BIG, SMALL].map(n => b(`${n} litres`, `${n} लीटर`)),
        answer: 0,
        why: b(`${LEFT_OVER} + ${BIG} = ${POURED} litres, just what Jyoti needed.`, `${LEFT_OVER} + ${BIG} = ${POURED} लीटर, जितना ज्योति को चाहिए था।`),
      },
    ),
  ],
};

const holiPoem: Lesson = {
  id: 'c5-hindi-ch4-holi-poem',
  section: 'more',
  title: b('A poem: Holi has come', 'कविता: होली आई'),
  steps: [
    step(
      'fields',
      b('In the poem, Holi brings “gold” to the fields: the wheat is ripe, the mustard is in flower and the mango groves smell sweet.', 'कविता में होली खेतों में “सोना” लाती है: गेहूँ पक गया है, सरसों फूल गई है, आम के बाग महक रहे हैं।'),
      d => {
        ground(d);
        [40, 70, 100, 130].forEach((x, i) => glyph(d, wheat, { at: [x, G], size: 36, standing: true, start: i * 0.15 }));
        [190, 230, 270].forEach((x, i) => glyph(d, mustard, { at: [x, G], size: 36, standing: true, start: 0.7 + i * 0.15 }));
        lab(d, [85, 120], hi('गेहूँ'), { size: 14, at: 0.6 });
        lab(d, [230, 120], hi('सरसों'), { size: 14, at: 1.2 });
      },
      ['mustard', 'holi'],
    ),
    step(
      'music',
      b('Cymbals (मंजीरे) and the dholak are played in every courtyard and lane. Children and grown-ups are all full of joy.', 'हर आँगन और गली में मंजीरे और ढोलक बज रहे हैं। बच्चे-बूढ़े सब खुशी में झूम रहे हैं।'),
      d => {
        ground(d);
        glyph(d, cymbals, { at: [70, 90], size: 30 });
        thing(d, 'drum', { at: [160, 90], size: 28, start: 0.3 });
        front(d, { at: [240, G], pose: 'armsUp', look: 'boy', height: 90, start: 0.6 });
        front(d, { at: [120, G], pose: 'armsOut', look: 'woman', height: 80, start: 0.8 });
      },
      ['dholak', 'drum', 'dance'],
    ),
    step(
      'fire',
      b('The Holika fire burns at the crossroads, people meet on the roads, and there is love wherever you look.', 'चौराहों पर होलिका जलती है, लोग राहों पर गले मिलते हैं, और जहाँ देखो वहीं प्यार है।'),
      d => {
        ground(d);
        glyph(d, bonfire, { at: [160, G], size: 44, standing: true });
        person(d, { at: [60, G], pose: 'stand', look: 'adult', height: 96, start: 0.4 });
        person(d, { at: [260, G], pose: 'stand', look: 'woman', height: 96, facing: 'left', start: 0.5 });
      },
      ['fire', 'holi', 'festival'],
      {
        question: b('In the poem, what is the “gold” that Holi brings to the fields?', 'कविता में होली खेतों में कौन-सा “सोना” लाती है?'),
        options: [b('ripe crops', 'पकी फसल'), b('gold coins', 'सोने के सिक्के'), b('sunlight', 'धूप')],
        answer: 0,
        why: b('Ripe wheat shines like gold in the fields.', 'पका गेहूँ खेतों में सोने-सा चमकता है।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 4,
  topicId: 'class5.hindi.4',
  title: chapterTitle(5, 'hindi', 4),
  sections: [
    { id: 'story', title: b('The story: Sangken', 'कहानी: साङकेन'), ref: '4' },
    { id: 'festival', title: b('The new year festival', 'नए साल का त्योहार'), ref: '4' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '4' },
    { id: 'more', title: b('Food, greetings, a puzzle and a poem', 'भोजन, अभिवादन, पहेली और कविता'), ref: '4' },
  ],
  lessons: [move, visit, procession, temple, water, newYear, family, threeDays, sameMeaning, everywhereLesson, numberLesson, quotes, abc, foodChain, greetings, arunachal, milkPuzzle, holiPoem],
};
