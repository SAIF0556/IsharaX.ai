/**
 * Picture lessons for Class 5 Hindi, chapter 10: The Three Fish (तीन मछलियाँ). Book: Veena, ehve110.pdf.
 * Malti Devi's retelling of a पंचतंत्र story, retold again in our own words (three friends with three ways of
 * facing trouble, two fishermen and their net, the fish who planned, the fish who thought fast, the fish who left
 * it to luck), the पंचतंत्र itself, then the book's language work (word families, one and many, joining words,
 * punctuation, word meanings), its spot-the-pair puzzle and the fox and the grapes.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch10-`. Test: __tests__/lineart/class5/hindi/chapter10.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { fishGlyph, fox, grapes, net, wave, type FishLook } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** Who retold the story for the book. */
export const AUTHOR = 'मालती देवी';

/** The three fish: each name is its nature. `fate` is how each one ends. */
export const FISH = [
  { name: 'अनागतविधाता', en: 'plans before trouble comes', hi: 'संकट से पहले उपाय सोचती है', fate: 'left in time' },
  { name: 'प्रत्युत्पन्नमति', en: 'thinks fast when trouble comes', hi: 'संकट आने पर झट उपाय निकालती है', fate: 'escaped from the net' },
  { name: 'यद्भविष्य', en: 'leaves everything to luck', hi: 'सब कुछ भाग्य पर छोड़ती है', fate: 'was caught' },
] as const;
export type FishName = (typeof FISH)[number]['name'];

/** How many fishermen came. */
export const FISHERMEN = 2;

/** The पंचतंत्र: who is thought to have written it, and how long ago (years). */
export const PANCHATANTRA = { author: 'विष्णु शर्मा', yearsAgo: [2500, 3000] } as const;

/** The book's word lake (page 123) sorted into families. `कुछ` is left out: it can be more than one family. */
export const WORD_KINDS = {
  संज्ञा: ['सभा', 'सरोवर', 'मछली', 'मछुआरा', 'यद्भविष्य'],
  सर्वनाम: ['वह', 'हमने', 'उन्होंने', 'मैं'],
  विशेषण: ['सुंदर', 'तीन', 'पहली', 'अच्छा', 'दो'],
  क्रिया: ['बचना', 'रहना', 'सोचना', 'लिखना', 'जाना'],
} as const;
export type WordKind = keyof typeof WORD_KINDS;

/** One and many (एकवचन, बहुवचन). */
export const NUMBER_PAIRS = [
  ['मछली', 'मछलियाँ'],
  ['ध्वनि', 'ध्वनियाँ'],
  ['मैं', 'हम'],
  ['मछुआरा', 'मछुआरे'],
  ['सभा', 'सभाएँ'],
  ['आँख', 'आँखें'],
] as const;

/** The joining words the book gives for its blanks (page 124). */
export const JOINING = ['ने', 'में', 'को', 'के', 'का', 'की', 'पर'] as const;

/** Our own sentences, one blank each, for the joining words. */
export const JOIN_SENTENCES = [
  { hi: 'मछुआरों ___ जाल डाला।', answer: 'ने', en: 'The fishermen cast the net.' },
  { hi: 'मछलियाँ सरोवर ___ रहती थीं।', answer: 'में', en: 'The fish lived in the lake.' },
  { hi: 'उन्होंने मछली ___ पानी में फेंका।', answer: 'को', en: 'They threw the fish into the water.' },
  { hi: 'सरोवर ___ पानी साफ़ था।', answer: 'का', en: 'The lake’s water was clean.' },
  { hi: 'जाल पानी ___ फैल गया।', answer: 'पर', en: 'The net spread over the water.' },
] as const;

/** The punctuation marks the book lists (page 125), with their Hindi names. */
export const PUNCTUATION = [
  { mark: '।', name: 'पूर्ण विराम', en: 'ends a sentence' },
  { mark: '?', name: 'प्रश्नवाचक चिह्न', en: 'asks a question' },
  { mark: '!', name: 'विस्मयादिबोधक चिह्न', en: 'shows surprise' },
  { mark: ',', name: 'अल्पविराम', en: 'a short pause' },
  { mark: '“ ”', name: 'उद्धरण चिह्न', en: 'holds someone’s words' },
  { mark: '-', name: 'योजक चिह्न', en: 'joins two words' },
] as const;

/** The six words the book asks to look up (page 127), with meanings. The book gives the first. */
export const MEANINGS = [
  { word: 'गाढ़ी', meaning: 'घनिष्ठ, गहरी', en: 'close, deep' },
  { word: 'विनोद', meaning: 'हँसी-खेल', en: 'fun and play' },
  { word: 'तीक्ष्ण', meaning: 'तेज़, पैनी', en: 'sharp' },
  { word: 'चिंतन', meaning: 'सोच-विचार', en: 'deep thought' },
  { word: 'विश्राम', meaning: 'आराम', en: 'rest' },
  { word: 'श्रम', meaning: 'मेहनत', en: 'hard work' },
] as const;

/** Our own spot-the-pair puzzle: five fish, numbered 1 to 5; only two are exactly alike. */
export const PUZZLE_FISH: readonly FishLook[] = [
  { stripes: 2, fin: true, forked: true },
  { spots: true, fin: true, forked: true },
  { spots: true, forked: true },
  { spots: true, fin: true, forked: true },
  { spots: true, fin: true },
];
export const SAME_PAIR = [2, 4] as const;

/** How the three named fish look, so each is the same fish in every picture. */
export const LOOKS: Record<FishName, FishLook> = {
  अनागतविधाता: { fin: true, stripes: 2, role: 'primary' },
  प्रत्युत्पन्नमति: { spots: true, forked: true, role: 'accent' },
  यद्भविष्य: { role: 'ink' },
};

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

const G = 196;
const ADULT = 90;

/** Water from `x0` to `x1`: a wavy top at `y` and a few ripples below. */
function lake(d: Draw, x0: number, x1: number, y: number, o: { at?: number } = {}): void {
  const turns = Math.max(2, Math.round((x1 - x0) / 40));
  d.path(wave([x0, y], [x1, y], 3, turns, turns * 8), { role: 'primary', stroke: 2.5, at: o.at });
  d.path(wave([x0 + 20, y + 50], [x1 - 20, y + 50], 2, turns - 1, (turns - 1) * 8), { role: 'primary', stroke: 1.5, at: o.at });
}

/** One of the three named fish. */
function named(d: Draw, name: FishName, at: Pt, size: number, o: { at?: number; shut?: boolean; move?: { at: number; dur: number; translate: Pt }; facing?: 'left' | 'right' } = {}): void {
  glyph(d, fishGlyph({ ...LOOKS[name], shut: o.shut }), { at, size, start: o.at, move: o.move, facing: o.facing });
}

