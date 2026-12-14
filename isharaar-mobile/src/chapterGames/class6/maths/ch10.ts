/**
 * Chapter games for Class 6 Mathematics, chapter 10: The Other Side of Zero (शून्य के दूसरी ओर: पूर्णांक).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch10-`.
 * Test: __tests__/chapterGames/class6/maths/ch10.test.ts.
 */
import { bi, same, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames, QuizRound } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';

/** An integer written with a true minus sign. */
const t = (n: number): string => (n < 0 ? `−${-n}` : `${n}`);
const z = (n: number): Bi => same(t(n));
/** `a + b` or `a − b` written with brackets round a negative second number. */
const addText = (a: number, b: number): string => `${t(a)} + ${b < 0 ? `(${t(b)})` : t(b)}`;
const subText = (a: number, b: number): string => `${t(a)} − ${b < 0 ? `(${t(b)})` : t(b)}`;

function quiz(question: Bi, right: Bi, wrong: Bi[], pos: number, why: Bi, scene?: QuizRound['scene']): QuizRound {
  const options = [...wrong];
  options.splice(pos % (wrong.length + 1), 0, right);
  return { question, options, answer: options.indexOf(right), why, scene };
}

/** Number line from `lo` to `hi` with a dot on `mark`. */
function line(d: Draw, lo: number, hi: number, mark: number): void {
  const step = 240 / (hi - lo);
  const x = (n: number): number => 40 + (n - lo) * step;
  d.line([40, 120], [280, 120], { role: 'primary' });
  for (let n = lo; n <= hi; n += 1) {
    d.line([x(n), 114], [x(n), 126], { role: 'primary' });
    d.text([x(n), 146], t(n), { size: 12, at: 0.3 });
  }
  d.dot([[x(mark), 120]], { role: 'accent' });
  d.text([x(mark), 98], t(mark), { size: 16, at: 0.6 });
}

const LIFT = { start: 3, move: -5 };
const BACK = 6;
const BANK = { open: 100, deposit: 60, withdraw: -150 };
const TEMP = { start: 4, fall: 7 };
const SUBT = { a: 2, b: -5 };

