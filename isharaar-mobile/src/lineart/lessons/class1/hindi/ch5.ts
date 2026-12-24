/**
 * Picture lessons for Class 1 Hindi, chapter 5: Sweets (मिठाई). Book: Sarangi, ahsr105.pdf.
 * The play song (its meaning in pictures, never sung), the squirrels’ picture story, the story of the donkey who
 * wanted something sweet (from the Barkha series, retold in our own words), the letters ग ह ठ ध, the letters and
 * signs इ ि and ई ी, and the two little poems (ईख and इमली, by प्रभात) retold. Hindi letters and words stay in
 * Hindi in both fields; the English explains. Lesson ids start with `c1-hindi-ch5-`.
 * Test: __tests__/lineart/class1/hindi/chapter5.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bear, crocodile, donkey, honeyPot, jaggery, mango, rabbit, rooster, squirrel, sugarcane, sweetBall, sweetShop, tamarind } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, arrow, b, blocks, bubble, cross, hi, lab, letterTile, MATRA, nth, tick, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { goat } from '@/lineart/gen/science/ch2-living';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who offers the donkey what, in the order of the story (`by` is the form before ने: चींटा → चींटे ने). */
export const OFFERS = [
  { who: 'भालू', by: 'भालू', en: 'bear', food: 'शहद', foodEn: 'honey' },
  { who: 'खरगोश', by: 'खरगोश', en: 'rabbit', food: 'गाजर', foodEn: 'carrot' },
  { who: 'चींटा', by: 'चींटे', en: 'big ant', food: 'गुड़', foodEn: 'jaggery' },
  { who: 'हाथी', by: 'हाथी', en: 'elephant', food: 'गन्ना', foodEn: 'sugarcane' },
  { who: 'गिलहरी', by: 'गिलहरी', en: 'squirrel', food: 'आम', foodEn: 'mango' },
] as const;
/** The cat has the idea the donkey likes. */
export const IDEA = { who: 'बिल्ली', place: 'हलवाई की दुकान' } as const;
/** The animals of the play song, in order. */
export const SONG_ANIMALS = ['मुर्गा', 'कुत्ता', 'बकरी', 'बिल्ली'] as const;
/** The letters of the teacher note, with story words that have them. */
export const LETTER_WORDS = {
  ग: ['गधा', 'गाजर', 'गुड़', 'गन्ना'],
  ह: ['हाथी', 'हलवाई'],
  ठ: ['मिठाई', 'मीठा'],
  ध: ['गधा'],
} as const;
/** इ and ई as letters, and words that carry their signs ि and ी (the teacher note). */
export const I_WORD = 'इमली';
export const II_WORD = 'ईख';
export const SIGN_WORDS = ['मिठाई', 'गिलहरी', 'बिल्ली', 'चींटा', 'मीठा'] as const;

/** The index of each part of a word that carries the sign. */
export const partsWith = (word: string, sign: string): number[] =>
  akshars(word).flatMap((p, i) => (p.includes(sign) ? [i] : []));

const G = 196;
type Art = (d: Draw, at: Pt, facing?: 'left' | 'right') => void;
/** The animals of the chapter, each standing on `at`. */
const ANIMALS: Record<string, Art> = {
  गधा: (d, at, facing) => glyph(d, donkey, { at, size: 34, standing: true, facing }),
  भालू: (d, at, facing) => glyph(d, bear, { at, size: 30, standing: true, facing }),
  खरगोश: (d, at, facing) => glyph(d, rabbit, { at, size: 18, standing: true, facing }),
  चींटा: (d, at, facing) => animal(d, 'ant', { at, scale: 1.4, facing }),
  हाथी: (d, at, facing) => animal(d, 'elephant', { at, scale: 0.8, facing }),
  गिलहरी: (d, at, facing) => glyph(d, squirrel, { at, size: 18, standing: true, facing }),
  बिल्ली: (d, at, facing) => animal(d, 'cat', { at, scale: 0.6, facing }),
  मुर्गा: (d, at, facing) => glyph(d, rooster, { at, size: 20, standing: true, facing }),
  कुत्ता: (d, at, facing) => animal(d, 'dog', { at, scale: 0.6, facing }),
  बकरी: (d, at, facing) => glyph(d, goat, { at, size: 22, standing: true, facing }),
};
const FOODS: Record<string, (d: Draw, at: Pt) => void> = {
  शहद: (d, at) => glyph(d, honeyPot, { at, size: 14 }),
  गाजर: (d, at) => thing(d, 'carrot', { at, size: 14 }),
  गुड़: (d, at) => glyph(d, jaggery, { at, size: 12 }),
  गन्ना: (d, at) => glyph(d, sugarcane, { at, size: 18 }),
  आम: (d, at) => glyph(d, mango, { at, size: 13 }),
};
const draw = (map: Record<string, Art>, name: string, d: Draw, at: Pt, facing?: 'left' | 'right') => map[name]?.(d, at, facing);
const food = (name: string, d: Draw, at: Pt) => FOODS[name]?.(d, at);