/** A plain fish of the lake. */
function other(d: Draw, at: Pt, size: number, o: { at?: number; move?: { at: number; dur: number; translate: Pt }; facing?: 'left' | 'right' } = {}): void {
  glyph(d, fishGlyph({}), { at, size, start: o.at, move: o.move, facing: o.facing });
}

/** The five puzzle fish in a row, numbered; `ring` circles the matching pair. */
export function puzzleRow(d: Draw, o: { ring?: boolean } = {}): void {
  PUZZLE_FISH.forEach((look, i) => {
    const x = 34 + i * 63;
    const y = i % 2 ? 140 : 90;
    glyph(d, fishGlyph(look), { at: [x, y], size: 26, start: i * 0.15 });
    lab(d, [x, y + 44], String(i + 1), { size: 16, at: i * 0.15 });
    if (o.ring && (SAME_PAIR as readonly number[]).includes(i + 1)) {
      d.circle([x, y], 28, { role: 'accent', stroke: 3, at: 1 });
    }
  });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const friends: Lesson = {
  id: 'c5-hindi-ch10-friends',
  section: 'story',
  title: b('Three fish, three friends', 'तीन मछलियाँ, तीन सहेलियाँ'),
  steps: [
    step(
      'lake',
      b('Long ago, three fish lived in a lovely lake (सरोवर) in north India. They were the closest of friends.', 'बहुत पहले उत्तर भारत के एक सुंदर सरोवर में तीन मछलियाँ रहती थीं। तीनों में गहरी दोस्ती थी।'),
      d => {
        lake(d, 10, 310, 90);
        (Object.keys(LOOKS) as FishName[]).forEach((n, i) => named(d, n, [xs(3, 80)[i] ?? 0, 160], 26, { at: 0.4 + i * 0.3 }));
        lab(d, [160, 50], hi('सरोवर'), { size: 18, at: 0.2 });
      },
      ['fish', 'lake', 'friend', 'india'],
    ),
    step(
      'play',
      b('They swam about and played with the other fish of the lake, all together.', 'तीनों सरोवर की दूसरी मछलियों के साथ मिल-जुलकर तैरतीं और खेलती रहतीं।'),
      d => {
        lake(d, 10, 310, 70);
        (Object.keys(LOOKS) as FishName[]).forEach((n, i) => named(d, n, [60 + i * 50, 130 + (i % 2) * 30], 20, { move: { at: 0.4, dur: 2, translate: [90, 0] } }));
        [[250, 120], [40, 190], [290, 200]].forEach(([x, y], i) => other(d, [x ?? 0, y ?? 0], 14, { at: 0.2 + i * 0.2, facing: 'left', move: { at: 0.6, dur: 2, translate: [-30, 0] } }));
      },
      ['fish', 'water', 'happy'],
      {
        question: b('Where did the three fish live?', 'तीनों मछलियाँ कहाँ रहती थीं?'),
        options: [b('in a lake', 'सरोवर में'), b('in the sea', 'समुद्र में'), b('in a well', 'कुएँ में')],
        answer: 0,
        why: b('A lovely lake in north India.', 'उत्तर भारत के एक सुंदर सरोवर में।'),
      },
    ),
  ],
};

const names: Lesson = {
  id: 'c5-hindi-ch10-names',
  section: 'story',
  title: b('Each name tells her nature', 'जैसा नाम, वैसा स्वभाव'),
  steps: [
    step(
      'plans',
      b('The first, अनागतविधाता, was very wise. True to her name, she worked out answers to trouble before it came.', 'पहली मछली अनागतविधाता बहुत बुद्धिमती थी। नाम के अनुसार वह आने वाली समस्याओं का हल पहले से सोच रखती थी।'),
      d => {
        named(d, 'अनागतविधाता', [80, 130], 50);
        lab(d, [90, 60], hi('अनागतविधाता'), { size: 18, at: 0.3 });
        arrow(d, [150, 130], [196, 130], { role: 'accent', stroke: 2.5, at: 0.6 });
        card(d, [252, 130], 100, 40, b('before', 'पहले से'), { size: 18, mark: true, at: 0.8 });
      },
      ['fish', 'future', 'plan', 'clever'],
    ),
    step(
      'quick',
      b('The second, प्रत्युत्पन्नमति, had a sharp, quick mind. She could untangle any trouble in a moment, when it came.', 'दूसरी मछली प्रत्युत्पन्नमति की बुद्धि तेज़ और पैनी थी। समय आने पर वह किसी भी उलझन का हल पल भर में निकाल लेती थी।'),
      d => {
        named(d, 'प्रत्युत्पन्नमति', [80, 130], 50);
        lab(d, [90, 60], hi('प्रत्युत्पन्नमति'), { size: 18, at: 0.3 });
        d.path([[170, 90], [190, 125], [176, 125], [200, 170]], { role: 'accent', stroke: 3, at: 0.6 });
        card(d, [262, 130], 90, 40, b('at once', 'झट से'), { size: 18, mark: true, at: 0.8 });
      },
      ['clever', 'idea'],
    ),
    step(
      'luck',
      b('The third, यद्भविष्य, ignored danger and avoided work and thought. Her view: what will be, will be, so leave it to luck.', 'तीसरी मछली यद्भविष्य संकट की परवाह नहीं करती थी, मेहनत और सोच से बचती थी। वह मानती थी: जो होना है, वह होगा; सब भाग्य पर छोड़ दो।'),
      d => {
        named(d, 'यद्भविष्य', [80, 140], 50);
        lab(d, [90, 60], hi('यद्भविष्य'), { size: 18, at: 0.3 });
        ['z', 'z', 'z'].forEach((z, i) => lab(d, [140 + i * 14, 100 - i * 14], z, { size: 14 + i * 3, at: 0.5 + i * 0.2 }));
        card(d, [252, 140], 100, 40, b('luck', 'भाग्य'), { size: 18, mark: true, at: 1.1 });
      },
      ['luck', 'sleep'],
      {
        question: b('Which fish solved problems before they came?', 'कौन-सी मछली समस्या का हल पहले से सोच रखती थी?'),
        options: [hi('अनागतविधाता'), hi('प्रत्युत्पन्नमति'), hi('यद्भविष्य')],
        answer: 0,
        why: b('अनागतविधाता planned ahead; प्रत्युत्पन्नमति thought on the spot.', 'अनागतविधाता पहले से सोचती थी; प्रत्युत्पन्नमति मौके पर।'),
      },
    ),
  ],
};

const fishermen: Lesson = {
  id: 'c5-hindi-ch10-fishermen',
  section: 'story',
  title: b('Two fishermen', 'दो मछुआरे'),
  steps: [
    step(
      'see',
      b('One evening two fishermen passed by. They had never seen this lake. They sat on the bank to rest, and saw big fish.', 'एक शाम दो मछुआरे सरोवर के किनारे से गुज़रे। यह सरोवर उन्होंने पहले नहीं देखा था। वे आराम करने बैठे, तो उनकी नज़र बड़ी मछलियों पर पड़ी।'),
      d => {
        d.line([10, G], [150, G], { role: 'grid', stroke: 2 });
        person(d, { at: [50, G], height: ADULT, look: 'adult', pose: 'sit' });
        person(d, { at: [110, G], height: ADULT, look: 'adult', pose: 'sit', start: 0.3 });
        lake(d, 160, 310, 140, { at: 0.5 });
        other(d, [210, 170], 18, { at: 0.8 });
        other(d, [270, 186], 20, { at: 1, facing: 'left' });
        thing(d, 'sun', { at: [280, 60], size: 14, move: { at: 0.2, dur: 2, translate: [0, 40] } });
      },
      ['fisherman', 'evening', 'rest', 'lake'],
    ),
    step(
      'plan',
      b('One said: tomorrow morning we will bring a big net and catch them all. The other gladly agreed, and they went home.', 'एक बोला: कल सवेरे हम बड़ा जाल लाकर इन सब मछलियों को पकड़ेंगे। दूसरा खुशी से मान गया, और दोनों घर चल दिए।'),
      d => {
        ground(d);
        person(d, { at: [60, G], height: ADULT, look: 'adult', pose: 'point' });
        person(d, { at: [120, G], height: ADULT, look: 'adult', facing: 'left', start: 0.3 });
        bubble(d, [110, 40], 170, 36, b('tomorrow: a big net!', 'कल सवेरे: बड़ा जाल!'), [70, 80], { size: 15, at: 0.6 });
        glyph(d, net, { at: [250, 140], size: 46, start: 1 });
      },
      ['plan', 'net', 'morning'],
      {
        question: b('When did the fishermen plan to come back?', 'मछुआरे दोबारा कब आने वाले थे?'),
        options: [b('the next morning', 'अगले दिन सवेरे'), b('that night', 'उसी रात'), b('next year', 'अगले साल')],
        answer: 0,
        why: b('They planned to come at dawn with a big net.', 'उन्होंने सवेरे बड़ा जाल लेकर आने की योजना बनाई।'),
      },
    ),
  ],
};

const meeting: Lesson = {
  id: 'c5-hindi-ch10-meeting',
  section: 'story',
  title: b('A meeting in the lake', 'सरोवर में सभा'),
  steps: [
    step(
      'call',
      b('The three fish heard every word. At once they called all the fish of the lake to a meeting (सभा).', 'तीनों मछलियों ने मछुआरों की सारी बातें सुन लीं। उन्होंने तुरंत सरोवर की सब मछलियों को बुलाकर सभा की।'),
      d => {
        lake(d, 10, 310, 40);
        named(d, 'अनागतविधाता', [160, 140], 30);
        Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * 2 * Math.PI;
          return [160 + 110 * Math.cos(a), 140 + 60 * Math.sin(a)] as Pt;
        }).forEach((p, i) => other(d, p, 14, { at: 0.4 + i * 0.15, facing: p[0] > 160 ? 'left' : 'right' }));
        lab(d, [160, 182], hi('सभा'), { size: 18, at: 1.4 });
      },
      ['meeting', 'fish'],
    ),
    step(
      'fear',
      b('When they heard the plan, all the fish were frightened. What should we do? they asked.', 'योजना सुनकर सब मछलियाँ डर गईं और पूछने लगीं: अब क्या करें?'),
      d => {
        lake(d, 10, 310, 40);
        xs(4, 70).forEach((x, i) => {
          other(d, [x, 150], 18, { at: i * 0.2 });
          lab(d, [x, 116], '?', { size: 20, at: 0.4 + i * 0.2 });
        });
      },
      ['fear'],
    ),
    step(
      'leave',
      b('अनागतविधाता said: the best way out is to leave before dawn for the lake nearby.', 'अनागतविधाता ने कहा: बचने का सबसे अच्छा उपाय है कि सवेरा होने से पहले हम पास के दूसरे सरोवर में चले जाएँ।'),
      d => {
        thing(d, 'moon', { at: [160, 40], size: 16 });
        d.path(Array.from({ length: 21 }, (_, i) => [80 + 60 * Math.cos((i / 20) * 2 * Math.PI), 150 + 34 * Math.sin((i / 20) * 2 * Math.PI)] as Pt), { role: 'primary', stroke: 3, at: 0.2 });
        d.path(Array.from({ length: 21 }, (_, i) => [250 + 56 * Math.cos((i / 20) * 2 * Math.PI), 150 + 32 * Math.sin((i / 20) * 2 * Math.PI)] as Pt), { role: 'primary', stroke: 3, at: 0.4 });
        named(d, 'अनागतविधाता', [80, 150], 22, { at: 0.6, move: { at: 1, dur: 1.4, translate: [170, 0] } });
        arrow(d, [140, 110], [196, 110], { role: 'accent', stroke: 2.5, at: 0.8 });
        lab(d, [250, 210], b('lake nearby', 'पास का सरोवर'), { size: 14, at: 1.2 });
      },
      ['lake', 'escape', 'plan'],
      {
        question: b('What did अनागतविधाता advise?', 'अनागतविधाता ने क्या उपाय बताया?'),
        options: [b('leave for the next lake', 'पास के सरोवर में जाना'), b('hide under a stone', 'पत्थर के नीचे छिपना'), b('bite the net', 'जाल काटना')],
        answer: 0,
        why: b('Go before dawn, before the net comes.', 'सवेरे जाल आने से पहले ही चले जाना।'),
      },
    ),
  ],
};

