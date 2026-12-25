/**
 * Picture lessons for Class 3 English, chapter 7: The Big Laddoo (बड़ा लड्डू), with the Unit 3 opener "Good Food".
 * Book: Santoor, cesa107.pdf. The opener becomes our own "field to chapatti" sequence. The poem is retold, not
 * quoted: small laddoos, children and seas slide together into one big one, and the splash is drawn with the
 * written word (a sound made visual). Float or sink comes from one list (FLOATS), checked in the tests.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { bi, card, draw, markedWord, pic, say, spread, w } from '@/lineart/gen/class3/english/kit';
import type { G3Name } from '@/lineart/gen/class3/english/glyphs';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// Unit opener: from the wheat field to a chapatti.

function wheatField(d: Draw, at: number, n = 9): void {
  ground(d);
  spread(n, 30).forEach((x, i) => draw(d, 'wheat', { at: [x, 196], size: 30, start: at + i * 0.08 }));
}

const fieldToFood: Lesson = {
  id: 'c3-english-ch7-field-to-food',
  section: 'picture',
  title: bi('Good food: from the field to the plate', 'अच्छा खाना: खेत से थाली तक'),
  steps: [
    step('field', bi('Wheat grows in a field. The sun and the rain help it grow tall and golden.', 'खेत में गेहूँ उगता है। धूप और बारिश उसे लंबा और सुनहरा बनाते हैं।'), d => {
      wheatField(d, 0);
      thing(d, 'sun', { at: [280, 40], size: 20, start: 0.8 });
    }, ['sun', 'rain']),
    step('harvest', bi('When the wheat is ripe, the farmer cuts it. This is called harvesting.', 'जब गेहूँ पक जाता है, किसान उसे काटता है। इसे फ़सल कटाई (harvesting) कहते हैं।'), d => {
      ground(d);
      spread(4, 30, 240).forEach((x, i) => draw(d, 'wheat', { at: [x, 196], size: 30, start: i * 0.08 }));
      person(d, { at: [70, 196], pose: 'bend', look: 'adult', height: 120, start: 0.4 });
      d.path([[150, 178], [164, 166], [172, 176], [164, 186]], { role: 'accent', stroke: 3, at: 1 });
      [24, 44].forEach((x, i) => d.line([x - 14, 194], [x + 14, 186], { role: 'accent', stroke: 3, at: 1.2 + i * 0.2 }));
    }, ['farmer', 'harvesting']),
    step('flour', bi('The wheat grains are ground into flour, called atta, in a mill.', 'गेहूँ के दाने चक्की में पीसकर आटा (flour) बनाया जाता है।'), d => {
      d.rect([110, 90], [210, 120], { stroke: 3, fill: 'tint', at: 0 });
      d.rect([110, 122], [210, 152], { stroke: 3, fill: 'tint', at: 0.2 });
      d.line([160, 80], [160, 90], { stroke: 4, at: 0.3 });
      [0, 1, 2, 3, 4].forEach(k => d.circle([150 + k * 5, 50 + k * 6], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.5 + k * 0.1 }));
      d.poly([[120, 200], [160, 170], [200, 200]], { stroke: 3, fill: 'tint', at: 1.2 });
      d.text([160, 226], 'flour (atta)', { size: 15, role: 'accent', at: 1.4 });
      d.text([250, 60], 'grains', { size: 14, at: 0.8 });
    }, ['flour']),
    step(
      'eat',
      bi('At home the family rolls the dough into chapattis. The girl eats a chapatti with dal.', 'घर पर परिवार आटे की लोई बेलकर चपाती बनाता है। लड़की दाल के साथ चपाती खाती है।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'stand', look: 'woman', height: 124, start: 0 });
        draw(d, 'roti', { at: [140, 150], size: 22, start: 0.4 });
        front(d, { at: [230, 196], pose: 'stand', look: 'girl', height: 96, start: 0.8 });
        draw(d, 'roti', { at: [270, 140], size: 16, start: 1.2 });
        thing(d, 'bowl', { at: [290, 170], size: 12, start: 1.4 });
        d.text([236, 226], 'chapatti and dal', { size: 13, role: 'accent', at: 1.6 });
      },
      ['family', 'eat'],
      q(bi('What is wheat made into before we cook chapattis?', 'चपाती बनाने से पहले गेहूँ से क्या बनता है?'), [w('flour'), w('rice'), w('milk')], 0, bi('Wheat grains are ground into flour (atta).', 'गेहूँ पीसकर आटा बनता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The poem, retold: everything joins into one BIG thing.

export const SMALL_LADDOOS = 8;
const ringOf = (n: number, c: Pt, r: number): Pt[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i / n) * 2 * Math.PI), c[1] + r * Math.sin((i / n) * 2 * Math.PI)]);

function sea(d: Draw, at: number, x0 = 150): void {
  [190, 208, 226].forEach((y, i) => d.path(Array.from({ length: 6 }, (_, k) => [x0 + k * 32 + (i % 2) * 8, y + (k % 2 ? 4 : -4)] as Pt), { role: 'primary', stroke: 2, at: at + i * 0.1 }));
}

const bigLaddoo: Lesson = {
  id: 'c3-english-ch7-big-laddoo',
  section: 'poem',
  title: bi('Poem: The Big Laddoo', 'कविता: बड़ा लड्डू'),
  steps: [
    step('laddoos', bi('Imagine every laddoo coming together into a single laddoo. How huge that laddoo would be!', 'सोचो, सारे लड्डू मिलकर एक लड्डू बन जाएँ। वह लड्डू कितना बड़ा होगा!'), d => {
      const c: Pt = [160, 120];
      ringOf(SMALL_LADDOOS, c, 90).forEach((p, i) => draw(d, 'laddoo', { at: p, size: 12, start: i * 0.1, move: { at: 1.2, dur: 1, translate: [c[0] - p[0], c[1] - p[1]] }, hideAt: 2.3 }));
      draw(d, 'laddoo', { at: c, size: 70, start: 2.3 });
      d.text([160, 228], 'one BIG laddoo', { size: 16, role: 'accent', at: 2.6 });
    }, ['big', 'sweet']),
    step('child-sea', bi('Now imagine all the children as one giant child, and all the seas as one giant sea.', 'अब सोचो, सारे बच्चे मिलकर एक बहुत बड़ा बच्चा बन जाएँ, और सारे समुद्र एक बहुत बड़ा समुद्र।'), d => {
      [40, 70, 100].forEach((x, i) => front(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 46, start: i * 0.1, move: { at: 0.8, dur: 0.8, translate: [70 - x, 0] }, hideAt: 1.7 }));
      front(d, { at: [70, 196], pose: 'armsUp', look: 'boy', height: 170, start: 1.7 });
      sea(d, 2.2);
      d.text([240, 170], 'one BIG sea', { size: 15, role: 'accent', at: 2.6 });
    }, ['child', 'sea', 'big']),
    step(
      'splash',
      bi('If the giant child picked up the giant laddoo and threw it into the giant sea... SPLISH-SPLASH!', 'अगर वह बड़ा बच्चा बड़ा लड्डू उठाकर बड़े समुद्र में फेंक दे... छपाक!'),
      d => {
        front(d, { at: [60, 196], pose: 'armsUp', look: 'boy', height: 160, start: 0 });
        sea(d, 0);
        d.line([0, 196], [150, 196], { role: 'grid', stroke: 2, at: 0 });
        draw(d, 'laddoo', { at: [60, 40], size: 22, start: 0.3, move: { at: 0.8, dur: 1.2, translate: [180, 140] }, hideAt: 2 });
        [[-40, -30], [-20, -50], [0, -60], [20, -50], [40, -30]].forEach(([dx, dy], i) => d.line([240, 184], [240 + (dx ?? 0), 184 + (dy ?? 0)], { role: 'primary', stroke: 3, at: 2 + i * 0.05 }));
        d.text([240, 100], 'SPLISH-SPLASH!', { size: 18, role: 'accent', at: 2.2 });
      },
      ['throw', 'sea', 'water'],
      q(bi('What would the big child throw into the big sea?', 'बड़ा बच्चा बड़े समुद्र में क्या फेंकेगा?'), [w('the big laddoo'), w('a big ball'), w('a big boat')], 0, bi('The poem imagines the big laddoo landing in the sea.', 'कविता में बड़ा लड्डू समुद्र में गिरता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us think: round things we can and cannot eat; and how Meena found the laddoo.

export const ROUND: ReadonlyArray<{ name: string; eat: boolean }> = [
  { name: 'laddoo', eat: true },
  { name: 'orange', eat: true },
  { name: 'roti', eat: true },
  { name: 'plum', eat: true },
  { name: 'ball', eat: false },
  { name: 'wheel', eat: false },
  { name: 'coin', eat: false },
  { name: 'clock', eat: false },
];

function roundThing(d: Draw, name: string, c: Pt, at: number): void {
  if (name === 'wheel') {
    d.circle(c, 22, { stroke: 3, at });
    [0, 1, 2].forEach(k => {
      const a = (k * Math.PI) / 3;
      d.line([c[0] - 22 * Math.cos(a), c[1] - 22 * Math.sin(a)], [c[0] + 22 * Math.cos(a), c[1] + 22 * Math.sin(a)], { stroke: 2, at });
    });
  } else if (name === 'coin') {
    d.circle(c, 16, { stroke: 3, at });
    d.text([c[0], c[1] + 6], '1', { size: 16, at });
  } else if (name === 'clock') {
    d.circle(c, 20, { stroke: 3, at });
    d.line(c, [c[0], c[1] - 14], { stroke: 2.5, at });
    d.line(c, [c[0] + 10, c[1]], { stroke: 2.5, at });
  } else if (name === 'ball') {
    thing(d, 'ball', { at: c, size: 20, start: at });
  } else {
    draw(d, name as G3Name, { at: c, size: 22, start: at });
  }
}

function roundRow(d: Draw, eat: boolean): void {
  const list = ROUND.filter(r => r.eat === eat);
  spread(list.length, 72).forEach((x, i) => {
    const r = list[i];
    if (r) {
      roundThing(d, r.name, [x, 100], i * 0.4);
      d.text([x, 156], r.name, { size: 15, at: i * 0.4 + 0.2 });
    }
  });
  d.text([160, 210], eat ? 'round, and we can eat them' : 'round, but we cannot eat them', { size: 15, role: 'accent', at: 1.8 });
}

const roundThings: Lesson = {
  id: 'c3-english-ch7-round-things',
  section: 'think',
  title: bi('Round things', 'गोल चीज़ें'),
  steps: [
    step('eat', bi('A laddoo is round. So are an orange, a roti and a plum. We can eat all of these.', 'लड्डू गोल है। संतरा, रोटी और आलूबुखारा भी गोल हैं। ये सब हम खा सकते हैं।'), d => roundRow(d, true), ['round', 'orange', 'plum', 'eat']),
    step(
      'not-eat',
      bi('A ball, a wheel, a coin and a clock are round too. But we cannot eat them!', 'गेंद, पहिया, सिक्का और घड़ी भी गोल हैं। पर इन्हें हम नहीं खा सकते!'),
      d => roundRow(d, false),
      ['ball', 'clock', 'round'],
      q(bi('Which round thing can we eat?', 'कौन-सी गोल चीज़ खा सकते हैं?'), [w('an orange'), w('a coin'), w('a wheel')], 0, bi('An orange is a fruit. Coins and wheels are not food.', 'संतरा फल है। सिक्का और पहिया खाना नहीं हैं।')),
    ),
  ],
};

function sweetBox(d: Draw, at: number, pickLaddoo = false): void {
  d.rect([90, 120], [230, 190], { stroke: 3, fill: 'tint', at });
  draw(d, 'laddoo', { at: [118, 155], size: 16, start: at + 0.3, move: pickLaddoo ? { at: at + 1.2, dur: 1, translate: [0, -60] } : undefined });
  d.rect([146, 142], [172, 168], { stroke: 2.5, at: at + 0.4 });
  d.path(Array.from({ length: 16 }, (_, i) => [202 + (3 + i * 0.8) * Math.cos(i * 0.9), 155 + (3 + i * 0.8) * Math.sin(i * 0.9)] as Pt), { role: 'accent', stroke: 2, at: at + 0.5 });
}

const byTouch: Lesson = {
  id: 'c3-english-ch7-by-touch',
  section: 'think',
  title: bi('How did Meena know?', 'मीना को कैसे पता चला?'),
  steps: [
    step('gift', bi('Meena and her friend Jithu meet on her birthday. Meena cannot see well. His present is a box full of different sweets.', 'जीतू और मीना दोस्त हैं। मीना ठीक से देख नहीं पाती। उसके जन्मदिन पर जीतू उसे मिठाइयों का डिब्बा देता है।'), d => {
      ground(d);
      front(d, { at: [50, 196], pose: 'stand', look: 'boy', height: 96, start: 0 });
      front(d, { at: [270, 196], pose: 'stand', look: 'girl', height: 96, start: 0.2 });
      sweetBox(d, 0.6);
      d.text([160, 90], 'laddoo, barfi, jalebi', { size: 14, at: 1.2 });
    }, ['friend', 'birthday', 'gift', 'sweets']),
    step('touch', bi('Meena feels each sweet with her fingers. She picks up the round one. "A laddoo! I love laddoos!"', 'मीना उंगलियों से हर मिठाई छूती है। वह गोल वाली उठाती है। "लड्डू! मुझे लड्डू बहुत पसंद हैं!"'), d => {
      ground(d);
      front(d, { at: [270, 196], pose: 'stand', look: 'girl', height: 96, start: 0 });
      sweetBox(d, 0.2, true);
      say(d, [210, 40], ['I love laddoos!'], [250, 80], { at: 2.2, size: 13 });
    }, ['touch', 'sweets']),
    step(
      'how',
      bi('How did she know? She felt its round shape and its bumpy little grains. She could smell it too.', 'उसे कैसे पता चला? उसने उसका गोल आकार और छोटे-छोटे दाने छूकर महसूस किए। उसने उसे सूँघा भी।'),
      d => {
        draw(d, 'laddoo', { at: [100, 110], size: 50, start: 0 });
        card(d, [240, 80], 'round', { size: 16, at: 0.6 });
        card(d, [240, 130], 'bumpy', { size: 16, at: 1 });
        card(d, [240, 180], 'smells sweet', { size: 16, at: 1.4 });
      },
      ['touch', 'smell', 'round'],
      q(bi('How did Meena find the laddoo?', 'मीना ने लड्डू कैसे पहचाना?'), [w('She felt its round shape.'), w('She read a label.'), w('Jithu told her.')], 0, bi('She knew it by touch: round and bumpy.', 'उसने छूकर पहचाना: गोल और दानेदार।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words: about a laddoo; the blends cl, pl, bl; animal pairs.

export const LADDOO_WORDS = ['round', 'sweet', 'yellow', 'soft', 'tasty', 'big'] as const;

const laddooWords: Lesson = {
  id: 'c3-english-ch7-laddoo-words',
  section: 'words',
  title: bi('Words about a laddoo', 'लड्डू के बारे में शब्द'),
  steps: [
    step('words', bi(`A laddoo can be ${LADDOO_WORDS.slice(0, -1).join(', ')} and ${LADDOO_WORDS[LADDOO_WORDS.length - 1]}. These words tell us about it.`, `लड्डू ${LADDOO_WORDS.join(', ')} हो सकता है। ये शब्द उसके बारे में बताते हैं।`), d => {
      draw(d, 'laddoo', { at: [160, 120], size: 46, start: 0 });
      ringOf(LADDOO_WORDS.length, [160, 120], 96).forEach((p, i) => {
        const y = Math.min(226, Math.max(24, p[1] * 0.85 + 18));
        card(d, [p[0], y], LADDOO_WORDS[i] ?? '', { size: 15, role: 'accent', at: 0.5 + i * 0.3 });
      });
    }, ['round', 'sweet', 'yellow', 'soft']),
    step(
      'use',
      bi('Put a word before laddoo: a round laddoo, a sweet laddoo, a big yellow laddoo.', 'laddoo से पहले शब्द लगाओ: a round laddoo, a sweet laddoo, a big yellow laddoo।'),
      d => {
        [['round', 50], ['sweet', 110], ['big yellow', 170]].forEach(([t, y], i) => {
          draw(d, 'laddoo', { at: [70, Number(y)], size: 16, start: i * 0.5 });
          d.text([110, Number(y) + 6], `a ${String(t)} laddoo`, { size: 17, anchor: 'start', at: i * 0.5 + 0.2 });
        });
      },
      ['big', 'yellow'],
      q(bi('Which word does NOT tell about a laddoo?', 'कौन-सा शब्द लड्डू के बारे में नहीं बताता?'), [w('square'), w('round'), w('sweet')], 0, bi('A laddoo is round, not square.', 'लड्डू गोल होता है, चौकोर नहीं।')),
    ),
  ],
};

export const BLENDS: ReadonlyArray<{ word: string; blend: 'pl' | 'cl' | 'bl' }> = [
  { word: 'play', blend: 'pl' },
  { word: 'plum', blend: 'pl' },
  { word: 'cloud', blend: 'cl' },
  { word: 'clock', blend: 'cl' },
  { word: 'blue', blend: 'bl' },
  { word: 'blanket', blend: 'bl' },
];
export const blendOf = (word: string): string => word.slice(0, 2);

function blendPic(d: Draw, word: string, c: Pt, at: number): void {
  if (word === 'play') {
    thing(d, 'ball', { at: c, size: 18, start: at });
  } else if (word === 'cloud') {
    thing(d, 'cloud', { at: c, size: 24, start: at });
  } else if (word === 'clock') {
    roundThing(d, 'clock', c, at);
  } else if (word === 'blue') {
    draw(d, 'crayon', { at: c, size: 22, start: at });
  } else {
    draw(d, word as G3Name, { at: c, size: 22, start: at });
  }
}

const blends: Lesson = {
  id: 'c3-english-ch7-blends',
  section: 'words',
  title: bi('Two letters together: pl, cl, bl', 'दो अक्षर साथ: pl, cl, bl'),
  steps: [
    step('pl-cl', bi('Some words start with two letters said together: pl in play and plum, cl in cloud and clock.', 'कुछ शब्द दो साथ बोले जाने वाले अक्षरों से शुरू होते हैं: play और plum में pl, cloud और clock में cl।'), d => {
      BLENDS.slice(0, 4).forEach((b, i) => {
        const x = 50 + i * 74;
        blendPic(d, b.word, [x, 80], i * 0.5);
        markedWord(d, [x, 150], b.word, [0, 1], { size: 18, at: i * 0.5 + 0.2 });
      });
    }, ['play', 'plum', 'cloud', 'clock']),
    step(
      'bl',
      bi('bl is in blue and blanket. Make sentences: The sky is blue. I sleep under a warm blanket.', 'blue और blanket में bl है। वाक्य बनाओ: The sky is blue. I sleep under a warm blanket.'),
      d => {
        BLENDS.slice(4).forEach((b, i) => {
          const x = 100 + i * 120;
          blendPic(d, b.word, [x, 80], i * 0.5);
          markedWord(d, [x, 150], b.word, [0, 1], { size: 18, at: i * 0.5 + 0.2 });
        });
        d.text([160, 210], 'The sky is blue.', { size: 15, at: 1.4 });
      },
      ['blue', 'blanket'],
      q(bi('Which word starts with bl?', 'कौन-सा शब्द bl से शुरू होता है?'), [w('blanket'), w('clock'), w('plum')], 0, bi('b and l start blanket.', 'blanket की शुरुआत b और l से होती है।')),
    ),
  ],
};

export const ANIMAL_PAIRS: ReadonlyArray<{ he: string; she: string; heG: string; sheG: string }> = [
  { he: 'cock', she: 'hen', heG: 'hen', sheG: 'hen' },
  { he: 'lion', she: 'lioness', heG: 'lion', sheG: 'lioness' },
  { he: 'peacock', she: 'peahen', heG: 'peacock', sheG: 'peahen' },
  { he: 'horse', she: 'mare', heG: 'horse', sheG: 'horse' },
  { he: 'bull', she: 'cow', heG: 'cow', sheG: 'cow' },
  { he: 'drake', she: 'duck', heG: 'duck', sheG: 'duck' },
];

function pairRow(d: Draw, i: number, y: number, at: number): void {
  const p = ANIMAL_PAIRS[i];
  if (!p) {
    return;
  }
  const one = (g: string, x: number, t: number) => {
    if (g === 'hen' || g === 'horse' || g === 'cow') {
      animal(d, g, { at: [x, y + 26], scale: g === 'horse' ? 0.42 : g === 'cow' ? 0.85 : 1.1, start: t });
    } else {
      pic(d, g, [x, y], 20, t);
    }
  };
  one(p.heG, 70, at);
  d.text([130, y + 6], p.he, { size: 16, at: at + 0.2 });
  one(p.sheG, 210, at + 0.4);
  d.text([270, y + 6], p.she, { size: 16, at: at + 0.6 });
}

const animalPairs: Lesson = {
  id: 'c3-english-ch7-animal-pairs',
  section: 'words',
  title: bi('Animal pairs: he and she', 'जानवरों के जोड़े: नर और मादा'),
  steps: [
    step('birds', bi(`Some animals have different names for the male and the female: ${ANIMAL_PAIRS.slice(0, 3).map(p => `${p.he} and ${p.she}`).join(', ')}.`, `कुछ जानवरों के नर और मादा के नाम अलग होते हैं: ${ANIMAL_PAIRS.slice(0, 3).map(p => `${p.he} और ${p.she}`).join(', ')}।`), d => {
      [0, 1, 2].forEach(i => pairRow(d, i, 40 + i * 74, i * 1));
    }, ['cock', 'hen', 'lion', 'peacock']),
    step(
      'farm',
      bi(`More pairs: ${ANIMAL_PAIRS.slice(3).map(p => `${p.he} and ${p.she}`).join(', ')}. The first word is the male.`, `और जोड़े: ${ANIMAL_PAIRS.slice(3).map(p => `${p.he} और ${p.she}`).join(', ')}। पहला शब्द नर है।`),
      d => [3, 4, 5].forEach((i, k) => pairRow(d, i, 40 + k * 74, k * 1)),
      ['horse', 'bull', 'cow', 'duck'],
      q(bi('What is a female horse called?', 'मादा घोड़े को क्या कहते हैं?'), [w('mare'), w('drake'), w('peahen')], 0, bi('A mare is a female horse.', 'mare मादा घोड़ा है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us explore: float or sink.

export const FLOATS: ReadonlyArray<{ thing: string; floats: boolean }> = [
  { thing: 'paper', floats: true },
  { thing: 'stone', floats: false },
  { thing: 'leaf', floats: true },
  { thing: 'pencil', floats: true },
  { thing: 'eraser', floats: false },
  { thing: 'feather', floats: true },
  { thing: 'spoon', floats: false },
];
const TUB = { x1: 30, x2: 290, water: 120, bottom: 214 };
export const restY = (floats: boolean): number => (floats ? TUB.water - 6 : TUB.bottom - 12);

function tub(d: Draw, at: number): void {
  d.path([[TUB.x1, 80], [TUB.x1 + 10, TUB.bottom], [TUB.x2 - 10, TUB.bottom], [TUB.x2, 80]], { stroke: 3, at });
  d.line([TUB.x1 + 3, TUB.water], [TUB.x2 - 3, TUB.water], { role: 'primary', stroke: 2.5, at: at + 0.2 });
}

function dropThing(d: Draw, i: number, x: number, at: number): void {
  const f = FLOATS[i];
  if (!f) {
    return;
  }
  const y = restY(f.floats);
  const mv = { at: at + 0.4, dur: 0.8, translate: [0, y - 40] as Pt };
  const c: Pt = [x, 40];
  if (f.thing === 'paper') {
    d.rect([x - 14, 34], [x + 14, 46], { stroke: 2.5, fill: 'tint', at, move: mv });
  } else if (f.thing === 'stone') {
    d.circle(c, 9, { stroke: 3, fill: 'tint', at, move: mv });
  } else if (f.thing === 'leaf' || f.thing === 'pencil' || f.thing === 'spoon') {
    thing(d, f.thing, { at: c, size: 14, start: at, move: mv });
  } else {
    draw(d, f.thing as G3Name, { at: c, size: 14, start: at, move: mv });
  }
  d.text([x, TUB.bottom + 22], f.thing, { size: 12, at: at + 1.2 });
}

const floatSink: Lesson = {
  id: 'c3-english-ch7-float-sink',
  section: 'explore',
  title: bi('Float or sink?', 'तैरेगा या डूबेगा?'),
  steps: [
    step('four', bi('Fill a tub with water and drop things in, one at a time. Paper, a leaf and a pencil stay on top. A small stone goes down.', 'चीज़ें एक-एक करके पानी के टब में डालो। काग़ज़, पत्ता और पेंसिल तैरते हैं। छोटा पत्थर डूब जाता है।'), d => {
      tub(d, 0);
      spread(4, 62).forEach((x, i) => dropThing(d, i, x, 0.4 + i * 0.8));
    }, ['float', 'sink', 'water', 'stone']),
    step(
      'three',
      bi('An eraser and a spoon sink to the bottom. A feather floats on top. Light things often float.', 'रबड़ और चम्मच तली में डूब जाते हैं। पंख ऊपर तैरता है। हल्की चीज़ें अक्सर तैरती हैं।'),
      d => {
        tub(d, 0);
        spread(3, 80).forEach((x, i) => dropThing(d, 4 + i, x, 0.4 + i * 0.8));
      },
      ['sink', 'float', 'spoon'],
      q(bi('Which one sinks?', 'कौन-सी चीज़ डूबती है?'), [w('a spoon'), w('a feather'), w('a leaf')], 0, bi('A metal spoon is heavy for its size, so it sinks.', 'धातु का चम्मच भारी होता है, इसलिए डूबता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Khichdi and the harvest festival.

export const KHICHDI: ReadonlyArray<readonly [string, string]> = [
  ['Gujarati khichdi', 'Gujarat'],
  ['Pongal', 'Tamil Nadu'],
  ['Bihari khichdi', 'Bihar'],
  ['Bajra khichdi', 'Rajasthan'],
  ['Kichuri', 'West Bengal'],
  ['Bisi bele bhat', 'Karnataka'],
  ['Moong khetchir', 'Kashmir'],
];
export const FESTIVAL_NAMES = ['Sankranti', 'Pongal', 'Lohri', 'Bihu'] as const;

const khichdi: Lesson = {
  id: 'c3-english-ch7-khichdi',
  section: 'festival',
  title: bi('Khichdi and the harvest festival', 'खिचड़ी और फ़सल का त्योहार'),
  steps: [
    step('pot', bi('Khichdi is rice and lentils cooked together in one pot. Some people add vegetables too.', 'खिचड़ी चावल और दाल को एक बर्तन में साथ पकाकर बनती है। कुछ लोग सब्ज़ियाँ भी डालते हैं।'), d => {
      d.path([[90, 110], [100, 190], [220, 190], [230, 110]], { stroke: 3, fill: 'tint', at: 0 });
      d.line([80, 110], [240, 110], { stroke: 4, at: 0 });
      [[120, 140], [150, 150], [180, 138], [200, 160], [135, 170], [170, 172]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 + i * 0.1 }));
      [[128, 156], [162, 132], [190, 176], [210, 140]].forEach(([x, y], i) => d.path([[(x ?? 0) - 5, y ?? 0], [(x ?? 0) + 5, y ?? 0]], { stroke: 3, at: 0.8 + i * 0.1 }));
      // A small key: rice grains are short dashes, lentils are round dots.
      d.path([[30, 55], [40, 55]], { stroke: 3, at: 1 });
      d.text([50, 60], 'rice', { size: 15, anchor: 'start', at: 1 });
      d.circle([226, 55], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.2 });
      d.text([236, 60], 'lentils', { size: 15, anchor: 'start', at: 1.2 });
      d.path([[140, 100], [136, 80], [144, 64]], { role: 'grid', stroke: 2, at: 1.4 });
      d.path([[180, 100], [176, 80], [184, 64]], { role: 'grid', stroke: 2, at: 1.5 });
    }, ['rice', 'lentils']),
    step('harvest', bi('Sankranti is a harvest festival. People thank the Sun for a good harvest, eat khichdi and fly kites.', 'संक्रांति फ़सल का त्योहार है। लोग अच्छी फ़सल के लिए सूर्य का धन्यवाद करते हैं, खिचड़ी खाते हैं और पतंग उड़ाते हैं।'), d => {
      wheatField(d, 0, 6);
      thing(d, 'sun', { at: [60, 50], size: 24, start: 0.6 });
      [[200, 50], [260, 80]].forEach(([x, y], i) => thing(d, 'kite', { at: [x ?? 0, y ?? 0], size: 18, start: 1 + i * 0.3 }));
    }, ['festival', 'harvesting', 'sun', 'kite']),
    step(
      'names',
      bi(`The festival has many names, like ${FESTIVAL_NAMES.join(', ')}. Khichdi has many names too: it is Kichuri in West Bengal.`, `इस त्योहार के कई नाम हैं, जैसे ${FESTIVAL_NAMES.join(', ')}। खिचड़ी के भी कई नाम हैं: पश्चिम बंगाल में किचुरी।`),
      d => {
        KHICHDI.forEach(([dish, state], i) => {
          const y = 28 + i * 30;
          d.text([150, y], dish, { size: 14, anchor: 'end', at: i * 0.3 });
          d.text([170, y], state, { size: 14, anchor: 'start', role: 'accent', at: i * 0.3 + 0.1 });
        });
      },
      ['pongal', 'lohri', 'west bengal', 'tamil nadu'],
      q(bi('What is khichdi made of?', 'खिचड़ी किससे बनती है?'), [w('rice and lentils'), w('wheat and milk'), w('sugar and flour')], 0, bi('Rice and lentils are cooked together.', 'चावल और दाल साथ पकाए जाते हैं।')),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'english',
  number: 7,
  topicId: 'class3.english.7',
  title: chapterTitle(3, 'english', 7),
  sections: [
    { id: 'picture', title: bi('Good food', 'अच्छा खाना'), ref: '7' },
    { id: 'poem', title: bi('Poem: The Big Laddoo', 'कविता: बड़ा लड्डू'), ref: '7' },
    { id: 'think', title: bi('Let us think', 'आओ सोचें'), ref: '7' },
    { id: 'words', title: bi('Words', 'शब्द'), ref: '7' },
    { id: 'explore', title: bi('Float or sink', 'तैरना या डूबना'), ref: '7' },
    { id: 'festival', title: bi('Festival food', 'त्योहार का खाना'), ref: '7' },
  ],
  lessons: [fieldToFood, bigLaddoo, roundThings, byTouch, laddooWords, blends, animalPairs, floatSink, khichdi],
};