const trainSong: Lesson = {
  id: 'c1-hindi-ch5-train-song',
  section: 'song',
  title: b('Play song: the train', 'खेल गीत: रेलगाड़ी'),
  steps: [
    step(
      'train',
      b(`In this play song, children walk in a line like a train. The rooster (मुर्गा) calls: let’s go!`, 'इस खेल गीत में बच्चे रेलगाड़ी बनकर चलते हैं। मुर्गा बोलता है, “चलो भैया, रुको मत!”'),
      d => {
        draw(ANIMALS, 'मुर्गा', d, [270, G]);
        bubble(d, [264, 70], 80, 30, hi('कुकड़ू-कूँ'), [268, 120]);
        d.after(0.6);
        xs(4, 46, 140).forEach((x, i) => person(d, { at: [x, G], pose: 'walk', look: i % 2 ? 'girl' : 'boy', height: 72, start: d.t + i * 0.2, phase: i * 0.25 }));
        ground(d);
      },
      ['train', 'cock', 'play'],
    ),
    step(
      'join',
      b('A dog, a goat and a cat join in. The train gets stuck, gets a push, and off it goes!', 'कुत्ता, बकरी और बिल्ली भी आ जाते हैं। गाड़ी अटकती है, धक्का लगता है, और गाड़ी चल पड़ती है!'),
      d => {
        const x = xs(4, 64, 150);
        SONG_ANIMALS.slice(1).forEach((a, i) => {
          draw(ANIMALS, a, d, [nth(x, i + 1) - 30, G]);
          lab(d, [nth(x, i + 1) - 30, 222], hi(a), { size: 15 });
          d.after(0.4);
        });
        draw(ANIMALS, 'मुर्गा', d, [nth(x, 3) + 40, G]);
        d.after(0.4);
        arrow(d, [60, 120], [250, 120], { role: 'accent', stroke: 3 });
        ground(d);
      },
      ['dog', 'goat', 'cat', 'together'],
      {
        question: b('Which animal is at the front of the train?', 'रेलगाड़ी में सबसे आगे कौन है?'),
        options: [hi('मुर्गा'), hi('बकरी'), hi('हाथी')],
        answer: 0,
        why: b('The rooster leads and calls everyone.', 'मुर्गा सबसे आगे है और सबको बुलाता है।'),
      },
    ),
  ],
};

/** Two trees across a river with a crocodile in it. */
const riverBanks = (d: Draw, o: { dur?: number } = {}) => {
  d.line([6, 172], [112, 172], { role: 'ink', stroke: 3, ...o });
  d.line([208, 172], [314, 172], { role: 'ink', stroke: 3, ...o });
  [186, 204, 222].forEach(y => d.path([[112, y], [136, y - 5], [160, y], [184, y - 5], [208, y]], { role: 'primary', stroke: 2, ...o }));
  thing(d, 'tree', { at: [46, 172], size: 46, ...o });
  thing(d, 'tree', { at: [274, 172], size: 46, ...o });
  glyph(d, crocodile, { at: [160, 204], size: 30, standing: true, ...o });
};

