/**
 * Picture lessons for Class 5 Hindi, chapter 3: The Moon’s Kurta (चाँद का कुरता). Book: Veena, ehve103.pdf.
 * The poem by रामधारी सिंह ‘दिनकर’ retold in our own words (the shivering moon wants a thick woollen kurta, and his
 * mother cannot measure a child who is thin one day, round the next and gone on another), then why the moon seems
 * to change, words for the cold, clothes for each season, the word भर, words said twice, the four kinds of words,
 * the moon at the shop and the tailor’s, an advertisement, telling without speaking, two riddles, and the morning
 * poem जागो प्यारे.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch3-`. Test: __tests__/lineart/class5/hindi/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  gloves,
  hand,
  kurta,
  lotus,
  melonSlice,
  moonPhase,
  scarf,
  socks,
  sweater,
  tape,
  umbrella,
  wind,
  woolCap,
} from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { arrow, b, bubble, card, face, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** The moon’s phases night by night, as fractions of the month: 0 is अमावस्या (no moon), 0.5 पूर्णिमा (full moon). */
export const PHASES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875] as const;
/** How much of the moon’s face is lit at phase `f` (0 to 1). */
export const litPart = (f: number): number => (1 - Math.cos(2 * Math.PI * f)) / 2;
export const NEW_MOON = 'अमावस्या';
export const FULL_MOON = 'पूर्णिमा';

/** Words the poem uses for the moon’s changing size (page 24). */
export const SIZE_WORDS = ['एक अंगुल-भर चौड़ा', 'एक फुट मोटा', 'किसी दिन बड़ा', 'किसी दिन छोटा'] as const;
/** Words the poem uses for the cold (page 25 Q3 offers four; three are about the cold). */
export const COLD_WORDS = ['ऊन का मोटा झिंगोला', 'सन-सन चलती हवा', 'ठिठुर-ठिठुरकर यात्रा'] as const;
export const NOT_COLD = 'भाड़े का कुरता';

/** Clothes for each season (our own lists, for page 25 Q2 and page 26 Q2). */
export const CLOTHES = {
  winter: ['स्वेटर', 'टोपी', 'मफ़लर', 'दस्ताने', 'मोज़े'],
  rain: ['छाता', 'बरसाती'],
  summer: ['सूती कपड़े', 'धूप का चश्मा'],
} as const;

/** Uses of भर (page 26): the phrase and what it means. */
export const BHAR = [
  { phrase: 'रात भर', en: 'all night long', hi: 'पूरी रात' },
  { phrase: 'गिलास भर पानी', en: 'a glass full of water', hi: 'पूरा गिलास पानी' },
  { phrase: 'दिन भर', en: 'the whole day', hi: 'पूरा दिन' },
] as const;

/** Words said twice to make them stronger (page 26). */
export const TWICE = [
  { once: 'ठिठुरकर', twice: 'ठिठुर-ठिठुरकर' },
  { once: 'जल्दी', twice: 'जल्दी-जल्दी' },
  { once: 'धीरे', twice: 'धीरे-धीरे' },
] as const;
export const doubled = (w: string): string => `${w}-${w}`;

/** The four kinds of words (page 26), with our own sentence split word by word. */
export const KINDS = ['संज्ञा', 'सर्वनाम', 'विशेषण', 'क्रिया'] as const;
export type Kind = (typeof KINDS)[number];
export const SENTENCE: Array<{ word: string; kind: Kind }> = [
  { word: 'मुझे', kind: 'सर्वनाम' },
  { word: 'मोटा', kind: 'विशेषण' },
  { word: 'झिंगोला', kind: 'संज्ञा' },
  { word: 'दो', kind: 'क्रिया' },
];
export const kindOf = (word: string): Kind => {
  const w = SENTENCE.find(s => s.word === word);
  if (!w) {
    throw new Error(`${word} is not in the sentence`);
  }
  return w.kind;
};

/** The second riddle: two friends with five helpers each (हाथ का पंजा). */
export const HANDS = 2;
export const FINGERS_EACH = 5;
export const FINGERS = HANDS * FINGERS_EACH;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** The moon as a child: a round, softly lit face. */
function moonKid(d: Draw, at: Pt, r: number, mood: -1 | 0 | 1 = 1, start = d.t): void {
  d.circle(at, r, { role: 'accent', fill: 'glow', fillOpacity: 0.35, stroke: 3, at: start });
  face(d, at, r * 0.8, mood, { at: start, role: 'ink', stroke: 2.5 });
}

/** Short zig-zag shiver marks on both sides of `at`. */
function shiver(d: Draw, at: Pt, w: number, start = d.t): void {
  [-1, 1].forEach(side =>
    [0, 1].forEach(k =>
      d.path(
        Array.from({ length: 5 }, (_, i) => [at[0] + side * (w + k * 9) + (i % 2 ? 3 : -3), at[1] - 14 + i * 7] as Pt),
        { role: 'grid', stroke: 2, at: start + k * 0.1 },
      ),
    ),
  );
}

/** A dark night sky over the whole picture with a few stars. */
function night(d: Draw): void {
  d.rect([30, 24], [290, 194], { role: 'grid', fill: 'ink', fillOpacity: 0.1, stroke: 1.5 });
  ([[60, 50], [270, 60], [240, 160], [80, 160]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 6, start: 0.1 * i }));
}

