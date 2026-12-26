/**
 * Picture lessons for Class 3 Hindi, chapter 4: Baya, Our Bird Queen! (बया हमारी चिड़िया रानी!). Book: Veena,
 * chve104.pdf. The poem by महादेवी वर्मा (its meaning, retold in our own words: the baya builds and hangs its nest,
 * the children promise grain and water, watch over the chicks, and stay with her when they fly away), word games
 * (reversed words, opposites, same written endings, one and many, a word hunt), केतकी's house for a baya, and three
 * bird riddles.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch4-`. Test: __tests__/lineart/class3/hindi/chapter4.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bayaNest, blackBird, egg, parrot, straw, tank } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, bubble, card, hi, lab, letterGrid } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

export const POET = 'महादेवी वर्मा';

/** A word written back to front, akshar by akshar: नदी → दीन. */
export const reversed = (word: string): string => akshars(word).reverse().join('');
/** The book's words to turn round (page 27). */
export const REVERSE_WORDS = ['नदी', 'खीरा', 'बस', 'नीरा', 'दबा', 'रीना'] as const;

/** Opposites (page 27). */
export const OPPOSITES = [
  ['दूर', 'निकट'],
  ['ऊँची', 'नीची'],
  ['रोना', 'हँसना'],
  ['ठंडा', 'गर्म'],
] as const;

/** Rhyming pairs from the page 28 word box, taught as words whose written endings match. */
export const ENDING_PAIRS = [
  ['रानी', 'पानी'],
  ['लाती', 'बनाती'],
  ['आकर', 'लाकर'],
  ['कहेंगे', 'रहेंगे'],
  ['जब', 'तब'],
  ['तिनके', 'जिनके'],
] as const;

/** The longest ending two words share, letter by letter: रानी, पानी → ानी. */
export function commonEnd(a: string, c: string): string {
  const x = [...a];
  const y = [...c];
  let n = 0;
  while (n < x.length && n < y.length && x[x.length - 1 - n] === y[y.length - 1 - n]) {
    n++;
  }
  return x.slice(x.length - n).join('');
}

/** Which akshar blocks of `word` hold its last `chars` letters (to mark the shared ending). */
export function endBlocks(word: string, chars: number): number[] {
  const parts = akshars(word);
  const out: number[] = [];
  let acc = 0;
  for (let i = parts.length - 1; i >= 0 && acc < chars; i--) {
    acc += [...(parts[i] ?? '')].length;
    out.push(i);
  }
  return out;
}

/** One and many (page 28): a word ending in ा ends in े when there are many. */
export const PLURALS = [
  ['तिनका', 'तिनके'],
  ['दाना', 'दाने'],
  ['अंडा', 'अंडे'],
  ['बच्चा', 'बच्चे'],
] as const;
export const pluralOf = (word: string): string => (word.endsWith('ा') ? `${word.slice(0, -1)}े` : word);

/** Our own word-hunt grid (the book has a different one, page 29): poem words read across or down. */
export const GRID = [
  ['दा', 'ना', 'खे', 'ति', 'मी'],
  ['सी', 'पा', 'जु', 'न', 'रो'],
  ['हौ', 'नी', 'भू', 'का', 'गु'],
  ['ज', 'शा', 'अं', 'डा', 'ली'],
  ['के', 'वी', 'थे', 'चो', 'पे'],
] as const;
/** Each hidden word: its first cell [column, row] and its direction. */
export const HIDDEN: Array<{ word: string; at: Pt; down: boolean }> = [
  { word: 'दाना', at: [0, 0], down: false },
  { word: 'तिनका', at: [3, 0], down: true },
  { word: 'पानी', at: [1, 1], down: true },
  { word: 'हौज', at: [0, 2], down: true },
  { word: 'अंडा', at: [2, 3], down: false },
];
/** The cells a hidden word covers. */
export function cellsOf(h: { word: string; at: Pt; down: boolean }): Pt[] {
  return akshars(h.word).map((_, i) => (h.down ? [h.at[0], h.at[1] + i] : [h.at[0] + i, h.at[1]]) as Pt);
}