const squirrels: Lesson = {
  id: 'c1-hindi-ch5-squirrels',
  section: 'picture',
  title: b('The squirrels’ story', 'गिलहरी की कहानी'),
  steps: [
    step(
      'banks',
      b('Two squirrel friends live on two trees, across a river. A crocodile swims in the water.', 'दो गिलहरी सहेलियाँ नदी के दो किनारों पर पेड़ों पर रहती हैं। पानी में मगरमच्छ है।'),
      d => {
        riverBanks(d);
        d.after(0.6);
        glyph(d, squirrel, { at: [96, 172], size: 14, standing: true });
        glyph(d, squirrel, { at: [224, 172], size: 14, standing: true, facing: 'left' });
      },
      ['squirrel', 'friend', 'crocodile', 'river'],
      {
        question: b('Why can’t the squirrels swim across?', 'गिलहरियाँ तैरकर क्यों नहीं जातीं?'),
        options: [b('A crocodile is in the water', 'पानी में मगरमच्छ है'), b('The water is hot', 'पानी गरम है')],
        answer: 0,
        why: b('The crocodile could catch them.', 'मगरमच्छ उन्हें पकड़ सकता है।'),
      },
    ),
    step(
      'nut',
      b('One squirrel ties a nut to a long creeper and swings it across to her friend.', 'एक गिलहरी लंबी बेल पर मेवा बाँधकर उसे अपनी सहेली तक झुलाती है।'),
      d => {
        riverBanks(d, { dur: 0.01 });
        glyph(d, squirrel, { at: [96, 172], size: 14, standing: true, dur: 0.01 });
        glyph(d, squirrel, { at: [224, 172], size: 14, standing: true, facing: 'left', dur: 0.01 });
        d.after(0.4);
        const swing = arc([160, 170], 70, 200, 340, 16, 90);
        d.path(swing, { role: 'primary', stroke: 2.5, dash: true });
        d.dot(swing, { role: 'accent', r: 6, dur: 2 });
      },
      ['nut'],
    ),
    step(
      'bridge',
      b('Then they tie the creeper between the trees. Now they can visit, high above the crocodile!', 'फिर वे बेल को दोनों पेड़ों के बीच बाँध देती हैं। अब वे मगरमच्छ के ऊपर से आ-जा सकती हैं!'),
      d => {
        riverBanks(d, { dur: 0.01 });
        d.after(0.4);
        d.path([[60, 96], [110, 110], [160, 114], [210, 110], [260, 96]], { role: 'primary', stroke: 3 });
        d.after(0.6);
        glyph(d, squirrel, { at: [150, 114], size: 12, standing: true });
        glyph(d, squirrel, { at: [224, 172], size: 14, standing: true, facing: 'left' });
      },
      ['help'],
    ),
  ],
};

const donkeyWants: Lesson = {
  id: 'c1-hindi-ch5-donkey-wants',
  section: 'story',
  title: b('The donkey wants a sweet', 'गधे का मन'),
  steps: [
    step(
      'wish',
      b('One day the donkey (गधा) wants to eat a sweet (मिठाई). He asks his friends for something sweet.', 'एक दिन गधे का मन मिठाई खाने का हुआ। उसने मित्रों से कुछ मीठा माँगा।'),
      d => {
        draw(ANIMALS, 'गधा', d, [110, G]);
        d.after(0.6);
        d.circle([150, 120], 4, { role: 'grid', stroke: 2 });
        d.circle([166, 104], 7, { role: 'grid', stroke: 2 });
        d.path(arc([226, 70], 60, 0, 360, 24, 30), { role: 'grid', stroke: 2.5 });
        [-28, 0, 28].forEach((dx, i) => glyph(d, sweetBall, { at: [226 + dx, 70], size: 12, start: d.t + i * 0.2 }));
        ground(d);
      },
      ['donkey', 'sweet', 'friend'],
    ),
    step(
      'first',
      b(`The ${OFFERS.slice(0, 3).map(o => `${o.en} offers ${o.food}`).join(', the ')}. Each time the donkey says no.`, `${OFFERS.slice(0, 3).map(o => `${o.by} ने ${o.food}`).join(', ')} खाने को कहा। गधे ने मना कर दिया।`),
      d => {
        draw(ANIMALS, 'गधा', d, [262, G], 'left');
        OFFERS.slice(0, 3).forEach((o, i) => {
          const x = 46 + i * 74;
          draw(ANIMALS, o.who, d, [x, G]);
          food(o.food, d, [x, 96]);
          lab(d, [x, 222], hi(o.who), { size: 14 });
          cross(d, [x + 22, 76], 7, { at: d.t + 0.6 });
          d.after(1);
        });
        ground(d);
      },
      ['bear', 'honey', 'carrot', 'ant', 'no'],
    ),
    step(
      'more',
      b(`The ${OFFERS.slice(3).map(o => `${o.en} offers ${o.food}`).join(', the ')}. The donkey says no again.`, `${OFFERS.slice(3).map(o => `${o.by} ने ${o.food}`).join(' और ')} खाने को कहा। गधे ने फिर मना किया।`),
      d => {
        draw(ANIMALS, 'गधा', d, [262, G], 'left');
        OFFERS.slice(3).forEach((o, i) => {
          const x = 70 + i * 100;
          draw(ANIMALS, o.who, d, [x, G]);
          food(o.food, d, [x + 30, 70]);
          lab(d, [x, 222], hi(o.who), { size: 14 });
          cross(d, [x + 54, 56], 7, { at: d.t + 0.6 });
          d.after(1);
        });
        ground(d);
      },
      ['elephant', 'squirrel', 'mango'],
      {
        question: b('What does the elephant offer?', 'हाथी ने क्या खाने को कहा?'),
        options: [hi('गन्ना'), hi('शहद'), hi('गाजर')],
        answer: 0,
        why: b('The elephant says: eat गन्ना (sugarcane).', 'हाथी ने कहा, “गन्ना खा लो।”'),
      },
    ),
  ],
};

