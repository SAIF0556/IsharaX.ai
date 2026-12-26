/**
 * Class 5 English (Santoor), chapter 3: The Rainbow (इंद्रधनुष). Book: eesa103 (pages 27 to 40).
 * Picture lessons: the poem's two pictures (boats, ships and clouds; river bridges and the rainbow bridge), the new
 * words, mixed-up letters, word families by spelling, saying a poem with feeling, friend words, words that are both
 * nouns and verbs, opposites that begin with s, VIBGYOR, kitchen spices, mixing colours and Newton's disc.
 * The poem is retold in our own short sentences, never quoted. Colours are named in words: the drawings never
 * rely on colour. English words being taught stay English in both languages.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cloud, markedWord, pic, pointTo, say, tick, tiles, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The seven colours of the rainbow, in VIBGYOR order (Let us Write E, page 37). */
export const VIBGYOR: ReadonlyArray<readonly [letter: string, colour: string]> = [
  ['V', 'violet'],
  ['I', 'indigo'],
  ['B', 'blue'],
  ['G', 'green'],
  ['Y', 'yellow'],
  ['O', 'orange'],
  ['R', 'red'],
];
/** Let us Do (page 39): two or three colours mixed, and the new colour. */
export const MIXES: ReadonlyArray<readonly [parts: readonly string[], result: string]> = [
  [['red', 'blue'], 'purple'],
  [['yellow', 'blue'], 'green'],
  [['red', 'yellow'], 'orange'],
  [['red', 'white'], 'pink'],
  [['red', 'black'], 'maroon'],
  [['red', 'yellow', 'blue'], 'brown'],
];
/** Let us Learn A (page 29): mixed-up letters and the poem word they make. */
export const JUMBLES: ReadonlyArray<readonly [mixed: string, word: string]> = [
  ['sial', 'sail'],
  ['vierr', 'river'],
  ['sae', 'sea'],
  ['oduscl', 'clouds'],
  ['risebgd', 'bridges'],
  ['nhveea', 'heaven'],
  ['eoptvros', 'overtops'],
  ['owb', 'bow'],
  ['droa', 'road'],
];
/** Let us Write B (page 34): a word and its friend word make a new word. */
export const FRIEND_WORDS: ReadonlyArray<readonly [word: string, friend: string]> = [
  ['rain', 'bow'],
  ['tea', 'cup'],
  ['wrist', 'watch'],
  ['arm', 'chair'],
  ['earth', 'worm'],
  ['sun', 'flower'],
  ['table', 'cloth'],
  ['note', 'book'],
  ['ear', 'ring'],
  ['tooth', 'brush'],
];
/** Let us Write D1 (page 36): opposites, every answer beginning with s. */
export const S_OPPOSITES: ReadonlyArray<readonly [word: string, opposite: string]> = [
  ['large', 'small'],
  ['weak', 'strong'],
  ['fast', 'slow'],
  ['rough', 'smooth'],
  ['dull', 'shiny'],
  ['curved', 'straight'],
  ['finish', 'start'],
  ['addition', 'subtraction'],
  ['complicated', 'simple'],
  ['mild', 'spicy'],
  ['blunt', 'sharp'],
];
/**
 * Word families (our letter-pattern version of the rhyming task, Let us Listen, page 30): every word in a family
 * ends with the same letters. Sound is never needed.
 */
export const WORD_FAMILIES: ReadonlyArray<readonly [ending: string, words: readonly string[]]> = [
  ['ip', ['ship', 'chip', 'trip', 'drip']],
  ['ain', ['rain', 'train', 'brain', 'main']],
  ['ar', ['far', 'car', 'star', 'jar']],
  ['un', ['sun', 'fun', 'run', 'bun']],
];
/** Let us Write F (page 37): kitchen items and their colour (the clear ones only). */
export const SPICES: ReadonlyArray<readonly [item: string, colour: string]> = [
  ['dry chilli', 'red'],
  ['garlic', 'white'],
  ['curry leaves', 'green'],
  ['peppercorns', 'black'],
  ['cinnamon', 'brown'],
  ['cloves', 'brown'],
];
/** Let us Write C (page 35): words that can be a noun and a verb. */
export const NOUN_VERBS = ['cut', 'bat', 'picture', 'cry', 'filter', 'dance', 'plant', 'paint', 'fly', 'face'] as const;

const G = 200;

/** Water seen from the side: three wavy lines between `y1` and `y2`. */
function water(d: Draw, y1: number, y2: number, at = 0, x0 = 16, x1 = 304): void {
  [y1, (y1 + y2) / 2, y2].forEach((y, i) => {
    const pts: Pt[] = Array.from({ length: 13 }, (_, k) => [x0 + ((x1 - x0) * k) / 12, y + (k % 2 === 0 ? 0 : 3)]);
    d.path(pts, { role: i === 1 ? 'grid' : 'primary', stroke: 2, at: at + i * 0.1 });
  });
}

/** Nested rainbow bands round `c`: `n` arcs from radius `r0`, `gap` apart (inside band first). */
function bands(d: Draw, c: Pt, r0: number, n: number, gap: number, at = 0, letters = false): void {
  for (let i = 0; i < n; i++) {
    const r = r0 + i * gap;
    d.path(arc(c, r, 180, 360, 24), { role: i % 2 === 0 ? 'accent' : 'ink', stroke: 2.5, at: at + i * 0.08, dur: 0.6 });
    const letter = VIBGYOR[i]?.[0];
    if (letters && letter) {
      d.text([c[0] - r, c[1] + 16], letter, { size: 12, at: at + 0.8 + i * 0.08 });
      d.text([c[0] + r, c[1] + 16], letter, { size: 12, at: at + 0.8 + i * 0.08 });
    }
  }
}

