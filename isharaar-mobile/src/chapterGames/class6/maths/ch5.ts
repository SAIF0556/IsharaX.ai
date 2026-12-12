/**
 * Chapter games for Class 6 Mathematics, chapter 5: Prime Time (अभाज्य समय).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch5-`.
 * Test: __tests__/chapterGames/class6/maths/ch5.test.ts.
 * Primes, factors and co-primes are computed, never typed.
 */
import { picture } from '@/chapterGames/build';
import { bi, factorsOf, gcd, isPrime, num, numFill, numQuiz, primeFactors, textQuiz, tf, times } from '@/chapterGames/class6/maths/maths-games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';

const list = (xs: readonly number[]): string => xs.join(', ');
const coprime = (a: number, b: number): boolean => gcd(a, b) === 1;
const common = (a: number, b: number): number[] => factorsOf(a).filter(f => b % f === 0);
const properSum = (n: number): number => factorsOf(n).filter(f => f !== n).reduce((s, f) => s + f, 0);
const primesBelow = (n: number): number[] => Array.from({ length: n }, (_, i) => i).filter(isPrime);
const multiples = (n: number, count: number): number[] => Array.from({ length: count }, (_, i) => n * (i + 1));

/** `rows` rows of `cols` dots: the dot picture of rows x cols. */
const dotGrid = (rows: number, cols: number) =>
  picture(d => {
    const step = Math.min(24, 240 / Math.max(cols - 1, 1));
    const x0 = 160 - ((cols - 1) * step) / 2;
    const y0 = 120 - ((rows - 1) * step) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        d.circle([x0 + c * step, y0 + r * step], 7, { fill: 'primary', dur: 0.2 });
        d.after(0.03);
      }
    }
  });

const primeQuiz = (cands: number[], pos: number) => {
  const right = cands.find(isPrime)!;
  const wrongs = cands.filter(c => c !== right);
  const first = wrongs[0]!;
  return numQuiz(
    bi('Which of these is a prime number?', 'इनमें से कौन-सी अभाज्य संख्या है?'),
    right,
    wrongs,
    bi(`${right} has only 1 and ${right} as factors. ${first} = ${times(primeFactors(first))}.`, `${right} के केवल दो गुणनखंड हैं: 1 और ${right}। ${first} = ${times(primeFactors(first))}।`),
    pos,
  );
};