const sweetShopLesson: Lesson = {
  id: 'c1-hindi-ch5-sweet-shop',
  section: 'story',
  title: b('Off to the sweet shop', 'हलवाई की दुकान'),
  steps: [
    step(
      'cat',
      b(`The cat (बिल्ली) says: “Let’s go to the sweet shop (${IDEA.place})!” The donkey likes it.`, `बिल्ली बोली, “${IDEA.place} पर चलो।” गधे को यह बात पसंद आ गई।`),
      d => {
        draw(ANIMALS, 'बिल्ली', d, [70, G]);
        bubble(d, [92, 70], 120, 34, hi(IDEA.place), [80, 140]);
        d.after(0.6);
        draw(ANIMALS, 'गधा', d, [200, G], 'left');
        tick(d, [250, 110], 12, { at: d.t + 0.4 });
        ground(d);
      },
      ['cat', 'shop', 'sweet'],
      {
        question: b('Whose idea does the donkey like?', 'गधे को किसकी बात पसंद आई?'),
        options: [hi(IDEA.who), hi('भालू'), hi('हाथी')],
        answer: 0,
        why: b('The cat says: let’s go to the sweet shop.', 'बिल्ली ने कहा, हलवाई की दुकान पर चलो।'),
      },
    ),
    step(
      'all-go',
      b('So they all set off together to eat sweets.', 'तब सब साथ-साथ मिठाई खाने चल पड़े।'),
      d => {
        glyph(d, sweetShop, { at: [276, G], size: 40, standing: true });
        d.after(0.4);
        ['गधा', 'हाथी', 'भालू', 'बिल्ली'].forEach((a, i) => {
          draw(ANIMALS, a, d, [196 - i * 56, G]);
          d.after(0.3);
        });
        ground(d);
      },
      ['together', 'shop'],
    ),
  ],
};

const whoLikes: Lesson = {
  id: 'c1-hindi-ch5-who-likes',
  section: 'story',
  title: b('Who said what?', 'किसने क्या कहा?'),
  steps: [
    step(
      'lines',
      b('Follow the lines: each friend and the food it offered.', 'रेखा देखो: किस मित्र ने क्या खाने को कहा।'),
      d => {
        OFFERS.forEach((o, i) => {
          const y = 30 + i * 44;
          lab(d, [56, y + 6], hi(o.who), { size: 17 });
          food(o.food, d, [250, y]);
          lab(d, [292, y + 6], hi(o.food), { size: 14 });
        });
        d.after(0.4);
        OFFERS.forEach((_, i) => d.line([96, 30 + i * 44], [226, 30 + i * 44], { role: 'accent', stroke: 2, dash: true, at: d.t + i * 0.4 }));
      },
      ['honey', 'carrot', 'mango'],
      {
        question: b('Who offered शहद (honey)?', 'शहद खाने को किसने कहा?'),
        options: [hi('भालू'), hi('खरगोश'), hi('हाथी')],
        answer: 0,
        why: b('The bear offered honey.', 'भालू ने शहद खाने को कहा।'),
      },
    ),
    step(
      'names',
      b('Read the names: गधा, मिठाई, हाथी.', 'नाम पढ़ो: गधा, मिठाई, हाथी।'),
      d => {
        const x = xs(3, 100);
        draw(ANIMALS, 'गधा', d, [nth(x, 0), 130]);
        [-14, 0, 14].forEach(dx => glyph(d, sweetBall, { at: [nth(x, 1) + dx, 110], size: 10 }));
        draw(ANIMALS, 'हाथी', d, [nth(x, 2), 130]);
        d.after(0.6);
        ['गधा', 'मिठाई', 'हाथी'].forEach((w, i) => blocks(d, [nth(x, i), 176], w, { w: 30, h: 34, size: 18, at: d.t + i * 0.3 }));
      },
      ['donkey', 'sweet', 'elephant'],
    ),
  ],
};