const choices: Lesson = {
  id: 'c5-hindi-ch10-choices',
  section: 'story',
  title: b('Who goes, who stays?', 'कौन गई, कौन रुकी?'),
  steps: [
    step(
      'stay',
      b('प्रत्युत्पन्नमति said: I will stay here. If the fishermen come, I will look at what happens and find a way then.', 'प्रत्युत्पन्नमति बोली: मैं यहीं रहूँगी। मछुआरे आएँगे तो उस समय देखकर कोई उपाय ढूँढ़ लूँगी।'),
      d => {
        lake(d, 10, 310, 50);
        named(d, 'प्रत्युत्पन्नमति', [110, 150], 40);
        bubble(d, [230, 110], 140, 36, b('I will find a way', 'उपाय ढूँढ़ लूँगी'), [150, 136], { size: 14, at: 0.6 });
      },
      ['idea'],
    ),
    step(
      'stays',
      b('Lazy यद्भविष्य would not leave her old home. Whatever luck holds will happen, she said; maybe they won’t even come.', 'आलसी यद्भविष्य अपना पुराना घर छोड़ने को तैयार नहीं थी। बोली: भाग्य में जो लिखा है, वही होगा; हो सकता है मछुआरे आएँ ही नहीं।'),
      d => {
        lake(d, 10, 310, 50);
        named(d, 'यद्भविष्य', [110, 160], 40);
        bubble(d, [230, 110], 140, 36, b('leave it to luck', 'भाग्य जाने'), [150, 146], { size: 14, at: 0.6 });
      },
      ['luck'],
    ),
    step(
      'go',
      b('So अनागतविधाता and many fish swam to the next lake. The other two stayed, with the fish who agreed with यद्भविष्य.', 'तब अनागतविधाता और बहुत-सी मछलियाँ पास के सरोवर में चली गईं। बाकी दो, और यद्भविष्य से सहमत कुछ मछलियाँ, वहीं रहीं।'),
      d => {
        d.line([160, 40], [160, 220], { role: 'grid', stroke: 2, dash: true });
        lab(d, [80, 30], b('old lake', 'पुराना सरोवर'), { size: 14 });
        lab(d, [244, 30], b('next lake', 'पास का सरोवर'), { size: 14 });
        named(d, 'प्रत्युत्पन्नमति', [70, 110], 22, { at: 0.2 });
        named(d, 'यद्भविष्य', [90, 170], 22, { at: 0.3 });
        named(d, 'अनागतविधाता', [110, 70], 22, { at: 0.4, move: { at: 0.8, dur: 1.4, translate: [140, 0] } });
        [[40, 200], [130, 130]].forEach(([x, y], i) => other(d, [x ?? 0, y ?? 0], 14, { at: 0.5 + i * 0.1 }));
        [[120, 200], [100, 140]].forEach(([x, y], i) => other(d, [x ?? 0, y ?? 0], 14, { at: 0.6 + i * 0.1, move: { at: 0.9, dur: 1.4, translate: [150, 0] } }));
      },
      ['fish', 'lake'],
      {
        question: b('Who stayed in the old lake?', 'पुराने सरोवर में कौन रुकी?'),
        options: [hi('प्रत्युत्पन्नमति, यद्भविष्य'), hi('अनागतविधाता'), b('no fish at all', 'कोई भी नहीं')],
        answer: 0,
        why: b('अनागतविधाता left; the other two stayed.', 'अनागतविधाता चली गई; बाकी दोनों रुकीं।'),
      },
    ),
  ],
};

