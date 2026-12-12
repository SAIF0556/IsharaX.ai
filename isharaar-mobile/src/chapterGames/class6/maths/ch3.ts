/**
 * Chapter games for Class 6 Mathematics, chapter 3: Number Play (संख्याओं का खेल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch3-`.
 * Test: __tests__/chapterGames/class6/maths/ch3.test.ts.
 * Palindromes, Kaprekar steps and Collatz steps are computed with the same helpers the lessons use.
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, placed, tf } from '@/chapterGames/class6/maths/maths-games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { clockText, collatz, collatzNext, digitSum, gridSupercells, isPalindrome, kaprekarChain, largestSmallest, nextPalindromeTime, reverse, reverseAddChain, rowSupercells } from '@/lineart/gen/numberplay';

const digitsOfNum = (n: number): number[] => String(n).split('').map(Number);
const kaprekar = (n: number) => {
  const { largest, smallest } = largestSmallest(digitsOfNum(n));
  return { a: largest, b: smallest, c: largest - smallest };
};

/** A number line with a dot at `at` between `lo` and `hi`, to round or estimate. */
const lineScene = (lo: number, hi: number, at: number) =>
  picture(d => {
    d.line([40, 120], [280, 120], { dur: 0.6 });
    const x = (v: number) => 40 + ((v - lo) / (hi - lo)) * 240;
    [lo, (lo + hi) / 2, hi].forEach(v => {
      d.line([x(v), 112], [x(v), 128], { dur: 0.2 });
      d.text([x(v), 150], String(v), { size: 14 });
    });
    d.circle([x(at), 120], 6, { fill: 'accent', dur: 0.4 });
    d.text([x(at), 98], String(at), { size: 14, role: 'accent' });
  });


/** A row of cells with numbers, to look for supercells. */
const rowScene = (row: readonly number[]) =>
  picture(d => {
    const w = Math.min(36, 280 / row.length);
    const x0 = 160 - (w * row.length) / 2;
    row.forEach((v, i) => {
      d.rect([x0 + i * w, 90], [x0 + (i + 1) * w, 126], { dur: 0.2 });
      d.text([x0 + (i + 0.5) * w, 113], String(v), { size: 12 });
    });
  });

/** A grid of cells with numbers. */
const gridScene = (grid: ReadonlyArray<readonly number[]>) =>
  picture(d => {
    grid.forEach((row, r) =>
      row.forEach((v, c) => {
        d.rect([100 + c * 40, 50 + r * 40], [140 + c * 40, 90 + r * 40], { dur: 0.2 });
        d.text([120 + c * 40, 75 + r * 40], String(v), { size: 14 });
      }),
    );
  });

const ROW_A = [34, 71, 52, 68, 40, 90, 12];
const ROW_B = [15, 9, 22, 22, 7, 31];
const ROW_C = [5, 18, 6, 25, 11, 13, 4, 20];
const GRID = [
  [5, 9, 2],
  [7, 3, 8],
  [1, 6, 4],
];
const supersOf = (row: readonly number[]): number[] => rowSupercells(row).map(i => row[i] ?? 0);
const showList = (xs: readonly number[]) => xs.join(', ');
const timeOpts = (correct: string, wrongs: string[], pos: number) => placed(bi(correct, correct), wrongs.map(w => bi(w, w)), pos);
const fillTime = (from: [number, number], wrongs: string[], pos: number) => {
  const n = nextPalindromeTime(from);
  const t = clockText(n.time);
  return {
    sentence: bi(`After ${clockText(from)}, the next time that reads the same both ways is ___.`, `${clockText(from)} के बाद अगला पैलिंड्रोम समय ___ है।`),
    ...timeOpts(t, wrongs, pos),
    why: bi(`It comes ${n.minutes} minutes later, at ${t}.`, `यह ${n.minutes} मिनट बाद ${t} बजे आता है।`),
  };
};
const NL_SETS = [
  [2180, 2754, 5030],
  [3499, 6501, 8200, 9590],
  [1260, 4730, 7050],
  [1499, 2501, 6800],
  [3040, 5960, 8510, 9720],
];
const nearest1000 = (v: number) => Math.round(v / 1000) * 1000;
const fmt = (v: number) => String(v);

