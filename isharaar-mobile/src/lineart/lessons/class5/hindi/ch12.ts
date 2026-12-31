/**
 * Picture lessons for Class 5 Hindi, chapter 12: The Story of the Ganga (गंगा की कहानी). Book: Veena, ehve112.pdf.
 * The river tells her own life, retold in our own words (गोमुख and गंगोत्री, the rush through the hills, देवप्रयाग,
 * the plains, the towns and the कुंभ, the गंगानहर, कानपुर's factories, the संगम at प्रयागराज, काशी, the split into
 * पद्मा and हुगली, the sea, and the dirt she now carries), then the book's language work (forms of होना, words with
 * आलय, one word with many meanings, describing the river), saving water, the गगनयान reading and the A.I. box.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch12-`. Test: __tests__/lineart/class5/hindi/chapter12.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing, type PersonOptions } from '@/lineart/gen/figures';
import { coin, crown, factory, glacier, laptop, robot, rocket, shrine, tap, wave } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, bubble, card, cross, face, hi, lab, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The places on गंगा's way, from source to sea, with what happens at each. */
export const COURSE = [
  { place: 'गोमुख', en: 'she starts as a thin stream', hi: 'पतली धारा बनकर निकलती है' },
  { place: 'गंगोत्री', en: 'her temple; also called भागीरथी', hi: 'उसका मंदिर; नाम भागीरथी भी' },
  { place: 'देवप्रयाग', en: 'the अलकनंदा joins her', hi: 'अलकनंदा आ मिलती है' },
  { place: 'ऋषिकेश', en: 'she comes down to the plains', hi: 'मैदान में उतरती है' },
  { place: 'हरिद्वार', en: 'the कुंभ fair; the गंगानहर', hi: 'कुंभ मेला; गंगानहर' },
  { place: 'कानपुर', en: 'a city of factories', hi: 'कारखानों का नगर' },
  { place: 'प्रयागराज', en: 'the यमुना meets her', hi: 'यमुना से संगम' },
  { place: 'वाराणसी', en: 'also called काशी', hi: 'दूसरा नाम काशी' },
  { place: 'पटना', en: 'a city in बिहार', hi: 'बिहार का नगर' },
  { place: 'कोलकाता', en: 'here she is the हुगली', hi: 'यहाँ नाम हुगली' },
] as const;
export type Place = (typeof COURSE)[number]['place'];

/** The states the story names, upstream first. */
export const STATES = ['उत्तराखंड', 'उत्तर प्रदेश', 'बिहार', 'पश्चिम बंगाल'] as const;

/** Where other rivers join her. */
export const JOINS = [
  { river: 'अलकनंदा', at: 'देवप्रयाग' },
  { river: 'यमुना', at: 'प्रयागराज' },
] as const;

/** Where the कुंभ fair is held, and how often (years). */
export const KUMBH = { places: ['हरिद्वार', 'प्रयागराज'], everyYears: 12 } as const;

/** Her two streams in पश्चिम बंगाल. */
export const BRANCHES = [
  { name: 'पद्मा', to: 'बांग्लादेश' },
  { name: 'हुगली', to: 'कोलकाता' },
] as const;

/** What कानपुर's factories make. */
export const KANPUR = [b('cloth', 'कपड़ा'), b('leather', 'चमड़ा'), b('iron', 'लोहा')] as const;

/** Forms of होना, and our own sentences that use them. */
export const HONA = ['होता', 'होती', 'होते', 'हो', 'हुआ'] as const;
export const HONA_SENTENCES = [
  { hi: 'मेले में बहुत भीड़ ___ है।', answer: 'होती', en: 'a fair is always crowded' },
  { hi: 'नदी किनारे लोग इकट्ठे ___ हैं।', answer: 'होते', en: 'people gather by the river' },
  { hi: 'आज मौसम सुहावना ___ गया।', answer: 'हो', en: 'the weather turned pleasant' },
  { hi: 'कल वहाँ एक बड़ा मेला ___ था।', answer: 'हुआ', en: 'a big fair was held there' },
  { hi: 'संगम पर दो नदियों का मिलन ___ है।', answer: 'होता', en: 'two rivers meet at a संगम' },
] as const;

/** Joins a word with आलय (home, place) the way Hindi does: हिम + आलय = हिमालय, विद्या + आलय = विद्यालय. */
export const withAalay = (word: string): string => (word.endsWith('ा') ? `${word}लय` : `${word}ालय`);
/** Words made with आलय: the first part, the whole word, and its meaning. */
export const AALAY = [
  { part: 'हिम', en: 'snow: the Himalaya', hi: 'बर्फ़ का घर' },
  { part: 'देव', en: 'a temple', hi: 'मंदिर' },
  { part: 'पुस्तक', en: 'a library', hi: 'किताबों का घर' },
  { part: 'विद्या', en: 'a school', hi: 'पढ़ने की जगह' },
  { part: 'भोजन', en: 'an eating place', hi: 'खाने की जगह' },
  { part: 'मेघ', en: 'home of clouds', hi: 'बादलों का घर' },
] as const;

/** One word, more than one meaning. */
export const MANY_MEANINGS = [
  { word: 'कर', meanings: [b('to do', 'करना'), b('hand', 'हाथ'), b('tax', 'टैक्स')] },
  { word: 'आम', meanings: [b('mango', 'एक फल'), b('common', 'साधारण')] },
  { word: 'हार', meanings: [b('necklace', 'माला'), b('a loss', 'पराजय')] },
  { word: 'उत्तर', meanings: [b('answer', 'जवाब'), b('north', 'एक दिशा')] },
] as const;

/** Describing words for the river, from the book's word picture. */
export const RIVER_WORDS = ['पवित्र', 'निर्मल', 'शांत', 'चमकीला', 'प्रसिद्ध', 'औद्योगिक'] as const;

/** The गगनयान mission as the reading tells it. */
export const GAGANYAAN = { crew: 3, days: 3, stages: 3, firstStage: 'व्योममित्र', builtBy: 'इसरो' } as const;

