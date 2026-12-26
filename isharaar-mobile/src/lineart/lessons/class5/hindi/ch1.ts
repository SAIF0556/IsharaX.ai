/**
 * Picture lessons for Class 5 Hindi, chapter 1: The Sunbeam (किरन). Book: Veena, ehve101.pdf.
 * The poem by निरंकार देव ‘सेवक’ retold in our own words (a girl talks to the morning sunbeam, who says she never
 * sleeps: at night she goes to wake the children of another world), then day and night on a round earth, hard work
 * and what nature gives, words with the same meaning (समानार्थी), opposite words, saying a thing as a poem, whom
 * you would talk to, and the reading piece पेड़ का जादू.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch1-`. Test: __tests__/lineart/class5/hindi/chapter1.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { childInBed, deskLamp, earthLit, sapling, spaceStation, squirrel, wind, windowFrame } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** What happens in the poem, in order (our own short words). */
export const POEM_EVENTS: Bi[] = [
  b('Kiran plays with the girl all day', 'किरन दिन भर लड़की के साथ खेली'),
  b('In the evening Kiran goes away', 'शाम को किरन चली गई'),
  b('The girl reads fairy tales late', 'लड़की देर तक परी कथाएँ पढ़ती रही'),
  b('Kiran wakes the girl early', 'सुबह किरन जल्दी आ गई'),
];

/** Words with the same meaning (page 4): the word, two words that mean the same, and one that does not. */
export const SYNONYMS = [
  { word: 'नभ', same: ['आकाश', 'अंबर'], odd: 'नभचर', oddMeaning: b('a creature of the sky (a bird)', 'आकाश में उड़ने वाला') },
  { word: 'हवा', same: ['वायु', 'पवन'], odd: 'व्योम', oddMeaning: b('the sky', 'आकाश') },
  { word: 'पेड़', same: ['वृक्ष', 'तरु'], odd: 'विशाल', oddMeaning: b('very big', 'बहुत बड़ा') },
  { word: 'फूल', same: ['कुसुम', 'सुमन'], odd: 'सरिता', oddMeaning: b('a river', 'नदी') },
  { word: 'दुनिया', same: ['संसार', 'विश्व'], odd: 'भूमि', oddMeaning: b('land, the ground', 'धरती, ज़मीन') },
] as const;
/** The book’s own example: other words for शाम. */
export const EVENING_WORDS = ['संध्या', 'साँझ', 'सायं'] as const;
/** Our own extra set, for the sun the poem is about. */
export const SUN_WORDS = ['सूर्य', 'रवि', 'दिनकर'] as const;

export function synonymOf(word: string): (typeof SYNONYMS)[number] {
  const row = SYNONYMS.find(s => s.word === word);
  if (!row) {
    throw new Error(`No synonyms for ${word}`);
  }
  return row;
}

/** Opposite words: the four the book’s fill-in task asks for, then two from the poem. */
export const OPPOSITES = [
  ['आज', 'कल'],
  ['आना', 'जाना'],
  ['सुबह', 'शाम'],
  ['जागना', 'सोना'],
  ['जल्दी', 'देर'],
  ['यहाँ', 'वहाँ'],
] as const;
export function oppositeOf(word: string): string {
  const pair = OPPOSITES.find(p => (p as readonly string[]).includes(word));
  if (!pair) {
    throw new Error(`No opposite for ${word}`);
  }
  return pair[0] === word ? pair[1] : pair[0];
}

/** What nature gives us (page 3), each with the thing we draw for it. */
export const NATURE_GIVES = [
  { hi: 'प्रकाश', en: 'light', draw: 'sun' },
  { hi: 'फल', en: 'fruit', draw: 'apple' },
  { hi: 'फूल', en: 'flowers', draw: 'flower' },
  { hi: 'लकड़ी', en: 'wood', draw: 'tree' },
  { hi: 'वायु', en: 'air', draw: 'wind' },
  { hi: 'पानी', en: 'water', draw: 'drop' },
] as const;

/** The things page 5 offers to talk to. */
export const TALK_TO = ['वृक्ष', 'पानी', 'चाँद', 'पत्ता', 'हवा', 'मिट्टी', 'तितली', 'बादल'] as const;
/** The ones that are up in the sky. */
export const IN_THE_SKY = ['चाँद', 'बादल'] as const;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** Sun rays as dashed gold lines from `from` fanning to `to` points. */
function rays(d: Draw, from: Pt, to: readonly Pt[], at = d.t): void {
  to.forEach((p, i) => d.line(from, p, { role: 'accent', dash: true, stroke: 2.5, at: at + i * 0.1 }));
}

/** A sun half sunk below the ground line `gy` at `x` (evening). */
function setting(d: Draw, x: number, r = 26, at = d.t, gy = G): void {
  d.path(
    Array.from({ length: 13 }, (_, i) => [x + r * Math.cos(Math.PI + (i * Math.PI) / 12), gy + r * Math.sin(Math.PI + (i * Math.PI) / 12)] as Pt),
    { role: 'accent', stroke: 3, at },
  );
  [200, 235, 270, 305, 340].forEach((a, i) => {
    const t = (a * Math.PI) / 180;
    d.line([x + (r + 6) * Math.cos(t), gy + (r + 6) * Math.sin(t)], [x + (r + 16) * Math.cos(t), gy + (r + 16) * Math.sin(t)], { role: 'accent', stroke: 3, at: at + 0.1 * i });
  });
}