/** A paint blob: a circle with the colour's name inside (the name carries the meaning, not a colour). */
function blob(d: Draw, c: Pt, word: string, r = 24, at = 0, accent = false): void {
  d.circle(c, r, { role: accent ? 'accent' : 'ink', stroke: accent ? 3.5 : 2.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.text([c[0], c[1] + 5], word, { size: word.length > 6 ? 12 : 13, at: at + 0.15 });
}

/** One mix as a row: blobs joined by + and =, the new colour last. */
function mixRow(d: Draw, y: number, parts: readonly string[], result: string, at: number): void {
  const n = parts.length + 1;
  const xs = Array.from({ length: n }, (_, i) => 50 + (i * 220) / (n - 1));
  parts.forEach((part, i) => {
    blob(d, [xs[i] ?? 0, y], part, 24, at + i * 0.2);
    d.text([((xs[i] ?? 0) + (xs[i + 1] ?? 0)) / 2, y + 7], i === parts.length - 1 ? '=' : '+', { size: 22, at: at + i * 0.2 + 0.1 });
  });
  blob(d, [xs[n - 1] ?? 0, y], result, 26, at + parts.length * 0.2 + 0.2, true);
}

/** A friend-word row: "a + b =" then the new word and its picture. */
function friendRow(d: Draw, y: number, a: string, b: string, picture: string, at: number, size = 16): void {
  d.text([150, y + 7], `${a} + ${b} =`, { size: 18, anchor: 'end', at });
  d.text([162, y + 7], a + b, { size: 18, anchor: 'start', role: 'accent', at: at + 0.3 });
  pic(d, picture, [285, y], size, at + 0.5);
}

/** A simple face: happy (smile), angry (slanted brows, frown) or surprised (raised brows, round mouth). */
function face(d: Draw, c: Pt, kind: 'happy' | 'angry' | 'surprised', at: number): void {
  const [x, y] = c;
  d.circle(c, 34, { stroke: 3, at, dur: 0.3 });
  [-12, 12].forEach(dx => d.circle([x + dx, y - 6], kind === 'surprised' ? 4 : 3, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.2 }));
  if (kind === 'happy') {
    d.path(arc([x, y + 4], 14, 20, 160, 10), { stroke: 3, at: at + 0.3 });
  } else if (kind === 'angry') {
    d.line([x - 20, y - 20], [x - 6, y - 14], { stroke: 3, at: at + 0.3 });
    d.line([x + 20, y - 20], [x + 6, y - 14], { stroke: 3, at: at + 0.3 });
    d.path(arc([x, y + 24], 12, 200, 340, 8), { stroke: 3, at: at + 0.4 });
  } else {
    [-12, 12].forEach(dx => d.path(arc([x + dx, y - 14], 7, 200, 340, 6), { stroke: 2.5, at: at + 0.3 }));
    d.circle([x, y + 16], 7, { stroke: 3, at: at + 0.4 });
  }
}

/** Newton's disc: seven slices with the VIBGYOR letters; `spin` turns it round many times. */
function disc(d: Draw, c: Pt, r: number, at: number, spin?: { at: number; dur: number }): void {
  const move = spin ? { at: spin.at, dur: spin.dur, rotate: { c, deg: 1440 } } : undefined;
  d.circle(c, r, { stroke: 3, at, dur: 0.4, move });
  VIBGYOR.forEach(([letter], i) => {
    const a = (i * 2 * Math.PI) / 7 - Math.PI / 2;
    const m = a + Math.PI / 7;
    d.line(c, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { stroke: 2, at: at + 0.3 + i * 0.05, move });
    d.text([c[0] + r * 0.68 * Math.cos(m), c[1] + r * 0.68 * Math.sin(m) + 5], letter, { size: 15, at: at + 0.6 + i * 0.05, move });
  });
  d.circle(c, 5, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.4 });
}

/** A small house fly seen from above: a body, a head and two wings. */
function fly(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.poly(arc([x, y], 6, 0, 360, 12, 10), { stroke: 2.5, fill: 'ink', fillOpacity: 1, at });
  d.circle([x, y - 13], 4, { stroke: 2, at });
  d.poly(arc([x - 11, y - 4], 10, 0, 360, 12, 6), { role: 'grid', stroke: 2, at: at + 0.1 });
  d.poly(arc([x + 11, y - 4], 10, 0, 360, 12, 6), { role: 'grid', stroke: 2, at: at + 0.1 });
}

/** A dividing line down the middle with a heading over each half. */
function halves(d: Draw, left: string, right: string): void {
  d.line([160, 20], [160, 225], { role: 'grid', stroke: 1.5, dash: true });
  d.text([80, 30], left, { size: 15, role: 'accent' });
  d.text([240, 30], right, { size: 15, role: 'accent' });
}

// ---------------------------------------------------------------------------------------------------
// The poem.