/** A thin slice shaped like a crescent, lit on the right: outer half-circle, inner edge an ellipse of x radius r*k. */
function crescent(d: Draw, at: Pt, r: number, k: number, o: { at?: number } = {}): void {
  const n = 12;
  const limb = Array.from({ length: n + 1 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    return [at[0] + r * Math.cos(a), at[1] + r * Math.sin(a)] as Pt;
  });
  const edge = Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI / 2 - (i * Math.PI) / n;
    return [at[0] + r * k * Math.cos(a), at[1] + r * Math.sin(a)] as Pt;
  });
  d.poly([...limb, ...edge], { role: 'accent', fill: 'tint', stroke: 3, ...o });
}

/** A row of the moon’s phases centred on y, `r` each. Returns the x of each. */
function phaseRow(d: Draw, y: number, r: number, gap: number, start = 0, every = 0.25): number[] {
  const x = xs(PHASES.length, gap);
  PHASES.forEach((f, i) => moonPhase(d, [nth(x, i), y], r, f, { at: start + i * every }));
  return x;
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const wish: Lesson = {
  id: 'c5-hindi-ch3-wish',
  section: 'poem',
  title: b('The moon wants a kurta', 'चाँद की ज़िद'),
  steps: [
    step(
      'ask',
      b('One day the moon would not give up. He asked his mother to get him a thick woollen झिंगोला (a loose kurta).', 'एक दिन चाँद ज़िद पर अड़ गया। उसने माँ से कहा: मेरे लिए ऊन का एक मोटा झिंगोला सिलवा दो।'),
      d => {
        moonKid(d, [80, 110], 40, 0);
        glyph(d, kurta, { at: [230, 120], size: 50, start: 0.6 });
        arrow(d, [128, 110], [172, 110], { role: 'accent', stroke: 3, at: 0.4 });
        lab(d, [230, 196], hi('झिंगोला'), { size: 18, at: 0.9 });
      },
      ['moon', 'mother', 'kurta', 'wool'],
    ),
    step(
      'cold',
      b('A strong wind blows all night. Shaking with cold, the moon still goes on with his trip across the sky.', 'रात भर तेज़ हवा चलती है। ठंड से काँपते-काँपते चाँद आसमान में अपनी यात्रा पूरी करता है।'),
      d => {
        night(d);
        d.path(Array.from({ length: 13 }, (_, i) => [160 + 110 * Math.cos(Math.PI + (i * Math.PI) / 12), 180 - 120 * Math.sin((i * Math.PI) / 12)] as Pt), { role: 'grid', stroke: 1.5, dash: true });
        moonKid(d, [160, 80], 28, -1, 0.3);
        shiver(d, [160, 80], 36, 0.6);
        glyph(d, wind, { at: [70, 110], size: 26, start: 0.8 });
      },
      ['cold', 'wind', 'night', 'sky'],
    ),
    step(
      'hire',
      b('He says: if a new one cannot be made, then bring a kurta on hire (भाड़े का), just for now.', 'वह कहता है: नया न बन सके तो कोई भाड़े का कुरता ही ले आओ।'),
      d => {
        moonKid(d, [80, 100], 34, 0);
        bubble(d, [214, 60], 150, 38, hi('भाड़े का कुरता?'), [118, 86], { at: 0.4, size: 16 });
        glyph(d, kurta, { at: [214, 150], size: 34, start: 0.8 });
      },
      ['kurta'],
      {
        question: b('What did the moon ask his mother for?', 'चाँद ने माँ से क्या माँगा?'),
        options: [b('a thick woollen झिंगोला', 'ऊन का मोटा झिंगोला'), b('a pair of shoes', 'जूतों की जोड़ी'), b('a big umbrella', 'बड़ा छाता')],
        answer: 0,
        why: b('He felt cold, so he wanted warm woollen clothes.', 'उसे ठंड लगती थी, इसलिए उसे ऊन का गरम कपड़ा चाहिए था।'),
      },
    ),
  ],
};

const mother: Lesson = {
  id: 'c5-hindi-ch3-mother',
  section: 'poem',
  title: b('Mother is worried', 'माँ की चिंता'),
  steps: [
    step(
      'bless',
      b('His mother says: my dear one, God keep you safe. Yes, it really is cold.', 'माँ कहती है: मेरे प्यारे, भगवान तेरा भला करें। ठंड की बात तो सही है।'),
      d => {
        ground(d);
        person(d, { at: [210, G], pose: 'say', look: 'woman', height: 120, facing: 'left' });
        moonKid(d, [80, 90], 30, 0, 0.4);
        lab(d, [210, 40], hi('माँ'), { size: 18, at: 0.6 });
      },
      ['mother', 'cold'],
    ),
    step(
      'worry',
      b('But she is afraid of one thing: she never sees him in the same size twice.', 'पर माँ को एक डर है: वह उसे कभी एक ही नाप में नहीं देखती।'),
      d => {
        ground(d);
        person(d, { at: [250, G], pose: 'stand', look: 'woman', height: 110, facing: 'left' });
        moonPhase(d, [60, 90], 22, 0.12, { at: 0.3 });
        moonPhase(d, [120, 90], 22, 0.25, { at: 0.6 });
        moonPhase(d, [180, 90], 22, 0.5, { at: 0.9 });
        lab(d, [120, 140], hi('नाप?'), { size: 20, at: 1.2 });
      },
      ['mother', 'measure'],
      {
        question: b('Why is the mother worried?', 'माँ को किस बात की चिंता है?'),
        options: [b('his size keeps changing', 'उसका आकार बदलता रहता है'), b('he has many kurtas', 'उसके पास बहुत कुरते हैं'), b('he loses his clothes', 'वह कपड़े खो देता है')],
        answer: 0,
        why: b('A kurta made for one size will not fit him the next day.', 'एक नाप का कुरता अगले दिन उसे नहीं आएगा।'),
      },
    ),
  ],
};

const size: Lesson = {
  id: 'c5-hindi-ch3-size',
  section: 'poem',
  title: b('Thin one day, round the next', 'कभी पतला, कभी मोटा'),
  steps: [
    step(
      'thin-fat',
      b('Some days he is as thin as a finger (अंगुल). Some days he is a whole foot wide.', 'किसी दिन वह एक अंगुल जितना पतला होता है। किसी दिन पूरा एक फुट मोटा।'),
      d => {
        moonPhase(d, [90, 100], 46, 0.06);
        moonPhase(d, [230, 100], 46, 0.5, { at: 0.6 });
        lab(d, [90, 178], hi('अंगुल-भर'), { size: 18, at: 0.3 });
        lab(d, [230, 178], hi('एक फुट'), { size: 18, at: 0.9 });
      },
      ['moon', 'full moon'],
    ),
    step(
      'grow',
      b('Night after night he grows, then shrinks again. Look at the row.', 'हर रात वह बढ़ता है, फिर घटता है। पंक्ति देखो।'),
      d => {
        night(d);
        phaseRow(d, 110, 13, 33, 0.3);
        arrow(d, [60, 150], [260, 150], { role: 'accent', stroke: 2.5, at: 2.5 });
      },
      ['moon', 'night'],
    ),
    step(
      'gone',
      b('And on one night nobody can see him at all!', 'और किसी रात तो वह किसी को दिखाई ही नहीं देता!'),
      d => {
        night(d);
        moonPhase(d, [160, 100], 40, 0);
        lab(d, [160, 172], hi('?'), { size: 30, at: 0.6 });
      },
      ['new moon', 'night'],
      {
        question: b('Which poem words tell us about his size?', 'कविता के कौन-से शब्द उसके आकार के बारे में हैं?'),
        options: [hi('अंगुल-भर चौड़ा'), hi('सन-सन चलती हवा'), hi('भाड़े का कुरता')],
        answer: 0,
        why: b('अंगुल-भर चौड़ा means only a finger wide.', 'अंगुल-भर चौड़ा यानी सिर्फ़ एक अंगुल जितना।'),
      },
    ),
  ],
};

const measure: Lesson = {
  id: 'c5-hindi-ch3-measure',
  section: 'poem',
  title: b('On which day to measure?', 'नाप किस दिन लें?'),
  steps: [
    step(
      'which-day',
      b('So the mother asks him: you tell me, on which day should we take your measurements?', 'माँ पूछती है: तू ही बता, तेरा नाप किस दिन लिया जाए?'),
      d => {
        glyph(d, tape, { at: [160, 70], size: 50 });
        [0.1, 0.3, 0.5].forEach((f, i) => moonPhase(d, [nth(xs(3, 90), i), 160], 24, f, { at: 0.4 + i * 0.3 }));
      },
      ['measure', 'tailor'],
    ),
    step(
      'fit',
      b('How can one kurta fit his body every single day?', 'ऐसा झिंगोला कैसे सिले जो हर रोज़ उसके बदन पर ठीक आए?'),
      d => {
        glyph(d, kurta, { at: [160, 110], size: 60 });
        moonPhase(d, [60, 110], 18, 0.08, { at: 0.5 });
        moonPhase(d, [262, 110], 30, 0.5, { at: 0.8 });
        lab(d, [160, 196], hi('हर रोज़?'), { size: 18, at: 1.1 });
      },
      ['kurta', 'measure'],
      {
        question: b('Why can’t the mother get the kurta made?', 'माँ कुरता क्यों नहीं सिलवा पाती?'),
        options: [b('his shape changes every day', 'उसका आकार रोज़ बदलता है'), b('she has no cloth', 'उसके पास कपड़ा नहीं है'), b('the tailor is away', 'दर्ज़ी बाहर गया है')],
        answer: 0,
        why: b('No single size would fit him on every day.', 'कोई एक नाप उसे हर दिन ठीक नहीं आएगा।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The moon in the sky.

const phases: Lesson = {
  id: 'c5-hindi-ch3-phases',
  section: 'sky',
  title: b('Why the moon seems to change', 'चाँद बदलता क्यों दिखता है'),
  steps: [
    step(
      'lit',
      b('The moon does not really change. The sun always lights half of it. Each night we see a different amount of that lit half.', 'चाँद सच में नहीं बदलता। सूरज उसका आधा भाग हमेशा रोशन करता है। हर रात हमें उस भाग का अलग हिस्सा दिखता है।'),
      d => {
        thing(d, 'sun', { at: [56, 110], size: 30 });
        d.circle([220, 110], 50, { stroke: 3, at: 0.3 });
        d.poly(Array.from({ length: 17 }, (_, i) => [220 + 50 * Math.cos(Math.PI / 2 + (i * Math.PI) / 16), 110 + 50 * Math.sin(Math.PI / 2 + (i * Math.PI) / 16)] as Pt), { role: 'accent', fill: 'glow', fillOpacity: 0.45, stroke: 2.5, at: 0.6 });
        [80, 110, 140].forEach((y, i) => arrow(d, [96, y], [160, y], { role: 'accent', stroke: 2, dash: true, at: 0.8 + i * 0.1 }));
      },
      ['moon', 'sun', 'light', 'half'],
    ),
    step(
      'row',
      b(`From ${NEW_MOON} (no moon) the moon grows to ${FULL_MOON} (full moon), then shrinks back again.`, `${NEW_MOON} (जब चाँद नहीं दिखता) से चाँद बढ़कर ${FULL_MOON} (पूरा चाँद) तक पहुँचता है, फिर घटने लगता है।`),
      d => {
        const x = phaseRow(d, 100, 13, 34, 0);
        lab(d, [nth(x, 0), 150], hi(NEW_MOON), { size: 14, at: 0.2 });
        lab(d, [nth(x, PHASES.indexOf(0.5)), 150], hi(FULL_MOON), { size: 14, at: 1.2 });
      },
      ['new moon', 'full moon'],
    ),
    step(
      'eclipse',
      b('When the earth’s shadow falls on the moon, it is a चंद्रग्रहण. When the moon hides the sun, it is a सूर्यग्रहण.', 'जब धरती की छाया चाँद पर पड़ती है, तो चंद्रग्रहण होता है। जब चाँद सूरज को ढक लेता है, तो सूर्यग्रहण होता है।'),
      d => {
        thing(d, 'sun', { at: [50, 110], size: 26 });
        thing(d, 'globe', { at: [170, 110], size: 28, start: 0.3 });
        d.poly([[170, 82], [290, 98], [290, 122], [170, 138]], { role: 'grid', fill: 'ink', fillOpacity: 0.18, stroke: 1, at: 0.6 });
        moonPhase(d, [262, 110], 12, 0, { at: 0.9 });
        lab(d, [170, 166], hi('धरती'), { size: 14, at: 0.4 });
        lab(d, [262, 166], hi('चाँद'), { size: 14, at: 1 });
        lab(d, [160, 210], hi('चंद्रग्रहण'), { size: 18, at: 1.2 });
      },
      ['eclipse', 'earth', 'moon'],
      {
        question: b('What is the night of the full moon called?', 'पूरे चाँद वाली रात को क्या कहते हैं?'),
        options: [hi(FULL_MOON), hi(NEW_MOON), hi('ग्रहण')],
        answer: 0,
        why: b(`On ${FULL_MOON} we see the whole lit face of the moon.`, `${FULL_MOON} पर हमें चाँद का पूरा रोशन भाग दिखता है।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The cold and clothes.

const coldWords: Lesson = {
  id: 'c5-hindi-ch3-cold-words',
  section: 'think',
  title: b('Words for the cold', 'ठंड के शब्द'),
  steps: [
    step(
      'words',
      b('The poem shows the cold with three phrases. सन-सन चलती हवा means a strong, cold wind.', 'कविता तीन बातों से ठंड दिखाती है। सन-सन चलती हवा यानी तेज़, ठंडी हवा।'),
      d => {
        COLD_WORDS.forEach((w, i) => card(d, [160, 60 + i * 56], 220, 40, hi(w), { size: 18, at: i * 0.6 }));
      },
      ['cold', 'wind', 'wool'],
      {
        question: b('Which phrase does NOT tell us about the cold?', 'कौन-सी बात ठंड के बारे में नहीं है?'),
        options: [hi(NOT_COLD), hi('ठिठुर-ठिठुरकर यात्रा'), hi('सन-सन चलती हवा')],
        answer: 0,
        why: b('A kurta on hire is about getting clothes, not about the cold.', 'भाड़े का कुरता कपड़े लाने की बात है, ठंड की नहीं।'),
      },
    ),
    step(
      'winter',
      b('The moon could also ask for a sweater, a woollen cap, a muffler, gloves and socks.', 'चाँद स्वेटर, ऊनी टोपी, मफ़लर, दस्ताने और मोज़े भी माँग सकता है।'),
      d => {
        const x = xs(5, 56);
        [sweater, woolCap, scarf, gloves, socks].forEach((g, i) => glyph(d, g, { at: [nth(x, i), 100], size: 22, start: i * 0.3 }));
        CLOTHES.winter.forEach((w, i) => lab(d, [nth(x, i), 150], hi(w), { size: 14, at: i * 0.3 + 0.1 }));
      },
      ['sweater', 'cap', 'muffler', 'gloves'],
    ),
  ],
};

const seasons: Lesson = {
  id: 'c5-hindi-ch3-seasons',
  section: 'think',
  title: b('Clothes for every season', 'हर मौसम के कपड़े'),
  steps: [
    step(
      'rain',
      b('In the rain the moon would want a छाता (umbrella) and a बरसाती (raincoat).', 'बारिश में चाँद छाता और बरसाती माँगेगा।'),
      d => {
        thing(d, 'rain', { at: [100, 70], size: 40 });
        glyph(d, umbrella, { at: [210, 120], size: 50, start: 0.5 });
        lab(d, [210, 196], hi('छाता'), { size: 18, at: 0.8 });
      },
      ['rain', 'umbrella'],
    ),
    step(
      'summer',
      b('In the summer heat he would want light cotton clothes (सूती कपड़े), not wool.', 'गरमी में वह ऊन नहीं, हल्के सूती कपड़े माँगेगा।'),
      d => {
        thing(d, 'sun', { at: [80, 70], size: 30 });
        glyph(d, kurta, { at: [210, 120], size: 46, start: 0.5 });
        lab(d, [210, 196], hi('सूती कुरता'), { size: 18, at: 0.8 });
      },
      ['summer', 'cloth'],
      {
        question: b('What would the moon ask for in the rain?', 'बारिश में चाँद क्या माँगेगा?'),
        options: [hi('छाता'), hi('स्वेटर'), hi('दस्ताने')],
        answer: 0,
        why: b('An umbrella keeps the rain off.', 'छाता बारिश से बचाता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work.

const bhar: Lesson = {
  id: 'c5-hindi-ch3-bhar',
  section: 'words',
  title: b('The word भर', '‘भर’ शब्द'),
  steps: [
    step(
      'night',
      b('रात भर means all night long. The cold wind blew रात भर.', 'रात भर यानी पूरी रात। ठंडी हवा रात भर चली।'),
      d => {
        night(d);
        thing(d, 'moon', { at: [160, 90], size: 30 });
        lab(d, [160, 160], hi(nth(BHAR, 0).phrase), { size: 22, at: 0.5 });
      },
      ['night', 'full'],
    ),
    step(
      'glass',
      b('गिलास भर पानी means a glass full of water.', 'गिलास भर पानी यानी पूरा भरा गिलास पानी।'),
      d => {
        thing(d, 'glass', { at: [160, 100], size: 36 });
        d.poly([[134, 70], [186, 70], [180, 133], [140, 133]], { role: 'primary', fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 0.5 });
        lab(d, [160, 180], hi(nth(BHAR, 1).phrase), { size: 20, at: 0.8 });
      },
      ['glass', 'water', 'full'],
    ),
    step(
      'day',
      b('दिन भर means the whole day, from morning to evening.', 'दिन भर यानी सुबह से शाम तक, पूरा दिन।'),
      d => {
        ground(d, 150);
        [40, 160, 280].forEach((x, i) => thing(d, 'sun', { at: [x, i === 1 ? 50 : 120], size: 16, start: i * 0.4 }));
        lab(d, [40, 92], hi('सुबह'), { size: 14, at: 0.2 });
        lab(d, [280, 92], hi('शाम'), { size: 14, at: 1 });
        lab(d, [160, 190], hi(nth(BHAR, 2).phrase), { size: 22, at: 1.2 });
      },
      ['day', 'morning'],
      {
        question: b('What does “गिलास भर पानी” mean?', '“गिलास भर पानी” का अर्थ क्या है?'),
        options: [b('a glass full of water', 'पूरा भरा गिलास पानी'), b('half a glass of water', 'आधा गिलास पानी'), b('an empty glass', 'खाली गिलास')],
        answer: 0,
        why: b('भर here means full.', 'यहाँ भर का अर्थ है पूरा।'),
      },
    ),
  ],
};

const twice: Lesson = {
  id: 'c5-hindi-ch3-twice',
  section: 'words',
  title: b('Saying a word twice', 'एक शब्द दो बार'),
  steps: [
    step(
      'stress',
      b('ठिठुरकर means shivering. ठिठुर-ठिठुरकर means shivering again and again. Saying it twice makes it stronger.', 'ठिठुरकर यानी काँपकर। ठिठुर-ठिठुरकर यानी बार-बार काँपकर। शब्द दो बार कहने से बात पर ज़ोर आता है।'),
      d => {
        card(d, [160, 70], 150, 40, hi(nth(TWICE, 0).once), { size: 18 });
        card(d, [160, 150], 200, 44, hi(nth(TWICE, 0).twice), { size: 20, mark: true, at: 0.8 });
        arrow(d, [160, 92], [160, 126], { role: 'accent', stroke: 3, at: 0.5 });
      },
      ['cold'],
    ),
    step(
      'hurry',
      b('जल्दी चलो means walk fast. जल्दी-जल्दी चलो means hurry, hurry!', 'जल्दी चलो यानी तेज़ चलो। जल्दी-जल्दी चलो यानी और भी जल्दी करो!'),
      d => {
        ground(d);
        person(d, { at: [80, G], pose: 'walk', look: 'boy', height: 90 });
        person(d, { at: [230, G], pose: 'run', look: 'girl', height: 90, start: 0.6 });
        lab(d, [80, 54], hi('जल्दी'), { size: 16, at: 0.3 });
        lab(d, [230, 54], hi(doubled('जल्दी')), { size: 16, at: 0.9 });
      },
      ['quickly', 'walk', 'run'],
      {
        question: b('Which one asks for more hurry?', 'किसमें ज़्यादा जल्दी करने को कहा गया है?'),
        options: [hi('जल्दी-जल्दी चलो'), hi('जल्दी चलो')],
        answer: 0,
        why: b('The word said twice makes it stronger.', 'शब्द दो बार कहने से ज़ोर बढ़ जाता है।'),
      },
    ),
  ],
};

const wordKinds: Lesson = {
  id: 'c5-hindi-ch3-word-kinds',
  section: 'words',
  title: b('Four kinds of words', 'संज्ञा, सर्वनाम, विशेषण, क्रिया'),
  steps: [
    step(
      'four',
      b('संज्ञा names (चाँद, माँ). सर्वनाम stands in for a name (यह, मुझे). विशेषण describes (मोटा). क्रिया is an action (बोला).', 'संज्ञा नाम बताती है (चाँद, माँ)। सर्वनाम नाम की जगह आता है (यह, मुझे)। विशेषण विशेषता बताता है (मोटा)। क्रिया काम बताती है (बोला)।'),
      d => {
        const ex = ['चाँद', 'यह', 'मोटा', 'बोला'];
        xs(4, 72).forEach((x, i) => {
          card(d, [x, 80], 66, 40, hi(nth(KINDS, i)), { size: 15, mark: true, at: i * 0.5 });
          card(d, [x, 150], 66, 40, hi(nth(ex, i)), { size: 17, at: i * 0.5 + 0.3 });
        });
      },
      ['noun', 'pronoun', 'adjective', 'verb'],
    ),
    step(
      'sentence',
      b('Look at “मुझे मोटा झिंगोला दो”: मुझे is a सर्वनाम, मोटा a विशेषण, झिंगोला a संज्ञा and दो a क्रिया.', '“मुझे मोटा झिंगोला दो” में मुझे सर्वनाम, मोटा विशेषण, झिंगोला संज्ञा और दो क्रिया है।'),
      d => {
        const x = xs(SENTENCE.length, 74);
        SENTENCE.forEach((w, i) => {
          card(d, [nth(x, i), 80], 68, 40, hi(w.word), { size: 18 });
          lab(d, [nth(x, i), 140], hi(w.kind), { size: 14, at: 0.5 + i * 0.5 });
          arrow(d, [nth(x, i), 102], [nth(x, i), 122], { role: 'grid', stroke: 2, at: 0.5 + i * 0.5 });
        });
      },
      ['noun', 'pronoun', 'adjective', 'verb'],
      {
        question: b('In “मुझे मोटा झिंगोला दो”, which word is the सर्वनाम?', '“मुझे मोटा झिंगोला दो” में सर्वनाम कौन-सा है?'),
        options: [hi('मुझे'), hi('मोटा'), hi('झिंगोला')],
        answer: 0,
        why: b('मुझे stands in for the moon’s name.', 'मुझे चाँद के नाम की जगह आया है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The moon’s kurta: shop, tailor, advertisement.

const shop: Lesson = {
  id: 'c5-hindi-ch3-shop',
  section: 'kurta',
  title: b('At the shop and the tailor’s', 'दुकानदार और दर्ज़ी'),
  steps: [
    step(
      'shop',
      b('The moon asks a shopkeeper (दुकानदार) for warm cloth. How many metres? The moon cannot say: his size keeps changing.', 'चाँद दुकानदार से गरम कपड़ा माँगता है। कितने मीटर? चाँद बता नहीं पाता, उसका नाप तो बदलता रहता है।'),
      d => {
        ground(d);
        d.rect([224, 100], [300, G], { stroke: 3 });
        [116, 140, 164].forEach((y, i) => d.rect([234, y], [290, y + 16], { role: 'primary', stroke: 2, fill: 'tint', at: 0.3 + i * 0.1 }));
        person(d, { at: [180, G], pose: 'say', look: 'adult', height: 110, facing: 'left', start: 0.2 });
        lab(d, [180, 214], hi('दुकानदार'), { size: 14, at: 0.4 });
        moonKid(d, [60, 140], 26, 0, 0.6);
        bubble(d, [96, 46], 130, 34, hi('कितने मीटर?'), [156, 86], { at: 0.9, size: 15 });
      },
      ['shopkeeper', 'cloth', 'measure'],
    ),
    step(
      'tailor',
      b('A tailor (दर्ज़ी) laughs and says: then come to me every day, and I will sew you a new kurta each day!', 'दर्ज़ी हँसकर कहता है: तो रोज़ मेरे पास आओ, मैं हर दिन तुम्हारे नाप का नया कुरता सिल दूँगा!'),
      d => {
        ground(d);
        const n = d.items.length;
        person(d, { at: [220, G], pose: 'hold', look: 'adult', height: 110, facing: 'left', start: 0.2 });
        labelAbove(d, n, hi('दर्ज़ी'), { size: 16 });
        glyph(d, tape, { at: [150, 150], size: 24, start: 0.5 });
        moonKid(d, [70, 100], 30, 1, 0.8);
      },
      ['tailor', 'kurta'],
    ),
    step(
      'mother',
      b('The moon is happy: new clothes every day! But will mother agree?', 'चाँद खुश है: रोज़ नए कपड़े! पर क्या माँ मानेंगी?'),
      d => {
        moonKid(d, [100, 100], 36, 1);
        glyph(d, kurta, { at: [230, 90], size: 30, start: 0.4 });
        lab(d, [230, 170], hi('माँ?'), { size: 20, at: 0.8 });
      },
      ['happy', 'mother'],
      {
        question: b('What does the tailor offer the moon?', 'दर्ज़ी चाँद से क्या कहता है?'),
        options: [b('a new kurta every day', 'हर दिन नया कुरता'), b('a free blanket', 'मुफ़्त कंबल'), b('one very big coat', 'एक बहुत बड़ा कोट')],
        answer: 0,
        why: b('A new kurta each day could fit each day’s size.', 'हर दिन का नया कुरता हर दिन के नाप पर ठीक आएगा।'),
      },
    ),
  ],
};

const advert: Lesson = {
  id: 'c5-hindi-ch3-advert',
  section: 'kurta',
  title: b('Mother’s advertisement', 'माँ का विज्ञापन'),
  steps: [
    step(
      'poster',
      b('Mother puts out an advertisement (विज्ञापन): wanted, the most skilled tailor (कुशल दर्ज़ी)!', 'माँ एक विज्ञापन देती हैं: चाहिए सबसे कुशल दर्ज़ी!'),
      d => {
        d.rect([60, 30], [260, 200], { role: 'accent', stroke: 3.5, fill: 'tint' });
        lab(d, [160, 62], hi('विज्ञापन'), { size: 22, at: 0.3 });
        lab(d, [160, 96], hi('कुशल दर्ज़ी चाहिए'), { size: 16, at: 0.6 });
        glyph(d, kurta, { at: [160, 150], size: 34, start: 0.9 });
      },
      ['advertisement', 'tailor', 'कुशल'],
    ),
    step(
      'needs',
      b('She wants a kurta that grows and shrinks by itself. The tailor who makes it gets a prize (पुरस्कार).', 'उन्हें ऐसा कुरता चाहिए जो अपने-आप छोटा-बड़ा हो जाए। जो दर्ज़ी इसे सिलेगा, उसे पुरस्कार मिलेगा।'),
      d => {
        glyph(d, kurta, { at: [90, 110], size: 26 });
        glyph(d, kurta, { at: [180, 110], size: 44, start: 0.5 });
        arrow(d, [120, 110], [140, 110], { role: 'accent', stroke: 2.5, at: 0.4 });
        thing(d, 'star', { at: [266, 90], size: 22, start: 1 });
        lab(d, [266, 140], hi('पुरस्कार'), { size: 16, at: 1.2 });
      },
      ['reward', 'kurta'],
      {
        question: b('What is an advertisement for?', 'विज्ञापन किसलिए होता है?'),
        options: [b('to tell many people what you want', 'बहुत लोगों को अपनी ज़रूरत बताना'), b('to tell a bedtime story', 'सोने से पहले कहानी सुनाना'), b('to keep a secret', 'कोई राज़ छिपाना')],
        answer: 0,
        why: b('An advertisement spreads a message to many people at once.', 'विज्ञापन से एक साथ बहुत लोगों तक बात पहुँचती है।'),
      },
    ),
  ],
};

const noWords: Lesson = {
  id: 'c5-hindi-ch3-no-words',
  section: 'kurta',
  title: b('Telling without speaking', 'बिना बोले बताना'),
  steps: [
    step(
      'signs',
      b('Suppose the moon could not speak. He could hug himself and shiver, then point to the woollen coat. That is how signs work.', 'मान लो चाँद बोल नहीं सकता। तब भी वह खुद को बाँहों में भरकर काँपे, फिर ऊनी कपड़े की ओर इशारा करे।'),
      d => {
        ground(d);
        front(d, { at: [80, G], pose: 'clap', look: 'boy', height: 110 });
        shiver(d, [80, 120], 30, 0.4);
        person(d, { at: [190, G], pose: 'point', look: 'boy', height: 110, start: 1.2 });
        glyph(d, sweater, { at: [270, 110], size: 24, start: 1.4 });
      },
      ['sign', 'gesture', 'cold', 'sweater'],
    ),
    step(
      'touch',
      b('A friend who cannot see could learn the moon’s shapes by touch: a whole roti, half a roti and a thin slice.', 'जो दोस्त देख नहीं सकता, वह छूकर चाँद के आकार समझ सकता है: पूरी रोटी, आधी रोटी और पतला टुकड़ा।'),
      d => {
        const x = xs(3, 96);
        d.circle([nth(x, 0), 100], 34, { role: 'accent', fill: 'tint', stroke: 3 });
        d.poly(Array.from({ length: 13 }, (_, i) => [nth(x, 1) + 34 * Math.cos(-Math.PI / 2 + (i * Math.PI) / 12), 100 + 34 * Math.sin(-Math.PI / 2 + (i * Math.PI) / 12)] as Pt), { role: 'accent', fill: 'tint', stroke: 3, at: 0.4 });
        crescent(d, [nth(x, 2), 100], 34, 0.55, { at: 0.8 });
        glyph(d, hand, { at: [nth(x, 1), 176], size: 22, start: 1.2 });
      },
      ['touch', 'friend', 'half', 'full'],
      {
        question: b('How can the moon tell his mother without speaking?', 'चाँद बिना बोले माँ को कैसे बता सकता है?'),
        options: [b('with signs and gestures', 'इशारों और संकेतों से'), b('by shouting', 'चिल्लाकर'), b('he cannot tell her', 'वह बता ही नहीं सकता')],
        answer: 0,
        why: b('Hands, face and body can say a lot without a single word.', 'हाथ, चेहरा और शरीर बिना एक शब्द के बहुत कुछ कह देते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Riddles and the morning poem.

const riddles: Lesson = {
  id: 'c5-hindi-ch3-riddles',
  section: 'more',
  title: b('Two riddles', 'बूझो तो जानें'),
  steps: [
    step(
      'melon',
      b('Green outside, full of juice, red inside, and it takes away your thirst. Answer: तरबूज.', 'बाहर से हरा, रस से भरा, अंदर से लाल, और प्यास बुझाए। उत्तर: तरबूज।'),
      d => {
        glyph(d, melonSlice, { at: [160, 110], size: 70 });
        lab(d, [160, 196], hi('तरबूज'), { size: 20, at: 0.6 });
      },
      ['watermelon', 'water'],
    ),
    step(
      'hands',
      b(`Two close friends, each with ${FINGERS_EACH} helpers who never talk. Answer: our hands (हाथ का पंजा) and fingers.`, `दो पक्के दोस्त, दोनों के साथ ${FINGERS_EACH}-${FINGERS_EACH} सेवक, जो कभी बात नहीं करते। उत्तर: हाथ का पंजा।`),
      d => {
        glyph(d, hand, { at: [110, 110], size: 56 });
        glyph(d, hand, { at: [210, 110], size: 56, start: 0.5 });
        lab(d, [160, 200], hi('हाथ का पंजा'), { size: 18, at: 1 });
      },
      ['hand', 'friend'],
      {
        question: b('How many fingers do both hands have in all?', 'दोनों हाथों में कुल कितनी उँगलियाँ हैं?'),
        options: [FINGERS, FINGERS_EACH, FINGERS - 2].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`${HANDS} hands × ${FINGERS_EACH} fingers = ${FINGERS}.`, `${HANDS} हाथ × ${FINGERS_EACH} उँगलियाँ = ${FINGERS}।`),
      },
    ),
  ],
};

const wakeUp: Lesson = {
  id: 'c5-hindi-ch3-wake-up',
  section: 'more',
  title: b('A morning poem: जागो प्यारे', 'जागो प्यारे'),
  steps: [
    step(
      'wake',
      b('In another poem, a mother wakes her child: get up now, I have kept water for you to wash your face.', 'एक और कविता में माँ अपने बच्चे को जगाती है: उठ जाओ, मुँह धोने के लिए पानी रखा है।'),
      d => {
        ground(d);
        person(d, { at: [230, G], pose: 'hold', look: 'woman', height: 110, holding: 'bucket', facing: 'left' });
        d.rect([40, 160], [170, 174], { stroke: 3 });
        face(d, [62, 146], 13, 0, { at: 0.4 });
        lab(d, [110, 70], hi('जागो!'), { size: 20, at: 0.8 });
      },
      ['mother', 'wake', 'water'],
    ),
    step(
      'morning',
      b('Outside, the lotuses (कमल) have opened, bees sit on them, birds are busy in the trees and the sun is up.', 'बाहर कमल खिल गए हैं, उन पर भौंरे बैठे हैं, पेड़ों पर चिड़ियाँ जाग गई हैं और सूरज निकल आया है।'),
      d => {
        thing(d, 'sun', { at: [260, 50], size: 22 });
        glyph(d, lotus, { at: [100, 150], size: 46, start: 0.3 });
        glyph(d, bee, { at: [120, 90], size: 14, start: 0.8 });
        thing(d, 'tree', { at: [230, 196], size: 40, start: 1 });
        lab(d, [100, 210], hi('कमल'), { size: 16, at: 0.5 });
      },
      ['lotus', 'morning', 'sun'],
    ),
    step(
      'time',
      b('Such a lovely time should not be lost. Do not sleep any longer!', 'ऐसा सुंदर समय नहीं खोना चाहिए। अब और मत सोओ!'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [260, 50], size: 22 });
        person(d, { at: [130, G], pose: 'armsUp', look: 'boy', height: 110, start: 0.3 });
        tick(d, [210, 110], 14, { at: 0.9 });
      },
      ['morning', 'wake'],
      {
        question: b('In this poem, who wakes the child?', 'इस कविता में बच्चे को कौन जगाता है?'),
        options: [b('the mother', 'माँ'), b('the moon', 'चाँद'), b('a bird', 'एक चिड़िया')],
        answer: 0,
        why: b('The mother brings water and tells the child to get up.', 'माँ पानी लाकर बच्चे को उठने को कहती है।'),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 3,
  topicId: 'class5.hindi.3',
  title: chapterTitle(5, 'hindi', 3),
  sections: [
    { id: 'poem', title: b('The poem: the moon’s kurta', 'कविता: चाँद का कुरता'), ref: '3' },
    { id: 'sky', title: b('The moon in the sky', 'आकाश में चाँद'), ref: '3' },
    { id: 'think', title: b('The cold and clothes', 'ठंड और कपड़े'), ref: '3' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '3' },
    { id: 'kurta', title: b('The moon’s kurta: talks and an advert', 'चाँद का झिंगोला: संवाद और विज्ञापन'), ref: '3' },
    { id: 'more', title: b('Riddles and a morning poem', 'पहेलियाँ और सुबह की कविता'), ref: '3' },
  ],
  lessons: [wish, mother, size, measure, phases, coldWords, seasons, bhar, twice, wordKinds, shop, advert, noWords, riddles, wakeUp],
};