const KAP_START = 3524;
const k1 = kaprekar(KAP_START);
const k2 = kaprekar(k1.c);
const k3 = kaprekar(k2.c);

const GAMES: ChapterGame[] = [
  {
    id: 'maths-ch3-kaprekar',
    kind: 'quiz',
    title: bi('Kaprekar steps', 'कापरेकर के चरण'),
    intro: bi('Biggest number minus smallest number, again and again.', 'सबसे बड़ी संख्या में से सबसे छोटी घटाओ, बार-बार।'),
    rounds: [
      numQuiz(bi(`Digits of ${KAP_START}: the biggest number you can make?`, `${KAP_START} के अंकों से बनी सबसे बड़ी संख्या कौन-सी है?`), k1.a, [k1.b, KAP_START, 5342], bi('Arrange the digits from big to small.', 'अंकों को बड़े से छोटे क्रम में लगाओ।'), 0),
      numQuiz(bi(`Digits of ${KAP_START}: the smallest number you can make?`, `${KAP_START} के अंकों से बनी सबसे छोटी संख्या कौन-सी है?`), k1.b, [k1.a, 2354 + 1, 2435], bi('Arrange the digits from small to big.', 'अंकों को छोटे से बड़े क्रम में लगाओ।'), 1),
      numQuiz(bi(`${k1.a} - ${k1.b} = ?`, `${k1.a} - ${k1.b} = ?`), k1.c, [k1.c + 100, k1.c - 90, k1.a - 100], bi(`${k1.a} - ${k1.b} = ${k1.c}.`, `${k1.a} - ${k1.b} = ${k1.c}।`), 2),
      numQuiz(bi(`Next step from ${k1.c}: biggest - smallest = ?`, `${k1.c} से अगला चरण: सबसे बड़ी - सबसे छोटी = ?`), k2.c, [k2.a, k2.b, k2.c + 90], bi(`${k2.a} - ${k2.b} = ${k2.c}.`, `${k2.a} - ${k2.b} = ${k2.c}।`), 3),
      numQuiz(bi(`Next step from ${k2.c}: biggest - smallest = ?`, `${k2.c} से अगला चरण: सबसे बड़ी - सबसे छोटी = ?`), k3.c, [k3.a, k3.b, 4176], bi(`${k3.a} - ${k3.b} = ${k3.c}, Kaprekar's number.`, `${k3.a} - ${k3.b} = ${k3.c}, कापरेकर की संख्या।`), 1),
      numQuiz(bi('Which number comes back again and again at the end?', 'अंत में कौन-सी संख्या बार-बार लौटकर आती है?'), kaprekarChain(6382).at(-1)!.c, [1089, 4176, 9999], bi('From 4-digit numbers we reach 6174 and then stay there.', 'चार अंकों की संख्याओं से हम 6174 पर पहुँचते हैं और वहीं रहते हैं।'), 2),
    ],
  },
  {
    id: 'maths-ch3-palindromes',
    kind: 'true_false',
    title: bi('True or false: palindromes', 'सही या गलत: पैलिंड्रोम'),
    intro: bi('A palindrome reads the same both ways.', 'पैलिंड्रोम दोनों ओर से एक जैसा पढ़ा जाता है।'),
    rounds: [
      tf(bi('848 is a palindrome.', '848 एक पैलिंड्रोम संख्या है।'), isPalindrome(848), bi('848 reads the same from both ends.', '848 दोनों ओर से एक जैसा पढ़ा जाता है।')),
      tf(bi('1231 is a palindrome.', '1231 एक पैलिंड्रोम संख्या है।'), isPalindrome(1231), bi('Backwards it reads 1321, which is different.', 'उल्टा पढ़ने पर 1321 बनता है, जो अलग है।')),
      tf(bi(`${34} + ${reverse(34)} = ${34 + reverse(34)} is a palindrome.`, `${34} + ${reverse(34)} = ${34 + reverse(34)} पैलिंड्रोम है।`), isPalindrome(34 + reverse(34)), bi('77 reads the same both ways.', '77 दोनों ओर से एक जैसा है।')),
      tf(bi(`${48} + ${reverse(48)} = ${48 + reverse(48)} is a palindrome.`, `${48} + ${reverse(48)} = ${48 + reverse(48)} पैलिंड्रोम है।`), isPalindrome(48 + reverse(48)), bi('132 is not a palindrome. Reverse and add again: 132 + 231 = 363.', '132 पैलिंड्रोम नहीं है। फिर उलटकर जोड़ो: 132 + 231 = 363।')),
      tf(bi('Every 1-digit number is a palindrome.', 'हर एक अंक की संख्या पैलिंड्रोम होती है।'), [1, 2, 3, 4, 5, 6, 7, 8, 9].every(isPalindrome), bi('One digit reads the same both ways.', 'एक अंक दोनों ओर से एक जैसा ही होता है।')),
      tf(bi('1001 is not a palindrome.', '1001 पैलिंड्रोम नहीं है।'), !isPalindrome(1001), bi('1001 reads 1001 backwards, so it is a palindrome.', '1001 उल्टा पढ़ने पर भी 1001 है, इसलिए यह पैलिंड्रोम है।')),
    ],
  },
  {
    id: 'maths-ch3-reverse-add',
    kind: 'quiz',
    title: bi('Reverse and add', 'उलटो और जोड़ो'),
    intro: bi('Add the number to its reverse.', 'संख्या में उसकी उलटी संख्या जोड़ो।'),
    rounds: [
      numQuiz(bi(`Reverse of ${57} is?`, `${57} की उलटी संख्या कौन-सी है?`), reverse(57), [57, 75 + 10, 77], bi('Write the digits the other way round.', 'अंकों को उलटे क्रम में लिखो।'), 0),
      numQuiz(bi(`${57} + ${reverse(57)} = ?`, `${57} + ${reverse(57)} = ?`), 57 + reverse(57), [57 + reverse(57) + 11, 121, 142], bi(`${57} + ${reverse(57)} = ${57 + reverse(57)}.`, `${57} + ${reverse(57)} = ${57 + reverse(57)}।`), 1),
      numQuiz(bi(`${132} + ${reverse(132)} = ?`, `${132} + ${reverse(132)} = ?`), 132 + reverse(132), [363 + 11, 264, 484], bi('132 + 231 = 363, a palindrome.', '132 + 231 = 363, पैलिंड्रोम।'), 2),
      numQuiz(bi(`After how many "reverse and add" steps does 48 become a palindrome?`, `48 कितने "उलटो और जोड़ो" चरणों में पैलिंड्रोम बनती है?`), reverseAddChain(48).length, [1, 3, 4], bi('48 → 132 → 363: two steps.', '48 → 132 → 363: दो चरण।'), 3),
      numQuiz(bi(`${29} + ${reverse(29)} = ?`, `${29} + ${reverse(29)} = ?`), 29 + reverse(29), [111, 131, 101], bi('29 + 92 = 121, a palindrome.', '29 + 92 = 121, पैलिंड्रोम।'), 0),
    ],
  },
  {
    id: 'maths-ch3-collatz',
    kind: 'fill_blank',
    title: bi('Collatz rule', 'कोलाट्ज़ नियम'),
    intro: bi('Even: halve it. Odd: multiply by 3 and add 1.', 'सम हो तो आधा करो। विषम हो तो 3 से गुणा करके 1 जोड़ो।'),
    rounds: [
      numFill(bi(`After ${7} the next number is ___.`, `${7} के बाद अगली संख्या ___ है।`), collatzNext(7), [7 / 2 + 0.5 + 1, 14, 8], bi('7 is odd: 3 × 7 + 1 = 22.', '7 विषम है: 3 × 7 + 1 = 22।'), 0),
      numFill(bi(`After ${22} the next number is ___.`, `${22} के बाद अगली संख्या ___ है।`), collatzNext(22), [67, 23, 44], bi('22 is even: half of 22 is 11.', '22 सम है: 22 का आधा 11 है।'), 1),
      numFill(bi(`After ${11} the next number is ___.`, `${11} के बाद अगली संख्या ___ है।`), collatzNext(11), [12, 5, 34 - 1], bi('11 is odd: 3 × 11 + 1 = 34.', '11 विषम है: 3 × 11 + 1 = 34।'), 2),
      numFill(bi(`After ${16} the next number is ___.`, `${16} के बाद अगली संख्या ___ है।`), collatzNext(16), [49, 17, 4], bi('16 is even: half of 16 is 8.', '16 सम है: 16 का आधा 8 है।'), 3),
      numFill(bi(`Starting at ${6}, the numbers reach ___ at the end.`, `${6} से शुरू करने पर अंत में ___ आता है।`), collatz(6).at(-1)!, [2, 4, 3], bi('Every start we tried reaches 1. Nobody has proved it for all numbers.', 'जितनी संख्याएँ आजमाईं, सब 1 पर पहुँचीं। सबके लिए यह अभी सिद्ध नहीं हुआ।'), 1),
    ],
  },
  {
    id: 'maths-ch3-order-chains',
    kind: 'order',
    title: bi('Put the chain in order', 'श्रृंखला क्रम में लगाओ'),
    rounds: [
      { prompt: bi('Collatz chain from 3: put the numbers in order.', '3 से कोलाट्ज़ श्रृंखला: संख्याएँ क्रम में रखो।'), items: collatz(3).slice(0, 6).map(num), why: bi('Odd: 3n + 1. Even: half.', 'विषम: 3n + 1। सम: आधा।') },
      { prompt: bi('Collatz chain from 5: put the numbers in order.', '5 से कोलाट्ज़ श्रृंखला: संख्याएँ क्रम में रखो।'), items: collatz(5).map(num), why: bi('16 → 8 → 4 → 2 → 1.', '16 → 8 → 4 → 2 → 1।') },
      { prompt: bi(`Kaprekar steps from ${KAP_START}: put them in order.`, `${KAP_START} से कापरेकर के चरण: क्रम में रखो।`), items: [KAP_START, k1.c, k2.c, k3.c].map(num), why: bi('Each result is the start of the next step.', 'हर परिणाम अगले चरण की शुरुआत है।') },
      { prompt: bi('Reverse and add from 48: put the sums in order.', '48 से उलटो और जोड़ो: योग क्रम में रखो।'), items: [48, ...reverseAddChain(48)].map(num), why: bi('48 + 84 = 132, then 132 + 231 = 363.', '48 + 84 = 132, फिर 132 + 231 = 363।') },
      { prompt: bi('Arrange the palindromes from the smallest.', 'पैलिंड्रोम संख्याएँ सबसे छोटी से लगाओ।'), items: [66, 121, 575, 797, 1111].map(num), why: bi('All of these read the same both ways.', 'ये सब दोनों ओर से एक जैसी पढ़ी जाती हैं।') },
    ],
  },
  {
    id: 'maths-ch3-sort',
    kind: 'sort',
    title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
    rounds: [
      { xs: [121, 575, 1111, 123, 4321, 6174], a: bi('Palindrome', 'पैलिंड्रोम'), b: bi('Not a palindrome', 'पैलिंड्रोम नहीं'), f: isPalindrome },
      { xs: [66, 232, 797, 98, 1234, 505], a: bi('Palindrome', 'पैलिंड्रोम'), b: bi('Not a palindrome', 'पैलिंड्रोम नहीं'), f: isPalindrome },
      { xs: [8, 22, 40, 7, 11, 25], a: bi('Collatz: halve', 'कोलाट्ज़: आधा करो'), b: bi('Collatz: 3n + 1', 'कोलाट्ज़: 3n + 1'), f: (x: number) => x % 2 === 0 },
      { xs: [12, 3, 21, 30, 13, 25], a: bi('Digit sum is 3', 'अंकों का योग 3'), b: bi('Other digit sum', 'अंकों का योग कुछ और'), f: (x: number) => digitSum(x) === 3 },
      { xs: [454, 909, 2002, 450, 91, 1200], a: bi('Palindrome', 'पैलिंड्रोम'), b: bi('Not a palindrome', 'पैलिंड्रोम नहीं'), f: isPalindrome },
    ].map(r => ({
      prompt: bi('Put each number in the right group.', 'हर संख्या को सही समूह में रखो।'),
      bins: [r.a, r.b],
      items: r.xs.map(x => ({ text: num(x), bin: r.f(x) ? 0 : 1 })),
      why: bi('Check each number against the rule.', 'हर संख्या को नियम से जाँचो।'),
    })),
  },
  {
    id: 'maths-ch3-estimate',
    kind: 'quiz',
    title: bi('Estimate it', 'आकलन करो'),
    intro: bi('Find a number that is close enough.', 'पास की संख्या का अंदाज़ा लगाओ।'),
    rounds: [
      numQuiz(bi('Which number is the best estimate of 48 + 52?', '48 + 52 का सबसे अच्छा आकलन कौन-सा है?'), 100, [50, 90, 200], bi('48 is close to 50 and 52 is close to 50: 50 + 50 = 100.', '48, 50 के पास है और 52 भी 50 के पास है: 50 + 50 = 100।'), 0),
      numQuiz(bi('The dot is nearest to which tens number?', 'बिंदु किस दहाई संख्या के सबसे पास है?'), 30, [20, 40, 50], bi('27 is closer to 30 than to 20.', '27, 20 की तुलना में 30 के अधिक पास है।'), 1, lineScene(20, 40, 27)),
      numQuiz(bi('The dot is nearest to which hundreds number?', 'बिंदु किस सैकड़े की संख्या के सबसे पास है?'), 300, [200, 400, 250], bi('260 is closer to 300 than to 200.', '260, 200 की तुलना में 300 के अधिक पास है।'), 2, lineScene(200, 400, 260)),
      numQuiz(bi('Best estimate of 99 × 2?', '99 × 2 का सबसे अच्छा आकलन?'), 200, [100, 20, 2000], bi('99 is close to 100, and 100 × 2 = 200.', '99, 100 के पास है, और 100 × 2 = 200।'), 3),
      numQuiz(bi('Best estimate of 301 - 98?', '301 - 98 का सबसे अच्छा आकलन?'), 200, [100, 400, 300], bi('300 - 100 = 200.', '300 - 100 = 200।'), 0),
    ],
  },
  {
    id: 'maths-ch3-supercells',
    kind: 'quiz',
    title: bi('Find the supercells', 'महाकोष्ठ खोजो'),
    intro: bi('A supercell is bigger than every cell next to it.', 'महाकोष्ठ अपने सभी संलग्न कोष्ठों से बड़ा होता है।'),
    rounds: [
      numQuiz(bi('How many supercells are in this row?', 'इस पंक्ति में कितने महाकोष्ठ हैं?'), supersOf(ROW_A).length, [1, 2, 4], bi(`${showList(supersOf(ROW_A))} are bigger than their neighbours.`, `${showList(supersOf(ROW_A))} अपने संलग्न कोष्ठों से बड़े हैं।`), 0, rowScene(ROW_A)),
      numQuiz(bi('Which number in this row is a supercell?', 'इस पंक्ति में कौन-सी संख्या महाकोष्ठ है?'), 90, [34, 52, 40], bi('90 is bigger than 40 and 12.', '90, 40 और 12 से बड़ी है।'), 1, rowScene(ROW_A)),
      numQuiz(bi('Which of these is NOT a supercell?', 'इनमें कौन-सा महाकोष्ठ नहीं है?'), 52, [71, 68, 90], bi('52 has 71 next to it, which is bigger.', '52 के पास 71 है, जो बड़ी है।'), 2, rowScene(ROW_A)),
      numQuiz(bi('How many supercells are in this row?', 'इस पंक्ति में कितने महाकोष्ठ हैं?'), supersOf(ROW_C).length, [2, 4, 5], bi(`${showList(supersOf(ROW_C))} are supercells.`, `${showList(supersOf(ROW_C))} महाकोष्ठ हैं।`), 3, rowScene(ROW_C)),
      numQuiz(bi('How many supercells are in this table?', 'इस सारणी में कितने महाकोष्ठ हैं?'), gridSupercells(GRID).length, [2, 3, 5], bi('Compare each cell with the cells above, below, left and right.', 'हर कोष्ठ की तुलना ऊपर, नीचे, बाएँ और दाएँ के कोष्ठों से करो।'), 1, gridScene(GRID)),
      numQuiz(bi('Which number in this table is NOT a supercell?', 'इस सारणी में कौन-सी संख्या महाकोष्ठ नहीं है?'), 5, [9, 7, 8], bi('5 has 9 and 7 next to it, both bigger.', '5 के पास 9 और 7 हैं, दोनों बड़ी हैं।'), 2, gridScene(GRID)),
    ],
  },
  {
    id: 'maths-ch3-supercell-tf',
    kind: 'true_false',
    title: bi('True or false: supercells', 'सही या गलत: महाकोष्ठ'),
    rounds: [
      tf(bi(`In the row ${showList(ROW_B)}, 31 is a supercell.`, `पंक्ति ${showList(ROW_B)} में 31 महाकोष्ठ है।`), supersOf(ROW_B).includes(31), bi('31 is bigger than its only neighbour, 7.', '31 अपने एकमात्र संलग्न कोष्ठ 7 से बड़ा है।')),
      tf(bi(`In the row ${showList(ROW_B)}, 22 is a supercell.`, `पंक्ति ${showList(ROW_B)} में 22 महाकोष्ठ है।`), supersOf(ROW_B).includes(22), bi('The two 22s are equal, so neither is bigger than its neighbour.', 'दोनों 22 बराबर हैं, इसलिए कोई भी अपने संलग्न कोष्ठ से बड़ा नहीं है।')),
      tf(bi('The biggest number in a table is always a supercell.', 'सारणी की सबसे बड़ी संख्या हमेशा महाकोष्ठ होती है।'), supersOf(ROW_A).includes(Math.max(...ROW_A)), bi('It is bigger than all the numbers, so also than its neighbours.', 'वह सभी संख्याओं से बड़ी है, इसलिए अपने संलग्न कोष्ठों से भी बड़ी है।')),
      tf(bi('A cell at the end of a row can be a supercell.', 'पंक्ति के सिरे का कोष्ठ महाकोष्ठ हो सकता है।'), supersOf(ROW_B).includes(ROW_B[ROW_B.length - 1] ?? 0), bi('An end cell has fewer neighbours; 31 is one.', 'सिरे के कोष्ठ का संलग्न कोष्ठ कम होता है; 31 इसका उदाहरण है।')),
      tf(bi('Two cells side by side can both be supercells.', 'दो पास-पास के कोष्ठ दोनों महाकोष्ठ हो सकते हैं।'), rowSupercells(ROW_A).some(i => rowSupercells(ROW_A).includes(i + 1)), bi('If one is bigger than the other, the smaller cannot be a supercell.', 'एक दूसरे से बड़ा हो तो छोटा महाकोष्ठ नहीं हो सकता।')),
    ],
  },
  {
    id: 'maths-ch3-number-line',
    kind: 'match',
    title: bi('Nearest thousand on the line', 'संख्या रेखा पर निकटतम हज़ार'),
    intro: bi('Match each number with the thousand it is nearest to.', 'हर संख्या को उसके निकटतम हज़ार से मिलाओ।'),
    rounds: NL_SETS.map(set => ({
      prompt: bi('Match the number with the thousand nearest to it.', 'संख्या को उसके निकटतम हज़ार से मिलाओ।'),
      pairs: set.map(v => ({ left: num(fmt(v)), right: num(fmt(nearest1000(v))) })),
      why: bi('Find the two thousands around the number and pick the nearer one.', 'संख्या के दोनों ओर के हज़ार देखो और जो पास हो उसे चुनो।'),
    })),
  },
  {
    id: 'maths-ch3-line-order',
    kind: 'order',
    title: bi('Order on the number line', 'संख्या रेखा पर क्रम'),
    rounds: [
      { prompt: bi('Place these from left to right on the number line.', 'इन्हें संख्या रेखा पर बाएँ से दाएँ क्रम में रखो।'), items: [2180, 2754, 5030, 5300, 9590, 9950].map(num), why: bi('Numbers to the right are bigger.', 'दाईं ओर की संख्याएँ बड़ी होती हैं।') },
      { prompt: bi('Same digits, different places: from the smallest.', 'अंक वही, स्थान अलग: सबसे छोटी से लगाओ।'), items: [5003, 5030, 5300, 5333].map(num), why: bi('Compare from the thousands place.', 'हज़ार के स्थान से तुलना करो।') },
      { prompt: bi('Put these in order from the smallest.', 'इन्हें सबसे छोटी से क्रम में रखो।'), items: [999, 1000, 1001, 1100].map(num), why: bi('1000 comes right after 999.', '999 के ठीक बाद 1000 आता है।') },
      { prompt: bi('Put these in order from the biggest.', 'इन्हें सबसे बड़ी से क्रम में रखो।'), items: [9950, 9590, 9509, 9095].map(num), why: bi('Compare digit by digit from the left.', 'बाईं ओर से अंक-अंक करके तुलना करो।') },
      { prompt: bi('Between 2000 and 3000, place from left to right.', '2000 और 3000 के बीच बाएँ से दाएँ रखो।'), items: [2050, 2300, 2500, 2754, 2950].map(num), why: bi('2500 is the middle; 2754 is past it.', '2500 बीच में है; 2754 उसके आगे है।') },
    ],
  },
  {
    id: 'maths-ch3-clock-calendar',
    kind: 'fill_blank',
    title: bi('Clock and calendar patterns', 'घड़ी और कैलेंडर के पैटर्न'),
    intro: bi('Look for times and dates that read the same both ways.', 'ऐसे समय और तिथियाँ खोजो जो दोनों ओर से एक जैसे पढ़े जाते हैं।'),
    rounds: [
      fillTime([10, 1], ['10:10', '10:11', '11:10'], 0),
      fillTime([11, 11], ['11:12', '12:12', '12:01'], 1),
      fillTime([12, 21], ['12:22', '1:10', '1:11'], 2),
      fillTime([3, 33], ['3:34', '4:04', '4:40'], 3),
      {
        sentence: bi('The date 11/02/2011 is a palindrome. Written without slashes: ___.', 'तिथि 11/02/2011 पैलिंड्रोम है। बिना / के: ___।'),
        ...placed(num('11022011'), [num('11202011'), num('11022110'), num('10221101')], 1),
        why: bi(`11022011 reversed is ${String(reverse(11022011)).padStart(8, '0')}, the same.`, `11022011 उलटा ${String(reverse(11022011)).padStart(8, '0')}, वही है।`),
      },
    ],
  },
];

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 3,
  topicId: 'class6.maths.3',
  games: GAMES,
};
