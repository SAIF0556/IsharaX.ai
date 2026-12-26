/**
 * Class 2 English (Mridang), chapter 7: This is My Town (यह मेरा शहर है). Book: bemr107 (pages 48 to 53).
 * Picture lessons: the poem as a zoom from the town to the flowers and back, in and on, letters into words, words
 * that change by one letter (the listening task turned into spelling), counting letters, spot the difference, and
 * the sh words. The poem is retold, not copied. The home-address page is skipped (personal details).
 */
import { arrow, bi, card, markedWord, pic, picRow, spread, tiles, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's chain, biggest to smallest, and the word that joins each pair. */
export const CHAIN: ReadonlyArray<readonly [outer: string, joiner: 'in' | 'on', inner: string]> = [
  ['town', 'in', 'streets'],
  ['street', 'in', 'houses'],
  ['house', 'in', 'rooms'],
  ['room', 'in', 'bed'],
  ['bed', 'on', 'basket'],
  ['basket', 'in', 'flowers'],
];

/** "Form words with the sets of letters" (page 49). */
export const LETTER_SETS: ReadonlyArray<readonly [letters: string, word: string, sentence: string]> = [
  ['ebd', 'bed', 'I sleep on my bed.'],
  ['moro', 'room', 'My room has a window.'],
  ['wotn', 'town', 'My town has many streets.'],
];

/** "Encircle the words you hear" (page 50): the word pairs, here told apart by spelling. */
export const PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['fan', 'fin'],
  ['wall', 'well'],
  ['house', 'mouse'],
  ['lane', 'line'],
  ['skin', 'swim'],
];

/** The new words of the poem, for counting letters. */
export const NEW_WORDS = ['train', 'town', 'street', 'house', 'flower', 'basket'] as const;

/** The sh words of page 53. */
export const SH_WORDS = ['shirt', 'shell', 'shoe', 'shorts', 'shawl'] as const;


/** Counts how often `letter` appears in `words`. */
export const countLetter = (words: readonly string[], letter: string): number => words.join('').split('').filter(ch => ch === letter).length;

/**
 * One zoom step: the bigger place small at the top left with a ring on it, an arrow, and the inside drawn big.
 */
function zoom(d: Draw, outer: string, inner: (d: Draw) => void, label: string): void {
  pic(d, outer, [44, 50], 24, 0, { role: 'grid' });
  d.circle([44, 54], 34, { role: 'accent', stroke: 2, at: 0.3 });
  arrow(d, [82, 74], [118, 104], { at: 0.6 });
  inner(d);
  card(d, [250, 30], label, { at: 1.6, size: 18 });
}

// ---------------------------------------------------------------------------------------------------
// The poem (page 48).

const townStreet: Lesson = {
  id: 'c2-english-ch7-town',
  section: 'poem',
  title: bi('My town, my street, my house', 'मेरा शहर, मेरी गली, मेरा घर'),
  steps: [
    step(
      'town',
      bi('This is my town. My town has streets.', 'यह मेरा शहर (town) है। मेरे शहर में गलियाँ (streets) हैं।'),
      d => {
        pic(d, 'town', [160, 110], 80, 0);
        card(d, [160, 30], 'town', { at: 1, size: 20 });
      },
      ['town'],
    ),
    step(
      'street',
      bi('My street has houses.', 'मेरी गली में घर (houses) हैं।'),
      d => zoom(d, 'town', dd => pic(dd, 'street', [190, 140], 90, 0.8), 'street'),
      ['road'],
    ),
    step(
      'house',
      bi('My house has rooms.', 'मेरे घर में कमरे (rooms) हैं।'),
      d => zoom(d, 'street', dd => pic(dd, 'rooms', [190, 140], 70, 0.8), 'rooms'),
      ['room'],
      q(bi('What does the house have?', 'घर में क्या है?'), [w('rooms'), w('streets'), w('towns')], 0, bi('A house has rooms.', 'घर में कमरे (rooms) होते हैं।')),
    ),
  ],
};

