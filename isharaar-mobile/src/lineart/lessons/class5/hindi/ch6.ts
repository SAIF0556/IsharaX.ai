/**
 * Picture lessons for Class 5 Hindi, chapter 6: The Clever Painter (चतुर चित्रकार). Book: Veena, ehve106.pdf.
 * The poem by रामनरेश त्रिपाठी retold in our own words (a painter alone in the forest meets a lion, offers to paint
 * him, asks him to turn round and slips away in a boat), then whether the painter was a coward or clever, the
 * painter and the lion compared, practice, the poem’s idioms, words for coming and going, pronouns, word pairs
 * with matching endings, the poet’s mango and tree puzzle, the Japanese folk tale of the two frogs who climbed a
 * hill to see each other’s city, and keeping a forest safe.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch6-`. Test: __tests__/lineart/class5/hindi/chapter6.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { boat, city, easel, lion, mango, uprightFrog, wave } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { akshars, arrow, b, blocks, bubble, card, cross, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** What happens in the poem, in order. */
export const STORY_EVENTS = [
  b('a lion comes up to the painter', 'चित्रकार के पास शेर आ जाता है'),
  b('the painter offers to paint him', 'चित्रकार शेर का चित्र बनाने को कहता है'),
  b('the lion turns his back', 'शेर पीठ फेरकर बैठ जाता है'),
  b('the painter slips off to a boat', 'चित्रकार चुपके से नाव तक पहुँचता है'),
  b('the lion calls him a coward', 'शेर उसे डरपोक कहता है'),
  b('the painter tells him to practise', 'चित्रकार उसे अभ्यास करने को कहता है'),
] as const;

/** The idioms in the poem, with their meanings (our own wording). */
export const IDIOMS = [
  { phrase: 'होश उड़ना', en: 'to be badly scared', hi: 'बहुत डर जाना' },
  { phrase: 'जोश न रहना', en: 'to lose all interest', hi: 'उत्साह खत्म हो जाना' },
  { phrase: 'जी भर के साँस लेना', en: 'to breathe with relief', hi: 'राहत की साँस लेना' },
  { phrase: 'धोखा खाना', en: 'to be tricked', hi: 'छले जाना' },
] as const;

/** Three ways of moving in the poem: how each verb says someone came or went. */
export const MOVES = [
  { verb: 'आ गया', how: b('suddenly', 'अचानक') },
  { verb: 'खिसका', how: b('quietly, unseen', 'चुपके से') },
  { verb: 'निकल गया', how: b('fast, far away', 'तेज़ी से दूर') },
] as const;

/** Verbs for coming and for going. */
export const COME_VERBS = ['आना', 'पहुँचना', 'दाखिल होना', 'प्रवेश करना', 'उपस्थित होना'] as const;
export const GO_VERBS = ['निकल पड़ना', 'रवाना होना', 'उड़ना', 'फिसलना', 'खिसकना'] as const;

/** Qualities from the book’s comparison table that clearly fit each one (the unclear ones are left out). */
export const PAINTER_QUALITIES = ['बुद्धिमान', 'चतुर', 'साहसी'] as const;
export const LION_QUALITIES = ['शक्तिशाली', 'डरावना', 'भोला'] as const;

/** Skills that grow with practice. */
export const PRACTICE_SKILLS = [
  b('drawing', 'चित्र बनाना'),
  b('writing', 'लिखना'),
  b('swimming', 'तैरना'),
  b('cycling', 'साइकिल चलाना'),
  b('dancing', 'नाचना'),
  b('playing music', 'संगीत बजाना'),
] as const;

/** A noun sentence and the same sentence with a pronoun (our own sentences). */
export const PRONOUN_SWAPS = [
  { noun: 'चित्रकार ने ब्रश उठाया।', pronoun: 'उसने ब्रश उठाया।' },
  { noun: 'शेर ने आँखें मूँद लीं।', pronoun: 'उसने आँखें मूँद लीं।' },
  { noun: 'चित्रकार और शेर जंगल में मिले।', pronoun: 'वे जंगल में मिले।' },
  { noun: 'मैंने चित्रकार को नाव में देखा।', pronoun: 'मैंने उसे नाव में देखा।' },
] as const;
export const PRONOUNS = ['वह', 'उसने', 'उसे', 'वे', 'उन्होंने'] as const;

/** Pairs of line-end words in the poem whose endings look the same. */
export const RHYMES = [
  ['चित्र', 'मित्र'],
  ['होश', 'जोश'],
  ['बाँस', 'साँस'],
  ['शेर', 'देर'],
  ['दूर', 'चूर'],
  ['पास', 'अभ्यास'],
] as const;

/**
 * The part of a word that a matching ending shares: the vowel sign on the second-last akshar plus the last akshar
 * (चित्र → ि + त्र). Consonants, the virama and full vowels are dropped from the second-last akshar.
 */
export function rhymeTail(word: string): string {
  const a = akshars(word);
  const prev = a[a.length - 2] ?? '';
  return prev.replace(/[\u0905-\u0914\u0915-\u0939\u094D]/g, '') + (a[a.length - 1] ?? '');
}

/** The twelve trees hidden in the poet’s puzzle verse (book answer, page 71). */
export const TREES = ['आम', 'पीपल', 'नीम', 'शीशम', 'जामुन', 'बबूल', 'कटहल', 'महुआ', 'बेल', 'इमली', 'बरगद', 'कदंब'] as const;

/** Our own words with a tree hidden inside them. */
export const HIDDEN = [
  { word: 'आमदनी', tree: 'आम' },
  { word: 'बेलन', tree: 'बेल' },
  { word: 'शीशमहल', tree: 'शीशम' },
] as const;

/** Which akshars of `word` spell `tree` (empty if it is not there). */
export function hiddenAt(word: string, tree: string): number[] {
  const a = akshars(word);
  const t = akshars(tree);
  for (let i = 0; i + t.length <= a.length; i++) {
    if (a.slice(i, i + t.length).join('') === t.join('')) return t.map((_, k) => i + k);
  }
  return [];
}

/** Mangoes taken in all when the first person takes 1 and each next person takes double. */
export const mangoes = (people: number): number => 2 ** people - 1;
/** The poet’s puzzle has 14 names; the book’s answer is 16383 mangoes. */
export const POET_PEOPLE = 14;
export const POET_MANGOES = 16383;

/** The two frogs of the folk tale: where each lives and where it sets off to. */
export const FROGS = [
  { from: 'ओसाका', home: b('a ditch', 'गड्ढा'), to: 'क्योटो' },
  { from: 'क्योटो', home: b('a river', 'नदी'), to: 'ओसाका' },
] as const;