/** The children's guesses before the teacher names गगनयान. */
export const GUESSES = ['तारायान', 'बादलयान', 'शनियान', 'मंगलयान', 'शुक्रयान', 'आकाशयान'] as const;

// ---------------------------------------------------------------------------------------------------
// Shared drawing helpers.

const G = 196;
const KID = 80;
const ADULT = 90;

/** Map spots for our own sketch of the river's way (not the book's). */
const SPOT: Record<Place, Pt> = {
  गोमुख: [24, 24],
  गंगोत्री: [40, 40],
  देवप्रयाग: [62, 64],
  ऋषिकेश: [80, 84],
  हरिद्वार: [96, 98],
  कानपुर: [150, 122],
  प्रयागराज: [182, 142],
  वाराणसी: [206, 152],
  पटना: [238, 144],
  कोलकाता: [276, 206],
};

/** Where each place's name sits from its dot on the sketch. */
const LABEL_AT: Record<Place, Pt> = {
  गोमुख: [34, 4],
  गंगोत्री: [36, 4],
  देवप्रयाग: [40, 4],
  ऋषिकेश: [36, 4],
  हरिद्वार: [36, 4],
  कानपुर: [0, -10],
  प्रयागराज: [-6, 24],
  वाराणसी: [4, 24],
  पटना: [0, -12],
  कोलकाता: [-40, 4],
};

/** Our sketch of गंगा's way: the river line, a dot for each place, the split and the sea. Labels only for `names`. */
function course(d: Draw, names: readonly Place[] = [], o: { mark?: readonly Place[] } = {}): void {
  const main: Pt[] = [SPOT.गोमुख, SPOT.गंगोत्री, SPOT.देवप्रयाग, SPOT.ऋषिकेश, SPOT.हरिद्वार, SPOT.कानपुर, SPOT.प्रयागराज, SPOT.वाराणसी, SPOT.पटना, [262, 150], [282, 166]];
  d.path(main, { role: 'primary', stroke: 4 });
  d.path([[282, 166], [312, 182]], { role: 'primary', stroke: 3, at: 0.3 });
  d.path([[282, 166], SPOT.कोलकाता, [272, 224]], { role: 'primary', stroke: 3, at: 0.3 });
  d.path(wave([226, 230], [318, 230], 3, 4), { role: 'primary', stroke: 2, at: 0.4 });
  COURSE.forEach(c => d.circle(SPOT[c.place], 3.5, { role: 'ink', stroke: 2, fill: 'ink', at: 0.5 }));
  names.forEach((n, i) => {
    const [x, y] = SPOT[n];
    const [dx, dy] = LABEL_AT[n];
    lab(d, [x + dx, y + dy], hi(n), { size: 12, at: 0.6 + i * 0.1 });
  });
  (o.mark ?? []).forEach((n, i) => d.circle(SPOT[n], 11, { role: 'accent', stroke: 3, at: 1 + i * 0.2 }));
}

/** A strip of river across the picture at height `y`, two banks. */
function riverBand(d: Draw, y: number, o: { at?: number } = {}): void {
  d.line([0, y], [320, y], { role: 'primary', stroke: 3, at: o.at });
  d.line([0, y + 30], [320, y + 30], { role: 'primary', stroke: 3, at: o.at });
  d.path(wave([20, y + 15], [300, y + 15], 2.5, 6), { role: 'primary', stroke: 1.5, at: (o.at ?? 0) + 0.1 });
}

/** A small crowd of people, for a fair. */
function crowd(d: Draw, x0: number, n: number, o: { at?: number; y?: number } = {}): void {
  Array.from({ length: n }, (_, i) => i).forEach(i =>
    person(d, { at: [x0 + i * 22, o.y ?? G], height: 40 + (i % 3) * 6, look: i % 2 ? 'woman' : 'adult', start: (o.at ?? 0) + i * 0.05 }),
  );
}

function kid(d: Draw, x: number, o: Partial<PersonOptions> = {}): void {
  person(d, { at: [x, G], height: KID, look: 'girl', ...o });
}