const roomBasket: Lesson = {
  id: 'c2-english-ch7-room',
  section: 'poem',
  title: bi('My room, the bed, the basket', 'मेरा कमरा, पलंग, टोकरी'),
  steps: [
    step(
      'room',
      bi('My room has a bed.', 'मेरे कमरे में एक पलंग (bed) है।'),
      d => zoom(d, 'rooms', dd => pic(dd, 'room', [190, 140], 80, 0.8), 'bed'),
      ['bedroom', 'sleep'],
    ),
    step(
      'bed',
      bi('There is a basket on the bed.', 'पलंग के ऊपर (on) एक टोकरी (basket) है।'),
      d => {
        zoom(d, 'room', dd => pic(dd, 'bed', [190, 170], 60, 0.8), 'on');
        pic(d, 'basket', [190, 120], 22, 1.2);
      },
      ['basket'],
    ),
    step(
      'flowers',
      bi('Some flowers are in the basket.', 'टोकरी के अंदर (in) कुछ फूल (flowers) हैं।'),
      d => {
        zoom(d, 'bed', dd => pic(dd, 'basket', [190, 160], 50, 0.8), 'in');
        [160, 190, 220].forEach((x, i) => pic(d, 'flower', [x, 120 - (i % 2) * 10], 18, 1.2 + i * 0.2));
      },
      ['flower'],
      q(bi('Where are the flowers?', 'फूल कहाँ हैं?'), [w('in the basket'), w('on the street'), w('in the town')], 0, bi('Flowers in a basket.', 'फूल टोकरी में हैं।')),
    ),
  ],
};

const backOut: Lesson = {
  id: 'c2-english-ch7-back',
  section: 'poem',
  title: bi('From the flowers back to the town', 'फूलों से वापस शहर तक'),
  steps: [
    step(
      'chain',
      bi('Now go back: flowers, basket, bed, room, house, street, town. Each one is inside the next.', 'अब उल्टा चलो: फूल, टोकरी, पलंग, कमरा, घर, गली, शहर। हर एक अगले के अंदर है।'),
      d => {
        const names = ['flower', 'basket', 'bed', 'room', 'house', 'street', 'town'];
        const xs = spread(7, 44);
        names.forEach((n, i) => {
          pic(d, n, [xs[i] ?? 0, 100], 10 + i * 2.2, i * 0.4);
          if (i < names.length - 1) {
            arrow(d, [(xs[i] ?? 0) + 12, 150], [(xs[i + 1] ?? 0) - 12, 150], { at: i * 0.4 + 0.2 });
          }
        });
        d.text([160, 200], 'small  →  big', { size: 18, at: 3, role: 'accent' });
      },
      ['flower', 'town'],
    ),
    step(
      'boxes',
      bi('The bed is in a room, the room in a house, the house on a street, the street in a town.', 'पलंग कमरे में। कमरा घर में। घर गली में। गली शहर में।'),
      d => {
        const names = ['town', 'street', 'house', 'room', 'bed'];
        names.forEach((n, i) => {
          const m = i * 18;
          d.rect([20 + m, 20 + m], [300 - m, 230 - m], { role: i === names.length - 1 ? 'accent' : 'ink', stroke: 2.5, at: i * 0.5 });
          d.text([28 + m, 36 + m], n, { size: 14, anchor: 'start', at: i * 0.5 + 0.2, role: i === names.length - 1 ? 'accent' : 'ink' });
        });
        pic(d, 'flower', [160, 140], 14, 2.8);
      },
      ['room', 'in'],
      q(bi('The bed is in the ___.', 'पलंग ___ में है।'), [w('room'), w('basket'), w('flower')], 0, bi('Bed in the room.', 'पलंग कमरे (room) में है।')),
    ),
  ],
};