/** The folk tale, in order. */
export const FROG_EVENTS = [
  b('both frogs want to see the world', 'दोनों मेंढक दुनिया देखना चाहते हैं'),
  b('they meet halfway on the road', 'रास्ते के बीच में दोनों मिलते हैं'),
  b('they rest in a rock’s shade', 'वे चट्टान की छाया में सुस्ताते हैं'),
  b('they stand up on a hilltop', 'वे पहाड़ी पर खड़े हो जाते हैं'),
  b('each sees his own city and goes home', 'अपना शहर देखकर दोनों लौट जाते हैं'),
] as const;

/** Keeping a forest safe: what to do and what not to do. */
export const FOREST_CARE = [
  b('plant trees', 'पेड़ लगाओ'),
  b('keep water clean', 'पानी साफ़ रखो'),
  b('use a dustbin', 'कूड़ेदान में कचरा डालो'),
  b('let animals be', 'जानवरों को न सताओ'),
] as const;
export const FOREST_HARM = [
  b('cutting trees', 'पेड़ काटना'),
  b('hunting', 'शिकार करना'),
  b('lighting fires', 'आग लगाना'),
  b('leaving plastic', 'प्लास्टिक फेंकना'),
] as const;

// ---------------------------------------------------------------------------------------------------
// Scene helpers.

const G = 196;

/** A lion standing (or sitting) on the line `y`, `size` half-wide. */
function lionAt(d: Draw, x: number, o: { sit?: boolean; shut?: boolean; flip?: boolean } = {}, size = 45, start = d.t, y = G): void {
  glyph(d, lion(o), { at: [x, y - 0.85 * size], size, start });
}

/** Two rows of waves from `x0` to `x1` at height `y`. */
function water(d: Draw, x0: number, x1: number, y: number, start = d.t): void {
  const turns = Math.max(1, Math.round((x1 - x0) / 40));
  d.path(wave([x0, y], [x1, y], 3, turns), { role: 'primary', stroke: 2.5, at: start });
  d.path(wave([x0 + 10, y + 12], [x1, y + 12], 3, turns), { role: 'primary', stroke: 2.5, at: start + 0.05 });
}

/** A circle drawn by a learner: `k` is how wobbly it is (0 is round). */
function wobbly(d: Draw, c: Pt, r: number, k: number, start = d.t): void {
  const pts: Pt[] = Array.from({ length: 33 }, (_, i) => {
    const a = (i / 32) * 2 * Math.PI;
    const rr = r * (1 + k * Math.sin(3 * a + 0.7) + k * 0.6 * Math.sin(5 * a));
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)];
  });
  d.path(pts, { stroke: 2.5, at: start });
}

/** The painter at his easel in the forest: easel at x 160, painter at x 95. */
function studio(d: Draw, pic: 'none' | 'hills' | 'lion', pose: 'hold' | 'say' | 'point' | 'armsUp' = 'hold'): number {
  ground(d);
  glyph(d, easel(pic), { at: [160, G], size: 45, standing: true });
  const n = d.items.length;
  person(d, { at: [95, G], pose, look: 'adult', height: 100, start: 0.2, holding: pose === 'hold' ? 'brush' : undefined });
  return n;
}

/** The hill of the folk tale with a city at each side. */
function hillWithCities(d: Draw): void {
  d.poly([[60, G], [160, 112], [260, G]], { stroke: 2.5, fill: 'tint' });
  d.line([0, G], [320, G], { role: 'grid' });
  glyph(d, city, { at: [30, G], size: 26, standing: true, start: 0.1 });
  glyph(d, city, { at: [290, G], size: 26, standing: true, start: 0.1 });
  lab(d, [30, 134], hi('ओसाका'), { size: 13, at: 0.2 });
  lab(d, [290, 134], hi('क्योटो'), { size: 13, at: 0.2 });
}

