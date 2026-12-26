/**
 * Picture lessons for Class 3 English, chapter 1: Colours (रंग). Book: Santoor, cesa101.pdf (pages 1 to 14, with the
 * Unit 1 picture story). English words stay in English in both languages; the Hindi caption explains them.
 * Sound tasks become visual: "say aloud" word starts (gr, cr, dr, pr) are shown as the first two letters marked;
 * the colour-reading game (read the ink colour, not the word) is left out because colour may not show truly.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, draw, markedWord, pic, ringBox, say, spread, tick, tiles, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// Unit 1 picture story (pages 1 and 2): the hen and the duck go to the fair.

/** Wavy lines of a stream from y0 down. */
function stream(d: Draw, y0: number, x0 = 16, x1 = 304, at = 0): void {
  [0, 22, 44].forEach((dy, k) => {
    const pts: Pt[] = [];
    for (let x = x0; x <= x1; x += 8) {
      pts.push([x, y0 + dy + 3 * Math.sin((x + k * 10) / 9)]);
    }
    d.path(pts, { role: 'primary', stroke: 2, at: at + k * 0.1 });
  });
}

/** In our picture: 3 chicks and 3 ducklings. */
export const CHICKS = 3;
export const DUCKLINGS = 3;

const fairTrip: Lesson = {
  id: 'c3-english-ch1-fair-trip',
  section: 'picture',
  title: bi('The hen and the duck go to the fair', 'मुर्गी और बत्तख मेले चलीं'),
  steps: [
    step(
      'invite',
      bi('The duck asks her friend the hen to come to the village fair. The hen brings her chicks.', 'बत्तख (duck) अपनी दोस्त मुर्गी (hen) को गाँव के मेले (fair) में बुलाती है। मुर्गी अपने चूज़े (chicks) साथ लाती है।'),
      d => {
        ground(d);
        animal(d, 'hen', { at: [112, 196], scale: 1.4, start: 0 });
        spread(CHICKS, 22, 50).forEach((x, i) => draw(d, 'chick', { at: [x, 196], size: 10, start: 0.4 + i * 0.15 }));
        draw(d, 'duck', { at: [210, 196], size: 32, facing: 'left', start: 0.8 });
        spread(DUCKLINGS, 24, 270).forEach((x, i) => draw(d, 'duckling', { at: [x, 196], size: 12, facing: 'left', start: 1.2 + i * 0.15 }));
        say(d, [196, 60], ['Come with me', 'to the fair!'], [204, 140], { at: 2 });
      },
      ['hen', 'duck', 'chicks', 'fair'],
    ),
    step(
      'stream',
      bi('On the way they reach a stream. The hen cannot swim. How will they cross?', 'रास्ते में एक नदी-नाला (stream) आता है। मुर्गी तैर (swim) नहीं सकती। वे पार कैसे जाएँ?'),
      d => {
        d.line([16, 150], [130, 150], { role: 'grid', stroke: 2 });
        stream(d, 160, 16, 304, 0.2);
        animal(d, 'hen', { at: [70, 150], scale: 1.2, start: 0.4 });
        draw(d, 'duck', { at: [118, 150], size: 26, start: 0.6 });
        say(d, [92, 54], ['I cannot swim!'], [74, 104], { at: 1.4 });
        d.text([230, 120], '?', { size: 40, role: 'accent', at: 2.2 });
      },
      ['swim'],
      q(bi('Why can the hen not cross the stream?', 'मुर्गी नदी-नाला पार क्यों नहीं कर सकती?'), [w('She cannot swim.'), w('She is sleeping.'), w('She is very big.')], 0, bi('A hen cannot swim. A duck can.', 'मुर्गी तैर नहीं सकती। बत्तख तैर सकती है।')),
    ),
    step(
      'plan',
      bi('The duck says, "I have a plan." Ducks can swim.', 'बत्तख कहती है, "मेरे पास एक तरकीब (plan) है।" बत्तखें तैर सकती हैं।'),
      d => {
        d.line([16, 150], [130, 150], { role: 'grid', stroke: 2 });
        stream(d, 160);
        animal(d, 'hen', { at: [70, 150], scale: 1.2, start: 0 });
        draw(d, 'duck', { at: [118, 150], size: 26, start: 0 });
        say(d, [200, 60], ['I have a plan!'], [130, 112], { at: 0.6 });
      },
      ['plan', 'duck'],
    ),
    step(
      'cross',
      bi('The hen sits on the duck. Each chick sits on a duckling. They all cross the stream together.', 'मुर्गी बत्तख की पीठ पर बैठती है। हर चूज़ा एक बत्तख के बच्चे (duckling) पर। सब साथ में नदी पार करते हैं।'),
      d => {
        stream(d, 172, 16, 304, 0);
        const go = { at: 1, dur: 3, translate: [110, 0] as Pt };
        draw(d, 'duck', { at: [56, 192], size: 32, start: 0.2, move: go });
        animal(d, 'hen', { at: [52, 174], scale: 0.85, start: 0.4, move: go });
        spread(DUCKLINGS, 40, 80).forEach((x, i) => {
          draw(d, 'duckling', { at: [x, 228], size: 14, start: 0.5 + i * 0.1, move: go });
          draw(d, 'chick', { at: [x - 2, 220], size: 7, start: 0.6 + i * 0.1, move: go });
        });
      },
      ['duckling', 'chicks', 'help'],
      q(bi('How do the hen and the chicks cross?', 'मुर्गी और चूज़े पार कैसे जाते हैं?'), [w('on the backs of the ducks'), w('in a boat'), w('they swim')], 0, bi('The ducks swim. The hen and chicks sit on them.', 'बत्तखें तैरती हैं। मुर्गी और चूज़े उनकी पीठ पर बैठते हैं।')),
    ),
  ],
};