const caught: Lesson = {
  id: 'c5-hindi-ch10-net',
  section: 'story',
  title: b('The net comes down', 'जाल पड़ा'),
  steps: [
    step(
      'come',
      b('At dawn the fish hoped the men would not come. But soon the fishermen arrived and threw their net in.', 'सवेरे मछलियाँ मना रही थीं कि मछुआरे न आएँ। पर थोड़ी देर में वे आ गए और उन्होंने जाल डाल दिया।'),
      d => {
        thing(d, 'sun', { at: [160, 34], size: 14 });
        d.line([10, 120], [120, 120], { role: 'grid', stroke: 2 });
        person(d, { at: [40, 120], height: 70, look: 'adult', pose: 'throw' });
        person(d, { at: [90, 120], height: 70, look: 'adult', pose: 'throw', start: 0.2 });
        lake(d, 120, 310, 130, { at: 0.3 });
        glyph(d, net, { at: [140, 80], size: 30, start: 0.6, move: { at: 0.8, dur: 1, translate: [80, 80] } });
      },
      ['morning', 'net', 'throw', 'fisherman'],
    ),
    step(
      'caught',
      b('Every fish left in the lake was caught, प्रत्युत्पन्नमति and यद्भविष्य too. The men were glad to catch such big, healthy fish.', 'सरोवर की सब मछलियाँ पकड़ी गईं; प्रत्युत्पन्नमति और यद्भविष्य भी जाल में फँस गईं। इतनी बड़ी और स्वस्थ मछलियाँ पाकर मछुआरे बहुत खुश थे।'),
      d => {
        glyph(d, net, { at: [160, 120], size: 90 });
        named(d, 'प्रत्युत्पन्नमति', [130, 110], 22, { at: 0.4 });
        named(d, 'यद्भविष्य', [190, 150], 22, { at: 0.5, facing: 'left' });
        other(d, [200, 90], 16, { at: 0.6 });
        other(d, [130, 165], 16, { at: 0.7, facing: 'left' });
      },
      ['net', 'fish', 'happy'],
      {
        question: b('Which two named fish were caught?', 'कौन-सी दो मछलियाँ जाल में फँसीं?'),
        options: [hi('प्रत्युत्पन्नमति, यद्भविष्य'), hi('अनागतविधाता, यद्भविष्य'), hi('अनागतविधाता, प्रत्युत्पन्नमति')],
        answer: 0,
        why: b('अनागतविधाता had already left in the night.', 'अनागतविधाता तो रात में ही जा चुकी थी।'),
      },
    ),
  ],
};