/** Two frogs standing up on the hilltop, holding each other. */
function frogPair(d: Draw, start = 0.4): void {
  glyph(d, uprightFrog(false), { at: [142, 82], size: 30, start });
  glyph(d, uprightFrog(true), { at: [178, 82], size: 30, start: start + 0.05 });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const painter: Lesson = {
  id: 'c5-hindi-ch6-painter',
  section: 'poem',
  title: b('A painter in the forest', 'जंगल में चित्रकार'),
  steps: [
    step(
      'quiet',
      b('A painter sits all alone in a quiet, lonely spot, painting rivers, hills and trees.', 'एक चित्रकार अकेला एक सुनसान जगह पर बैठा नदी, पहाड़ और पेड़ों का चित्र बना रहा है।'),
      d => {
        studio(d, 'hills');
        thing(d, 'mountain', { at: [236, G], size: 32, start: 0.4 });
        thing(d, 'tree', { at: [292, G], size: 26, start: 0.5 });
        lab(d, [160, 52], hi('सुनसान जगह'), { size: 16, at: 0.6 });
      },
      ['artist', 'alone', 'quiet', 'draw'],
    ),
    step(
      'lion',
      b('Suddenly a lion appears. The poet calls him a friend of यमराज, the god of death: that is how dangerous he is.', 'तभी अचानक एक शेर आ पहुँचता है। कवि उसे यमराज का मित्र कहता है, यानी वह जान भी ले सकता है।'),
      d => {
        studio(d, 'hills');
        const n = d.items.length;
        lionAt(d, 255, { flip: true }, 45, 0.4);
        labelAbove(d, n, hi('शेर'), { size: 16 });
      },
      ['lion', 'dangerous', 'forest'],
      {
        question: b('Who is called the friend of यमराज?', 'यमराज का मित्र किसे कहा गया है?'),
        options: [b('the lion', 'शेर'), b('the painter', 'चित्रकार'), b('a boatman', 'नाविक')],
        answer: 0,
        why: b('The lion can kill, so the poet calls him death’s friend.', 'शेर जान ले सकता है, इसलिए कवि उसे यमराज का मित्र कहता है।'),
      },
    ),
  ],
};

const fear: Lesson = {
  id: 'c5-hindi-ch6-fear',
  section: 'poem',
  title: b('Fear, then courage', 'डर, फिर हिम्मत'),
  steps: [
    step(
      'fright',
      b('The painter is so scared that his wits fly away. He no longer cares about rivers or trees.', 'चित्रकार इतना डर जाता है कि उसके होश उड़ जाते हैं। अब नदी-पेड़ बनाने में उसका मन ही नहीं लगता।'),
      d => {
        studio(d, 'hills', 'armsUp');
        lionAt(d, 255, { flip: true }, 45, 0.3);
        lab(d, [160, 52], hi('होश उड़ गए!'), { size: 16, at: 0.6 });
      },
      ['fear', 'lion'],
    ),
    step(
      'courage',
      b('Then, seeing the lion stand silent, he finds a little courage and says: please sit, I will paint a fine picture of you.', 'फिर शेर को चुपचाप देखकर उसमें थोड़ी हिम्मत आती है। वह कहता है: बैठिए, मैं आपका सुंदर चित्र बना दूँ।'),
      d => {
        studio(d, 'none', 'say');
        lionAt(d, 255, { flip: true }, 45, 0.3);
        bubble(d, [150, 40], 150, 32, hi('बैठिए, चित्र बना दूँ'), [104, 84], { at: 0.5, size: 14 });
      },
      ['calm', 'idea', 'sit'],
      {
        question: b('Why did the painter offer to paint the lion?', 'चित्रकार ने शेर का चित्र बनाने की बात क्यों कही?'),
        options: [b('to save his own life', 'अपनी जान बचाने के लिए'), b('to sell the picture', 'चित्र बेचने के लिए'), b('the lion asked him to', 'शेर ने कहा था')],
        answer: 0,
        why: b('It was a trick to keep the lion busy.', 'यह शेर को उलझाए रखने की एक चाल थी।'),
      },
    ),
  ],
};

const trick: Lesson = {
  id: 'c5-hindi-ch6-trick',
  section: 'poem',
  title: b('The trick', 'चाल'),
  steps: [
    step(
      'sit',
      b('The lion squats down, tucking in all his legs, and watches the painter very closely.', 'शेर अपने सारे अंग समेटकर उकड़ूँ बैठ जाता है और बड़े ध्यान से चित्रकार को देखने लगता है।'),
      d => {
        studio(d, 'none');
        lionAt(d, 255, { sit: true, flip: true }, 45, 0.3);
      },
      ['lion', 'sit', 'see'],
    ),
    step(
      'turn',
      b('The painter says: the front is done. Now, chief of the jungle, please turn your face the other way.', 'चित्रकार कहता है: आगे का हिस्सा बन गया। अब, जंगल के सरदार, अपना मुँह दूसरी ओर कर लीजिए।'),
      d => {
        studio(d, 'lion', 'point');
        lionAt(d, 255, { sit: true, flip: true }, 45, 0.3);
        bubble(d, [160, 40], 170, 32, hi('अब मुँह उधर कीजिए'), [104, 84], { at: 0.5, size: 14 });
        d.path(arc([268, 112], 34, 200, 330, 10), { role: 'accent', stroke: 2.5, at: 0.7 });
        arrow(d, [293, 95], [298, 106], { role: 'accent', stroke: 2.5, at: 0.75 });
      },
      ['turn', 'back', 'trick'],
      {
        question: b('Why did the painter ask the lion to turn round?', 'चित्रकार ने शेर को पीठ फेरने को क्यों कहा?'),
        options: [b('so he could run away', 'ताकि वह भाग सके'), b('to paint the lion’s back', 'शेर की पीठ बनाने के लिए'), b('so the lion could rest', 'ताकि शेर आराम करे')],
        answer: 0,
        why: b('With the lion’s back turned, he could slip away unseen.', 'शेर की पीठ फिरते ही वह बिना दिखे खिसक सकता था।'),
      },
    ),
  ],
};

const escape: Lesson = {
  id: 'c5-hindi-ch6-escape',
  section: 'poem',
  title: b('Slipping away', 'चुपके से'),
  steps: [
    step(
      'slip',
      b('The lion sits with his back to the painter. Quietly, like a thief, the painter creeps away.', 'शेर चित्रकार की ओर पीठ करके बैठ जाता है। चित्रकार किसी चोर की तरह दबे पाँव खिसक जाता है।'),
      d => {
        ground(d);
        glyph(d, easel('lion'), { at: [160, G], size: 40, standing: true });
        lionAt(d, 250, { sit: true }, 45, 0.2);
        const n = d.items.length;
        person(d, { at: [60, G], pose: 'walk', look: 'adult', height: 96, facing: 'left', start: 0.4 });
        labelAbove(d, n, hi('चुपके से'), { size: 14 });
      },
      ['quiet', 'escape', 'thief'],
    ),
    step(
      'wait',
      b('Eyes shut, back turned, the lion sits on and on, wondering why it is taking so long.', 'आँखें मूँदे, पीठ फेरे शेर बहुत देर तक बैठा रहता है और सोचता है कि इतनी देर क्यों हो रही है।'),
      d => {
        ground(d);
        glyph(d, easel('lion'), { at: [60, G], size: 38, standing: true });
        lionAt(d, 170, { sit: true, shut: true }, 55, 0.2);
        bubble(d, [250, 50], 110, 32, hi('इतनी देर?'), [196, 86], { at: 0.5, size: 15 });
      },
      ['wait', 'eye', 'shut'],
      {
        question: b('What did the lion do while the painter escaped?', 'चित्रकार के भागते समय शेर क्या कर रहा था?'),
        options: [b('sat with his eyes shut', 'आँखें मूँदे बैठा था'), b('chased the painter', 'चित्रकार का पीछा कर रहा था'), b('ate his dinner', 'खाना खा रहा था')],
        answer: 0,
        why: b('He kept waiting for his picture to be finished.', 'वह अपने चित्र के पूरा होने का इंतज़ार करता रहा।'),
      },
    ),
  ],
};

const lake: Lesson = {
  id: 'c5-hindi-ch6-boat',
  section: 'poem',
  title: b('The boat on the lake', 'झील की नाव'),
  steps: [
    step(
      'boat',
      b('At the edge of a lake lie a boat and a bamboo pole. The painter gets in and breathes freely at last.', 'झील के किनारे एक नाव और एक बाँस रखा है। चित्रकार नाव में बैठकर राहत की साँस लेता है।'),
      d => {
        d.line([0, 150], [60, 150], { stroke: 2.5 });
        water(d, 60, 310, 170);
        person(d, { at: [150, 150], pose: 'push', look: 'adult', height: 70, start: 0.3 });
        glyph(d, boat, { at: [160, 150], size: 60, start: 0.2 });
        d.line([186, 100], [214, 196], { stroke: 3, at: 0.5 });
        lab(d, [270, 222], hi('झील'), { size: 14, at: 0.6 });
      },
      ['boat', 'lake', 'bamboo'],
    ),
    step(
      'away',
      b('He pushes off fast and is soon far away. On the bank, the lion knows he has been tricked and fumes with rage.', 'वह जल्दी-जल्दी नाव चलाकर दूर निकल जाता है। किनारे पर शेर समझ जाता है कि उसे धोखा मिला, और झुँझला उठता है।'),
      d => {
        d.line([0, 170], [100, 170], { stroke: 2.5 });
        water(d, 100, 310, 178);
        const n = d.items.length;
        lionAt(d, 52, {}, 40, 0.2, 170);
        labelAbove(d, n, hi('धोखा!'), { size: 16 });
        person(d, { at: [262, 150], pose: 'push', look: 'adult', height: 36, start: 0.4 });
        glyph(d, boat, { at: [270, 150], size: 32, start: 0.35 });
        arrow(d, [200, 120], [250, 120], { role: 'accent', stroke: 2.5, at: 0.6 });
      },
      ['far', 'fast', 'trick'],
      {
        question: b('How did the painter save himself from the lion?', 'चित्रकार ने शेर से अपनी जान कैसे बचाई?'),
        options: [b('by patience and cleverness', 'धैर्य और चतुराई से'), b('by fighting him', 'लड़ाई करके'), b('by shouting', 'चिल्लाकर')],
        answer: 0,
        why: b('He stayed calm and used a clever trick.', 'उसने शांत रहकर एक चतुर चाल चली।'),
      },
    ),
  ],
};

const ending: Lesson = {
  id: 'c5-hindi-ch6-ending',
  section: 'poem',
  title: b('The last words', 'आखिरी बातें'),
  steps: [
    step(
      'call',
      b('The lion growls: stop the boat! At least take your pen and paper, you coward!', 'शेर खिसियाकर कहता है: नाव रोको! अपनी कलम और कागज़ तो लेते जाओ, डरपोक कहीं के!'),
      d => {
        d.line([0, G], [180, G], { stroke: 2.5 });
        water(d, 180, 310, 186);
        lionAt(d, 80, {}, 45, 0.1);
        thing(d, 'paper', { at: [138, 184], size: 12, start: 0.3 });
        thing(d, 'pencil', { at: [164, 190], size: 10, start: 0.35 });
        bubble(d, [100, 50], 110, 32, hi('नाव रोको!'), [100, 126], { at: 0.4, size: 15 });
        glyph(d, boat, { at: [272, 150], size: 30, start: 0.5 });
      },
      ['pen', 'paper', 'fear'],
    ),
    step(
      'reply',
      b('The painter calls back at once: keep them yourself, and practise painting here in the jungle.', 'चित्रकार तुरंत जवाब देता है: इन्हें आप ही रखिए, और जंगल में चित्र बनाने का अभ्यास कीजिए।'),
      d => {
        d.line([0, G], [140, G], { stroke: 2.5 });
        water(d, 140, 310, 186);
        lionAt(d, 60, {}, 36, 0.1);
        thing(d, 'paper', { at: [118, 186], size: 10, start: 0.2 });
        person(d, { at: [250, 152], pose: 'say', look: 'adult', height: 50, facing: 'left', start: 0.3 });
        glyph(d, boat, { at: [256, 152], size: 40, start: 0.3 });
        bubble(d, [210, 44], 140, 32, hi('अभ्यास कीजिए!'), [248, 92], { at: 0.5, size: 15 });
      },
      ['practice', 'art', 'draw'],
      {
        question: b('What did the painter tell the lion to do?', 'चित्रकार ने शेर को क्या करने को कहा?'),
        options: [b('practise painting', 'चित्रकला का अभ्यास'), b('chase the boat', 'नाव का पीछा'), b('go to sleep', 'सो जाना')],
        answer: 0,
        why: b('A cheeky last word: keep the pen and practise!', 'एक चतुराई भरा जवाब: कलम रखो और अभ्यास करो!'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Think about it.

const clever: Lesson = {
  id: 'c5-hindi-ch6-clever',
  section: 'think',
  title: b('Coward or clever?', 'कायर या चतुर?'),
  steps: [
    step(
      'weigh',
      b('The lion called him a coward. But he did not panic; he made a plan. Escaping danger with a plan is clever, not cowardly.', 'शेर ने उसे डरपोक कहा। पर वह घबराया नहीं, उसने योजना बनाई। सोच-समझकर खतरे से बचना चतुराई है, कायरता नहीं।'),
      d => {
        lab(d, [100, 50], b('the lion says', 'शेर कहता है'), { size: 13 });
        lab(d, [220, 50], b('we say', 'हम कहते हैं'), { size: 13, at: 0.4 });
        card(d, [100, 90], 100, 40, hi('कायर'), { size: 18, at: 0.1 });
        card(d, [220, 90], 100, 40, hi('चतुर'), { size: 18, mark: true, at: 0.5 });
        cross(d, [100, 140], 10, { at: 0.3 });
        tick(d, [220, 140], 12, { at: 0.7 });
      },
      ['clever', 'fear', 'idea'],
    ),
    step(
      'mind',
      b('Patience and a cool head saved him. Anger or panic would not have.', 'धैर्य और ठंडे दिमाग ने उसे बचाया। गुस्सा या घबराहट उसे नहीं बचा पाते।'),
      d => {
        card(d, [100, 80], 110, 40, hi('धैर्य'), { size: 17, mark: true });
        card(d, [100, 150], 110, 40, hi('चतुराई'), { size: 17, mark: true, at: 0.2 });
        tick(d, [30, 80], 9, { at: 0.3 });
        tick(d, [30, 150], 9, { at: 0.35 });
        card(d, [230, 80], 110, 40, hi('गुस्सा'), { size: 17, at: 0.5 });
        card(d, [230, 150], 110, 40, hi('घबराहट'), { size: 17, at: 0.6 });
        cross(d, [302, 80], 8, { at: 0.7 });
        cross(d, [302, 150], 8, { at: 0.75 });
      },
      ['patience', 'calm', 'clever'],
      {
        question: b('What helped the painter most?', 'चित्रकार के सबसे ज़्यादा काम क्या आया?'),
        options: [b('a cool head', 'ठंडा दिमाग'), b('strong arms', 'मज़बूत बाँहें'), b('a loud voice', 'तेज़ आवाज़')],
        answer: 0,
        why: b('He thought calmly and found a way out.', 'उसने शांत रहकर बचने का रास्ता निकाला।'),
      },
    ),
  ],
};

const compare: Lesson = {
  id: 'c5-hindi-ch6-compare',
  section: 'think',
  title: b('Painter and lion', 'चित्रकार और शेर'),
  steps: [
    step(
      'painter',
      b('The painter: बुद्धिमान (wise), चतुर (clever) and साहसी (brave enough to talk to a lion).', 'चित्रकार: बुद्धिमान, चतुर, और इतना साहसी कि शेर से बात कर सके।'),
      d => {
        PAINTER_QUALITIES.forEach((q, i) => card(d, [100, 60 + i * 56], 140, 42, hi(q), { size: 17, mark: true, at: 0.1 + i * 0.15 }));
        ground(d);
        person(d, { at: [245, G], pose: 'hold', look: 'adult', height: 110, facing: 'left', holding: 'brush', start: 0.6 });
      },
      ['artist', 'clever', 'quality'],
    ),
    step(
      'lion',
      b('The lion: शक्तिशाली (strong), डरावना (frightening), but भोला (easily fooled): he believed the trick.', 'शेर: शक्तिशाली, डरावना, पर भोला: उसने चाल को सच मान लिया।'),
      d => {
        LION_QUALITIES.forEach((q, i) => card(d, [100, 60 + i * 56], 140, 42, hi(q), { size: 17, mark: true, at: 0.1 + i * 0.15 }));
        ground(d);
        lionAt(d, 248, { flip: true }, 48, 0.6);
      },
      ['lion', 'strength', 'compare'],
      {
        question: b('The lion believed the trick. Which word fits him?', 'शेर ने चाल को सच मान लिया। उसके लिए कौन-सा शब्द ठीक है?'),
        options: [hi('भोला'), hi('चतुर'), hi('बुद्धिमान')],
        answer: 0,
        why: b('भोला means simple and easily fooled.', 'भोला यानी सीधा-सादा, जो आसानी से बहक जाए।'),
      },
    ),
  ],
};

const practice: Lesson = {
  id: 'c5-hindi-ch6-practice',
  section: 'think',
  title: b('Practice makes perfect', 'अभ्यास से कुशलता'),
  steps: [
    step(
      'better',
      b('We get better at a skill by doing it again and again. That is अभ्यास (practice).', 'कोई काम बार-बार करने से हम उसमें कुशल हो जाते हैं। इसे अभ्यास कहते हैं।'),
      d => {
        const xsx = xs(3, 96);
        [0.22, 0.1, 0].forEach((k, i) => {
          wobbly(d, [nth(xsx, i), 100], 32, k, 0.1 + i * 0.25);
          lab(d, [nth(xsx, i), 170], hi(`दिन ${[1, 5, 10][i] ?? 1}`), { size: 15, at: 0.15 + i * 0.25 });
        });
        arrow(d, [100, 100], [116, 100], { role: 'accent', stroke: 2.5, at: 0.3 });
        arrow(d, [196, 100], [212, 100], { role: 'accent', stroke: 2.5, at: 0.55 });
        tick(d, [nth(xsx, 2), 44], 10, { at: 0.8 });
      },
      ['practice', 'skill', 'draw'],
    ),
    step(
      'skills',
      b('Drawing, writing, swimming, cycling, dancing and playing music all get better with practice.', 'चित्र बनाना, लिखना, तैरना, साइकिल चलाना, नाचना और संगीत बजाना, सब अभ्यास से निखरते हैं।'),
      d => {
        const cols = xs(3, 98);
        PRACTICE_SKILLS.forEach((s, i) => card(d, [nth(cols, i % 3), 84 + Math.floor(i / 3) * 70], 92, 44, s, { size: 13, mark: i === 0, at: 0.1 + i * 0.1 }));
      },
      ['write', 'swim', 'cycle', 'dance'],
      {
        question: b('What makes us skilled at something?', 'किसी काम में कुशल हम कैसे बनते हैं?'),
        options: [b('doing it again and again', 'उसे बार-बार करके'), b('doing it once', 'उसे एक बार करके'), b('only watching it', 'सिर्फ़ देखकर')],
        answer: 0,
        why: b('Steady practice builds skill.', 'लगातार अभ्यास से कुशलता आती है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work.

const idioms: Lesson = {
  id: 'c5-hindi-ch6-idioms',
  section: 'words',
  title: b('Idioms in the poem', 'कविता के मुहावरे'),
  steps: [
    step(
      'meanings',
      b('Idioms (मुहावरे) mean more than their words. होश उड़ना is to be badly scared; धोखा खाना is to be tricked.', 'मुहावरे अपने शब्दों से ज़्यादा कहते हैं। होश उड़ना यानी बहुत डर जाना; धोखा खाना यानी छले जाना।'),
      d => {
        IDIOMS.forEach((m, i) => {
          const y = 50 + i * 50;
          card(d, [84, y], 144, 40, hi(m.phrase), { size: 15, mark: true, at: 0.1 + i * 0.15 });
          card(d, [238, y], 150, 40, b(m.en, m.hi), { size: 13, at: 0.15 + i * 0.15 });
        });
      },
      ['idioms', 'fear', 'trick'],
    ),
    step(
      'relief',
      b('जी भर के साँस लेना: to breathe freely after a fright, as the painter did in the boat.', 'जी भर के साँस लेना: डर के बाद राहत की साँस लेना, जैसे चित्रकार ने नाव में ली।'),
      d => {
        water(d, 30, 300, 172);
        person(d, { at: [150, 150], pose: 'stand', look: 'adult', height: 64, start: 0.2 });
        glyph(d, boat, { at: [160, 150], size: 64, start: 0.1 });
        bubble(d, [230, 50], 110, 32, hi('बच गया!'), [164, 84], { at: 0.5, size: 15 });
      },
      ['idioms', 'boat', 'calm'],
      {
        question: b('What does “होश उड़ना” mean?', '“होश उड़ना” का अर्थ क्या है?'),
        options: [b('to be badly scared', 'बहुत डर जाना'), b('to fly a kite', 'पतंग उड़ाना'), b('to fall asleep', 'सो जाना')],
        answer: 0,
        why: b('It means a fear so great you cannot think.', 'इतना डर कि कुछ सोचते ही न बने।'),
      },
    ),
  ],
};

const moving: Lesson = {
  id: 'c5-hindi-ch6-moving',
  section: 'words',
  title: b('Words for coming and going', 'आने-जाने के शब्द'),
  steps: [
    step(
      'three',
      b('The poem shows how each one moves: the lion आ गया (came suddenly); the painter खिसका (slipped off) and निकल गया (sped away).', 'कविता बताती है कौन कैसे आया-गया: शेर आ गया (अचानक), चित्रकार खिसका (चुपके से) और निकल गया (तेज़ी से)।'),
      d => {
        MOVES.forEach((m, i) => {
          const y = 56 + i * 64;
          card(d, [76, y], 116, 40, hi(m.verb), { size: 17, mark: true, at: 0.1 + i * 0.25 });
          lab(d, [236, y - 12], m.how, { size: 13, at: 0.15 + i * 0.25 });
        });
        const at = (i: number): number => 0.2 + i * 0.25;
        arrow(d, [176, 56], [296, 56], { role: 'accent', stroke: 3, at: at(0) });
        [[168, 46], [168, 66]].forEach(([x, y]) => d.line([x ?? 0, y ?? 0], [176, 56], { role: 'accent', stroke: 2, at: at(0) }));
        arrow(d, [176, 120], [296, 120], { role: 'accent', stroke: 1.5, dash: true, at: at(1) });
        arrow(d, [176, 184], [300, 184], { role: 'accent', stroke: 4.5, at: at(2) });
        [194, 214].forEach(x => d.line([x - 30, 176], [x - 10, 176], { role: 'accent', stroke: 1.5, at: at(2) }));
      },
      ['come', 'go', 'slip'],
    ),
    step(
      'lists',
      b('More words for coming: पहुँचना, दाखिल होना, प्रवेश करना. For going: रवाना होना, उड़ना, फिसलना.', 'आने के और शब्द: पहुँचना, दाखिल होना, प्रवेश करना। जाने के लिए: रवाना होना, उड़ना, फिसलना।'),
      d => {
        lab(d, [85, 36], b('coming', 'आने के लिए'), { size: 15 });
        lab(d, [235, 36], b('going', 'जाने के लिए'), { size: 15, at: 0.4 });
        COME_VERBS.slice(1).forEach((v, i) => card(d, [85, 70 + i * 42], 130, 34, hi(v), { size: 15, at: 0.1 + i * 0.07 }));
        GO_VERBS.slice(1).forEach((v, i) => card(d, [235, 70 + i * 42], 130, 34, hi(v), { size: 15, mark: v === 'खिसकना', at: 0.45 + i * 0.07 }));
      },
      ['arrive', 'enter', 'leave', 'fly'],
      {
        question: b('Which word means leaving quietly, unseen?', 'चुपचाप, बिना दिखे जाने को कौन-सा शब्द बताता है?'),
        options: [hi('खिसकना'), hi('पहुँचना'), hi('प्रवेश करना')],
        answer: 0,
        why: b('खिसकना is to slip away without anyone knowing.', 'खिसकना यानी बिना किसी को पता लगे हट जाना।'),
      },
    ),
  ],
};

const pronouns: Lesson = {
  id: 'c5-hindi-ch6-pronouns',
  section: 'words',
  title: b('Pronouns', 'सर्वनाम'),
  steps: [
    step(
      'swap',
      b('A pronoun (सर्वनाम) takes the place of a noun, so we need not repeat the name again and again.', 'सर्वनाम संज्ञा की जगह आता है, ताकि नाम बार-बार न दोहराना पड़े।'),
      d => {
        const s = nth(PRONOUN_SWAPS, 0);
        card(d, [160, 70], 250, 42, hi(s.noun), { size: 17 });
        arrow(d, [160, 96], [160, 128], { role: 'accent', stroke: 3, at: 0.4 });
        lab(d, [228, 118], hi('सर्वनाम'), { size: 14, at: 0.4 });
        card(d, [160, 154], 250, 42, hi(s.pronoun), { size: 17, mark: true, at: 0.6 });
      },
      ['pronoun', 'word', 'sentence'],
    ),
    step(
      'both',
      b('For two or more people, use वे or उन्होंने: चित्रकार और शेर जंगल में मिले becomes वे जंगल में मिले.', 'दो या ज़्यादा के लिए वे या उन्होंने: “चित्रकार और शेर जंगल में मिले” बनता है “वे जंगल में मिले”।'),
      d => {
        const s = nth(PRONOUN_SWAPS, 2);
        card(d, [160, 70], 270, 42, hi(s.noun), { size: 17 });
        arrow(d, [160, 96], [160, 128], { role: 'accent', stroke: 3, at: 0.4 });
        card(d, [160, 154], 270, 42, hi(s.pronoun), { size: 17, mark: true, at: 0.6 });
      },
      ['pronoun', 'sentence'],
      {
        question: b('“शेर ने आँखें मूँद लीं।” Put a pronoun in place of शेर.', '“शेर ने आँखें मूँद लीं।” शेर की जगह सर्वनाम लगाओ।'),
        options: [hi('उसने आँखें मूँद लीं।'), hi('मैंने आँखें मूँद लीं।'), hi('तुमने आँखें मूँद लीं।')],
        answer: 0,
        why: b('उसने stands for the one we are talking about.', 'उसने उस एक के लिए है जिसकी बात हो रही है।'),
      },
    ),
  ],
};

/** Three rhyme pairs as akshar blocks, the shared last akshar marked. */
function rhymeRows(d: Draw, pairs: ReadonlyArray<readonly [string, string]>): void {
  pairs.forEach(([a, c], i) => {
    const y = 60 + i * 62;
    blocks(d, [90, y], a, { w: 44, h: 44, size: 22, mark: [akshars(a).length - 1], at: 0.1 + i * 0.2 });
    lab(d, [160, y + 7], '–', { size: 20, at: 0.15 + i * 0.2 });
    blocks(d, [232, y], c, { w: 44, h: 44, size: 22, mark: [akshars(c).length - 1], at: 0.2 + i * 0.2 });
  });
}

const endings: Lesson = {
  id: 'c5-hindi-ch6-endings',
  section: 'words',
  title: b('Matching endings', 'मिलते-जुलते अंत'),
  steps: [
    step(
      'pairs',
      b('The poem’s lines end in pairs of words that end alike: चित्र–मित्र, होश–जोश, बाँस–साँस.', 'कविता की पंक्तियाँ ऐसे जोड़ों पर खत्म होती हैं जिनके अंत एक जैसे हैं: चित्र–मित्र, होश–जोश, बाँस–साँस।'),
      d => rhymeRows(d, RHYMES.slice(0, 3)),
      ['rhyme', 'word', 'same'],
    ),
    step(
      'more',
      b('More pairs: शेर–देर, दूर–चूर, पास–अभ्यास. The matra before the last letter matches too.', 'और जोड़े: शेर–देर, दूर–चूर, पास–अभ्यास। आखिरी अक्षर से पहले की मात्रा भी मिलती है।'),
      d => rhymeRows(d, RHYMES.slice(3)),
      ['rhyme', 'same'],
      {
        question: b('Which word ends the same way as शेर?', 'किस शब्द का अंत शेर जैसा है?'),
        options: [hi('देर'), hi('दूर'), hi('पास')],
        answer: 0,
        why: b('शेर and देर both end in े + र.', 'शेर और देर दोनों के अंत में े और र है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Beyond the poem.

const puzzle: Lesson = {
  id: 'c5-hindi-ch6-puzzle',
  section: 'more',
  title: b('The poet’s puzzle', 'कवि की पहेली'),
  steps: [
    step(
      'double',
      b(`A puzzle by the same poet: each person takes double the one before. With 5 people: 1 + 2 + 4 + 8 + 16 = ${mangoes(5)} mangoes.`, `इसी कवि की एक पहेली: हर व्यक्ति पिछले से दूने आम लेता है। 5 लोग हों तो: 1 + 2 + 4 + 8 + 16 = ${mangoes(5)} आम।`),
      d => {
        [1, 2, 4, 8, 16].forEach((n, row) => {
          const y = 28 + row * 34;
          lab(d, [22, y + 6], String(n), { size: 15, at: 0.1 + row * 0.15 });
          xs(n, 16, 180).forEach((x, k) => glyph(d, mango, { at: [x, y], size: 8, start: 0.1 + row * 0.15 + k * 0.004 }));
        });
        lab(d, [160, 212], `1 + 2 + 4 + 8 + 16 = ${mangoes(5)}`, { size: 16, at: 0.85 });
      },
      ['mango', 'double'],
    ),
    step(
      'trees',
      b('The puzzle’s names hide 12 trees, such as नीम and इमली. Find the tree in these words: आमदनी, बेलन, शीशमहल.', 'पहेली के नामों में 12 पेड़ छिपे हैं, जैसे नीम और इमली। इन शब्दों में पेड़ ढूँढ़ो: आमदनी, बेलन, शीशमहल।'),
      d => {
        HIDDEN.forEach((h, i) => {
          const y = 60 + i * 60;
          blocks(d, [105, y], h.word, { w: 38, h: 40, size: 20, mark: hiddenAt(h.word, h.tree), at: 0.1 + i * 0.25 });
          arrow(d, [208, y], [236, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.25 });
          card(d, [274, y], 64, 40, hi(h.tree), { size: 18, mark: true, at: 0.25 + i * 0.25 });
        });
      },
      ['tree', 'word', 'mango'],
      {
        question: b('Each takes double. If the first takes 1, how many does the fourth take?', 'हर व्यक्ति दूना लेता है। पहला 1 ले तो चौथा कितने लेगा?'),
        options: [hi('8'), hi('4'), hi('6')],
        answer: 0,
        why: b('1, 2, 4, 8: the fourth takes 8.', '1, 2, 4, 8: चौथा 8 लेगा।'),
      },
    ),
  ],
};

const frogs: Lesson = {
  id: 'c5-hindi-ch6-frogs',
  section: 'more',
  title: b('Two frogs set out', 'दो मेंढकों की यात्रा'),
  steps: [
    step(
      'homes',
      b('A Japanese folk tale: one frog lives in a ditch near Osaka, the other in a river near Kyoto.', 'एक जापानी लोककथा: एक मेंढक का घर ओसाका के निकट एक गड्ढे में है, दूसरे का क्योटो के निकट एक नदी में।'),
      d => {
        ground(d);
        glyph(d, city, { at: [55, G], size: 40, standing: true });
        glyph(d, city, { at: [265, G], size: 40, standing: true, start: 0.2 });
        lab(d, [55, 100], hi('ओसाका'), { size: 15, at: 0.1 });
        lab(d, [265, 100], hi('क्योटो'), { size: 15, at: 0.3 });
        animal(d, 'frog', { at: [125, G], scale: 0.8, start: 0.5 });
        animal(d, 'frog', { at: [195, G], scale: 0.8, start: 0.6 });
        lab(d, [125, 220], b('ditch', 'गड्ढा'), { size: 13, at: 0.55 });
        lab(d, [195, 220], b('river', 'नदी'), { size: 13, at: 0.65 });
      },
      ['frog', 'japan', 'city'],
    ),
    step(
      'meet',
      b('Both want to see the world. The Osaka frog sets off for Kyoto, the Kyoto frog for Osaka. They meet halfway on the one road.', 'दोनों दुनिया देखना चाहते हैं। ओसाका वाला क्योटो की ओर चलता है, क्योटो वाला ओसाका की ओर। एक ही रास्ते पर बीच में दोनों मिलते हैं।'),
      d => {
        ground(d);
        glyph(d, city, { at: [30, G], size: 26, standing: true });
        glyph(d, city, { at: [290, G], size: 26, standing: true });
        lab(d, [30, 134], hi('ओसाका'), { size: 13 });
        lab(d, [290, 134], hi('क्योटो'), { size: 13 });
        arrow(d, [70, 120], [130, 120], { role: 'accent', stroke: 2.5, at: 0.3 });
        arrow(d, [250, 120], [190, 120], { role: 'accent', stroke: 2.5, at: 0.3 });
        animal(d, 'frog', { at: [140, G], scale: 0.8, start: 0.5 });
        animal(d, 'frog', { at: [180, G], scale: 0.8, start: 0.5 });
      },
      ['travel', 'journey', 'meet'],
    ),
    step(
      'rest',
      b('Tired, they rest in the shade of a big rock. One sighs: if only we were taller, we could see both cities from a hill.', 'थककर वे एक बड़ी चट्टान की छाया में सुस्ताते हैं। एक कहता है: काश हम लंबे होते, तो पहाड़ से दोनों शहर देख लेते।'),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [270, G], size: 42 });
        d.poly([[170, G], [180, 150], [214, 128], [244, 146], [252, G]], { stroke: 2.5, fill: 'tint', at: 0.1 });
        animal(d, 'frog', { at: [100, G], scale: 0.8, start: 0.3 });
        animal(d, 'frog', { at: [140, G], scale: 0.8, start: 0.35 });
        bubble(d, [110, 90], 160, 32, hi('काश हम लंबे होते!'), [110, 160], { at: 0.6, size: 14 });
      },
      ['rest', 'rock', 'hill'],
      {
        question: b('Where were the two frogs going?', 'दोनों मेंढक कहाँ जा रहे थे?'),
        options: [b('to each other’s city', 'एक-दूसरे के शहर'), b('to the sea', 'समुद्र की ओर'), b('to a pond', 'तालाब की ओर')],
        answer: 0,
        why: b('The Osaka frog went to Kyoto; the Kyoto frog went to Osaka.', 'ओसाका का मेंढक क्योटो चला, क्योटो का ओसाका।'),
      },
    ),
  ],
};

const hilltop: Lesson = {
  id: 'c5-hindi-ch6-hilltop',
  section: 'more',
  title: b('On the hilltop', 'पहाड़ी की चोटी पर'),
  steps: [
    step(
      'stand',
      b('They climb a hill, stand up on two legs and hold each other by the shoulders.', 'वे पहाड़ी पर चढ़कर दो पैरों पर खड़े हो जाते हैं और एक-दूसरे को कंधों से थाम लेते हैं।'),
      d => {
        hillWithCities(d);
        frogPair(d);
      },
      ['climb', 'stand', 'shoulder'],
    ),
    step(
      'wrong',
      b('But they stand the wrong way round: each has his back to the city he wants to see, and looks at his own home.', 'पर वे उलटे खड़े हैं: जिस शहर को देखना है, उसकी ओर पीठ है, और हर मेंढक अपना ही शहर देख रहा है।'),
      d => {
        hillWithCities(d);
        frogPair(d, 0.1);
        d.line([150, 64], [282, 150], { role: 'accent', stroke: 2, dash: true, at: 0.5 });
        d.line([170, 64], [38, 150], { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        lab(d, [100, 40], b('from Kyoto', 'क्योटो वाला'), { size: 13, at: 0.5 });
        lab(d, [220, 40], b('from Osaka', 'ओसाका वाला'), { size: 13, at: 0.6 });
      },
      ['behind', 'see', 'city'],
    ),
    step(
      'home',
      b('This city looks just like mine! each one says. Thinking the trip was a waste, both hop home. Look properly before you decide.', 'दोनों कहते हैं: यह शहर तो बिलकुल मेरे शहर जैसा है! यात्रा बेकार मानकर वे घर लौट जाते हैं। फ़ैसले से पहले ठीक से देखो।'),
      d => {
        ground(d);
        glyph(d, city, { at: [30, G], size: 26, standing: true });
        glyph(d, city, { at: [290, G], size: 26, standing: true });
        lab(d, [30, 134], hi('ओसाका'), { size: 13 });
        lab(d, [290, 134], hi('क्योटो'), { size: 13 });
        animal(d, 'frog', { at: [125, G], scale: 0.8, start: 0.2 });
        animal(d, 'frog', { at: [195, G], scale: 0.8, start: 0.2 });
        arrow(d, [110, 130], [66, 130], { role: 'accent', stroke: 2.5, at: 0.5 });
        arrow(d, [210, 130], [254, 130], { role: 'accent', stroke: 2.5, at: 0.5 });
        lab(d, [160, 60], hi('ओसाका = क्योटो ?'), { size: 18, at: 0.7 });
      },
      ['return', 'decide', 'same'],
      {
        question: b('Why did each frog see only his own city?', 'हर मेंढक को अपना ही शहर क्यों दिखा?'),
        options: [b('they stood the wrong way', 'वे उलटी ओर खड़े थे'), b('it was dark', 'अँधेरा था'), b('the cities were alike', 'दोनों शहर एक जैसे थे')],
        answer: 0,
        why: b('Their backs faced the cities they wanted to see.', 'जिन शहरों को देखना था, उनकी ओर उनकी पीठ थी।'),
      },
    ),
  ],
};

const forest: Lesson = {
  id: 'c5-hindi-ch6-forest',
  section: 'more',
  title: b('Peace in the forest', 'जंगल में शांति'),
  steps: [
    step(
      'friends',
      b('Suppose the lion and the painter become friends and want a happy, safe forest. What could they do?', 'मान लो शेर और चित्रकार दोस्त बन गए और जंगल को सुखी, सुरक्षित रखना चाहते हैं। वे क्या कर सकते हैं?'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [36, G], size: 36 });
        thing(d, 'tree', { at: [292, G], size: 36 });
        person(d, { at: [110, G], pose: 'wave', look: 'adult', height: 96, start: 0.2 });
        lionAt(d, 212, { flip: true }, 40, 0.3);
        lab(d, [160, 50], hi('दोस्त'), { size: 18, at: 0.6 });
      },
      ['friend', 'lion', 'forest'],
    ),
    step(
      'ways',
      b('Plant trees, keep water clean, never leave litter and never harm animals or birds.', 'पेड़ लगाओ, पानी साफ़ रखो, कचरा मत फैलाओ और पशु-पक्षियों को कभी मत सताओ।'),
      d => {
        lab(d, [82, 30], b('do', 'करो'), { size: 15 });
        tick(d, [124, 24], 7);
        lab(d, [236, 30], b('don’t', 'मत करो'), { size: 15, at: 0.5 });
        cross(d, [288, 24], 6, { at: 0.5 });
        FOREST_CARE.forEach((t, i) => card(d, [82, 64 + i * 42], 144, 34, t, { size: 13, mark: true, at: 0.1 + i * 0.08 }));
        FOREST_HARM.forEach((t, i) => card(d, [236, 64 + i * 42], 144, 34, t, { size: 13, at: 0.55 + i * 0.08 }));
      },
      ['protect', 'litter', 'birds', 'water'],
      {
        question: b('Which of these harms the forest?', 'इनमें से क्या जंगल को नुकसान पहुँचाता है?'),
        options: [b('cutting trees', 'पेड़ काटना'), b('planting trees', 'पेड़ लगाना'), b('saving water', 'पानी बचाना')],
        answer: 0,
        why: b('Trees are home and food for animals and birds.', 'पेड़ पशु-पक्षियों का घर और भोजन हैं।'),
      },
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 6,
  topicId: 'class5.hindi.6',
  title: chapterTitle(5, 'hindi', 6),
  sections: [
    { id: 'poem', title: b('The poem: The Clever Painter', 'कविता: चतुर चित्रकार'), ref: '6' },
    { id: 'think', title: b('Think about it', 'सोचो और समझो'), ref: '6' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '6' },
    { id: 'more', title: b('Puzzles, a folk tale and the forest', 'पहेली, लोककथा और जंगल'), ref: '6' },
  ],
  lessons: [painter, fear, trick, escape, lake, ending, clever, compare, practice, idioms, moving, pronouns, endings, puzzle, frogs, hilltop, forest],
};
