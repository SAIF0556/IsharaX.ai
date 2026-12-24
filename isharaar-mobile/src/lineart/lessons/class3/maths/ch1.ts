/**
 * Picture lessons for Class 3 Maths, chapter 1: What’s in a Name? (नाम में क्या है?). Book: Maths Mela, cemm101.pdf /
 * chmm101.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with `c3-maths-ch1-`.
 * Test: __tests__/lineart/class3/maths/chapter1.test.ts.
 *
 * Counting letters: the English book counts English letters, the Hindi book counts अक्षर of Hindi words and uses its own
 * animals and examples. So `en` follows the English book and `hi` the Hindi book; both counts come from code
 * (`letterCount`, `aksharCount` in melaKit). Where the two lists differ, they are lined up so that each language's
 * answer sits in the same place in the picture and in the quick check.
 */
import type { Draw } from '@/lineart/draw';
import { animal, ground, person, thing } from '@/lineart/gen/figures';
import { equation } from '@/lineart/gen/shapes';
import {
  aksharCount,
  akshars,
  askAt,
  bi,
  box,
  letterCount,
  letters,
  marks,
  melaThing,
  nameEn,
  nameHi,
  same,
  strike,
  wordLength,
  type MelaThing,
} from '@/lineart/gen/class3/maths/melaKit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Deba and Deep's cows (book pp. 1-2) and Hemant's animals.

/** Cows that go out on the first day in our picture. */
export const FIRST_DAY_COWS = 5;
/** Marks on the wall in the book's picture (p. 2; not printed as a number): nine groups of five and two more. */
export const WALL_MARKS = 47;
/** Marks still on the wall when the cows come back (p. 2). */
export const MARKS_LEFT = 2;
export const COWS_HOME = WALL_MARKS - MARKS_LEFT;
/** Hemant's animals (p. 2). */
export const HEMANT = { cows: 36, sheep: 23 } as const;

/** n marks as full groups of five and the marks left over. */
export const fives = (n: number) => ({ groups: Math.floor(n / 5), more: n % 5 });

