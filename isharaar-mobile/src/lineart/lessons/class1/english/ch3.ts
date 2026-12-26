/**
 * Picture lessons for Class 1 English, chapter 3: Picture Time (चित्रों का समय). Book: Mridang, aemr103.pdf
 * (pages 47 to 53). English words stay in English in both languages; the Hindi caption explains them.
 * The two counting rhymes are shown as counting and pictures, never by sound; "rhyming words" become words that
 * end with the same letters.
 */
import type { Draw } from '@/lineart/draw';
import { animal, ground } from '@/lineart/gen/figures';
import { bi, card, draw, pic, picRow, spread, tiles } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

/** Number words, 0 to 10. */
export const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'] as const;
const HI_NUMBER = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस'] as const;
const numWord = (n: number): string => NUMBER_WORDS[n] ?? String(n);
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** Three answer options around `n` (never below zero), with the index of the right one. */
export function countOptions(n: number): { options: number[]; answer: number } {
  const options = n === 0 ? [0, 1, 2] : [n - 1, n, n + 1];
  return { options, answer: options.indexOf(n) };
}

// ---------------------------------------------------------------------------------------------------
// Page 47: the forest picture (our own drawing; the book asks the child to name the animals).

/** What our forest picture holds: the check counts come from here. */
export const FOREST = { snakes: 2, birds: 2 } as const;

/** A big tree with a long branch to the left. */
function forestTree(d: Draw, at = 0): void {
  d.path([[226, 196], [226, 70]], { stroke: 4, at });
  d.path([[244, 196], [244, 70]], { stroke: 4, at });
  d.path([[226, 112], [80, 104]], { stroke: 5, at: at + 0.2 });
  ([[235, 46, 30], [192, 58, 22], [278, 58, 22], [150, 74, 16]] as Array<[number, number, number]>).forEach(([x, y, r], i) =>
    d.circle([x, y], r, { role: 'primary', stroke: 3, at: at + 0.3 + i * 0.1 }),
  );
}

/** The monkey hanging from the branch by one arm. */
function swingingMonkey(d: Draw, at: number): void {
  d.line([128, 106], [124, 126], { stroke: 3, at });
  draw(d, 'monkey', { at: [118, 170], size: 20, start: at + 0.1 });
}