const quizRounds: QuizRound[] = [
  quiz(
    bi(`The lift is on floor ${t(LIFT.start)}. It goes ${-LIFT.move} floors down. Which floor now?`, `लिफ्ट तल ${t(LIFT.start)} पर है। वह ${-LIFT.move} तल नीचे जाती है। अब कौन-सा तल?`),
    z(LIFT.start + LIFT.move),
    [z(LIFT.start - LIFT.move), z(LIFT.move), z(LIFT.start + LIFT.move + 1)],
    0,
    bi(`${addText(LIFT.start, LIFT.move)} = ${t(LIFT.start + LIFT.move)}.`, `${addText(LIFT.start, LIFT.move)} = ${t(LIFT.start + LIFT.move)}।`),
    picture(d => line(d, LIFT.start + LIFT.move, LIFT.start, LIFT.start)),
  ),
  quiz(
    bi(`Which number added to ${t(BACK)} gives 0?`, `${t(BACK)} में कौन-सी संख्या जोड़ने पर 0 मिलता है?`),
    z(-BACK),
    [z(BACK), z(0), z(-BACK + 1)],
    2,
    bi('This is the additive inverse.', 'यह योज्य प्रतिलोम है।'),
  ),
  quiz(
    bi(`A bank account has ₹${BANK.open}. ₹${BANK.deposit} is added, then ₹${-BANK.withdraw} is taken out. Balance?`, `खाते में ₹${BANK.open} हैं। ₹${BANK.deposit} जमा हुए, फिर ₹${-BANK.withdraw} निकाले गए। शेष राशि?`),
    z(BANK.open + BANK.deposit + BANK.withdraw),
    [z(BANK.open + BANK.deposit - BANK.withdraw), z(BANK.open + BANK.withdraw), z(BANK.open - BANK.deposit + BANK.withdraw)],
    3,
    bi(`${BANK.open} + ${BANK.deposit} = ${BANK.open + BANK.deposit}, then ${t(BANK.withdraw)} gives ${t(BANK.open + BANK.deposit + BANK.withdraw)}.`, `${BANK.open} + ${BANK.deposit} = ${BANK.open + BANK.deposit}, फिर ${t(BANK.withdraw)} से ${t(BANK.open + BANK.deposit + BANK.withdraw)}।`),
  ),
  quiz(
    bi(`The temperature is ${TEMP.start}°C and falls by ${TEMP.fall}°C. New temperature?`, `तापमान ${TEMP.start}°C है और ${TEMP.fall}°C गिरता है। नया तापमान?`),
    bi(`${t(TEMP.start - TEMP.fall)}°C`, `${t(TEMP.start - TEMP.fall)}°C`),
    [bi(`${t(TEMP.start + TEMP.fall)}°C`, `${t(TEMP.start + TEMP.fall)}°C`), bi(`${t(TEMP.fall - TEMP.start)}°C`, `${t(TEMP.fall - TEMP.start)}°C`), bi(`${t(TEMP.fall)}°C`, `${t(TEMP.fall)}°C`)],
    1,
    bi(`${TEMP.start} − ${TEMP.fall} = ${t(TEMP.start - TEMP.fall)}: below zero.`, `${TEMP.start} − ${TEMP.fall} = ${t(TEMP.start - TEMP.fall)}: शून्य से नीचे।`),
  ),
  quiz(
    bi(`What is ${subText(SUBT.a, SUBT.b)}?`, `${subText(SUBT.a, SUBT.b)} कितना है?`),
    z(SUBT.a - SUBT.b),
    [z(SUBT.a + SUBT.b), z(-(SUBT.a - SUBT.b)), z(SUBT.b - SUBT.a - 1)],
    2,
    bi(`Subtracting ${t(SUBT.b)} is adding ${-SUBT.b}: ${t(SUBT.a - SUBT.b)}.`, `${t(SUBT.b)} घटाना = ${-SUBT.b} जोड़ना: ${t(SUBT.a - SUBT.b)}।`),
  ),
  quiz(
    bi('Which number is the greatest?', 'कौन-सी संख्या सबसे बड़ी है?'),
    z(-2),
    [z(-9), z(-5), z(-7)],
    1,
    bi('On the number line, the one farthest right is greatest.', 'संख्या रेखा पर जो सबसे दाएँ हो, वही बड़ी है।'),
  ),
];

const tfRounds = [
  { s: bi('Every negative number is less than 0.', 'हर ऋणात्मक संख्या 0 से छोटी होती है।'), t: true, w: bi('Negative numbers lie to the left of zero.', 'ऋणात्मक संख्याएँ शून्य के बाईं ओर होती हैं।') },
  { s: bi(`${t(-8)} is greater than ${t(-3)}.`, `${t(-8)}, ${t(-3)} से बड़ी है।`), t: false, w: bi(`${t(-8)} is farther left, so it is smaller.`, `${t(-8)} अधिक बाईं ओर है, इसलिए छोटी है।`) },
  { s: bi('Zero is neither positive nor negative.', 'शून्य न धनात्मक है, न ऋणात्मक।'), t: true, w: bi('Zero is the point between the two sides.', 'शून्य दोनों ओर के बीच का बिंदु है।') },
  { s: bi(`${addText(5, -5)} = 0.`, `${addText(5, -5)} = 0।`), t: 5 + -5 === 0, w: bi('5 and −5 are additive inverses.', '5 और −5 योज्य प्रतिलोम हैं।') },
  { s: bi(`${addText(-4, -3)} = ${t(-4 + 3)}.`, `${addText(-4, -3)} = ${t(-4 + 3)}।`), t: false, w: bi(`Two negatives add up: ${t(-4 - 3)}.`, `दो ऋणात्मक जुड़कर और ऋणात्मक: ${t(-4 - 3)}।`) },
  { s: bi('Integers include whole numbers and their negatives.', 'पूर्णांकों में पूर्ण संख्याएँ और उनके ऋणात्मक शामिल हैं।'), t: true, w: bi('… −2, −1, 0, 1, 2 …', '… −2, −1, 0, 1, 2 …') },
].map(r => ({ statement: r.s, isTrue: r.t, why: r.w }));