/** A part card, a plus, आलय and the joined word, in one row. */
function aalayRow(d: Draw, y: number, part: string, o: { at?: number; mark?: boolean } = {}): void {
  const at = o.at ?? 0;
  card(d, [46, y], 72, 32, hi(part), { size: 14, at });
  lab(d, [92, y + 5], '+', { size: 16, at });
  card(d, [134, y], 64, 32, hi('आलय'), { size: 14, at });
  lab(d, [176, y + 5], '=', { size: 16, at: at + 0.1 });
  card(d, [246, y], 116, 32, hi(withAalay(part)), { size: 15, mark: o.mark ?? true, at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const source: Lesson = {
  id: 'c5-hindi-ch12-source',
  section: 'story',
  title: b('Where गंगा begins', 'गंगा का जन्म'),
  steps: [
    step(
      'born',
      b('The river गंगा tells her own story. She starts as a thin stream at गोमुख, the mouth of the गंगोत्री glacier high in the Himalaya.', 'गंगा नदी अपनी कहानी खुद सुनाती है। हिमालय में गंगोत्री हिमनद के मुहाने गोमुख से वह पतली धारा बनकर निकलती है।'),
      d => {
        glyph(d, glacier, { at: [150, 190], size: 100, standing: true });
        lab(d, [286, 118], hi('गोमुख'), { size: 16, at: 0.6 });
        arrow(d, [270, 124], [172, 138], { at: 0.7 });
        lab(d, [60, 30], hi('हिमालय'), { size: 15, at: 0.3 });
      },
      ['river', 'mountain', 'glacier', 'snow'],
    ),
    step(
      'bhagirathi',
      b('A little lower, at गंगोत्री, stands her grand temple. King भगीरथ is said to have prayed here, so she is also called भागीरथी.', 'थोड़ा नीचे गंगोत्री में उसका भव्य मंदिर है। कहते हैं राजा भगीरथ ने यहीं तप किया था, इसलिए उसका एक नाम भागीरथी है।'),
      d => {
        ground(d);
        glyph(d, shrine, { at: [90, G], size: 70, standing: true });
        person(d, { at: [210, G], height: ADULT, look: 'adult', pose: 'armsUp', start: 0.4 });
        glyph(d, crown, { at: [210, 80], size: 11, start: 0.5 });
        lab(d, [210, 60], hi('भगीरथ'), { size: 14, at: 0.6 });
        card(d, [270, 120], 90, 32, hi('भागीरथी'), { size: 15, mark: true, at: 1 });
      },
      ['temple', 'king', 'pray'],
      {
        question: b('Why is गंगा also called भागीरथी?', 'गंगा का एक नाम भागीरथी क्यों है?'),
        options: [b('King भगीरथ prayed there', 'राजा भगीरथ ने वहाँ तप किया'), b('it is a big river', 'वह बड़ी नदी है'), b('it flows fast', 'वह तेज़ बहती है')],
        answer: 0,
        why: b('The name comes from भगीरथ.', 'यह नाम भगीरथ से बना है।'),
      },
    ),
  ],
};

const hills: Lesson = {
  id: 'c5-hindi-ch12-hills',
  section: 'story',
  title: b('Down through the hills', 'पहाड़ों से नीचे'),
  steps: [
    step(
      'rush',
      b('Down she rushes between tall mountains, bumping into rocks and leaping along as she grows.', 'ऊँचे पहाड़ों के बीच से वह तेज़ी से नीचे उतरती है; पत्थरों से टकराती, उछलती चलती है।'),
      d => {
        d.poly([[0, 200], [0, 30], [60, 60], [110, 200]], { role: 'ink', stroke: 3, fill: 'tint' });
        d.poly([[320, 200], [320, 20], [250, 70], [200, 200]], { role: 'ink', stroke: 3, fill: 'tint' });
        d.path([[150, 10], [130, 60], [170, 100], [140, 150], [160, 200]], { role: 'primary', stroke: 6, at: 0.3 });
        ([[128, 84], [168, 128], [146, 176]] as Pt[]).forEach((c, i) => d.circle(c, 7, { role: 'ink', stroke: 2, fill: 'tint', at: 0.6 + i * 0.15 }));
      },
      ['mountain', 'rock', 'river'],
    ),
    step(
      'join',
      b('At देवप्रयाग the अलकनंदा river joins her. At ऋषिकेश she leaves the mountains behind and comes down to the plains.', 'देवप्रयाग में अलकनंदा उससे आ मिलती है। ऋषिकेश पहुँचकर वह पहाड़ छोड़कर मैदान में उतर आती है।'),
      d => {
        d.path([[40, 20], [110, 90], [160, 120]], { role: 'primary', stroke: 5 });
        d.path([[280, 20], [210, 90], [160, 120]], { role: 'primary', stroke: 5, at: 0.3 });
        d.path([[160, 120], [160, 210]], { role: 'primary', stroke: 8, at: 0.6 });
        lab(d, [50, 70], hi('भागीरथी'), { size: 14, at: 0.1 });
        lab(d, [270, 70], hi('अलकनंदा'), { size: 14, at: 0.4 });
        lab(d, [220, 180], hi('गंगा'), { size: 16, at: 0.8 });
        d.circle([160, 120], 16, { role: 'accent', stroke: 3, at: 1 });
        lab(d, [90, 130], hi('देवप्रयाग'), { size: 13, at: 1 });
      },
      ['river', 'meet'],
      {
        question: b('Which river joins her at देवप्रयाग?', 'देवप्रयाग में कौन-सी नदी उससे मिलती है?'),
        options: [hi('अलकनंदा'), hi('यमुना'), hi('पद्मा')],
        answer: 0,
        why: b('The यमुना joins much later, at प्रयागराज.', 'यमुना तो बहुत आगे, प्रयागराज में मिलती है।'),
      },
    ),
  ],
};

const banks: Lesson = {
  id: 'c5-hindi-ch12-banks',
  section: 'story',
  title: b('Life on her banks', 'किनारों पर जीवन'),
  steps: [
    step(
      'gives',
      b('Ashrams, towns and factories have grown up on her banks, and she gives water to them all.', 'उसके किनारों पर आश्रम, नगर और कारखाने बस गए हैं। इन सबको पानी वही देती है।'),
      d => {
        riverBand(d, 170);
        thing(d, 'hut', { at: [60, 150], size: 28 });
        thing(d, 'house', { at: [150, 150], size: 28, start: 0.2 });
        glyph(d, factory, { at: [250, 164], size: 46, standing: true, start: 0.4 });
        xs(3, 95).forEach((x, i) => arrow(d, [x, 196], [x, 176], { at: 0.8 + i * 0.1 }));
      },
      ['river', 'town', 'factory', 'water'],
    ),
    step(
      'kumbh',
      b('ऋषिकेश and हरिद्वार are famous holy towns. Every twelve years, हरिद्वार holds the huge कुंभ fair.', 'ऋषिकेश और हरिद्वार प्रसिद्ध तीर्थ हैं। हर बारह साल पर हरिद्वार में कुंभ का बड़ा मेला भरता है।'),
      d => {
        riverBand(d, 196, { at: 0 });
        glyph(d, shrine, { at: [60, 150], size: 46, standing: true });
        crowd(d, 120, 8, { at: 0.3, y: 190 });
        card(d, [250, 50], 110, 40, b('every 12 years', 'हर 12 साल'), { size: 14, mark: true, at: 0.9 });
        lab(d, [140, 50], hi('कुंभ'), { size: 20, at: 0.7 });
      },
      ['fair', 'holy', 'temple'],
      {
        question: b('How often is the कुंभ held at हरिद्वार?', 'हरिद्वार में कुंभ कितने साल में लगता है?'),
        options: [b('every 12 years', 'हर 12 साल'), b('every year', 'हर साल'), b('every month', 'हर महीने')],
        answer: 0,
        why: b('Once in twelve years, here and at प्रयागराज.', 'बारह साल में एक बार, यहाँ और प्रयागराज में।'),
      },
    ),
  ],
};

const canal: Lesson = {
  id: 'c5-hindi-ch12-canal',
  section: 'story',
  title: b('The canal and कानपुर', 'नहर और कानपुर'),
  steps: [
    step(
      'canal',
      b('Near हरिद्वार a canal, the गंगानहर, was dug from her. It waters vast farmland on its way to कानपुर.', 'हरिद्वार के पास से गंगानहर नाम की नहर निकाली गई है। यह बहुत-से खेतों को पानी देती हुई कानपुर तक जाती है।'),
      d => {
        d.path([[30, 0], [40, 120], [30, 240]], { role: 'primary', stroke: 6 });
        d.line([40, 80], [310, 80], { role: 'primary', stroke: 3, at: 0.3 });
        lab(d, [200, 66], hi('गंगानहर'), { size: 14, at: 0.4 });
        [70, 140, 210, 280].forEach((x, i) => {
          d.rect([x - 28, 100], [x + 28, 190], { role: 'grid', stroke: 2, at: 0.6 + i * 0.1 });
          thing(d, 'plant', { at: [x, 150], size: 18, start: 0.7 + i * 0.1 });
        });
      },
      ['canal', 'farm', 'water'],
    ),
    step(
      'kanpur',
      b('कानपुर is a famous industrial city. Its cloth, leather and iron factories also get their water from गंगा.', 'कानपुर उद्योगों का प्रसिद्ध नगर है। कपड़े, चमड़े और लोहे के यहाँ के कारखानों को भी पानी गंगा देती है।'),
      d => {
        riverBand(d, 190);
        xs(3, 100).forEach((x, i) => {
          glyph(d, factory, { at: [x, 150], size: 40, standing: true, start: i * 0.3 });
          lab(d, [x, 176], nth(KANPUR, i), { size: 13, at: i * 0.3 + 0.2 });
        });
        lab(d, [160, 40], hi('कानपुर'), { size: 18, at: 1 });
      },
      ['factory', 'cloth', 'leather', 'iron', 'city'],
      {
        question: b('Why is कानपुर called an औद्योगिक नगर?', 'कानपुर को औद्योगिक नगर क्यों कहते हैं?'),
        options: [b('it has many factories', 'वहाँ बहुत कारखाने हैं'), b('it has many temples', 'वहाँ बहुत मंदिर हैं'), b('it is in the hills', 'वह पहाड़ों में है')],
        answer: 0,
        why: b('औद्योगिक means to do with industry.', 'औद्योगिक यानी उद्योगों से जुड़ा।'),
      },
    ),
  ],
};

const sangam: Lesson = {
  id: 'c5-hindi-ch12-sangam',
  section: 'story',
  title: b('संगम and काशी', 'संगम और काशी'),
  steps: [
    step(
      'meet',
      b('At प्रयागराज the यमुना meets her. Such a meeting of rivers is called a संगम. A कुंभ is held here too, every twelfth year.', 'प्रयागराज में यमुना उससे मिलती है। नदियों के ऐसे मिलन को संगम कहते हैं। यहाँ भी हर बारहवें साल कुंभ लगता है।'),
      d => {
        d.path([[20, 30], [120, 90], [180, 110]], { role: 'primary', stroke: 5 });
        d.path([[20, 180], [120, 130], [180, 110]], { role: 'primary', stroke: 5, at: 0.3 });
        d.path([[180, 110], [310, 110]], { role: 'primary', stroke: 8, at: 0.6 });
        lab(d, [60, 40], hi('गंगा'), { size: 15, at: 0.1 });
        lab(d, [60, 190], hi('यमुना'), { size: 15, at: 0.4 });
        d.circle([180, 110], 18, { role: 'accent', stroke: 3, at: 0.9 });
        lab(d, [180, 152], hi('संगम'), { size: 18, at: 1 });
        lab(d, [250, 90], hi('प्रयागराज'), { size: 13, at: 1.1 });
      },
      ['river', 'meet', 'fair'],
      {
        question: b('What is a संगम?', 'संगम किसे कहते हैं?'),
        options: [b('rivers meeting', 'नदियों का मिलना'), b('a river splitting', 'नदी का बँटना'), b('a river flowing back', 'नदी का उलटा बहना')],
        answer: 0,
        why: b('Two or more rivers flowing together.', 'दो या ज़्यादा नदियों का आपस में मिलना।'),
      },
    ),
    step(
      'kashi',
      b('Next she comes to वाराणसी. People also call it काशी, and it is a great holy city.', 'आगे वह वाराणसी आती है। इसे काशी भी कहते हैं, और यह एक बड़ा तीर्थ-नगर है।'),
      d => {
        riverBand(d, 190);
        d.path([[10, 190], [10, 170], [50, 170], [50, 150], [90, 150], [90, 130], [130, 130], [130, 110], [320, 110]], { role: 'ink', stroke: 3, at: 0.2 });
        glyph(d, shrine, { at: [190, 110], size: 40, standing: true, start: 0.5 });
        glyph(d, shrine, { at: [270, 110], size: 34, standing: true, start: 0.7 });
        thing(d, 'diya', { at: [70, 140], size: 12, start: 1 });
        lab(d, [90, 50], b('वाराणसी = काशी', 'वाराणसी = काशी'), { size: 16, at: 1.1 });
      },
      ['varanasi', 'holy', 'temple', 'river'],
    ),
  ],
};

const sea: Lesson = {
  id: 'c5-hindi-ch12-sea',
  section: 'story',
  title: b('On to the sea', 'समुद्र की ओर'),
  steps: [
    step(
      'bihar',
      b('Taking many rivers with her, she flows through बिहार, past पटना, and on into पश्चिम बंगाल.', 'कई नदियों को साथ लेती हुई वह बिहार में पटना जैसे नगरों से होकर पश्चिम बंगाल पहुँचती है।'),
      d => {
        course(d, ['वाराणसी', 'पटना', 'कोलकाता'], { mark: ['पटना'] });
      },
      ['bihar', 'west bengal', 'river', 'city'],
    ),
    step(
      'split',
      b('In पश्चिम बंगाल she splits in two. The पद्मा goes to बांग्लादेश; the हुगली flows by कोलकाता into the sea.', 'पश्चिम बंगाल में वह दो धाराओं में बँटती है: पद्मा बांग्लादेश जाती है, हुगली कोलकाता होकर समुद्र में मिलती है।'),
      d => {
        d.path([[60, 10], [120, 80]], { role: 'primary', stroke: 7 });
        d.path([[120, 80], [300, 120]], { role: 'primary', stroke: 4, at: 0.3 });
        d.path([[120, 80], [130, 200]], { role: 'primary', stroke: 4, at: 0.5 });
        lab(d, [230, 92], hi('पद्मा'), { size: 15, at: 0.4 });
        lab(d, [270, 144], hi('बांग्लादेश'), { size: 13, at: 0.5 });
        lab(d, [170, 150], hi('हुगली'), { size: 15, at: 0.6 });
        d.circle([126, 150], 5, { role: 'ink', fill: 'ink', at: 0.7 });
        lab(d, [72, 154], hi('कोलकाता'), { size: 13, at: 0.7 });
        d.path(wave([10, 214], [310, 214], 4, 8), { role: 'primary', stroke: 2.5, at: 0.9 });
        lab(d, [230, 236], b('Bay of Bengal', 'बंगाल की खाड़ी'), { size: 12, at: 1 });
      },
      ['bangladesh', 'kolkata', 'sea'],
      {
        question: b('What is she called in बांग्लादेश?', 'बांग्लादेश में उसका नाम क्या है?'),
        options: [hi('पद्मा'), hi('हुगली'), hi('अलकनंदा')],
        answer: 0,
        why: b('The हुगली is the stream that goes to कोलकाता.', 'हुगली वह धारा है जो कोलकाता जाती है।'),
      },
    ),
  ],
};

const route: Lesson = {
  id: 'c5-hindi-ch12-route',
  section: 'story',
  title: b('The whole journey', 'पूरी यात्रा'),
  steps: [
    step(
      'map',
      b('Her whole way, as we sketch it: from गोमुख in the mountains, past हरिद्वार, प्रयागराज and वाराणसी, down to the sea.', 'हमारे नक्शे में उसकी पूरी राह: पहाड़ों में गोमुख से, हरिद्वार, प्रयागराज और वाराणसी होकर, समुद्र तक।'),
      d => {
        course(d, ['गोमुख', 'हरिद्वार', 'प्रयागराज', 'कोलकाता']);
      },
      ['map', 'river', 'sea'],
    ),
    step(
      'states',
      b('The story names four states on her way: उत्तराखंड, उत्तर प्रदेश, बिहार and पश्चिम बंगाल.', 'पाठ में उसकी राह के चार राज्य आते हैं: उत्तराखंड, उत्तर प्रदेश, बिहार और पश्चिम बंगाल।'),
      d => {
        course(d);
        ([[110, 40], [130, 164], [240, 116], [220, 198]] as Pt[]).forEach((p, i) => card(d, p, 90, 24, hi(nth(STATES, i)), { size: 12, at: 0.8 + i * 0.3 }));
      },
      ['uttar pradesh', 'bihar', 'west bengal', 'map'],
      {
        question: b('Which comes first on her way?', 'उसकी राह में पहले कौन आता है?'),
        options: [hi('हरिद्वार'), hi('वाराणसी'), hi('कोलकाता')],
        answer: 0,
        why: b('हरिद्वार is near the mountains, upstream.', 'हरिद्वार पहाड़ों के पास है, सबसे ऊपर।'),
      },
    ),
  ],
};

const clean: Lesson = {
  id: 'c5-hindi-ch12-clean',
  section: 'story',
  title: b('Bright, then muddy', 'चमकीली से मटमैली'),
  steps: [
    step(
      'dirty',
      b('At गंगोत्री her water shines like silver. By काशी it is muddy, because dirty water from factories and cities pours into it.', 'गंगोत्री में उसका जल चाँदी-सा चमकता है। काशी तक वह मटमैला हो जाता है, क्योंकि कारखानों और शहरों का गंदा पानी उसमें गिरता है।'),
      d => {
        riverBand(d, 160);
        ([[40, 175], [80, 168], [60, 184]] as Pt[]).forEach((c, i) => lab(d, c, '✦', { size: 12, at: 0.2 + i * 0.1 }));
        glyph(d, factory, { at: [250, 120], size: 46, standing: true, start: 0.4 });
        d.path([[226, 120], [226, 150], [210, 162]], { role: 'ink', stroke: 4, at: 0.6 });
        ([[200, 174], [222, 182], [244, 172], [266, 180]] as Pt[]).forEach((c, i) => d.circle(c, 5, { role: 'ink', fill: 'ink', at: 0.8 + i * 0.1 }));
        face(d, [60, 80], 26, 1, { at: 0.2 });
        face(d, [150, 80], 26, -1, { at: 1.2 });
        arrow(d, [92, 80], [118, 80], { at: 1 });
      },
      ['pollution', 'factory', 'water', 'sad'],
    ),
    step(
      'hope',
      b('She is glad that people now care, and work to clean her has begun. She waits for her water to be clear again.', 'अब लोगों का ध्यान इस ओर गया है और सफ़ाई का काम शुरू हुआ है। उसे इंतज़ार है कि उसका जल फिर निर्मल हो।'),
      d => {
        riverBand(d, 196);
        kid(d, 80, { pose: 'bend' });
        kid(d, 160, { pose: 'hold', holding: 'basket', start: 0.3 });
        face(d, [260, 80], 30, 1, { at: 0.8 });
        tick(d, [260, 140], 12, { at: 1 });
      },
      ['waste', 'garbage', 'happy', 'wait'],
      {
        question: b('What makes गंगा dirty?', 'गंगा को कौन गंदा करता है?'),
        options: [b('waste from factories, cities', 'कारखानों, शहरों का कचरा'), b('the fish in it', 'उसकी मछलियाँ'), b('the rain', 'बारिश')],
        answer: 0,
        why: b('Dirty water from them pours into her.', 'उनका गंदा पानी उसमें गिरता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const hona: Lesson = {
  id: 'c5-hindi-ch12-hona',
  section: 'language',
  title: b('Forms of होना', 'होना के रूप'),
  steps: [
    step(
      'forms',
      b('In “यहाँ संगम होता है”, होता is a form of the action word होना. It also appears as होती, होते, हो and हुआ.', '“यहाँ संगम होता है” में होता, होना क्रिया का रूप है। इसके और रूप हैं: होती, होते, हो, हुआ।'),
      d => {
        card(d, [160, 40], 110, 40, hi('होना'), { size: 20, mark: true });
        HONA.forEach((w, i) => {
          const x = 32 + i * 64;
          arrow(d, [160, 62], [x, 150], { at: 0.3 + i * 0.15 });
          card(d, [x, 172], 56, 34, hi(w), { size: 15, at: 0.4 + i * 0.15 });
        });
      },
      ['verb'],
    ),
    step(
      'use',
      b('Our own examples: मेले में बहुत भीड़ होती है। कल वहाँ एक बड़ा मेला हुआ था।', 'हमारे उदाहरण: मेले में बहुत भीड़ होती है। कल वहाँ एक बड़ा मेला हुआ था।'),
      d => {
        crowd(d, 30, 6, { y: 110 });
        lab(d, [160, 146], hi('मेले में बहुत भीड़ होती है।'), { size: 15, at: 0.4 });
        lab(d, [160, 200], hi('कल वहाँ एक बड़ा मेला हुआ था।'), { size: 15, at: 0.8 });
        d.line([170, 152], [206, 152], { role: 'accent', stroke: 3, at: 0.6 });
        d.line([182, 206], [214, 206], { role: 'accent', stroke: 3, at: 1 });
      },
      ['fair', 'verb'],
      {
        question: b('मेले में बहुत भीड़ ___ है। Which fits?', 'मेले में बहुत भीड़ ___ है। कौन-सा शब्द आएगा?'),
        options: [hi('होती'), hi('होते'), hi('हुआ')],
        answer: 0,
        why: b('भीड़ takes होती: भीड़ होती है.', 'भीड़ के साथ होती: भीड़ होती है।'),
      },
    ),
  ],
};

const aalay: Lesson = {
  id: 'c5-hindi-ch12-aalay',
  section: 'language',
  title: b('Words with आलय', 'आलय वाले शब्द'),
  steps: [
    step(
      'himalaya',
      b('हिमालय = हिम (snow) + आलय (home): the home of snow.', 'हिमालय = हिम (बर्फ़) + आलय (घर): बर्फ़ का घर।'),
      d => {
        aalayRow(d, 40, 'हिम');
        glyph(d, glacier, { at: [160, 220], size: 70, standing: true, start: 0.6 });
      },
      ['snow', 'mountain', 'word'],
    ),
    step(
      'more',
      b('More words with आलय: देवालय (temple), पुस्तकालय (library), विद्यालय (school), भोजनालय (eating place), मेघालय.', 'आलय से बने और शब्द: देवालय, पुस्तकालय, विद्यालय, भोजनालय, मेघालय।'),
      d => {
        AALAY.slice(1).forEach((a, i) => aalayRow(d, 30 + i * 44, a.part, { at: i * 0.3 }));
      },
      ['temple', 'library', 'school', 'restaurant', 'cloud'],
      {
        question: b('पुस्तक + आलय = ?', 'पुस्तक + आलय = ?'),
        options: [hi('पुस्तकालय'), hi('पुस्तकलय'), hi('पुस्तआलय')],
        answer: 0,
        why: b('The अ of पुस्तक and the आ of आलय make आ.', 'पुस्तक का अ और आलय का आ मिलकर आ बनते हैं।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c5-hindi-ch12-meanings',
  section: 'language',
  title: b('One word, many meanings', 'एक शब्द, कई अर्थ'),
  steps: [
    step(
      'kar',
      b('कर can mean to do (तुम क्या कर रहे हो?), a hand (उसके कर में फूल है), or a tax.', 'कर का अर्थ करना भी है (तुम क्या कर रहे हो?), हाथ भी (उसके कर में फूल है), और टैक्स भी।'),
      d => {
        card(d, [160, 30], 80, 36, hi('कर'), { size: 20, mark: true });
        const [x0, x1, x2] = [60, 160, 260];
        ground(d);
        person(d, { at: [x0, G], height: 70, look: 'boy', pose: 'dig', start: 0.3 });
        glyph(d, coin, { at: [x2, 150], size: 26, start: 0.9 });
        ([[x0, 76], [x1, 76], [x2, 76]] as Pt[]).forEach((p, i) => lab(d, p, nth(nth(MANY_MEANINGS, 0).meanings, i), { size: 13, at: 0.2 + i * 0.3 }));
        person(d, { at: [x1, G], height: 70, look: 'girl', pose: 'hold', holding: 'flower', start: 0.6 });
      },
      ['hand', 'tax', 'word'],
    ),
    step(
      'more',
      b('More such words: आम (a mango, or common), हार (a necklace, or a loss), उत्तर (an answer, or north).', 'ऐसे और शब्द: आम (फल, या साधारण), हार (माला, या पराजय), उत्तर (जवाब, या एक दिशा)।'),
      d => {
        MANY_MEANINGS.slice(1).forEach((m, i) => {
          const y = 40 + i * 70;
          card(d, [50, y], 70, 36, hi(m.word), { size: 17, mark: true, at: i * 0.4 });
          m.meanings.forEach((mm, k) => {
            arrow(d, [88, y], [128 + k * 6, y + (k ? 16 : -16)], { at: i * 0.4 + 0.1 });
            card(d, [200, y + (k ? 18 : -14)], 130, 26, mm, { size: 12, at: i * 0.4 + 0.2 + k * 0.1 });
          });
        });
      },
      ['mango', 'necklace', 'answer', 'north'],
      {
        question: b('In “मैंने सवाल का उत्तर दिया”, उत्तर means…', '“मैंने सवाल का उत्तर दिया” में उत्तर का अर्थ है…'),
        options: [b('an answer', 'जवाब'), b('north', 'दिशा'), b('a mango', 'आम')],
        answer: 0,
        why: b('With सवाल, उत्तर is the reply.', 'सवाल के साथ उत्तर यानी जवाब।'),
      },
    ),
  ],
};

const describing: Lesson = {
  id: 'c5-hindi-ch12-describe',
  section: 'language',
  title: b('Words for the river', 'नदी के लिए शब्द'),
  steps: [
    step(
      'words',
      b('Describing words to write about गंगा: पवित्र, निर्मल, शांत, चमकीला, प्रसिद्ध, औद्योगिक.', 'गंगा पर लिखने के लिए विशेषण: पवित्र, निर्मल, शांत, चमकीला, प्रसिद्ध, औद्योगिक।'),
      d => {
        d.path([[0, 120], [80, 110], [160, 128], [240, 112], [320, 124]], { role: 'primary', stroke: 6 });
        RIVER_WORDS.forEach((w, i) => card(d, [56 + (i % 3) * 104, i < 3 ? 50 : 190], 92, 34, hi(w), { size: 15, at: 0.3 + i * 0.15 }));
      },
      ['river', 'holy', 'adjective'],
    ),
    step(
      'example',
      b('Our own example: गंगा पवित्र नदी है। गंगोत्री में उसका जल निर्मल और चमकीला है। कानपुर औद्योगिक नगर है।', 'हमारा उदाहरण: गंगा पवित्र नदी है। गंगोत्री में उसका जल निर्मल और चमकीला है। कानपुर औद्योगिक नगर है।'),
      d => {
        lab(d, [160, 60], hi('गंगा पवित्र नदी है।'), { size: 16 });
        lab(d, [160, 120], hi('उसका जल निर्मल और चमकीला है।'), { size: 16, at: 0.5 });
        lab(d, [160, 180], hi('कानपुर औद्योगिक नगर है।'), { size: 16, at: 1 });
        d.line([118, 66], [158, 66], { role: 'accent', stroke: 3, at: 0.3 });
        d.line([150, 126], [196, 126], { role: 'accent', stroke: 3, at: 0.8 });
        d.line([150, 186], [210, 186], { role: 'accent', stroke: 3, at: 1.3 });
      },
      ['river', 'adjective'],
      {
        question: b('Which word describes clean, clear water?', 'साफ़, स्वच्छ जल के लिए कौन-सा शब्द है?'),
        options: [hi('निर्मल'), hi('औद्योगिक'), hi('मटमैला')],
        answer: 0,
        why: b('निर्मल means clean and pure.', 'निर्मल यानी साफ़, स्वच्छ।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More: saving water, गगनयान, A.I.

const water: Lesson = {
  id: 'c5-hindi-ch12-save-water',
  section: 'more',
  title: b('Caring for water', 'जल की देखभाल'),
  steps: [
    step(
      'tap',
      b('Turn off a running tap. Water saved today is water for tomorrow.', 'बहता नल बंद करो। आज बचा पानी कल काम आएगा।'),
      d => {
        glyph(d, tap, { at: [90, 140], size: 60, standing: true });
        ([[123, 160], [124, 180], [125, 200]] as Pt[]).forEach((c, i) => d.circle(c, 4, { role: 'primary', stroke: 2, at: 0.2 + i * 0.1 }));
        cross(d, [150, 50], 12, { at: 0.5 });
        arrow(d, [150, 100], [190, 100], { at: 0.8 });
        card(d, [250, 100], 110, 36, b('turn it off', 'नल बंद करो'), { size: 14, mark: true, at: 1 });
        tick(d, [250, 150], 12, { at: 1.2 });
      },
      ['tap', 'water'],
    ),
    step(
      'river',
      b('Put rubbish in a bin, never in a river or pond. Clean rivers help people, animals and plants.', 'कचरा कूड़ेदान में डालो, नदी या तालाब में कभी नहीं। साफ़ नदियाँ सबके काम आती हैं।'),
      d => {
        riverBand(d, 196);
        kid(d, 90, { pose: 'hold', holding: 'basket' });
        thing(d, 'bucket', { at: [170, 170], size: 24, start: 0.4 });
        arrow(d, [114, 130], [160, 150], { at: 0.6 });
        tick(d, [220, 80], 14, { at: 1 });
      },
      ['waste', 'garbage', 'river'],
      {
        question: b('Where should rubbish go?', 'कचरा कहाँ डालना चाहिए?'),
        options: [b('in a bin', 'कूड़ेदान में'), b('in the river', 'नदी में'), b('on the road', 'सड़क पर')],
        answer: 0,
        why: b('Rivers stay clean that way.', 'इससे नदियाँ साफ़ रहती हैं।'),
      },
    ),
  ],
};

const gaganyaan: Lesson = {
  id: 'c5-hindi-ch12-gaganyaan',
  section: 'more',
  title: b('गगनयान', 'गगनयान'),
  steps: [
    step(
      'guess',
      b('In class, the teacher asks which craft (यान) they will learn about today. The children guess: मंगलयान, तारायान, आकाशयान…', 'कक्षा में अध्यापिका पूछती हैं कि आज किस यान की बात होगी। बच्चे अनुमान लगाते हैं: मंगलयान, तारायान, आकाशयान…'),
      d => {
        ground(d);
        person(d, { at: [50, G], height: ADULT, look: 'woman' });
        ([[150, 'boy'], [215, 'girl'], [280, 'boy']] as const).forEach(([x, look], i) => {
          person(d, { at: [x, G], height: 64, look, facing: 'left', start: 0.3 + i * 0.2 });
          bubble(d, [x, 40 + (i % 2) * 34], 72, 28, hi(nth(GUESSES, [3, 0, 5][i] ?? 0)), [x, 128], { size: 12, at: 0.5 + i * 0.3 });
        });
      },
      ['teacher', 'student', 'guess'],
    ),
    step(
      'mission',
      b('It is गगनयान, India’s first mission to send people into space. Three crew will stay three days, then land in Indian seas.', 'वह है गगनयान: मनुष्य को अंतरिक्ष भेजने का भारत का पहला मिशन। तीन यात्री तीन दिन रहकर भारतीय समुद्र में उतरेंगे।'),
      d => {
        d.path(wave([0, 214], [320, 214], 3, 8), { role: 'primary', stroke: 2.5 });
        glyph(d, rocket, { at: [110, 200], size: 60, standing: true, move: { at: 0.4, dur: 1.2, translate: [0, -60] } });
        [220, 250, 280].forEach((x, i) => face(d, [x, 120], 14, 1, { at: 1 + i * 0.15 }));
        card(d, [250, 60], 110, 34, b('3 crew, 3 days', '3 यात्री, 3 दिन'), { size: 13, mark: true, at: 1.4 });
      },
      ['rocket', 'astronaut', 'india', 'sea'],
      {
        question: b('What is गगनयान for?', 'गगनयान का उद्देश्य क्या है?'),
        options: [b('to send people to space', 'मनुष्य को अंतरिक्ष भेजना'), b('to fly over clouds', 'बादलों पर घूमना'), b('to go to Mars', 'मंगल ग्रह जाना')],
        answer: 0,
        why: b('India’s first crewed space flight.', 'भारत की पहली मानव अंतरिक्ष उड़ान।'),
      },
    ),
  ],
};

const stages: Lesson = {
  id: 'c5-hindi-ch12-stages',
  section: 'more',
  title: b('Three stages and a robot', 'तीन चरण और एक रोबोट'),
  steps: [
    step(
      'three',
      b('The mission has three stages. The first two fly without people; the third will carry three astronauts.', 'मिशन के तीन चरण हैं। पहले दो में कोई मनुष्य नहीं जाएगा; तीसरे में तीन अंतरिक्ष यात्री जाएँगे।'),
      d => {
        xs(3, 100).forEach((x, i) => {
          card(d, [x, 30], 40, 32, String(i + 1), { size: 18, mark: i === 2, at: i * 0.4 });
          glyph(d, rocket, { at: [x, 200], size: 46, standing: true, start: i * 0.4 + 0.1 });
        });
        glyph(d, robot, { at: [60, 82], size: 16, start: 0.3 });
        [-20, 0, 20].forEach((dx, i) => face(d, [260 + dx, 84], 8, 1, { at: 1 + i * 0.1 }));
        cross(d, [160, 84], 9, { at: 0.7 });
      },
      ['rocket', 'astronaut'],
    ),
    step(
      'robot',
      b('First goes व्योममित्र, a human-like robot built by ISRO. It will gather information, check safety and watch over the craft.', 'पहले चरण में व्योममित्र जाएगा: इसरो का बनाया मनुष्य जैसा रोबोट। वह जानकारी जुटाएगा, सुरक्षा जाँचेगा और यान पर नज़र रखेगा।'),
      d => {
        glyph(d, robot, { at: [110, 196], size: 80, standing: true });
        lab(d, [240, 60], hi(GAGANYAAN.firstStage), { size: 18, at: 0.5 });
        lab(d, [240, 100], b('built by ISRO', 'इसरो ने बनाया'), { size: 13, at: 0.8 });
        tick(d, [240, 150], 12, { at: 1.1 });
      },
      ['machine', 'scientist'],
      {
        question: b('Who goes in the first stage?', 'पहले चरण में कौन जाएगा?'),
        options: [hi('व्योममित्र'), b('three astronauts', 'तीन अंतरिक्ष यात्री'), b('the teacher', 'अध्यापिका')],
        answer: 0,
        why: b('A robot goes first, to make the way safe.', 'रास्ता सुरक्षित करने के लिए पहले रोबोट जाएगा।'),
      },
    ),
  ],
};

const ai: Lesson = {
  id: 'c5-hindi-ch12-ai',
  section: 'more',
  title: b('What is A.I.?', 'ए.आई. क्या है?'),
  steps: [
    step(
      'what',
      b('A.I. (कृत्रिम मेधा, artificial intelligence) gives computers and machines a human-like way of working things out.', 'ए.आई. यानी कृत्रिम मेधा: कंप्यूटर और मशीनों में मनुष्य जैसी सूझ-बूझ डालने की तकनीक।'),
      d => {
        ground(d);
        glyph(d, laptop, { at: [220, 150], size: 60 });
        kid(d, 80, { facing: 'right' });
        bubble(d, [110, 40], 50, 30, '?', [90, 110], { at: 0.5 });
        bubble(d, [240, 50], 60, 30, '…', [222, 100], { at: 1 });
      },
      ['computer', 'machine', 'question', 'answer'],
    ),
    step(
      'check',
      b('It can answer questions, solve problems, even write a poem. But it can be wrong, so always check what it says.', 'यह सवालों के जवाब दे सकती है, समस्याएँ सुलझा सकती है, कविता भी लिख सकती है। पर यह गलत भी हो सकती है, इसलिए जाँचो।'),
      d => {
        glyph(d, laptop, { at: [90, 110], size: 56 });
        tick(d, [196, 70], 12, { at: 0.5 });
        lab(d, [262, 76], b('helps', 'मदद'), { size: 13, at: 0.5 });
        cross(d, [196, 140], 10, { at: 0.9 });
        lab(d, [262, 146], b('can be wrong', 'गलती भी'), { size: 13, at: 0.9 });
      },
      ['computer', 'question', 'answer'],
      {
        question: b('What is A.I. called in Hindi?', 'ए.आई. को हिंदी में क्या कहते हैं?'),
        options: [hi('कृत्रिम मेधा'), hi('अंतरिक्ष यान'), hi('औद्योगिक नगर')],
        answer: 0,
        why: b('कृत्रिम means made by people; मेधा means intelligence.', 'कृत्रिम यानी बनाई हुई; मेधा यानी बुद्धि।'),
      },
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 12,
  topicId: 'class5.hindi.12',
  title: chapterTitle(5, 'hindi', 12),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '12' },
    { id: 'language', title: b('Language', 'भाषा की बात'), ref: '12' },
    { id: 'more', title: b('Water, गगनयान and A.I.', 'जल, गगनयान और ए.आई.'), ref: '12' },
  ],
  lessons: [source, hills, banks, canal, sangam, sea, route, clean, hona, aalay, meanings, describing, water, gaganyaan, stages, ai],
};