const escape: Lesson = {
  id: 'c5-hindi-ch10-escape',
  section: 'story',
  title: b('A quick idea', 'झट से सूझा उपाय'),
  steps: [
    step(
      'idea',
      b('प्रत्युत्पन्नमति thought fast. From the men’s talk she understood: they wanted only live, healthy fish.', 'प्रत्युत्पन्नमति तेज़ी से सोचने लगी। मछुआरों की बातों से वह समझ गई कि उन्हें केवल ज़िंदा और स्वस्थ मछलियाँ चाहिए।'),
      d => {
        glyph(d, net, { at: [80, 130], size: 60 });
        named(d, 'प्रत्युत्पन्नमति', [80, 130], 22, { at: 0.3 });
        card(d, [214, 80], 130, 36, b('live fish', 'ज़िंदा मछली'), { size: 15, at: 0.6 });
        tick(d, [298, 80], 9, { at: 0.8 });
        card(d, [214, 150], 130, 36, b('dead fish', 'मरी मछली'), { size: 15, at: 1 });
        cross(d, [298, 150], 9, { at: 1.2 });
      },
      ['alive', 'dead', 'idea'],
    ),
    step(
      'dead',
      b('At once she curled up, shut her eyes and lay still, as if dead. Finding a “dead” fish, the men threw it back in the lake.', 'उसने उसी पल शरीर सिकोड़ा, आँखें बंद कीं और बेजान-सी पड़ गई। मरी मछली समझकर मछुआरों ने उसे सरोवर में फेंक दिया।'),
      d => {
        lake(d, 150, 310, 150);
        glyph(d, net, { at: [70, 110], size: 50 });
        named(d, 'प्रत्युत्पन्नमति', [70, 110], 22, { shut: true, at: 0.3, move: { at: 1.2, dur: 1.2, translate: [170, 70] } });
        d.path([[90, 90], [170, 40], [240, 170]], { role: 'grid', stroke: 2, dash: true, at: 0.9 });
      },
      ['dead', 'eye', 'throw'],
    ),
    step(
      'saved',
      b('Her quick mind saved her life. But यद्भविष्य could not escape: the men carried her off with the other fish.', 'अपनी तुरंत सूझ-बूझ से उसकी जान बच गई। पर यद्भविष्य नहीं बच सकी; मछुआरे उसे बाकी मछलियों के साथ ले गए।'),
      d => {
        lake(d, 10, 160, 120);
        named(d, 'प्रत्युत्पन्नमति', [80, 170], 26);
        tick(d, [80, 70], 12, { at: 0.4 });
        d.line([170, G], [310, G], { role: 'grid', stroke: 2, at: 0.5 });
        person(d, { at: [240, G], height: ADULT, look: 'adult', pose: 'walk', start: 0.6, move: { at: 1, dur: 1.4, translate: [50, 0] } });
        thing(d, 'basket', { at: [212, 150], size: 18, start: 0.7, move: { at: 1, dur: 1.4, translate: [50, 0] } });
        named(d, 'यद्भविष्य', [212, 128], 14, { at: 0.8, move: { at: 1, dur: 1.4, translate: [50, 0] } });
      },
      ['escape', 'basket', 'fisherman'],
      {
        question: b('Why did the men throw प्रत्युत्पन्नमति back?', 'मछुआरों ने प्रत्युत्पन्नमति को वापस क्यों फेंका?'),
        options: [b('they wanted only live fish', 'उन्हें ज़िंदा मछलियाँ चाहिए थीं'), b('she was too small', 'वह बहुत छोटी थी'), b('the net was too full', 'जाल भर गया था')],
        answer: 0,
        why: b('She looked dead, and they wanted live fish.', 'वह मरी हुई लगी, और उन्हें ज़िंदा मछलियाँ चाहिए थीं।'),
      },
    ),
  ],
};

const ways: Lesson = {
  id: 'c5-hindi-ch10-three-ways',
  section: 'story',
  title: b('Three ways to face trouble', 'संकट से निपटने के तीन ढंग'),
  steps: [
    step(
      'three',
      b('Three fish, three ways: plan ahead and stay safe; think fast and get out; trust only luck and get caught.', 'तीन मछलियाँ, तीन ढंग: पहले से सोचो तो सुरक्षित; झट सोचो तो बच निकलो; केवल भाग्य के भरोसे रहो तो फँस जाओ।'),
      d => {
        FISH.forEach((f, i) => {
          const x = xs(3, 106)[i] ?? 0;
          named(d, f.name, [x, 90], 30, { at: i * 0.4 });
          lab(d, [x, 44], hi(f.name), { size: 14, at: i * 0.4 });
          if (i < 2) {
            tick(d, [x, 170], 14, { at: i * 0.4 + 0.3 });
          } else {
            cross(d, [x, 170], 12, { at: i * 0.4 + 0.3 });
          }
        });
      },
      ['moral', 'plan', 'luck'],
    ),
    step(
      'you',
      b('Think of a test next week. Study now, like अनागतविधाता? Or leave it to luck, like यद्भविष्य?', 'सोचो, अगले हफ़्ते परीक्षा है। अनागतविधाता की तरह अभी से पढ़ोगे, या यद्भविष्य की तरह भाग्य के भरोसे रहोगे?'),
      d => {
        card(d, [160, 40], 120, 36, b('a test', 'परीक्षा'), { size: 18 });
        arrow(d, [130, 60], [80, 110], { role: 'accent', stroke: 2.5, at: 0.3 });
        arrow(d, [190, 60], [240, 110], { role: 'accent', stroke: 2.5, at: 0.3 });
        thing(d, 'book', { at: [80, 150], size: 26, start: 0.6 });
        tick(d, [80, 206], 12, { at: 0.9 });
        card(d, [240, 150], 100, 36, b('luck', 'भाग्य'), { size: 16, at: 0.8 });
        cross(d, [240, 206], 10, { at: 1.1 });
      },
      ['plan', 'luck', 'book'],
      {
        question: b('Which fish could not save herself?', 'कौन-सी मछली अपनी जान नहीं बचा सकी?'),
        options: [hi('यद्भविष्य'), hi('अनागतविधाता'), hi('प्रत्युत्पन्नमति')],
        answer: 0,
        why: b('She left it all to luck and was caught.', 'उसने सब भाग्य पर छोड़ा और पकड़ी गई।'),
      },
    ),
  ],
};