const inOn: Lesson = {
  id: 'c2-english-ch7-in-on',
  section: 'poem',
  title: bi('in or on?', 'in या on?'),
  steps: [
    step(
      'in',
      bi('in: inside. The flowers are in the basket.', 'in = अंदर। फूल टोकरी के अंदर (in) हैं।'),
      d => {
        pic(d, 'basket', [160, 140], 50, 0);
        [130, 160, 190].forEach((x, i) => pic(d, 'flower', [x, 92 - (i % 2) * 10], 20, 0.4 + i * 0.2));
        card(d, [50, 40], 'in', { at: 1.2, size: 22 });
      },
      ['flower'],
    ),
    step(
      'on',
      bi('on: on top. The basket is on the bed.', 'on = ऊपर। टोकरी पलंग के ऊपर (on) है।'),
      d => {
        pic(d, 'bed', [160, 170], 70, 0);
        pic(d, 'basket', [160, 118], 24, 0.5);
        card(d, [50, 40], 'on', { at: 1.2, size: 22 });
      },
      ['basket', 'on'],
      q(bi('The basket is ___ the bed.', 'टोकरी पलंग ___ है।'), [w('on'), w('in')], 0, bi('It sits on top of the bed: on.', 'वह पलंग के ऊपर है: on।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words (pages 49 to 51).

const letterSets: Lesson = {
  id: 'c2-english-ch7-letters',
  section: 'words',
  title: bi('Letters into words', 'अक्षरों से शब्द'),
  steps: LETTER_SETS.map(([letters, word, sentence], k) =>
    step(
      `word-${k + 1}`,
      bi(`${letters.split('').join(' ')} makes ${word}. ${sentence}`, `${letters.split('').join(' ')} से ${word} बनता है। ${sentence}`),
      d => {
        tiles(d, [80, 60], letters, { tile: 24 });
        arrow(d, [150, 60], [176, 60], { at: 0.6 });
        tiles(d, [240, 60], word, { tile: 24, at: 0.8 });
        pic(d, word, [160, 130], 32, 1.2);
        d.text([160, 222], sentence, { size: 17, at: 1.8 });
      },
      [word === 'bed' ? 'sleep' : word === 'room' ? 'room' : 'town'],
      k === 2 ? q(bi('Which word do w o t n make?', 'w o t n से कौन-सा शब्द बनता है?'), [w('town'), w('own'), w('not')], 0, bi('t-o-w-n: town.', 't-o-w-n: town।')) : undefined,
    ),
  ),
};

/** Two pictured words side by side, the changed letters marked. */
function pairPics(d: Draw, a: string, b: string, picA: string, picB: string, from: number, to: number): void {
  pic(d, picA, [90, 90], 34, 0);
  pic(d, picB, [230, 90], 34, 0.6);
  markedWord(d, [90, 170], a, from, to, { size: 24, at: 0.3 });
  markedWord(d, [230, 170], b, from, to, { size: 24, at: 0.9 });
}

const oneLetter: Lesson = {
  id: 'c2-english-ch7-one-letter',
  section: 'words',
  title: bi('Change one letter', 'एक अक्षर बदलो'),
  steps: [
    step('fan-fin', bi('fan and fin: change a to i.', 'fan और fin: a की जगह i।'), d => pairPics(d, 'fan', 'fin', 'fan', 'fish', 1, 2), ['fan', 'fish']),
    step('wall-well', bi('wall and well: change a to e.', 'wall और well: a की जगह e।'), d => pairPics(d, 'wall', 'well', 'wall', 'well', 1, 2), ['wall', 'well']),
    step('house-mouse', bi('house and mouse: change h to m.', 'house और mouse: h की जगह m।'), d => pairPics(d, 'house', 'mouse', 'house', 'mouse', 0, 1), ['mouse']),
    step(
      'lane-line',
      bi('lane and line: change a to i. skin and swim look alike too: k-n and w-m.', 'lane और line: a की जगह i। skin और swim भी मिलते-जुलते हैं: k-n और w-m।'),
      d => {
        markedWord(d, [90, 80], 'lane', 1, 2, { size: 26 });
        markedWord(d, [230, 80], 'line', 1, 2, { size: 26, at: 0.4 });
        markedWord(d, [90, 170], 'skin', 1, 4, { size: 26, at: 0.8 });
        markedWord(d, [230, 170], 'swim', 1, 4, { size: 26, at: 1.2 });
        d.text([160, 82], '/', { size: 24, role: 'grid', at: 0.4 });
        d.text([160, 172], '/', { size: 24, role: 'grid', at: 1.2 });
      },
      ['line', 'swim'],
      q(bi('Change one letter in fan to make the fish part.', 'fan का एक अक्षर बदलकर मछली का हिस्सा बनाओ।'), [w('fin'), w('fun'), w('fat')], 0, bi('A fish has fins: f-i-n.', 'मछली के fin होते हैं: f-i-n।')),
    ),
  ],
};

const countLetters: Lesson = {
  id: 'c2-english-ch7-count',
  section: 'words',
  title: bi('Count the letters e and u', 'अक्षर e और u गिनो'),
  steps: [
    step(
      'count-e',
      bi(`Count the letter e in these new words: train, basket, town, flower, street, house. There are ${countLetter(NEW_WORDS, 'e')}.`, `इन नए शब्दों में e गिनो: train, basket, town, flower, street, house। कुल ${countLetter(NEW_WORDS, 'e')} हैं।`),
      d => {
        NEW_WORDS.forEach((word, i) => {
          const x = i % 2 === 0 ? 90 : 230;
          const y = 50 + Math.floor(i / 2) * 60;
          const at = word.indexOf('e');
          if (at >= 0) {
            markedWord(d, [x, y], word, at, at + 1, { size: 22, at: i * 0.3 });
          } else {
            d.text([x, y], word, { size: 22, at: i * 0.3 });
          }
        });
        d.text([160, 226], `e = ${countLetter(NEW_WORDS, 'e')}`, { size: 22, role: 'accent', at: 2.2 });
      },
      ['letter'],
    ),
    step(
      'count-u',
      bi(`Now count u: only house has u. So there are more e than u.`, 'अब u गिनो: सिर्फ़ house में u है। इसलिए e ज़्यादा हैं।'),
      d => {
        markedWord(d, [160, 90], 'house', 2, 3, { size: 30 });
        d.text([90, 180], `e = ${countLetter(NEW_WORDS, 'e')}`, { size: 22, at: 0.8 });
        d.text([230, 180], `u = ${countLetter(NEW_WORDS, 'u')}`, { size: 22, at: 1.2 });
      },
      ['letter'],
      q(bi('Which letter comes more times in these words?', 'इन शब्दों में कौन-सा अक्षर ज़्यादा बार आता है?'), [w('e'), w('u')], 0, bi(`e comes ${countLetter(NEW_WORDS, 'e')} times, u only ${countLetter(NEW_WORDS, 'u')}.`, `e ${countLetter(NEW_WORDS, 'e')} बार, u सिर्फ़ ${countLetter(NEW_WORDS, 'u')} बार।`)),
    ),
  ],
};

/** One of the two spot-the-difference pictures, drawn in a 140-wide box from `x0`. */
function scene(d: Draw, x0: number, other: boolean, at: number): void {
  d.rect([x0, 30], [x0 + 140, 210], { stroke: 2, at });
  d.line([x0, 190], [x0 + 140, 190], { role: 'grid', stroke: 2, at });
  pic(d, 'house', [x0 + 50, 150], 40, at + 0.2);
  pic(d, 'tree', [x0 + 115, 160], 30, at + 0.3);
  if (!other) {
    pic(d, 'sun', [x0 + 115, 55], 14, at + 0.4);
  }
  const flowers = other ? 3 : 2;
  for (let i = 0; i < flowers; i++) {
    pic(d, 'flower', [x0 + 20 + i * 16, 182], 8, at + 0.5);
  }
  if (other) {
    pic(d, 'bird', [x0 + 40, 60], 10, at + 0.4);
  }
}

const spot: Lesson = {
  id: 'c2-english-ch7-spot',
  section: 'words',
  title: bi('Spot the difference', 'अंतर ढूँढो'),
  steps: [
    step(
      'look',
      bi('Look at the two pictures. They are nearly the same.', 'दोनों चित्र देखो। ये लगभग एक जैसे हैं।'),
      d => {
        scene(d, 10, false, 0);
        scene(d, 170, true, 0.6);
      },
      ['different'],
    ),
    step(
      'differences',
      bi('Three differences: the sun, the bird, the number of flowers.', 'तीन अंतर: सूरज, चिड़िया, फूलों की गिनती।'),
      d => {
        scene(d, 10, false, 0);
        scene(d, 170, true, 0);
        const marks: Pt[] = [[125, 55], [285, 55], [210, 60], [50, 60], [40, 182], [200, 182]];
        marks.forEach((m, i) => d.circle(m, 16, { role: 'accent', stroke: 2.5, at: 0.6 + i * 0.25 }));
      },
      ['different', 'sun'],
      q(bi('What is missing in the second picture?', 'दूसरे चित्र में क्या नहीं है?'), [w('the sun'), w('the house'), w('the tree')], 0, bi('The first picture has a sun; the second does not.', 'पहले चित्र में सूरज है; दूसरे में नहीं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The sh words (page 53).

const shWords: Lesson = {
  id: 'c2-english-ch7-sh',
  section: 'letters',
  title: bi('Words with sh', 'sh वाले शब्द'),
  steps: [
    step('shirt-shell-shoe', bi('shirt, shell, shoe: they all begin with sh.', 'shirt, shell, shoe: सब sh से शुरू होते हैं।'), d => picRow(d, ['shirt', 'shell', 'shoe'], { part: [0, 2] }), ['shirt', 'shoes']),
    step(
      'shorts-shawl',
      bi('The sun is shining. I wear shorts. Grandmother folds a shawl.', 'धूप खिली (shining) है। मैं shorts पहनता हूँ। दादी शॉल (shawl) तह करती हैं।'),
      d => picRow(d, ['sun', 'shorts', 'shawl'], { labels: ['shining', 'shorts', 'shawl'], part: [0, 2] }),
      ['sun'],
      q(bi('Fill in: My uncle is polishing his __oes.', 'भरो: My uncle is polishing his __oes.'), [w('sh'), w('ch')], 0, bi('s-h-o-e-s: shoes.', 's-h-o-e-s: shoes।')),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 2,
  subject: 'english',
  number: 7,
  topicId: 'class2.english.7',
  title: chapterTitle(2, 'english', 7),
  sections: [
    { id: 'poem', title: bi('The poem: This is My Town', 'कविता: यह मेरा शहर है'), ref: '7' },
    { id: 'words', title: bi('Playing with words', 'शब्दों का खेल'), ref: '7' },
    { id: 'letters', title: bi('Words with sh', 'sh वाले शब्द'), ref: '7' },
  ],
  lessons: [townStreet, roomBasket, backOut, inOn, letterSets, oneLetter, countLetters, spot, shWords],
};
