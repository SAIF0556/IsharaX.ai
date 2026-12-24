/**
 * Class 2 English (Mridang), chapter 3: It is Fun (यह मज़ेदार है). Book: bemr103 (pages 18 to 26).
 * Picture lessons: the poem's animals and their actions (leap, climb, hop, swim, trot, fly), the child who acts like
 * them all, more animal actions, the under-sea picture, words with the letter i, and "I" as a letter and a word.
 * The "Song of I" and the animal-sounds task are turned into pictures; nothing depends on hearing.
 */
import { animal, front, ground, person, personMoves } from '@/lineart/gen/figures';
import { arrow, bi, card, pic, picRow, say, spread, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's animals and what each one does, in the poem's order. */
export const POEM_ACTIONS: ReadonlyArray<readonly [action: string, animal: string]> = [
  ['leap', 'lamb'],
  ['climb', 'cat'],
  ['hop', 'frog'],
  ['swim', 'fish'],
  ['trot', 'horse'],
  ['fly', 'bird'],
];

/** "Match the animals to their actions" (page 24). */
export const MORE_ACTIONS: ReadonlyArray<readonly [animal: string, action: string]> = [
  ['horse', 'trots'],
  ['lamb', 'leaps'],
  ['snake', 'crawls'],
  ['squirrel', 'runs'],
  ['monkey', 'swings'],
];

/** The short-i words of page 25, row by row. */
export const I_ROWS: ReadonlyArray<readonly string[]> = [
  ['inch', 'inkpot', 'igloo'],
  ['pin', 'list', 'fish'],
  ['bin', 'ring', 'ship'],
];

const G = 196;

/** Water lines across the picture at height `y`. */
function water(d: Draw, y: number, at = 0): void {
  [0, 1].forEach(k => d.path(Array.from({ length: 9 }, (_, i) => [20 + i * 35, y + k * 14 + (i % 2 ? 4 : -4)] as const), { role: 'primary', stroke: 2, at: at + k * 0.1 }));
}

/** One step of the poem: the animal doing its action, the action word on a card. */
function poemStep(action: string, who: string, draw: (d: Draw) => void, check?: Check, hi?: string) {
  return step(
    action,
    bi(`It's fun to ${action} like a ${who}.`, hi ?? `${who} की तरह ${action} करना मज़ेदार है।`),
    d => {
      draw(d);
      card(d, [70, 36], action, { at: 1.6, size: 20 });
    },
    [who === 'bird' ? 'birds' : who, ...(['swim', 'trot', 'fly'].includes(action) ? [action] : [])],
    check,
  );
}

const leapClimb: Lesson = {
  id: 'c2-english-ch3-leap-climb',
  section: 'poem',
  title: bi('Leap like a lamb, climb like a cat', 'मेमने-सा कूदना, बिल्ली-सा चढ़ना'),
  steps: [
    poemStep(
      'leap',
      'lamb',
      d => {
        ground(d, G);
        d.path([[80, 190], [130, 110], [180, 104], [230, 190]], { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        animal(d, 'lamb', { at: [90, G], scale: 1.1, action: 'jump', start: 0.4, move: { at: 0.8, dur: 1.2, translate: [130, 0] } });
      },
      undefined,
      'It\'s fun to leap like a lamb. मेमने (lamb) की तरह उछलना (leap) मज़ेदार है।',
    ),
    poemStep(
      'climb',
      'cat',
      d => {
        ground(d, G);
        d.line([200, G], [200, 70], { stroke: 6 });
        d.line([200, 110], [260, 80], { stroke: 4, at: 0.2 });
        d.circle([215, 60], 40, { role: 'primary', stroke: 3, at: 0.3 });
        animal(d, 'cat', { at: [180, 190], scale: 1, rotate: -70, start: 0.6, move: { at: 1, dur: 1.2, translate: [0, -60] } });
        arrow(d, [150, 180], [150, 110], { at: 1.2 });
      },
      q(bi('How does a cat go up a tree?', 'बिल्ली पेड़ पर कैसे जाती है?'), [w('climb'), w('swim'), w('fly')], 0, bi('A cat climbs a tree.', 'बिल्ली पेड़ पर चढ़ती (climb) है।')),
      'It\'s fun to climb like a cat. बिल्ली (cat) की तरह चढ़ना (climb) मज़ेदार है।',
    ),
  ],
};

const hopSwim: Lesson = {
  id: 'c2-english-ch3-hop-swim',
  section: 'poem',
  title: bi('Hop like a frog, swim like a fish', 'मेंढक-सा फुदकना, मछली-सा तैरना'),
  steps: [
    poemStep(
      'hop',
      'frog',
      d => {
        ground(d, G);
        [0, 1, 2].forEach(i => d.path([[60 + i * 80, 190], [80 + i * 80, 150], [100 + i * 80, 150], [120 + i * 80, 190]], { role: 'grid', stroke: 2, dash: true, at: 0.3 + i * 0.3 }));
        animal(d, 'frog', { at: [60, G], scale: 1.3, start: 0, move: { at: 1, dur: 1.4, translate: [220, 0] } });
      },
      undefined,
      'It\'s fun to hop like a frog. मेंढक (frog) की तरह फुदकना (hop) मज़ेदार है।',
    ),
    poemStep(
      'swim',
      'fish',
      d => {
        water(d, 80);
        animal(d, 'fish', { at: [80, 160], scale: 1.6, start: 0.3, move: { at: 0.8, dur: 1.6, translate: [150, 0] } });
        animal(d, 'fish', { at: [140, 210], scale: 1.1, start: 0.5, move: { at: 0.9, dur: 1.6, translate: [120, 0] } });
      },
      q(bi('What does a fish do in water?', 'मछली पानी में क्या करती है?'), [w('swim'), w('trot'), w('climb')], 0, bi('A fish swims in water.', 'मछली पानी में तैरती (swim) है।')),
      'It\'s fun to swim like a fish. मछली (fish) की तरह तैरना (swim) मज़ेदार है।',
    ),
  ],
};

const trotFly: Lesson = {
  id: 'c2-english-ch3-trot-fly',
  section: 'poem',
  title: bi('Trot like a horse, fly like a bird', 'घोड़े-सा दौड़ना, चिड़िया-सा उड़ना'),
  steps: [
    poemStep(
      'trot',
      'horse',
      d => {
        ground(d, G);
        animal(d, 'horse', { at: [100, G], scale: 1, action: 'run', time: 0.2, start: 0.2, move: { at: 0.8, dur: 1.6, translate: [110, 0] } });
      },
      undefined,
      'It\'s fun to trot like a horse. घोड़े (horse) की तरह दुलकी चाल चलना (trot) मज़ेदार है।',
    ),
    poemStep(
      'fly',
      'bird',
      d => {
        pic(d, 'tree', [60, 136], 60, 0);
        animal(d, 'bird', { at: [90, 100], scale: 1.4, start: 0.4, move: { at: 1, dur: 1.6, translate: [170, -50] } });
        pic(d, 'cloud', [170, 46], 22, 0.2);
        arrow(d, [130, 140], [250, 100], { at: 1.2 });
      },
      q(bi('Which animal flies in the poem?', 'कविता में कौन उड़ता है?'), [w('bird'), w('horse'), w('frog')], 0, bi('A bird flies in the sky.', 'चिड़िया (bird) आसमान में उड़ती है।')),
      'It\'s fun to fly like a bird. चिड़िया (bird) की तरह उड़ना (fly) मज़ेदार है।',
    ),
  ],
};

const iCanAct: Lesson = {
  id: 'c2-english-ch3-i-can-act',
  section: 'poem',
  title: bi('I can act just like them all', 'मैं उन सब जैसा कर सकता हूँ'),
  steps: [
    step(
      'leap-hop',
      bi('The child acts like the animals: leap like a lamb, hop like a frog.', 'बच्चा जानवरों जैसा करता है: मेमने-सा उछलना, मेंढक-सा फुदकना।'),
      d => {
        ground(d, G);
        personMoves(d, { at: [110, G], poses: ['stand', 'squat', 'jump', 'squat'], look: 'girl', height: 110, every: 0.7 });
        animal(d, 'frog', { at: [240, G], scale: 1.3, start: 0.2 });
        card(d, [240, 60], 'hop', { at: 1, size: 20 });
      },
      ['frog'],
    ),
    step(
      'fly',
      bi('Fly like a bird: arms out like wings.', 'चिड़िया की तरह उड़ना: पंखों जैसे हाथ फैलाओ।'),
      d => {
        ground(d, G);
        front(d, { at: [110, G], pose: 'armsOut', look: 'boy', height: 120 });
        animal(d, 'bird', { at: [250, 110], scale: 1.4, start: 0.4 });
        card(d, [250, 160], 'fly', { at: 1, size: 20 });
      },
      ['birds', 'fly'],
    ),
    step(
      'fun',
      bi("I can act just like them all. It's fun to be this. It's fun to be that.", 'मैं उन सब जैसा कर सकता हूँ। यह बनना भी मज़ेदार है, वह बनना भी।'),
      d => {
        ground(d, G);
        front(d, { at: [160, G], pose: 'star', look: 'girl', height: 110 });
        const xs = spread(6, 48);
        POEM_ACTIONS.forEach(([, a], i) => pic(d, a, [xs[i] ?? 0, 36], 15, 0.5 + i * 0.25));
        say(d, [265, 160], 'fun!', [180, 104], { at: 2, size: 18 });
      },
      ['animals'],
      q(bi('What can the child in the poem do?', 'कविता का बच्चा क्या कर सकता है?'), [bi('act like the animals', 'जानवरों जैसा करना'), bi('only sleep', 'केवल सोना')], 0, bi('The child can act just like them all.', 'बच्चा उन सब जैसा कर सकता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More animals and their actions (pages 20, 21 and 24).

const actions: Lesson = {
  id: 'c2-english-ch3-actions',
  section: 'animals',
  title: bi('What do animals do?', 'जानवर क्या करते हैं?'),
  steps: [
    step(
      'crawl',
      bi('The snake crawls. It moves on its belly.', 'The snake crawls. साँप पेट के बल रेंगता (crawl) है।'),
      d => {
        ground(d, G);
        pic(d, 'snake', [90, 170], 50, 0, { move: { at: 0.8, dur: 1.6, translate: [120, 0] } });
        card(d, [160, 50], 'crawls', { at: 1.6, size: 20 });
      },
      ['snake'],
    ),
    step(
      'run',
      bi('The squirrel runs. The monkey swings from a branch.', 'The squirrel runs. गिलहरी दौड़ती है। The monkey swings. बंदर डाल से झूलता है।'),
      d => {
        ground(d, G);
        pic(d, 'squirrel', [70, 166], 30, 0, { move: { at: 0.6, dur: 1, translate: [50, 0] } });
        card(d, [90, 50], 'runs', { at: 1.4, size: 18 });
        d.line([170, 40], [310, 40], { stroke: 5, at: 0.4 });
        d.line([240, 40], [240, 70], { stroke: 2, at: 0.6 });
        pic(d, 'monkey', [240, 112], 36, 0.8, { move: { at: 1.4, dur: 1, rotate: { c: [240, 40], deg: 25 } } });
        card(d, [240, 215], 'swings', { at: 2, size: 18 });
      },
      ['squirrel', 'runs', 'monkey'],
      q(bi('What does the monkey do?', 'बंदर क्या करता है?'), [w('swings'), w('crawls'), w('swims')], 0, bi('The monkey swings from a branch.', 'बंदर डाल पकड़कर झूलता (swings) है।')),
    ),
    step(
      'sentence',
      bi('Monkeys climb trees.', 'Monkeys climb trees. (बंदर पेड़ों पर चढ़ते हैं।)'),
      d => {
        ground(d, G);
        pic(d, 'tree', [190, 136], 60, 0);
        pic(d, 'monkey', [150, 150], 26, 0.6, { move: { at: 1, dur: 1, translate: [10, -50] } });
        d.text([160, 225], 'Monkeys climb trees.', { size: 18, at: 1.6 });
      },
      ['climb'],
    ),
  ],
};

/** Animals that swim and animals that live on trees (page 21, B and C). */
export const SWIMMERS = ['fish', 'duck', 'frog'] as const;
export const TREE_ANIMALS = ['monkey', 'squirrel', 'bird'] as const;

const whereLive: Lesson = {
  id: 'c2-english-ch3-swim-trees',
  section: 'animals',
  title: bi('Who swims? Who lives on trees?', 'कौन तैरता है? कौन पेड़ पर रहता है?'),
  steps: [
    step(
      'swim',
      bi(`These can swim: ${SWIMMERS.join(', ')}.`, `ये तैर सकते हैं: ${SWIMMERS.join(', ')}।`),
      d => {
        picRow(d, SWIMMERS, { y: 90 });
        water(d, 172, 1.4);
      },
      ['fish', 'duck', 'swim'],
    ),
    step(
      'trees',
      bi(`These live on trees: ${TREE_ANIMALS.join(', ')}.`, `ये पेड़ों पर रहते हैं: ${TREE_ANIMALS.join(', ')}।`),
      d => {
        picRow(d, TREE_ANIMALS, { y: 95, size: 30 });
      },
      ['monkey', 'tree'],
      q(bi('Which one lives on a tree?', 'कौन पेड़ पर रहता है?'), [w('squirrel'), w('fish'), w('horse')], 0, bi('A squirrel lives on a tree.', 'गिलहरी (squirrel) पेड़ पर रहती है।')),
    ),
  ],
};

const underSea: Lesson = {
  id: 'c2-english-ch3-under-sea',
  section: 'picture',
  title: bi('Picture reading: under the sea', 'चित्र पठन: समुद्र के अंदर'),
  steps: [
    step(
      'submarine',
      bi('Look: children look out of a submarine under the sea.', 'देखो: बच्चे समुद्र के अंदर पनडुब्बी (submarine) से बाहर देख रहे हैं।'),
      d => {
        water(d, 30);
        pic(d, 'submarine', [160, 120], 90, 0.3);
        [120, 160, 200].forEach((x, i) => d.circle([x, 122], 5, { stroke: 2, at: 1 + i * 0.2 }));
      },
      ['sea'],
    ),
    step(
      'sea-animals',
      bi('A dolphin, a turtle, a starfish and an octopus live in the sea.', 'समुद्र में डॉल्फ़िन, कछुआ, तारामछली और ऑक्टोपस रहते हैं।'),
      d => {
        water(d, 26);
        pic(d, 'dolphin', [80, 80], 46, 0);
        d.text([80, 125], 'dolphin', { size: 15, at: 0.4 });
        pic(d, 'turtle', [240, 90], 40, 0.5);
        d.text([240, 130], 'turtle', { size: 15, at: 0.9 });
        pic(d, 'starfish', [80, 180], 24, 1);
        d.text([80, 222], 'starfish', { size: 15, at: 1.4 });
        pic(d, 'octopus', [240, 180], 30, 1.5);
        d.text([240, 228], 'octopus', { size: 15, at: 1.9 });
      },
      ['sea', 'fish'],
      q(bi('Where are the children in the picture?', 'चित्र में बच्चे कहाँ हैं?'), [w('in a submarine'), w('on a bus'), w('in a tree')], 0, bi('They look out of a submarine under the sea.', 'वे समुद्र के अंदर पनडुब्बी में हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The letter i (page 25) and "Song of I" as a picture (page 25).

const shortI: Lesson = {
  id: 'c2-english-ch3-short-i',
  section: 'letters',
  title: bi('Words with the letter i', 'अक्षर i वाले शब्द'),
  steps: I_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      k === 0
        ? bi(`an ${row.join(', an ')}: these begin with i.`, `an ${row.join(', an ')}: ये i से शुरू होते हैं।`)
        : bi(`${row.join(', ')}: find the i.`, `${row.join(', ')}: i ढूँढो।`),
      d => picRow(d, row, { part: word => [word.indexOf('i'), word.indexOf('i') + 1] }),
      k === 1 ? ['pin', 'fish'] : k === 2 ? ['dustbin', 'ring', 'ship'] : [],
      k === 0
        ? q(bi('Which is right?', 'कौन-सा सही है?'), [w('an igloo'), w('a igloo')], 0, bi('igloo begins with i, so we write an igloo.', 'igloo, i से शुरू होता है, इसलिए an igloo।'))
        : k === 2
          ? q(bi('Which word has i in the middle?', 'किस शब्द के बीच में i है?'), [w('ship'), w('cat'), w('hen')], 0, bi('s-h-i-p has i in the middle.', 's-h-i-p के बीच में i है।'))
          : undefined,
    ),
  ),
};

const letterI: Lesson = {
  id: 'c2-english-ch3-letter-i',
  section: 'letters',
  title: bi('I is a letter and a word', 'I एक अक्षर भी है, शब्द भी'),
  steps: [
    step(
      'letter',
      bi('I is a letter: G H I J K.', 'I एक अक्षर (letter) है: G H I J K।'),
      d => {
        ['G', 'H', 'I', 'J', 'K'].forEach((l, i) => card(d, [spread(5, 56)[i] ?? 0, 110], l, { size: 28, w: 46, h: 50, at: i * 0.3, role: l === 'I' ? 'accent' : 'ink', stroke: l === 'I' ? 4 : 2.5 }));
      },
      ['letter'],
    ),
    step(
      'word',
      bi('I is also a word. I means me. Say I, not your name: I can hop.', 'I एक शब्द भी है। I का मतलब है "मैं"। अपना नाम नहीं, I लिखो: I can hop.'),
      d => {
        ground(d, G);
        person(d, { at: [100, G], pose: 'point', look: 'girl', height: 120, facing: 'left' });
        say(d, [210, 60], 'I can hop.', [120, 86], { at: 0.8, size: 20 });
        arrow(d, [175, 110], [112, 118], { at: 1.4 });
        d.text([230, 140], 'I = me', { size: 20, at: 1.8, role: 'accent' });
      },
      ['letter'],
      q(bi('Riya talks about herself. ___ can hop.', 'रिया अपने बारे में बताती है: ___ can hop.'), [w('I'), w('She'), w('Riya')], 0, bi('When we talk about ourselves, we use I.', 'अपने बारे में बोलते समय I लिखते हैं।')),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 2,
  subject: 'english',
  number: 3,
  topicId: 'class2.english.3',
  title: chapterTitle(2, 'english', 3),
  sections: [
    { id: 'poem', title: bi('The poem: It is Fun', 'कविता: यह मज़ेदार है'), ref: '3' },
    { id: 'animals', title: bi('Animals and actions', 'जानवर और उनके काम'), ref: '3' },
    { id: 'picture', title: bi('Picture reading', 'चित्र पठन'), ref: '3' },
    { id: 'letters', title: bi('The letter i and the word I', 'अक्षर i और शब्द I'), ref: '3' },
  ],
  lessons: [leapClimb, hopSwim, trotFly, iCanAct, actions, whereLive, underSea, shortI, letterI],
};