const forest: Lesson = {
  id: 'c1-english-ch3-forest',
  section: 'picture',
  title: bi('Animals in the forest', 'जंगल के जानवर'),
  steps: [
    step(
      'monkey',
      bi('This is a forest. A monkey is swinging on the tree.', 'यह जंगल (forest) है। एक बंदर (monkey) पेड़ पर झूल रहा है।'),
      d => {
        ground(d);
        forestTree(d);
        swingingMonkey(d, 1);
        d.text([60, 60], 'monkey', { size: 16, at: 1.6, role: 'accent' });
      },
      ['forest', 'monkey', 'tree'],
      q(bi('What is the monkey doing?', 'बंदर क्या कर रहा है?'), [w('swinging on the tree'), w('sleeping in bed'), w('eating a fish')], 0, bi('The monkey holds the branch and swings.', 'बंदर डाल पकड़कर झूल रहा है।')),
    ),
    step(
      'animals',
      bi('A lion, a deer and an elephant live here too.', 'शेर (lion), हिरन (deer) और हाथी (elephant) भी यहाँ रहते हैं।'),
      d => {
        ground(d);
        forestTree(d);
        swingingMonkey(d, 0.2);
        draw(d, 'lion', { at: [48, 168], size: 26, start: 0.8 });
        draw(d, 'deer', { at: [170, 196], size: 26, start: 1.4 });
        animal(d, 'elephant', { at: [282, 196], scale: 1.1, start: 2, facing: 'left' });
        d.text([48, 214], 'lion', { size: 14, at: 1.1 });
        d.text([170, 214], 'deer', { size: 14, at: 1.7 });
        d.text([282, 214], 'elephant', { size: 14, at: 2.3 });
      },
      ['lion', 'deer', 'elephant'],
      q(bi('Which animal is in the tree?', 'पेड़ पर कौन-सा जानवर है?'), [w('monkey'), w('lion'), w('elephant')], 0, bi('The monkey hangs from the branch.', 'बंदर डाल से लटका है।')),
    ),
    step(
      'snakes',
      bi('Look again. Can you find the snakes and the birds?', 'फिर से देखो। साँप (snakes) और चिड़ियाँ (birds) ढूँढो।'),
      d => {
        ground(d);
        forestTree(d);
        swingingMonkey(d, 0.2);
        draw(d, 'snake', { at: [196, 96], size: 18, start: 0.8 });
        draw(d, 'snake', { at: [60, 186], size: 18, start: 1.2 });
        animal(d, 'bird', { at: [92, 104], scale: 0.6, start: 1.6 });
        animal(d, 'bird', { at: [160, 106], scale: 0.6, start: 1.8, facing: 'left' });
      },
      ['snake'],
      (() => {
        const { options, answer } = countOptions(FOREST.snakes);
        return q(bi('How many snakes are there?', 'कितने साँप हैं?'), options.map(n => w(String(n))), answer, bi(`Count them: ${FOREST.snakes} snakes.`, `गिनो: ${FOREST.snakes} साँप।`));
      })(),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 48 and 49: "Fun with Numbers" (count, catch a fish, count, let it go) and join the letters.

/** Number cards `from` to `to`, each with its word under it. */
function numberCards(d: Draw, from: number, to: number, y: number, at: number): void {
  const xs = spread(to - from + 1, 58);
  xs.forEach((x, i) => {
    card(d, [x, y], String(from + i), { size: 22, w: 46, h: 40, at: at + i * 0.5 });
    d.text([x, y + 42], numWord(from + i), { size: 14, at: at + i * 0.5 + 0.2 });
  });
}

/** Water with waves at the bottom of the picture. */
function water(d: Draw, at = 0): void {
  [176, 192].forEach((y, k) =>
    d.path(
      Array.from({ length: 13 }, (_, i) => [24 + i * 23, y + (i % 2 ? 4 : -4) + k] as Pt),
      { role: 'primary', stroke: 2.5, at: at + k * 0.2 },
    ),
  );
}

/** A net on a stick, its ring centred at `c`. */
function net(d: Draw, c: Pt, at: number): void {
  d.line([c[0] + 26, c[1] - 4], [c[0] + 110, c[1] - 70], { stroke: 4, at });
  d.path([[c[0] - 26, c[1] - 4], [c[0] - 18, c[1] + 18], [c[0], c[1] + 26], [c[0] + 18, c[1] + 18], [c[0] + 26, c[1] - 4]], { stroke: 2.5, at: at + 0.2 });
  d.line([c[0] - 26, c[1] - 4], [c[0] + 26, c[1] - 4], { stroke: 3, at: at + 0.2 });
}

const fishRhyme: Lesson = {
  id: 'c1-english-ch3-fish',
  section: 'numbers',
  title: bi('Fun with Numbers: the fish', 'Fun with Numbers: मछली'),
  steps: [
    step(
      'catch',
      bi('Count 1, 2, 3, 4, 5. Then the child catches a fish!', '1, 2, 3, 4, 5 गिनो। फिर बच्चा एक मछली (fish) पकड़ता है!'),
      d => {
        numberCards(d, 1, 5, 40, 0);
        water(d, 2.4);
        animal(d, 'fish', { at: [150, 188], scale: 0.9, start: 2.8, move: { at: 4, dur: 0.8, translate: [0, -60] } });
        net(d, [150, 132], 3.4);
      },
      ['fish'],
    ),
    step(
      'let-go',
      bi('Count 6, 7, 8, 9, 10. Then the child lets the fish go.', '6, 7, 8, 9, 10 गिनो। फिर बच्चा मछली को छोड़ देता है।'),
      d => {
        numberCards(d, 6, 10, 40, 0);
        water(d, 2.4);
        net(d, [150, 132], 2.6);
        animal(d, 'fish', { at: [150, 128], scale: 0.9, start: 2.8, move: { at: 3.8, dur: 1.2, translate: [110, 60] } });
      },
      ['fish'],
      q(bi('What does the child do after ten?', 'दस (ten) के बाद बच्चा क्या करता है?'), [w('lets the fish go'), w('eats the fish'), w('catches a bird')], 0, bi('After ten, the child lets the fish go.', 'दस के बाद बच्चा मछली को छोड़ देता है।')),
    ),
  ],
};

/** Small dots for a number (two rows of five at most). */
function countDots(d: Draw, x: number, y: number, n: number, at: number): void {
  for (let i = 0; i < n; i++) {
    d.dot([[x - 8 + (i % 2) * 16, y + Math.floor(i / 2) * 12]], { role: 'accent', r: 4, at: at + i * 0.05 });
  }
}

const numberWords: Lesson = {
  id: 'c1-english-ch3-number-words',
  section: 'numbers',
  title: bi('Number words: one to ten', 'संख्या के शब्द: one से ten'),
  steps: [1, 6].map((from, k) =>
    step(
      k ? 'six-ten' : 'one-five',
      bi(
        `${[0, 1, 2, 3, 4].map(i => `${from + i} ${numWord(from + i)}`).join(', ')}.`,
        `${[0, 1, 2, 3, 4].map(i => `${from + i} ${numWord(from + i)}`).join(', ')}। (${[0, 1, 2, 3, 4].map(i => HI_NUMBER[from + i]).join(', ')})`,
      ),
      d => {
        numberCards(d, from, from + 4, 50, 0);
        spread(5, 58).forEach((x, i) => countDots(d, x, 122, from + i, 2.6 + i * 0.3));
      },
      [],
      k
        ? q(bi('Which word is 8?', '8 के लिए कौन-सा शब्द है?'), [w('eight'), w('six'), w('nine')], 0, bi('8 is eight.', '8 को अंग्रेज़ी में eight लिखते हैं।'))
        : q(bi('Which word is 3?', '3 के लिए कौन-सा शब्द है?'), [w('three'), w('two'), w('five')], 0, bi('3 is three.', '3 को अंग्रेज़ी में three लिखते हैं।')),
    ),
  ),
};

/** Page 49: dots to join in a b c order; ours make a fish (A is the mouth). */
export const FISH_DOTS: ReadonlyArray<readonly [string, Pt]> = [
  ['A', [60, 120]],
  ['B', [92, 86]],
  ['C', [135, 68]],
  ['D', [180, 68]],
  ['E', [218, 86]],
  ['F', [242, 112]],
  ['G', [288, 78]],
  ['H', [272, 122]],
  ['I', [288, 166]],
  ['J', [242, 132]],
  ['K', [210, 156]],
  ['L', [165, 172]],
  ['M', [118, 166]],
  ['N', [84, 150]],
];

function fishDots(d: Draw, at: number): void {
  FISH_DOTS.forEach(([l, [x, y]], i) => {
    d.dot([[x, y]], { r: 4, at: at + i * 0.1 });
    const dx = x - 170;
    const dy = y - 120;
    const len = Math.hypot(dx, dy) || 1;
    d.text([x + (dx / len) * 16, y + (dy / len) * 16 + 5], l, { size: 14, at: at + i * 0.1, role: 'accent' });
  });
}

const joinLetters: Lesson = {
  id: 'c1-english-ch3-join-letters',
  section: 'abc',
  title: bi('Join the letters in order', 'अक्षरों को क्रम से जोड़ो'),
  steps: [
    step('dots', bi('Each dot has a letter. Start at A.', 'हर बिंदु पर एक अक्षर है। A से शुरू करो।'), d => fishDots(d, 0), []),
    step(
      'join',
      bi('Join A, B, C, D... in order. It is a fish!', 'A, B, C, D... क्रम से जोड़ो। यह मछली (fish) बन गई!'),
      d => {
        fishDots(d, 0);
        const pts = FISH_DOTS.map(([, p]) => p);
        pts.forEach((p, i) => {
          const next = pts[(i + 1) % pts.length] ?? p;
          d.line(p, next, { stroke: 3, at: 1.6 + i * 0.3, dur: 0.3 });
        });
        d.dot([[96, 112]], { r: 5, at: 6.2 });
      },
      ['fish', 'alphabet'],
      q(bi('Which letter comes after D?', 'D के बाद कौन-सा अक्षर आता है?'), [w('E'), w('F'), w('C')], 0, bi('A, B, C, D, E: E comes after D.', 'A, B, C, D, E: D के बाद E आता है।')),
    ),
    step(
      'missing',
      bi('One letter is missing: J, K, _, M.', 'एक अक्षर छूट गया है: J, K, _, M।'),
      d => {
        tiles(d, [160, 110], 'JKLM', { gap: 2, tile: 40, at: 0, fillAt: 2.5 });
      },
      [],
      q(bi('J, K, _, M: which letter is missing?', 'J, K, _, M: कौन-सा अक्षर छूटा है?'), [w('L'), w('N'), w('I')], 0, bi('J, K, L, M: L comes between K and M.', 'J, K, L, M: K और M के बीच L आता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 50 and 51: "Five Little Monkeys", counted down one at a time.

/** Monkeys on the tree at the start of the rhyme. */
export const MONKEYS = 5;
const BRANCH_Y = 108;
const GROUND = 196;

/** The tree for the monkeys: trunk on the right, one long branch to the left. */
function monkeyTree(d: Draw): void {
  ground(d, GROUND);
  d.path([[252, GROUND], [252, 64]], { stroke: 4, at: 0 });
  d.path([[270, GROUND], [270, 64]], { stroke: 4, at: 0 });
  d.path([[252, 112], [60, 110]], { stroke: 5, at: 0.1 });
  ([[260, 44, 28], [214, 54, 20], [296, 58, 16], [170, 66, 16]] as Array<[number, number, number]>).forEach(([x, y, r], i) =>
    d.circle([x, y], r, { role: 'primary', stroke: 3, at: 0.2 + i * 0.1 }),
  );
}

/** x of the monkeys still on the branch. */
const onBranch = (n: number): number[] => spread(n, 36, 150);
/** x of the monkeys already on the ground (left side, in the order they fell). */
const onGround = (i: number): number => 30 + i * 34;

/**
 * One verse: `n` monkeys on the tree, one falls to the ground and bumps his knee. The ones that fell before sit on
 * the ground already.
 */
function verse(n: number): (d: Draw) => void {
  return d => {
    monkeyTree(d);
    const fallen = MONKEYS - n;
    for (let i = 0; i < fallen; i++) {
      draw(d, 'monkey', { at: [onGround(i), GROUND], size: 13, start: 0.3 });
    }
    const xs = onBranch(n);
    xs.forEach((x, i) => {
      const falls = i === 0;
      draw(d, 'monkey', {
        at: [x, BRANCH_Y],
        size: 13,
        start: 0.5 + i * 0.2,
        move: falls ? { at: 2.4, dur: 0.8, translate: [onGround(fallen) - x, GROUND - BRANCH_Y] } : undefined,
      });
    });
    const land: Pt = [onGround(fallen), GROUND];
    d.text([land[0] + 6, land[1] - 40], 'Ah!', { size: 16, at: 3.4, role: 'accent' });
    d.circle([land[0] + 5, land[1] - 7], 6, { role: 'accent', stroke: 2.5, at: 3.4 });
  };
}

const VERSE_HI = (n: number) => `${HI_NUMBER[n]} छोटे बंदर पेड़ पर कूदे। एक गिरा और उसका घुटना (knee) टकराया।`;
const verseStep = (n: number, check?: Check) =>
  step(
    numWord(n),
    bi(`${cap(numWord(n))} little ${n === 1 ? 'monkey jumps' : 'monkeys jump'} on a tree. One falls and bumps his knee.`, VERSE_HI(n)),
    verse(n),
    n === MONKEYS ? ['monkey', 'knee'] : [],
    check,
  );
const leftCheck = (n: number): Check => {
  const left = n - 1;
  const { options, answer } = countOptions(left);
  return q(
    bi('How many monkeys are on the tree now?', 'अब पेड़ पर कितने बंदर हैं?'),
    options.map(x => w(String(x))),
    answer,
    bi(`${n} - 1 = ${left}. ${cap(numWord(left))} ${left === 1 ? 'is' : 'are'} on the tree.`, `${n} में से एक गिरा: ${left} बचे।`),
  );
};

const monkeysA: Lesson = {
  id: 'c1-english-ch3-five-monkeys',
  section: 'monkeys',
  title: bi('Five Little Monkeys', 'पाँच छोटे बंदर'),
  steps: [verseStep(5), verseStep(4, leftCheck(4)), verseStep(3)],
};

const monkeysB: Lesson = {
  id: 'c1-english-ch3-no-more-monkeys',
  section: 'monkeys',
  title: bi('No more monkeys on the tree', 'पेड़ पर अब कोई बंदर नहीं'),
  steps: [
    verseStep(2),
    verseStep(1, leftCheck(1)),
    step(
      'none',
      bi('No more monkeys on the tree! Each one is holding his knee.', 'पेड़ पर अब कोई बंदर नहीं! हर बंदर अपना घुटना पकड़े बैठा है।'),
      d => {
        monkeyTree(d);
        spread(MONKEYS, 40, 130).forEach((x, i) => {
          draw(d, 'monkey', { at: [x, GROUND], size: 13, start: 0.4 + i * 0.2 });
          d.circle([x + 5, GROUND - 7], 6, { role: 'accent', stroke: 2.5, at: 1.6 + i * 0.2 });
        });
      },
      ['knee'],
      q(bi('Where are the monkeys at the end?', 'आख़िर में बंदर कहाँ हैं?'), [w('on the ground'), w('on the tree'), w('in the water')], 0, bi('They all fell down. No monkey is on the tree.', 'सब नीचे गिर गए। पेड़ पर कोई बंदर नहीं।')),
    ),
  ],
};

/** Page 51: new words, each shown by a picture. */
const newWords: Lesson = {
  id: 'c1-english-ch3-new-words',
  section: 'monkeys',
  title: bi('New words: little, fell, bumped', 'नए शब्द: little, fell, bumped'),
  steps: [
    step(
      'little',
      bi('Find the word "little". It means small.', '"little" शब्द ढूँढो। इसका मतलब है छोटा।'),
      d => {
        const words = ['Five', 'little', 'monkeys'];
        spread(3, 100).forEach((x, i) => d.text([x, 90], words[i] ?? '', { size: 24, at: i * 0.4 }));
        d.circle([160, 82], 44, { role: 'accent', stroke: 3, at: 1.6 });
        draw(d, 'monkey', { at: [110, 196], size: 30, start: 2.2 });
        draw(d, 'monkey', { at: [210, 196], size: 14, start: 2.4 });
        d.text([210, 214], 'little', { size: 14, at: 2.6, role: 'accent' });
      },
      [],
      q(bi('Which word means small?', 'किस शब्द का मतलब छोटा है?'), [w('little'), w('five'), w('tree')], 0, bi('little means small.', 'little का मतलब छोटा।')),
    ),
    step(
      'fell-bumped',
      bi('fell: came down. bumped: hit something. holding: has it in the hand.', 'fell: नीचे गिरा। bumped: टकराया। holding: हाथ में पकड़े है।'),
      d => {
        ground(d, GROUND);
        draw(d, 'monkey', { at: [60, 90], size: 13, start: 0, move: { at: 0.8, dur: 0.8, translate: [0, GROUND - 90] } });
        d.line([92, 70], [92, 170], { role: 'accent', stroke: 2.5, at: 0.4 });
        d.path([[86, 160], [92, 172], [98, 160]], { role: 'accent', stroke: 2.5, at: 0.6 });
        draw(d, 'monkey', { at: [160, GROUND], size: 13, start: 1.8 });
        d.text([170, 150], 'Ah!', { size: 16, at: 2.4, role: 'accent' });
        d.circle([165, GROUND - 7], 6, { role: 'accent', stroke: 2.5, at: 2.4 });
        draw(d, 'monkey', { at: [260, GROUND], size: 13, start: 3 });
        d.circle([265, GROUND - 7], 6, { role: 'accent', stroke: 2.5, at: 3.4 });
        [['fell', 60], ['bumped', 160], ['holding', 260]].forEach(([t, x], i) => d.text([x as number, 222], t as string, { size: 15, at: 1 + i * 1.2 }));
      },
      ['fall'],
      q(bi('The monkey came down from the tree. He ___.', 'बंदर पेड़ से नीचे आ गया। He ___.'), [w('fell'), w('jumped'), w('held')], 0, bi('fell means came down.', 'fell का मतलब है नीचे गिरा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 52: words that end the same (five, alive; tree, knee) and -en words (ten, hen, pen, men, den).

/** Words that end with the same letters, with the shared ending. */
export const ENDINGS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['ive', ['five', 'alive']],
  ['ee', ['tree', 'knee']],
  ['en', ['ten', 'hen', 'pen', 'men', 'den']],
];

/** A word with its ending in the accent colour; the ending starts at `x` (so endings line up in a column). */
function endWord(d: Draw, x: number, y: number, word: string, ending: string, at: number, size = 26): void {
  const stem = word.slice(0, word.length - ending.length);
  d.text([x - 1, y], stem, { size, at, anchor: 'end' });
  d.text([x + 1, y], ending, { size, at: at + 0.3, anchor: 'start', role: 'accent' });
  d.line([x + 1, y + size * 0.22], [x + 1 + ending.length * size * 0.48, y + size * 0.22], { role: 'accent', stroke: 3, at: at + 0.6 });
}

const sameEnd: Lesson = {
  id: 'c1-english-ch3-same-end',
  section: 'rhyme',
  title: bi('Words that end the same', 'एक जैसे अंत वाले शब्द'),
  steps: ENDINGS.slice(0, 2).map(([ending, words], k) =>
    step(
      words.join('-'),
      bi(`${words.join(' and ')} end with the same letters: -${ending}.`, `${words.join(' और ')} एक जैसे अक्षरों पर ख़त्म होते हैं: -${ending}।`),
      d => {
        words.forEach((word, i) => endWord(d, 170, 80 + i * 56, word, ending, i * 0.8, 34));
        if (k === 0) {
          animal(d, 'fish', { at: [160, 210], scale: 1.4, start: 2.2 });
        } else {
          draw(d, 'monkey', { at: [160, 214], size: 22, start: 2.2 });
          d.circle([168, 202], 9, { role: 'accent', stroke: 3, at: 2.6 });
        }
      },
      [],
      k
        ? q(bi('Which word ends like tree?', 'कौन-सा शब्द tree की तरह ख़त्म होता है?'), [w('knee'), w('ten'), w('five')], 0, bi('tree and knee both end with -ee.', 'tree और knee दोनों -ee पर ख़त्म होते हैं।'))
        : undefined,
    ),
  ),
};

/** Page 52: letters to put before -en. */
export const EN_LETTERS = ['h', 'p', 'm', 'd'] as const;

const enWords: Lesson = {
  id: 'c1-english-ch3-en-words',
  section: 'rhyme',
  title: bi('ten, hen, pen, men, den', 'ten, hen, pen, men, den: -en वाले शब्द'),
  steps: [
    step(
      'make',
      bi('Put h, p, m or d before -en: hen, pen, men, den.', '-en से पहले h, p, m या d लगाओ: hen, pen, men, den।'),
      d => {
        EN_LETTERS.forEach((l, i) => {
          const y = 40 + i * 46;
          card(d, [70, y], l, { size: 22, w: 40, h: 36, at: i * 0.6 });
          d.line([96, y - 4], [126, y - 4], { role: 'grid', stroke: 2, at: i * 0.6 + 0.2 });
          endWord(d, 190, y + 4, `${l}en`, 'en', i * 0.6 + 0.4, 26);
        });
        endWord(d, 190, 222, 'ten', 'en', 3, 18);
      },
      ['hen', 'pen'],
      q(bi('h + en makes which word?', 'h + en से कौन-सा शब्द बनता है?'), [w('hen'), w('pen'), w('ten')], 0, bi('h and en make hen.', 'h और en मिलकर hen बनता है।')),
    ),
    step(
      'pictures',
      bi('hen, pen, men, den: they all end with -en, like ten.', 'hen, pen, men, den: सब ten की तरह -en पर ख़त्म होते हैं।'),
      d => {
        picRow(d, ['hen', 'pen', 'men', 'den'], { y: 80, size: 26, text: 18 });
      },
      [],
      q(bi('A lion lives in a ___.', 'शेर (lion) ___ में रहता है।'), [w('den'), w('pen'), w('hen')], 0, bi('A den is a lion’s home.', 'den शेर का घर (गुफा) है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 53: match the animals with their names.

/** The animals of page 53, in the book's order. */
export const ANIMALS = ['lion', 'monkey', 'fish', 'elephant', 'frog', 'rabbit'] as const;

const animalNames: Lesson = {
  id: 'c1-english-ch3-animal-names',
  section: 'animals',
  title: bi('Animal names', 'जानवरों के नाम'),
  steps: [
    step('row-1', bi('lion, monkey, fish.', 'lion (शेर), monkey (बंदर), fish (मछली)।'), d => {
      picRow(d, ANIMALS.slice(0, 3), { y: 90, size: 34 });
    }, ['lion', 'monkey', 'fish']),
    step('row-2', bi('elephant, frog, rabbit.', 'elephant (हाथी), frog (मेंढक), rabbit (ख़रगोश)।'), d => {
      picRow(d, ANIMALS.slice(3), { y: 90, size: 34 });
    }, ['elephant', 'frog']),
    step(
      'which',
      bi('Look at the animal. What is its name?', 'जानवर को देखो। उसका नाम क्या है?'),
      d => {
        ground(d);
        pic(d, 'rabbit', [140, 136], 60, 0);
        d.text([270, 120], '?', { size: 60, at: 1, role: 'accent' });
      },
      [],
      q(bi('What is this animal?', 'यह कौन-सा जानवर है?'), [w('rabbit'), w('frog'), w('lion')], 0, bi('It has long ears: a rabbit.', 'इसके लंबे कान हैं: rabbit (ख़रगोश)।')),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 1,
  subject: 'english',
  number: 3,
  topicId: 'class1.english.3',
  title: chapterTitle(1, 'english', 3),
  sections: [
    { id: 'picture', title: bi('Picture Time', 'चित्रों का समय'), ref: '3' },
    { id: 'numbers', title: bi('Fun with Numbers', 'Fun with Numbers: गिनती'), ref: '3' },
    { id: 'abc', title: bi('Join the letters', 'अक्षर जोड़ो'), ref: '3' },
    { id: 'monkeys', title: bi('Five Little Monkeys', 'पाँच छोटे बंदर'), ref: '3' },
    { id: 'rhyme', title: bi('Words that end the same', 'एक जैसे अंत वाले शब्द'), ref: '3' },
    { id: 'animals', title: bi('Animal names', 'जानवरों के नाम'), ref: '3' },
  ],
  lessons: [forest, fishRhyme, numberWords, joinLetters, monkeysA, monkeysB, newWords, sameEnd, enWords, animalNames],
};