const fillRounds = [
  { s: bi('Numbers less than zero are ___ numbers.', 'शून्य से छोटी संख्याएँ ___ संख्याएँ हैं।'), o: [bi('negative', 'ऋणात्मक'), bi('positive', 'धनात्मक')], a: 0, w: bi('They have a minus sign.', 'इन पर ऋण का चिह्न होता है।') },
  { s: bi(`The additive inverse of ${t(7)} is ___.`, `${t(7)} का योज्य प्रतिलोम ___ है।`), o: [z(-7), z(7), z(0)], a: 0, w: bi('7 + (−7) = 0.', '7 + (−7) = 0।') },
  { s: bi(`${addText(-3, 8)} = ___.`, `${addText(-3, 8)} = ___।`), o: [z(-3 + 8), z(-3 - 8), z(3 + 8)], a: 0, w: bi('Move 8 steps right from −3.', '−3 से 8 कदम दाएँ चलो।') },
  { s: bi(`${subText(4, 9)} = ___.`, `${subText(4, 9)} = ___।`), o: [z(4 - 9), z(9 - 4), z(4 + 9)], a: 0, w: bi('9 is more than 4, so it goes below zero.', '9, 4 से बड़ा है, इसलिए शून्य से नीचे जाते हैं।') },
  { s: bi('All integers together are ___.', 'सभी धनात्मक, ऋणात्मक संख्याओं और शून्य को मिलाकर ___ कहते हैं।'), o: [bi('integers', 'पूर्णांक'), bi('fractions', 'भिन्न')], a: 0, w: bi('Integers: positive, negative and zero.', 'पूर्णांक: धनात्मक, ऋणात्मक और शून्य।') },
].map(r => ({ sentence: r.s, options: r.o, answer: r.a, why: r.w }));

