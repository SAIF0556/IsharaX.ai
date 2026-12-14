import type { Draw } from '@/lineart/draw';
import {
  building,
  floorBox,
  hop,
  liftButtons,
  liftCar,
  par,
  plus,
  press,
  strike,
  thermometer,
  tickAt,
  token,
  tokenAdd,
  tokenRow,
  tokenSubtract,
  pairLoop,
  unmarkedLine,
  vArrow,
  vScale,
  type Building,
} from '@/lineart/gen/integers';
import { markValue, numberLine, signed } from '@/lineart/gen/numberline';
import { equation } from '@/lineart/gen/shapes';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import { both, type Bi, type Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 10: The Other Side of Zero (Hindi book `fhgp110`). Every number shown is computed
 * here from the textbook's own examples; `__tests__/lineart/chapter10.test.ts` checks them against the
 * answers printed in the book.
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
const andEq = (a: string, b: string): Bi => ({ en: `${a} and ${b}`, hi: `${a} और ${b}` });
const toBi = (x: string | Bi): Bi => (typeof x === 'string' ? both(x) : x);
const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);
const at = <T>(xs: readonly T[], i: number, fallback: T): T => xs[i] ?? fallback;

/** A quick check whose right answer (already computed) is put at position `pos` among the wrong ones. */
function mc(question: Bi, correct: string | Bi, wrong: ReadonlyArray<string | Bi>, pos: number, why: Bi): Check {
  const options = wrong.map(toBi);
  const answer = Math.min(Math.max(pos, 0), options.length);
  options.splice(answer, 0, toBi(correct));
  return { question, options, answer, why };
}

/** "−₹20", "₹180". */
const money = (v: number): string => (v < 0 ? `−₹${Math.abs(v)}` : `₹${v}`);

// ---------------------------------------------------------------------------------------------------
// Data (exported for the chapter test)
// ---------------------------------------------------------------------------------------------------

/** Bela's Building of Fun: six floors above the ground and five below (textbook 10.1). */
export const FLOORS = { min: -5, max: 6 } as const;

export const FLOOR_NAMES: Record<number, Bi> = {
  6: cap('Space', 'अंतरिक्ष'),
  5: cap('Sports centre', 'खेल केंद्र'),
  4: cap('Ice cream', 'आइसक्रीम'),
  3: cap('Books centre', 'पुस्तक केंद्र'),
  2: cap('Art centre', 'कला केंद्र'),
  1: cap('Food court', 'भोजन कक्ष'),
  0: cap('Welcome hall', 'स्वागत कक्ष'),
  [-1]: cap('Toy store', 'खिलौने'),
  [-2]: cap('Video games', 'वीडियो गेम'),
  [-3]: cap('Cinema', 'सिनेमा'),
  [-4]: cap('Ghost house', 'भूत घर'),
  [-5]: cap('Dinosaurs', 'डायनासोर'),
};

const nameOf = (f: number): Bi | undefined => FLOOR_NAMES[f];

/** The floor a place is on. */
export function floorOf(en: string): number {
  const hit = Object.entries(FLOOR_NAMES).find(([, n]) => n.en === en);
  return hit ? Number(hit[0]) : NaN;
}

/** Start floor + movement = target floor (the textbook's lift examples). */
export const LIFT_SUMS = [
  { start: 1, move: 2 },
  { start: 2, move: -3 },
  { start: 2, move: -7 },
  { start: 4, move: -3 },
] as const;

/** Gurmeet at the Toy store presses + twice, then − three times. */
export const GURMEET = { start: -1, moves: [2, -3] } as const;

/** Target floor − start floor = movement (the button to press). */
export const WHICH_BUTTON = [
  { start: 2, target: 5 },
  { start: -2, target: -1 },
  { start: 3, target: -1 },
  { start: -2, target: 2 },
] as const;

/** The mine: levels in metres above (+) or below (−) the ground. */
export const MINE = {
  top: 180,
  bottom: -200,
  adds: [
    { start: 40, move: 60 },
    { start: -90, move: -55 },
  ],
  subs: [
    { target: 40, start: -50 },
    { target: -90, start: 40 },
  ],
  /** (+40) + ? = −200 */
  missing: { start: 40, target: -200 },
} as const;

/** The endless lift: (+2000) − (−200). */
export const BIG = { target: 2000, start: -200 } as const;

/** Additive inverses joined by lines (textbook: +5, −7, −8, +9 and their partners). */
export const INVERSE_TOP = [5, -7, -8, 9] as const;
export const INVERSE_BOTTOM = [-9, 8, -5, 7] as const;

/** Walking on the number line: start, target. */
export const WALKS = [
  { start: 5, target: 9 },
  { start: 9, target: 3 },
  { start: 3, target: -2 },
  { start: -10, target: -8 },
] as const;

/** Unmarked number line examples. */
export const UNMARKED = {
  add: { start: 85, move: -60 },
  sub: { target: -100, start: 250 },
  tryIt: { start: -125, move: -30 },
} as const;

/** Subtraction as addition of the additive inverse: (a) − (b) = (a) + (−b) (textbook examples a to d). */
export const SUB_AS_ADD = [
  [7, 5],
  [-3, 8],
  [8, -2],
  [6, -9],
] as const;

/** The bank account: opening balance, then deposits (+) and withdrawals (−). */
export const BANK = { open: 100, changes: [60, -30, -150, 200] } as const;
export const BANK_TRY = [30, 40, 50, -40, -50, -60] as const;

export const balances = (open: number, changes: readonly number[]): number[] =>
  changes.reduce<number[]>((acc, c) => [...acc, at(acc, acc.length - 1, open) + c], [open]);

/** Our own cross-section (the book's figure is a picture to read; these heights are whole hundreds near it). */
export const CROSS_SECTION: ReadonlyArray<{ name: string; x: number; h: number }> = [
  { name: 'A', x: 92, h: 1500 },
  { name: 'B', x: 128, h: -500 },
  { name: 'C', x: 162, h: 250 },
  { name: 'D', x: 200, h: -1250 },
  { name: 'E', x: 240, h: 1250 },
  { name: 'F', x: 270, h: -250 },
  { name: 'G', x: 296, h: 0 },
];

/** Leh in November: the four temperatures in the textbook's table. */
export const LEH = [14, 8, -2, -4] as const;

/** The two grids with a border sum (10.4); `null` is the empty centre. */
export const GRID_1 = [
  [4, -1, -3],
  [-3, null, 1],
  [-1, -1, 2],
] as const;
export const GRID_2 = [
  [5, -3, -5],
  [0, null, -5],
  [-8, -2, 7],
] as const;

type Grid3 = ReadonlyArray<ReadonlyArray<number | null>>;
const cell = (g: Grid3, r: number, c: number): number => g[r]?.[c] ?? 0;

/** Sums of the top row, bottom row, left column and right column. */
export function borderSums(g: Grid3): [number, number, number, number] {
  return [
    sum([0, 1, 2].map(c => cell(g, 0, c))),
    sum([0, 1, 2].map(c => cell(g, 2, c))),
    sum([0, 1, 2].map(r => cell(g, r, 0))),
    sum([0, 1, 2].map(r => cell(g, r, 2))),
  ];
}

/** The number grid game (10.4): circle a number, cross out its row and column, repeat. */
export const MAGIC = [
  [3, 4, 0, 9],
  [-2, -1, -5, 4],
  [1, 2, -2, 7],
  [-7, -6, -10, -1],
] as const;
/** The book's picks (−1, 9, −7, −2) and a second try of ours; [row, column]. */
export const MAGIC_PICKS: ReadonlyArray<readonly [number, number]> = [[1, 1], [0, 3], [3, 0], [2, 2]];
export const MAGIC_AGAIN: ReadonlyArray<readonly [number, number]> = [[0, 0], [1, 2], [2, 3], [3, 1]];
export const magicValue = (rc: readonly [number, number]): number => MAGIC[rc[0]]?.[rc[1]] ?? 0;
export const magicSum = (picks: ReadonlyArray<readonly [number, number]>): number => sum(picks.map(magicValue));

/** The sequence −40, −34, −28, −22, ... (textbook 10.4, question 6a). */
export const SEQUENCE = { first: -40, diff: 6, shown: 4, more: 3 } as const;
export const sequenceTerms = (n: number): number[] => Array.from({ length: n }, (_, i) => SEQUENCE.first + i * SEQUENCE.diff);

// ---------------------------------------------------------------------------------------------------
// Lift scenes
// ---------------------------------------------------------------------------------------------------

interface LiftSpec {
  min: number;
  max: number;
  start: number;
  moves: readonly number[];
  names?: boolean;
  buttons?: boolean;
  eq?: string | Bi;
  /** Hide the label of the last arrow (the answer of a quick check). */
  hideLast?: boolean;
}

/** A building with the lift riding through `moves`, an arrow per move beside the shaft, and an equation. */
function liftScene(d: Draw, s: LiftSpec): Building {
  const b = building(d, { min: s.min, max: s.max, top: 22, bottom: s.eq ? 196 : 206, names: s.names === false ? undefined : nameOf, groundTo: 212, at: 0 });
  const btn = s.buttons ? liftButtons(d, [290, 64], 0.6) : null;
  let t = 1.4;
  let f = s.start;
  d.circle([b.x + b.w + 14, b.mid(f)], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1, dur: 0.2 });
  s.moves.forEach((m, k) => {
    if (btn) {
      t = press(d, m > 0 ? btn.up : btn.down, Math.abs(m), t) + 0.1;
    }
    const dur = Math.max(0.5, Math.abs(m) * 0.35);
    const last = k === s.moves.length - 1;
    liftCar(d, b, f, f + m, { at: k === 0 ? 1 : t - (btn ? Math.abs(m) * 0.35 + 0.1 : 0.3), moveAt: t, dur, hideAt: last ? undefined : t + dur + 0.3 });
    const hide = last && s.hideLast;
    vArrow(d, b.x + b.w + 14 + k * 40, b.mid(f), b.mid(f + m), { at: t, dur, label: hide ? '?' : plus(m), role: m > 0 ? 'primary' : 'accent' });
    f += m;
    t += dur + 0.3;
  });
  if (s.eq !== undefined) {
    equation(d, s.eq, t);
  }
  return b;
}

// ---------------------------------------------------------------------------------------------------
// 10.1 Bela's Building of Fun
// ---------------------------------------------------------------------------------------------------

const beforeZero: Lesson = {
  id: 'ch10-before-zero',
  section: 'building',
  title: cap('Numbers less than zero?', 'शून्य से छोटी संख्याएँ?'),
  steps: [
    step(
      'ray',
      cap(
        'These are the numbers we know: 0, 1, 2, 3 ... on a number ray. The ray starts at 0 and goes on to the right without end.',
        'ये वे संख्याएँ हैं जिन्हें हम जानते हैं: 0, 1, 2, 3 ... एक संख्या किरण पर। किरण 0 से आरंभ होकर दाईं ओर बिना अंत के बढ़ती है।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 10, x0: 40, x1: 270, y: 120, at: 0 });
        d.line([270, 120], [296, 120], { stroke: 2.5, at: 0.6, dur: 0.2 });
        d.path([[288, 115], [296, 120], [288, 125]], { stroke: 2.5, at: 0.8, dur: 0.2 });
        markValue(d, nl, 0, { at: 1.2, label: cap('start', 'आरंभ'), above: 18 });
        d.dot([nl.at(0), [296, 120]], { role: 'primary', at: 1.6, dur: 2.5, r: 6 });
      },
      ['number', 'ray', 'zero'],
    ),
    step(
      'left',
      cap(
        'Is there anything to the left of 0? Are there numbers smaller than 0? This chapter is about the other side of zero.',
        'क्या 0 के बाईं ओर भी कुछ है? क्या 0 से छोटी संख्याएँ भी हैं? यह अध्याय शून्य के दूसरी ओर के बारे में है।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 6, x0: 160, x1: 286, y: 120, at: 0 });
        d.line([160, 120], [28, 120], { role: 'accent', stroke: 2.5, dash: true, at: 1, dur: 1 });
        const gap = (286 - 160) / 6;
        for (let i = 1; i <= 5; i++) {
          d.text([160 - i * gap, 142], '?', { size: 18, role: 'accent', at: 1.8 + i * 0.2 });
        }
        markValue(d, nl, 0, { at: 0.8, label: '0', above: 18 });
        d.text([90, 90], cap('smaller than 0?', '0 से छोटी?'), { size: 16, role: 'accent', at: 3 });
      },
      ['zero', 'number line', 'left'],
    ),
  ],
};

/** Vertical bracket on the right of the building from floor `hi` down to floor `lo`, with a word. */
function bracket(d: Draw, b: Building, hi: number, lo: number, word: Bi, role: 'primary' | 'accent' | 'ink', t: number): void {
  const x = b.x + b.w + 12;
  const y0 = b.topOf(hi) + 2;
  const y1 = b.bottomOf(lo) - 2;
  d.path([[x - 5, y0], [x, y0], [x, y1], [x - 5, y1]], { role, stroke: 2.5, at: t, dur: 0.4 });
  d.text([x + 8, (y0 + y1) / 2 + 5], word, { size: 15, role, anchor: 'start', at: t + 0.3 });
}

const cinema = floorOf('Cinema');

const floors: Lesson = {
  id: 'ch10-floors',
  section: 'building',
  title: cap("Bela's Building of Fun", 'बेला की मजेदार इमारत'),
  steps: [
    step(
      'building',
      cap(
        "Bela's Building of Fun has floors above the ground and floors below it. You come in on the ground floor, at the Welcome hall.",
        'बेला की मजेदार इमारत में कुछ तल भूतल से ऊपर हैं और कुछ भूतल से नीचे। आप भूतल पर स्वागत कक्ष में प्रवेश करते हैं।',
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 14, bottom: 206, names: nameOf, numbers: false, at: 0 });
        floorBox(d, b, 0, { at: 1.6 });
        d.text([b.x + b.w + 12, b.groundY - 6], cap('ground', 'भूतल'), { size: 15, anchor: 'start', at: 1.8 });
      },
      ['floor', 'above', 'below'],
    ),
    step(
      'up',
      cap(
        'The ground floor is floor 0. Going up, the floors are +1, +2, +3 ... The Food court is on floor +1, the Art centre on +2.',
        'भूतल को तल 0 कहते हैं। ऊपर जाते हुए तल +1, +2, +3 ... हैं। भोजन कक्ष तल +1 पर और कला केंद्र तल +2 पर है।',
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 14, bottom: 206, names: nameOf, showNumber: f => f >= 0, at: 0 });
        vArrow(d, b.x + b.w + 16, b.mid(0), b.mid(FLOORS.max), { at: 1.6, dur: 1.2, label: cap('up', 'ऊपर') });
      },
      ['floor', 'zero', 'up'],
    ),
    step(
      'down',
      cap(
        'Going down from floor 0, the floors are −1, −2, −3 ... The Toy store is on floor −1 and Video games on floor −2.',
        'तल 0 से नीचे जाते हुए तल −1, −2, −3 ... हैं। खिलौनों की दुकान तल −1 पर और वीडियो गेम की दुकान तल −2 पर है।',
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 14, bottom: 206, names: nameOf, at: 0 });
        vArrow(d, b.x + b.w + 16, b.mid(0), b.mid(FLOORS.min), { at: 1.6, dur: 1.2, label: cap('down', 'नीचे'), role: 'accent' });
      },
      ['floor', 'below', 'negative number'],
    ),
    step(
      'signs',
      cap(
        'A number with a + sign is positive. A number with a − sign is negative. 0 is neither positive nor negative.',
        'जिस संख्या के आगे + चिह्न है वह धनात्मक है। जिसके आगे − चिह्न है वह ऋणात्मक है। 0 न धनात्मक है, न ऋणात्मक।',
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 14, bottom: 206, names: nameOf, at: 0 });
        bracket(d, b, FLOORS.max, 1, cap('positive', 'धनात्मक'), 'primary', 1.4);
        bracket(d, b, -1, FLOORS.min, cap('negative', 'ऋणात्मक'), 'accent', 2.2);
        d.text([b.x + b.w + 20, b.mid(0) + 5], cap('neither', 'दोनों नहीं'), { size: 15, anchor: 'start', at: 3 });
      },
      ['positive', 'negative', 'zero', 'sign'],
      mc(
        cap('Which floor is the Cinema on?', 'सिनेमा किस तल पर है?'),
        plus(cinema),
        [plus(-cinema), plus(cinema + 1)],
        0,
        cap(`The Cinema is ${Math.abs(cinema)} floors below the ground floor.`, `सिनेमा भूतल से ${Math.abs(cinema)} तल नीचे है।`),
      ),
    ),
  ],
};