/** केतकी's house for a baya, in the right order (page 30). */
export const KETAKI_STEPS = [
  ['thinks of making a house for a baya', 'बया के लिए घर बनाने की सोची'],
  ['asks माँ for card, nails, scraps and scissors', 'माँ से गत्ता, कील, कतरनें, कैंची माँगीं'],
  ['makes a pretty house with माँ', 'माँ के साथ सुंदर घर बनाया'],
  ['paints the house', 'घर पर रंग किया'],
  ['hangs it on a branch with दादाजी', 'दादाजी के साथ टहनी पर टाँगा'],
  ['a little bird moves in', 'नन्ही चिड़िया घर में आ गई'],
] as const;
export const HANG_HELPER = 'दादाजी';

/** The bird riddles (page 32). */
export const BIRD_RIDDLES = ['तोता', 'कोयल', 'कौआ'] as const;

const G = 196;

/** Half an ellipse below `c`: a bowl or a nest seen from the side. */
function arcPts(c: Pt, r: number, flat: number): Pt[] {
  return Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI;
    return [c[0] + r * Math.cos(a), c[1] + r * flat * Math.sin(a)] as Pt;
  });
}

/** A tree branch reaching in from the left at height `y`. */
function branch(d: Draw, y: number, to = 220): void {
  d.path([[24, y + 10], [to, y]], { stroke: 4 });
  d.path([[to - 60, y + 3], [to - 30, y - 14]], { stroke: 2.5, role: 'primary' });
}

const nest: Lesson = {
  id: 'c3-hindi-ch4-nest',
  section: 'poem',
  title: b('The baya builds a palace', 'बया का महल'),
  steps: [
    step(
      'straws',
      b(`A poem by ${POET}. The बया (a small weaver bird) brings तिनके (dry straws), one by one.`, `${POET} की कविता। नन्ही बया चिड़िया एक-एक करके तिनके लाती है।`),
      d => {
        animal(d, 'bird', { at: [220, 90], scale: 1.2, facing: 'left', move: { at: 0.4, dur: 1.4, translate: [-60, 30] } });
        d.at(1.8);
        [[60, 170], [90, 180], [120, 172], [150, 182]].forEach(([x, y], i) => glyph(d, straw, { at: [x ?? 0, y ?? 0], size: 18, start: d.t + i * 0.3 }));
        lab(d, [104, 214], hi('तिनके'), { size: 18, at: d.t + 1.2 });
        ground(d);
      },
      [],
    ),
    step(
      'hang',
      b('It weaves them into a nest like a palace (महल) and hangs it from a high branch.', 'तिनकों को बुनकर वह महल जैसा घोंसला बनाती है और ऊँची डाली से लटका देती है।'),
      d => {
        branch(d, 40);
        glyph(d, bayaNest, { at: [180, 104], size: 60, every: 0.2 });
        d.after(1.2);
        animal(d, 'bird', { at: [100, 120], scale: 1, start: d.t });
        card(d, [80, 180], 80, 30, hi('महल'), { size: 18, mark: true, at: d.t + 0.4 });
      },
      ['nest'],
      {
        question: b('What does the baya make its nest from?', 'बया अपना घोंसला किससे बनाती है?'),
        options: [hi('तिनके'), b('bricks', 'ईंटें'), b('stones', 'पत्थर')],
        answer: 0,
        why: b('She brings dry straws and weaves them.', 'वह सूखे तिनके लाकर बुनती है।'),
      },
    ),
  ],
};