const panchatantra: Lesson = {
  id: 'c5-hindi-ch10-panchatantra',
  section: 'story',
  title: b('The पंचतंत्र', 'पंचतंत्र'),
  steps: [
    step(
      'old',
      b(`${AUTHOR} retold this story from the पंचतंत्र, made in India ${PANCHATANTRA.yearsAgo[0]} to ${PANCHATANTRA.yearsAgo[1]} years ago. Its author is thought to be ${PANCHATANTRA.author}.`, `${AUTHOR} ने यह कहानी पंचतंत्र से ली है। पंचतंत्र लगभग ${PANCHATANTRA.yearsAgo[0]}–${PANCHATANTRA.yearsAgo[1]} वर्ष पहले भारत में रचा गया। इसके लेखक आचार्य ${PANCHATANTRA.author} माने जाते हैं।`),
      d => {
        thing(d, 'book', { at: [160, 80], size: 40 });
        lab(d, [160, 30], hi('पंचतंत्र'), { size: 18, at: 0.2 });
        d.line([30, 170], [290, 170], { role: 'ink', stroke: 3, at: 0.5 });
        arrow(d, [30, 170], [290, 170], { role: 'ink', stroke: 3, at: 0.5 });
        d.circle([40, 170], 5, { role: 'accent', fill: 'accent', at: 0.7 });
        lab(d, [60, 204], b(`${PANCHATANTRA.yearsAgo[0]}–${PANCHATANTRA.yearsAgo[1]} years ago`, `${PANCHATANTRA.yearsAgo[0]}–${PANCHATANTRA.yearsAgo[1]} वर्ष पहले`), { size: 13, at: 0.8 });
        lab(d, [280, 204], b('today', 'आज'), { size: 13, at: 1 });
      },
      ['book', 'india'],
    ),
    step(
      'animals',
      b('Its stories teach how to live, through animals and birds. They travelled to Arab lands and Europe; Aesop’s Greek fables grew from them.', 'इसकी कहानियाँ पशु-पक्षियों के ज़रिए जीना सिखाती हैं। ये अरब देशों और यूरोप तक पहुँचीं; यूनान की ईसप-कथाएँ भी इन्हीं से जन्मीं।'),
      d => {
        thing(d, 'book', { at: [90, 120], size: 34 });
        other(d, [40, 60], 16, { at: 0.3 });
        glyph(d, fox, { at: [40, 196], size: 22, standing: true, start: 0.4 });
        animal(d, 'bird', { at: [140, 70], scale: 0.7, start: 0.5 });
        animal(d, 'elephant', { at: [140, 196], scale: 0.6, start: 0.6 });
        arrow(d, [150, 120], [210, 80], { role: 'accent', stroke: 2.5, at: 0.9 });
        arrow(d, [150, 130], [210, 170], { role: 'accent', stroke: 2.5, at: 1 });
        card(d, [258, 70], 90, 32, b('Arab lands', 'अरब देश'), { size: 13, at: 1.1 });
        card(d, [258, 180], 96, 32, b('Europe, Greece', 'यूरोप, यूनान'), { size: 13, at: 1.2 });
      },
      ['moral', 'europe', 'greece'],
      {
        question: b('Who is thought to have written the पंचतंत्र?', 'पंचतंत्र के लेखक कौन माने जाते हैं?'),
        options: [hi(PANCHATANTRA.author), hi(AUTHOR), b('Aesop', 'ईसप')],
        answer: 0,
        why: b(`${AUTHOR} only retold one of its stories.`, `${AUTHOR} ने तो इसकी एक कहानी दोबारा लिखी है।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The language work.

const families: Lesson = {
  id: 'c5-hindi-ch10-word-families',
  section: 'language',
  title: b('Word families', 'शब्दों के परिवार'),
  steps: [
    step(
      'names',
      b(`संज्ञा names a person, place or thing: ${WORD_KINDS.संज्ञा.slice(0, 3).join(', ')}. सर्वनाम stands in for a name: ${WORD_KINDS.सर्वनाम.slice(0, 3).join(', ')}.`, `संज्ञा किसी व्यक्ति, जगह या वस्तु का नाम है: ${WORD_KINDS.संज्ञा.slice(0, 3).join(', ')}। सर्वनाम नाम की जगह आता है: ${WORD_KINDS.सर्वनाम.slice(0, 3).join(', ')}।`),
      d => {
        card(d, [80, 36], 120, 36, hi('संज्ञा'), { size: 18, mark: true });
        WORD_KINDS.संज्ञा.slice(0, 4).forEach((w, i) => card(d, [80, 84 + i * 38], 110, 30, hi(w), { size: 15, at: 0.2 + i * 0.15 }));
        card(d, [240, 36], 120, 36, hi('सर्वनाम'), { size: 18, mark: true, at: 0.8 });
        WORD_KINDS.सर्वनाम.forEach((w, i) => card(d, [240, 84 + i * 38], 110, 30, hi(w), { size: 15, at: 1 + i * 0.15 }));
      },
      ['noun', 'pronoun'],
    ),
    step(
      'doing',
      b(`विशेषण tells more about a noun: ${WORD_KINDS.विशेषण.slice(0, 3).join(', ')}. क्रिया is an action: ${WORD_KINDS.क्रिया.slice(0, 3).join(', ')}.`, `विशेषण संज्ञा की विशेषता बताता है: ${WORD_KINDS.विशेषण.slice(0, 3).join(', ')}। क्रिया काम बताती है: ${WORD_KINDS.क्रिया.slice(0, 3).join(', ')}।`),
      d => {
        card(d, [80, 36], 120, 36, hi('विशेषण'), { size: 18, mark: true });
        WORD_KINDS.विशेषण.slice(0, 4).forEach((w, i) => card(d, [80, 84 + i * 38], 110, 30, hi(w), { size: 15, at: 0.2 + i * 0.15 }));
        card(d, [240, 36], 120, 36, hi('क्रिया'), { size: 18, mark: true, at: 0.8 });
        WORD_KINDS.क्रिया.slice(0, 4).forEach((w, i) => card(d, [240, 84 + i * 38], 110, 30, hi(w), { size: 15, at: 1 + i * 0.15 }));
      },
      ['adjective', 'verb'],
      {
        question: b('Which word is a क्रिया (an action)?', 'इनमें क्रिया कौन-सा शब्द है?'),
        options: [hi('सोचना'), hi('सुंदर'), hi('मछुआरा')],
        answer: 0,
        why: b('सोचना is something you do; सुंदर describes; मछुआरा names.', 'सोचना काम है; सुंदर विशेषण है; मछुआरा संज्ञा।'),
      },
    ),
  ],
};

const number: Lesson = {
  id: 'c5-hindi-ch10-one-many',
  section: 'language',
  title: b('One and many', 'एकवचन और बहुवचन'),
  steps: [
    step(
      'fish',
      b('एकवचन means one; बहुवचन means more than one. One मछली, many मछलियाँ.', 'एकवचन यानी एक; बहुवचन यानी एक से अधिक। एक मछली, कई मछलियाँ।'),
      d => {
        other(d, [70, 110], 30);
        lab(d, [70, 180], hi('मछली'), { size: 18, at: 0.3 });
        lab(d, [70, 40], hi('एकवचन'), { size: 16, at: 0.2 });
        [[210, 90], [270, 110], [230, 140]].forEach(([x, y], i) => other(d, [x ?? 0, y ?? 0], 22, { at: 0.6 + i * 0.15 }));
        lab(d, [240, 180], hi('मछलियाँ'), { size: 18, at: 1.1 });
        lab(d, [240, 40], hi('बहुवचन'), { size: 16, at: 0.6 });
      },
      ['fish', 'same', 'different'],
    ),
    step(
      'pairs',
      b(`More pairs: ${NUMBER_PAIRS.slice(1).map(([a, c]) => `${a}, ${c}`).join('; ')}.`, `और जोड़े: ${NUMBER_PAIRS.slice(1).map(([a, c]) => `${a}–${c}`).join(', ')}।`),
      d => {
        NUMBER_PAIRS.slice(1).forEach(([a, c], i) => {
          const y = 30 + i * 44;
          card(d, [90, y], 110, 32, hi(a), { size: 16, at: i * 0.3 });
          arrow(d, [148, y], [182, y], { role: 'accent', stroke: 2.5, at: i * 0.3 + 0.1 });
          card(d, [240, y], 110, 32, hi(c), { size: 16, mark: true, at: i * 0.3 + 0.2 });
        });
      },
      [],
      {
        question: b('What is the बहुवचन of आँख?', 'आँख का बहुवचन क्या है?'),
        options: [hi('आँखें'), hi('आँख'), hi('आँसू')],
        answer: 0,
        why: b('One आँख, two आँखें.', 'एक आँख, दो आँखें।'),
      },
    ),
  ],
};

const joining: Lesson = {
  id: 'c5-hindi-ch10-joining',
  section: 'language',
  title: b('Little joining words', 'जोड़ने वाले छोटे शब्द'),
  steps: [
    step(
      'marks',
      b(`Little words like ${JOINING.join(', ')} link the words of a sentence and show how they belong together.`, `${JOINING.join(', ')} जैसे छोटे शब्द वाक्य के शब्दों को आपस में जोड़ते हैं।`),
      d => {
        JOINING.forEach((w, i) => card(d, [34 + i * 42, 110], 36, 44, hi(w), { size: 20, mark: true, at: i * 0.2 }));
      },
      [],
    ),
    step(
      'use',
      b('मछुआरों ने जाल डाला (the men cast the net). मछलियाँ सरोवर में थीं (the fish were in the lake).', 'मछुआरों ने जाल डाला। मछलियाँ सरोवर में थीं।'),
      d => {
        card(d, [100, 40], 60, 34, hi('मछुआरों'), { size: 14 });
        card(d, [152, 40], 34, 34, hi('ने'), { size: 18, mark: true, at: 0.3 });
        card(d, [218, 40], 90, 34, hi('जाल डाला।'), { size: 14, at: 0.4 });
        glyph(d, net, { at: [160, 104], size: 24, start: 0.5 });
        card(d, [90, 160], 70, 34, hi('मछलियाँ'), { size: 14, at: 0.8 });
        card(d, [164, 160], 64, 34, hi('सरोवर'), { size: 14, at: 0.9 });
        card(d, [216, 160], 34, 34, hi('में'), { size: 18, mark: true, at: 1 });
        card(d, [262, 160], 50, 34, hi('थीं।'), { size: 14, at: 1.1 });
        lake(d, 60, 260, 186, { at: 1.2 });
      },
      [],
      {
        question: b('मछलियाँ सरोवर ___ रहती थीं। Which fits?', 'मछलियाँ सरोवर ___ रहती थीं। कौन-सा शब्द आएगा?'),
        options: [hi('में'), hi('पर'), hi('को')],
        answer: 0,
        why: b('The fish lived in the lake: में.', 'मछलियाँ सरोवर के अंदर रहती थीं: में।'),
      },
    ),
  ],
};

const punctuation: Lesson = {
  id: 'c5-hindi-ch10-punctuation',
  section: 'language',
  title: b('Punctuation marks', 'विराम चिह्न'),
  steps: [
    step(
      'end',
      b('Three marks end a sentence: । (पूर्ण विराम) ends a statement, ? asks a question, ! shows surprise.', 'वाक्य के अंत में तीन चिह्न: पूर्ण विराम (।) सामान्य वाक्य के बाद, प्रश्नवाचक (?) सवाल के बाद, विस्मयादिबोधक (!) अचरज के बाद।'),
      d => {
        PUNCTUATION.slice(0, 3).forEach((p, i) => {
          const x = xs(3, 100)[i] ?? 0;
          card(d, [x, 80], 70, 70, p.mark, { size: 40, mark: true, at: i * 0.4 });
          lab(d, [x, 150], b(p.en, p.name), { size: 12, at: i * 0.4 + 0.2 });
        });
      },
      ['punctuation', 'question mark'],
    ),
    step(
      'inside',
      b('Inside a sentence: , gives a short pause, “ ” hold someone’s exact words, and - joins two words, as in बड़ी-बड़ी.', 'वाक्य के बीच में: अल्पविराम (,) थोड़ा रुकने को, उद्धरण चिह्न (“ ”) किसी के कहे शब्दों के लिए, योजक (-) दो शब्द जोड़ने को, जैसे बड़ी-बड़ी।'),
      d => {
        PUNCTUATION.slice(3).forEach((p, i) => {
          const x = xs(3, 100)[i] ?? 0;
          card(d, [x, 80], 70, 70, p.mark, { size: 36, mark: true, at: i * 0.4 });
          lab(d, [x, i % 2 ? 168 : 146], b(p.en, p.name), { size: 12, at: i * 0.4 + 0.2 });
        });
        lab(d, [160, 200], hi('बड़ी-बड़ी मछलियाँ'), { size: 16, at: 1.4 });
      },
      ['punctuation'],
      {
        question: b('Which mark ends a question?', 'प्रश्न के अंत में कौन-सा चिह्न लगता है?'),
        options: [hi('?'), hi('।'), hi(',')],
        answer: 0,
        why: b('A question ends with the question mark.', 'प्रश्न के अंत में प्रश्नवाचक चिह्न लगता है।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c5-hindi-ch10-meanings',
  section: 'language',
  title: b('Word meanings', 'शब्दों के अर्थ'),
  steps: [
    step(
      'first',
      b(`Words from the story: ${MEANINGS.slice(0, 3).map(m => `${m.word} (${m.en})`).join(', ')}.`, `कहानी के शब्द: ${MEANINGS.slice(0, 3).map(m => `${m.word} = ${m.meaning}`).join('; ')}।`),
      d => {
        MEANINGS.slice(0, 3).forEach((m, i) => {
          const y = 50 + i * 64;
          card(d, [80, y], 110, 40, hi(m.word), { size: 18, at: i * 0.4 });
          arrow(d, [140, y], [176, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.1 });
          card(d, [240, y], 120, 40, hi(m.meaning), { size: 16, mark: true, at: i * 0.4 + 0.2 });
        });
      },
      ['dictionary'],
    ),
    step(
      'more',
      b(`And: ${MEANINGS.slice(3).map(m => `${m.word} (${m.en})`).join(', ')}. A dictionary (शब्दकोश) gives meanings.`, `और: ${MEANINGS.slice(3).map(m => `${m.word} = ${m.meaning}`).join('; ')}। अर्थ शब्दकोश में मिलते हैं।`),
      d => {
        MEANINGS.slice(3).forEach((m, i) => {
          const y = 50 + i * 64;
          card(d, [80, y], 110, 40, hi(m.word), { size: 18, at: i * 0.4 });
          arrow(d, [140, y], [176, y], { role: 'accent', stroke: 2.5, at: i * 0.4 + 0.1 });
          card(d, [240, y], 120, 40, hi(m.meaning), { size: 16, mark: true, at: i * 0.4 + 0.2 });
        });
      },
      ['dictionary', 'rest'],
      {
        question: b('What does विश्राम mean?', 'विश्राम का अर्थ क्या है?'),
        options: [hi('आराम'), hi('मेहनत'), hi('सोच-विचार')],
        answer: 0,
        why: b('The fishermen sat down for विश्राम: to rest.', 'मछुआरे विश्राम करने, यानी आराम करने बैठे थे।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Puzzle and the fox.

const pair: Lesson = {
  id: 'c5-hindi-ch10-spot-pair',
  section: 'more',
  title: b('Find the two that match', 'एक जैसी दो मछलियाँ'),
  steps: [
    step(
      'look',
      b('Look closely at these five fish. Only two of them are exactly alike. Which two?', 'इन पाँच मछलियों को ध्यान से देखो। केवल दो बिलकुल एक जैसी हैं। कौन-सी?'),
      d => {
        puzzleRow(d);
      },
      ['fish', 'same', 'different'],
    ),
    step(
      'answer',
      b(`Fish ${SAME_PAIR[0]} and ${SAME_PAIR[1]}: both have spots, a fin on the back and a forked tail. Every other fish lacks one of these.`, `मछली ${SAME_PAIR[0]} और ${SAME_PAIR[1]}: दोनों पर धब्बे, पीठ पर पंख और दो-फाँक पूँछ है। बाकी हर मछली में इनमें से कुछ कम है।`),
      d => {
        puzzleRow(d, { ring: true });
      },
      ['same'],
      {
        question: b('Which two fish are exactly alike?', 'कौन-सी दो मछलियाँ बिलकुल एक जैसी हैं?'),
        options: [b(`${SAME_PAIR[0]} and ${SAME_PAIR[1]}`, `${SAME_PAIR[0]} और ${SAME_PAIR[1]}`), b('1 and 3', '1 और 3'), b('3 and 5', '3 और 5')],
        answer: 0,
        why: b('Spots, back fin and forked tail: only those two have all three.', 'धब्बे, पीठ का पंख और दो-फाँक पूँछ: तीनों केवल उन्हीं दो में हैं।'),
      },
    ),
  ],
};

const grapesStory: Lesson = {
  id: 'c5-hindi-ch10-sour-grapes',
  section: 'more',
  title: b('The grapes are sour', 'खट्टे हैं अंगूर'),
  steps: [
    step(
      'see',
      b('One of Aesop’s fables: a hungry fox (लोमड़ी) sees bunches of ripe grapes (अंगूर) hanging high on a vine.', 'ईसप की एक कहानी: एक भूखी लोमड़ी को बेल पर ऊँचे लटके पके अंगूरों के गुच्छे दिखते हैं।'),
      d => {
        ground(d);
        d.path([[170, 20], [210, 34], [250, 24], [300, 36]], { role: 'primary', stroke: 3 });
        glyph(d, grapes, { at: [230, 62], size: 22, start: 0.3 });
        glyph(d, grapes, { at: [280, 66], size: 20, start: 0.4 });
        glyph(d, fox, { at: [110, G], size: 40, standing: true, start: 0.6 });
        lab(d, [110, 130], hi('लोमड़ी'), { size: 16, at: 0.8 });
        lab(d, [250, 110], hi('अंगूर'), { size: 16, at: 0.5 });
      },
      ['fox', 'grapes', 'hungry'],
    ),
    step(
      'jump',
      b('She jumps and jumps, but the grapes are too high. She cannot reach them.', 'वह बार-बार उछलती है, पर अंगूर बहुत ऊँचे हैं। वह उन तक नहीं पहुँच पाती।'),
      d => {
        ground(d);
        d.path([[170, 20], [210, 34], [250, 24], [300, 36]], { role: 'primary', stroke: 3 });
        glyph(d, grapes, { at: [230, 62], size: 22 });
        glyph(d, fox, { at: [200, G], size: 36, standing: true, start: 0.2, move: { at: 0.4, dur: 0.6, translate: [0, -32] } });
        d.line([230, 92], [230, 106], { role: 'grid', stroke: 2, dash: true, at: 1 });
        cross(d, [270, 110], 9, { at: 1.1 });
      },
      ['jump', 'fox'],
    ),
    step(
      'sour',
      b('At last she walks away, saying: those grapes are sour anyway! We say this when someone runs down what they cannot get.', 'आखिर वह यह कहती हुई चल देती है: अंगूर तो खट्टे हैं! जो चीज़ न मिले, उसे बुरा बताने पर यही कहावत कही जाती है।'),
      d => {
        ground(d);
        d.path([[170, 20], [210, 34], [250, 24], [300, 36]], { role: 'primary', stroke: 3 });
        glyph(d, grapes, { at: [230, 62], size: 22 });
        glyph(d, fox, { at: [180, G], size: 36, standing: true, facing: 'left', move: { at: 0.2, dur: 1.4, translate: [-100, 0] } });
        bubble(d, [110, 90], 130, 36, b('they’re sour!', 'खट्टे हैं!'), [86, 140], { size: 16, at: 1.4 });
      },
      ['fox', 'grapes'],
      {
        question: b('Why did the fox call the grapes sour?', 'लोमड़ी ने अंगूरों को खट्टा क्यों कहा?'),
        options: [b('she could not reach them', 'वह उन तक पहुँच न सकी'), b('she tasted them', 'उसने चखकर देखा'), b('a bird told her', 'चिड़िया ने बताया')],
        answer: 0,
        why: b('She never tasted them; she just could not get them.', 'उसने चखे ही नहीं; बस पा न सकी।'),
      },
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 10,
  topicId: 'class5.hindi.10',
  title: chapterTitle(5, 'hindi', 10),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '10' },
    { id: 'language', title: b('Language', 'भाषा की बात'), ref: '10' },
    { id: 'more', title: b('Puzzle and a fable', 'पहेली और कथा'), ref: '10' },
  ],
  lessons: [friends, names, fishermen, meeting, choices, caught, escape, ways, panchatantra, families, number, joining, punctuation, meanings, pair, grapesStory],
};