const boatsShips: Lesson = {
  id: 'c5-english-ch3-boats-ships',
  section: 'poem',
  title: bi('Boats, ships and clouds', 'नावें, जहाज़ और बादल'),
  steps: [
    step(
      'boats',
      bi('Small boats sail on rivers. A river flows between two banks.', 'छोटी नावें (boats) नदियों (rivers) पर चलती हैं। नदी दो किनारों के बीच बहती है।'),
      d => {
        d.line([16, 140], [304, 140], { stroke: 2.5 });
        d.line([16, 205], [304, 205], { stroke: 2.5 });
        water(d, 160, 190, 0.2);
        thing(d, 'tree', { at: [50, 140], size: 30, start: 0.3 });
        thing(d, 'hut', { at: [260, 140], size: 28, start: 0.4 });
        pic(d, 'sailboat', [100, 162], 24, 0.6, { move: { at: 1.2, dur: 2, translate: [110, 0] } });
      },
      ['boat', 'river'],
    ),
    step(
      'ships',
      bi('Big ships sail on the sea. The sea is so wide that we cannot see the other side.', 'बड़े जहाज़ (ships) समुद्र (sea) पर चलते हैं। समुद्र इतना चौड़ा है कि दूसरा किनारा नहीं दिखता।'),
      d => {
        d.line([16, 120], [304, 120], { role: 'grid', stroke: 2 });
        water(d, 175, 215, 0.2);
        thing(d, 'sun', { at: [260, 60], size: 20, start: 0.3 });
        pic(d, 'ship', [110, 140], 48, 0.5, { move: { at: 1.1, dur: 2.2, translate: [90, 0] } });
      },
      ['ship', 'sea'],
    ),
    step(
      'clouds',
      bi('Clouds also sail, across the sky. The poet finds the clouds more beautiful than boats and ships.', 'बादल भी आकाश में तैरते हैं। कवयित्री को बादल नावों और जहाज़ों से ज़्यादा सुंदर लगते हैं।'),
      d => {
        cloud(d, [80, 60], 90, { at: 0, move: { at: 0.8, dur: 2.4, translate: [60, 0] } });
        cloud(d, [200, 100], 70, { at: 0.3, move: { at: 0.8, dur: 2.4, translate: [60, 0] } });
        arrow(d, [110, 140], [210, 140], { at: 0.6 });
        water(d, 195, 220, 0.4);
        pic(d, 'sailboat', [70, 178], 16, 0.5);
        pic(d, 'ship', [240, 178], 22, 0.6);
        d.text([160, 168], 'more beautiful', { size: 16, role: 'accent', at: 1.6 });
      },
      ['cloud', 'sky', 'beautiful'],
      q(bi('Where do ships sail in the poem?', 'कविता में जहाज़ कहाँ चलते हैं?'), [w('on the seas'), w('on the rivers'), w('in the sky')], 0, bi('Boats go on rivers. Ships go on seas.', 'नावें नदियों पर, जहाज़ समुद्र पर चलते हैं।')),
    ),
  ],
};