const letters: Lesson = {
  id: 'c1-hindi-ch5-letters',
  section: 'words',
  title: b('The letters ग ह ठ ध', 'ग ह ठ ध'),
  steps: [
    step(
      'ga-ha',
      b(`ग is in ${LETTER_WORDS.ग.join(', ')}. ह is in ${LETTER_WORDS.ह.join(', ')}.`, `ग: ${LETTER_WORDS.ग.join(', ')}। ह: ${LETTER_WORDS.ह.join(', ')}।`),
      d => {
        letterTile(d, [40, 70], 'ग', { side: 50 });
        LETTER_WORDS.ग.slice(0, 3).forEach((w, i) => blocks(d, [104 + akshars(w).length * 17, 36 + i * 40], w, { w: 34, h: 32, size: 18, mark: [0], at: d.t + i * 0.3 }));
        d.after(1);
        letterTile(d, [40, 186], 'ह', { side: 50 });
        LETTER_WORDS.ह.forEach((w, i) => blocks(d, [122 + i * 120, 186], w, { w: 32, h: 32, size: 18, mark: [0], at: d.t + i * 0.3 }));
      },
      [],
      {
        question: b('Which word starts with ह?', 'कौन-सा शब्द ह से शुरू होता है?'),
        options: [hi('हाथी'), hi('गधा'), hi('मिठाई')],
        answer: 0,
        why: b('हाथी = हा + थी.', 'हाथी = हा + थी।'),
      },
    ),
    step(
      'tha-dha',
      b(`ठ is in ${LETTER_WORDS.ठ.join(' and ')}. ध is in गधा.`, `ठ: ${LETTER_WORDS.ठ.join(' और ')}। ध: गधा।`),
      d => {
        letterTile(d, [40, 70], 'ठ', { side: 50 });
        LETTER_WORDS.ठ.forEach((w, i) => blocks(d, [150 + i * 100, 70], w, { w: 30, h: 32, size: 18, mark: partsWith(w, 'ठ'), at: d.t + i * 0.3 }));
        d.after(1);
        letterTile(d, [40, 176], 'ध', { side: 50 });
        blocks(d, [170, 176], 'गधा', { w: 50, h: 44, size: 24, mark: partsWith('गधा', 'ध') });
      },
      ['donkey', 'sweet'],
    ),
  ],
};

const iSigns: Lesson = {
  id: 'c1-hindi-ch5-i-ii',
  section: 'words',
  title: b('इ and ई, ि and ी', 'इ, ई और ि, ी'),
  steps: [
    step(
      'letters',
      b(`${I_WORD} (tamarind) starts with इ. ${II_WORD} (sugarcane) starts with ई.`, `${I_WORD} इ से शुरू होता है। ${II_WORD} ई से शुरू होता है।`),
      d => {
        letterTile(d, [60, 70], 'इ', { side: 60 });
        glyph(d, tamarind, { at: [170, 64], size: 30 });
        blocks(d, [260, 70], I_WORD, { w: 34, h: 34, size: 18, mark: [0] });
        d.after(1);
        letterTile(d, [60, 176], 'ई', { side: 60 });
        glyph(d, sugarcane, { at: [170, 176], size: 30 });
        blocks(d, [260, 176], II_WORD, { w: 40, h: 34, size: 18, mark: [0] });
      },
      ['tamarind'],
    ),
    step(
      'signs',
      b(`The sign ${MATRA['इ']} sits before its letter: मि, गि. The sign ${MATRA['ई']} sits after it: ली, मी.`, `${MATRA['इ']} की मात्रा अक्षर से पहले लगती है: मि, गि। ${MATRA['ई']} की मात्रा बाद में: ली, मी।`),
      d => {
        SIGN_WORDS.slice(0, 3).forEach((w, i) => {
          const marks = [...partsWith(w, MATRA['इ']), ...partsWith(w, MATRA['ई'])];
          blocks(d, [160, 40 + i * 56], w, { w: 44, h: 42, size: 22, mark: marks, at: d.t + i * 0.5 });
        });
        d.after(1.6);
        lab(d, [52, 212], b(`${MATRA['इ']} before`, `${MATRA['इ']} पहले`), { size: 15, role: 'accent' });
        lab(d, [268, 212], b(`${MATRA['ई']} after`, `${MATRA['ई']} बाद में`), { size: 15, role: 'accent' });
      },
      ['squirrel', 'cat'],
      {
        question: b(`Which part has the sign ${MATRA['इ']}?`, `किस अक्षर में ${MATRA['इ']} की मात्रा है?`),
        options: [hi('मि'), hi('मी'), hi('मा')],
        answer: 0,
        why: b(`मि = म + ${MATRA['इ']}. मी has ${MATRA['ई']}.`, `मि = म + ${MATRA['इ']}। मी में ${MATRA['ई']} है।`),
      },
    ),
  ],
};

