/**
 * Chapter games for Class 6 Mathematics, chapter 1: Patterns in Mathematics (गणित में पैटर्न).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch1-`.
 * Test: __tests__/chapterGames/class6/maths/ch1.test.ts.
 * Every number is computed from the rules below (Tables 1 and 2 of the book).
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, tf } from '@/chapterGames/class6/maths/maths-games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';

const R = {
  odd: (i: number) => 2 * i + 1,
  even: (i: number) => 2 * i + 2,
  counting: (i: number) => i + 1,
  triangular: (i: number) => ((i + 1) * (i + 2)) / 2,
  square: (i: number) => (i + 1) ** 2,
  cube: (i: number) => (i + 1) ** 3,
  pow2: (i: number) => 2 ** i,
  pow3: (i: number) => 3 ** i,
  virahanka: (i: number): number => (i < 2 ? i + 1 : R.virahanka(i - 1) + R.virahanka(i - 2)),
};
type Name = keyof typeof R;

const terms = (name: Name, from: number, count: number): number[] => Array.from({ length: count }, (_, k) => R[name](from + k));
const list = (xs: readonly number[]): string => xs.join(', ');
const sum = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0);
const isSquare = (x: number): boolean => Number.isInteger(Math.sqrt(x));
const isCube = (x: number): boolean => Number.isInteger(Math.round(x ** (1 / 3))) && Math.round(x ** (1 / 3)) ** 3 === x;
const isTriangular = (x: number): boolean => Array.from({ length: 30 }, (_, i) => R.triangular(i)).includes(x);
const linesIn = (dots: number): number => (dots * (dots - 1)) / 2;

const NAME_HI: Record<Name, string> = {
  odd: 'विषम संख्याएँ',
  even: 'सम संख्याएँ',
  counting: 'गणन संख्याएँ',
  triangular: 'त्रिभुजाकार संख्याएँ',
  square: 'वर्ग संख्याएँ',
  cube: 'घन संख्याएँ',
  pow2: '2 की घातें',
  pow3: '3 की घातें',
  virahanka: 'विरहांक संख्याएँ',
};
const NAME_EN: Record<Name, string> = {
  odd: 'Odd numbers',
  even: 'Even numbers',
  counting: 'Counting numbers',
  triangular: 'Triangular numbers',
  square: 'Square numbers',
  cube: 'Cube numbers',
  pow2: 'Powers of 2',
  pow3: 'Powers of 3',
  virahanka: 'Virahanka numbers',
};
const nm = (n: Name) => bi(NAME_EN[n], NAME_HI[n]);

/** A square of dots with `n` rows and columns. */
const squareDots = (n: number) =>
  picture(d => {
    const step = 22;
    const x0 = 160 - ((n - 1) * step) / 2;
    const y0 = 120 - ((n - 1) * step) / 2;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        d.circle([x0 + c * step, y0 + r * step], 6, { fill: 'primary', dur: 0.2 });
        d.after(0.02);
      }
    }
  });

/** The triangular arrangement with `n` rows of dots. */
const triangleDots = (n: number) =>
  picture(d => {
    const step = 22;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c <= r; c++) {
        d.circle([160 + (c - r / 2) * step, 50 + r * step], 6, { fill: 'primary', dur: 0.2 });
        d.after(0.02);
      }
    }
  });

const nextQuiz = (name: Name, shown: number, pos: number) => {
  const next = R[name](shown);
  return numQuiz(
    bi(`${list(terms(name, 0, shown))}, ... What comes next?`, `${list(terms(name, 0, shown))}, ... अगली संख्या क्या है?`),
    next,
    [R.counting(shown), R.odd(shown), R.even(shown), terms(name, 0, shown).at(-1)! + 1],
    bi(`These are ${NAME_EN[name].toLowerCase()}. The next one is ${next}.`, `ये ${NAME_HI[name]} हैं। अगली संख्या ${next} है।`),
    pos,
  );
};