const GAMES: ChapterGame[] = [
  {
    id: 'maths-ch5-prime-quiz',
    kind: 'quiz',
    title: bi('Prime or not?', 'अभाज्य या नहीं?'),
    intro: bi('A prime number has exactly two factors.', 'अभाज्य संख्या के ठीक दो गुणनखंड होते हैं।'),
    rounds: [
      primeQuiz([21, 27, 29, 33], 0),
      primeQuiz([49, 51, 53, 57], 1),
      primeQuiz([77, 87, 91, 89], 2),
      primeQuiz([39, 41, 45, 63], 3),
      primeQuiz([69, 71, 75, 85], 1),
    ],
  },
  {
    id: 'maths-ch5-factors-quiz',
    kind: 'quiz',
    title: bi('Factors and multiples', 'गुणनखंड और गुणज'),
    rounds: [
      numQuiz(bi('How many factors does 12 have?', '12 के कितने गुणनखंड हैं?'), factorsOf(12).length, [4, 5, 8], bi(`The factors are ${list(factorsOf(12))}.`, `गुणनखंड हैं ${list(factorsOf(12))}।`), 0),
      numQuiz(bi('How many common factors do 12 and 18 have?', '12 और 18 के कितने उभयनिष्ठ गुणनखंड हैं?'), common(12, 18).length, [2, 3, 6], bi(`They share ${list(common(12, 18))}.`, `इनमें उभयनिष्ठ हैं ${list(common(12, 18))}।`), 1),
      numQuiz(bi('Add the factors of 6 except 6 itself.', '6 के गुणनखंडों का योग (6 को छोड़कर) कितना है?'), properSum(6), [5, 7, 12], bi(`${factorsOf(6).filter(f => f !== 6).join(' + ')} = 6, so 6 is a perfect number.`, `${factorsOf(6).filter(f => f !== 6).join(' + ')} = 6, इसलिए 6 संपूर्ण संख्या है।`), 2),
      numQuiz(bi('Which number is perfect: it equals the sum of its other factors?', 'कौन-सी संख्या संपूर्ण है: वह अपने अन्य गुणनखंडों के योग के बराबर है?'), 28, [12, 20, 24], bi(`${factorsOf(28).filter(f => f !== 28).join(' + ')} = ${properSum(28)}.`, `${factorsOf(28).filter(f => f !== 28).join(' + ')} = ${properSum(28)}।`), 3),
      numQuiz(bi('How many primes are below 20?', '20 से कम कितनी अभाज्य संख्याएँ हैं?'), primesBelow(20).length, [6, 7, 9], bi(`They are ${list(primesBelow(20))}.`, `वे हैं ${list(primesBelow(20))}।`), 0),
      numQuiz(bi('What is the only even prime number?', 'एकमात्र सम अभाज्य संख्या कौन-सी है?'), 2, [4, 1, 3], bi('Every other even number has 2 as a factor too.', 'बाकी हर सम संख्या का एक गुणनखंड 2 भी होता है।'), 1),
    ],
  },
  {
    id: 'maths-ch5-dot-rectangles',
    kind: 'quiz',
    title: bi('Dot rectangles', 'बिंदुओं के आयत'),
    intro: bi('A number makes a rectangle of dots.', 'संख्या से बिंदुओं का आयत बनता है।'),
    rounds: [
      numQuiz(bi('How many dots are there?', 'कुल कितने बिंदु हैं?'), 3 * 4, [7, 10, 14], bi('3 rows of 4 make 3 × 4 = 12.', '3 पंक्तियाँ, हर में 4: 3 × 4 = 12।'), 0, dotGrid(3, 4)),
      numQuiz(bi('How many dots are there?', 'कुल कितने बिंदु हैं?'), 2 * 7, [9, 12, 16], bi('2 rows of 7 make 2 × 7 = 14.', '2 पंक्तियाँ, हर में 7: 2 × 7 = 14।'), 1, dotGrid(2, 7)),
      numQuiz(bi('How many dots are there?', 'कुल कितने बिंदु हैं?'), 3 * 5, [8, 12, 18], bi('3 rows of 5 make 3 × 5 = 15.', '3 पंक्तियाँ, हर में 5: 3 × 5 = 15।'), 2, dotGrid(3, 5)),
      textQuiz(bi('13 dots fit only in one row. What kind of number is 13?', '13 बिंदु केवल एक पंक्ति में सजते हैं। 13 कैसी संख्या है?'), bi('Prime', 'अभाज्य'), [bi('Composite', 'भाज्य'), bi('Perfect', 'संपूर्ण')], bi('A prime has only the one-row rectangle 1 × 13.', 'अभाज्य संख्या का केवल एक पंक्ति वाला आयत बनता है: 1 × 13।'), 3, dotGrid(1, 13)),
      numQuiz(bi('How many dots are there?', 'कुल कितने बिंदु हैं?'), 4 * 4, [8, 12, 20], bi('4 rows of 4 make 4 × 4 = 16.', '4 पंक्तियाँ, हर में 4: 4 × 4 = 16।'), 0, dotGrid(4, 4)),
    ],
  },
  {
    id: 'maths-ch5-true-false',
    kind: 'true_false',
    title: bi('True or false: primes', 'सही या गलत: अभाज्य संख्याएँ'),
    rounds: [
      tf(bi('1 is a prime number.', '1 एक अभाज्य संख्या है।'), isPrime(1), bi('1 has only one factor, so it is neither prime nor composite.', '1 का केवल एक गुणनखंड है, इसलिए वह न अभाज्य है न भाज्य।')),
      tf(bi('2 is a prime number.', '2 एक अभाज्य संख्या है।'), isPrime(2), bi('2 has exactly two factors: 1 and 2.', '2 के ठीक दो गुणनखंड हैं: 1 और 2।')),
      tf(bi(`91 is a prime number.`, '91 एक अभाज्य संख्या है।'), isPrime(91), bi(`91 = ${times(primeFactors(91))}.`, `91 = ${times(primeFactors(91))}।`)),
      tf(bi(`${8} and ${15} are co-prime.`, `${8} और ${15} सह-अभाज्य हैं।`), coprime(8, 15), bi('Their only common factor is 1.', 'इनका केवल एक उभयनिष्ठ गुणनखंड 1 है।')),
      tf(bi(`${6} and ${9} are co-prime.`, `${6} और ${9} सह-अभाज्य हैं।`), coprime(6, 9), bi('Both have 3 as a factor.', 'दोनों का एक गुणनखंड 3 है।')),
      tf(bi(`${4620} is divisible by 4.`, `${4620} संख्या 4 से विभाज्य है।`), 4620 % 4 === 0, bi('The last two digits, 20, are divisible by 4.', 'अंतिम दो अंक 20, 4 से विभाज्य हैं।')),
      tf(bi(`${2374} is divisible by 4.`, `${2374} संख्या 4 से विभाज्य है।`), 2374 % 4 === 0, bi('74 is not divisible by 4.', '74, 4 से विभाज्य नहीं है।')),
    ],
  },
  {
    id: 'maths-ch5-fill-blank',
    kind: 'fill_blank',
    title: bi('Fill in the blank', 'खाली जगह भरो'),
    rounds: [
      numFill(bi(`${36} = 2 × 2 × 3 × ___`, `${36} = 2 × 2 × 3 × ___`), primeFactors(36).at(-1)!, [2, 6, 9], bi('36 = 2 × 2 × 3 × 3.', '36 = 2 × 2 × 3 × 3।'), 0),
      numFill(bi(`${60} = 2 × 2 × 3 × ___`, `${60} = 2 × 2 × 3 × ___`), primeFactors(60).at(-1)!, [2, 3, 15], bi('60 = 2 × 2 × 3 × 5.', '60 = 2 × 2 × 3 × 5।'), 1),
      numFill(bi('___ and 14 are co-prime.', '___ और 14 सह-अभाज्य हैं।'), [9, 15, 21, 28].find(x => coprime(x, 14))!, [21, 28, 49], bi('15 and 14 share only the factor 1.', '15 और 14 का उभयनिष्ठ गुणनखंड केवल 1 है।'), 2),
      numFill(bi('A number is divisible by 8 if its last ___ digits are.', 'कोई संख्या 8 से विभाज्य है यदि उसके अंतिम ___ अंक हों।'), 3, [1, 2, 4], bi('Check the last three digits for 8.', '8 के लिए अंतिम तीन अंक जाँचो।'), 3),
      numFill(bi('A number is divisible by 4 if its last ___ digits are.', 'कोई संख्या 4 से विभाज्य है यदि उसके अंतिम ___ अंक हों।'), 2, [1, 3, 4], bi('Check the last two digits for 4.', '4 के लिए अंतिम दो अंक जाँचो।'), 1),
      numFill(bi('The smallest prime number is ___.', 'सबसे छोटी अभाज्य संख्या ___ है।'), primesBelow(10)[0]!, [1, 3, 5], bi('1 is not prime; 2 is the first prime.', '1 अभाज्य नहीं है; पहली अभाज्य संख्या 2 है।'), 0),
    ],
  },
  {
    id: 'maths-ch5-match-factorisation',
    kind: 'match',
    title: bi('Prime factorisation', 'अभाज्य गुणनखंडन'),
    intro: bi('Match each number to its prime factors.', 'हर संख्या को उसके अभाज्य गुणनखंडों से मिलाओ।'),
    rounds: [
      [12, 18, 20, 30],
      [24, 28, 45, 50],
      [36, 42, 63, 75],
      [16, 27, 44, 70],
      [32, 54, 66, 90, 100],
    ].map(ns => ({
      prompt: bi('Match the number to its prime factors.', 'संख्या को उसके अभाज्य गुणनखंडों से मिलाओ।'),
      pairs: ns.map(n => ({ left: num(n), right: num(times(primeFactors(n))) })),
      why: bi('Keep dividing by primes until only primes are left.', 'अभाज्य संख्याओं से तब तक भाग दो जब तक केवल अभाज्य बचें।'),
    })),
  },
  {
    id: 'maths-ch5-sort',
    kind: 'sort',
    title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
    rounds: [
      { xs: [11, 13, 17, 21, 25, 27], a: bi('Prime', 'अभाज्य'), b: bi('Composite', 'भाज्य'), f: isPrime },
      { xs: [19, 23, 29, 33, 39, 49], a: bi('Prime', 'अभाज्य'), b: bi('Composite', 'भाज्य'), f: isPrime },
      { xs: [31, 37, 41, 51, 57, 91], a: bi('Prime', 'अभाज्य'), b: bi('Composite', 'भाज्य'), f: isPrime },
      { xs: [40, 55, 70, 42, 63, 98], a: bi('Divisible by 5', '5 से विभाज्य'), b: bi('Not divisible by 5', '5 से विभाज्य नहीं'), f: (x: number) => x % 5 === 0 },
      { xs: [16, 124, 38, 52, 90, 200], a: bi('Divisible by 4', '4 से विभाज्य'), b: bi('Not divisible by 4', '4 से विभाज्य नहीं'), f: (x: number) => x % 4 === 0 },
    ].map(r => ({
      prompt: bi('Put each number in the right group.', 'हर संख्या को सही समूह में रखो।'),
      bins: [r.a, r.b],
      items: r.xs.map(x => ({ text: num(x), bin: r.f(x) ? 0 : 1 })),
      why: bi('Test each number with its factors or rule.', 'हर संख्या को उसके गुणनखंडों या नियम से जाँचो।'),
    })),
  },
  {
    id: 'maths-ch5-order',
    kind: 'order',
    title: bi('Put in order', 'क्रम में लगाओ'),
    rounds: [
      { prompt: bi('Arrange these primes from the smallest.', 'इन अभाज्य संख्याओं को छोटी से बड़ी लगाओ।'), items: primesBelow(30).slice(4, 9).map(num), why: bi('Check each is prime and list them in order.', 'हर संख्या अभाज्य है; उन्हें क्रम में लगाओ।') },
      { prompt: bi('Arrange the multiples of 7 from the smallest.', '7 के गुणज छोटे से बड़े लगाओ।'), items: multiples(7, 5).map(num), why: bi('Add 7 each time.', 'हर बार 7 जोड़ो।') },
      { prompt: bi('Arrange the factors of 20 from the smallest.', '20 के गुणनखंड छोटे से बड़े लगाओ।'), items: factorsOf(20).map(num), why: bi(`The factors of 20 are ${list(factorsOf(20))}.`, `20 के गुणनखंड हैं ${list(factorsOf(20))}।`) },
      {
        prompt: bi('Put the steps of the Sieve of Eratosthenes in order.', 'इराटोस्थेनीस की छलनी के चरण क्रम में रखो।'),
        items: [bi('Cross out 1', '1 को काटो'), bi('Circle 2 and cross out its multiples', '2 पर घेरा, उसके गुणज काटो'), bi('Circle 3 and cross out its multiples', '3 पर घेरा, उसके गुणज काटो'), bi('Keep going; circled numbers are prime', 'आगे बढ़ो; घेरी संख्याएँ अभाज्य हैं')],
        why: bi('Start with 1, then the smallest unmarked number each time.', '1 से शुरू करो, फिर हर बार सबसे छोटी बिना चिह्न की संख्या लो।'),
      },
      { prompt: bi('Arrange the prime factors of 90 from the smallest.', '90 के अभाज्य गुणनखंड छोटे से बड़े लगाओ।'), items: [...new Set(primeFactors(90))].map(num), why: bi('90 = 2 × 3 × 3 × 5.', '90 = 2 × 3 × 3 × 5।') },
    ],
  },
];

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 5,
  topicId: 'class6.maths.5',
  games: GAMES,
};