const poems: Lesson = {
  id: 'c1-hindi-ch5-poems',
  section: 'poems',
  title: b('Two little poems', 'दो छोटी कविताएँ'),
  steps: [
    step(
      'sugarcane',
      b(`In a field, one ${II_WORD} (sugarcane) tells the one next to it: why do you lean on me? Stand up straight!`, `खेत में एक ${II_WORD} पास वाली ${II_WORD} से कहती है: मुझ पर क्यों गिरती हो? ठीक से खड़ी रहो!`),
      d => {
        glyph(d, sugarcane, { at: [110, 150], size: 46 });
        glyph(d, sugarcane, { at: [150, 150], size: 46, rotate: -24 });
        d.after(0.8);
        bubble(d, [80, 40], 120, 32, b('Stand straight!', 'ठीक से खड़ी रहो!'), [106, 100]);
        d.after(0.6);
        arrow(d, [196, 120], [232, 120], { role: 'accent', stroke: 3 });
        glyph(d, sugarcane, { at: [262, 150], size: 46 });
        glyph(d, sugarcane, { at: [296, 150], size: 46 });
        ground(d);
      },
      [],
    ),
    step(
      'tamarind',
      b(`A little bird sits on a ${I_WORD} (tamarind) branch, eating ${I_WORD}. A girl, मुनिया, watches it.`, `${I_WORD} की डाल पर चिड़िया बैठी इमली खा रही है। मुनिया उसे देख रही है।`),
      d => {
        d.path([[20, 70], [140, 80], [240, 66]], { role: 'ink', stroke: 4 });
        [60, 110, 200].forEach((x, i) => glyph(d, tamarind, { at: [x, 96], size: 14, rotate: 70, start: d.t + i * 0.2 }));
        d.after(0.6);
        animal(d, 'bird', { at: [160, 78] });
        d.after(0.6);
        person(d, { at: [250, G], pose: 'point', look: 'girl', height: 84, facing: 'left' });
        lab(d, [250, 222], hi('मुनिया'), { size: 16 });
        ground(d);
      },
      ['tamarind', 'birds', 'tree'],
      {
        question: b('What is the bird eating?', 'चिड़िया क्या खा रही है?'),
        options: [hi(I_WORD), hi(II_WORD), hi('आम')],
        answer: 0,
        why: b(`It sits on a ${I_WORD} branch eating ${I_WORD}.`, `वह ${I_WORD} की डाल पर बैठी ${I_WORD} खा रही है।`),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 5,
  topicId: 'class1.hindi.5',
  title: chapterTitle(1, 'hindi', 5),
  sections: [
    { id: 'song', title: b('Play song', 'खेल गीत'), ref: '5' },
    { id: 'picture', title: b('Picture: the squirrels', 'चित्र: गिलहरी की कहानी'), ref: '5' },
    { id: 'story', title: b('Story: Sweets', 'कहानी: मिठाई'), ref: '5' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '5' },
    { id: 'poems', title: b('Poems', 'कविताएँ'), ref: '5' },
  ],
  lessons: [trainSong, squirrels, donkeyWants, sweetShopLesson, whoLikes, letters, iSigns, poems],
};