const asc = (list: number[]): number[] => [...list].sort((a, b) => a - b);
const bins3 = [bi('Negative', 'ऋणात्मक'), bi('Zero', 'शून्य'), bi('Positive', 'धनात्मक')];
const binOf = (n: number): number => (n < 0 ? 0 : n === 0 ? 1 : 2);
const sortItems = (list: number[]): Array<{ text: Bi; bin: number }> => list.map(n => ({ text: z(n), bin: binOf(n) }));
const exprs: Array<[number, number]> = [[-6, 2], [-3, -4], [5, -8], [-7, 7], [4, -1]];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 10,
  topicId: 'class6.maths.10',
  games: [
    { id: 'maths-ch10-quiz', kind: 'quiz', title: bi('Integers quiz', 'पूर्णांक प्रश्नोत्तरी'), rounds: quizRounds },
    { id: 'maths-ch10-true-false', kind: 'true_false', title: bi('True or false: integers', 'सही या गलत: पूर्णांक'), rounds: tfRounds },
    { id: 'maths-ch10-fill', kind: 'fill_blank', title: bi('Fill in the blank: integers', 'खाली जगह भरो: पूर्णांक'), rounds: fillRounds },
    {
      id: 'maths-ch10-match',
      kind: 'match',
      title: bi('Match the sums', 'योग मिलाओ'),
      rounds: [
        { prompt: bi('Match the sum to its answer.', 'योग को उत्तर से मिलाओ।'), pairs: exprs.slice(0, 3).map(([a, b]) => ({ left: same(addText(a, b)), right: z(a + b) })) },
        { prompt: bi('Match the sum to its answer.', 'योग को उत्तर से मिलाओ।'), pairs: exprs.slice(2, 5).map(([a, b]) => ({ left: same(addText(a, b)), right: z(a + b) })) },
        { prompt: bi('Match the subtraction to its answer.', 'घटाव को उत्तर से मिलाओ।'), pairs: ([[3, 7], [-2, 4], [1, -6], [-5, -5]] as Array<[number, number]>).map(([a, b]) => ({ left: same(subText(a, b)), right: z(a - b) })) },
        {
          prompt: bi('Match the number to its additive inverse.', 'संख्या को उसके योज्य प्रतिलोम से मिलाओ।'),
          pairs: [4, -9, 12].map(n => ({ left: z(n), right: z(-n) })),
        },
        {
          prompt: bi('Match the situation to the integer.', 'स्थिति को पूर्णांक से मिलाओ।'),
          pairs: [
            { left: bi('3 floors below the ground', 'भूतल से 3 तल नीचे'), right: z(-3) },
            { left: bi('Deposit of ₹50', '₹50 जमा'), right: z(50) },
            { left: bi('5 degrees below zero', 'शून्य से 5 अंश नीचे'), right: z(-5) },
            { left: bi('Ground floor', 'भूतल'), right: z(0) },
          ],
        },
      ],
    },
    {
      id: 'maths-ch10-sort',
      kind: 'sort',
      title: bi('Negative, zero or positive?', 'ऋणात्मक, शून्य या धनात्मक?'),
      rounds: [
        { prompt: bi('Sort the integers.', 'पूर्णांकों को बाँटो।'), bins: bins3, items: sortItems([-4, 0, 7, -1, 12]) },
        { prompt: bi('Sort the integers.', 'पूर्णांकों को बाँटो।'), bins: bins3, items: sortItems([9, -9, 0, 3]) },
        { prompt: bi('Sort the answers.', 'उत्तरों को बाँटो।'), bins: bins3, items: sortItems(exprs.map(([a, b]) => a + b)) },
        {
          prompt: bi('Sort the places.', 'स्थानों को बाँटो।'),
          bins: [bi('Below zero', 'शून्य से नीचे'), bi('Above zero', 'शून्य से ऊपर')],
          items: [
            { text: bi('A mine 20 m deep', '20 मी गहरी खदान'), bin: 0 },
            { text: bi('A hill 50 m high', '50 मी ऊँची पहाड़ी'), bin: 1 },
            { text: bi('A lift in the basement', 'तहखाने की लिफ्ट'), bin: 0 },
            { text: bi('The 5th floor', '5वाँ तल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the changes in a bank account.', 'खाते के बदलाव बाँटो।'),
          bins: [bi('Balance goes up', 'शेष बढ़ता है'), bi('Balance goes down', 'शेष घटता है')],
          items: [
            { text: bi('Deposit', 'जमा'), bin: 0 },
            { text: bi('Withdrawal', 'निकासी'), bin: 1 },
            { text: z(60), bin: 0 },
            { text: z(-30), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'maths-ch10-order',
      kind: 'order',
      title: bi('Smallest to greatest', 'छोटे से बड़ा क्रम'),
      rounds: [
        { prompt: bi('Order from smallest to greatest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: asc([3, -2, 0, -7]).map(z), why: bi('Farther left is smaller.', 'जो जितना बाएँ, उतना छोटा।') },
        { prompt: bi('Order from smallest to greatest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: asc([-1, -10, -5, -3]).map(z), why: bi('Among negatives, the bigger digit is smaller.', 'ऋणात्मकों में बड़ा अंक, छोटी संख्या।') },
        { prompt: bi('Order from smallest to greatest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: asc([8, -8, 4, -4, 0]).map(z) },
        { prompt: bi('Order the answers, smallest first.', 'उत्तरों को छोटे से बड़े क्रम में लगाओ।'), items: asc(exprs.map(([a, b]) => a + b).filter((v, i, all) => all.indexOf(v) === i)).map(z) },
        {
          prompt: bi('Lift journey: put the floors in order of the trip.', 'लिफ्ट की यात्रा: तलों को यात्रा के क्रम में रखो।'),
          items: [LIFT.start, LIFT.start - 2, LIFT.start - 4, LIFT.start - 6].map(z),
          why: bi('The lift goes down 2 floors each time.', 'लिफ्ट हर बार 2 तल नीचे जाती है।'),
        },
      ],
    },
  ],
};