const liftButtonsLesson: Lesson = {
  id: 'ch10-lift-buttons',
  section: 'building',
  title: cap('The lift buttons', 'लिफ्ट के बटन'),
  steps: [
    step(
      'up-two',
      cap(
        'The lift has a + button to go up and a − button to go down. Press + twice: the lift goes up 2 floors. We write + + as +2.',
        'लिफ्ट में ऊपर जाने के लिए + और नीचे जाने के लिए − बटन है। + दो बार दबाइए: लिफ्ट 2 तल ऊपर जाती है। + + को +2 लिखते हैं।',
      ),
      d => liftScene(d, { min: -4, max: 4, start: 0, moves: [2], buttons: true, eq: '+ + = +2' }),
      ['lift', 'button', 'up'],
    ),
    step(
      'down-two',
      cap(
        'Press − twice and the lift goes down 2 floors, to Video games. We write − − as −2.',
        '− दो बार दबाइए तो लिफ्ट 2 तल नीचे वीडियो गेम पर जाती है। − − को −2 लिखते हैं।',
      ),
      d => liftScene(d, { min: -4, max: 4, start: 0, moves: [-2], buttons: true, eq: '− − = −2' }),
      ['lift', 'button', 'below'],
    ),
    step(
      'three-up',
      cap(
        'Each press moves the lift one floor. + + + is +3: the lift goes up 3 floors to the Books centre.',
        'हर बार बटन दबाने पर लिफ्ट एक तल चलती है। + + + को +3 लिखते हैं: लिफ्ट 3 तल ऊपर पुस्तक केंद्र पर जाती है।',
      ),
      d => liftScene(d, { min: -4, max: 4, start: 0, moves: [3], buttons: true, eq: '+ + + = +3' }),
      ['lift', 'button', 'up'],
    ),
    step(
      'four-down',
      cap('− − − − is −4: the lift goes down 4 floors to the Ghost house.', '− − − − को −4 लिखते हैं: लिफ्ट 4 तल नीचे भूत घर पर जाती है।'),
      d => liftScene(d, { min: -4, max: 4, start: 0, moves: [-4], buttons: true, eq: '− − − − = −4' }),
      ['lift', 'button', 'below'],
      mc(
        cap('What do you press to go 3 floors down?', 'तीन तल नीचे जाने के लिए आप क्या दबाते हैं?'),
        plus(-3),
        [plus(3), plus(-4)],
        0,
        cap('Going down uses the − button, pressed 3 times: −3.', 'नीचे जाने के लिए − बटन 3 बार दबाते हैं: −3।'),
      ),
    ),
  ],
};

const sumEq = (start: number, move: number, hide = false): string => `${par(start)} + ${par(move)} = ${hide ? '?' : plus(start + move)}`;
const ls = (i: number) => at(LIFT_SUMS, i, LIFT_SUMS[0]);

const liftSums: Lesson = {
  id: 'ch10-lift-sums',
  section: 'building',
  title: cap('Start floor + movement = target floor', 'प्रारंभिक तल + गति = लक्षित तल'),
  steps: [
    step(
      'food-to-books',
      cap(
        `Start at the Food court (${plus(ls(0).start)}) and press ${plus(ls(0).move)}. You reach the Books centre (${plus(ls(0).start + ls(0).move)}). Start floor + movement = target floor.`,
        `भोजन कक्ष (${plus(ls(0).start)}) से प्रारंभ करके ${plus(ls(0).move)} दबाइए। आप पुस्तक केंद्र (${plus(ls(0).start + ls(0).move)}) पर पहुँचते हैं। प्रारंभिक तल + गति = लक्षित तल।`,
      ),
      d => liftScene(d, { min: -5, max: 4, start: ls(0).start, moves: [ls(0).move], eq: sumEq(ls(0).start, ls(0).move) }),
      ['floor', 'move', 'add'],
    ),
    step(
      'down-three',
      cap(
        `Start at floor ${plus(ls(1).start)} and press ${plus(ls(1).move)}. The lift goes down ${Math.abs(ls(1).move)} floors to ${plus(ls(1).start + ls(1).move)}. So ${sumEq(ls(1).start, ls(1).move)}.`,
        `तल ${plus(ls(1).start)} से प्रारंभ करके ${plus(ls(1).move)} दबाइए। लिफ्ट ${Math.abs(ls(1).move)} तल नीचे ${plus(ls(1).start + ls(1).move)} पर पहुँचती है। अतः ${sumEq(ls(1).start, ls(1).move)}।`,
      ),
      d => liftScene(d, { min: -5, max: 4, start: ls(1).start, moves: [ls(1).move], eq: sumEq(ls(1).start, ls(1).move) }),
      ['floor', 'move', 'add'],
    ),
    step(
      'to-minus-five',
      cap(
        `To reach floor ${plus(ls(2).start + ls(2).move)} from floor ${plus(ls(2).start)}, press ${plus(ls(2).move)}. From other floors you need other movements.`,
        `तल ${plus(ls(2).start)} से तल ${plus(ls(2).start + ls(2).move)} पर पहुँचने के लिए ${plus(ls(2).move)} दबाइए। दूसरे तलों से दूसरी गति चाहिए।`,
      ),
      d => liftScene(d, { min: -5, max: 4, start: ls(2).start, moves: [ls(2).move], eq: sumEq(ls(2).start, ls(2).move) }),
      ['floor', 'move', 'add'],
    ),
    step(
      'try',
      cap(`Now you try. Start at floor ${plus(ls(3).start)} and press ${plus(ls(3).move)}. Where does the lift stop?`, `अब आप करके देखिए। तल ${plus(ls(3).start)} से प्रारंभ करके ${plus(ls(3).move)} दबाइए। लिफ्ट कहाँ रुकेगी?`),
      d => liftScene(d, { min: -5, max: 4, start: ls(3).start, moves: [ls(3).move], eq: sumEq(ls(3).start, ls(3).move, true), hideLast: false }),
      ['floor', 'move', 'add'],
      mc(
        cap(`${sumEq(ls(3).start, ls(3).move, true)}`, `${sumEq(ls(3).start, ls(3).move, true)} (उत्तर चुनिए)`),
        plus(ls(3).start + ls(3).move),
        [plus(ls(3).start - ls(3).move), plus(-(ls(3).start + ls(3).move))],
        1,
        cap(`From ${plus(ls(3).start)}, go down ${Math.abs(ls(3).move)} floors: you reach ${plus(ls(3).start + ls(3).move)}.`, `${plus(ls(3).start)} से ${Math.abs(ls(3).move)} तल नीचे जाने पर आप ${plus(ls(3).start + ls(3).move)} पर पहुँचते हैं।`),
      ),
    ),
  ],
};

const gEnd = sum([GURMEET.start, ...GURMEET.moves]);
const gNet = sum(GURMEET.moves);
const tryCombined = [4, -3, -2] as const;

const combined: Lesson = {
  id: 'ch10-combined',
  section: 'building',
  title: cap('Combining button presses', 'बटन दबाने का संयोजन'),
  steps: [
    step(
      'mistake',
      cap(
        `Gurmeet is at the Toy store (${plus(GURMEET.start)}). By mistake he presses + twice, then − three times. He ends at ${plus(gEnd)}, one floor below where he began.`,
        `गुरमीत खिलौनों की दुकान (${plus(GURMEET.start)}) पर है। गलती से वह + दो बार दबाता है, फिर − तीन बार। वह ${plus(gEnd)} पर पहुँचता है, जहाँ से चला था उससे एक तल नीचे।`,
      ),
      d => liftScene(d, { min: -3, max: 2, start: GURMEET.start, moves: GURMEET.moves, eq: `${plus(GURMEET.start)} → ${plus(GURMEET.start + at(GURMEET.moves, 0, 0))} → ${plus(gEnd)}` }),
      ['lift', 'button', 'move'],
    ),
    step(
      'net',
      cap(
        `Two movements combine into one. Up 2 and then down 3 is the same as down 1: ${par(at(GURMEET.moves, 0, 0))} + ${par(at(GURMEET.moves, 1, 0))} = ${plus(gNet)}.`,
        `दो गतियाँ मिलकर एक गति बनती हैं। 2 ऊपर और फिर 3 नीचे, 1 नीचे जाने के समान है: ${par(at(GURMEET.moves, 0, 0))} + ${par(at(GURMEET.moves, 1, 0))} = ${plus(gNet)}।`,
      ),
      d => {
        const s = vScale(d, { x: 80, top: 30, bottom: 190, min: -3, max: 3, step: 1, at: 0 });
        const [m1, m2] = [at(GURMEET.moves, 0, 0), at(GURMEET.moves, 1, 0)];
        vArrow(d, 130, s.y(0), s.y(m1), { at: 0.8, label: plus(m1) });
        d.line([130, s.y(m1)], [175, s.y(m1)], { role: 'grid', dash: true, at: 1.6, dur: 0.3 });
        vArrow(d, 175, s.y(m1), s.y(m1 + m2), { at: 1.8, label: plus(m2), role: 'accent' });
        d.line([80, s.y(0)], [250, s.y(0)], { role: 'grid', dash: true, at: 2.6, dur: 0.4 });
        vArrow(d, 250, s.y(0), s.y(gNet), { at: 3, label: cap(`= ${plus(gNet)}`, `= ${plus(gNet)}`), role: 'accent' });
        equation(d, `${par(m1)} + ${par(m2)} = ${plus(gNet)}`, 3.6);
      },
      ['move', 'add', 'result'],
      mc(
        cap(`${tryCombined.map(par).join(' + ')} = ?`, `${tryCombined.map(par).join(' + ')} = ? (उत्तर चुनिए)`),
        plus(sum(tryCombined)),
        [plus(-sum(tryCombined)), plus(sum(tryCombined.map(Math.abs)) * -1)],
        0,
        cap(`Up ${tryCombined[0]}, then down ${-tryCombined[1]} and ${-tryCombined[2]}: one floor down in all.`, `${tryCombined[0]} ऊपर, फिर ${-tryCombined[1]} और ${-tryCombined[2]} नीचे: कुल एक तल नीचे।`),
      ),
    ),
  ],
};

const inverse: Lesson = {
  id: 'ch10-inverse',
  section: 'building',
  title: cap('Back to zero: the additive inverse', 'शून्य पर वापसी: योज्य प्रतिलोम'),
  steps: [
    step(
      'basant',
      cap(
        'Basant is on the ground floor and presses +3 by mistake. To get back he presses −3 and returns to 0: (+3) + (−3) = 0.',
        'बसंत भूतल पर है और गलती से +3 दबाता है। वापस आने के लिए वह −3 दबाता है और 0 पर लौट आता है: (+3) + (−3) = 0।',
      ),
      d => liftScene(d, { min: -4, max: 4, start: 0, moves: [3, -3], eq: `${par(3)} + ${par(-3)} = ${plus(3 - 3)}` }),
      ['additive inverse', 'zero', 'lift'],
    ),
    step(
      'from-minus-two',
      cap(
        '−3 is the additive inverse of +3, and +3 is the additive inverse of −3. From floor −2, its inverse +2 brings you back to 0.',
        '−3, +3 का योज्य प्रतिलोम है और +3, −3 का योज्य प्रतिलोम है। तल −2 से उसका प्रतिलोम +2 दबाने पर आप 0 पर लौटते हैं।',
      ),
      d => liftScene(d, { min: -4, max: 4, start: -2, moves: [2], eq: `${par(-2)} + ${par(2)} = ${plus(-2 + 2)}` }),
      ['additive inverse', 'zero', 'lift'],
    ),
    step(
      'match',
      cap(
        'Each number is joined to its additive inverse. A number plus its additive inverse is always 0.',
        'हर संख्या को उसके योज्य प्रतिलोम से जोड़ा गया है। किसी संख्या और उसके योज्य प्रतिलोम का योग सदा 0 होता है।',
      ),
      d => {
        const xs = [70, 130, 190, 250];
        INVERSE_TOP.forEach((v, i) => {
          const x = at(xs, i, 0);
          d.rect([x - 22, 46], [x + 22, 76], { role: v > 0 ? 'primary' : 'accent', stroke: 2, at: 0.1 * i, dur: 0.3 });
          d.text([x, 68], plus(v), { size: 18, at: 0.3 + 0.1 * i });
        });
        INVERSE_BOTTOM.forEach((v, i) => {
          const x = at(xs, i, 0);
          d.rect([x - 22, 140], [x + 22, 170], { role: v > 0 ? 'primary' : 'accent', stroke: 2, at: 0.6 + 0.1 * i, dur: 0.3 });
          d.text([x, 162], plus(v), { size: 18, at: 0.8 + 0.1 * i });
        });
        INVERSE_TOP.forEach((v, i) => {
          const j = INVERSE_BOTTOM.findIndex(w => w === -v);
          d.line([at(xs, i, 0), 78], [at(xs, j, 0), 138], { role: 'ink', stroke: 2.5, at: 1.6 + i * 0.6, dur: 0.5 });
        });
        const first = at(INVERSE_TOP, 0, 0);
        equation(d, `${par(first)} + ${par(-first)} = 0`, 4.2);
      },
      ['additive inverse', 'pair', 'zero'],
      mc(
        cap('What is the additive inverse of −4?', '−4 का योज्य प्रतिलोम क्या है?'),
        plus(4),
        [plus(-4), '0'],
        0,
        cap(`${par(-4)} + ${par(4)} = 0.`, `${par(-4)} + ${par(4)} = 0।`),
      ),
    ),
  ],
};

const lt = (a: number, b: number): string => (a < b ? '<' : a > b ? '>' : '=');