/** Page 3: animals and their young ones. */
export const YOUNG_ONES: ReadonlyArray<readonly [string, string]> = [
  ['duck', 'duckling'],
  ['hen', 'chick'],
  ['cow', 'calf'],
  ['cat', 'kitten'],
  ['dog', 'puppy'],
];

/** One row: grown-up animal, arrow, young one, with words under them. */
function youngRow(d: Draw, [big, small]: readonly [string, string], y: number, at: number): void {
  pic(d, big, [80, y], 24, at);
  d.text([80, y + 44], big, { size: 16, at: at + 0.2 });
  arrow(d, [130, y + 10], [180, y + 10], { at: at + 0.6 });
  pic(d, small, [230, y + 6], small === 'chick' || small === 'duckling' ? 13 : 22, at + 1);
  d.text([230, y + 44], small, { size: 16, at: at + 1.2 });
}

const youngOnes: Lesson = {
  id: 'c3-english-ch1-young-ones',
  section: 'picture',
  title: bi('Animals and their young ones', 'जानवर और उनके बच्चे'),
  steps: [
    step('duck-hen', bi('A young duck is a duckling. A young hen is a chick.', 'बत्तख का बच्चा: duckling। मुर्गी का बच्चा: chick।'), d => {
      youngRow(d, YOUNG_ONES[0] ?? ['duck', 'duckling'], 50, 0);
      youngRow(d, YOUNG_ONES[1] ?? ['hen', 'chick'], 140, 1.6);
    }, ['duck', 'duckling', 'hen', 'chicks']),
    step('cow-cat', bi('A young cow is a calf. A young cat is a kitten.', 'गाय का बच्चा: calf (बछड़ा)। बिल्ली का बच्चा: kitten।'), d => {
      youngRow(d, YOUNG_ONES[2] ?? ['cow', 'calf'], 50, 0);
      youngRow(d, YOUNG_ONES[3] ?? ['cat', 'kitten'], 140, 1.6);
    }, ['cow', 'calf', 'cat', 'kitten']),
    step(
      'dog',
      bi('A young dog is a puppy.', 'कुत्ते का बच्चा: puppy (पिल्ला)।'),
      d => youngRow(d, YOUNG_ONES[4] ?? ['dog', 'puppy'], 90, 0),
      ['dog', 'young'],
      q(bi('A young cat is a ___.', 'बिल्ली का बच्चा क्या कहलाता है?'), [w('kitten'), w('puppy'), w('calf')], 0, bi('cat and kitten go together.', 'cat का बच्चा kitten है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The poem (page 4), told in our own words: two children share their crayons.

/** The first child ("you") has these crayons; the second ("I") has the others. */
export const YOUR_CRAYONS = ['red', 'yellow', 'blue'] as const;
export const MY_CRAYONS = ['green', 'purple', 'black'] as const;
export const FULL_PACK = YOUR_CRAYONS.length + MY_CRAYONS.length;
const CRAYON_Y = [42, 72, 102];

/** A box of crayons with colour words, top-left corner x0. Returns the crayon centres. */
function crayonBox(d: Draw, x0: number, who: string, colours: readonly string[], at: number): Pt[] {
  d.rect([x0, 14], [x0 + 130, 118], { role: 'grid', stroke: 2, at });
  d.text([x0 + 65, 30], who, { size: 13, at });
  return colours.map((c, i) => {
    const y = CRAYON_Y[i] ?? 0;
    draw(d, 'crayon', { at: [x0 + 28, y + 8], size: 14, start: at + 0.3 + i * 0.3 });
    d.text([x0 + 50, y + 13], c, { size: 16, anchor: 'start', at: at + 0.4 + i * 0.3 });
    return [x0 + 28, y + 8] as Pt;
  });
}

function twoChildren(d: Draw, at: number): void {
  front(d, { at: [85, 232], pose: 'stand', look: 'girl', height: 88, start: at });
  front(d, { at: [235, 232], pose: 'stand', look: 'boy', height: 88, start: at + 0.2 });
}

const poem: Lesson = {
  id: 'c3-english-ch1-crayons-poem',
  section: 'poem',
  title: bi('The poem: two friends and their crayons', 'कविता: दो दोस्त और उनके crayons'),
  steps: [
    step(
      'two',
      bi('Two friends have crayons. One has red, yellow and blue. The other has green, purple and black.', 'दो दोस्तों के पास crayons हैं। एक के पास red, yellow, blue हैं। दूसरे के पास green, purple, black हैं।'),
      d => {
        twoChildren(d, 0);
        crayonBox(d, 20, 'you have', YOUR_CRAYONS, 0.6);
        crayonBox(d, 170, 'I have', MY_CRAYONS, 1.8);
      },
      ['crayon', 'red', 'yellow', 'blue'],
      q(bi('How many children are in the poem?', 'कविता में कितने बच्चे हैं?'), [w('2'), w('3'), w('6')], 0, bi('Two friends talk about their crayons.', 'दो दोस्त अपने crayons की बात करते हैं।')),
    ),
    step(
      'need',
      bi('One friend needs red. The other needs black. So they swap.', 'एक दोस्त को red चाहिए। दूसरे को black चाहिए। तो वे आपस में बदल लेते हैं।'),
      d => {
        twoChildren(d, 0);
        const a = crayonBox(d, 20, 'you have', YOUR_CRAYONS, 0);
        const b = crayonBox(d, 170, 'I have', MY_CRAYONS, 0);
        const red = a[0] ?? [48, 50];
        const black = b[2] ?? [198, 110];
        d.circle(red, 20, { role: 'accent', dash: true, stroke: 2.5, at: 1 });
        d.circle(black, 20, { role: 'accent', dash: true, stroke: 2.5, at: 1.4 });
        arrow(d, [112, 138], [208, 138], { at: 2 });
        d.text([160, 158], 'red', { size: 16, at: 2.2 });
        arrow(d, [208, 178], [112, 178], { at: 2.8 });
        d.text([160, 198], 'black', { size: 16, at: 3 });
      },
      ['share', 'red', 'black'],
      q(bi('Which colour does the second friend need?', 'दूसरे दोस्त को कौन-सा रंग चाहिए?'), [w('red'), w('green'), w('purple')], 0, bi('He has black. He needs red.', 'उसके पास black है। उसे red चाहिए।')),
    ),
    step(
      'full',
      bi(`They share. Now they have a full pack: ${YOUR_CRAYONS.length} + ${MY_CRAYONS.length} = ${FULL_PACK} crayons.`, `वे बाँटते (share) हैं। अब पूरा डिब्बा (full pack) है: ${YOUR_CRAYONS.length} + ${MY_CRAYONS.length} = ${FULL_PACK} crayons।`),
      d => {
        draw(d, 'crayonPack', { at: [160, 92], size: 62, start: 0 });
        [...YOUR_CRAYONS, ...MY_CRAYONS].forEach((c, i) => d.text([40 + i * 48, 190], c, { size: 14, at: 0.8 + i * 0.25 }));
        d.text([160, 222], `${YOUR_CRAYONS.length} + ${MY_CRAYONS.length} = ${FULL_PACK}`, { size: 18, role: 'accent', at: 2.6 });
      },
      ['share', 'full', 'crayon'],
      q(bi('How many crayons are in the full pack?', 'पूरे डिब्बे में कितने crayons हैं?'), [3, FULL_PACK, 9].map(n => w(String(n))), 1, bi(`${YOUR_CRAYONS.length} and ${MY_CRAYONS.length} make ${FULL_PACK}.`, `${YOUR_CRAYONS.length} और ${MY_CRAYONS.length} मिलकर ${FULL_PACK} होते हैं।`)),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 6: hidden colours (letters mixed up).

/** The book's jumbled words and the colours they hide. */
export const HIDDEN: ReadonlyArray<readonly [string, string]> = [
  ['LEBU', 'BLUE'],
  ['LYLEWO', 'YELLOW'],
  ['RENEG', 'GREEN'],
  ['RUPPEL', 'PURPLE'],
  ['NROBW', 'BROWN'],
];

/** For each letter of `jumbled`, its place in `word` (each place used once). */
export function unjumble(jumbled: string, word: string): number[] {
  const used = new Set<number>();
  return Array.from(jumbled).map(ch => {
    const j = Array.from(word).findIndex((c, k) => c === ch && !used.has(k));
    used.add(j);
    return j;
  });
}

const TILE = 30;
const tileX = (i: number, n: number): number => 160 + (i - (n - 1) / 2) * (TILE + 6);

/** The jumbled tiles slide down into the right order. */
function sortTiles(d: Draw, jumbled: string, word: string): void {
  const n = word.length;
  const to = unjumble(jumbled, word);
  d.text([40, 72], 'mixed', { size: 13, anchor: 'start', role: 'grid' });
  d.text([40, 172], 'colour', { size: 13, anchor: 'start', role: 'grid' });
  Array.from(jumbled).forEach((ch, i) => {
    const x = tileX(i, n);
    const move = { at: 1 + i * 0.5, dur: 0.6, translate: [tileX(to[i] ?? 0, n) - x, 100] as Pt };
    d.rect([x - TILE / 2, 85], [x + TILE / 2, 85 + TILE], { role: 'grid', dash: true, stroke: 1.5, at: 0.1 * i, dur: 0.2 });
    d.text([x, 85 + TILE * 0.75], ch, { size: 20, role: 'grid', at: 0.1 * i + 0.1 });
    d.rect([x - TILE / 2, 85], [x + TILE / 2, 85 + TILE], { stroke: 2.5, at: 0.1 * i, dur: 0.2, move });
    d.text([x, 85 + TILE * 0.75], ch, { size: 20, at: 0.1 * i + 0.1, move });
  });
}

const hidden: Lesson = {
  id: 'c3-english-ch1-hidden-colours',
  section: 'words',
  title: bi('Find the hidden colour', 'छिपा हुआ रंग ढूँढो'),
  steps: HIDDEN.map(([jumbled, word], k) =>
    step(
      word.toLowerCase(),
      bi(`The letters ${jumbled} are mixed up. Put them in order: ${word}.`, `${jumbled} के अक्षर उलट-पुलट हैं। सही क्रम में रखो: ${word}।`),
      d => sortTiles(d, jumbled, word),
      [word.toLowerCase()],
      k === HIDDEN.length - 1
        ? q(bi(`Which colour hides in ${jumbled}?`, `${jumbled} में कौन-सा रंग छिपा है?`), [w('BROWN'), w('BLUE'), w('GREEN')], 0, bi('B, R, O, W, N make BROWN.', 'B, R, O, W, N से BROWN बनता है।'))
        : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 6: words that start with gr, cr, dr and pr (read, not heard).

/** The two-letter starts, and the words we draw for each (from the book's lists). */
export const STARTS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['gr', ['grapes', 'grandmother']],
  ['cr', ['crayon', 'crab', 'crow']],
  ['dr', ['drum', 'dress']],
  ['pr', ['prize', 'present']],
];

const starts: Lesson = {
  id: 'c3-english-ch1-word-starts',
  section: 'words',
  title: bi('Words that start with gr, cr, dr, pr', 'gr, cr, dr, pr से शुरू होने वाले शब्द'),
  steps: STARTS.map(([start, words], k) =>
    step(
      start,
      bi(`Look at the first two letters: ${start}. ${words.join(', ')}.`, `पहले दो अक्षर देखो: ${start}। ${words.join(', ')}।`),
      d => {
        tiles(d, [160, 34], start, { tile: 34, mark: [0, 1], at: 0 });
        const xs = spread(words.length, words.length > 2 ? 96 : 130);
        words.forEach((word, i) => {
          pic(d, word, [xs[i] ?? 160, 112], word === 'grandmother' ? 30 : 30, 0.6 + i * 0.6);
          markedWord(d, [xs[i] ?? 160, 180], word, [0, 1], { size: 17, at: 0.9 + i * 0.6 });
        });
      },
      words.filter(x => ['crayon', 'grapes', 'grandmother', 'drum', 'dress'].includes(x)),
      k === 1
        ? q(bi('Which word starts with cr?', 'कौन-सा शब्द cr से शुरू होता है?'), [w('crab'), w('grass'), w('drum')], 0, bi('crab: c and r come first.', 'crab में पहले c और r आते हैं।'))
        : k === 3
          ? q(bi('prize starts with which two letters?', 'prize किन दो अक्षरों से शुरू होता है?'), [w('pr'), w('dr'), w('gr')], 0, bi('p and r come first in prize.', 'prize में पहले p और r आते हैं।'))
          : undefined,
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 7: action words.

/** Two rows of the book's word list; `true` marks an action word. */
export const ACTION_ROWS: ReadonlyArray<ReadonlyArray<readonly [string, boolean]>> = [
  [['carrot', false], ['laugh', true], ['dance', true], ['leg', false], ['eat', true]],
  [['cry', true], ['swim', true], ['potato', false], ['sleep', true], ['play', true]],
];

/** A row of word cards; the action words get a dashed ring and a tick, the others a cross. */
function actionRow(d: Draw, row: ReadonlyArray<readonly [string, boolean]>): void {
  const xs = spread(row.length, 58);
  row.forEach(([word, action], i) => {
    const x = xs[i] ?? 160;
    card(d, [x, 110], word, { size: 14, w: 54, at: i * 0.2 });
    const t = 1.4 + i * 0.4;
    if (action) {
      ringBox(d, [x - 30, 90], [x + 30, 130], t);
      tick(d, [x, 158], t + 0.2);
    } else {
      cross(d, [x, 158], t + 0.2);
    }
  });
}

const actions: Lesson = {
  id: 'c3-english-ch1-action-words',
  section: 'grammar',
  title: bi('Action words', 'काम बताने वाले शब्द (action words)'),
  steps: [
    step('do', bi('Action words tell what we do: run, jump, eat.', 'action words बताते हैं कि हम क्या करते हैं: run (दौड़ना), jump (कूदना), eat (खाना)।'), d => {
      ground(d);
      (['run', 'jump', 'eat'] as const).forEach((pose, i) => {
        const x = 60 + i * 100;
        person(d, { at: [x, pose === 'jump' ? 176 : 196], pose, look: i === 1 ? 'girl' : 'boy', height: 110, start: i * 0.6 });
        d.text([x, 222], pose, { size: 18, role: 'accent', at: i * 0.6 + 0.4 });
      });
    }, ['action', 'run', 'jump', 'eat']),
    step('row-1', bi('carrot and leg are names of things. laugh, dance and eat are action words.', 'carrot और leg चीज़ों के नाम हैं। laugh, dance, eat काम बताते हैं।'), d => actionRow(d, ACTION_ROWS[0] ?? []), ['laugh', 'dance', 'eat', 'carrot']),
    step(
      'row-2',
      bi('potato is a thing. cry, swim, sleep and play are action words.', 'potato एक चीज़ है। cry, swim, sleep, play काम बताते हैं।'),
      d => actionRow(d, ACTION_ROWS[1] ?? []),
      ['swim', 'sleep', 'play'],
      q(bi('Which one is an action word?', 'इनमें से action word कौन-सा है?'), [w('jump'), w('book'), w('sun')], 0, bi('We can jump. A book and the sun are things.', 'हम jump कर सकते हैं। book और sun चीज़ें हैं।')),
    ),
  ],
};

/** Our own word search (the book's grid is not copied): rows, and where each word lies. */
export const GRID = ['WALKT', 'GIVEO', 'HELPP', 'SEEME', 'YAWNN'] as const;
export const FOUND: ReadonlyArray<{ word: string; row: number; col: number; down: boolean }> = [
  { word: 'WALK', row: 0, col: 0, down: false },
  { word: 'GIVE', row: 1, col: 0, down: false },
  { word: 'HELP', row: 2, col: 0, down: false },
  { word: 'SEE', row: 3, col: 0, down: false },
  { word: 'YAWN', row: 4, col: 0, down: false },
  { word: 'OPEN', row: 1, col: 4, down: true },
];
const CELL = 30;
const G0: Pt = [40, 40];

function letterGrid(d: Draw): void {
  GRID.forEach((row, r) =>
    Array.from(row).forEach((ch, c) => {
      d.rect([G0[0] + c * CELL, G0[1] + r * CELL], [G0[0] + (c + 1) * CELL, G0[1] + (r + 1) * CELL], { role: 'grid', stroke: 1.5, at: 0 });
      d.text([G0[0] + c * CELL + CELL / 2, G0[1] + r * CELL + CELL * 0.72], ch, { size: 18, at: 0.1 + r * 0.1 });
    }),
  );
}

const wordSearch: Lesson = {
  id: 'c3-english-ch1-word-search',
  section: 'grammar',
  title: bi('Find the action words', 'action words ढूँढो'),
  steps: [
    step('grid', bi('Six action words hide in these letters. Some go across. One goes down.', 'इन अक्षरों में छह action words छिपे हैं। कुछ आड़े हैं। एक खड़ा (नीचे की ओर) है।'), d => {
      letterGrid(d);
      FOUND.forEach((f, i) => d.text([250, 50 + i * 26], f.word.toLowerCase(), { size: 16, at: 1 + i * 0.2 }));
    }),
    step(
      'found',
      bi('walk, give, help, see and yawn go across. open goes down.', 'walk, give, help, see, yawn आड़े हैं। open ऊपर से नीचे है।'),
      d => {
        letterGrid(d);
        FOUND.forEach((f, i) => {
          const t = 0.8 + i * 0.6;
          const a: Pt = [G0[0] + f.col * CELL + 3, G0[1] + f.row * CELL + 3];
          const len = f.word.length * CELL - 6;
          const b: Pt = f.down ? [a[0] + CELL - 6, a[1] + len] : [a[0] + len, a[1] + CELL - 6];
          ringBox(d, a, b, t);
          d.text([250, 50 + i * 26], f.word.toLowerCase(), { size: 16, at: 0.2 });
          tick(d, [290, 44 + i * 26], t + 0.2, 7);
        });
      },
      ['walk', 'help', 'see', 'open'],
      q(bi('Which word goes down?', 'कौन-सा शब्द ऊपर से नीचे जाता है?'), [w('open'), w('walk'), w('help')], 0, bi('O, P, E, N go down the last column.', 'आख़िरी खाने में O, P, E, N नीचे की ओर हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 8 to 12: the 26 letters, and sentences where one letter comes again and again.

export const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

/** Three of the book's letter sentences, with the pictures we draw for them. */
export const LETTER_LINES: ReadonlyArray<{ letter: string; line: string; pics: readonly string[] }> = [
  { letter: 'b', line: 'Basu has a bat and a ball.', pics: ['bat', 'ball'] },
  { letter: 'f', line: 'Faiz feeds a fish.', pics: ['boy', 'fish'] },
  { letter: 's', line: 'Six sparrows sit on a sack.', pics: ['bird', 'sack'] },
];
/** How many words of a line start with its letter. */
export const startCount = (line: string, letter: string): number => line.split(' ').filter(x => x.toLowerCase().startsWith(letter)).length;
const marks = (line: string, letter: string): number[] => Array.from(line).flatMap((ch, i) => (ch.toLowerCase() === letter ? [i] : []));

const letters: Lesson = {
  id: 'c3-english-ch1-letters',
  section: 'alphabet',
  title: bi('26 letters, and letters that come again', '26 अक्षर, और बार-बार आने वाले अक्षर'),
  steps: [
    step('abc', bi(`English has ${ALPHABET.length} letters, from A to Z.`, `अंग्रेज़ी में ${ALPHABET.length} अक्षर हैं, A से Z तक।`), d => {
      ALPHABET.forEach((l, i) => {
        const x = 40 + (i % 9) * 30;
        const y = 50 + Math.floor(i / 9) * 50;
        d.rect([x - 13, y - 18], [x + 13, y + 14], { role: 'grid', stroke: 1.5, at: i * 0.08 });
        d.text([x, y + 4], l, { size: 18, at: i * 0.08 + 0.05 });
      });
      d.text([160, 205], `${ALPHABET.length} letters`, { size: 18, role: 'accent', at: 2.6 });
    }, ['alphabet', 'english']),
    ...LETTER_LINES.map(({ letter, line, pics }, k) =>
      step(
        letter,
        bi(`${line} Look: the letter ${letter} comes again and again.`, `${line} देखो: ${letter} अक्षर बार-बार आता है।`),
        d => {
          card(d, [160, 32], `${letter.toUpperCase()} ${letter}`, { size: 22, at: 0 });
          const xs = spread(pics.length, 120);
          pics.forEach((p, i) => {
            if (p === 'bird') {
              [0, 1, 2, 3, 4, 5].forEach(j => pic(d, 'bird', [(xs[i] ?? 100) - 50 + (j % 3) * 50, 76 + Math.floor(j / 3) * 34], 11, 0.4 + j * 0.1));
            } else {
              pic(d, p, [xs[i] ?? 160, 104], 30, 0.4 + i * 0.4);
            }
          });
          markedWord(d, [160, 190], line, marks(line, letter), { size: 16, at: 1.4 });
        },
        k === 2 ? ['sit'] : [],
        k === 2
          ? q(bi(`How many words start with s in "${line}"?`, `"${line}" में s से कितने शब्द शुरू होते हैं?`), [2, startCount(line, 's'), 6].map(n => w(String(n))), 1, bi('Six, sparrows, sit, sack: four words.', 'Six, sparrows, sit, sack: चार शब्द।'))
          : undefined,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 13: alphabetical order.

export const FRUITS = ['CHERRY', 'APPLE', 'GRAPES', 'BANANA', 'ORANGE'] as const;
export const COLOURS = ['YELLOW', 'BLUE', 'PURPLE', 'GREEN', 'RED'] as const;
/** Words in the order of the alphabet. */
export const abcOrder = (words: readonly string[]): string[] => [...words].sort();
const ROW_Y = [44, 80, 116, 152, 188];

/** The mixed list on the left; each card slides to its place in ABC order on the right. */
function sortCards(d: Draw, words: readonly string[]): void {
  const sorted = abcOrder(words);
  d.text([70, 22], 'mixed', { size: 13, role: 'grid' });
  d.text([220, 22], 'ABC order', { size: 13, role: 'grid' });
  words.forEach((word, i) => {
    const to = sorted.indexOf(word);
    const y = ROW_Y[i] ?? 0;
    card(d, [70, y], word, { size: 14, w: 86, h: 28, at: i * 0.1, role: 'grid', dash: true });
    card(d, [70, y], word, { size: 14, w: 86, h: 28, at: i * 0.1, move: { at: 1 + to * 0.6, dur: 0.6, translate: [150, (ROW_Y[to] ?? 0) - y] } });
  });
  sorted.forEach((word, k) => {
    d.text([284, (ROW_Y[k] ?? 0) + 7], word.charAt(0), { size: 20, role: 'accent', at: 1.6 + k * 0.6 });
    d.text([160, (ROW_Y[k] ?? 0) + 6], String(k + 1), { size: 14, role: 'grid', at: 1.6 + k * 0.6 });
  });
}

const abc: Lesson = {
  id: 'c3-english-ch1-abc-order',
  section: 'alphabet',
  title: bi('Words in ABC order', 'शब्दों को ABC क्रम में लगाओ'),
  steps: [
    step('fruits', bi(`Look at the first letter of each fruit. A comes first, then B: ${abcOrder(FRUITS).join(', ')}.`, `हर फल का पहला अक्षर देखो। पहले A, फिर B: ${abcOrder(FRUITS).join(', ')}।`), d => sortCards(d, FRUITS), ['apple', 'banana', 'cherry', 'grapes']),
    step(
      'colours',
      bi(`Now the colours: ${abcOrder(COLOURS).join(', ')}.`, `अब रंग: ${abcOrder(COLOURS).join(', ')}।`),
      d => sortCards(d, COLOURS),
      ['blue', 'green', 'purple', 'yellow'],
      q(bi('Which colour comes first in ABC order?', 'ABC क्रम में पहले कौन-सा रंग आता है?'), [w(abcOrder(COLOURS)[0] ?? ''), w('GREEN'), w('RED')], 0, bi('B comes before G, P, R and Y.', 'B, G, P, R और Y से पहले आता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 14: friend-words (two words join to make one).

export const FRIEND_WORDS: ReadonlyArray<readonly [string, string]> = [
  ['rain', 'bow'],
  ['news', 'paper'],
  ['blue', 'berry'],
  ['basket', 'ball'],
  ['earth', 'worm'],
];
const joined = ([a, b]: readonly [string, string]): string => a + b;

function friendRow(d: Draw, pair: readonly [string, string], y: number, at: number): void {
  card(d, [52, y], pair[0], { size: 15, w: 70, at });
  d.text([100, y + 6], '+', { size: 20, at: at + 0.2 });
  card(d, [146, y], pair[1], { size: 15, w: 70, at: at + 0.3 });
  d.text([192, y + 6], '=', { size: 20, at: at + 0.5 });
  pic(d, joined(pair), [250, y - 6], 26, at + 0.7);
  d.text([250, y + 38], joined(pair), { size: 16, role: 'accent', at: at + 1 });
}

const friends: Lesson = {
  id: 'c3-english-ch1-friend-words',
  section: 'friend-words',
  title: bi('Friend-words: two words make one', 'दोस्त-शब्द: दो शब्द मिलकर एक'),
  steps: [
    step('rain-news', bi('rain + bow = rainbow. news + paper = newspaper.', 'rain + bow = rainbow (इंद्रधनुष)। news + paper = newspaper (अख़बार)।'), d => {
      friendRow(d, FRIEND_WORDS[0] ?? ['rain', 'bow'], 60, 0);
      friendRow(d, FRIEND_WORDS[1] ?? ['news', 'paper'], 160, 1.4);
    }, ['rainbow', 'paper']),
    step('blue-basket', bi('blue + berry = blueberry. basket + ball = basketball.', 'blue + berry = blueberry (एक छोटा फल)। basket + ball = basketball (एक खेल)।'), d => {
      friendRow(d, FRIEND_WORDS[2] ?? ['blue', 'berry'], 60, 0);
      friendRow(d, FRIEND_WORDS[3] ?? ['basket', 'ball'], 160, 1.4);
    }, ['blue', 'basket', 'ball']),
    step(
      'earth',
      bi('earth + worm = earthworm. It lives in the soil.', 'earth + worm = earthworm (केंचुआ)। यह मिट्टी में रहता है।'),
      d => friendRow(d, FRIEND_WORDS[4] ?? ['earth', 'worm'], 100, 0),
      ['earth'],
      q(bi('basket + ball = ?', 'basket + ball से कौन-सा शब्द बनता है?'), [w('basketball'), w('rainbow'), w('ballbasket')], 0, bi('basket comes first, then ball.', 'पहले basket, फिर ball आता है।')),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'english',
  number: 1,
  topicId: 'class3.english.1',
  title: chapterTitle(3, 'english', 1),
  sections: [
    { id: 'picture', title: bi('Picture reading: friends help', 'चित्र पढ़ना: दोस्त मदद करते हैं'), ref: '1' },
    { id: 'poem', title: bi('The poem: Colours', 'कविता: Colours'), ref: '1' },
    { id: 'words', title: bi('Colour words and word starts', 'रंगों के शब्द और शब्दों की शुरुआत'), ref: '1' },
    { id: 'grammar', title: bi('Action words', 'काम बताने वाले शब्द'), ref: '1' },
    { id: 'alphabet', title: bi('The alphabet', 'वर्णमाला'), ref: '1' },
    { id: 'friend-words', title: bi('Friend-words', 'दोस्त-शब्द'), ref: '1' },
  ],
  lessons: [fairTrip, youngOnes, poem, hidden, starts, actions, wordSearch, letters, abc, friends],
};
