/**
 * Class 5 English (Santoor), chapter 6: What a Tank! (क्या टंकी है!). Book: eesa106 (pages 65 to 78).
 * Picture lessons: storing water in India (old tanks, Ooranis, Panam Keni, Tankas, overhead tanks), the unusual
 * tanks of Punjab and how they are made, new words, ways to store and catch rainwater, contractions, exclamations,
 * animal families, saving water, Suma's day without water (the listening passage, given to read), words ending in
 * er, or and at, and the thirsty crow. The text is retold in our own short sentences.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, numbers, pic, say, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Traditional ways of storing water (page 65): name, state, what it is known for. */
export const OLD_WAYS: ReadonlyArray<readonly [name: string, state: string, note: string]> = [
  ['Oorani', 'Tamil Nadu', 'stores rainwater'],
  ['Panam Keni', 'Kerala', 'never dries up'],
  ['Tanka', 'Rajasthan', 'underground tank'],
];
/** A Tanka stores enough water for this many months (page 66). */
export const TANKA_MONTHS = [6, 7] as const;
/** Let us Learn A (page 69): contractions. */
export const CONTRACTIONS: ReadonlyArray<readonly [long: string, short: string]> = [
  ['do not', 'don’t'],
  ['is not', 'isn’t'],
  ['are not', 'aren’t'],
  ['cannot', 'can’t'],
  ['could not', 'couldn’t'],
  ['did not', 'didn’t'],
];
/** Let us Learn E (page 71): animal families, as father, mother, young. */
export const FAMILIES: ReadonlyArray<readonly [father: string, mother: string, young: string]> = [
  ['lion', 'lioness', 'cub'],
  ['tiger', 'tigress', 'cub'],
  ['rooster', 'hen', 'chick'],
  ['bull', 'cow', 'calf'],
  ['stallion', 'mare', 'foal'],
];
/** Let us Write B (page 77): words with these endings, our examples. */
export const ENDINGS: ReadonlyArray<readonly [ending: string, words: readonly string[]]> = [
  ['er', ['water', 'farmer', 'teacher', 'tiger']],
  ['or', ['door', 'actor', 'doctor', 'floor']],
  ['at', ['cat', 'hat', 'mat', 'bat']],
];

const G = 200;

/** A house with a flat roof; returns the roof's centre. */
function house(d: Draw, x: number, wd: number, h: number, at = 0): Pt {
  d.rect([x - wd / 2, G - h], [x + wd / 2, G], { stroke: 3, at });
  d.rect([x - 8, G - 30], [x + 8, G], { stroke: 2.5, at: at + 0.1 });
  return [x, G - h];
}

/** A pipe from `a` down to a tap at `b`. */
function pipe(d: Draw, pts: Pt[], at: number): void {
  d.path(pts, { role: 'grid', stroke: 4, at });
}

/** The crow's pot: a narrow neck and a wide body. */
function pot(d: Draw): void {
  d.poly([[145, 70], [175, 70], [175, 92], [222, 130], [205, 200], [115, 200], [98, 130], [145, 92]], { stroke: 3 });
}

/** Stones filling the pot from the bottom up to its shoulder, row by row. */
function stones(): Pt[] {
  const out: Pt[] = [];
  for (let y = 192; y >= 108; y -= 13) {
    const left = y >= 130 ? 98 + ((y - 130) / 70) * 17 : 98 + ((130 - y) / 38) * 47;
    for (let x = left + 10; x <= 320 - left - 10; x += 14) out.push([x, y]);
  }
  return out;
}