const GAMES: ChapterGame[] = [
  {
    id: 'maths-ch1-next-term',
    kind: 'quiz',
    title: bi('What comes next?', 'अगली संख्या क्या है?'),
    intro: bi('Find the rule and the next number.', 'नियम खोजो और अगली संख्या बताओ।'),
    rounds: [
      nextQuiz('square', 5, 0),
      nextQuiz('triangular', 6, 1),
      nextQuiz('cube', 5, 2),
      nextQuiz('pow2', 7, 3),
      nextQuiz('virahanka', 6, 0),
      nextQuiz('pow3', 6, 1),
    ],
  },
  {
    id: 'maths-ch1-dot-pictures',
    kind: 'quiz',
    title: bi('Numbers from dot pictures', 'बिंदु चित्रों से संख्याएँ'),
    intro: bi('Count the dots in the picture.', 'चित्र में बिंदु गिनो।'),
    rounds: [
      numQuiz(bi('How many dots are in this square?', 'इस वर्ग में कितने बिंदु हैं?'), R.square(2), [R.triangular(3), R.cube(2), 12], bi('3 rows of 3 dots make 3 × 3 = 9, a square number.', '3 पंक्तियाँ, हर में 3 बिंदु: 3 × 3 = 9, एक वर्ग संख्या।'), 0, squareDots(4 - 1)),
      numQuiz(bi('How many dots are in this square?', 'इस वर्ग में कितने बिंदु हैं?'), R.square(3), [R.triangular(3), R.cube(2), R.odd(4) + 8], bi('4 rows of 4 dots make 4 × 4 = 16.', '4 पंक्तियाँ, हर में 4 बिंदु: 4 × 4 = 16।'), 1, squareDots(4)),
      numQuiz(bi('How many dots are in this triangle?', 'इस त्रिभुज में कितने बिंदु हैं?'), R.triangular(3), [R.square(3), R.triangular(2), R.triangular(4)], bi('The rows have 1, 2, 3, 4 dots: 1 + 2 + 3 + 4 = 10.', 'पंक्तियों में 1, 2, 3, 4 बिंदु हैं: 1 + 2 + 3 + 4 = 10।'), 2, triangleDots(4)),
      numQuiz(bi('How many dots are in this triangle?', 'इस त्रिभुज में कितने बिंदु हैं?'), R.triangular(4), [R.square(4), R.triangular(3), R.triangular(5)], bi('The rows have 1, 2, 3, 4, 5 dots: the sum is 15.', 'पंक्तियों में 1, 2, 3, 4, 5 बिंदु हैं: योग 15 है।'), 3, triangleDots(5)),
      numQuiz(bi('How many dots are in this square?', 'इस वर्ग में कितने बिंदु हैं?'), R.square(4), [R.triangular(4), R.cube(2), R.square(3)], bi('5 rows of 5 dots make 25.', '5 पंक्तियाँ, हर में 5 बिंदु: 25।'), 0, squareDots(5)),
    ],
  },
  {
    id: 'maths-ch1-match-sequences',
    kind: 'match',
    title: bi('Match the sequence', 'अनुक्रम मिलाओ'),
    intro: bi('Join each name to its numbers.', 'हर नाम को उसकी संख्याओं से मिलाओ।'),
    rounds: ([
      ['odd', 'even', 'square', 'cube'],
      ['triangular', 'pow2', 'pow3', 'counting'],
      ['virahanka', 'square', 'odd', 'pow2'],
      ['cube', 'triangular', 'even', 'pow3'],
      ['counting', 'virahanka', 'square', 'cube', 'pow2'],
    ] as Name[][]).map(names => ({
      prompt: bi('Match each sequence with its first numbers.', 'हर अनुक्रम को उसकी पहली संख्याओं से मिलाओ।'),
      pairs: names.map(n => ({ left: nm(n), right: num(`${list(terms(n, 0, 5))}, ...`) })),
      why: bi('Each sequence follows its own rule.', 'हर अनुक्रम का अपना नियम होता है।'),
    })),
  },
  {
    id: 'maths-ch1-true-false',
    kind: 'true_false',
    title: bi('True or false: patterns', 'सही या गलत: पैटर्न'),
    rounds: [
      tf(bi(`1 + 3 + 5 + 7 = ${sum(terms('odd', 0, 4))}, a square number.`, `1 + 3 + 5 + 7 = ${sum(terms('odd', 0, 4))}, एक वर्ग संख्या है।`), isSquare(sum(terms('odd', 0, 4))), bi('The sum of the first 4 odd numbers is 4 × 4 = 16.', 'पहली 4 विषम संख्याओं का योग 4 × 4 = 16 है।')),
      tf(bi(`${list(terms('square', 0, 4))} are cube numbers.`, `${list(terms('square', 0, 4))} घन संख्याएँ हैं।`), isCube(R.square(1)) && isCube(R.square(2)), bi('They are square numbers. Cubes are 1, 8, 27, 64.', 'ये वर्ग संख्याएँ हैं। घन संख्याएँ 1, 8, 27, 64 हैं।')),
      tf(bi(`${list(terms('triangular', 0, 4))} are triangular numbers.`, `${list(terms('triangular', 0, 4))} त्रिभुजाकार संख्याएँ हैं।`), terms('triangular', 0, 4).every(isTriangular), bi('Each is a triangle of dots: 1, 1 + 2, 1 + 2 + 3, ...', 'हर संख्या बिंदुओं का त्रिभुज है: 1, 1 + 2, 1 + 2 + 3, ...')),
      tf(bi(`A complete graph on 5 dots has ${linesIn(5) + 2} lines.`, `5 बिंदुओं वाले संपूर्ण आलेख में ${linesIn(5) + 2} रेखाएँ होती हैं।`), false, bi(`Every dot joins 4 others: 5 × 4 ÷ 2 = ${linesIn(5)} lines.`, `हर बिंदु 4 से जुड़ता है: 5 × 4 ÷ 2 = ${linesIn(5)} रेखाएँ।`)),
      tf(bi(`Each term of 2, 4, 8, 16 is double the one before.`, '2, 4, 8, 16 में हर संख्या पिछली से दुगुनी है।'), terms('pow2', 1, 4).every((x, i, a) => i === 0 || x === 2 * a[i - 1]!), bi('These are powers of 2: multiply by 2 each time.', 'ये 2 की घातें हैं: हर बार 2 से गुणा।')),
      tf(bi(`1, 2, 3, 5, 8, 13: each number is the sum of the two before it.`, '1, 2, 3, 5, 8, 13: हर संख्या पिछली दो संख्याओं का योग है।'), terms('virahanka', 2, 4).every((x, i) => x === R.virahanka(i + 1) + R.virahanka(i)), bi('3 = 1 + 2, 5 = 2 + 3, 8 = 3 + 5. These are Virahanka numbers.', '3 = 1 + 2, 5 = 2 + 3, 8 = 3 + 5। ये विरहांक संख्याएँ हैं।')),
      tf(bi('Maths only finds patterns; it does not ask why they are there.', 'गणित केवल पैटर्न खोजता है, कारण नहीं पूछता।'), false, bi('Maths also explains why a pattern exists.', 'गणित पैटर्न के होने का कारण भी बताता है।')),
    ],
  },
  {
    id: 'maths-ch1-fill-blank',
    kind: 'fill_blank',
    title: bi('Fill in the blank', 'खाली जगह भरो'),
    rounds: [
      numFill(bi(`${list(terms('square', 0, 4))}, ___`, `${list(terms('square', 0, 4))}, ___`), R.square(4), [R.triangular(4), R.cube(3)], bi('Square numbers: 5 × 5 = 25.', 'वर्ग संख्याएँ: 5 × 5 = 25।'), 1),
      numFill(bi(`1 + 2 + 3 + 2 + 1 = ___`, `1 + 2 + 3 + 2 + 1 = ___`), sum([1, 2, 3, 2, 1]), [R.triangular(3), R.square(2), 8], bi('Adding up and down to 3 gives 3 × 3 = 9.', '3 तक ऊपर-नीचे जोड़ने पर 3 × 3 = 9 मिलता है।'), 0),
      numFill(bi('6 dots, each joined to every other, make ___ lines.', '6 बिंदुओं को आपस में जोड़ने पर ___ रेखाएँ बनती हैं।'), linesIn(6), [linesIn(5), 12, 36], bi('6 × 5 ÷ 2 = 15 lines.', '6 × 5 ÷ 2 = 15 रेखाएँ।'), 2),
      numFill(bi(`${list(terms('cube', 0, 4))}, ___`, `${list(terms('cube', 0, 4))}, ___`), R.cube(4), [R.square(4), R.triangular(4), R.cube(3) + 1], bi('Cube numbers: 5 × 5 × 5 = 125.', 'घन संख्याएँ: 5 × 5 × 5 = 125।'), 3),
      numFill(bi('A regular polygon with 7 sides has ___ corners.', '7 भुजाओं वाले सम बहुभुज में ___ कोने होते हैं।'), 7, [6, 8, 14], bi('A regular polygon has as many corners as sides.', 'सम बहुभुज में जितनी भुजाएँ, उतने कोने।'), 1),
      numFill(bi(`1, 3, 6, 10, 15, ___`, `1, 3, 6, 10, 15, ___`), R.triangular(5), [R.square(5), R.triangular(4) + 5, 20], bi('Add 6 to 15 to get the next triangular number, 21.', '15 में 6 जोड़ने पर अगली त्रिभुजाकार संख्या 21 मिलती है।'), 0),
    ],
  },
  {
    id: 'maths-ch1-order-terms',
    kind: 'order',
    title: bi('Put the numbers in order', 'संख्याओं को क्रम में रखो'),
    rounds: ([
      ['square', 5],
      ['triangular', 5],
      ['pow2', 6],
      ['virahanka', 6],
      ['cube', 4],
    ] as Array<[Name, number]>).map(([n, count]) => ({
      prompt: bi(`Arrange the first ${count} ${NAME_EN[n].toLowerCase()} in order.`, `पहली ${count} ${NAME_HI[n]} क्रम से लगाओ।`),
      items: terms(n, 0, count).map(num),
      why: bi('Each number follows the rule from the one before.', 'हर संख्या नियम से पिछली संख्या के बाद आती है।'),
    })),
  },
  {
    id: 'maths-ch1-sort-numbers',
    kind: 'sort',
    title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
    rounds: [
      { a: 'वर्ग संख्या', ae: 'Square', b: 'घन संख्या', be: 'Cube', xs: [9, 25, 49, 8, 125, 343], f: isSquare },
      { a: 'वर्ग संख्या', ae: 'Square', b: 'त्रिभुजाकार संख्या', be: 'Triangular', xs: [4, 25, 49, 3, 10, 15], f: isSquare },
      { a: 'विषम संख्या', ae: 'Odd', b: 'सम संख्या', be: 'Even', xs: [7, 11, 21, 8, 14, 30], f: (x: number) => x % 2 === 1 },
      { a: '2 की घात', ae: 'Power of 2', b: '3 की घात', be: 'Power of 3', xs: [4, 8, 32, 9, 27, 81], f: (x: number) => Number.isInteger(Math.log2(x)) },
      { a: 'त्रिभुजाकार संख्या', ae: 'Triangular', b: 'घन संख्या', be: 'Cube', xs: [6, 21, 28, 27, 125, 216], f: isTriangular },
    ].map(r => ({
      prompt: bi('Put each number in the right group.', 'हर संख्या को सही समूह में रखो।'),
      bins: [bi(r.ae, r.a), bi(r.be, r.b)],
      items: r.xs.map(x => ({ text: num(x), bin: r.f(x) ? 0 : 1 })),
      why: bi('Check each number against the rule of its sequence.', 'हर संख्या को उसके अनुक्रम के नियम से जाँचो।'),
    })),
  },
];

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 1,
  topicId: 'class6.maths.1',
  games: GAMES,
};