/** A dark night sky with a moon and stars over the whole picture. */
function night(d: Draw): void {
  d.rect([30, 24], [290, 194], { role: 'grid', fill: 'ink', fillOpacity: 0.1, stroke: 1.5 });
  thing(d, 'moon', { at: [258, 56], size: 18 });
  ([[200, 44], [226, 84], [290 - 60, 120]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 7, start: 0.2 + i * 0.1 }));
}

/** A word card with two same-meaning cards (ticked) and one that is not (crossed). */
function synonymCards(d: Draw, word: string, same: readonly string[], odd: string, at = 0.4): void {
  card(d, [160, 116], 110, 42, hi(word), { size: 22, mark: true });
  const row = [...same, odd];
  xs(row.length, 92).forEach((x, i) => {
    const w = nth(row, i);
    const t = at + 0.5 + i * 0.5;
    card(d, [x, 176], 82, 36, hi(w), { size: 18, at: t });
    if (i < same.length) {
      tick(d, [x + 30, 150], 8, { at: t + 0.2 });
    } else {
      cross(d, [x + 30, 150], 7, { at: t + 0.2 });
    }
  });
}

/** Two cards joined by a two-way arrow: a word and its opposite. */
function oppositePair(d: Draw, y: number, left: string, right: string, at: number): void {
  card(d, [96, y], 84, 32, hi(left), { size: 18, at });
  card(d, [224, y], 84, 32, hi(right), { size: 18, at: at + 0.3 });
  arrow(d, [146, y], [180, y], { role: 'accent', stroke: 2.5, at: at + 0.2 });
  arrow(d, [174, y], [140, y], { role: 'accent', stroke: 2.5, at: at + 0.2 });
}