const compare: Lesson = {
  id: 'ch10-compare-floors',
  section: 'building',
  title: cap('Comparing numbers with floors', 'तलों से संख्याओं की तुलना'),
  steps: [
    step(
      'positive',
      cap(
        `Floor +3 is below floor +4. So +3 is less than +4: +3 ${lt(3, 4)} +4. We can also write +4 ${lt(4, 3)} +3.`,
        `तल +3, तल +4 से नीचे है। अतः +3 ${lt(3, 4)} +4। इसे +4 ${lt(4, 3)} +3 भी लिख सकते हैं।`,
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 18, bottom: 198, names: f => (f === 3 || f === 4 ? nameOf(f) : undefined), at: 0 });
        floorBox(d, b, 4, { at: 1.4 });
        floorBox(d, b, 3, { at: 1.9 });
        equation(d, `+3 ${lt(3, 4)} +4`, 2.5);
      },
      ['compare', 'less than', 'greater than'],
    ),
    step(
      'negative',
      cap(
        `Floor −4 is below floor −3. So −4 ${lt(-4, -3)} −3, and −3 ${lt(-3, -4)} −4. The lower floor has the smaller number.`,
        `तल −4, तल −3 से नीचे है। अतः −4 ${lt(-4, -3)} −3 और −3 ${lt(-3, -4)} −4। नीचे वाले तल की संख्या छोटी होती है।`,
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 18, bottom: 198, names: f => (f === -3 || f === -4 ? nameOf(f) : undefined), at: 0 });
        floorBox(d, b, -3, { at: 1.4 });
        floorBox(d, b, -4, { at: 1.9 });
        equation(d, `−4 ${lt(-4, -3)} −3`, 2.5);
      },
      ['compare', 'less than', 'negative number'],
    ),
    step(
      'zero',
      cap(
        'All negative floors are below floor 0, so every negative number is less than 0. Every positive number is greater than 0.',
        'सभी ऋणात्मक तल, तल 0 से नीचे हैं, अतः सभी ऋणात्मक संख्याएँ 0 से छोटी हैं। सभी धनात्मक संख्याएँ 0 से बड़ी हैं।',
      ),
      d => {
        const b = building(d, { ...FLOORS, top: 18, bottom: 198, names: f => (f === 0 ? nameOf(f) : undefined), at: 0 });
        bracket(d, b, FLOORS.max, 1, cap('> 0', '> 0'), 'primary', 1.4);
        bracket(d, b, -1, FLOORS.min, cap('< 0', '< 0'), 'accent', 2);
        floorBox(d, b, 0, { at: 2.6 });
        equation(d, `−5 < −1 < 0 < +1 < +6`, 3);
      },
      ['negative', 'positive', 'compare'],
      mc(cap('Which sign goes in −5 __ −3?', '−5 __ −3 में कौन-सा चिह्न आएगा?'), lt(-5, -3), [lt(-3, -5)], 0, cap('Floor −5 is below floor −3.', 'तल −5, तल −3 से नीचे है।')),
    ),
  ],
};

const wb = (i: number) => at(WHICH_BUTTON, i, WHICH_BUTTON[0]);
const subEq = (target: number, start: number, hide = false): string => `${par(target)} − ${par(start)} = ${hide ? '?' : plus(target - start)}`;

const whichButton: Lesson = {
  id: 'ch10-which-button',
  section: 'building',
  title: cap('Subtraction: which button to press?', 'घटा: कौन-सा बटन दबाना है?'),
  steps: [
    step(
      'art-to-sports',
      cap(
        `From the Art centre (${plus(wb(0).start)}) to the Sports centre (${plus(wb(0).target)}) you go up ${wb(0).target - wb(0).start} floors. Target floor − start floor = movement.`,
        `कला केंद्र (${plus(wb(0).start)}) से खेल केंद्र (${plus(wb(0).target)}) तक ${wb(0).target - wb(0).start} तल ऊपर जाना है। लक्षित तल − प्रारंभिक तल = आवश्यक गति।`,
      ),
      d => liftScene(d, { min: -2, max: 5, start: wb(0).start, moves: [wb(0).target - wb(0).start], eq: subEq(wb(0).target, wb(0).start) }),
      ['subtract', 'floor', 'move'],
    ),
    step(
      'up-one',
      cap(
        `Start ${plus(wb(1).start)}, target ${plus(wb(1).target)}: go 1 floor up, so press +1. So ${subEq(wb(1).target, wb(1).start)}.`,
        `प्रारंभिक तल ${plus(wb(1).start)}, लक्षित तल ${plus(wb(1).target)}: 1 तल ऊपर जाना है, +1 दबाइए। अतः ${subEq(wb(1).target, wb(1).start)}।`,
      ),
      d => liftScene(d, { min: -2, max: 5, start: wb(1).start, moves: [wb(1).target - wb(1).start], eq: subEq(wb(1).target, wb(1).start) }),
      ['subtract', 'floor', 'move'],
    ),
    step(
      'down-four',
      cap(
        `Start ${plus(wb(2).start)}, target ${plus(wb(2).target)}: go ${wb(2).start - wb(2).target} floors down, so press ${plus(wb(2).target - wb(2).start)}. So ${subEq(wb(2).target, wb(2).start)}.`,
        `प्रारंभिक तल ${plus(wb(2).start)}, लक्षित तल ${plus(wb(2).target)}: ${wb(2).start - wb(2).target} तल नीचे जाना है, ${plus(wb(2).target - wb(2).start)} दबाइए। अतः ${subEq(wb(2).target, wb(2).start)}।`,
      ),
      d => liftScene(d, { min: -2, max: 5, start: wb(2).start, moves: [wb(2).target - wb(2).start], eq: subEq(wb(2).target, wb(2).start) }),
      ['subtract', 'floor', 'move'],
    ),
    step(
      'try',
      cap(`Now you try. Start at ${plus(wb(3).start)}, target ${plus(wb(3).target)}. Which button do you press?`, `अब आप करके देखिए। प्रारंभिक तल ${plus(wb(3).start)}, लक्षित तल ${plus(wb(3).target)}। कौन-सा बटन दबाएँगे?`),
      d => liftScene(d, { min: -2, max: 5, start: wb(3).start, moves: [wb(3).target - wb(3).start], eq: subEq(wb(3).target, wb(3).start, true), hideLast: true }),
      ['subtract', 'floor', 'button'],
      mc(
        cap(subEq(wb(3).target, wb(3).start, true), `${subEq(wb(3).target, wb(3).start, true)} (उत्तर चुनिए)`),
        plus(wb(3).target - wb(3).start),
        [plus(wb(3).target + wb(3).start), plus(wb(3).start - wb(3).target)],
        0,
        cap(`From ${plus(wb(3).start)} up to ${plus(wb(3).target)} is ${wb(3).target - wb(3).start} floors up.`, `${plus(wb(3).start)} से ${plus(wb(3).target)} तक ${wb(3).target - wb(3).start} तल ऊपर जाना है।`),
      ),
    ),
  ],
};

/** The mine: a scale on the left, the ground, the shaft with its lift, and room on the right for arrows. */
function mineScene(d: Draw): (v: number) => number {
  const s = vScale(d, { x: 58, top: 24, bottom: 196, min: -200, max: 200, step: 50, at: 0 });
  const g = s.y(0);
  d.rect([62, g], [304, s.y(MINE.bottom) + 6], { role: 'tint', fill: 'tint', fillOpacity: 0.8, noStroke: true, at: 0, dur: 0.4 });
  // A hill the shaft runs up through.
  d.poly([[70, g], [100, s.y(120)], [118, s.y(MINE.top)], [146, s.y(MINE.top)], [170, s.y(110)], [196, g]], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 0.3, dur: 0.6 });
  d.line([62, g], [304, g], { role: 'ink', stroke: 3, at: 0, dur: 0.5 });
  d.rect([124, s.y(MINE.top)], [140, s.y(MINE.bottom)], { role: 'ink', stroke: 1.5, dash: true, at: 0.6, dur: 0.5 });
  return s.y;
}

/** One move in the mine: a start dot, an arrow to the target, and both levels written beside it. */
function mineMove(d: Draw, y: (v: number) => number, x: number, start: number, target: number, t: number, hideTarget = false): void {
  d.circle([x, y(start)], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
  d.text([x - 8, y(start) + 5], plus(start), { size: 14, anchor: 'end', at: t });
  vArrow(d, x, y(start), y(target), { at: t + 0.4, dur: 0.9, label: plus(target - start), role: target > start ? 'primary' : 'accent' });
  d.text([x - 8, y(target) + 5], hideTarget ? '?' : plus(target), { size: 14, anchor: 'end', at: t + 1.4, role: target > start ? 'primary' : 'accent' });
}

const madd = (i: number) => at(MINE.adds, i, MINE.adds[0]);
const msub = (i: number) => at(MINE.subs, i, MINE.subs[0]);
const missingMove = MINE.missing.target - MINE.missing.start;

const mine: Lesson = {
  id: 'ch10-mine',
  section: 'building',
  title: cap('Bigger numbers: the mine', 'बड़ी संख्याएँ: खदान'),
  steps: [
    step(
      'levels',
      cap(
        `A mine has a fast lift in a shaft. Levels are metres above the ground (+) or below it (−). This one goes from ${plus(MINE.top)} to ${plus(MINE.bottom)}.`,
        `खदान में एक कूपक (shaft) में तेज लिफ्ट चलती है। स्तर भूतल से ऊपर (+) या नीचे (−) मीटर में हैं। यह खदान ${plus(MINE.top)} से ${plus(MINE.bottom)} तक है।`,
      ),
      d => {
        const y = mineScene(d);
        d.text([206, y(0) - 8], cap('ground 0', 'भूतल 0'), { size: 14, anchor: 'start', at: 1.4 });
        d.dot([[132, y(MINE.top) + 6], [132, y(MINE.bottom) - 6]], { role: 'accent', at: 1.6, dur: 3, r: 5 });
      },
      ['shaft', 'level', 'below', 'above'],
    ),
    step(
      'add-up',
      cap(
        `Start + movement = target works for big numbers too. From ${plus(madd(0).start)}, go up ${madd(0).move} m: ${sumEq(madd(0).start, madd(0).move)}.`,
        `बड़ी संख्याओं के लिए भी प्रारंभिक स्तर + गति = लक्षित स्तर। ${plus(madd(0).start)} से ${madd(0).move} मी. ऊपर: ${sumEq(madd(0).start, madd(0).move)}।`,
      ),
      d => {
        const y = mineScene(d);
        mineMove(d, y, 240, madd(0).start, madd(0).start + madd(0).move, 1.4);
        equation(d, sumEq(madd(0).start, madd(0).move), 3);
      },
      ['level', 'add', 'above'],
    ),
    step(
      'add-down',
      cap(
        `From ${plus(madd(1).start)}, go down ${-madd(1).move} m more: ${sumEq(madd(1).start, madd(1).move)}.`,
        `${plus(madd(1).start)} से ${-madd(1).move} मी. और नीचे: ${sumEq(madd(1).start, madd(1).move)}।`,
      ),
      d => {
        const y = mineScene(d);
        mineMove(d, y, 240, madd(1).start, madd(1).start + madd(1).move, 1.4);
        equation(d, sumEq(madd(1).start, madd(1).move), 3);
      },
      ['level', 'add', 'below'],
    ),
    step(
      'sub-up',
      cap(
        `Target − start = movement. From ${plus(msub(0).start)} up to ${plus(msub(0).target)} is ${msub(0).target - msub(0).start} m up: ${subEq(msub(0).target, msub(0).start)}.`,
        `लक्षित स्तर − प्रारंभिक स्तर = आवश्यक गति। ${plus(msub(0).start)} से ${plus(msub(0).target)} तक ${msub(0).target - msub(0).start} मी. ऊपर: ${subEq(msub(0).target, msub(0).start)}।`,
      ),
      d => {
        const y = mineScene(d);
        mineMove(d, y, 240, msub(0).start, msub(0).target, 1.4);
        equation(d, subEq(msub(0).target, msub(0).start), 3);
      },
      ['level', 'subtract', 'move'],
    ),
    step(
      'sub-down',
      cap(
        `From ${plus(msub(1).start)} down to ${plus(msub(1).target)} is ${msub(1).start - msub(1).target} m down: ${subEq(msub(1).target, msub(1).start)}.`,
        `${plus(msub(1).start)} से ${plus(msub(1).target)} तक ${msub(1).start - msub(1).target} मी. नीचे: ${subEq(msub(1).target, msub(1).start)}।`,
      ),
      d => {
        const y = mineScene(d);
        mineMove(d, y, 240, msub(1).start, msub(1).target, 1.4);
        equation(d, subEq(msub(1).target, msub(1).start), 3);
      },
      ['level', 'subtract', 'move'],
    ),
    step(
      'try',
      cap(
        `Now you try: ${par(MINE.missing.start)} + ? = ${plus(MINE.missing.target)}. Which movement takes the lift from ${plus(MINE.missing.start)} to ${plus(MINE.missing.target)}?`,
        `अब आप करके देखिए: ${par(MINE.missing.start)} + ? = ${plus(MINE.missing.target)}। कौन-सी गति लिफ्ट को ${plus(MINE.missing.start)} से ${plus(MINE.missing.target)} तक ले जाएगी?`,
      ),
      d => {
        const y = mineScene(d);
        const x = 240;
        d.circle([x, y(MINE.missing.start)], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 1.4, dur: 0.2 });
        d.text([x - 8, y(MINE.missing.start) + 5], plus(MINE.missing.start), { size: 14, anchor: 'end', at: 1.4 });
        vArrow(d, x, y(MINE.missing.start), y(MINE.missing.target), { at: 1.8, dur: 0.9, label: '?', role: 'accent' });
        d.text([x - 8, y(MINE.missing.target) + 5], plus(MINE.missing.target), { size: 14, anchor: 'end', at: 2.8, role: 'accent' });
        equation(d, `${par(MINE.missing.start)} + ? = ${plus(MINE.missing.target)}`, 3);
      },
      ['level', 'move', 'below'],
      mc(
        cap(`${par(MINE.missing.start)} + ? = ${plus(MINE.missing.target)}`, `${par(MINE.missing.start)} + ? = ${plus(MINE.missing.target)} (उत्तर चुनिए)`),
        plus(missingMove),
        [plus(MINE.missing.target + MINE.missing.start), plus(-missingMove)],
        2,
        cap(`${MINE.missing.start} m down to 0, then ${-MINE.missing.target} m more: ${-missingMove} m down.`, `0 तक ${MINE.missing.start} मी. नीचे, फिर ${-MINE.missing.target} मी. और: कुल ${-missingMove} मी. नीचे।`),
      ),
    ),
  ],
};

const bigMove = BIG.target - BIG.start;
const tryBig = { a: 105, b: -55 } as const;