/** A stone wall: a long box with a few stone lines. */
function wall(d: Draw, x0: number, y0: number, x1: number, y1: number, at = 0): void {
  d.rect([x0, y0], [x1, y1], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.7, at, dur: 0.4 });
  for (let r = 1; r < 4; r++) {
    const y = y0 + ((y1 - y0) * r) / 4;
    d.line([x0 + 4, y], [x0 + 14, y], { role: 'grid', stroke: 1.5, at, dur: 0.3 });
    d.line([x1 - 14, y], [x1 - 4, y], { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  }
}

/** Writes 5, 10, 15 ... under each full group of five marks. */
function fiveLabels(d: Draw, tops: readonly Pt[], h: number, at: number): void {
  tops.forEach(([x, y], i) => {
    if ((i + 1) % 5 === 0) {
      const left = tops[i - 4]?.[0] ?? x;
      d.text([(left + x) / 2, y + h + 16], String(i + 1), { size: 13, role: 'primary', at: at + i * 0.05, dur: 0.2 });
    }
  });
}

const gate = (d: Draw, x: number, at = 0): void => {
  d.line([x, 120], [x, 196], { role: 'ink', stroke: 4, at, dur: 0.3 });
  d.line([x + 22, 120], [x + 22, 196], { role: 'ink', stroke: 4, at, dur: 0.3 });
  d.line([x - 3, 124], [x + 25, 124], { role: 'ink', stroke: 3, at, dur: 0.3 });
};

const GATE: Pt = [153, 192];
const COW_SPOTS: Pt[] = [
  [205, 132],
  [255, 132],
  [290, 160],
  [215, 192],
  [268, 192],
];

const cowsMarks: Lesson = {
  id: 'c3-maths-ch1-cows-marks',
  section: 'keep-count',
  title: bi('One mark for each cow', 'हर गाय के लिए एक चिह्न'),
  steps: [
    step(
      'out',
      bi('Deba and Deep cannot count. A cow goes out of the gate: they make one mark on the wall.', 'देबा और दीप गिनना नहीं जानते। एक गाय द्वार से बाहर जाती है: वे दीवार पर एक चिह्न बनाते हैं।'),
      d => {
        ground(d, 196);
        wall(d, 24, 40, 130, 150);
        gate(d, 142);
        COW_SPOTS.slice(0, FIRST_DAY_COWS).forEach((spot, i) => {
          const at = 0.8 + i * 1.1;
          animal(d, 'cow', { at: GATE, scale: 0.6, start: at, move: { at: at + 0.1, dur: 0.8, translate: [spot[0] - GATE[0], spot[1] - GATE[1]] } });
        });
        marks(d, 44, 70, FIRST_DAY_COWS, { at: 1.6, every: 1.1, h: 34, pitch: 12 });
        equation(d, bi(`${FIRST_DAY_COWS} cows out, ${FIRST_DAY_COWS} marks`, `${FIRST_DAY_COWS} गायें बाहर, ${FIRST_DAY_COWS} चिह्न`), 7.4);
      },
      ['cow', 'wall', 'line'],
    ),
    step(
      'back',
      bi('In the evening each cow comes back in. They strike out one mark for each cow.', 'शाम को हर गाय वापस अंदर आती है। वे हर गाय के लिए एक चिह्न काट देते हैं।'),
      d => {
        ground(d, 196);
        wall(d, 24, 40, 130, 150);
        gate(d, 142);
        const tops = marks(d, 44, 70, FIRST_DAY_COWS, { at: 0.2, every: 0, h: 34, pitch: 12 });
        COW_SPOTS.slice(0, FIRST_DAY_COWS).forEach((spot, i) => {
          const at = 0.8 + i * 1.1;
          animal(d, 'cow', { at: spot, scale: 0.6, facing: 'left', start: 0.3, hideAt: at + 0.9, move: { at, dur: 0.8, translate: [GATE[0] - spot[0], GATE[1] - spot[1]] } });
        });
        strike(d, tops, { at: 1.6, every: 1.1, h: 34 });
        equation(d, bi('all marks struck out', 'सभी चिह्न कट गए'), 7.4);
      },
      ['cow', 'wall'],
      askAt(
        bi('All the marks are struck out. Did all the cows come back?', 'सभी चिह्न कट गए। क्या सभी गायें वापस आ गईं?'),
        bi('Yes', 'हाँ'),
        [bi('No', 'नहीं')],
        0,
        bi('No mark is left, so no cow is missing.', 'कोई चिह्न नहीं बचा, इसलिए कोई गाय नहीं खोई।'),
      ),
    ),
  ],
};

const WALL_H = 22;
function bigWall(d: Draw, n: number, at = 0, labels = true): Pt[] {
  wall(d, 22, 22, 298, 196, at);
  const tops = marks(d, 50, 38, n, { at: at + 0.3, every: 0.04, h: WALL_H, pitch: 7, gap: 24, perRow: 4, rowGap: 32 });
  if (labels) {
    fiveLabels(d, tops, WALL_H, at + 0.5);
  }
  return tops;
}

const wallLesson: Lesson = {
  id: 'c3-maths-ch1-wall',
  section: 'keep-count',
  title: bi('A wall with many marks', 'बहुत सारे चिह्नों वाली दीवार'),
  steps: [
    step(
      'count',
      bi(
        `Years later they have many cows. The marks are in groups of 5. Count 5, 10, 15 ... ${fives(WALL_MARKS).groups * 5}, then on to ${WALL_MARKS}.`,
        `कुछ वर्षों बाद बहुत गायें हैं। चिह्न 5-5 के समूहों में हैं। गिनो 5, 10, 15 ... ${fives(WALL_MARKS).groups * 5}, फिर आगे ${WALL_MARKS} तक।`,
      ),
      d => {
        bigWall(d, WALL_MARKS);
        equation(d, bi(`${WALL_MARKS} marks: ${WALL_MARKS} cows went out`, `${WALL_MARKS} चिह्न: ${WALL_MARKS} गायें बाहर गईं`), 3);
      },
      ['wall', 'group', 'number'],
      askAt(
        bi('How many cows went out?', 'कितनी गायें बाहर गईं?'),
        same(WALL_MARKS),
        [same(fives(WALL_MARKS).groups), same(COWS_HOME)],
        2,
        bi(`There is one mark for each cow: ${WALL_MARKS} marks.`, `हर गाय का एक चिह्न है: ${WALL_MARKS} चिह्न।`),
      ),
    ),
    step(
      'left',
      bi(
        `A mark is struck out for each cow that comes in. ${MARKS_LEFT} marks are left. So ${MARKS_LEFT} cows are missing!`,
        `हर लौटी गाय के लिए एक चिह्न कटता है। ${MARKS_LEFT} चिह्न बचे हैं। यानी ${MARKS_LEFT} गायें नहीं लौटीं!`,
      ),
      d => {
        const tops = bigWall(d, WALL_MARKS, 0, false);
        strike(d, tops.slice(0, COWS_HOME), { at: 1, every: 0.05, h: WALL_H });
        const left = tops.slice(COWS_HOME);
        const [x0, y0] = left[0] ?? [0, 0];
        const [x1] = left[left.length - 1] ?? [0, 0];
        d.rect([x0 - 8, y0 - 6], [x1 + 8, y0 + WALL_H + 6], { role: 'accent', stroke: 3, at: 3.6, dur: 0.3 });
        equation(d, bi(`${WALL_MARKS} − ${MARKS_LEFT} = ${COWS_HOME} cows came home`, `${WALL_MARKS} − ${MARKS_LEFT} = ${COWS_HOME} गायें घर आईं`), 4);
      },
      ['wall', 'cow'],
      askAt(
        bi('How many cows came home?', 'कितनी गायें घर आईं?'),
        same(COWS_HOME),
        [same(WALL_MARKS), same(MARKS_LEFT)],
        1,
        bi(`${WALL_MARKS} went out and ${MARKS_LEFT} are missing.`, `${WALL_MARKS} गायें गईं और ${MARKS_LEFT} नहीं लौटीं।`),
      ),
    ),
    step(
      'found',
      bi(`They find the ${MARKS_LEFT} cows in a field nearby. Now all the cows are home.`, `उन्हें ${MARKS_LEFT} गायें पास के खेत में मिल जाती हैं। अब सभी गायें घर पर हैं।`),
      d => {
        ground(d, 196);
        thing(d, 'tree', { at: [286, 196], size: 34 });
        person(d, { at: [56, 196], pose: 'walk', look: 'boy', height: 100 });
        person(d, { at: [104, 196], pose: 'walk', look: 'girl', height: 96 });
        Array.from({ length: MARKS_LEFT }, (_, i) => animal(d, 'cow', { at: [170 + i * 62, 196], scale: 0.85, facing: 'left', start: 0.6 + i * 0.4 }));
      },
      ['cow', 'house'],
    ),
  ],
};

const hemantLesson: Lesson = {
  id: 'c3-maths-ch1-hemant',
  section: 'keep-count',
  title: bi('Marks for Hemant’s animals', 'हेमंत के पशुओं के चिह्न'),
  steps: [
    step(
      'cows',
      bi(
        `Hemant has ${HEMANT.cows} cows. One mark for each cow: ${fives(HEMANT.cows).groups} groups of 5 and ${fives(HEMANT.cows).more} more.`,
        `हेमंत के पास ${HEMANT.cows} गायें हैं। हर गाय का एक चिह्न: 5-5 के ${fives(HEMANT.cows).groups} समूह और ${fives(HEMANT.cows).more} और।`,
      ),
      d => {
        animal(d, 'cow', { at: [52, 120], scale: 0.9 });
        const tops = marks(d, 104, 40, HEMANT.cows, { at: 0.5, every: 0.06, h: WALL_H, pitch: 7, gap: 18, perRow: 4, rowGap: 32 });
        fiveLabels(d, tops, WALL_H, 0.7);
        equation(d, same(`5, 10, 15 ... ${fives(HEMANT.cows).groups * 5}, ${HEMANT.cows}`), 3.4);
      },
      ['cow', 'group'],
    ),
    step(
      'sheep',
      bi(
        `Hemant has ${HEMANT.sheep} sheep. Their marks: ${fives(HEMANT.sheep).groups} groups of 5 and ${fives(HEMANT.sheep).more} more.`,
        `हेमंत के पास ${HEMANT.sheep} भेड़ें हैं। उनके चिह्न: 5-5 के ${fives(HEMANT.sheep).groups} समूह और ${fives(HEMANT.sheep).more} और।`,
      ),
      d => {
        animal(d, 'lamb', { at: [56, 130], scale: 0.7 });
        const tops = marks(d, 104, 60, HEMANT.sheep, { at: 0.5, every: 0.08, h: WALL_H, pitch: 7, gap: 18, perRow: 4, rowGap: 32 });
        fiveLabels(d, tops, WALL_H, 0.7);
        const { groups, more } = fives(HEMANT.sheep);
        const counts = [...Array.from({ length: groups }, (_, i) => (i + 1) * 5), ...Array.from({ length: more }, (_, i) => groups * 5 + i + 1)];
        equation(d, same(counts.join(', ')), 3);
      },
      ['sheep', 'group'],
      askAt(
        bi(`${HEMANT.sheep} sheep: how many full groups of 5 marks?`, `${HEMANT.sheep} भेड़ें: 5 चिह्नों के कितने पूरे समूह?`),
        same(fives(HEMANT.sheep).groups),
        [same(fives(HEMANT.sheep).groups + 1), same(fives(HEMANT.sheep).more)],
        0,
        bi(
          `${fives(HEMANT.sheep).groups} groups of 5 make ${fives(HEMANT.sheep).groups * 5}. ${fives(HEMANT.sheep).more} more make ${HEMANT.sheep}.`,
          `5 के ${fives(HEMANT.sheep).groups} समूह ${fives(HEMANT.sheep).groups * 5} बनाते हैं। ${fives(HEMANT.sheep).more} और मिलाकर ${HEMANT.sheep}।`,
        ),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Long and short names (book pp. 3-4, 6).

/** The animals of the captains' game: the English book's ten and the Hindi book's ten (p. 3). */
export const ANIMAL_NAMES_EN = ['tiger', 'snake', 'dog', 'lion', 'goat', 'elephant', 'ox', 'deer', 'monkey', 'rat'] as const;
export const ANIMAL_NAMES_HI = ['चमगादड़', 'अजगर', 'गिलहरी', 'कबूतर', 'बकरी', 'छिपकली', 'घड़ियाल', 'लंगूर', 'हिरण', 'चूहा'] as const;

/** The word with the most (or, with `fewest`, the least) letters; the first one if two tie. */
export function extreme(list: readonly string[], len: (w: string) => number, fewest = false): string {
  return list.reduce((best, w) => ((fewest ? len(w) < len(best) : len(w) > len(best)) ? w : best), list[0] ?? '');
}
export const CAPTAINS = {
  en: { first: extreme(ANIMAL_NAMES_EN, letterCount), second: extreme(ANIMAL_NAMES_EN, letterCount, true) },
  hi: { first: extreme(ANIMAL_NAMES_HI, aksharCount), second: extreme(ANIMAL_NAMES_HI, aksharCount, true) },
};

/**
 * The cards in the English book's order, with the Hindi names placed so that each language's captains share a card
 * (the Hindi captains take the places of the English ones; the other Hindi names keep their book order).
 */
export const ANIMAL_CARDS: Bi[] = (() => {
  const rest = ANIMAL_NAMES_HI.filter(w => w !== CAPTAINS.hi.first && w !== CAPTAINS.hi.second);
  return ANIMAL_NAMES_EN.map(en =>
    bi(en, en === CAPTAINS.en.first ? CAPTAINS.hi.first : en === CAPTAINS.en.second ? CAPTAINS.hi.second : (rest.shift() ?? '')),
  );
})();
const FIRST_CARD = ANIMAL_NAMES_EN.indexOf(CAPTAINS.en.first as (typeof ANIMAL_NAMES_EN)[number]);
const SECOND_CARD = ANIMAL_NAMES_EN.indexOf(CAPTAINS.en.second as (typeof ANIMAL_NAMES_EN)[number]);

/** Mahesh and Kartik (p. 3): whose name is longer? */
export const MAHESH = bi('Mahesh', 'महेश');
export const KARTIK = bi('Kartik', 'कार्तिक');
const countText = (w: Bi): Bi => ({ en: String(wordLength(w).en), hi: String(wordLength(w).hi) });

/** A name on a card with its letter count in a circle on the right. */
function nameCard(d: Draw, x: number, y: number, word: Bi, at: number, o: { hot?: boolean; w?: number; count?: boolean } = {}): void {
  const w = o.w ?? 128;
  box(d, x, y, w, 28, '', { at, hot: o.hot });
  d.text([x + 10, y + 20], word, { size: 16, anchor: 'start', at: at + 0.1, dur: 0.2 });
  if (o.count !== false) {
    d.circle([x + w - 15, y + 14], 11, { role: 'primary', stroke: 2, at: at + 0.4, dur: 0.2 });
    d.text([x + w - 15, y + 19], countText(word), { size: 14, role: 'primary', at: at + 0.4, dur: 0.2 });
  }
}

const cardAt = (i: number): Pt => [i < 5 ? 26 : 166, 22 + (i % 5) * 34];

const animalNames: Lesson = {
  id: 'c3-maths-ch1-animal-names',
  section: 'names',
  title: bi('Who has the longest name?', 'किसका नाम सबसे लंबा है?'),
  steps: [
    step(
      'cards',
      bi('The animals need two captains. Count the letters in each name. The number is beside the name.', 'पशु-पक्षियों को दो नायक चाहिए। हर नाम के अक्षर गिनो। संख्या नाम के पास लिखी है।'),
      d => {
        ANIMAL_CARDS.forEach((w, i) => nameCard(d, ...cardAt(i), w, 0.2 + i * 0.3));
      },
      ['name', 'letter'],
    ),
    step(
      'captains',
      bi(
        `${CAPTAINS.en.first} has the most letters: ${letterCount(CAPTAINS.en.first)}. ${CAPTAINS.en.second} has the fewest: ${letterCount(CAPTAINS.en.second)}. They are the two captains.`,
        `${CAPTAINS.hi.first} में सबसे अधिक अक्षर हैं: ${aksharCount(CAPTAINS.hi.first)}। ${CAPTAINS.hi.second} में सबसे कम: ${aksharCount(CAPTAINS.hi.second)}। ये दोनों नायक हैं।`,
      ),
      d => {
        ANIMAL_CARDS.forEach((w, i) => nameCard(d, ...cardAt(i), w, 0, { hot: i === FIRST_CARD || i === SECOND_CARD }));
        equation(d, bi(`Captains: ${CAPTAINS.en.first} and ${CAPTAINS.en.second}`, `नायक: ${CAPTAINS.hi.first} और ${CAPTAINS.hi.second}`), 1, { role: 'accent' });
      },
      ['name', 'letter', 'long', 'short'],
      askAt(
        bi('Who is the captain of the first team?', 'पहले दल का नायक कौन है?'),
        bi(CAPTAINS.en.first, CAPTAINS.hi.first),
        [ANIMAL_CARDS[8] ?? same('?'), bi(CAPTAINS.en.second, CAPTAINS.hi.second)],
        1,
        bi('The first captain has the most letters.', 'पहले दल के नायक के नाम में सबसे अधिक अक्षर हैं।'),
      ),
    ),
    step(
      'same',
      bi(`Mahesh and Kartik both say “My name is longer.” Count: both names have ${wordLength(MAHESH).en} letters!`, `महेश और कार्तिक दोनों कहते हैं, “मेरा नाम लंबा है।” गिनो: दोनों में ${wordLength(MAHESH).hi} अक्षर हैं!`),
      d => {
        ground(d, 196);
        person(d, { at: [52, 196], pose: 'point', look: 'boy', height: 96 });
        person(d, { at: [268, 196], pose: 'point', look: 'boy', height: 96, facing: 'left' });
        nameCard(d, 96, 64, MAHESH, 0.6);
        nameCard(d, 96, 108, KARTIK, 1.2);
      },
      ['name', 'letter', 'same'],
      askAt(
        bi('Whose name is longer?', 'किसका नाम लंबा है?'),
        wordLength(MAHESH).en === wordLength(KARTIK).en && wordLength(MAHESH).hi === wordLength(KARTIK).hi ? bi('Same length', 'दोनों बराबर') : bi('Mahesh', 'महेश'),
        [MAHESH, KARTIK],
        2,
        bi('Both names have the same number of letters.', 'दोनों नामों में अक्षरों की संख्या बराबर है।'),
      ),
    ),
  ],
};

/** Our own list of friends' names for the "starting letter" questions (p. 4 asks for the learner's friends). */
export const FRIENDS = [bi('Amit', 'अमित'), bi('Ravi', 'रवि'), bi('Arjun', 'अर्जुन'), bi('Sonu', 'सोनू'), bi('Anu', 'अनु'), bi('Rani', 'रानी')];
const firstOf = (w: Bi): Bi => ({ en: letters(w.en)[0] ?? '', hi: (akshars(w.hi)[0] ?? '').charAt(0) });
/** Names grouped by their first letter, the biggest group first. */
export const BY_FIRST = (() => {
  const groups: Array<{ letter: Bi; names: Bi[] }> = [];
  FRIENDS.forEach(w => {
    const f = firstOf(w);
    const g = groups.find(x => x.letter.en === f.en);
    if (g) {
      g.names.push(w);
    } else {
      groups.push({ letter: f, names: [w] });
    }
  });
  return groups.sort((a, b) => b.names.length - a.names.length);
})();
/** The longest and shortest place names in India (p. 6). */
export const PLACES = { longest: bi('Venkatanarasimharajuvaripeta', 'वेंकटनरसिंहाराजुवारिपेटा'), shortest: [bi('Ib', 'ईब'), bi('Od', 'ओड')] };

const firstLetters: Lesson = {
  id: 'c3-maths-ch1-first-letters',
  section: 'names',
  title: bi('First letters of names', 'नामों के पहले अक्षर'),
  steps: [
    step(
      'first',
      bi('Here are six friends. Look at the first letter of each name.', 'ये छह मित्र हैं। हर नाम का पहला अक्षर देखो।'),
      d => {
        FRIENDS.forEach((w, i) => {
          const [x, y] = [30 + (i % 2) * 140, 34 + Math.floor(i / 2) * 50];
          d.circle([x + 16, y + 14], 15, { role: 'accent', stroke: 3, fill: 'glow', fillOpacity: 0.4, at: 0.3 + i * 0.3, dur: 0.3 });
          d.text([x + 16, y + 20], firstOf(w), { size: 17, role: 'accent', at: 0.4 + i * 0.3, dur: 0.2 });
          d.text([x + 40, y + 20], w, { size: 17, anchor: 'start', at: 0.4 + i * 0.3, dur: 0.2 });
        });
      },
      ['name', 'letter', 'first'],
    ),
    step(
      'most',
      bi(
        `Put the names in groups by first letter. ${BY_FIRST[0]?.names.length} names start with ${BY_FIRST[0]?.letter.en}. It is used the most.`,
        `पहले अक्षर के अनुसार नामों के समूह बनाओ। ${BY_FIRST[0]?.names.length} नाम ${BY_FIRST[0]?.letter.hi} से शुरू होते हैं। यह सबसे अधिक है।`,
      ),
      d => {
        BY_FIRST.forEach((g, c) => {
          const x = 58 + c * 102;
          box(d, x - 26, 24, 52, 30, g.letter, { at: 0.2 + c * 0.3, hot: c === 0, size: 18 });
          g.names.forEach((w, r) => d.text([x, 82 + r * 28], w, { size: 16, at: 0.6 + c * 0.3 + r * 0.2, dur: 0.2 }));
          d.text([x, 180], same(g.names.length), { size: 18, role: 'primary', at: 1.8, dur: 0.3 });
        });
      },
      ['name', 'letter', 'group', 'more'],
      askAt(
        bi('Which first letter is used the most?', 'कौन-सा पहला अक्षर सबसे अधिक बार आया है?'),
        BY_FIRST[0]?.letter ?? same('?'),
        BY_FIRST.slice(1).map(g => g.letter),
        1,
        bi(`${BY_FIRST[0]?.names.length} names start with it.`, `${BY_FIRST[0]?.names.length} नाम इससे शुरू होते हैं।`),
      ),
    ),
    step(
      'places',
      bi(
        `India has a place whose name has ${letterCount(PLACES.longest.en)} letters! Two places have only ${letterCount(PLACES.shortest[0]?.en ?? '')}: Ib and Od.`,
        `भारत में एक स्थान के नाम में ${aksharCount(PLACES.longest.hi)} अक्षर हैं! दो स्थानों के नाम में केवल ${aksharCount(PLACES.shortest[0]?.hi ?? '')} हैं: ईब और ओड।`,
      ),
      d => {
        box(d, 14, 40, 292, 40, '', { at: 0.2 });
        d.text([160, 66], PLACES.longest, { size: 14, at: 0.4, dur: 0.6 });
        d.text([160, 100], bi('Andhra Pradesh', 'आंध्र प्रदेश'), { size: 13, role: 'primary', at: 0.8, dur: 0.3 });
        PLACES.shortest.forEach((w, i) => {
          box(d, 70 + i * 120, 124, 60, 38, w, { at: 1.4 + i * 0.4, size: 18 });
          d.text([100 + i * 120, 182], i === 0 ? bi('Odisha', 'ओडिशा') : bi('Gujarat', 'गुजरात'), { size: 13, role: 'primary', at: 1.6 + i * 0.4, dur: 0.3 });
        });
      },
      ['place', 'name', 'long', 'short'],
      askAt(
        bi('How many letters are in the name Ib?', '“ईब” में कितने अक्षर हैं?'),
        { en: String(letterCount('Ib')), hi: String(aksharCount('ईब')) },
        [same(1), same(3)],
        1,
        bi('I and B: two letters.', 'ई और ब: दो अक्षर।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Letters in number names (book pp. 5-6).

/** Teji's and Jojo's roll numbers (p. 5) and the 8-letter (Hindi book: 4-akshar) example. */
export const ROLL = { teji: 43, jojo: 17 } as const;
export const EXAMPLE_SAME = { en: 56, hi: 42 } as const;
const countName = (n: number) => ({ en: letterCount(nameEn(n)), hi: aksharCount(nameHi(n)) });
const nameUpper = (n: number): Bi => ({ en: nameEn(n).toUpperCase().replace('-', ' '), hi: nameHi(n) });
/** Numbers 1 to 99 whose name has as many letters (akshar) as the example's, in each language. */
export const SAME_LENGTH = {
  en: Array.from({ length: 99 }, (_, i) => i + 1).filter(n => letterCount(nameEn(n)) === letterCount(nameEn(EXAMPLE_SAME.en))),
  hi: Array.from({ length: 99 }, (_, i) => i + 1).filter(n => aksharCount(nameHi(n)) === aksharCount(nameHi(EXAMPLE_SAME.hi))),
};

/** A number with its name on a card and the name's letter count. */
function numberCard(d: Draw, x: number, y: number, n: Bi, name: Bi, count: Bi, at: number, hot = false): void {
  box(d, x, y, 220, 34, '', { at, hot });
  d.text([x + 24, y + 24], n, { size: 18, role: 'primary', at: at + 0.1, dur: 0.2 });
  d.text([x + 52, y + 23], name, { size: 15, anchor: 'start', at: at + 0.2, dur: 0.3 });
  d.circle([x + 200, y + 17], 13, { role: 'accent', stroke: 2.5, at: at + 0.6, dur: 0.2 });
  d.text([x + 200, y + 22], count, { size: 15, role: 'accent', at: at + 0.6, dur: 0.2 });
}
const both = (n: number): Bi => same(n);
const cnt = (n: number): Bi => ({ en: String(countName(n).en), hi: String(countName(n).hi) });
const cntPair = (en: number, hi: number): Bi => ({ en: String(countName(en).en), hi: String(countName(hi).hi) });

const numberNames: Lesson = {
  id: 'c3-maths-ch1-number-names',
  section: 'number-names',
  title: bi('Letters in number names', 'संख्या-नामों के अक्षर'),
  steps: [
    step(
      'teji',
      bi(
        `Teji’s roll number is ${ROLL.teji}. She makes it with the cards FORTY and THREE. Forty Three has ${countName(ROLL.teji).en} letters.`,
        `तेजी का अनुक्रमांक ${ROLL.teji} है। उसका संख्या-नाम है तैंतालीस। इसमें ${countName(ROLL.teji).hi} अक्षर हैं।`,
      ),
      d => {
        ground(d, 196);
        person(d, { at: [44, 196], pose: 'hold', look: 'girl', height: 100, holding: 'book' });
        numberCard(d, 84, 50, both(ROLL.teji), nameUpper(ROLL.teji), cnt(ROLL.teji), 0.4);
        const sp: Bi = { en: letters(nameEn(ROLL.teji)).join(' ').toUpperCase(), hi: akshars(nameHi(ROLL.teji)).join(' ') };
        d.text([194, 124], sp, { size: 16, role: 'primary', at: 1.4, dur: 1 });
      },
      ['number', 'name', 'letter'],
    ),
    step(
      'jojo',
      bi(`Jojo’s roll number is ${ROLL.jojo}. Count the letters in its name.`, `जोजो का अनुक्रमांक ${ROLL.jojo} है। उसके संख्या-नाम के अक्षर गिनो।`),
      d => {
        ground(d, 196);
        person(d, { at: [44, 196], pose: 'hold', look: 'boy', height: 100, holding: 'book' });
        numberCard(d, 84, 50, both(ROLL.jojo), nameUpper(ROLL.jojo), cnt(ROLL.jojo), 0.4);
        const sp: Bi = { en: letters(nameEn(ROLL.jojo)).join(' ').toUpperCase(), hi: akshars(nameHi(ROLL.jojo)).join(' ') };
        d.text([194, 124], sp, { size: 16, role: 'primary', at: 1.4, dur: 1 });
      },
      ['number', 'name', 'letter'],
      askAt(
        bi(`How many letters are in the name of ${ROLL.jojo}?`, `${ROLL.jojo} के संख्या-नाम में कितने अक्षर हैं?`),
        cnt(ROLL.jojo),
        [{ en: String(countName(ROLL.jojo).en - 1), hi: String(countName(ROLL.jojo).hi - 1) }, { en: String(countName(ROLL.jojo).en + 1), hi: String(countName(ROLL.jojo).hi + 1) }],
        2,
        bi(`${letters(nameEn(ROLL.jojo)).join(' ').toUpperCase()}: ${countName(ROLL.jojo).en} letters.`, `${akshars(nameHi(ROLL.jojo)).join(' ')}: ${countName(ROLL.jojo).hi} अक्षर।`),
      ),
    ),
    step(
      'same-count',
      bi(
        `${EXAMPLE_SAME.en} is Fifty Six: ${countName(EXAMPLE_SAME.en).en} letters. Many other numbers also have ${countName(EXAMPLE_SAME.en).en} letters.`,
        `${EXAMPLE_SAME.hi} बयालीस है: ${countName(EXAMPLE_SAME.hi).hi} अक्षर। कई और संख्याओं के नाम में भी ${countName(EXAMPLE_SAME.hi).hi} अक्षर हैं।`,
      ),
      d => {
        const en = [EXAMPLE_SAME.en, ...SAME_LENGTH.en.filter(n => n !== EXAMPLE_SAME.en).slice(0, 3)];
        const hi = [EXAMPLE_SAME.hi, ...SAME_LENGTH.hi.filter(n => n !== EXAMPLE_SAME.hi).slice(0, 3)];
        en.forEach((n, i) => {
          const h = hi[i] ?? n;
          numberCard(d, 50, 22 + i * 44, bi(String(n), String(h)), bi(nameUpper(n).en, nameHi(h)), cntPair(n, h), 0.3 + i * 0.6, i === 0);
        });
      },
      ['number', 'name', 'letter', 'same'],
      (() => {
        const rightEn = SAME_LENGTH.en.find(n => n > 60) ?? 0;
        const rightHi = SAME_LENGTH.hi.find(n => n > 25) ?? 0;
        return askAt(
          bi(`Which name also has ${countName(EXAMPLE_SAME.en).en} letters?`, `किस नाम में भी ${countName(EXAMPLE_SAME.hi).hi} अक्षर हैं?`),
          bi(nameEn(rightEn), nameHi(rightHi)),
          [bi(nameEn(70), nameHi(30)), bi(nameEn(55), nameHi(39))],
          0,
          bi(`${nameEn(rightEn)} has ${countName(rightEn).en} letters.`, `${nameHi(rightHi)} में ${countName(rightHi).hi} अक्षर हैं।`),
        );
      })(),
    ),
  ],
};

/** Puzzle 1 (p. 6): English: two words of 6 and 5 letters, very near 100. Hindi book: one digit, one akshar, very near 10. */
export const PUZZLE_NEAR = {
  en: Array.from({ length: 99 }, (_, i) => i + 1)
    .filter(n => {
      const parts = nameEn(n).split('-');
      return parts.length === 2 && parts[0]?.length === 6 && parts[1]?.length === 5;
    })
    .reduce((a, b) => (Math.abs(100 - b) < Math.abs(100 - a) ? b : a), 1),
  hi: Array.from({ length: 9 }, (_, i) => i + 1)
    .filter(n => aksharCount(nameHi(n)) === 1)
    .reduce((a, b) => (Math.abs(10 - b) < Math.abs(10 - a) ? b : a), 1),
};
/** Puzzle 2 (p. 6): the shortest name among friends 63 to 78 (Hindi book: 23 to 39). */
export const FRIEND_RANGE = { en: [63, 78], hi: [23, 39] } as const;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const byLength = (lang: 'en' | 'hi') => {
  const [a, b] = FRIEND_RANGE[lang];
  const len = (n: number) => (lang === 'en' ? letterCount(nameEn(n)) : aksharCount(nameHi(n)));
  return range(a, b).sort((x, y) => len(x) - len(y) || x - y);
};
export const PUZZLE_SHORTEST = { en: byLength('en')[0] ?? 0, hi: byLength('hi')[0] ?? 0 };

const puzzles: Lesson = {
  id: 'c3-maths-ch1-puzzles',
  section: 'number-names',
  title: bi('Who am I? Number puzzles', 'मैं कौन हूँ? संख्या पहेलियाँ'),
  steps: [
    step(
      'near',
      bi('Read the clues. Look for the number that fits all of them.', 'संकेत पढ़ो। वह संख्या खोजो जो सभी संकेतों पर ठीक बैठे।'),
      d => {
        box(d, 20, 18, 280, 112, '', { at: 0.2 });
        const clues: Bi[] = [
          bi('My name has two words.', 'मैं एक अंक की संख्या हूँ।'),
          bi('First word: 6 letters. Second: 5.', 'मेरे नाम में एक ही अक्षर है।'),
          bi('I am very near to 100.', 'मैं 10 के बहुत पास हूँ।'),
        ];
        clues.forEach((c, i) => d.text([160, 50 + i * 30], c, { size: 15, at: 0.5 + i * 0.6, dur: 0.3 }));
        numberCard(d, 50, 150, bi(String(PUZZLE_NEAR.en), String(PUZZLE_NEAR.hi)), bi(nameUpper(PUZZLE_NEAR.en).en, nameHi(PUZZLE_NEAR.hi)), cntPair(PUZZLE_NEAR.en, PUZZLE_NEAR.hi), 3, true);
      },
      ['number', 'name', 'guess'],
      askAt(
        bi('Who am I?', 'मैं कौन हूँ?'),
        bi(String(PUZZLE_NEAR.en), String(PUZZLE_NEAR.hi)),
        [bi(String(PUZZLE_NEAR.en - 1), '2'), bi('88', '10')],
        1,
        bi(`${nameEn(PUZZLE_NEAR.en)}: 6 and 5 letters, and nearest to 100.`, `${nameHi(PUZZLE_NEAR.hi)}: एक अक्षर, और 10 के सबसे पास।`),
      ),
    ),
    step(
      'shortest',
      bi(
        `My friends are the numbers ${FRIEND_RANGE.en[0]} to ${FRIEND_RANGE.en[1]}. My name is the shortest of all. I am ${PUZZLE_SHORTEST.en}.`,
        `${FRIEND_RANGE.hi[0]} से ${FRIEND_RANGE.hi[1]} तक की संख्याएँ मेरी मित्र हैं। मेरा नाम सबसे छोटा है। मैं ${PUZZLE_SHORTEST.hi} हूँ।`,
      ),
      d => {
        const en = byLength('en');
        const hi = byLength('hi');
        // the longest name, the second shortest, the shortest
        const show = [-1, 1, 0];
        show.forEach((k, i) => {
          const ne = en.at(k) ?? 0;
          const nh = hi.at(k) ?? 0;
          numberCard(d, 50, 30 + i * 50, bi(String(ne), String(nh)), bi(nameUpper(ne).en, nameHi(nh)), cntPair(ne, nh), 0.4 + i * 0.8, k === 0);
        });
      },
      ['number', 'name', 'short'],
      askAt(
        bi(`Friends ${FRIEND_RANGE.en[0]} to ${FRIEND_RANGE.en[1]}: whose name is shortest?`, `${FRIEND_RANGE.hi[0]} से ${FRIEND_RANGE.hi[1]} तक: किसका नाम सबसे छोटा है?`),
        bi(String(PUZZLE_SHORTEST.en), String(PUZZLE_SHORTEST.hi)),
        [bi(String(byLength('en')[1]), String(byLength('hi')[1])), bi(String(FRIEND_RANGE.en[1]), String(FRIEND_RANGE.hi[1]))],
        0,
        bi(`${nameEn(PUZZLE_SHORTEST.en)} has only ${countName(PUZZLE_SHORTEST.en).en} letters.`, `${nameHi(PUZZLE_SHORTEST.hi)} में केवल ${countName(PUZZLE_SHORTEST.hi).hi} अक्षर हैं।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Making groups (book pp. 6-8).

type Card = { name: Bi; draw: MelaThing | 'bird' | 'fish' | 'butterfly' | 'ant' | 'kite' | 'book' | 'ball' | 'bed' };
const CARD = (en: string, hi: string, draw: Card['draw']): Card => ({ name: bi(en, hi), draw });
/** Teji's and Jojo's picture cards (our set, like the book's p. 6-7). */
export const PICTURE_CARDS = {
  bird: CARD('bird', 'चिड़िया', 'bird'),
  fish: CARD('fish', 'मछली', 'fish'),
  butterfly: CARD('butterfly', 'तितली', 'butterfly'),
  ant: CARD('ant', 'चींटी', 'ant'),
  kite: CARD('kite', 'पतंग', 'kite'),
  plane: CARD('aeroplane', 'हवाई जहाज़', 'plane'),
  book: CARD('book', 'किताब', 'book'),
  ball: CARD('ball', 'गेंद', 'ball'),
} as const;
export const EATS = ['bird', 'fish', 'butterfly', 'ant'] as const;
export const FLIES = ['bird', 'butterfly', 'kite', 'plane'] as const;
/** The household things of p. 7. */
export const HOME_THINGS = {
  tv: CARD('TV', 'टीवी', 'tv'),
  lamp: CARD('lamp', 'लैंप', 'lamp'),
  clock: CARD('clock', 'घड़ी', 'clock'),
  fan: CARD('fan', 'पंखा', 'fan'),
  chair: CARD('chair', 'कुर्सी', 'chair'),
  bed: CARD('bed', 'पलंग', 'bed'),
  pillow: CARD('pillow', 'तकिया', 'pillow'),
  blanket: CARD('blanket', 'कंबल', 'blanket'),
} as const;
export const NEEDS_POWER = ['tv', 'lamp', 'clock', 'fan'] as const;

function drawCard(d: Draw, card: Card, c: Pt, at: number): void {
  d.rect([c[0] - 24, c[1] - 24], [c[0] + 24, c[1] + 24], { role: 'grid', stroke: 1.5, at, dur: 0.2 });
  const kind = card.draw;
  if (kind === 'bird' || kind === 'fish' || kind === 'butterfly' || kind === 'ant') {
    animal(d, kind, { at: [c[0], c[1] + 16], scale: 0.62, start: at });
  } else if (kind === 'kite' || kind === 'book' || kind === 'ball') {
    thing(d, kind, { at: c, size: 17, start: at });
  } else if (kind === 'bed') {
    thing(d, 'bed', { at: [c[0], c[1] + 16], size: 18, start: at });
  } else {
    melaThing(d, kind, c, 17, { start: at });
  }
}

/** Two groups side by side, each a box with a heading and its cards in a 2 x 2 block. */
function twoGroups(d: Draw, heads: [Bi, Bi], left: readonly Card[], right: readonly Card[], at = 0.2, hot?: 0 | 1): void {
  ([left, right] as const).forEach((cards, g) => {
    const x0 = g === 0 ? 18 : 166;
    d.rect([x0, 44], [x0 + 136, 196], { role: hot === g ? 'accent' : 'ink', stroke: hot === g ? 3.5 : 2, fill: hot === g ? 'glow' : undefined, fillOpacity: 0.25, at, dur: 0.3 });
    d.text([x0 + 68, 32], heads[g] ?? '', { size: 14, role: 'primary', at: at + 0.1, dur: 0.3 });
    cards.forEach((card, i) => drawCard(d, card, [x0 + 36 + (i % 2) * 64, 86 + Math.floor(i / 2) * 66], at + 0.4 + (g * 4 + i) * 0.25));
  });
}

const cards = (keys: readonly (keyof typeof PICTURE_CARDS)[]) => keys.map(k => PICTURE_CARDS[k]);
const notIn = (keys: readonly string[]) => (Object.keys(PICTURE_CARDS) as Array<keyof typeof PICTURE_CARDS>).filter(k => !keys.includes(k));

const groups: Lesson = {
  id: 'c3-maths-ch1-groups',
  section: 'groups',
  title: bi('Two groups, many ways', 'दो समूह, कई तरीके'),
  steps: [
    step(
      'eat',
      bi('Teji puts her cards in two groups: things that eat food, and things that do not.', 'तेजी अपने पत्रकों के दो समूह बनाती है: जो भोजन करते हैं, और जो भोजन नहीं करते।'),
      d => twoGroups(d, [bi('Eat food', 'भोजन करते हैं'), bi('Do not eat food', 'भोजन नहीं करते')], cards(EATS), cards(notIn(EATS))),
      ['group', 'eat', 'food'],
    ),
    step(
      'fly',
      bi('Jojo groups the same cards in another way. Look at his first group.', 'जोजो उन्हीं पत्रकों के दूसरे तरीके से समूह बनाता है। उसका पहला समूह देखो।'),
      d => twoGroups(d, [bi('Group 1', 'समूह 1'), bi('Group 2', 'समूह 2')], cards(FLIES), cards(notIn(FLIES)), 0.2, 0),
      ['group', 'fly'],
      askAt(
        bi('What is the same about the things in Group 1?', 'समूह 1 की सभी चीज़ों में क्या समान है?'),
        bi('They can fly', 'ये उड़ सकते हैं'),
        [bi('They eat food', 'ये भोजन करते हैं'), bi('They live in water', 'ये पानी में रहते हैं')],
        2,
        bi('A bird, a butterfly, a kite and an aeroplane all fly.', 'चिड़िया, तितली, पतंग और हवाई जहाज़ सब उड़ते हैं।'),
      ),
    ),
    step(
      'power',
      bi('Things at home in two groups: things that need electricity, and things that do not.', 'घर की चीज़ों के दो समूह: जिन्हें बिजली चाहिए, और जिन्हें बिजली नहीं चाहिए।'),
      d =>
        twoGroups(
          d,
          [bi('Need electricity', 'बिजली चाहिए'), bi('No electricity', 'बिजली नहीं चाहिए')],
          NEEDS_POWER.map(k => HOME_THINGS[k]),
          (Object.keys(HOME_THINGS) as Array<keyof typeof HOME_THINGS>).filter(k => !(NEEDS_POWER as readonly string[]).includes(k)).map(k => HOME_THINGS[k]),
        ),
      ['electricity', 'group', 'fan'],
      askAt(
        bi('Which one needs electricity?', 'किसे बिजली चाहिए?'),
        HOME_THINGS.fan.name,
        [HOME_THINGS.pillow.name, HOME_THINGS.chair.name],
        0,
        bi('A fan turns only with electricity.', 'पंखा बिजली से ही चलता है।'),
      ),
    ),
  ],
};

const SECTIONS: Section[] = [
  { id: 'keep-count', title: bi('Counting without numbers', 'बिना संख्याओं के गिनना'), ref: '1' },
  { id: 'names', title: bi('Long and short names', 'लंबे और छोटे नाम'), ref: '1' },
  { id: 'number-names', title: bi('Letters in number names', 'संख्या-नामों के अक्षर'), ref: '1' },
  { id: 'groups', title: bi('Making groups', 'समूह बनाना'), ref: '1' },
];

export const CHAPTER_1: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 1,
  topicId: 'class3.maths.1',
  title: chapterTitle(3, 'maths', 1),
  sections: SECTIONS,
  lessons: [cowsMarks, wallLesson, hemantLesson, animalNames, firstLetters, numberNames, puzzles, groups],
};