const rainbowBridge: Lesson = {
  id: 'c5-english-ch3-rainbow-bridge',
  section: 'poem',
  title: bi('Two kinds of bridge', 'दो तरह के पुल'),
  steps: [
    step(
      'bridge',
      bi('People build bridges over rivers. A bridge takes us from one bank to the other.', 'लोग नदियों पर पुल (bridges) बनाते हैं। पुल हमें एक किनारे से दूसरे किनारे ले जाता है।'),
      d => {
        water(d, 175, 210, 0);
        d.line([20, 120], [300, 120], { stroke: 3.5, at: 0.3 });
        d.line([20, 130], [300, 130], { stroke: 2.5, at: 0.3 });
        d.path(arc([160, 205], 95, 180, 360, 20, 70), { stroke: 3, at: 0.5 });
        [80, 120, 160, 200, 240].forEach((x, i) => d.line([x, 130], [x, 205 - Math.sqrt(Math.max(0, 1 - ((x - 160) / 95) ** 2)) * 70], { stroke: 2, at: 0.7 + i * 0.05 }));
        front(d, { at: [60, 120], height: 50, look: 'girl', start: 0.8, move: { at: 1.4, dur: 2, translate: [190, 0] } });
      },
      ['bridge', 'river'],
    ),
    step(
      'bow',
      bi('The poet sees one more bridge: the rainbow. Its curved shape is a bow, and it rises higher than the trees.', 'कवयित्री एक और पुल देखती है: इंद्रधनुष। उसका मुड़ा आकार bow है, और वह पेड़ों से ऊँचा है।'),
      d => {
        ground(d, G);
        bands(d, [160, G], 104, 4, 9, 0.6);
        [105, 160, 215].forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 24, start: i * 0.1 }));
        pointTo(d, [160, 70], [250, 40], 'bow', { at: 1.4 });
      },
      ['rainbow', 'tree'],
    ),
    step(
      'road',
      bi('She imagines the rainbow as a road that goes from the earth up to the sky. She likes it best of all.', 'वह सोचती है कि इंद्रधनुष धरती से आकाश तक जाने वाली सड़क (road) है। उसे यह सबसे अच्छा लगता है।'),
      d => {
        ground(d, G);
        bands(d, [160, G], 110, 3, 10, 0);
        d.text([46, 222], 'earth', { size: 15, at: 0.6 });
        d.text([160, 60], 'sky', { size: 15, at: 0.7 });
        const path = arc([160, G], 120, 190, 260, 8);
        d.path(path, { role: 'grid', dash: true, stroke: 2, at: 0.9 });
        d.dot(path, { at: 1, dur: 1.6 });
        tick(d, [270, 70], 2);
      },
      ['road', 'earth', 'sky'],
      q(bi('Which bridge does the poet like more?', 'कवयित्री को कौन-सा पुल ज़्यादा पसंद है?'), [w('the rainbow'), w('a bridge on a river'), w('a wooden bridge')], 0, bi('The rainbow bridges the sky. She finds it the prettiest.', 'इंद्रधनुष आकाश पर पुल बनाता है। उसे वही सबसे सुंदर लगता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words.

const newWords: Lesson = {
  id: 'c5-english-ch3-new-words',
  section: 'words',
  title: bi('New words: overtops, bow, these', 'नए शब्द: overtops, bow, these'),
  steps: [
    step(
      'overtops',
      bi('overtops means goes higher than the top of something. The rainbow overtops the trees.', 'overtops = किसी चीज़ की चोटी से भी ऊपर जाना। इंद्रधनुष पेड़ों से ऊपर है।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [160, G], size: 40 });
        bands(d, [160, G], 130, 2, 10, 0.4);
        d.line([60, 115], [260, 115], { role: 'grid', dash: true, stroke: 1.5, at: 0.8 });
        arrow(d, [290, 115], [290, 70], { at: 1 });
        card(d, [250, 40], 'overtops', { size: 16, at: 1.2 });
      },
      ['tree', 'rainbow'],
    ),
    step(
      'bow',
      bi('A bow is a curved shape. We shoot arrows with a bow. A rainbow is a bow in the sky.', 'bow एक मुड़ा हुआ आकार है। bow से तीर (arrow) चलाते हैं। इंद्रधनुष आकाश का bow है।'),
      d => {
        pic(d, 'bow', [80, 110], 50);
        d.line([60, 110], [130, 110], { stroke: 2.5, at: 0.4 });
        d.poly([[130, 104], [142, 110], [130, 116]], { stroke: 2, at: 0.4 });
        bands(d, [235, 160], 50, 3, 9, 0.6);
        d.text([80, 205], 'bow', { size: 18, at: 1 });
        d.text([235, 205], 'rainbow', { size: 18, at: 1.1 });
      },
      ['arrow', 'rainbow'],
    ),
    step(
      'these',
      bi('these points back to things already named. In stanza 1, these means the boats and ships. In stanza 2, it means the river bridges.', 'these पहले कही गई चीज़ों की ओर इशारा करता है। पहले छंद में नावें और जहाज़; दूसरे में नदी के पुल।'),
      d => {
        halves(d, 'stanza 1: these', 'stanza 2: these');
        pic(d, 'sailboat', [80, 85], 24, 0.3);
        pic(d, 'ship', [80, 160], 34, 0.5);
        water(d, 150, 170, 0.6, 175, 305);
        d.line([180, 120], [300, 120], { stroke: 3, at: 0.8 });
        d.path(arc([240, 160], 50, 180, 360, 14, 36), { stroke: 2.5, at: 0.9 });
        d.text([80, 215], 'boats and ships', { size: 14, at: 1.2 });
        d.text([240, 215], 'river bridges', { size: 14, at: 1.3 });
      },
      ['boat', 'ship', 'bridge'],
      q(bi('In stanza 1, what does these mean?', 'पहले छंद में these का क्या मतलब है?'), [w('boats and ships'), w('clouds'), w('bridges')], 0, bi('The poet compares the clouds with boats and ships.', 'कवयित्री बादलों की तुलना नावों और जहाज़ों से करती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn and Speak.

const jumble: Lesson = {
  id: 'c5-english-ch3-jumble',
  section: 'learn',
  title: bi('Mixed-up letters', 'उलझे हुए अक्षर'),
  steps: [
    step(
      'tiles',
      bi('The letters are mixed up. Move them around to make a word from the poem: v i e r r makes river.', 'अक्षर उलझे हैं। उन्हें आगे-पीछे करके कविता का शब्द बनाओ: v i e r r से river बनता है।'),
      d => {
        tiles(d, [160, 70], 'vierr', { tile: 30, at: 0 });
        arrow(d, [160, 100], [160, 140], { at: 0.8 });
        tiles(d, [160, 175], 'river', { tile: 30, at: 1, mark: [0, 1, 2, 3, 4] });
      },
      ['river'],
    ),
    step(
      'more',
      bi('Three more: s a e makes sea, o w b makes bow, d r o a makes road.', 'तीन और: s a e से sea, o w b से bow, d r o a से road।'),
      d => {
        (['sae', 'owb', 'droa'] as const).forEach((mixed, i) => {
          const y = 55 + i * 65;
          const word = JUMBLES.find(([m]) => m === mixed)?.[1] ?? '';
          tiles(d, [80, y], mixed, { tile: 22, at: i * 0.6 });
          arrow(d, [142, y], [176, y], { at: i * 0.6 + 0.3 });
          tiles(d, [240, y], word, { tile: 22, at: i * 0.6 + 0.4, mark: [] });
        });
      },
      ['sea', 'road'],
      q(bi('Which word do the letters o d u s c l make?', 'o d u s c l से कौन-सा शब्द बनता है?'), [w('clouds'), w('could'), w('colds')], 0, bi('All six letters make clouds, a word in the poem.', 'छहों अक्षर मिलकर clouds बनाते हैं।')),
    ),
  ],
};

const wordFamilies: Lesson = {
  id: 'c5-english-ch3-word-families',
  section: 'learn',
  title: bi('Word families: same last letters', 'शब्द परिवार: आख़िरी अक्षर एक जैसे'),
  steps: WORD_FAMILIES.slice(0, 3).map(([ending, words], k) =>
    step(
      ending,
      bi(`Words in one family end with the same letters. ${words.join(', ')} all end in ${ending}.`, `एक परिवार के शब्दों के आख़िरी अक्षर एक जैसे होते हैं। ${words.join(', ')} सबके अंत में ${ending} है।`),
      d => {
        pic(d, ['ship', 'rain', 'star'][k] ?? 'ship', [160, 62], 34);
        words.forEach((word, i) => markedWord(d, [70 + (i % 2) * 180, 150 + Math.floor(i / 2) * 45], word, word.length - ending.length, word.length, { size: 24, at: 0.5 + i * 0.3 }));
      },
      [['ship'], ['rain', 'train'], ['star', 'car']][k],
      k === 2
        ? q(bi('Which word is in the same family as sun and fun?', 'कौन-सा शब्द sun और fun के परिवार का है?'), [w('run'), w('sea'), w('sky')], 0, bi('run ends in un, like sun and fun.', 'run के अंत में भी un है।'))
        : undefined,
    ),
  ),
};

const feelings: Lesson = {
  id: 'c5-english-ch3-feelings',
  section: 'learn',
  title: bi('Say a poem with feeling', 'भाव के साथ कविता कहो'),
  steps: [
    step(
      'faces',
      bi('We can sign a poem with feeling. Our face shows it: happy, angry or surprised.', 'हम कविता भाव के साथ साइन कर सकते हैं। चेहरा भाव दिखाता है: खुश, गुस्सा या हैरान।'),
      d => {
        (['happy', 'angry', 'surprised'] as const).forEach((kind, i) => {
          face(d, [60 + i * 100, 100], kind, i * 0.5);
          d.text([60 + i * 100, 170], kind, { size: 17, at: i * 0.5 + 0.4 });
        });
      },
      ['happy', 'face'],
    ),
    step(
      'aachoo',
      bi('In the poem Aachoo!, an elephant with a cold asks a shop for a hanky. The girl is surprised: no hanky is that big!', 'कविता Aachoo! में सर्दी वाला हाथी दुकान से रूमाल माँगता है। लड़की हैरान है: इतना बड़ा रूमाल नहीं है!'),
      d => {
        ground(d, G);
        pic(d, 'elephant', [90, 150], 50);
        d.rect([150, 150], [170, 162], { role: 'accent', stroke: 2.5, at: 0.6 });
        front(d, { at: [255, G], height: 95, look: 'girl', pose: 'armsUp', start: 0.8 });
        say(d, [250, 40], ['A hanky', 'that big?'], [252, 92], { at: 1.2 });
        d.text([255, 225], 'surprised', { size: 15, role: 'accent', at: 1.4 });
      },
      ['elephant', 'handkerchief'],
      q(bi('Why was the sales girl surprised?', 'दुकान वाली लड़की हैरान क्यों थी?'), [w('An elephant wanted a hanky.'), w('The shop was closed.'), w('It began to rain.')], 0, bi('A hanky for an elephant is a funny, surprising idea.', 'हाथी के लिए रूमाल, यह मज़ेदार और हैरानी की बात है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write.

const friendWords: Lesson = {
  id: 'c5-english-ch3-friend-words',
  section: 'write',
  title: bi('Friend words make new words', 'दोस्त शब्द मिलकर नया शब्द'),
  steps: [
    step(
      'rainbow',
      bi('A word joins its friend word to make a new word: rain + bow = rainbow.', 'एक शब्द अपने दोस्त शब्द से मिलकर नया शब्द बनाता है: rain + bow = rainbow।'),
      d => {
        pic(d, 'rain', [55, 80], 34);
        d.text([110, 90], '+', { size: 28, at: 0.4 });
        pic(d, 'bow', [160, 80], 34, 0.5);
        d.text([212, 90], '=', { size: 28, at: 0.8 });
        bands(d, [270, 110], 30, 3, 8, 1);
        d.text([160, 185], 'rain + bow = rainbow', { size: 22, at: 1.4 });
      },
      ['rain', 'rainbow'],
    ),
    step(
      'cup-watch',
      bi('More friend words: tea + cup = teacup, wrist + watch = wristwatch, arm + chair = armchair.', 'और दोस्त शब्द: tea + cup = teacup, wrist + watch = wristwatch, arm + chair = armchair।'),
      d => {
        friendRow(d, 50, 'tea', 'cup', 'teacup', 0);
        friendRow(d, 120, 'wrist', 'watch', 'watch', 0.6);
        friendRow(d, 190, 'arm', 'chair', 'chair', 1.2, 18);
      },
      ['tea', 'cup', 'chair'],
    ),
    step(
      'worm-brush',
      bi('And: earth + worm = earthworm, tooth + brush = toothbrush, ear + ring = earring.', 'और: earth + worm = earthworm, tooth + brush = toothbrush, ear + ring = earring।'),
      d => {
        friendRow(d, 50, 'earth', 'worm', 'worm', 0);
        friendRow(d, 120, 'tooth', 'brush', 'toothbrush', 0.6);
        friendRow(d, 190, 'ear', 'ring', 'earrings', 1.2);
      },
      ['earth', 'tooth'],
      q(bi('table + cloth = ?', 'table + cloth = ? (नया शब्द)'), [w('tablecloth'), w('clothtable'), w('tablet')], 0, bi('The first word comes first: table, then cloth.', 'पहला शब्द पहले आता है: table, फिर cloth।')),
    ),
  ],
};

const nounVerb: Lesson = {
  id: 'c5-english-ch3-noun-verb',
  section: 'write',
  title: bi('One word: noun and verb', 'एक शब्द: noun भी, verb भी'),
  steps: [
    step(
      'paint',
      bi('A noun names a thing; a verb names an action. The paint is wet: noun. Ravi paints the gate: verb.', 'noun किसी चीज़ का नाम है; verb काम का नाम है। The paint is wet: noun। Ravi paints the gate: verb।'),
      d => {
        halves(d, 'noun: a thing', 'verb: an action');
        pic(d, 'paintTin', [80, 105], 36, 0.3);
        pic(d, 'gate', [268, 116], 34, 0.4);
        person(d, { at: [205, 150], pose: 'stand', height: 90, look: 'boy', holding: 'brush', start: 0.5 });
        d.text([80, 205], 'The paint is wet.', { size: 14, at: 1 });
        d.text([240, 205], 'Ravi paints the gate.', { size: 14, at: 1.2 });
      },
      ['noun', 'verb', 'paint'],
    ),
    step(
      'fly',
      bi('A fly sat on my cup: here fly is an insect, a noun. Birds fly high: here fly is an action, a verb.', 'A fly sat on my cup: यहाँ fly एक कीड़ा है, noun। Birds fly high: यहाँ fly काम है, verb।'),
      d => {
        halves(d, 'noun', 'verb');
        pic(d, 'teacup', [80, 130], 34, 0.3);
        fly(d, [92, 82], 0.6);
        pic(d, 'bird', [230, 90], 30, 0.5, { move: { at: 1, dur: 1.5, translate: [30, -20] } });
        d.text([80, 205], 'A fly sat on my cup.', { size: 14, at: 1 });
        d.text([240, 205], 'Birds fly high.', { size: 14, at: 1.2 });
      },
      ['fly', 'cup'],
    ),
    step(
      'bridge',
      bi('The bridge is old: noun. We bridge the stream with a plank: verb. The plank joins the two sides.', 'The bridge is old: noun। We bridge the stream with a plank: verb। तख़्ता दोनों किनारों को जोड़ता है।'),
      d => {
        halves(d, 'noun', 'verb');
        water(d, 150, 175, 0.2, 20, 140);
        d.line([20, 120], [140, 120], { stroke: 3, at: 0.3 });
        d.path(arc([80, 172], 50, 180, 360, 14, 40), { stroke: 2.5, at: 0.4 });
        water(d, 150, 175, 0.5, 180, 300);
        d.line([175, 140], [305, 140], { role: 'accent', stroke: 5, at: 0.8 });
        front(d, { at: [205, 140], height: 50, look: 'boy', start: 1, move: { at: 1.4, dur: 1.6, translate: [70, 0] } });
        d.text([80, 205], 'The bridge is old.', { size: 14, at: 1 });
        d.text([240, 205], 'We bridge the stream.', { size: 14, at: 1.2 });
      },
      ['bridge'],
      q(bi('In "Birds fly high", what is fly?', '"Birds fly high" में fly क्या है?'), [w('a verb'), w('a noun')], 0, bi('It names what the birds do, an action.', 'यह पक्षियों का काम बताता है, इसलिए verb।')),
    ),
  ],
};

const sOpposites: Lesson = {
  id: 'c5-english-ch3-s-opposites',
  section: 'write',
  title: bi('Opposites that begin with s', 's से शुरू होने वाले विलोम'),
  steps: [
    step(
      'animals',
      bi('An elephant is large; an ant is small. A hare is fast; a snail is slow.', 'हाथी बड़ा (large) है; चींटी छोटी (small)। खरगोश तेज़ (fast) है; घोंघा धीमा (slow)।'),
      d => {
        pic(d, 'elephant', [62, 58], 42);
        pic(d, 'ant', [260, 90], 10, 0.4);
        d.text([170, 92], 'large × small', { size: 17, role: 'accent', at: 0.7 });
        pic(d, 'hare', [60, 175], 22, 0.9);
        pic(d, 'snail', [260, 180], 16, 1.1);
        d.text([165, 190], 'fast × slow', { size: 17, role: 'accent', at: 1.3 });
      },
      ['small', 'slow', 'elephant'],
    ),
    step(
      'lines',
      bi('A curved line bends; a straight line does not. A blunt pencil is round at the tip; a sharp one is pointed.', 'मुड़ी (curved) रेखा झुकती है; सीधी (straight) नहीं। blunt पेंसिल की नोक गोल है; sharp की नुकीली।'),
      d => {
        d.path(Array.from({ length: 13 }, (_, i): Pt => [30 + i * 7, 70 + 18 * Math.sin(i * 0.6)]), { stroke: 3 });
        d.line([200, 70], [300, 70], { stroke: 3, at: 0.3 });
        d.text([160, 40], 'curved × straight', { size: 17, role: 'accent', at: 0.6 });
        d.poly([[30, 155], [110, 155], [122, 165], [110, 175], [30, 175]], { stroke: 2.5, at: 0.9 });
        d.poly([[200, 155], [280, 155], [305, 165], [280, 175], [200, 175]], { stroke: 2.5, at: 1.1 });
        d.text([160, 212], 'blunt × sharp', { size: 17, role: 'accent', at: 1.4 });
      },
      ['straight', 'sharp'],
    ),
    step(
      'list',
      bi('More opposites with s: weak and strong, rough and smooth, finish and start, complicated and simple.', 's वाले और विलोम: weak-strong, rough-smooth, finish-start, complicated-simple।'),
      d => {
        S_OPPOSITES.filter(([word]) => !['large', 'fast', 'curved', 'blunt'].includes(word)).forEach(([word, opposite], i) => {
          const y = 34 + i * 28;
          d.text([150, y], word, { size: 17, anchor: 'end', at: i * 0.2 });
          d.text([160, y], '×', { size: 17, at: i * 0.2 + 0.05 });
          d.text([172, y], opposite, { size: 17, anchor: 'start', role: 'accent', at: i * 0.2 + 0.1 });
        });
      },
      ['subtraction', 'spicy'],
      q(bi('Which s word is the opposite of finish?', 'finish का विलोम, जो s से शुरू हो?'), [w('start'), w('stop'), w('slow')], 0, bi('We start a race and then finish it.', 'हम दौड़ start करते हैं और फिर finish।')),
    ),
  ],
};

const vibgyor: Lesson = {
  id: 'c5-english-ch3-vibgyor',
  section: 'write',
  title: bi('VIBGYOR: the rainbow colours', 'VIBGYOR: इंद्रधनुष के रंग'),
  steps: [
    step(
      'bands',
      bi('A rainbow has seven colours in a fixed order. VIBGYOR helps us remember them: V is the inside band and R the outside band.', 'इंद्रधनुष में सात रंग एक तय क्रम में होते हैं। VIBGYOR याद रखने में मदद करता है: V सबसे अंदर, R सबसे बाहर।'),
      d => {
        ground(d, 190);
        bands(d, [160, 190], 50, 7, 14, 0, true);
        d.text([160, 40], 'VIBGYOR', { size: 20, role: 'accent', at: 1.6 });
      },
      ['rainbow', 'colour'],
    ),
    step(
      'names',
      bi('Each letter starts a colour name: violet, indigo, blue, green, yellow, orange, red.', 'हर अक्षर एक रंग के नाम से शुरू होता है: violet, indigo, blue, green, yellow, orange, red।'),
      d => {
        VIBGYOR.forEach(([letter, colour], i) => {
          const y = 30 + i * 28;
          card(d, [120, y], letter, { size: 15, w: 28, h: 24, at: i * 0.2 });
          d.text([150, y + 6], colour, { size: 18, anchor: 'start', at: i * 0.2 + 0.1 });
        });
      },
      ['violet', 'indigo', 'blue', 'green', 'yellow', 'orange', 'red'],
    ),
    step(
      'sunlight',
      bi('Sunlight passes through raindrops. Inside, the light splits into seven colours, and we see a rainbow.', 'धूप बारिश की बूँदों से गुज़रती है। अंदर रोशनी सात रंगों में बँट जाती है, और हमें इंद्रधनुष दिखता है।'),
      d => {
        thing(d, 'sun', { at: [45, 60], size: 24 });
        d.line([75, 75], [140, 115], { stroke: 3, at: 0.4 });
        thing(d, 'drop', { at: [160, 125], size: 26, start: 0.5 });
        for (let i = 0; i < 7; i++) {
          d.line([182, 128], [290, 80 + i * 16], { role: i % 2 === 0 ? 'accent' : 'ink', stroke: 2, at: 1 + i * 0.08 });
        }
        d.text([250, 215], '7 colours', { size: 17, role: 'accent', at: 1.7 });
      },
      ['sun', 'light', 'drop'],
      q(bi('In VIBGYOR, which colour does G stand for?', 'VIBGYOR में G किस रंग के लिए है?'), [w('green'), w('grey'), w('gold')], 0, bi('V I B G: violet, indigo, blue, green.', 'V I B G: violet, indigo, blue, green।')),
    ),
  ],
};

const spices: Lesson = {
  id: 'c5-english-ch3-spices',
  section: 'write',
  title: bi('Colours in the kitchen', 'रसोई के रंग'),
  steps: [
    step(
      'one',
      bi('Spices add colour and taste. A dry chilli is red, garlic is white and curry leaves are green.', 'मसाले रंग और स्वाद देते हैं। सूखी मिर्च लाल (red), लहसुन सफ़ेद (white), करी पत्ते हरे (green) होते हैं।'),
      d => {
        pic(d, 'chilli', [60, 90], 34);
        pic(d, 'garlic', [160, 90], 34, 0.3);
        thing(d, 'leaf', { at: [250, 80], size: 22, start: 0.6 });
        thing(d, 'leaf', { at: [272, 102], size: 20, start: 0.7 });
        (['dry chilli', 'garlic', 'curry leaves'] as const).forEach((item, i) => {
          const colour = SPICES.find(([name]) => name === item)?.[1] ?? '';
          d.text([60 + i * 100, 160], item, { size: 15, at: 0.9 + i * 0.2 });
          d.text([60 + i * 100, 190], colour, { size: 17, role: 'accent', at: 1 + i * 0.2 });
        });
      },
      ['chilli', 'garlic', 'red', 'white', 'green'],
    ),
    step(
      'two',
      bi('Peppercorns are black. Cinnamon and cloves are brown.', 'काली मिर्च (peppercorns) काली (black) होती है। दालचीनी और लौंग भूरी (brown) होती हैं।'),
      d => {
        [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1], [2, 0], [-2, 0]].forEach(([dx, dy], i) => d.circle([60 + (dx ?? 0) * 13, 90 + (dy ?? 0) * 13], 6, { stroke: 2, fill: 'ink', fillOpacity: 1, at: i * 0.05 }));
        d.rect([130, 80], [190, 100], { stroke: 2.5, at: 0.4 });
        d.path(arc([130, 90], 10, 90, 450, 12, 10), { stroke: 2, at: 0.5 });
        [[240, 80], [270, 95]].forEach(([x, y], i) => {
          d.line([x ?? 0, y ?? 0], [(x ?? 0) + 4, (y ?? 0) + 30], { stroke: 3, at: 0.7 + i * 0.1 });
          d.circle([x ?? 0, y ?? 0], 6, { stroke: 2.5, at: 0.7 + i * 0.1 });
        });
        (['peppercorns', 'cinnamon', 'cloves'] as const).forEach((item, i) => {
          const colour = SPICES.find(([name]) => name === item)?.[1] ?? '';
          d.text([60 + i * 100, 160], item, { size: 15, at: 0.9 + i * 0.2 });
          d.text([60 + i * 100, 190], colour, { size: 17, role: 'accent', at: 1 + i * 0.2 });
        });
      },
      ['pepper', 'black', 'brown'],
      q(bi('What colour is garlic?', 'लहसुन (garlic) किस रंग का होता है?'), [w('white'), w('black'), w('green')], 0, bi('A garlic bulb is white.', 'लहसुन सफ़ेद होता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Do and Did you know.

const mixing: Lesson = {
  id: 'c5-english-ch3-mixing',
  section: 'do',
  title: bi('Mixing colours', 'रंग मिलाना'),
  steps: [0, 1].map(k =>
    step(
      k === 0 ? 'two' : 'more',
      k === 0
        ? bi('Mix two colours to get a new one: red and blue make purple, yellow and blue make green, red and yellow make orange.', 'दो रंग मिलाकर नया रंग: red + blue = purple, yellow + blue = green, red + yellow = orange।')
        : bi('More mixes: red and white make pink, red and black make maroon. Red, yellow and blue together make brown.', 'और: red + white = pink, red + black = maroon। red, yellow और blue मिलकर brown।'),
      d => {
        MIXES.slice(k * 3, k * 3 + 3).forEach(([parts, result], i) => mixRow(d, 50 + i * 70, parts, result, i * 0.8));
      },
      k === 0 ? ['red', 'blue', 'purple', 'yellow', 'green', 'orange'] : ['white', 'pink', 'black', 'brown'],
      k === 1 ? q(bi('red + yellow = ?', 'red + yellow = ? (नया रंग)'), [w('orange'), w('purple'), w('green')], 0, bi('Red and yellow together make orange.', 'red और yellow मिलकर orange बनता है।')) : undefined,
    ),
  ),
};

const newtonDisc: Lesson = {
  id: 'c5-english-ch3-newton-disc',
  section: 'fun',
  title: bi('Newton’s spinning disc', 'न्यूटन की घूमने वाली चकती'),
  steps: [
    step(
      'disc',
      bi('Isaac Newton made a disc and painted the seven rainbow colours on it, one in each slice.', 'आइज़क न्यूटन ने एक चकती बनाई और उस पर इंद्रधनुष के सात रंग रंगे, हर टुकड़े में एक।'),
      d => {
        disc(d, [160, 115], 80, 0);
      },
      ['colour'],
    ),
    step(
      'spin',
      bi('When the disc spins very fast, our eyes see white. White light is made of many colours.', 'जब चकती बहुत तेज़ घूमती है, आँखों को सफ़ेद दिखता है। सफ़ेद रोशनी कई रंगों से बनी है।'),
      d => {
        disc(d, [120, 120], 70, 0, { at: 0.6, dur: 2 });
        arrow(d, [205, 120], [235, 120], { at: 2.4 });
        d.circle([270, 120], 36, { stroke: 3, fill: 'tint', fillOpacity: 1, at: 2.6 });
        d.text([270, 125], 'white', { size: 15, at: 2.8 });
      },
      ['spin', 'white', 'light'],
      q(bi('What do our eyes see when the disc spins fast?', 'चकती तेज़ घूमे तो आँखों को क्या दिखता है?'), [w('white'), w('red'), w('black')], 0, bi('The seven colours mix and look white.', 'सातों रंग मिलकर सफ़ेद दिखते हैं।')),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 5,
  subject: 'english',
  number: 3,
  topicId: 'class5.english.3',
  title: chapterTitle(5, 'english', 3),
  sections: [
    { id: 'poem', title: bi('The poem: The Rainbow', 'कविता: The Rainbow'), ref: '3' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '3' },
    { id: 'learn', title: bi('Let us Learn and Speak', 'सीखें और कहें'), ref: '3' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '3' },
    { id: 'do', title: bi('Let us Do: colours', 'करके देखें: रंग'), ref: '3' },
    { id: 'fun', title: bi('Did you know?', 'क्या तुम जानते हो?'), ref: '3' },
  ],
  lessons: [boatsShips, rainbowBridge, newWords, jumble, wordFamilies, feelings, friendWords, nounVerb, sOpposites, vibgyor, spices, mixing, newtonDisc],
};