const foodWater: Lesson = {
  id: 'c3-hindi-ch4-food-water',
  section: 'poem',
  title: b('Grain and water', 'दाना और पानी'),
  steps: [
    step(
      'grain',
      b('She flies to the fields for दाना (grain).', 'दाना लेने के लिए वह खेतों तक उड़ जाती है।'),
      d => {
        [60, 100, 140, 180, 220, 260].forEach((x, i) => {
          d.path([[x, G], [x, 150], [x - 8, 140]], { role: 'primary', stroke: 2.5, at: i * 0.1 });
          [0, 1, 2].forEach(k => d.circle([x + 4, 146 - k * 8], 3, { role: 'accent', fill: 'accent', at: 0.4 + i * 0.1 }));
        });
        lab(d, [60, 60], hi('दाना'), { size: 18, at: 1.4 });
        animal(d, 'bird', { at: [160, 90], scale: 1, start: 0.8 });
        ground(d);
      },
      ['grain'],
    ),
    step(
      'water',
      b('She fetches पानी (water) from the rivers.', 'नदियों से वह पानी भरकर लाती है।'),
      d => {
        thing(d, 'river', { at: [160, 160], size: 80 });
        lab(d, [250, 200], hi('नदी'), { size: 18 });
        animal(d, 'bird', { at: [100, 60], scale: 1, start: 0.6, move: { at: 1, dur: 1.2, translate: [60, 60] } });
      },
      ['river', 'water'],
      {
        question: b('Where does the baya get water in the poem?', 'कविता में बया पानी कहाँ से लाती है?'),
        options: [b('from rivers', 'नदियों से'), b('from a tap', 'नल से'), b('from a shop', 'दुकान से')],
        answer: 0,
        why: b('The poem says she brings water from the rivers.', 'कविता के अनुसार वह नदियों से पानी लाती है।'),
      },
    ),
  ],
};

const promise: Lesson = {
  id: 'c3-hindi-ch4-promise',
  section: 'poem',
  title: b('The children’s promise', 'बच्चों का वादा'),
  steps: [
    step(
      'courtyard',
      b('The children say: we will not let you go far. We will fill our आँगन (courtyard) with grain for you.', 'बच्चे कहते हैं: हम तुम्हें दूर नहीं जाने देंगे। तुम्हारे लिए आँगन को दानों से भर देंगे।'),
      d => {
        d.rect([40, 150], [280, G], { role: 'grid', stroke: 2 });
        lab(d, [160, 214], hi('आँगन'), { size: 16 });
        person(d, { at: [70, 150], pose: 'throw', look: 'girl', height: 80 });
        for (let i = 0; i < 12; i++) {
          d.circle([120 + (i % 6) * 26, 166 + Math.floor(i / 6) * 14], 3, { fill: 'accent', role: 'accent', at: 0.8 + i * 0.08 });
        }
        animal(d, 'bird', { at: [230, 100], scale: 0.9, start: 2, facing: 'left' });
      },
      [],
    ),
    step(
      'hauz',
      b('We will fill the हौज (a water tank) with sweet, cool water.', 'हौज (पानी की टंकी) में मीठा और ठंडा पानी भर देंगे।'),
      d => {
        glyph(d, tank, { at: [160, 140], size: 60 });
        card(d, [160, 60], 80, 30, hi('हौज'), { size: 18, mark: true, at: 0.8 });
        animal(d, 'bird', { at: [250, 86], scale: 0.9, start: 1.2, facing: 'left' });
      },
      ['water', 'cold'],
      {
        question: b('What is a हौज?', 'हौज क्या है?'),
        options: [b('a water tank', 'पानी की टंकी'), b('a nest', 'घोंसला'), b('a field', 'खेत')],
        answer: 0,
        why: b('A हौज holds water. The children will fill it.', 'हौज में पानी भरा जाता है।'),
      },
    ),
  ],
};