/** A small heap of earth (मिट्टी). */
function soil(d: Draw, at: Pt, w: number, start = d.t): void {
  d.path(
    Array.from({ length: 11 }, (_, i) => [at[0] - w / 2 + (i * w) / 10, at[1] - Math.sin((i * Math.PI) / 10) * w * 0.35] as Pt),
    { role: 'ink', stroke: 3, fill: 'tint', at: start },
  );
  d.line([at[0] - w / 2, at[1]], [at[0] + w / 2, at[1]], { stroke: 3, at: start });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const early: Lesson = {
  id: 'c5-hindi-ch1-early',
  section: 'poem',
  title: b('Kiran comes early', 'किरन जल्दी आ गई'),
  steps: [
    step(
      'window',
      b('Morning. A sunbeam (किरन) comes in through the window. The girl is still in bed.', 'सुबह हुई। खिड़की से सूरज की एक किरन अंदर आई। लड़की अभी बिस्तर में ही है।'),
      d => {
        glyph(d, windowFrame, { at: [250, 70], size: 36 });
        thing(d, 'sun', { at: [250, 70], size: 20, start: 0.3 });
        childInBed(d, [40, 190], 150, { at: 0.2 });
        rays(d, [236, 90], [[110, 140], [140, 150], [170, 146]], 0.8);
        lab(d, [250, 130], hi('किरन'), { size: 18, at: 1.2 });
      },
      ['early morning', 'sun', 'window', 'girl'],
    ),
    step(
      'talk',
      b('The girl wakes up and says: Kiran, you are here so early! I have not even left my bed.', 'लड़की जागकर कहती है: किरन, तुम इतनी जल्दी आ गईं! मैं तो अभी बिस्तर से उठी भी नहीं।'),
      d => {
        glyph(d, windowFrame, { at: [250, 70], size: 36 });
        thing(d, 'sun', { at: [250, 70], size: 20 });
        childInBed(d, [40, 190], 150, { awake: true });
        bubble(d, [120, 60], 150, 38, hi('इतनी जल्दी?'), [80, 118], { at: 0.6, size: 18 });
      },
      ['wake', 'early', 'mattress'],
      {
        question: b('Who came early in the morning?', 'सुबह-सुबह कौन जल्दी आ गया?'),
        options: [hi('किरन'), hi('चाँद'), hi('तितली')],
        answer: 0,
        why: b('The sunbeam, Kiran, came in through the window.', 'सूरज की किरन खिड़की से अंदर आ गई।'),
      },
    ),
  ],
};

const play: Lesson = {
  id: 'c5-hindi-ch1-play',
  section: 'poem',
  title: b('Playing till evening', 'शाम तक खेल'),
  steps: [
    step(
      'play',
      b('Yesterday the girl played many games in the sunlight with Kiran, right up to the evening.', 'कल लड़की धूप में किरन के साथ बहुत खेली। उनका खेल शाम तक चलता रहा।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [250, 50], size: 22 });
        rays(d, [234, 66], [[150, 120], [170, 140]], 0.3);
        person(d, { at: [120, G], pose: 'jump', look: 'girl', height: 110, start: 0.4 });
        thing(d, 'ball', { at: [190, 150], size: 12, start: 0.8, move: { at: 1, dur: 1, translate: [30, 26] } });
        lab(d, [60, 48], hi('कल'), { size: 22, at: 0.2 });
      },
      ['yesterday', 'play', 'sun', 'ball'],
    ),
    step(
      'alone',
      b('In the evening Kiran went off to sleep. The girl was left all alone.', 'शाम को किरन सोने चली गई। लड़की अकेली रह गई।'),
      d => {
        ground(d);
        setting(d, 250, 26, 0.2);
        person(d, { at: [110, G], pose: 'stand', look: 'girl', height: 110, start: 0.6 });
        lab(d, [110, 60], hi('अकेली'), { size: 20, at: 1.2 });
        lab(d, [250, 140], hi('शाम'), { size: 18, at: 0.8 });
      },
      ['evening', 'sunset', 'alone'],
      {
        question: b('When did Kiran go away?', 'किरन कब चली गई?'),
        options: [b('in the evening', 'शाम को'), b('in the morning', 'सुबह'), b('at noon', 'दोपहर को')],
        answer: 0,
        why: b('The sun sets in the evening, so Kiran left then.', 'शाम को सूरज ढल जाता है, तभी किरन चली गई।'),
      },
    ),
  ],
};

const late: Lesson = {
  id: 'c5-hindi-ch1-late',
  section: 'poem',
  title: b('A late night', 'देर रात तक'),
  steps: [
    step(
      'awake',
      b('The girl thinks Kiran must have slept well. But she could not fall asleep.', 'लड़की सोचती है कि किरन आराम से सोई होगी। पर उसे खुद नींद नहीं आई।'),
      d => {
        night(d);
        childInBed(d, [50, 186], 150, { awake: true, mood: 0, at: 0.5 });
      },
      ['night', 'sleep'],
    ),
    step(
      'read',
      b('She read fairy tales (परी कथाएँ) for a long time. She went to sleep very late.', 'वह बहुत देर तक परी कथाएँ पढ़ती रही। वह बड़ी देर से सोई।'),
      d => {
        night(d);
        ground(d, 190);
        glyph(d, deskLamp, { at: [76, 150], size: 40, start: 0.2 });
        person(d, { at: [160, 190], pose: 'sit', look: 'girl', height: 110, holding: 'book', start: 0.4 });
        lab(d, [110, 56], hi('परी कथाएँ'), { size: 20, at: 1 });
      },
      ['book', 'late', 'night'],
      {
        question: b('Why did the girl fall asleep late?', 'लड़की को देर से नींद क्यों आई?'),
        options: [b('She was reading.', 'वह पढ़ रही थी।'), b('She was playing.', 'वह खेल रही थी।'), b('She felt very hot.', 'उसे बहुत गरमी लग रही थी।')],
        answer: 0,
        why: b('She kept reading fairy tales till late.', 'वह देर तक परी कथाएँ पढ़ती रही।'),
      },
    ),
  ],
};

const otherWorld: Lesson = {
  id: 'c5-hindi-ch1-other-world',
  section: 'poem',
  title: b('Kiran never sleeps', 'किरन कभी नहीं सोती'),
  steps: [
    step(
      'never',
      b('Kiran answers: when do I ever sleep? I am always on the move.', 'किरन जवाब देती है: मैं सोती ही कब हूँ? मैं तो हमेशा चलती रहती हूँ।'),
      d => {
        thing(d, 'sun', { at: [90, 120], size: 40 });
        bubble(d, [214, 70], 150, 40, hi('मैं कब सोती हूँ?'), [130, 104], { at: 0.6, size: 18 });
      },
      ['sun', 'sleep'],
    ),
    step(
      'go',
      b('When the girl sleeps, Kiran goes to another world (दूसरी दुनिया), on the far side of the earth.', 'जब लड़की सो जाती है, तब किरन धरती के उस पार एक दूसरी दुनिया में जाती है।'),
      d => {
        thing(d, 'sun', { at: [56, 110], size: 26 });
        earthLit(d, [200, 110], 62, 'left', { at: 0.3 });
        lab(d, [168, 206], hi('वहाँ: दिन'), { size: 16, at: 0.8 });
        lab(d, [258, 206], hi('यहाँ: रात'), { size: 16, at: 1.1 });
        rays(d, [86, 110], [[136, 80], [136, 110], [136, 140]], 0.5);
      },
      ['earth', 'day', 'night', 'there'],
    ),
    step(
      'wake',
      b('There Kiran wakes up the children who are still asleep in bed.', 'वहाँ किरन उन बच्चों को जगाती है जो अभी बिस्तर में सोए होते हैं।'),
      d => {
        thing(d, 'sun', { at: [256, 56], size: 22 });
        childInBed(d, [70, 190], 150, { awake: true, at: 0.3 });
        rays(d, [240, 72], [[110, 140], [140, 146]], 0.7);
      },
      ['wake', 'child'],
    ),
    step(
      'back',
      b('When evening comes there, Kiran comes back here again.', 'जब वहाँ शाम हो जाती है, तब किरन फिर यहाँ लौट आती है।'),
      d => {
        card(d, [90, 80], 100, 40, hi('यहाँ'), { size: 20 });
        card(d, [230, 80], 100, 40, hi('वहाँ'), { size: 20, at: 0.3 });
        d.path(Array.from({ length: 13 }, (_, i) => [160 + 70 * Math.cos(Math.PI + (i * Math.PI) / 12), 110 - 40 * Math.sin((i * Math.PI) / 12) + 40] as Pt), { role: 'grid', stroke: 2, at: 0.5 });
        thing(d, 'sun', { at: [90, 150], size: 16, start: 0.5, move: { at: 0.8, dur: 1.2, translate: [140, 0] } });
        arrow(d, [200, 180], [120, 180], { role: 'accent', stroke: 3, at: 2.2 });
        lab(d, [160, 210], b('again and again', 'बार-बार'), { size: 16, at: 2.4 });
      },
      ['there', 'evening'],
      {
        question: b('In the poem, what is Kiran’s main work?', 'कविता में किरन का सबसे खास काम क्या है?'),
        options: [b('waking sleeping children', 'सोते बच्चों को जगाना'), b('putting children to bed', 'बच्चों को सुलाना'), b('reading fairy tales', 'परी कथाएँ पढ़ना')],
        answer: 0,
        why: b('Kiran goes from world to world, waking the children.', 'किरन एक दुनिया से दूसरी में जाकर बच्चों को जगाती है।'),
      },
    ),
  ],
};

const hereThere: Lesson = {
  id: 'c5-hindi-ch1-here-there',
  section: 'poem',
  title: b('यहाँ and वहाँ', 'यहाँ और वहाँ'),
  steps: [
    step(
      'words',
      b('In the poem, यहाँ (here) is the girl’s world. वहाँ (there) is the other world Kiran visits.', 'कविता में यहाँ का मतलब है लड़की की दुनिया। वहाँ का मतलब है वह दूसरी दुनिया, जहाँ किरन जाती है।'),
      d => {
        thing(d, 'house', { at: [86, 150], size: 40 });
        thing(d, 'globe', { at: [234, 110], size: 40, start: 0.5 });
        lab(d, [86, 190], hi('यहाँ'), { size: 22, at: 0.3 });
        lab(d, [234, 190], hi('वहाँ'), { size: 22, at: 0.8 });
      },
      ['there'],
    ),
    step(
      'all-day',
      b('From morning to evening, Kiran stays with the girl. Look at the sun move across the sky.', 'सुबह से शाम तक किरन लड़की के साथ रहती है। देखो, सूरज आकाश में आगे बढ़ता है।'),
      d => {
        ground(d);
        d.path(Array.from({ length: 13 }, (_, i) => [160 + 120 * Math.cos(Math.PI + (i * Math.PI) / 12), 150 - 100 * Math.sin((i * Math.PI) / 12)] as Pt), { role: 'grid', stroke: 1.5, dash: true });
        thing(d, 'sun', { at: [40, 150], size: 16, start: 0.3 });
        thing(d, 'sun', { at: [160, 50], size: 16, start: 0.8 });
        thing(d, 'sun', { at: [280, 150], size: 16, start: 1.3 });
        person(d, { at: [160, G], pose: 'wave', look: 'girl', height: 80, start: 0.2 });
        lab(d, [44, 186], hi('सुबह'), { size: 14, at: 0.4 });
        lab(d, [276, 186], hi('शाम'), { size: 14, at: 1.4 });
      },
      ['morning', 'evening', 'sun'],
      {
        question: b('In “when it is evening there”, what does वहाँ mean?', '“वहाँ शाम हो जाती है” में वहाँ का मतलब क्या है?'),
        options: [b('the other world', 'दूसरी दुनिया'), b('the girl’s home', 'लड़की का घर'), b('the girl’s bed', 'लड़की का बिस्तर')],
        answer: 0,
        why: b('Kiran is telling the girl about the world she goes to.', 'किरन उस दुनिया की बात कर रही है, जहाँ वह जाती है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Day and night (इसे भी जानिए).

const dayNight: Lesson = {
  id: 'c5-hindi-ch1-day-night',
  section: 'know',
  title: b('Why we have day and night', 'दिन और रात क्यों होते हैं'),
  steps: [
    step(
      'round',
      b('Our earth (धरती) is round, like a ball (गेंद).', 'हमारी धरती गेंद की तरह गोल है।'),
      d => {
        thing(d, 'globe', { at: [100, 110], size: 52 });
        thing(d, 'ball', { at: [236, 124], size: 34, start: 0.6 });
        lab(d, [100, 190], hi('धरती'), { size: 20, at: 0.3 });
        lab(d, [236, 190], hi('गेंद'), { size: 20, at: 0.9 });
      },
      ['earth', 'ball', 'globe'],
    ),
    step(
      'spin',
      b('The earth keeps spinning on its axis (धुरी), and it keeps going around the sun.', 'धरती अपनी धुरी पर घूमती रहती है। साथ ही वह सूरज के चारों ओर चक्कर लगाती है।'),
      d => {
        thing(d, 'sun', { at: [160, 116], size: 26 });
        const orbit = Array.from({ length: 33 }, (_, i) => [160 + 118 * Math.cos((i * Math.PI) / 16), 116 + 62 * Math.sin((i * Math.PI) / 16)] as Pt);
        d.path(orbit, { role: 'grid', stroke: 2, dash: true, at: 0.3 });
        d.dot(orbit, { role: 'primary', r: 12, at: 0.6, dur: 4 });
        lab(d, [160, 216], b('around the sun', 'सूरज के चारों ओर'), { size: 16, at: 0.8 });
      },
      ['earth', 'sun'],
    ),
    step(
      'lamp',
      b('Think of a lamp as the sun and a globe as the earth. The lit side has day (दिन). The dark side has night (रात).', 'मान लो बत्ती सूरज है और गोला धरती। जिस भाग पर रोशनी पड़ती है, वहाँ दिन है। अँधेरे भाग में रात है।'),
      d => {
        glyph(d, deskLamp, { at: [60, 120], size: 50 });
        rays(d, [74, 92], [[150, 70], [150, 110], [150, 150]], 0.4);
        earthLit(d, [212, 110], 60, 'left', { at: 0.2 });
        lab(d, [180, 206], hi('दिन'), { size: 18, at: 0.9 });
        lab(d, [244, 206], hi('रात'), { size: 18, at: 1.2 });
      },
      ['lamp', 'light', 'dark', 'day'],
      {
        question: b('Which part of the earth has day?', 'धरती के किस भाग में दिन होता है?'),
        options: [b('the part facing the sun', 'जो भाग सूरज की ओर है'), b('the part away from the sun', 'जो भाग सूरज से दूर है'), b('the whole earth at once', 'पूरी धरती पर एक साथ')],
        answer: 0,
        why: b('Light falls only on the side that faces the sun.', 'रोशनी सिर्फ़ उसी भाग पर पड़ती है, जो सूरज की ओर है।'),
      },
    ),
    step(
      'space',
      b('Sunita Williams is an astronaut of Indian origin. She has lived for months on a space station high above the earth.', 'सुनीता विलियम्स भारतीय मूल की अंतरिक्ष यात्री हैं। वे कई महीने धरती से ऊपर एक अंतरिक्ष स्टेशन में रही हैं।'),
      d => {
        d.path(Array.from({ length: 17 }, (_, i) => [40 + i * 15, 214 - Math.sin((i * Math.PI) / 16) * 40] as Pt), { role: 'primary', stroke: 3 });
        glyph(d, spaceStation, { at: [160, 90], size: 60, start: 0.4 });
        ([[60, 50], [270, 60], [250, 140]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 7, start: 0.6 + i * 0.1 }));
        lab(d, [160, 150], hi('सुनीता विलियम्स'), { size: 18, at: 1 });
      },
      ['astronaut', 'earth'],
      {
        question: b('Where has Sunita Williams lived for months?', 'सुनीता विलियम्स कई महीने कहाँ रही हैं?'),
        options: [b('on a space station', 'अंतरिक्ष स्टेशन में'), b('on the moon', 'चाँद पर'), b('on a ship', 'जहाज़ पर')],
        answer: 0,
        why: b('She is an astronaut, and astronauts stay on a space station.', 'वे अंतरिक्ष यात्री हैं, और अंतरिक्ष यात्री स्टेशन में रहते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Hard work and nature.

const hardWork: Lesson = {
  id: 'c5-hindi-ch1-hard-work',
  section: 'think',
  title: b('Kiran works hard', 'किरन की मेहनत'),
  steps: [
    step(
      'on-time',
      b('Kiran works hard. She comes and goes at a fixed time every single day.', 'किरन बहुत मेहनत करती है। वह हर दिन तय समय पर आती और जाती है।'),
      d => {
        const x = xs(3, 100);
        [150, 60, 150].forEach((y, i) => thing(d, 'sun', { at: [nth(x, i), y], size: 20, start: i * 0.5 }));
        (['सुबह', 'दोपहर', 'शाम'] as const).forEach((w, i) => lab(d, [nth(x, i), 200], hi(w), { size: 18, at: 0.2 + i * 0.5 }));
      },
      ['labour', 'work', 'morning', 'evening'],
    ),
    step(
      'people',
      b('Many people around us work hard too, like a farmer (किसान) and a mother (माँ).', 'हमारे आस-पास भी बहुत लोग मेहनत करते हैं, जैसे किसान और माँ।'),
      d => {
        ground(d);
        let n = d.items.length;
        person(d, { at: [70, G], pose: 'dig', look: 'adult', height: 110 });
        labelAbove(d, n, hi('किसान'));
        n = d.items.length;
        person(d, { at: [250, G], pose: 'hold', look: 'woman', height: 110, holding: 'pot', facing: 'left', start: 0.6 });
        labelAbove(d, n, hi('माँ'));
      },
      ['farmer', 'mother', 'hard', 'work'],
      {
        question: b('Who in the poem comes at the same time every day?', 'कविता में हर दिन एक ही समय पर कौन आता है?'),
        options: [hi('किरन'), hi('परी'), hi('लड़की')],
        answer: 0,
        why: b('Kiran, the sunbeam, comes each morning without fail.', 'सूरज की किरन रोज़ सुबह बिना चूके आती है।'),
      },
    ),
  ],
};

const nature: Lesson = {
  id: 'c5-hindi-ch1-nature',
  section: 'think',
  title: b('What nature gives us', 'प्रकृति हमें क्या देती है'),
  steps: [
    step(
      'gives',
      b('Nature (प्रकृति) gives us light, fruit, flowers, wood, air and water.', 'प्रकृति हमें प्रकाश, फल, फूल, लकड़ी, वायु और पानी देती है।'),
      d => {
        const x = xs(3, 92);
        NATURE_GIVES.forEach((g, i) => {
          const at: Pt = [nth(x, i % 3), i < 3 ? 66 : 150];
          const start = i * 0.3;
          if (g.draw === 'wind') {
            glyph(d, wind, { at, size: 22, start });
          } else if (g.draw === 'tree') {
            thing(d, 'tree', { at: [at[0], at[1] + 22], size: 20, start });
          } else {
            thing(d, g.draw, { at, size: g.draw === 'sun' ? 18 : 20, start });
          }
          lab(d, [at[0], at[1] + 44], hi(g.hi), { size: 16, at: start + 0.2 });
        });
      },
      ['light', 'flower', 'air', 'water'],
    ),
    step(
      'give-back',
      b('What can we do for nature? We can plant trees and never waste water.', 'हम प्रकृति के लिए क्या कर सकते हैं? हम पेड़ लगा सकते हैं और पानी बचा सकते हैं।'),
      d => {
        ground(d);
        person(d, { at: [100, G], pose: 'dig', look: 'boy', height: 100 });
        glyph(d, sapling, { at: [170, 176], size: 24, start: 0.6 });
        thing(d, 'bucket', { at: [240, 176], size: 20, start: 1 });
        tick(d, [276, 130], 12, { at: 1.4 });
      },
      ['tree', 'water'],
      {
        question: b('What can we do for nature?', 'हम प्रकृति के लिए क्या कर सकते हैं?'),
        options: [b('plant trees', 'पेड़ लगाना'), b('cut down trees', 'पेड़ काटना'), b('waste water', 'पानी बहाना')],
        answer: 0,
        why: b('Trees give fruit, shade and clean air.', 'पेड़ फल, छाया और साफ़ हवा देते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work (भाषा की बात).

const sameMeaning: Lesson = {
  id: 'c5-hindi-ch1-same-meaning',
  section: 'words',
  title: b('Words with the same meaning', 'समानार्थी शब्द'),
  steps: [
    step(
      'evening',
      b('शाम has other names: संध्या, साँझ and सायं. Words that mean the same are समानार्थी शब्द.', 'शाम को संध्या, साँझ और सायं भी कहते हैं। एक जैसे अर्थ वाले शब्द समानार्थी शब्द कहलाते हैं।'),
      d => {
        ground(d, 84);
        setting(d, 160, 20, 0, 84);
        card(d, [160, 128], 100, 40, hi('शाम'), { size: 22, mark: true, at: 0.4 });
        xs(3, 92).forEach((x, i) => {
          card(d, [x, 186], 82, 36, hi(nth(EVENING_WORDS, i)), { size: 18, at: 0.8 + i * 0.4 });
          arrow(d, [160, 150], [x, 166], { role: 'grid', stroke: 2, at: 0.8 + i * 0.4 });
        });
      },
      ['evening', 'sunset'],
    ),
    step(
      'sky',
      b('नभ, आकाश and अंबर all mean the sky. But नभचर means a creature that flies in the sky, like a bird.', 'नभ, आकाश और अंबर, तीनों का अर्थ आसमान है। पर नभचर का अर्थ है आकाश में उड़ने वाला, जैसे पक्षी।'),
      d => {
        thing(d, 'cloud', { at: [70, 52], size: 24 });
        animal(d, 'bird', { at: [250, 70], scale: 0.5 });
        const s = synonymOf('नभ');
        synonymCards(d, s.word, s.same, s.odd);
      },
      ['sky', 'cloud'],
    ),
    step(
      'wind',
      b('हवा, वायु and पवन all mean air. व्योम does not: it is another word for the sky.', 'हवा, वायु और पवन का एक ही अर्थ है। व्योम का अर्थ हवा नहीं, आकाश है।'),
      d => {
        glyph(d, wind, { at: [70, 56], size: 26 });
        const s = synonymOf('हवा');
        synonymCards(d, s.word, s.same, s.odd);
      },
      ['air', 'wind'],
    ),
    step(
      'tree',
      b('पेड़, वृक्ष and तरु all mean a tree. विशाल means very big, so it is not one of them.', 'पेड़, वृक्ष और तरु का एक ही अर्थ है। विशाल का अर्थ है बहुत बड़ा, इसलिए वह इनमें नहीं है।'),
      d => {
        thing(d, 'tree', { at: [62, 86], size: 22 });
        const s = synonymOf('पेड़');
        synonymCards(d, s.word, s.same, s.odd);
      },
      ['tree'],
      {
        question: b('Which word means the same as पेड़?', 'कौन-सा शब्द पेड़ का समानार्थी है?'),
        options: [hi('वृक्ष'), hi('विशाल'), hi('व्योम')],
        answer: 0,
        why: b('वृक्ष is another word for a tree.', 'वृक्ष भी पेड़ को ही कहते हैं।'),
      },
    ),
  ],
};

const sameMeaning2: Lesson = {
  id: 'c5-hindi-ch1-same-meaning-2',
  section: 'words',
  title: b('More words with the same meaning', 'और समानार्थी शब्द'),
  steps: [
    step(
      'flower',
      b('फूल, कुसुम and सुमन all mean a flower. सरिता means a river, so it does not belong.', 'फूल, कुसुम और सुमन का एक ही अर्थ है। सरिता का अर्थ नदी है, इसलिए वह अलग है।'),
      d => {
        thing(d, 'flower', { at: [64, 64], size: 22 });
        thing(d, 'river', { at: [262, 60], size: 20, start: 2 });
        const s = synonymOf('फूल');
        synonymCards(d, s.word, s.same, s.odd);
      },
      ['flower', 'river'],
    ),
    step(
      'world',
      b('दुनिया, संसार and विश्व all mean the world. भूमि means land, the ground under us.', 'दुनिया, संसार और विश्व का एक ही अर्थ है। भूमि का अर्थ है धरती, ज़मीन।'),
      d => {
        thing(d, 'globe', { at: [64, 62], size: 24 });
        const s = synonymOf('दुनिया');
        synonymCards(d, s.word, s.same, s.odd);
      },
      ['earth', 'globe'],
    ),
    step(
      'sun',
      b('Kiran comes from the sun. सूरज has same-meaning words too: सूर्य, रवि and दिनकर.', 'किरन सूरज से आती है। सूरज के भी समानार्थी शब्द हैं: सूर्य, रवि और दिनकर।'),
      d => {
        thing(d, 'sun', { at: [64, 60], size: 22 });
        card(d, [160, 116], 110, 42, hi('सूरज'), { size: 22, mark: true });
        xs(3, 92).forEach((x, i) => {
          card(d, [x, 176], 82, 36, hi(nth(SUN_WORDS, i)), { size: 18, at: 0.6 + i * 0.4 });
          arrow(d, [160, 138], [x, 156], { role: 'grid', stroke: 2, at: 0.6 + i * 0.4 });
        });
      },
      ['sun'],
      {
        question: b('Which word does NOT mean फूल?', 'कौन-सा शब्द फूल का समानार्थी नहीं है?'),
        options: [hi('सरिता'), hi('कुसुम'), hi('सुमन')],
        answer: 0,
        why: b('सरिता means a river, not a flower.', 'सरिता का अर्थ नदी है, फूल नहीं।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c5-hindi-ch1-opposites',
  section: 'words',
  title: b('Opposite words', 'विपरीत अर्थ वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('Some words have opposite meanings. Look at the pairs: आज and कल, सुबह and शाम.', 'कुछ शब्दों के अर्थ एक-दूसरे से उलटे होते हैं। जोड़ियाँ देखो: आज और कल, सुबह और शाम।'),
      d => {
        OPPOSITES.slice(0, 4).forEach(([a, z], i) => oppositePair(d, 50 + i * 46, a, z, i * 0.6));
      },
      ['today', 'tomorrow', 'morning', 'evening'],
    ),
    step(
      'poem',
      b('The poem has opposites too: जल्दी (early) and देर (late), यहाँ (here) and वहाँ (there).', 'कविता में भी विपरीत शब्द हैं: जल्दी और देर, यहाँ और वहाँ।'),
      d => {
        OPPOSITES.slice(4).forEach(([a, z], i) => oppositePair(d, 80 + i * 70, a, z, i * 0.8));
      },
      ['early', 'late', 'there'],
    ),
    step(
      'sentence',
      b('Fill the gap with the opposite: Munni sleeps at night and ___ in the morning. The answer is जागती.', 'उलटा शब्द भरो: मुन्नी रात को सोती है और सुबह ___ है। उत्तर है: जागती।'),
      d => {
        thing(d, 'moon', { at: [80, 70], size: 22 });
        thing(d, 'sun', { at: [240, 70], size: 22, start: 0.4 });
        card(d, [80, 140], 90, 36, hi('सोती'), { size: 18, at: 0.6 });
        card(d, [240, 140], 90, 36, hi('जागती'), { size: 18, at: 1.2, mark: true });
        arrow(d, [130, 140], [190, 140], { role: 'accent', stroke: 2.5, at: 1 });
      },
      ['sleep', 'wake'],
      {
        question: b('What is the opposite of जागना?', 'जागना का विपरीत शब्द क्या है?'),
        options: [hi('सोना'), hi('खेलना'), hi('पढ़ना')],
        answer: 0,
        why: b('We wake up in the morning and sleep at night.', 'हम सुबह जागते हैं और रात को सोते हैं।'),
      },
    ),
  ],
};

const poemForm: Lesson = {
  id: 'c5-hindi-ch1-poem-form',
  section: 'words',
  title: b('Saying it like a poem', 'बात को कविता बनाना'),
  steps: [
    step(
      'plain',
      b('We can say a thing in plain words, as we talk: the sun came up and there was light all around.', 'हम कोई बात सीधे ढंग से कह सकते हैं, जैसे बातचीत में: सूरज निकला और चारों ओर रोशनी फैल गई।'),
      d => {
        ground(d, 120);
        thing(d, 'sun', { at: [160, 92], size: 22 });
        card(d, [160, 172], 250, 40, hi('सूरज निकला और रोशनी फैल गई।'), { size: 16, at: 0.6 });
      },
      ['sun', 'light'],
    ),
    step(
      'poem',
      b('A poem says the same thing in a few short lines.', 'कविता वही बात कुछ छोटी पंक्तियों में कहती है।'),
      d => {
        ground(d, 120);
        thing(d, 'sun', { at: [160, 92], size: 22 });
        card(d, [160, 160], 160, 34, hi('सूरज निकला,'), { size: 18, at: 0.4 });
        card(d, [160, 198], 160, 34, hi('हुआ उजाला।'), { size: 18, at: 0.9 });
      },
      ['sun', 'light'],
      {
        question: b('Which one is written like a poem?', 'इनमें से कौन कविता जैसा लिखा है?'),
        options: [hi('सूरज निकला, हुआ उजाला'), hi('सूरज निकला और रोशनी फैल गई')],
        answer: 0,
        why: b('It is short and comes in two small lines.', 'यह छोटा है और दो छोटी पंक्तियों में है।'),
      },
    ),
  ],
};

const talkTo: Lesson = {
  id: 'c5-hindi-ch1-talk-to',
  section: 'words',
  title: b('Whom would you talk to?', 'आप किससे बात करेंगे?'),
  steps: [
    step(
      'sky',
      b('Up high: चाँद (the moon), बादल (a cloud) and हवा (the wind).', 'ऊपर देखो: चाँद, बादल और हवा।'),
      d => {
        const x = xs(3, 96);
        thing(d, 'moon', { at: [nth(x, 0), 100], size: 28 });
        thing(d, 'cloud', { at: [nth(x, 1), 100], size: 32, start: 0.4 });
        glyph(d, wind, { at: [nth(x, 2), 100], size: 32, start: 0.8 });
        (['चाँद', 'बादल', 'हवा'] as const).forEach((w, i) => lab(d, [nth(x, i), 170], hi(w), { size: 20, at: 0.2 + i * 0.4 }));
      },
      ['moon', 'cloud', 'wind'],
    ),
    step(
      'land',
      b('Down below: वृक्ष (a tree), पत्ता (a leaf), मिट्टी (soil), पानी (water) and तितली (a butterfly).', 'नीचे देखो: वृक्ष, पत्ता, मिट्टी, पानी और तितली।'),
      d => {
        const x = xs(5, 58);
        thing(d, 'tree', { at: [nth(x, 0), 140], size: 22 });
        thing(d, 'leaf', { at: [nth(x, 1), 120], size: 20, start: 0.3 });
        soil(d, [nth(x, 2), 140], 46, 0.6);
        thing(d, 'water', { at: [nth(x, 3), 120], size: 22, start: 0.9 });
        animal(d, 'butterfly', { at: [nth(x, 4), 136], scale: 0.8, start: 1.2 });
        (['वृक्ष', 'पत्ता', 'मिट्टी', 'पानी', 'तितली'] as const).forEach((w, i) => lab(d, [nth(x, i), 176], hi(w), { size: 16, at: 0.2 + i * 0.3 }));
      },
      ['tree', 'leaf', 'soil', 'butterfly'],
    ),
    step(
      'choose',
      b('The girl in the poem talks to Kiran. Pick one of these and think: what would you ask it?', 'कविता में लड़की किरन से बात करती है। इनमें से एक को चुनो और सोचो: तुम उससे क्या पूछोगे?'),
      d => {
        ground(d);
        person(d, { at: [90, G], pose: 'point', look: 'girl', height: 110 });
        animal(d, 'butterfly', { at: [230, 130], scale: 1, start: 0.4 });
        bubble(d, [180, 56], 170, 38, hi('तुम कहाँ जा रही हो?'), [110, 100], { at: 0.8, size: 16 });
      },
      ['butterfly', 'dialogue'],
      {
        question: b('Which of these is up in the sky?', 'इनमें से कौन आसमान में होता है?'),
        options: [hi('बादल'), hi('मिट्टी'), hi('पत्ता')],
        answer: 0,
        why: b('Clouds float high up in the sky.', 'बादल ऊपर आसमान में तैरते हैं।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Reading piece: पेड़ का जादू (विनोद कुमार शुक्ल).

const treeMagic: Lesson = {
  id: 'c5-hindi-ch1-tree-magic',
  section: 'reading',
  title: b('The magic of a tree', 'पेड़ का जादू'),
  steps: [
    step(
      'squirrel',
      b('At his aunt’s (बुआ) house, a boy sees a squirrel (गिलहरी) on a tree. He asks her where she bought it. He wants one too.', 'बुआ के घर एक लड़का पेड़ पर गिलहरी देखता है। वह पूछता है कि बुआ ने उसे कहाँ से खरीदा। उसे भी एक चाहिए।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [230, G], size: 70 });
        glyph(d, squirrel, { at: [258, 150], size: 22, start: 0.4 });
        person(d, { at: [90, G], pose: 'point', look: 'boy', height: 100, start: 0.6 });
        bubble(d, [100, 50], 140, 36, hi('कहाँ से खरीदी?'), [96, 82], { at: 1, size: 16 });
      },
      ['aunt', 'squirrel', 'tree'],
    ),
    step(
      'tree',
      b('Bua says: nobody bought it. There is a tree here, so squirrels and birds come on their own.', 'बुआ कहती हैं: इसे किसी ने नहीं खरीदा। यहाँ पेड़ है, इसलिए गिलहरी और चिड़ियाँ अपने आप आती हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [200, G], size: 70 });
        glyph(d, squirrel, { at: [228, 150], size: 22 });
        animal(d, 'bird', { at: [176, 78], scale: 0.4, start: 0.5 });
        animal(d, 'bird', { at: [222, 70], scale: 0.4, start: 0.8 });
        person(d, { at: [70, G], pose: 'say', look: 'woman', height: 110, start: 0.2 });
      },
      ['aunt', 'squirrel', 'tree'],
    ),
    step(
      'shade',
      b('Grow a tree at home. Birds will come, and on a sunny day its shade (छाया) is a cool place to play.', 'घर में पेड़ उगाओ। चिड़िया आएगी, और धूप में उसकी छाया में खेलना अच्छा लगेगा।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 44], size: 18 });
        thing(d, 'tree', { at: [150, G], size: 70 });
        d.path(Array.from({ length: 17 }, (_, i) => [150 + 80 * Math.cos((i * Math.PI) / 8), G - 2 + 8 * Math.sin((i * Math.PI) / 8)] as Pt), { role: 'grid', fill: 'ink', fillOpacity: 0.15, stroke: 1, at: 0.4 });
        person(d, { at: [100, G], pose: 'jump', look: 'girl', height: 70, start: 0.8 });
        person(d, { at: [200, G], pose: 'run', look: 'boy', height: 70, start: 1, facing: 'left' });
        lab(d, [150, 222], hi('छाया'), { size: 16, at: 1.2 });
      },
      ['tree', 'play', 'sun'],
      {
        question: b('Why do squirrels and birds come to Bua’s house?', 'बुआ के घर गिलहरी और चिड़ियाँ क्यों आती हैं?'),
        options: [b('because there is a tree', 'क्योंकि वहाँ पेड़ है'), b('because Bua bought them', 'क्योंकि बुआ ने उन्हें खरीदा'), b('because they are pets', 'क्योंकि वे पालतू हैं')],
        answer: 0,
        why: b('A tree gives them food and a home, so they come by themselves.', 'पेड़ उन्हें खाना और घर देता है, इसलिए वे अपने आप आती हैं।'),
      },
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 1,
  topicId: 'class5.hindi.1',
  title: chapterTitle(5, 'hindi', 1),
  sections: [
    { id: 'poem', title: b('The poem: किरन', 'कविता: किरन'), ref: '1' },
    { id: 'know', title: b('Know this too: day and night', 'इसे भी जानिए: दिन और रात'), ref: '1' },
    { id: 'think', title: b('Think about it', 'सोचिए और समझिए'), ref: '1' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '1' },
    { id: 'reading', title: b('Reading: the magic of a tree', 'पढ़िए: पेड़ का जादू'), ref: '1' },
  ],
  lessons: [early, play, late, otherWorld, hereThere, dayNight, hardWork, nature, sameMeaning, sameMeaning2, opposites, poemForm, talkTo, treeMagic],
};