const infiniteLift: Lesson = {
  id: 'ch10-integers',
  section: 'building',
  title: cap('The endless lift: integers', 'अनंत लिफ्ट: पूर्णांक'),
  steps: [
    step(
      'endless',
      cap(
        'Imagine a lift that goes up and down forever. +1, +2, +3 ... go up without end. −1, −2, −3 ... go down without end.',
        'एक ऐसी ‘अनंत लिफ्ट’ की कल्पना कीजिए जो ऊपर-नीचे हमेशा चलती रहे। +1, +2, +3 ... बिना अंत के ऊपर और −1, −2, −3 ... बिना अंत के नीचे बढ़ती हैं।',
      ),
      d => {
        const s = vScale(d, { x: 140, top: 34, bottom: 186, min: -4, max: 4, step: 1, arrows: true, at: 0 });
        vArrow(d, 190, s.y(0.4), s.y(4), { at: 1.2, dur: 1, label: cap('+ up, no end', '+ ऊपर, अंतहीन') });
        vArrow(d, 190, s.y(-0.4), s.y(-4), { at: 2.4, dur: 1, label: cap('− down, no end', '− नीचे, अंतहीन'), role: 'accent' });
      },
      ['positive', 'negative', 'lift'],
    ),
    step(
      'integers',
      cap(
        'The positive numbers, the negative numbers and zero together are called integers: ... −3, −2, −1, 0, +1, +2, +3 ...',
        'धनात्मक संख्याएँ, ऋणात्मक संख्याएँ और शून्य मिलकर पूर्णांक कहलाते हैं: ... −3, −2, −1, 0, +1, +2, +3 ...',
      ),
      d => {
        const vals = [-3, -2, -1, 0, 1, 2, 3];
        const x = (i: number) => 70 + i * 30;
        d.text([40, 106], '...', { size: 18, at: 0 });
        d.text([280, 106], '...', { size: 18, at: 0 });
        vals.forEach((v, i) => {
          d.rect([x(i) - 13, 84], [x(i) + 13, 114], { role: v > 0 ? 'primary' : v < 0 ? 'accent' : 'ink', stroke: 2, at: 0.2 + i * 0.1, dur: 0.3 });
          d.text([x(i), 105], plus(v), { size: 15, at: 0.4 + i * 0.1 });
        });
        const brace = (i0: number, i1: number, y: number, word: Bi, role: 'primary' | 'accent' | 'ink', t: number) => {
          d.path([[x(i0) - 13, y - 6], [x(i0) - 13, y], [x(i1) + 13, y], [x(i1) + 13, y - 6]], { role, stroke: 2.5, at: t, dur: 0.4 });
          d.text([(x(i0) + x(i1)) / 2, y + 20], word, { size: 15, role, at: t + 0.3 });
        };
        brace(0, 2, 126, cap('negative', 'ऋणात्मक'), 'accent', 1.2);
        brace(4, 6, 126, cap('positive', 'धनात्मक'), 'primary', 1.8);
        d.text([x(3), 172], cap('zero', 'शून्य'), { size: 15, at: 2.4 });
        d.line([x(3), 120], [x(3), 156], { role: 'ink', stroke: 2, at: 2.3, dur: 0.2 });
        d.path([[x(0) - 13, 74], [x(0) - 13, 66], [x(6) + 13, 66], [x(6) + 13, 74]], { role: 'ink', stroke: 2.5, at: 3, dur: 0.5 });
        d.text([160, 56], cap('integers', 'पूर्णांक'), { size: 18, at: 3.4 });
      },
      ['integer', 'positive integer', 'negative integer', 'zero'],
    ),
    step(
      'big-trip',
      cap(
        `From ${plus(BIG.start)} to ${plus(BIG.target)}: press ${plus(-BIG.start)} to reach 0, then ${plus(BIG.target)} more. So ${subEq(BIG.target, BIG.start)}.`,
        `${plus(BIG.start)} से ${plus(BIG.target)} तक: 0 तक पहुँचने के लिए ${plus(-BIG.start)}, फिर ${plus(BIG.target)} और दबाइए। अतः ${subEq(BIG.target, BIG.start)}।`,
      ),
      d => {
        const s = vScale(d, { x: 92, top: 30, bottom: 190, min: -400, max: 2400, step: 400, label: v => (v === 0 ? '0' : plus(v)), at: 0 });
        d.circle([140, s.y(BIG.start)], 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.8, dur: 0.2 });
        d.text([132, s.y(BIG.start) + 5], plus(BIG.start), { size: 14, anchor: 'end', role: 'accent', at: 0.8 });
        vArrow(d, 140, s.y(BIG.start), s.y(0), { at: 1.2, dur: 0.6, label: plus(-BIG.start), size: 14 });
        d.line([140, s.y(0)], [190, s.y(0)], { role: 'grid', dash: true, at: 1.9, dur: 0.3 });
        vArrow(d, 190, s.y(0), s.y(BIG.target), { at: 2.2, dur: 1.2, label: plus(BIG.target) });
        d.line([190, s.y(BIG.target)], [250, s.y(BIG.target)], { role: 'grid', dash: true, at: 3.4, dur: 0.3 });
        d.line([140, s.y(BIG.start)], [250, s.y(BIG.start)], { role: 'grid', dash: true, at: 3.6, dur: 0.3 });
        vArrow(d, 250, s.y(BIG.start), s.y(BIG.target), { at: 3.8, dur: 1.2, label: plus(bigMove), role: 'accent' });
        equation(d, subEq(BIG.target, BIG.start), 5);
      },
      ['integer', 'subtract', 'lift'],
    ),
    step(
      'same-as-add',
      cap(
        `${par(BIG.target)} + ${par(-BIG.start)} is also ${plus(bigMove)}. Subtracting a negative number is the same as adding the matching positive number.`,
        `${par(BIG.target)} + ${par(-BIG.start)} भी ${plus(bigMove)} है। एक ऋणात्मक संख्या को घटाना, संगत धनात्मक संख्या को जोड़ने के समान है।`,
      ),
      d => {
        d.text([160, 70], `${par(BIG.target)} − ${par(BIG.start)}`, { size: 20, at: 0 });
        d.text([160, 112], '=', { size: 22, at: 0.8 });
        d.text([160, 154], `${par(BIG.target)} + ${par(-BIG.start)}`, { size: 20, role: 'primary', at: 1.2 });
        equation(d, `= ${plus(bigMove)}`, 2.6);
      },
      ['subtract', 'add', 'negative number'],
      mc(
        cap(`${plus(tryBig.a)} − ${par(tryBig.b)} = ?`, `${plus(tryBig.a)} − ${par(tryBig.b)} = ? (उत्तर चुनिए)`),
        plus(tryBig.a - tryBig.b),
        [plus(tryBig.a + tryBig.b), plus(-(tryBig.a - tryBig.b))],
        0,
        cap(`Subtracting ${signed(tryBig.b)} is adding ${-tryBig.b}: ${tryBig.a} + ${-tryBig.b} = ${tryBig.a - tryBig.b}.`, `${signed(tryBig.b)} घटाना, ${-tryBig.b} जोड़ने के समान है: ${tryBig.a} + ${-tryBig.b} = ${tryBig.a - tryBig.b}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.1 Back to the number line
// ---------------------------------------------------------------------------------------------------

const liftToLine: Lesson = {
  id: 'ch10-lift-to-line',
  section: 'number-line',
  title: cap('The lift becomes a number line', 'लिफ्ट बनी संख्या रेखा'),
  steps: [
    step(
      'turn',
      cap(
        'The endless lift looks like a number line. Turn it a quarter turn (90°) and it is one: up becomes right, down becomes left.',
        'अनंत लिफ्ट एक संख्या रेखा जैसी दिखती है। इसे 90° घुमाइए तो यह संख्या रेखा बन जाती है: ऊपर दाईं ओर और नीचे बाईं ओर हो जाता है।',
      ),
      d => {
        const c: Pt = [160, 110];
        const gap = 24;
        const turn = { at: 2, dur: 1.6, rotate: { c, deg: 90 } };
        d.line([160, 110 + 3 * gap + 8], [160, 110 - 3 * gap - 8], { stroke: 2.5, at: 0, dur: 0.5, move: turn });
        for (let v = -3; v <= 3; v++) {
          const y = 110 - v * gap;
          d.line([155, y], [165, y], { stroke: 2, at: 0.3, dur: 0.1, move: turn });
          d.text([148, y + 5], plus(v), { size: 14, anchor: 'end', role: v > 0 ? 'primary' : v < 0 ? 'accent' : 'ink', at: 0.5, hideAt: 1.9 });
          d.text([160 + v * gap, 132], plus(v), { size: 14, role: v > 0 ? 'primary' : v < 0 ? 'accent' : 'ink', at: 3.8 });
        }
        d.path([[155, 110 - 3 * gap - 2], [160, 110 - 3 * gap - 10], [165, 110 - 3 * gap - 2]], { role: 'primary', stroke: 2.5, at: 0.4, dur: 0.2, move: turn });
        d.text([200, 40], cap('up', 'ऊपर'), { size: 15, role: 'primary', at: 0.6, hideAt: 1.9 });
        d.text([250, 90], cap('right', 'दाईं ओर'), { size: 15, role: 'primary', at: 3.9 });
        d.text([70, 90], cap('left', 'बाईं ओर'), { size: 15, role: 'accent', at: 4.1 });
      },
      ['number line', 'right', 'left'],
    ),
    step(
      'line',
      cap(
        'Negative numbers −1, −2, −3 ... are to the left of 0. We usually drop the + sign of positive numbers: +3 is written 3.',
        'ऋणात्मक संख्याएँ −1, −2, −3 ... 0 के बाईं ओर हैं। धनात्मक संख्याओं पर लगा + चिह्न प्रायः हटा देते हैं: +3 को 3 लिखते हैं।',
      ),
      d => {
        const nl = numberLine(d, { min: -6, max: 6, x0: 34, x1: 286, y: 120, arrows: true, at: 0 });
        d.line([nl.at(-6)[0], 100], [nl.at(-0.3)[0], 100], { role: 'accent', stroke: 4, at: 1.4, dur: 0.6 });
        d.text([nl.at(-3)[0], 90], cap('negative', 'ऋणात्मक'), { size: 15, role: 'accent', at: 1.9 });
        d.line([nl.at(0.3)[0], 100], [nl.at(6)[0], 100], { role: 'primary', stroke: 4, at: 2.2, dur: 0.6 });
        d.text([nl.at(3)[0], 90], cap('positive', 'धनात्मक'), { size: 15, role: 'primary', at: 2.7 });
        equation(d, '+3 = 3', 3.2);
      },
      ['negative number', 'number line', 'left', 'right'],
    ),
    step(
      'order',
      cap(
        `Smaller numbers are to the left of bigger ones. So 2 ${lt(2, 5)} 5, −3 ${lt(-3, -2)} −2 and −5 ${lt(-5, -3)} −3.`,
        `छोटी संख्याएँ बड़ी संख्याओं के बाईं ओर होती हैं। इसलिए 2 ${lt(2, 5)} 5, −3 ${lt(-3, -2)} −2 और −5 ${lt(-5, -3)} −3।`,
      ),
      d => {
        const nl = numberLine(d, { min: -6, max: 6, x0: 34, x1: 286, y: 130, arrows: true, at: 0 });
        markValue(d, nl, -5, { at: 1, role: 'accent' });
        markValue(d, nl, -3, { at: 1.2, role: 'accent' });
        hop(d, nl, -5, -3, { at: 1.4, label: '<', role: 'accent' });
        markValue(d, nl, 2, { at: 2.4, role: 'primary' });
        markValue(d, nl, 5, { at: 2.6, role: 'primary' });
        hop(d, nl, 2, 5, { at: 2.8, label: '<' });
        d.line([60, 64], [260, 64], { stroke: 2.5, at: 3.8, dur: 0.6 });
        d.path([[252, 59], [260, 64], [252, 69]], { stroke: 2.5, at: 4.3, dur: 0.2 });
        d.text([160, 52], cap('bigger to the right', 'दाईं ओर बड़ी'), { size: 15, at: 4.4 });
        equation(d, `−5 ${lt(-5, -3)} −3 ${lt(-3, 2)} 2 ${lt(2, 5)} 5`, 4.8);
      },
      ['compare', 'less than', 'number line'],
      mc(cap('Which is smaller, −5 or −3?', '−5 और −3 में कौन-सी छोटी है?'), signed(Math.min(-5, -3)), [signed(Math.max(-5, -3))], 0, cap('−5 is to the left of −3.', '−5, −3 के बाईं ओर है।')),
    ),
  ],
};

const wk = (i: number) => at(WALKS, i, WALKS[0]);

const walkLine: Lesson = {
  id: 'ch10-walk-line',
  section: 'number-line',
  title: cap('Walking on the number line', 'संख्या रेखा पर चलना'),
  steps: [
    step(
      'five-to-nine',
      cap(
        `Stand on ${wk(0).start} and walk to ${wk(0).target}: ${wk(0).target - wk(0).start} steps forward. So ${wk(0).start} + ${wk(0).target - wk(0).start} = ${wk(0).target}, and ${wk(0).target} − ${wk(0).start} = ${wk(0).target - wk(0).start} (target − start = movement).`,
        `${wk(0).start} पर खड़े होकर ${wk(0).target} तक चलिए: ${wk(0).target - wk(0).start} कदम आगे। अतः ${wk(0).start} + ${wk(0).target - wk(0).start} = ${wk(0).target} और ${wk(0).target} − ${wk(0).start} = ${wk(0).target - wk(0).start} (लक्षित संख्या − प्रारंभिक संख्या = गति)।`,
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 10, x0: 40, x1: 280, y: 130, at: 0 });
        markValue(d, nl, wk(0).start, { at: 0.8, label: cap('start', 'आरंभ'), above: 44 });
        hop(d, nl, wk(0).start, wk(0).target, { at: 1.2, dur: 1.2, label: plus(wk(0).target - wk(0).start) });
        markValue(d, nl, wk(0).target, { at: 2.4, role: 'primary' });
        equation(d, andEq(`${wk(0).start} + ${wk(0).target - wk(0).start} = ${wk(0).target}`, `${wk(0).target} − ${wk(0).start} = ${wk(0).target - wk(0).start}`), 2.8, { size: 16 });
      },
      ['number line', 'step', 'add'],
    ),
    step(
      'nine-to-three',
      cap(
        `From ${wk(1).start} to ${wk(1).target} you walk ${wk(1).start - wk(1).target} steps back, a movement of ${signed(wk(1).target - wk(1).start)}. So ${wk(1).start} + (${signed(wk(1).target - wk(1).start)}) = ${wk(1).target}, and ${wk(1).target} − ${wk(1).start} = ${signed(wk(1).target - wk(1).start)}.`,
        `${wk(1).start} से ${wk(1).target} तक ${wk(1).start - wk(1).target} कदम पीछे चलना है, अर्थात् ${signed(wk(1).target - wk(1).start)} गति। अतः ${wk(1).start} + (${signed(wk(1).target - wk(1).start)}) = ${wk(1).target} और ${wk(1).target} − ${wk(1).start} = ${signed(wk(1).target - wk(1).start)}।`,
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 10, x0: 40, x1: 280, y: 130, at: 0 });
        markValue(d, nl, wk(1).start, { at: 0.8 });
        hop(d, nl, wk(1).start, wk(1).target, { at: 1.2, dur: 1.4, label: signed(wk(1).target - wk(1).start), role: 'accent' });
        markValue(d, nl, wk(1).target, { at: 2.6, role: 'primary' });
        equation(d, andEq(`${wk(1).start} + (${signed(wk(1).target - wk(1).start)}) = ${wk(1).target}`, `${wk(1).target} − ${wk(1).start} = ${signed(wk(1).target - wk(1).start)}`), 3, { size: 16 });
      },
      ['number line', 'step', 'back'],
    ),
    step(
      'three-to-minus-two',
      cap(
        `From ${wk(2).start} to ${signed(wk(2).target)} is ${wk(2).start - wk(2).target} steps back: ${wk(2).start} + (${signed(wk(2).target - wk(2).start)}) = ${signed(wk(2).target)}. The matching subtraction is ${signed(wk(2).target)} − ${wk(2).start} = ${signed(wk(2).target - wk(2).start)}.`,
        `${wk(2).start} से ${signed(wk(2).target)} तक ${wk(2).start - wk(2).target} कदम पीछे: ${wk(2).start} + (${signed(wk(2).target - wk(2).start)}) = ${signed(wk(2).target)}। इसका संगत घटाने का कथन है ${signed(wk(2).target)} − ${wk(2).start} = ${signed(wk(2).target - wk(2).start)}।`,
      ),
      d => {
        const nl = numberLine(d, { min: -5, max: 5, x0: 40, x1: 280, y: 130, arrows: true, at: 0 });
        markValue(d, nl, wk(2).start, { at: 0.8 });
        hop(d, nl, wk(2).start, wk(2).target, { at: 1.2, dur: 1.4, label: signed(wk(2).target - wk(2).start), role: 'accent' });
        markValue(d, nl, wk(2).target, { at: 2.6, role: 'primary' });
        equation(d, andEq(`${wk(2).start} + (${signed(wk(2).target - wk(2).start)}) = ${signed(wk(2).target)}`, `${signed(wk(2).target)} − ${wk(2).start} = ${signed(wk(2).target - wk(2).start)}`), 3, { size: 16 });
      },
      ['number line', 'step', 'back'],
    ),
    step(
      'try',
      cap(
        `Now you try: ${par(wk(3).target)} − ${par(wk(3).start)}. Start at ${signed(wk(3).start)} and walk to ${signed(wk(3).target)}. How many steps, and which way?`,
        `अब आप करके देखिए: ${par(wk(3).target)} − ${par(wk(3).start)}। ${signed(wk(3).start)} से ${signed(wk(3).target)} तक चलिए। कितने कदम, और किस ओर?`,
      ),
      d => {
        const nl = numberLine(d, { min: -10, max: 0, x0: 40, x1: 280, y: 130, arrows: true, at: 0 });
        markValue(d, nl, wk(3).start, { at: 0.8, label: cap('start', 'आरंभ'), above: 44 });
        hop(d, nl, wk(3).start, wk(3).target, { at: 1.2, dur: 1, label: '?' });
        markValue(d, nl, wk(3).target, { at: 2.2, role: 'primary' });
        equation(d, `${par(wk(3).target)} − ${par(wk(3).start)} = ?`, 2.6);
      },
      ['number line', 'subtract', 'step'],
      mc(
        cap(`${par(wk(3).target)} − ${par(wk(3).start)} = ?`, `${par(wk(3).target)} − ${par(wk(3).start)} = ? (उत्तर चुनिए)`),
        signed(wk(3).target - wk(3).start),
        [signed(wk(3).start - wk(3).target), signed(wk(3).target + wk(3).start)],
        0,
        cap(`From ${signed(wk(3).start)} to ${signed(wk(3).target)} is ${wk(3).target - wk(3).start} steps forward.`, `${signed(wk(3).start)} से ${signed(wk(3).target)} तक ${wk(3).target - wk(3).start} कदम आगे है।`),
      ),
    ),
  ],
};

const um = UNMARKED;
const umAdd = um.add.start + um.add.move;
const umSub = um.sub.target - um.sub.start;
const umTry = um.tryIt.start + um.tryIt.move;

const unmarked: Lesson = {
  id: 'ch10-unmarked-line',
  section: 'number-line',
  title: cap('The unmarked number line', 'अचिह्नित संख्या रेखा'),
  steps: [
    step(
      'add',
      cap(
        `An unmarked number line shows only 0; place the other numbers roughly. From ${plus(um.add.start)}, a jump of ${plus(um.add.move)} lands on ${plus(umAdd)}.`,
        `अचिह्नित संख्या रेखा पर केवल 0 अंकित होता है; बाकी संख्याएँ अंदाज़ से रखिए। ${plus(um.add.start)} से ${plus(um.add.move)} की छलांग ${plus(umAdd)} पर पहुँचती है।`,
      ),
      d => {
        const nl = unmarkedLine(d, { x0: 60, x1: 270, y: 140, min: 0, max: um.add.start, at: 0 });
        tickAt(d, nl, 0, '0', { at: 0.6 });
        tickAt(d, nl, um.add.start, plus(um.add.start), { at: 1 });
        hop(d, nl, um.add.start, umAdd, { at: 1.6, dur: 1.4, label: plus(um.add.move), role: 'accent', height: 40 });
        tickAt(d, nl, umAdd, plus(umAdd), { at: 3, role: 'primary' });
        equation(d, sumEq(um.add.start, um.add.move), 3.4);
      },
      ['number line', 'zero', 'jump'],
    ),
    step(
      'subtract',
      cap(
        `${subEq(um.sub.target, um.sub.start, true)} asks: ${um.sub.start} + ? = ${signed(um.sub.target)}. The jump from ${plus(um.sub.start)} back to ${signed(um.sub.target)} is ${-umSub} to the left: ? = ${signed(umSub)}.`,
        `${subEq(um.sub.target, um.sub.start, true)} का अर्थ है: ${um.sub.start} + ? = ${signed(um.sub.target)}। ${plus(um.sub.start)} से ${signed(um.sub.target)} तक छलांग ${-umSub} बाईं ओर है: ? = ${signed(umSub)}।`,
      ),
      d => {
        const nl = unmarkedLine(d, { x0: 46, x1: 274, y: 140, min: um.sub.target, max: um.sub.start, at: 0 });
        tickAt(d, nl, 0, '0', { at: 0.6 });
        tickAt(d, nl, um.sub.start, plus(um.sub.start), { at: 0.9 });
        tickAt(d, nl, um.sub.target, signed(um.sub.target), { at: 1.2 });
        hop(d, nl, um.sub.start, um.sub.target, { at: 1.8, dur: 1.6, label: cap(`? = ${signed(umSub)}`, `? = ${signed(umSub)}`), role: 'accent', height: 44 });
        equation(d, subEq(um.sub.target, um.sub.start), 3.8);
      },
      ['number line', 'subtract', 'jump'],
    ),
    step(
      'try',
      cap(
        `Now you try: ${signed(um.tryIt.start)} + ${par(um.tryIt.move)}. Start at ${signed(um.tryIt.start)} and jump ${-um.tryIt.move} more to the left.`,
        `अब आप करके देखिए: ${signed(um.tryIt.start)} + ${par(um.tryIt.move)}। ${signed(um.tryIt.start)} से आरंभ करके ${-um.tryIt.move} और बाईं ओर छलांग लगाइए।`,
      ),
      d => {
        const nl = unmarkedLine(d, { x0: 46, x1: 274, y: 140, min: umTry - 10, max: 0, at: 0 });
        tickAt(d, nl, 0, '0', { at: 0.6 });
        tickAt(d, nl, um.tryIt.start, signed(um.tryIt.start), { at: 0.9 });
        hop(d, nl, um.tryIt.start, umTry, { at: 1.6, dur: 1, label: signed(um.tryIt.move), role: 'accent', height: 30 });
        tickAt(d, nl, umTry, '?', { at: 2.6, role: 'accent' });
        equation(d, `${signed(um.tryIt.start)} + ${par(um.tryIt.move)} = ?`, 3);
      },
      ['number line', 'add', 'negative number'],
      mc(
        cap(`${signed(um.tryIt.start)} + ${par(um.tryIt.move)} = ?`, `${signed(um.tryIt.start)} + ${par(um.tryIt.move)} = ? (उत्तर चुनिए)`),
        signed(umTry),
        [signed(um.tryIt.start - um.tryIt.move), signed(-umTry)],
        0,
        cap(`Start at ${signed(um.tryIt.start)} and go ${-um.tryIt.move} more to the left: ${signed(umTry)}.`, `${signed(um.tryIt.start)} से ${-um.tryIt.move} और बाईं ओर: ${signed(umTry)}।`),
      ),
    ),
  ],
};

const subToAdd: Lesson = {
  id: 'ch10-subtract-as-add',
  section: 'number-line',
  title: cap('Subtraction as addition', 'घटा को जोड़ में बदलना'),
  steps: [
    step(
      'one-move',
      cap(
        `Start at 2, target −3. The number line shows a movement of ${signed(-3 - 2)}, which is 5 steps back. So −3 − 2 = ${signed(-3 - 2)}.`,
        `2 से प्रारंभ, लक्ष्य −3। संख्या रेखा पर गति ${signed(-3 - 2)} है, अर्थात् पीछे की दिशा में 5। अतः −3 − 2 = ${signed(-3 - 2)}।`,
      ),
      d => {
        const nl = numberLine(d, { min: -5, max: 5, x0: 40, x1: 280, y: 140, arrows: true, at: 0 });
        markValue(d, nl, 2, { at: 0.8 });
        hop(d, nl, 2, -3, { at: 1.2, dur: 1.4, label: signed(-3 - 2), role: 'accent', height: 40 });
        markValue(d, nl, -3, { at: 2.6, role: 'primary' });
        equation(d, `−3 − 2 = ${signed(-3 - 2)}`, 3);
      },
      ['subtract', 'number line', 'move'],
    ),
    step(
      'two-moves',
      cap(
        `Or split the trip. 2 to 0 is −2, and 0 to −3 is −3. Together (−3) + (−2) = ${signed(-3 + -2)}. There is no subtraction now!`,
        `या यात्रा को दो भागों में बाँटिए। 2 से 0 तक −2, और 0 से −3 तक −3। कुल (−3) + (−2) = ${signed(-3 + -2)}। अब कोई घटा नहीं है!`,
      ),
      d => {
        const nl = numberLine(d, { min: -5, max: 5, x0: 40, x1: 280, y: 140, arrows: true, at: 0 });
        markValue(d, nl, 2, { at: 0.8 });
        hop(d, nl, 2, 0, { at: 1.2, dur: 0.9, label: '−2', role: 'accent' });
        hop(d, nl, 0, -3, { at: 2.3, dur: 1, label: '−3', role: 'accent' });
        markValue(d, nl, -3, { at: 3.3, role: 'primary' });
        equation(d, `(−3) + (−2) = ${signed(-3 + -2)}`, 3.6);
      },
      ['add', 'number line', 'move'],
    ),
    step(
      'rule',
      cap(
        'To subtract a number, add its additive inverse instead. Look at the sign that changes in each line.',
        'किसी संख्या को घटाने के बजाय उसका योज्य प्रतिलोम जोड़ सकते हैं। हर पंक्ति में बदलने वाले चिह्न को देखिए।',
      ),
      d => {
        SUB_AS_ADD.forEach(([a, b], i) => {
          const y = 52 + i * 40;
          d.text([92, y], `${par(a)} − ${par(b)}`, { size: 18, at: 0.3 + i * 0.9 });
          d.text([160, y], '=', { size: 18, at: 0.6 + i * 0.9 });
          d.text([228, y], `${par(a)} + ${par(-b)}`, { size: 18, role: 'primary', at: 0.8 + i * 0.9 });
        });
      },
      ['subtract', 'additive inverse', 'add'],
      mc(
        cap('(−3) − (+8) is the same as:', '(−3) − (+8) किसके समान है?'),
        `${par(-3)} + ${par(-8)}`,
        [`${par(-3)} + ${par(8)}`, `${par(3)} + ${par(-8)}`],
        0,
        cap(`Subtracting +8 is adding −8: ${par(-3)} + ${par(-8)} = ${signed(-3 - 8)}.`, `+8 घटाना, −8 जोड़ने के समान है: ${par(-3)} + ${par(-8)} = ${signed(-3 - 8)}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.2 The token model
// ---------------------------------------------------------------------------------------------------

const ROW_POS = 86;
const ROW_NEG = 136;
/** Token spacing for `n` tokens in a row (wide enough for the pair loops). */
const gapFor = (n: number): number => Math.min(30, 240 / Math.max(n, 1));
/** x of the first token so that `n` tokens are centred. */
const rowStart = (n: number): number => 160 - ((n - 1) * gapFor(n)) / 2;

/** Tokens of a sum a + b, positives above negatives; zero pairs looped and struck from `cancelAt`. */
function addScene(d: Draw, a: number, b: number, cancelAt: number | null, eq: string): void {
  const r = tokenAdd(a, b);
  const n = Math.max(r.positives, r.negatives);
  const x0 = rowStart(n);
  const gap = gapFor(n);
  const pos = tokenRow(d, x0, ROW_POS, r.positives, 1, { at: 0.2, gap });
  const neg = tokenRow(d, x0, ROW_NEG, r.negatives, -1, { at: 0.2 + r.positives * 0.12, gap });
  d.text([x0 - 22, ROW_POS + 5], `${r.positives}`, { size: 15, anchor: 'end', role: 'primary', at: 1 });
  d.text([x0 - 22, ROW_NEG + 5], `${r.negatives}`, { size: 15, anchor: 'end', role: 'accent', at: 1.2 });
  if (cancelAt !== null) {
    for (let i = 0; i < r.zeroPairs; i++) {
      const t = cancelAt + i * 0.5;
      pairLoop(d, at(pos, i, [0, 0]), at(neg, i, [0, 0]), t);
      strike(d, at(pos, i, [0, 0]), t + 0.3);
      strike(d, at(neg, i, [0, 0]), t + 0.3);
    }
  }
  equation(d, eq, cancelAt === null ? 2 : cancelAt + r.zeroPairs * 0.5 + 0.3);
}

const tokensAdd: Lesson = {
  id: 'ch10-tokens-add',
  section: 'tokens',
  title: cap('Adding with tokens', 'टोकन से जोड़ना'),
  steps: [
    step(
      'pocket',
      cap(
        'Each time the lift operator presses +, he puts a + token in his pocket; each time he presses −, a − token. Now he has 5 + tokens and 3 − tokens.',
        'हर बार + दबाने पर लिफ्ट चालक जेब में एक धनात्मक (+) टोकन रखता है, और − दबाने पर एक ऋणात्मक (−) टोकन। अब उसके पास 5 धनात्मक और 3 ऋणात्मक टोकन हैं।',
      ),
      d => {
        d.poly([[60, 60], [260, 60], [250, 168], [70, 168]], { role: 'grid', stroke: 2, at: 0, dur: 0.5 });
        d.text([160, 50], cap('pocket', 'जेब'), { size: 15, at: 0.2 });
        addScene(d, 5, -3, null, `${par(5)} + ${par(-3)}`);
      },
      ['positive', 'negative', 'counter'],
    ),
    step(
      'zero-pairs',
      cap(
        `A + token and a − token cancel: together they are a zero pair. Remove ${tokenAdd(5, -3).zeroPairs} zero pairs and ${tokenAdd(5, -3).result} + tokens are left. He is on floor ${plus(tokenAdd(5, -3).result)}.`,
        `एक धनात्मक और एक ऋणात्मक टोकन एक-दूसरे को रद्द करते हैं: यह शून्य जोड़ा है। ${tokenAdd(5, -3).zeroPairs} शून्य जोड़े हटाने पर ${tokenAdd(5, -3).result} धनात्मक बचते हैं। वह तल ${plus(tokenAdd(5, -3).result)} पर है।`,
      ),
      d => addScene(d, 5, -3, 1.6, `${par(5)} + ${par(-3)} = ${plus(tokenAdd(5, -3).result)}`),
      ['zero', 'pair', 'cancel'],
    ),
    step(
      'five-and-minus-eight',
      cap(
        `Add +5 and −8. ${tokenAdd(5, -8).zeroPairs} zero pairs go, and ${-tokenAdd(5, -8).result} − tokens are left: ${par(5)} + ${par(-8)} = ${plus(tokenAdd(5, -8).result)}.`,
        `+5 और −8 को जोड़िए। ${tokenAdd(5, -8).zeroPairs} शून्य जोड़े हट जाते हैं और ${-tokenAdd(5, -8).result} ऋणात्मक बचते हैं: ${par(5)} + ${par(-8)} = ${plus(tokenAdd(5, -8).result)}।`,
      ),
      d => addScene(d, 5, -8, 1.8, `${par(5)} + ${par(-8)} = ${plus(tokenAdd(5, -8).result)}`),
      ['zero', 'pair', 'add'],
    ),
    step(
      'try',
      cap(`Now you try: ${par(5)} + ${par(-7)}. Count what is left after the zero pairs go.`, `अब आप करके देखिए: ${par(5)} + ${par(-7)}। शून्य जोड़े हटाने के बाद क्या बचता है, गिनिए।`),
      d => addScene(d, 5, -7, 1.8, `${par(5)} + ${par(-7)} = ?`),
      ['zero', 'pair', 'add'],
      mc(
        cap(`${par(5)} + ${par(-7)} = ?`, `${par(5)} + ${par(-7)} = ? (उत्तर चुनिए)`),
        plus(tokenAdd(5, -7).result),
        [plus(-tokenAdd(5, -7).result), plus(-12)],
        0,
        cap(`${tokenAdd(5, -7).zeroPairs} zero pairs go; ${-tokenAdd(5, -7).result} − tokens are left.`, `${tokenAdd(5, -7).zeroPairs} शून्य जोड़े हटते हैं; ${-tokenAdd(5, -7).result} ऋणात्मक बचते हैं।`),
      ),
    ),
  ],
};

/**
 * Tokens of a − b: the tokens of `a`, then the zero pairs needed (appear at `pairsAt`), then the tokens of
 * `b` taken away (struck from `takeAt`). Positives on the top row, negatives below; pairs on the right.
 */
function subScene(d: Draw, a: number, b: number, o: { pairsAt?: number; takeAt?: number; eq: string; eqAt?: number }): void {
  const r = tokenSubtract(a, b);
  // The zero pairs stand in their own columns, after the starting tokens.
  const first = Math.max(r.start.positives, r.start.negatives);
  const n = first + r.zeroPairs;
  const x0 = rowStart(n);
  const gap = gapFor(n);
  const pos = tokenRow(d, x0, ROW_POS, r.start.positives, 1, { at: 0.2, gap });
  const neg = tokenRow(d, x0, ROW_NEG, r.start.negatives, -1, { at: 0.2, gap });
  const pairsAt = o.pairsAt ?? null;
  if (pairsAt !== null && r.zeroPairs > 0) {
    for (let i = 0; i < r.zeroPairs; i++) {
      const pc: Pt = [x0 + (first + i) * gap, ROW_POS];
      const nc: Pt = [x0 + (first + i) * gap, ROW_NEG];
      const t = pairsAt + i * 0.25;
      token(d, pc, 1, { at: t });
      token(d, nc, -1, { at: t });
      pos.push(pc);
      neg.push(nc);
    }
    d.rect([x0 + first * gap - gap / 2 + 1, ROW_POS - 17], [x0 + (n - 1) * gap + gap / 2 - 1, ROW_NEG + 17], { role: 'ink', stroke: 1.5, dash: true, at: pairsAt + r.zeroPairs * 0.25, dur: 0.4 });
  }
  if (o.takeAt !== undefined) {
    const take = b > 0 ? pos : neg;
    for (let i = 0; i < Math.abs(b); i++) {
      // Take from the right-hand end, so the zero pairs' tokens go first.
      strike(d, at(take, take.length - 1 - i, [0, 0]), o.takeAt + i * 0.25, 'ink');
    }
  }
  equation(d, o.eq, o.eqAt ?? (o.takeAt !== undefined ? o.takeAt + Math.abs(b) * 0.25 + 0.3 : 2));
}

const subEqT = (a: number, b: number, hide = false): string => `${par(a)} − ${par(b)} = ${hide ? '?' : plus(tokenSubtract(a, b).result)}`;

const tokensSub: Lesson = {
  id: 'ch10-tokens-subtract',
  section: 'tokens',
  title: cap('Subtracting with tokens', 'टोकन से घटाना'),
  steps: [
    step(
      'five-minus-four',
      cap(
        `${par(5)} − ${par(4)}: start with 5 + tokens and take 4 of them away. ${tokenSubtract(5, 4).result} + token is left, so ${subEqT(5, 4)}.`,
        `${par(5)} − ${par(4)}: 5 धनात्मक टोकन लीजिए और उनमें से 4 निकाल लीजिए। ${tokenSubtract(5, 4).result} धनात्मक बचता है, अतः ${subEqT(5, 4)}।`,
      ),
      d => subScene(d, 5, 4, { takeAt: 1.4, eq: subEqT(5, 4) }),
      ['subtract', 'positive', 'counter'],
    ),
    step(
      'minus-seven-minus-five',
      cap(
        `${par(-7)} − ${par(-5)}: take 5 − tokens away from 7. ${-tokenSubtract(-7, -5).result} − tokens are left: ${subEqT(-7, -5)}, the same as ${par(-7)} + ${par(5)}.`,
        `${par(-7)} − ${par(-5)}: 7 ऋणात्मक टोकन में से 5 निकालिए। ${-tokenSubtract(-7, -5).result} ऋणात्मक बचते हैं: ${subEqT(-7, -5)}, जो ${par(-7)} + ${par(5)} के समान है।`,
      ),
      d => subScene(d, -7, -5, { takeAt: 1.6, eq: subEqT(-7, -5) }),
      ['subtract', 'negative', 'counter'],
    ),
    step(
      'not-enough',
      cap(
        `${par(5)} − ${par(6)}: there are not enough + tokens. Put in ${tokenSubtract(5, 6).zeroPairs} zero pair; it adds nothing. Now take 6 + tokens away: 1 − token is left.`,
        `${par(5)} − ${par(6)}: 6 धनात्मक टोकन नहीं हैं। ${tokenSubtract(5, 6).zeroPairs} शून्य जोड़ा रखिए; इससे मान नहीं बदलता। अब 6 धनात्मक निकालिए: 1 ऋणात्मक बचता है।`,
      ),
      d => subScene(d, 5, 6, { pairsAt: 1.4, takeAt: 2.6, eq: subEqT(5, 6) }),
      ['zero', 'pair', 'subtract'],
    ),
    step(
      'try',
      cap(
        `Now you try: ${par(3)} − ${par(8)}. We put in ${tokenSubtract(3, 8).zeroPairs} zero pairs, then take 8 + tokens away. What is left?`,
        `अब आप करके देखिए: ${par(3)} − ${par(8)}। ${tokenSubtract(3, 8).zeroPairs} शून्य जोड़े रखे, फिर 8 धनात्मक निकाले। क्या बचा?`,
      ),
      d => subScene(d, 3, 8, { pairsAt: 1.2, takeAt: 3, eq: subEqT(3, 8, true) }),
      ['zero', 'pair', 'subtract'],
      mc(
        cap(`${par(3)} − ${par(8)} = ?`, `${par(3)} − ${par(8)} = ? (उत्तर चुनिए)`),
        plus(tokenSubtract(3, 8).result),
        [plus(-tokenSubtract(3, 8).result), plus(3 + 8)],
        1,
        cap(`${-tokenSubtract(3, 8).result} − tokens are not crossed out.`, `${-tokenSubtract(3, 8).result} ऋणात्मक टोकन बिना कटे बचते हैं।`),
      ),
    ),
  ],
};

const pairsDemo = tokenSubtract(4, -6);
const pairsTry = tokenSubtract(-3, 5);

const tokensPairs: Lesson = {
  id: 'ch10-tokens-zero-pairs',
  section: 'tokens',
  title: cap('Subtracting a negative with tokens', 'टोकन से ऋणात्मक घटाना'),
  steps: [
    step(
      'start',
      cap(`${par(4)} − ${par(-6)}: start with 4 + tokens. We must take away 6 − tokens, but there are none.`, `${par(4)} − ${par(-6)}: 4 धनात्मक टोकन से आरंभ कीजिए। हमें 6 ऋणात्मक टोकन निकालने हैं, लेकिन एक भी नहीं है।`),
      d => subScene(d, 4, -6, { eq: `${par(4)} − ${par(-6)}` }),
      ['subtract', 'negative', 'counter'],
    ),
    step(
      'add-pairs',
      cap(
        `Put in ${pairsDemo.zeroPairs} zero pairs. Each pair is worth 0, so the value is still +4.`,
        `${pairsDemo.zeroPairs} शून्य जोड़े रखिए। हर जोड़े का मान 0 है, इसलिए कुल मान अब भी +4 है।`,
      ),
      d => subScene(d, 4, -6, { pairsAt: 1.2, eq: `${par(4)} + ${pairsDemo.zeroPairs} × 0 = ${plus(4)}`, eqAt: 3.2 }),
      ['zero', 'pair', 'same'],
    ),
    step(
      'take',
      cap(
        `Now take away the 6 − tokens. ${pairsDemo.left.positives} + tokens are left: ${subEqT(4, -6)}, the same as ${par(4)} + ${par(6)}.`,
        `अब 6 ऋणात्मक टोकन निकाल लीजिए। ${pairsDemo.left.positives} धनात्मक बचते हैं: ${subEqT(4, -6)}, जो ${par(4)} + ${par(6)} के समान है।`,
      ),
      d => subScene(d, 4, -6, { pairsAt: 1, takeAt: 2.8, eq: subEqT(4, -6) }),
      ['subtract', 'negative', 'result'],
    ),
    step(
      'try',
      cap(`Now you try: ${signed(-3)} − ${par(5)}. You must take away 5 + tokens. How many zero pairs do you put in?`, `अब आप करके देखिए: ${signed(-3)} − ${par(5)}। 5 धनात्मक टोकन निकालने हैं। कितने शून्य जोड़े रखेंगे?`),
      d => subScene(d, -3, 5, { pairsAt: 1.2, eq: `${signed(-3)} − ${par(5)}`, eqAt: 3 }),
      ['zero', 'pair', 'subtract'],
      mc(
        cap('How many zero pairs do you put in?', 'कितने शून्य जोड़े रखने होंगे?'),
        `${pairsTry.zeroPairs}`,
        ['3', `${pairsTry.zeroPairs + 3}`],
        0,
        cap(`There are no + tokens, so put in ${pairsTry.zeroPairs}. The answer is ${signed(pairsTry.result)}.`, `कोई धनात्मक टोकन नहीं है, इसलिए ${pairsTry.zeroPairs} रखिए। परिणाम ${signed(pairsTry.result)} है।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.3 Integers in other places
// ---------------------------------------------------------------------------------------------------

/**
 * Account balance bars: the changes written along the top, a bar per balance from the zero line, the
 * balance at the bar's end. Returns nothing; `count` bars are drawn.
 */
function balanceBars(d: Draw, open: number, changes: readonly number[], count: number, o: { scale: number; zeroY: number; x0?: number; gap?: number; showLast?: boolean }): void {
  const bal = balances(open, changes);
  const n = bal.length;
  const gap = o.gap ?? Math.min(52, 250 / n);
  const x0 = o.x0 ?? 160 - ((n - 1) * gap) / 2;
  const half = Math.min(15, gap * 0.32);
  d.line([24, o.zeroY], [298, o.zeroY], { role: 'ink', stroke: 2.5, at: 0, dur: 0.4 });
  d.text([22, o.zeroY + 5], '0', { size: 14, anchor: 'end', at: 0.2 });
  for (let i = 0; i < Math.min(count, n); i++) {
    const v = at(bal, i, 0);
    const x = x0 + i * gap;
    const t = 0.4 + i * 0.7;
    const top = o.zeroY - v * o.scale;
    const role = v < 0 ? 'accent' : 'primary';
    d.rect([x - half, o.zeroY], [x + half, top], { role, stroke: 2, fill: role, fillOpacity: 0.3, dash: v < 0, at: t, dur: 0.4 });
    const last = i === Math.min(count, n) - 1;
    const label = !last || o.showLast !== false ? money(v) : '?';
    d.text([x, v < 0 ? top + 17 : top - 6], label, { size: 14, role, at: t + 0.3 });
    const ch = i === 0 ? open : at(changes, i - 1, 0);
    d.text([x, 30], i === 0 ? money(ch) : `${ch > 0 ? '+' : '−'}${Math.abs(ch)}`, { size: 14, role: ch < 0 ? 'accent' : 'primary', at: t });
  }
}

const bankBal = balances(BANK.open, BANK.changes);
const tryBal = balances(0, BANK_TRY);
const bankLast = (n: number) => at(bankBal, n, 0);

const bank: Lesson = {
  id: 'ch10-bank',
  section: 'elsewhere',
  title: cap('Bank balance: deposits and withdrawals', 'बैंक: जमा और निकासी'),
  steps: [
    step(
      'deposit',
      cap(
        `You open a bank account with ₹${BANK.open} and then deposit ₹${at(BANK.changes, 0, 0)}. A deposit (credit) is positive: ${BANK.open} + ${at(BANK.changes, 0, 0)} = ${bankLast(1)}.`,
        `आप ₹${BANK.open} से बैंक खाता खोलते हैं और फिर ₹${at(BANK.changes, 0, 0)} जमा करते हैं। जमा (credit) धनात्मक है: ${BANK.open} + ${at(BANK.changes, 0, 0)} = ${bankLast(1)}।`,
      ),
      d => {
        balanceBars(d, BANK.open, BANK.changes, 2, { scale: 0.55, zeroY: 160 });
        equation(d, `${BANK.open} + ${at(BANK.changes, 0, 0)} = ${bankLast(1)}`, 2);
      },
      ['bank', 'deposit', 'account', 'balance'],
    ),
    step(
      'withdraw',
      cap(
        `A ₹${-at(BANK.changes, 1, 0)} bill paid is a withdrawal (debit), a negative number: ${bankLast(1)} − ${-at(BANK.changes, 1, 0)} = ${bankLast(2)}. Then ₹${-at(BANK.changes, 2, 0)} more goes out.`,
        `₹${-at(BANK.changes, 1, 0)} के बिल का भुगतान निकासी (debit) है, एक ऋणात्मक संख्या: ${bankLast(1)} − ${-at(BANK.changes, 1, 0)} = ${bankLast(2)}। फिर ₹${-at(BANK.changes, 2, 0)} और निकलते हैं।`,
      ),
      d => {
        balanceBars(d, BANK.open, BANK.changes, 4, { scale: 0.55, zeroY: 160, showLast: false });
        equation(d, `${bankLast(2)} + (${signed(at(BANK.changes, 2, 0))}) = ?`, 3.4);
      },
      ['withdrawal', 'balance', 'negative'],
      mc(
        cap(`What is the balance after the ₹${-at(BANK.changes, 2, 0)} purchase?`, `₹${-at(BANK.changes, 2, 0)} की खरीददारी के बाद शेष जमा राशि क्या है?`),
        money(bankLast(3)),
        [money(-bankLast(3)), money(bankLast(2) - at(BANK.changes, 2, 0))],
        0,
        cap(`${bankLast(2)} − ${-at(BANK.changes, 2, 0)} = ${signed(bankLast(3))}: the balance is below 0.`, `${bankLast(2)} − ${-at(BANK.changes, 2, 0)} = ${signed(bankLast(3))}: शेष राशि 0 से कम है।`),
      ),
    ),
    step(
      'income',
      cap(
        `Some banks allow a negative balance for a while, for a charge. Next day ₹${at(BANK.changes, 3, 0)} comes in: ${signed(bankLast(3))} + ${at(BANK.changes, 3, 0)} = ${bankLast(4)}.`,
        `कुछ बैंक कुछ समय के लिए ऋणात्मक शेष की अनुमति देते हैं, पर शुल्क लेते हैं। अगले दिन ₹${at(BANK.changes, 3, 0)} आते हैं: ${signed(bankLast(3))} + ${at(BANK.changes, 3, 0)} = ${bankLast(4)}।`,
      ),
      d => {
        balanceBars(d, BANK.open, BANK.changes, 5, { scale: 0.55, zeroY: 160 });
        equation(d, `${signed(bankLast(3))} + ${at(BANK.changes, 3, 0)} = ${bankLast(4)}`, 3.8);
      },
      ['income', 'balance', 'bank'],
    ),
    step(
      'try',
      cap(
        `Now you try. Start at ₹0. Deposit ₹30, ₹40, ₹50, then withdraw ₹40, ₹50, ₹60. What is left in the account?`,
        `अब आप करके देखिए। ₹0 से खाता खोलिए। ₹30, ₹40, ₹50 जमा कीजिए, फिर ₹40, ₹50, ₹60 निकालिए। खाते में कितनी राशि शेष है?`,
      ),
      d => {
        balanceBars(d, 0, BANK_TRY, tryBal.length, { scale: 0.75, zeroY: 150, showLast: false });
        equation(d, `${BANK_TRY.filter(c => c > 0).join(' + ')} − ${BANK_TRY.filter(c => c < 0).map(c => -c).join(' − ')} = ?`, 5.4, { size: 16 });
      },
      ['deposit', 'withdrawal', 'balance'],
      mc(
        cap('What is the balance at the end?', 'अंत में शेष जमा राशि क्या है?'),
        money(at(tryBal, tryBal.length - 1, 0)),
        [money(-at(tryBal, tryBal.length - 1, 0)), money(0)],
        0,
        cap(
          `Deposits ${sum(BANK_TRY.filter(c => c > 0))}, withdrawals ${-sum(BANK_TRY.filter(c => c < 0))}: ${sum(BANK_TRY.filter(c => c > 0))} − ${-sum(BANK_TRY.filter(c => c < 0))} = ${signed(sum(BANK_TRY))}.`,
          `जमा ${sum(BANK_TRY.filter(c => c > 0))}, निकासी ${-sum(BANK_TRY.filter(c => c < 0))}: ${sum(BANK_TRY.filter(c => c > 0))} − ${-sum(BANK_TRY.filter(c => c < 0))} = ${signed(sum(BANK_TRY))}।`,
        ),
      ),
    ),
  ],
};

const SEA = { top: 50, bottom: 184, max: 1500, min: -1500 } as const;
const seaY = (h: number): number => SEA.bottom - ((h - SEA.min) / (SEA.max - SEA.min)) * (SEA.bottom - SEA.top);

function crossSection(d: Draw, o: { letters: boolean; heights: boolean }): void {
  vScale(d, { x: 54, top: SEA.top, bottom: SEA.bottom, min: SEA.min, max: SEA.max, step: 500, label: v => signed(v), at: 0 });
  d.text([6, 14], cap('height (m)', 'ऊँचाई (मी.)'), { size: 14, anchor: 'start', at: 0.2 });
  const pts: Pt[] = [[60, seaY(0)], ...CROSS_SECTION.map(p => [p.x, seaY(p.h)] as Pt), [304, seaY(0)]];
  d.poly([...pts, [304, SEA.bottom + 4], [60, SEA.bottom + 4]], { role: 'ink', stroke: 1, fill: 'tint', fillOpacity: 0.8, noStroke: true, at: 0.6, dur: 0.6 });
  d.path(pts, { role: 'ink', stroke: 2.5, at: 0.6, dur: 1.4 });
  d.line([58, seaY(0)], [304, seaY(0)], { role: 'primary', stroke: 2, dash: true, at: 2, dur: 0.6 });
  if (o.letters) {
    CROSS_SECTION.forEach((p, i) => {
      const up = p.h >= 0;
      const y = seaY(p.h);
      const t = 2.6 + i * 0.3;
      d.circle([p.x, y], 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: t, dur: 0.2 });
      d.text([p.x, up ? y - 8 : y + 18], p.name, { size: 15, at: t });
      if (o.heights) {
        d.text([p.x, up ? y - 23 : y + 33], p.h === 0 ? '0' : plus(p.h), { size: 14, role: up ? 'primary' : 'accent', at: t + 0.1 });
      }
    });
  }
}

const lowest = CROSS_SECTION.reduce((m, p) => (p.h < m.h ? p : m));
const descending = [...CROSS_SECTION].sort((a, b) => b.h - a.h).map(p => p.name);

const seaLevel: Lesson = {
  id: 'ch10-sea-level',
  section: 'elsewhere',
  title: cap('Above and below the sea level', 'समुद्र तल से ऊपर और नीचे'),
  steps: [
    step(
      'sea-level',
      cap(
        'Heights of mountains and plains are measured from the sea level, which is 0 m. Heights above it are positive; depths below it are negative.',
        'पर्वतों और मैदानों की ऊँचाई समुद्र तल से मापी जाती है, जो 0 मी. है। इससे ऊपर की ऊँचाई धनात्मक और नीचे की गहराई ऋणात्मक होती है।',
      ),
      d => {
        crossSection(d, { letters: false, heights: false });
        d.text([64, seaY(0) + 18], cap('sea level', 'समुद्र तल'), { size: 14, anchor: 'start', role: 'primary', at: 2.6 });
      },
      ['sea level', 'height', 'depth', 'mountain'],
    ),
    step(
      'points',
      cap(
        'This cross-section (our own drawing) marks points A to G with their heights in metres. Positive points are above the sea level.',
        'इस भौगोलिक प्रतिच्छेद (हमारा अपना चित्र) में बिंदु A से G तक उनकी ऊँचाई (मीटर में) के साथ अंकित हैं। धनात्मक बिंदु समुद्र तल से ऊपर हैं।',
      ),
      d => crossSection(d, { letters: true, heights: true }),
      ['height', 'depth', 'sea level'],
      mc(
        cap('Which point is the lowest?', 'सबसे निम्नतम बिंदु कौन-सा है?'),
        lowest.name,
        CROSS_SECTION.filter(p => p.h < 0 && p.name !== lowest.name).map(p => p.name),
        0,
        cap(`${lowest.name} is at ${signed(lowest.h)} m, the most negative height.`, `${lowest.name} की ऊँचाई ${signed(lowest.h)} मी. है, जो सबसे कम है।`),
      ),
    ),
    step(
      'order',
      cap(
        `In descending order of height: ${descending.join(', ')}. The highest point is ${descending[0] ?? ''} and the lowest is ${descending[descending.length - 1] ?? ''}.`,
        `ऊँचाइयों के अवरोही (घटते) क्रम में: ${descending.join(', ')}। सबसे ऊँचा बिंदु ${descending[0] ?? ''} और सबसे नीचा ${descending[descending.length - 1] ?? ''} है।`,
      ),
      d => {
        crossSection(d, { letters: true, heights: false });
        equation(d, descending.join(' > '), 5);
      },
      ['descending order', 'height', 'compare'],
    ),
  ],
};

const coldest = Math.min(...LEH);

const temperature: Lesson = {
  id: 'ch10-temperature',
  section: 'elsewhere',
  title: cap('Temperature below zero', 'शून्य से नीचे तापमान'),
  steps: [
    step(
      'thermometers',
      cap(
        'Temperature is measured in degrees Celsius (°C). These thermometers show 40°C, a hot day, and 15°C, a cooler one.',
        'तापमान डिग्री सेल्सियस (°C) में मापते हैं। ये तापमापी 40°C (गर्म दिन) और 15°C (कम गर्म दिन) दिखा रहे हैं।',
      ),
      d => {
        [40, 15].forEach((v, i) => {
          const x = 120 + i * 110;
          const s = thermometer(d, { x, top: 32, bottom: 172, min: -20, max: 50, value: v, at: i * 0.4, fillAt: 1.2 + i * 0.6 });
          d.text([x + 14, s.y(v) + 5], `${v}°C`, { size: 16, anchor: 'start', role: 'accent', at: 2.2 + i * 0.6 });
        });
      },
      ['temperature', 'thermometer', 'celsius', 'hot'],
    ),
    step(
      'leh',
      cap(
        `Leh in Ladakh is very cold in November. One day the temperature was ${LEH.map(v => `${signed(v)}°C`).join(', ')} at different times. Water freezes at 0°C.`,
        `लद्दाख के लेह में नवंबर में बहुत ठंड होती है। एक दिन अलग-अलग समय पर तापमान ${LEH.map(v => `${signed(v)}°C`).join(', ')} था। पानी 0°C पर जमता है।`,
      ),
      d => {
        const xs = [76, 140, 204, 268];
        LEH.forEach((v, i) => {
          const x = at(xs, i, 0);
          thermometer(d, { x, top: 30, bottom: 160, min: -20, max: 30, value: v, labels: i === 0, at: i * 0.2, fillAt: 1 + i * 0.4 });
          d.text([x, 204], `${signed(v)}°C`, { size: 16, role: v < 0 ? 'accent' : 'primary', at: 1.8 + i * 0.4 });
        });
        d.line([64, 160 - (20 / 50) * 130], [292, 160 - (20 / 50) * 130], { role: 'primary', stroke: 1.5, dash: true, at: 3.4, dur: 0.6 });
        d.text([316, 160 - (20 / 50) * 130 + 5], '0°C', { size: 14, anchor: 'end', role: 'primary', at: 3.8 });
      },
      ['temperature', 'cold', 'freezing point', 'water'],
      mc(
        cap('Which of these is the coldest?', 'इनमें सबसे ठंडा तापमान कौन-सा है?'),
        `${signed(coldest)}°C`,
        LEH.filter(v => v !== coldest).slice(1).map(v => `${signed(v)}°C`),
        2,
        cap(`${signed(coldest)} is the smallest number: lowest on the thermometer.`, `${signed(coldest)} सबसे छोटी संख्या है: तापमापी पर सबसे नीचे।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.4 Explorations with integers
// ---------------------------------------------------------------------------------------------------

function grid3(d: Draw, g: Grid3, x0: number, y0: number, size: number, t: number): void {
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const v = g[r]?.[c];
      const x = x0 + c * size;
      const y = y0 + r * size;
      d.rect([x, y], [x + size, y + size], { role: v === null ? 'grid' : 'ink', stroke: 2, at: t, dur: 0.3 });
      if (v !== null && v !== undefined) {
        d.text([x + size / 2, y + size / 2 + 6], signed(v), { size: 17, role: v < 0 ? 'accent' : 'ink', at: t + 0.3 + (r * 3 + c) * 0.05 });
      }
    }
  }
}

/** Highlights the four sides of a 3 x 3 grid one by one and writes each sum (or '?'). */
function borderMarks(d: Draw, g: Grid3, x0: number, y0: number, size: number, t: number, show: boolean): number {
  const sums = borderSums(g);
  const w = 3 * size;
  const sides: Array<{ a: Pt; b: Pt; label: Pt; anchor: 'start' | 'middle' }> = [
    { a: [x0, y0 + size / 2], b: [x0 + w, y0 + size / 2], label: [x0 + w + 10, y0 + size / 2 + 5], anchor: 'start' },
    { a: [x0, y0 + 2.5 * size], b: [x0 + w, y0 + 2.5 * size], label: [x0 + w + 10, y0 + 2.5 * size + 5], anchor: 'start' },
    { a: [x0 + size / 2, y0], b: [x0 + size / 2, y0 + w], label: [x0 + size / 2, y0 + w + 20], anchor: 'middle' },
    { a: [x0 + 2.5 * size, y0], b: [x0 + 2.5 * size, y0 + w], label: [x0 + 2.5 * size, y0 + w + 20], anchor: 'middle' },
  ];
  sides.forEach((s, i) => {
    const tt = t + i * 0.9;
    const horizontal = s.a[1] === s.b[1];
    const h = size / 2 - 3;
    const box: [Pt, Pt] = horizontal ? [[s.a[0] + 3, s.a[1] - h], [s.b[0] - 3, s.b[1] + h]] : [[s.a[0] - h, s.a[1] + 3], [s.b[0] + h, s.b[1] - 3]];
    d.rect(box[0], box[1], { role: 'primary', stroke: 3, at: tt, dur: 0.4 });
    d.text(s.label, show ? `= ${signed(at(sums, i, 0))}` : '= ?', { size: 15, role: 'primary', anchor: s.anchor, at: tt + 0.4 });
  });
  return t + 4 * 0.9;
}

const b1 = borderSums(GRID_1);
const b2 = borderSums(GRID_2);
const topRow = (g: Grid3): string => [0, 1, 2].map(c => par(cell(g, 0, c))).join(' + ');

const borderGrid: Lesson = {
  id: 'ch10-border-sum',
  section: 'explore',
  title: cap('A grid with a border sum', 'सीमा योग वाली ग्रिड'),
  steps: [
    step(
      'grid-one',
      cap(
        `Add the numbers along each side of this grid: top row, bottom row, left column, right column. Every side adds up to ${signed(at(b1, 0, 0))}: the border sum.`,
        `इस ग्रिड की हर भुजा की संख्याएँ जोड़िए: ऊपर की पंक्ति, अंतिम पंक्ति, बायाँ स्तंभ, दायाँ स्तंभ। हर बार योग ${signed(at(b1, 0, 0))} आता है: यह सीमा योग है।`,
      ),
      d => {
        grid3(d, GRID_1, 90, 30, 46, 0);
        const t = borderMarks(d, GRID_1, 90, 30, 46, 1.2, true);
        equation(d, `${topRow(GRID_1)} = ${signed(at(b1, 0, 0))}`, t, { size: 16 });
      },
      ['grid', 'sum', 'column'],
    ),
    step(
      'grid-two',
      cap('Now find the border sum of this second grid. Add each side and see that they all match.', 'अब इस दूसरी ग्रिड का सीमा योग ज्ञात कीजिए। हर भुजा जोड़िए और देखिए कि सभी बराबर हैं।'),
      d => {
        grid3(d, GRID_2, 90, 30, 46, 0);
        const t = borderMarks(d, GRID_2, 90, 30, 46, 1.2, false);
        equation(d, `${topRow(GRID_2)} = ?`, t, { size: 16 });
      },
      ['grid', 'sum', 'column'],
      mc(
        cap('What is the border sum of this grid?', 'इस ग्रिड का सीमा योग क्या है?'),
        signed(at(b2, 0, 0)),
        [signed(-at(b2, 0, 0)), '0'],
        0,
        cap(`${topRow(GRID_2)} = ${signed(at(b2, 0, 0))}, and every side gives the same.`, `${topRow(GRID_2)} = ${signed(at(b2, 0, 0))}, और हर भुजा का योग यही है।`),
      ),
    ),
  ],
};

const MG = { x0: 88, y0: 26, size: 36 } as const;

function magicGrid(d: Draw, t: number): void {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = magicValue([r, c]);
      const x = MG.x0 + c * MG.size;
      const y = MG.y0 + r * MG.size;
      d.rect([x, y], [x + MG.size, y + MG.size], { role: 'grid', stroke: 1.5, at: t, dur: 0.2 });
      d.text([x + MG.size / 2, y + MG.size / 2 + 6], signed(v), { size: 16, role: v < 0 ? 'accent' : 'ink', at: t + 0.2 + (r * 4 + c) * 0.03 });
    }
  }
}

/** Circles each pick and crosses out its row and column, in order. Returns the time after the last. */
function magicPicks(d: Draw, picks: ReadonlyArray<readonly [number, number]>, t: number, every = 1.2): number {
  const w = 4 * MG.size;
  picks.forEach(([r, c], i) => {
    const tt = t + i * every;
    const cx = MG.x0 + (c + 0.5) * MG.size;
    const cy = MG.y0 + (r + 0.5) * MG.size;
    d.circle([cx, cy], 15, { role: 'primary', stroke: 3, at: tt, dur: 0.3 });
    if (cx - 16 > MG.x0 + 4) {
      d.line([MG.x0 + 4, cy], [cx - 16, cy], { role: 'ink', stroke: 2, at: tt + 0.4, dur: 0.2 });
    }
    if (cx + 16 < MG.x0 + w - 4) {
      d.line([cx + 16, cy], [MG.x0 + w - 4, cy], { role: 'ink', stroke: 2, at: tt + 0.4, dur: 0.2 });
    }
    if (cy - 16 > MG.y0 + 4) {
      d.line([cx, MG.y0 + 4], [cx, cy - 16], { role: 'ink', stroke: 2, at: tt + 0.6, dur: 0.2 });
    }
    if (cy + 16 < MG.y0 + w - 4) {
      d.line([cx, cy + 16], [cx, MG.y0 + w - 4], { role: 'ink', stroke: 2, at: tt + 0.6, dur: 0.2 });
    }
  });
  return t + picks.length * every;
}

const pickText = (picks: ReadonlyArray<readonly [number, number]>, hide = false): string =>
  `${picks.map((p, i) => (i === 0 || magicValue(p) >= 0 ? signed(magicValue(p)) : `(${signed(magicValue(p))})`)).join(' + ')} = ${hide ? '?' : signed(magicSum(picks))}`;

const magicLesson: Lesson = {
  id: 'ch10-number-grid',
  section: 'explore',
  title: cap('A magic number grid', 'संख्याओं का अद्भुत ग्रिड'),
  steps: [
    step(
      'rules',
      cap(
        `Circle any number, here ${signed(magicValue(at(MAGIC_PICKS, 0, [0, 0])))}. Cross out the rest of its row and column. Then circle a number not crossed out, and repeat.`,
        `किसी भी संख्या पर गोला लगाइए, यहाँ ${signed(magicValue(at(MAGIC_PICKS, 0, [0, 0])))}। उसकी पंक्ति और स्तंभ को काट दीजिए। फिर बिना कटी किसी संख्या पर गोला लगाइए और यही दोहराइए।`,
      ),
      d => {
        magicGrid(d, 0);
        magicPicks(d, MAGIC_PICKS.slice(0, 1), 1.4);
      },
      ['grid', 'column', 'rule'],
    ),
    step(
      'sum',
      cap(
        `Stop when no number is left. The circled numbers are ${MAGIC_PICKS.map(p => signed(magicValue(p))).join(', ')}. Their sum is ${signed(magicSum(MAGIC_PICKS))}.`,
        `जब कोई बिना कटी संख्या न बचे तो रुकिए। गोला लगी संख्याएँ ${MAGIC_PICKS.map(p => signed(magicValue(p))).join(', ')} हैं। इनका योग ${signed(magicSum(MAGIC_PICKS))} है।`,
      ),
      d => {
        magicGrid(d, 0);
        const t = magicPicks(d, MAGIC_PICKS, 1.2, 1);
        equation(d, pickText(MAGIC_PICKS), t);
      },
      ['grid', 'sum', 'result'],
    ),
    step(
      'again',
      cap(
        `Try again with other numbers: ${MAGIC_AGAIN.map(p => signed(magicValue(p))).join(', ')}. Add them. Is the sum different?`,
        `दूसरी संख्याएँ चुनकर फिर कीजिए: ${MAGIC_AGAIN.map(p => signed(magicValue(p))).join(', ')}। इन्हें जोड़िए। क्या योग अलग है?`,
      ),
      d => {
        magicGrid(d, 0);
        const t = magicPicks(d, MAGIC_AGAIN, 1.2, 1);
        equation(d, pickText(MAGIC_AGAIN, true), t);
      },
      ['grid', 'sum', 'same'],
      mc(
        cap(`${pickText(MAGIC_AGAIN, true)}`, `${pickText(MAGIC_AGAIN, true)} (उत्तर चुनिए)`),
        signed(magicSum(MAGIC_AGAIN)),
        ['0', signed(-magicSum(MAGIC_AGAIN))],
        1,
        cap(`Every choice gives ${signed(magicSum(MAGIC_AGAIN))}: the grid is built that way.`, `हर बार योग ${signed(magicSum(MAGIC_AGAIN))} आता है: ग्रिड ऐसे ही बनाई गई है।`),
      ),
    ),
  ],
};

const seqShown = sequenceTerms(SEQUENCE.shown);
const seqAll = sequenceTerms(SEQUENCE.shown + SEQUENCE.more);

function sequenceScene(d: Draw, upto: number): number {
  const nl = numberLine(d, { min: -40, max: 0, step: 2, labelEvery: 5, x0: 34, x1: 286, y: 120, at: 0 });
  let t = 0.9;
  seqAll.slice(0, upto).forEach((v, i) => {
    if (i > 0) {
      hop(d, nl, at(seqAll, i - 1, 0), v, { at: t, dur: 0.5, label: plus(SEQUENCE.diff), height: 22 });
      t += 0.5;
    }
    markValue(d, nl, v, { at: t, r: 5, role: i < SEQUENCE.shown ? 'accent' : 'primary' });
    d.text([nl.at(v)[0], 166], signed(v), { size: 14, role: i < SEQUENCE.shown ? 'accent' : 'primary', at: t + 0.1 });
    t += 0.3;
  });
  return t;
}

const sequence: Lesson = {
  id: 'ch10-pattern',
  section: 'explore',
  title: cap('Continue the pattern', 'अनुक्रम पूरा कीजिए'),
  steps: [
    step(
      'jumps',
      cap(
        `Look at ${seqShown.map(signed).join(', ')}. Each number is ${SEQUENCE.diff} more than the one before: a jump of ${plus(SEQUENCE.diff)} to the right.`,
        `${seqShown.map(signed).join(', ')} को देखिए। हर संख्या पिछली संख्या से ${SEQUENCE.diff} अधिक है: दाईं ओर ${plus(SEQUENCE.diff)} की छलांग।`,
      ),
      d => {
        const t = sequenceScene(d, SEQUENCE.shown);
        equation(d, `${seqShown.map(signed).join(', ')}, ?`, t);
      },
      ['pattern', 'number line', 'jump'],
      mc(
        cap(`What comes after ${signed(at(seqShown, seqShown.length - 1, 0))}?`, `${signed(at(seqShown, seqShown.length - 1, 0))} के बाद क्या आएगा?`),
        signed(at(seqAll, SEQUENCE.shown, 0)),
        [signed(at(seqShown, seqShown.length - 1, 0) - SEQUENCE.diff), signed(at(seqShown, seqShown.length - 1, 0) + 4)],
        0,
        cap(`${signed(at(seqShown, seqShown.length - 1, 0))} + ${SEQUENCE.diff} = ${signed(at(seqAll, SEQUENCE.shown, 0))}.`, `${signed(at(seqShown, seqShown.length - 1, 0))} + ${SEQUENCE.diff} = ${signed(at(seqAll, SEQUENCE.shown, 0))}।`),
      ),
    ),
    step(
      'next',
      cap(
        `Keep jumping ${plus(SEQUENCE.diff)}: the next three numbers are ${seqAll.slice(SEQUENCE.shown).map(signed).join(', ')}.`,
        `${plus(SEQUENCE.diff)} की छलांग लगाते रहिए: अगली तीन संख्याएँ ${seqAll.slice(SEQUENCE.shown).map(signed).join(', ')} हैं।`,
      ),
      d => {
        const t = sequenceScene(d, seqAll.length);
        equation(d, seqAll.map(signed).join(', '), t, { size: 16 });
      },
      ['pattern', 'number line', 'jump'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 10.5 A pinch of history
// ---------------------------------------------------------------------------------------------------

/** A sum a + b on a short number line: the first jump from 0, the second from a. */
function ruleScene(d: Draw, a: number, b: number, eq: string, o: { hide?: boolean } = {}): void {
  const nl = numberLine(d, { min: -6, max: 6, x0: 34, x1: 286, y: 140, arrows: true, at: 0 });
  markValue(d, nl, 0, { at: 0.8, r: 5, role: 'ink' });
  if (a !== 0) {
    hop(d, nl, 0, a, { at: 1, dur: 0.9, label: plus(a), role: a > 0 ? 'primary' : 'accent', height: 22 });
  }
  if (b !== 0 && a !== 0 && Math.sign(a) !== Math.sign(b)) {
    // Coming back over the first jump: a straight arrow above it, with dashed drops to the line.
    const y = nl.y - 52;
    const [xa] = nl.at(a);
    const [xb] = nl.at(a + b);
    const role = b > 0 ? 'primary' : 'accent';
    d.line([xa, nl.y - 6], [xa, y], { role: 'grid', dash: true, stroke: 1.5, at: 2, dur: 0.2 });
    d.line([xa, y], [xb, y], { role, stroke: 3, at: 2.1, dur: 0.9 });
    const dir = xb > xa ? 1 : -1;
    d.path([[xb - dir * 9, y - 5], [xb, y], [xb - dir * 9, y + 5]], { role, stroke: 3, at: 2.9, dur: 0.15 });
    d.line([xb, y], [xb, nl.y - 8], { role: 'grid', dash: true, stroke: 1.5, at: 3, dur: 0.2 });
    d.text([(xa + xb) / 2, y - 8], plus(b), { size: 15, role, at: 3 });
  } else if (b !== 0) {
    hop(d, nl, a, a + b, { at: 2.1, dur: 0.9, label: plus(b), role: b > 0 ? 'primary' : 'accent', height: 46 });
  }
  markValue(d, nl, a + b, { at: 3.1, role: 'primary', label: o.hide ? '?' : undefined, above: 58 });
  equation(d, eq, 3.4);
}

const tryRule = { a: -3, b: 5 } as const;

const brahmagupta: Lesson = {
  id: 'ch10-brahmagupta',
  section: 'history',
  title: cap("Brahmagupta's rules", 'ब्रह्मगुप्त के नियम'),
  steps: [
    step(
      'two-positives',
      cap(
        `Brahmagupta wrote rules for integers in 628 CE. Rule 1: the sum of two positive numbers is positive: 2 + 3 = ${2 + 3}.`,
        `ब्रह्मगुप्त ने 628 ईस्वी में पूर्णांकों के नियम लिखे। नियम 1: दो धनात्मकों का योग धनात्मक होता है: 2 + 3 = ${2 + 3}।`,
      ),
      d => ruleScene(d, 2, 3, `2 + 3 = ${2 + 3}`),
      ['rule', 'positive', 'sum', 'history'],
    ),
    step(
      'two-negatives',
      cap(
        `Rule 2: the sum of two negatives is negative. Add 2 and 3, then put the − sign: (−2) + (−3) = ${signed(-2 + -3)}.`,
        `नियम 2: दो ऋणात्मकों का योग ऋणात्मक होता है। 2 और 3 जोड़िए, फिर − चिह्न लगाइए: (−2) + (−3) = ${signed(-2 + -3)}।`,
      ),
      d => ruleScene(d, -2, -3, `(−2) + (−3) = ${signed(-2 + -3)}`),
      ['rule', 'negative', 'sum'],
    ),
    step(
      'mixed',
      cap(
        `Rule 3: for one positive and one negative, take the smaller number from the bigger and keep the bigger one's sign: −5 + 3 = ${signed(-5 + 3)}.`,
        `नियम 3: एक धनात्मक और एक ऋणात्मक हो तो बड़ी संख्या में से छोटी घटाइए और बड़ी का चिह्न लगाइए: −5 + 3 = ${signed(-5 + 3)}।`,
      ),
      d => ruleScene(d, -5, 3, `−5 + 3 = ${signed(-5 + 3)}`),
      ['rule', 'positive', 'negative'],
      mc(
        cap(`${signed(tryRule.a)} + ${tryRule.b} = ?`, `${signed(tryRule.a)} + ${tryRule.b} = ? (उत्तर चुनिए)`),
        signed(tryRule.a + tryRule.b),
        [signed(-(tryRule.a + tryRule.b)), signed(tryRule.b - tryRule.a)],
        0,
        cap(`${tryRule.b} − ${-tryRule.a} = ${tryRule.a + tryRule.b}, and ${tryRule.b} (the bigger) is positive.`, `${tryRule.b} − ${-tryRule.a} = ${tryRule.a + tryRule.b}, और बड़ी संख्या ${tryRule.b} धनात्मक है।`),
      ),
    ),
    step(
      'inverse-and-zero',
      cap(
        `Rule 4: a number plus its inverse is 0: 2 + (−2) = ${2 - 2}. Rule 5: adding 0 gives the same number: −2 + 0 = ${signed(-2 + 0)}.`,
        `नियम 4: संख्या और उसके प्रतिलोम का योग शून्य है: 2 + (−2) = ${2 - 2}। नियम 5: शून्य जोड़ने पर वही संख्या मिलती है: −2 + 0 = ${signed(-2 + 0)}।`,
      ),
      d => ruleScene(d, 2, -2, `2 + (−2) = ${2 - 2}`),
      ['rule', 'additive inverse', 'zero'],
    ),
    step(
      'subtract',
      cap(
        `His rules for subtraction: 3 − 2 = ${3 - 2}, 2 − 3 = ${signed(2 - 3)}, and subtracting a negative is adding a positive: 2 − (−3) = 2 + 3 = ${2 + 3}.`,
        `घटाने के उनके नियम: 3 − 2 = ${3 - 2}, 2 − 3 = ${signed(2 - 3)}, और ऋणात्मक को घटाना धनात्मक को जोड़ने के समान है: 2 − (−3) = 2 + 3 = ${2 + 3}।`,
      ),
      d => ruleScene(d, 2, 3, `2 − (−3) = 2 + 3 = ${2 - -3}`),
      ['rule', 'subtract', 'negative'],
      mc(
        cap('0 − (−2) = ?', '0 − (−2) = ? (उत्तर चुनिए)'),
        signed(0 - -2),
        [signed(-2), '0'],
        0,
        cap('Taking a number from 0 gives its inverse: the inverse of −2 is 2.', 'शून्य में से किसी संख्या को घटाने पर उसका प्रतिलोम मिलता है: −2 का प्रतिलोम 2 है।'),
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  number: 10,
  subject: 'maths',
  topicId: 'class6.maths.10',
  title: { en: 'The Other Side of Zero', hi: 'शून्य के दूसरी ओर: पूर्णांक' },
  sections: [
    { id: 'building', title: cap("Bela's Building of Fun", 'बेला की मजेदार इमारत'), ref: '10.1' },
    { id: 'number-line', title: cap('Back to the number line', 'संख्या रेखा पर वापसी'), ref: '10.1' },
    { id: 'tokens', title: cap('The token model', 'टोकन मॉडल'), ref: '10.2' },
    { id: 'elsewhere', title: cap('Integers in other places', 'अन्य स्थानों पर पूर्णांक'), ref: '10.3' },
    { id: 'explore', title: cap('Explorations with integers', 'पूर्णांकों के साथ अन्वेषण'), ref: '10.4' },
    { id: 'history', title: cap('A pinch of history', 'एक चुटकी इतिहास'), ref: '10.5' },
  ],
  lessons: [
    beforeZero,
    floors,
    liftButtonsLesson,
    liftSums,
    combined,
    inverse,
    compare,
    whichButton,
    mine,
    infiniteLift,
    liftToLine,
    walkLine,
    unmarked,
    subToAdd,
    tokensAdd,
    tokensSub,
    tokensPairs,
    bank,
    seaLevel,
    temperature,
    borderGrid,
    magicLesson,
    sequence,
    brahmagupta,
  ],
};