const eggs: Lesson = {
  id: 'c3-hindi-ch4-eggs',
  section: 'poem',
  title: b('Eggs and chicks', 'अंडे और बच्चे'),
  steps: [
    step(
      'eggs',
      b('The baya sits on her अंडे (eggs) to keep them warm.', 'बया अपने अंडों पर बैठकर उन्हें गरमी देती है।'),
      d => {
        d.path(arcPts([160, 150], 70, 0.45), { stroke: 3 });
        [130, 160, 190].forEach((x, i) => glyph(d, egg, { at: [x, 154], size: 14, start: 0.3 + i * 0.3 }));
        animal(d, 'bird', { at: [160, 140], scale: 1.4, start: 1.4 });
      },
      ['egg'],
    ),
    step(
      'chicks',
      b('Tiny chicks (नन्हे बच्चे) come out of the eggs.', 'अंडों से नन्हे-नन्हे बच्चे निकलते हैं।'),
      d => {
        d.path(arcPts([160, 150], 70, 0.45), { stroke: 3 });
        [130, 160, 190].forEach((x, i) => {
          glyph(d, egg, { at: [x, 154], size: 14, hideAt: 1 + i * 0.4 });
          d.circle([x, 150], 10, { stroke: 2.5, at: 1 + i * 0.4 });
          d.path([[x + 8, 148], [x + 15, 150], [x + 8, 153]], { role: 'accent', stroke: 2, at: 1 + i * 0.4 });
          d.circle([x + 3, 146], 1.5, { fill: 'ink', at: 1 + i * 0.4 });
        });
      },
      [],
    ),
    step(
      'turns',
      b('The children promise to come by turns and watch over the chicks (निगरानी).', 'बच्चे वादा करते हैं: हम बारी-बारी से आकर बच्चों की निगरानी (देखभाल) करेंगे।'),
      d => {
        glyph(d, bayaNest, { at: [160, 80], size: 50 });
        person(d, { at: [80, G], pose: 'point', look: 'girl', height: 90, start: 0.6 });
        person(d, { at: [240, G], pose: 'stand', look: 'boy', height: 90, start: 1.4, facing: 'left' });
        lab(d, [80, 92], '1', { size: 18, role: 'accent', at: 0.6 });
        lab(d, [240, 92], '2', { size: 18, role: 'accent', at: 1.4 });
        ground(d);
      },
      [],
      {
        question: b('What does निगरानी mean?', 'निगरानी का अर्थ क्या है?'),
        options: [b('watching over, care', 'देखभाल'), b('flying', 'उड़ना'), b('eating', 'खाना')],
        answer: 0,
        why: b('The children will take care of the chicks, one after another.', 'बच्चे बारी-बारी से चूज़ों की देखभाल करेंगे।'),
      },
    ),
  ],
};

const flyAway: Lesson = {
  id: 'c3-hindi-ch4-fly-away',
  section: 'poem',
  title: b('The chicks fly away', 'बच्चे उड़ जाएँगे'),
  steps: [
    step(
      'wings',
      b('When their wings (पर) grow, the chicks fly off. They become bayas too.', 'पर (पंख) निकलने पर बच्चे उड़ जाएँगे और खुद भी बया बन जाएँगे।'),
      d => {
        glyph(d, bayaNest, { at: [90, 90], size: 50 });
        [0, 1, 2].forEach(i => animal(d, 'bird', { at: [110, 120], scale: 0.7, start: 0.6 + i * 0.4, move: { at: 0.6 + i * 0.4, dur: 1.4, translate: [120 + i * 20, -60 + i * 30] } }));
      },
      [],
    ),
    step(
      'stay',
      b('The children say: then we will stay near you. Do not cry, bird queen!', 'बच्चे कहते हैं: तब हम तुम्हारे पास रहेंगे। चिड़िया रानी, तुम मत रोना!'),
      d => {
        animal(d, 'bird', { at: [250, 60], scale: 1.4 });
        front(d, { at: [90, G], pose: 'wave', look: 'girl', height: 90, start: 0.6 });
        front(d, { at: [180, G], pose: 'wave', look: 'boy', height: 90, start: 0.9 });
        bubble(d, [120, 50], 130, 30, b('Do not cry!', 'मत रोना!'), [100, 96], { at: 1.4 });
        ground(d);
      },
      [],
      {
        question: b('When the chicks fly away, what will the children do?', 'चूज़े उड़ जाएँगे, तब बच्चे क्या करेंगे?'),
        options: [b('stay near the baya', 'बया के पास रहेंगे'), b('go far away', 'दूर चले जाएँगे'), b('break the nest', 'घोंसला तोड़ देंगे')],
        answer: 0,
        why: b('They promise to stay with her so she is not sad.', 'वे वादा करते हैं कि उसके पास रहेंगे, ताकि वह दुखी न हो।'),
      },
    ),
  ],
};