/** A simple face showing a feeling, for the exclamation lesson. */
function face(d: Draw, c: Pt, kind: 'joy' | 'wonder' | 'sad', at: number): void {
  const [x, y] = c;
  d.circle(c, 26, { stroke: 3, at, dur: 0.3 });
  [-9, 9].forEach(dx => d.circle([x + dx, y - 5], kind === 'wonder' ? 3.5 : 2.5, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.1 }));
  if (kind === 'joy') {
    d.path(Array.from({ length: 9 }, (_, i): Pt => [x - 11 + i * 2.75, y + 6 + 6 * Math.sin((i / 8) * Math.PI)]), { stroke: 3, at: at + 0.2 });
  } else if (kind === 'wonder') {
    d.circle([x, y + 12], 6, { stroke: 3, at: at + 0.2 });
  } else {
    d.path(Array.from({ length: 9 }, (_, i): Pt => [x - 10 + i * 2.5, y + 16 - 5 * Math.sin((i / 8) * Math.PI)]), { stroke: 3, at: at + 0.2 });
  }
}

// ---------------------------------------------------------------------------------------------------
// The text.

const storing: Lesson = {
  id: 'c5-english-ch6-storing',
  section: 'read',
  title: bi('Storing water in India', 'भारत में पानी जमा करना'),
  steps: [
    step(
      'long-ago',
      bi('Saving water is very old. Hundreds of years ago, people built huge tanks. They gave drinking water and kept floods away.', 'पानी बचाना बहुत पुरानी बात है। सैकड़ों साल पहले लोग बड़े तालाब बनाते थे। उनसे पीने का पानी मिलता था और बाढ़ रुकती थी।'),
      d => {
        for (let i = 0; i < 4; i++) {
          d.rect([40 + i * 20, 90 + i * 22], [280 - i * 20, 200], { stroke: 2.5, at: i * 0.2 });
        }
        d.path(Array.from({ length: 9 }, (_, k): Pt => [110 + k * 12.5, 180 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 1 });
        front(d, { at: [60, 90], height: 50, look: 'woman', start: 1.1 });
        pic(d, 'bucket', [85, 76], 8, 1.3);
      },
      ['water', 'flood', 'drink'],
    ),
    step(
      'three',
      bi(`Old ways still work. An Oorani stores rainwater, a Panam Keni well never dries, and a Tanka holds water for ${TANKA_MONTHS[0]} to ${TANKA_MONTHS[1]} months.`, `पुराने तरीके आज भी काम आते हैं। Oorani बारिश का पानी जमा करता है, Panam Keni कुआँ नहीं सूखता, Tanka ${TANKA_MONTHS[0]}-${TANKA_MONTHS[1]} महीने पानी रखता है।`),
      d => {
        OLD_WAYS.forEach(([name, state, note], i) => {
          const x = 58 + i * 102;
          card(d, [x, 50], name, { size: 14, w: 96, at: i * 0.4 });
          d.text([x, 90], state, { size: 13, role: 'accent', at: i * 0.4 + 0.1 });
          d.text([x, 112], note, { size: 12, at: i * 0.4 + 0.2 });
        });
        ground(d, 160, { at: 1.2 });
        d.path(Array.from({ length: 5 }, (_, k): Pt => [30 + k * 15, 175 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 1.3 });
        d.circle([160, 160], 18, { stroke: 3, at: 1.4 });
        d.rect([240, 160], [290, 215], { stroke: 2.5, dash: true, at: 1.5 });
        d.path(Array.from({ length: 5 }, (_, k): Pt => [242 + k * 12, 200 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 1.6 });
      },
      ['kerala', 'rajasthan', 'well'],
    ),
    step(
      'roof',
      bi('Today most homes keep a tank on the roof. It is called an overhead tank. A pipe brings the water down to the taps.', 'आज ज़्यादातर घरों की छत पर टंकी होती है। इसे overhead tank कहते हैं। पाइप पानी को नीचे नलों तक लाता है।'),
      d => {
        ground(d, G);
        const roof = house(d, 130, 140, 110);
        pic(d, 'tank', [roof[0] + 30, roof[1] - 26], 24, 0.4);
        pipe(d, [[roof[0] + 50, roof[1] - 20], [roof[0] + 80, roof[1] - 20], [roof[0] + 80, 150], [roof[0] + 92, 150]], 0.8);
        pic(d, 'tap', [roof[0] + 108, 152], 16, 1);
        d.text([260, 60], 'overhead', { size: 16, role: 'accent', at: 1.2 });
      },
      ['roof', 'water', 'tap'],
      q(bi('Where is an overhead tank kept?', 'overhead tank कहाँ रखी जाती है?'), [w('on the roof'), w('under the ground'), w('in the kitchen')], 0, bi('Overhead means above our heads: on the roof.', 'overhead = सिर के ऊपर, यानी छत पर।')),
    ),
  ],
};

const punjabTanks: Lesson = {
  id: 'c5-english-ch6-punjab-tanks',
  section: 'read',
  title: bi('The tanks of Punjab', 'पंजाब की टंकियाँ'),
  steps: [
    step(
      'shapes',
      bi('In the villages of Punjab, water tanks come in surprising shapes: a giant football, a flower, an aeroplane, a rooster.', 'पंजाब के गाँवों में टंकियाँ अनोखे आकार की होती हैं: बड़ी फ़ुटबॉल, फूल, हवाई जहाज़, मुर्गा।'),
      d => {
        ground(d, G);
        (['football', 'sunflower', 'aeroplane', 'hen'] as const).forEach((shape, i) => {
          const x = 42 + i * 79;
          const roof = house(d, x, 64, 70, i * 0.2);
          pic(d, shape, [x, roof[1] - 26], shape === 'aeroplane' ? 30 : 22, i * 0.2 + 0.3);
        });
      },
      ['punjab', 'football', 'flower', 'aeroplane'],
    ),
    step(
      'owner',
      bi('A tank tells us about the family. A farmer may choose a tractor tank. A football fan may choose a football.', 'टंकी परिवार के बारे में बताती है। किसान ट्रैक्टर जैसी टंकी चुन सकता है। फ़ुटबॉल का शौकीन फ़ुटबॉल जैसी।'),
      d => {
        ground(d, G);
        const roof = house(d, 90, 110, 80);
        pic(d, 'tractor', [90, roof[1] - 30], 30, 0.4);
        front(d, { at: [190, G], height: 90, look: 'adult', start: 0.8 });
        d.text([190, 225], 'farmer', { size: 15, at: 1 });
        arrow(d, [175, 120], [145, 100], { at: 1.1 });
        say(d, [260, 70], ['I love', 'my tractor!'], [205, 110], { at: 1.3 });
      },
      ['farmer', 'tractor'],
    ),
    step(
      'made',
      bi('How a tank is made: 1. steel rods make the frame, 2. concrete gives it shape, 3. it is set on the roof.', 'टंकी कैसे बनती है: 1. लोहे की छड़ों से ढाँचा, 2. कंक्रीट से आकार, 3. फिर छत पर लगाना।'),
      d => {
        [-20, -10, 0, 10, 20].forEach((dx, i) => d.line([60 + dx, 140], [60 + dx * 0.6, 70], { stroke: 2, at: i * 0.05 }));
        [80, 105, 130].forEach((y, i) => d.line([38, y], [82, y], { stroke: 2, at: 0.3 + i * 0.05 }));
        pic(d, 'football', [160, 105], 34, 0.7);
        ground(d, G, { at: 1 });
        const roof = house(d, 260, 70, 70, 1.1);
        pic(d, 'football', [260, roof[1] - 22], 20, 1.3);
        numbers(d, [[60, 170], [160, 170], [210, 120]], 0.2, 0.6);
      },
      ['steel', 'cement', 'roof'],
      q(bi('What makes the frame of the tank?', 'टंकी का ढाँचा किससे बनता है?'), [w('steel rods'), w('wood'), w('plastic')], 0, bi('Steel rods first, then concrete.', 'पहले लोहे की छड़ें, फिर कंक्रीट।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c5-english-ch6-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'unique',
      bi('unique: one of a kind, not like any other. Each Punjab tank is unique. overhead: above our heads.', 'unique = अपनी तरह का अकेला। पंजाब की हर टंकी unique है। overhead = सिर के ऊपर।'),
      d => {
        [50, 110, 170].forEach((x, i) => pic(d, 'tank', [x, 100], 22, i * 0.1));
        pic(d, 'aeroplane', [255, 100], 36, 0.5);
        d.circle([255, 100], 44, { role: 'accent', stroke: 3, dash: true, at: 0.8 });
        d.text([255, 175], 'unique', { size: 17, role: 'accent', at: 1 });
      },
      ['aeroplane'],
    ),
    step(
      'conservation',
      bi('conservation: saving something so it is not wasted. concrete: cement, sand, stones and water mixed; it sets hard.', 'conservation = बचाना, ताकि बर्बाद न हो। concrete = सीमेंट, रेत, पत्थर और पानी का मिश्रण; सूखकर सख़्त होता है।'),
      d => {
        pic(d, 'tap', [70, 70], 30);
        cross(d, [100, 120], 0.4, 10);
        d.text([80, 170], 'conservation', { size: 15, at: 0.6 });
        (['cement', 'sand', 'stones', 'water'] as const).forEach((t, i) => d.text([240, 45 + i * 24], t, { size: 14, at: 0.8 + i * 0.15 }));
        arrow(d, [240, 140], [240, 160], { at: 1.4 });
        d.rect([205, 165], [275, 190], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 1.5 });
        d.text([240, 215], 'concrete', { size: 15, at: 1.6 });
      },
      ['water', 'cement', 'waste'],
    ),
    step(
      'heritage',
      bi('culture: the way a group of people live, dress, eat and celebrate. heritage: what we get from people who lived before us.', 'culture = लोगों के रहने, पहनने, खाने और त्योहार मनाने का तरीका। heritage = पुरखों से मिली विरासत।'),
      d => {
        [40, 90, 140].forEach((x, i) => front(d, { at: [x, 150], height: 80, look: i === 1 ? 'woman' : 'adult', pose: 'wave', start: i * 0.15 }));
        d.text([90, 185], 'culture', { size: 16, at: 0.6 });
        for (let i = 0; i < 4; i++) {
          d.rect([200 + i * 10, 80 + i * 16], [300 - i * 10, 150], { stroke: 2.5, at: 0.8 + i * 0.1 });
        }
        d.text([250, 185], 'heritage', { size: 16, at: 1.3 });
      },
      ['culture'],
      q(bi('What does unique mean?', 'unique का क्या मतलब है?'), [w('one of a kind'), w('very old'), w('full of water')], 0, bi('No other is just like it.', 'उसके जैसा कोई और नहीं।')),
    ),
  ],
};

const catchRain: Lesson = {
  id: 'c5-english-ch6-catch-rain',
  section: 'think',
  title: bi('Other ways to store water', 'पानी जमा करने के और तरीके'),
  steps: [
    step(
      'ways',
      bi('We store water in buckets, bottles, pots, wells and ponds.', 'हम पानी बाल्टी, बोतल, घड़े, कुएँ और तालाब में जमा करते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'bucket', [45, 170], 22);
        pic(d, 'bottle', [105, 170], 22, 0.2);
        pic(d, 'pot', [165, 172], 22, 0.4);
        d.rect([210, 160], [250, 200], { stroke: 3, at: 0.6 });
        d.line([205, 140], [255, 140], { stroke: 3, at: 0.6 });
        [210, 250].forEach(x => d.line([x, 140], [x, 160], { stroke: 2.5, at: 0.6 }));
        d.path(Array.from({ length: 5 }, (_, k): Pt => [265 + k * 10, 196 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 0.8 });
        ['bucket', 'bottle', 'pot', 'well', 'pond'].forEach((t, i) => d.text([45 + i * 60, 225], t, { size: 13, at: 0.2 + i * 0.2 }));
      },
      ['bucket', 'bottle', 'well'],
    ),
    step(
      'harvest',
      bi('Rainwater harvesting: rain falls on the roof, flows down a pipe and is stored in a tank to use later.', 'वर्षा जल संचयन: बारिश छत पर गिरती है, पाइप से नीचे बहती है और बाद के लिए टंकी में जमा होती है।'),
      d => {
        thing(d, 'cloud', { at: [90, 30], size: 30 });
        thing(d, 'rain', { at: [90, 42], size: 28, start: 0.2 });
        ground(d, G, { at: 0.3 });
        const roof = house(d, 110, 120, 100, 0.3);
        pipe(d, [[roof[0] + 60, roof[1]], [roof[0] + 80, roof[1]], [roof[0] + 80, 160], [roof[0] + 110, 160]], 0.7);
        d.rect([roof[0] + 110, 140], [roof[0] + 170, G], { stroke: 3, at: 1 });
        d.path(Array.from({ length: 5 }, (_, k): Pt => [roof[0] + 114 + k * 13, 175 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 1.2 });
        arrow(d, [roof[0] + 80, 110], [roof[0] + 80, 150], { at: 1.1 });
      },
      ['rain', 'roof', 'water'],
      q(bi('In rainwater harvesting, where is the rain stored?', 'वर्षा जल संचयन में बारिश कहाँ जमा होती है?'), [w('in a tank'), w('on the road'), w('in the sky')], 0, bi('A pipe takes roof water to a tank.', 'पाइप छत का पानी टंकी तक ले जाता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn.

const contractions: Lesson = {
  id: 'c5-english-ch6-contractions',
  section: 'learn',
  title: bi('Short forms: don’t, can’t', 'छोटे रूप: don’t, can’t'),
  steps: [
    step(
      'how',
      bi('Two words can join into a short form. A letter drops out, and an apostrophe (’) takes its place: do not becomes don’t.', 'दो शब्द मिलकर छोटा रूप बनते हैं। एक अक्षर हटता है और उसकी जगह apostrophe (’) आता है: do not से don’t।'),
      d => {
        tiles(d, [90, 60], 'do', { tile: 28 });
        tiles(d, [205, 60], 'not', { tile: 28, mark: [1], at: 0.2 });
        arrow(d, [160, 90], [160, 125], { at: 0.8 });
        tiles(d, [160, 160], 'don’t', { tile: 28, mark: [3], at: 1 });
        d.text([250, 215], '’ = missing o', { size: 15, role: 'accent', at: 1.5 });
      },
      ['stop'],
    ),
    step(
      'more',
      bi('More short forms: is not, isn’t; are not, aren’t; cannot, can’t; could not, couldn’t; did not, didn’t.', 'और छोटे रूप: isn’t, aren’t, can’t, couldn’t, didn’t।'),
      d => {
        CONTRACTIONS.slice(1).forEach(([long, short], i) => {
          const y = 40 + i * 38;
          d.text([140, y], long, { size: 18, anchor: 'end', at: i * 0.25 });
          arrow(d, [150, y - 6], [185, y - 6], { at: i * 0.25 + 0.1 });
          d.text([195, y], short, { size: 18, anchor: 'start', role: 'accent', at: i * 0.25 + 0.15 });
        });
      },
      ['stop'],
      q(bi('What is the short form of did not?', 'did not का छोटा रूप क्या है?'), [w('didn’t'), w('don’t'), w('dint')], 0, bi('did + n’t: the o of not drops out.', 'not का o हटता है: didn’t।')),
    ),
  ],
};

const exclamations: Lesson = {
  id: 'c5-english-ch6-exclamations',
  section: 'learn',
  title: bi('Wow! Hurrah! Oh!', 'विस्मयादिबोधक: Wow! Hurrah! Oh!'),
  steps: [
    step(
      'mark',
      bi('An exclamatory sentence shows a strong feeling. It ends with an exclamation mark (!). What a tank! That is so clever!', 'विस्मयादिबोधक वाक्य तेज़ भाव दिखाता है। उसके अंत में ! आता है। What a tank! That is so clever!'),
      d => {
        ground(d, G);
        const roof = house(d, 90, 100, 80);
        pic(d, 'aeroplane', [90, roof[1] - 24], 32, 0.3);
        front(d, { at: [220, G], height: 90, look: 'girl', pose: 'armsUp', start: 0.6 });
        say(d, [220, 40], 'What a tank!', [222, 92], { at: 1 });
        d.text([290, 160], '!', { size: 40, role: 'accent', at: 1.3 });
      },
      ['wonder'],
    ),
    step(
      'feelings',
      bi('Wow! shows wonder. Hurrah! shows joy. Oh no! shows sadness. The face and the ! tell the feeling.', 'Wow! = आश्चर्य। Hurrah! = खुशी। Oh no! = दुख। चेहरा और ! भाव बताते हैं।'),
      d => {
        ([['wonder', 'Wow!'], ['joy', 'Hurrah!'], ['sad', 'Oh no!']] as const).forEach(([kind, word], i) => {
          face(d, [60 + i * 100, 90], kind, i * 0.5);
          d.text([60 + i * 100, 150], word, { size: 18, role: 'accent', at: i * 0.5 + 0.3 });
          d.text([60 + i * 100, 175], kind, { size: 14, at: i * 0.5 + 0.4 });
        });
      },
      ['happy', 'sad', 'wonder'],
      q(bi('Which sentence is exclamatory?', 'कौन-सा वाक्य विस्मयादिबोधक है?'), [w('Hurrah! We won!'), w('We won the match.'), w('Did we win?')], 0, bi('It shows strong joy and ends with !', 'तेज़ खुशी है और अंत में ! है।')),
    ),
  ],
};

const families: Lesson = {
  id: 'c5-english-ch6-families',
  section: 'learn',
  title: bi('Animal families', 'जानवरों के परिवार'),
  steps: [
    step(
      'wild',
      bi('A lion and a lioness have a cub. A tiger and a tigress also have a cub.', 'शेर (lion) और शेरनी (lioness) का बच्चा cub है। बाघ (tiger) और बाघिन (tigress) का बच्चा भी cub है।'),
      d => {
        ['father', 'mother', 'young'].forEach((t, i) => d.text([70 + i * 95, 40], t, { size: 14, role: 'accent', at: i * 0.1 }));
        FAMILIES.slice(0, 2).forEach((row, r) => row.forEach((name, i) => card(d, [70 + i * 95, 90 + r * 60], name, { size: 16, w: 88, at: 0.4 + r * 0.5 + i * 0.1 })));
      },
      ['lion', 'cub'],
    ),
    step(
      'farm',
      bi('On a farm: a rooster, a hen and a chick; a bull, a cow and a calf; a stallion, a mare and a foal.', 'खेत पर: rooster, hen, chick; bull, cow, calf; stallion, mare, foal।'),
      d => {
        FAMILIES.slice(2).forEach((row, r) => {
          const y = 45 + r * 65;
          row.forEach((name, i) => d.text([60 + i * 80, y + 6], name, { size: 16, at: r * 0.5 + i * 0.1 }));
          pic(d, ['hen', 'cow', 'horse'][r] ?? 'hen', [285, y], 18, r * 0.5 + 0.3);
        });
      },
      ['hen', 'cow', 'calf', 'horse'],
      q(bi('What is a young cow called?', 'गाय का बच्चा क्या कहलाता है?'), [w('calf'), w('foal'), w('cub')], 0, bi('bull, cow, calf.', 'bull, cow, calf।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Speak, read and write.

const saveWater: Lesson = {
  id: 'c5-english-ch6-save-water',
  section: 'speak',
  title: bi('Stop wasting water', 'पानी की बर्बादी रोको'),
  steps: [
    step(
      'mug',
      bi('Brushing teeth with the tap running wastes a lot of water. Use a mug instead.', 'नल खुला छोड़कर दाँत ब्रश करने से बहुत पानी बर्बाद होता है। उसकी जगह मग इस्तेमाल करो।'),
      d => {
        pic(d, 'tap', [80, 70], 34);
        [0, 1, 2, 3].forEach(i => d.line([94, 100 + i * 18], [94, 110 + i * 18], { role: 'primary', stroke: 3, at: 0.3 + i * 0.1 }));
        cross(d, [80, 190], 0.8, 14);
        pic(d, 'mug', [240, 110], 30, 1);
        tick(d, [240, 190], 1.3, 14);
      },
      ['tap', 'waste', 'mug'],
    ),
    step(
      'more',
      bi('Turn taps off tightly, get leaks fixed, take a bucket bath and water plants in the evening.', 'नल कसकर बंद करो, टपकते नल ठीक कराओ, बाल्टी से नहाओ और शाम को पौधों को पानी दो।'),
      d => {
        pic(d, 'tap', [60, 60], 24);
        d.text([60, 120], 'turn off', { size: 14, at: 0.3 });
        pic(d, 'bucket', [160, 70], 26, 0.5);
        d.text([160, 120], 'bucket bath', { size: 14, at: 0.7 });
        thing(d, 'plant', { at: [255, 100], size: 30, start: 0.9 });
        d.text([255, 120], 'evening', { size: 14, at: 1 });
        card(d, [160, 180], 'Save every drop!', { size: 17, at: 1.3 });
      },
      ['bucket', 'bath', 'drop'],
      q(bi('Which habit saves water?', 'कौन-सी आदत पानी बचाती है?'), [w('using a mug to brush'), w('leaving the tap on'), w('washing a car daily')], 0, bi('A mug holds just what you need.', 'मग में उतना ही पानी जितना ज़रूरी।')),
    ),
  ],
};

const suma: Lesson = {
  id: 'c5-english-ch6-suma',
  section: 'speak',
  title: bi('A day without water', 'बिना पानी का एक दिन'),
  steps: [
    step(
      'dry',
      bi('One hot morning, Suma turns on the tap. Nothing comes out! There is no water in the whole area today.', 'एक गर्म सुबह Suma नल खोलती है। कुछ नहीं निकलता! आज पूरे इलाके में पानी नहीं है।'),
      d => {
        pic(d, 'tap', [90, 70], 34);
        front(d, { at: [200, G], height: 100, look: 'girl', pose: 'armsUp', start: 0.4 });
        say(d, [240, 40], 'No water?', [214, 92], { at: 0.9 });
        d.text([90, 140], 'empty', { size: 16, role: 'accent', at: 1.1 });
      },
      ['tap', 'water'],
    ),
    step(
      'hard',
      bi('She cannot brush, wash or bathe. People buy bottles of water and wait for a water tanker. Everyone is worried.', 'वह ब्रश, मुँह धोना या नहाना नहीं कर पाती। लोग पानी की बोतलें खरीदते हैं और टैंकर का इंतज़ार करते हैं।'),
      d => {
        ground(d, G);
        d.rect([170, 130], [290, 180], { stroke: 3, fill: 'tint', fillOpacity: 1 });
        d.rect([140, 145], [170, 180], { stroke: 3 });
        [180, 270].forEach(x => d.circle([x - 0, 188], 12, { stroke: 3 }));
        d.text([230, 160], 'tanker', { size: 14, at: 0.2 });
        [50, 85, 120].forEach((x, i) => front(d, { at: [x, G], height: 70, look: i === 1 ? 'woman' : 'adult', start: 0.4 + i * 0.1 }));
        pic(d, 'bottle', [85, 100], 14, 0.9);
      },
      ['bottle', 'water'],
    ),
    step(
      'promise',
      bi('In the evening the water comes back. Suma promises never to waste water. Her school holds a Water Conservation Week.', 'शाम को पानी लौट आता है। Suma वादा करती है कि कभी पानी बर्बाद नहीं करेगी। स्कूल में जल संरक्षण सप्ताह होता है।'),
      d => {
        ground(d, G);
        front(d, { at: [70, G], height: 100, look: 'girl', pose: 'wave' });
        d.rect([130, 40], [290, 150], { stroke: 3, at: 0.4 });
        d.text([210, 75], 'Save Every', { size: 17, role: 'accent', at: 0.6 });
        d.text([210, 100], 'Drop', { size: 17, role: 'accent', at: 0.7 });
        thing(d, 'drop', { at: [210, 125], size: 12, start: 0.8 });
        thing(d, 'plant', { at: [250, G], size: 30, start: 1 });
      },
      ['water', 'tree'],
      q(bi('What did Suma ask her parents to set up?', 'Suma ने माता-पिता से क्या लगवाने को कहा?'), [w('rainwater harvesting'), w('a swimming pool'), w('a new tap')], 0, bi('It catches rain to use later.', 'इससे बारिश का पानी बाद के लिए जमा होता है।')),
    ),
  ],
};

const endings: Lesson = {
  id: 'c5-english-ch6-endings',
  section: 'write',
  title: bi('Words ending in er, or, at', 'er, or, at पर खत्म होने वाले शब्द'),
  steps: ENDINGS.map(([ending, words], k) =>
    step(
      ending,
      bi(`These words end in ${ending}: ${words.join(', ')}.`, `इन शब्दों के अंत में ${ending} है: ${words.join(', ')}।`),
      d => {
        words.forEach((word, i) => markedWord(d, [80 + (i % 2) * 160, 70 + Math.floor(i / 2) * 60], word, word.length - ending.length, word.length, { size: 24, at: i * 0.3 }));
        card(d, [160, 200], `___${ending}`, { size: 20, at: 1.4 });
      },
      [['water', 'farmer'], ['stop'], ['bat', 'mat']][k],
      k === 2 ? q(bi('Which word ends in at?', 'कौन-सा शब्द at पर खत्म होता है?'), [w('door'), w('flat'), w('water')], 1, bi('fl-at ends in at.', 'flat के अंत में at है।')) : undefined,
    ),
  ),
};

const crow: Lesson = {
  id: 'c5-english-ch6-crow',
  section: 'explore',
  title: bi('The thirsty crow', 'प्यासा कौआ'),
  steps: [
    step(
      'low',
      bi('A thirsty crow finds a pot. The water is too low for its beak to reach.', 'एक प्यासे कौए को घड़ा मिलता है। पानी इतना नीचे है कि चोंच नहीं पहुँचती।'),
      d => {
        ground(d, G);
        pot(d);
        d.path(Array.from({ length: 6 }, (_, k): Pt => [114 + k * 18, 182 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 0.3 });
        pic(d, 'crow', [160, 54], 16, 0.5, { facing: 'left' });
        arrow(d, [270, 150], [215, 180], { at: 0.8 });
        d.text([270, 140], 'too low', { size: 15, role: 'accent', at: 1 });
      },
      ['thirsty', 'water'],
    ),
    step(
      'stones',
      bi('It drops stones in one by one. The water rises to the top, and the crow drinks. A clever idea!', 'वह एक-एक कर पत्थर डालता है। पानी ऊपर आ जाता है और कौआ पीता है। चतुर उपाय!'),
      d => {
        ground(d, G);
        pot(d);
        stones().forEach((p, i) => d.circle(p, 6, { stroke: 2, at: i * 0.03 }));
        d.path(Array.from({ length: 3 }, (_, k): Pt => [148 + k * 12, 84 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 1.1 });
        pic(d, 'crow', [170, 54], 16, 1.3, { facing: 'left' });
        tick(d, [270, 80], 1.6);
      },
      ['stone', 'drink'],
      q(bi('How did the crow get the water?', 'कौए ने पानी कैसे पाया?'), [w('It dropped stones in.'), w('It broke the pot.'), w('It waited for rain.')], 0, bi('The stones pushed the water up.', 'पत्थरों ने पानी ऊपर धकेला।')),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 5,
  subject: 'english',
  number: 6,
  topicId: 'class5.english.6',
  title: chapterTitle(5, 'english', 6),
  sections: [
    { id: 'read', title: bi('Let us Read: What a Tank!', 'पढ़ें: What a Tank!'), ref: '6' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '6' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '6' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '6' },
    { id: 'speak', title: bi('Speak and read: saving water', 'बोलें और पढ़ें: पानी बचाना'), ref: '6' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '6' },
    { id: 'explore', title: bi('Let us Explore', 'जानें'), ref: '6' },
  ],
  lessons: [storing, punjabTanks, newWords, catchRain, contractions, exclamations, families, saveWater, suma, endings, crow],
};