const reverse: Lesson = {
  id: 'c3-hindi-ch4-reverse',
  section: 'words',
  title: b('Turn a word round', 'शब्द को उलटो'),
  steps: [
    step(
      'nadi',
      b(`Write नदी back to front, block by block: ${reversed('नदी')}. A new word!`, `नदी को उलटकर लिखो, खाने-खाने: ${reversed('नदी')}। नया शब्द बन गया!`),
      d => {
        blocks(d, [160, 70], 'नदी', { w: 56, h: 48, size: 26 });
        arrow(d, [190, 108], [130, 140], { role: 'accent', stroke: 3, at: 0.8 });
        blocks(d, [160, 176], reversed('नदी'), { w: 56, h: 48, size: 26, mark: [0, 1], at: 1.4 });
      },
      [],
    ),
    step(
      'more',
      b(`More: बस → ${reversed('बस')}, नीरा → ${reversed('नीरा')}, खीरा → ${reversed('खीरा')}, रीना → ${reversed('रीना')}.`, `और: बस → ${reversed('बस')}, नीरा → ${reversed('नीरा')}, खीरा → ${reversed('खीरा')}, रीना → ${reversed('रीना')}।`),
      d => {
        (['बस', 'नीरा', 'खीरा', 'रीना'] as const).forEach((w, i) => {
          const y = 40 + i * 46;
          blocks(d, [90, y], w, { w: 44, h: 38, size: 20, at: 0.3 + i * 0.5 });
          arrow(d, [140, y], [176, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.5 });
          blocks(d, [230, y], reversed(w), { w: 44, h: 38, size: 20, mark: [0, 1], at: 0.7 + i * 0.5 });
        });
      },
      [],
      {
        question: b('What is दबा turned round?', 'दबा को उलटें तो क्या बनेगा?'),
        options: [hi(reversed('दबा')), hi('बदा'), hi('दाब')],
        answer: 0,
        why: b(`दबा is द + बा. Turned round: बा + द = ${reversed('दबा')}.`, `दबा = द + बा। उलटने पर: बा + द = ${reversed('दबा')}।`),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'c3-hindi-ch4-opposites',
  section: 'words',
  title: b('Opposites', 'विपरीत अर्थ वाले शब्द'),
  steps: [
    step(
      'high-low',
      b('ऊँची and नीची are opposites: a high branch and a low branch.', 'ऊँची और नीची उलटे अर्थ वाले शब्द हैं: ऊँची डाली, नीची डाली।'),
      d => {
        d.path([[80, G], [80, 30]], { stroke: 6 });
        d.path([[80, 60], [190, 46]], { stroke: 4 });
        lab(d, [250, 50], hi('ऊँची'), { size: 20, role: 'primary' });
        d.path([[80, 150], [190, 160]], { stroke: 4, at: 0.8 });
        lab(d, [250, 162], hi('नीची'), { size: 20, role: 'primary', at: 0.8 });
        ground(d);
      },
      [],
    ),
    step(
      'pairs',
      b('Each word has its opposite on the right.', 'हर शब्द के सामने उसका उलटा (विपरीत) शब्द है।'),
      d => {
        OPPOSITES.forEach(([w, o], i) => {
          const y = 44 + i * 44;
          card(d, [90, y], 100, 34, hi(w), { size: 18, at: 0.3 + i * 0.4 });
          lab(d, [160, y + 6], '↔', { size: 20, at: 0.5 + i * 0.4 });
          card(d, [230, y], 100, 34, hi(o), { size: 18, mark: true, at: 0.6 + i * 0.4 });
        });
      },
      [],
      {
        question: b('What is the opposite of दूर?', 'दूर का विपरीत शब्द क्या है?'),
        options: [hi('निकट'), hi('नीची'), hi('गर्म')],
        answer: 0,
        why: b('दूर is far; निकट is near.', 'दूर का उलटा है निकट (पास)।'),
      },
    ),
  ],
};

const endings: Lesson = {
  id: 'c3-hindi-ch4-endings',
  section: 'words',
  title: b('Words that end alike', 'एक जैसे अंत वाले शब्द'),
  steps: [
    step(
      'pairs',
      b('Find pairs with the same written ending: रानी and पानी, लाती and बनाती, कहेंगे and रहेंगे.', 'एक जैसे अंत वाले जोड़े खोजो: रानी-पानी, लाती-बनाती, कहेंगे-रहेंगे।'),
      d => {
        [0, 1, 3].forEach((k, i) => {
          const [a, c] = ENDING_PAIRS[k] ?? ['', ''];
          const end = [...commonEnd(a, c)].length;
          const y = 48 + i * 64;
          blocks(d, [90, y], a, { w: 40, h: 38, size: 20, mark: endBlocks(a, end), at: 0.3 + i * 0.7 });
          blocks(d, [234, y], c, { w: 40, h: 38, size: 20, mark: endBlocks(c, end), at: 0.6 + i * 0.7 });
        });
      },
      [],
    ),
    step(
      'more',
      b('More pairs: आकर and लाकर, जब and तब, तिनके and जिनके.', 'और जोड़े: आकर-लाकर, जब-तब, तिनके-जिनके।'),
      d => {
        [2, 4, 5].forEach((k, i) => {
          const [a, c] = ENDING_PAIRS[k] ?? ['', ''];
          const end = [...commonEnd(a, c)].length;
          const y = 48 + i * 64;
          blocks(d, [90, y], a, { w: 40, h: 38, size: 20, mark: endBlocks(a, end), at: 0.3 + i * 0.7 });
          blocks(d, [234, y], c, { w: 40, h: 38, size: 20, mark: endBlocks(c, end), at: 0.6 + i * 0.7 });
        });
      },
      [],
      {
        question: b('Which word ends like रानी?', 'किस शब्द का अंत रानी जैसा है?'),
        options: [hi('पानी'), hi('राजा'), hi('रात')],
        answer: 0,
        why: b(`रानी and पानी both end in ${commonEnd('रानी', 'पानी')}.`, `रानी और पानी दोनों के अंत में ${commonEnd('रानी', 'पानी')} है।`),
      },
    ),
  ],
};

const plural: Lesson = {
  id: 'c3-hindi-ch4-one-many',
  section: 'words',
  title: b('One and many', 'एक और अनेक'),
  steps: [
    step(
      'one-many',
      b('One straw is a तिनका. Many straws are तिनके. The ending ा becomes े.', 'एक हो तो तिनका, अनेक हों तो तिनके। अंत का ा बदलकर े हो जाता है।'),
      d => {
        glyph(d, straw, { at: [80, 80], size: 26 });
        card(d, [80, 140], 90, 34, hi('तिनका'), { size: 18 });
        [[210, 70], [240, 84], [270, 70]].forEach(([x, y], i) => glyph(d, straw, { at: [x ?? 0, y ?? 0], size: 22, start: 0.6 + i * 0.2 }));
        card(d, [240, 140], 90, 34, hi('तिनके'), { size: 18, mark: true, at: 1.4 });
        lab(d, [80, 186], b('one', 'एक'), { size: 16 });
        lab(d, [240, 186], b('many', 'अनेक'), { size: 16, at: 1.4 });
      },
      [],
    ),
    step(
      'rule',
      b(`The same in other words: दाना → ${pluralOf('दाना')}, अंडा → ${pluralOf('अंडा')}, बच्चा → ${pluralOf('बच्चा')}.`, `ऐसे ही: दाना → ${pluralOf('दाना')}, अंडा → ${pluralOf('अंडा')}, बच्चा → ${pluralOf('बच्चा')}।`),
      d => {
        PLURALS.slice(1).forEach(([one], i) => {
          const y = 56 + i * 56;
          blocks(d, [90, y], one, { w: 42, h: 38, size: 20, mark: [akshars(one).length - 1], at: 0.3 + i * 0.6 });
          arrow(d, [140, y], [176, y], { role: 'accent', stroke: 2.5, at: 0.5 + i * 0.6 });
          blocks(d, [230, y], pluralOf(one), { w: 42, h: 38, size: 20, mark: [akshars(one).length - 1], at: 0.7 + i * 0.6 });
        });
      },
      [],
      {
        question: b('One अंडा, many…?', 'एक अंडा, अनेक…?'),
        options: [hi(pluralOf('अंडा')), hi('अंडी'), hi('अंडो')],
        answer: 0,
        why: b('ा at the end becomes े: अंडा → अंडे.', 'अंत का ा बदलकर े: अंडा → अंडे।'),
      },
    ),
  ],
};

const wordHunt: Lesson = {
  id: 'c3-hindi-ch4-word-hunt',
  section: 'words',
  title: b('Word hunt', 'शब्द खोजो'),
  steps: [
    step(
      'grid',
      b('Five poem words hide in this grid, across or down. Look for दाना, पानी, अंडा, हौज and तिनका.', 'इस जाल में कविता के पाँच शब्द छिपे हैं, आड़े या खड़े। दाना, पानी, अंडा, हौज और तिनका खोजो।'),
      d => {
        letterGrid(d, [70, 22], 36, GRID);
      },
      [],
    ),
    step(
      'found',
      b('Here they are. Each word is marked.', 'ये रहे! हर शब्द पर निशान है।'),
      d => {
        letterGrid(d, [70, 22], 36, GRID, { mark: HIDDEN.flatMap(cellsOf), every: 0.2, markAt: 0.4 });
      },
      [],
      {
        question: b('Which word reads down from हौ?', 'हौ से नीचे की ओर कौन-सा शब्द है?'),
        options: [hi('हौज'), hi('हौली'), hi('हौना')],
        answer: 0,
        why: b('हौ, then ज below it: हौज.', 'हौ के नीचे ज: हौज।'),
      },
    ),
  ],
};

const ketaki: Lesson = {
  id: 'c3-hindi-ch4-ketaki',
  section: 'activity',
  title: b('केतकी makes a house for a baya', 'केतकी ने बया के लिए घर बनाया'),
  steps: [
    step(
      'idea',
      b(`केतकी ${KETAKI_STEPS[0][0]}. She ${KETAKI_STEPS[1][0]}.`, `केतकी ने ${KETAKI_STEPS[0][1]}। फिर ${KETAKI_STEPS[1][1]}।`),
      d => {
        person(d, { at: [80, G], pose: 'point', look: 'girl', height: 96 });
        person(d, { at: [240, G], pose: 'stand', look: 'woman', height: 120, facing: 'left' });
        bubble(d, [130, 46], 160, 34, b('A house for a baya!', 'बया के लिए घर!'), [96, 96], { at: 0.6 });
        thing(d, 'scissors', { at: [170, 160], size: 14, start: 1.4 });
        thing(d, 'paper', { at: [200, 170], size: 14, start: 1.6 });
        ground(d);
      },
      [],
    ),
    step(
      'make',
      b(`She ${KETAKI_STEPS[2][0]}, then ${KETAKI_STEPS[3][0]}.`, `उसने ${KETAKI_STEPS[2][1]}, फिर ${KETAKI_STEPS[3][1]}।`),
      d => {
        d.rect([120, 90], [200, 170], { stroke: 3 });
        d.path([[110, 90], [160, 50], [210, 90]], { stroke: 3 });
        d.circle([160, 124], 12, { stroke: 3 });
        d.after(0.8);
        thing(d, 'brush', { at: [250, 120], size: 30 });
        d.rect([124, 94], [196, 166], { role: 'accent', fill: 'accent', fillOpacity: 0.3, noStroke: true, at: d.t + 0.4 });
      },
      [],
    ),
    step(
      'hang',
      b(`She ${KETAKI_STEPS[4][0]}. Then ${KETAKI_STEPS[5][0]}!`, `उसने ${KETAKI_STEPS[4][1]}। फिर ${KETAKI_STEPS[5][1]}!`),
      d => {
        branch(d, 36, 240);
        d.line([180, 40], [180, 66], { stroke: 2 });
        d.rect([156, 86], [204, 130], { stroke: 3 });
        d.path([[150, 86], [180, 66], [210, 86]], { stroke: 3 });
        d.circle([180, 106], 8, { stroke: 2.5 });
        animal(d, 'bird', { at: [280, 140], scale: 0.8, facing: 'left', start: 1, move: { at: 1, dur: 1.4, translate: [-90, -36] } });
        person(d, { at: [60, G], pose: 'armsUp', look: 'adult', height: 120 });
        person(d, { at: [120, G], pose: 'point', look: 'girl', height: 80 });
        ground(d);
      },
      [],
      {
        question: b('Who helps केतकी hang the house?', 'घर टाँगने में केतकी की मदद किसने की?'),
        options: [hi(HANG_HELPER), hi('माँ'), hi('बया')],
        answer: 0,
        why: b('दादाजी helps her hang it on a branch. माँ helped her make it.', 'टहनी पर टाँगने में दादाजी ने मदद की। बनाने में माँ ने।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c3-hindi-ch4-bird-riddles',
  section: 'riddles',
  title: b('Bird riddles', 'पक्षियों की पहेलियाँ'),
  steps: [
    step(
      'parrot',
      b(`Green clothes, a red beak, it nibbles fruit and repeats words. It is a ${BIRD_RIDDLES[0]} (parrot).`, `हरे कपड़े, लाल चोंच, फल कुतरकर खाए, बात दोहराए। उत्तर: ${BIRD_RIDDLES[0]}।`),
      d => {
        d.path([[40, 150], [280, 140]], { stroke: 4 });
        glyph(d, parrot, { at: [160, 104], size: 44 });
        card(d, [160, 206], 80, 30, hi(BIRD_RIDDLES[0]), { size: 18, mark: true, at: 1 });
      },
      ['parrot'],
    ),
    step(
      'koel',
      b(`Black all over, it sits on a branch, and everyone loves its song. It is a ${BIRD_RIDDLES[1]} (koel). Look at its gold eye.`, `पूरी काली, पेड़ की डाल पर बैठे, इसका गीत सबको भाए। उत्तर: ${BIRD_RIDDLES[1]}। इसकी सुनहरी आँख देखो।`),
      d => {
        glyph(d, blackBird(true), { at: [160, 110], size: 50 });
        card(d, [160, 206], 80, 30, hi(BIRD_RIDDLES[1]), { size: 18, mark: true, at: 1 });
      },
      [],
    ),
    step(
      'crow',
      b(`A black bird on the roof early in the morning, in every village. It is a ${BIRD_RIDDLES[2]} (crow).`, `सुबह-सुबह छत पर, हर गाँव में मिले, काले रंग का पक्षी। उत्तर: ${BIRD_RIDDLES[2]}।`),
      d => {
        thing(d, 'house', { at: [160, G], size: 60 });
        glyph(d, blackBird(false), { at: [160, 50], size: 30, start: 0.8 });
        bubble(d, [256, 50], 90, 30, hi('काँव-काँव'), [190, 50], { at: 1.4, size: 14 });
        card(d, [60, 120], 70, 30, hi(BIRD_RIDDLES[2]), { size: 18, mark: true, at: 2 });
        ground(d);
      },
      [],
      {
        question: b('Which bird is green with a red beak?', 'कौन-सा पक्षी हरा है और उसकी चोंच लाल है?'),
        options: BIRD_RIDDLES.map(hi),
        answer: 0,
        why: b('The parrot (तोता) is green with a red beak.', 'तोता हरा होता है और उसकी चोंच लाल।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 4,
  topicId: 'class3.hindi.4',
  title: chapterTitle(3, 'hindi', 4),
  sections: [
    { id: 'poem', title: b('Poem: the baya', 'कविता: बया'), ref: '4' },
    { id: 'words', title: b('Word games', 'शब्दों का खेल'), ref: '4' },
    { id: 'activity', title: b('A house for a baya', 'बया के लिए घर'), ref: '4' },
    { id: 'riddles', title: b('Riddles', 'बूझो तो जानें'), ref: '4' },
  ],
  lessons: [nest, foodWater, promise, eggs, flyAway, reverse, opposites, endings, plural, wordHunt, ketaki, riddles],
};
