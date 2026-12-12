/**
 * Chapter games for Class 6 Mathematics, chapter 7: Fractions (भिन्न).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch7-`.
 * Test: __tests__/chapterGames/class6/maths/ch7.test.ts.
 */
import { bi, same, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames, QuizRound } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';

type Frac = readonly [number, number];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const fr = ([n, d]: Frac): Bi => same(`${n}/${d}`);
const lowest = ([n, d]: Frac): Frac => [n / gcd(n, d), d / gcd(n, d)];
const value = ([n, d]: Frac): number => n / d;
const mixedParts = ([n, d]: Frac): { whole: number; rest: Frac } => ({ whole: Math.floor(n / d), rest: [n % d, d] });
const mixedText = (f: Frac): string => {
  const { whole, rest } = mixedParts(f);
  return rest[0] === 0 ? `${whole}` : `${whole} ${rest[0]}/${rest[1]}`;
};
const mixed = (f: Frac): Bi => same(mixedText(f));
const addSame = (a: Frac, b: Frac): Frac => [a[0] + b[0], a[1]];

/** Quiz round with the right answer at position `pos` among the other (distinct) texts. */
function quiz(question: Bi, right: Bi, wrong: Bi[], pos: number, why: Bi, scene?: QuizRound['scene']): QuizRound {
  const options = [...wrong];
  options.splice(pos % (wrong.length + 1), 0, right);
  return { question, options, answer: options.indexOf(right), why, scene };
}

/** A bar split into `parts` equal parts with the first `shaded` marked with a cross-hatch. */
function bar(d: Draw, parts: number, shaded: number, y = 110): void {
  const w = 240;
  const x0 = 40;
  const pw = w / parts;
  d.rect([x0, y - 30], [x0 + w, y + 30], { role: 'primary' });
  for (let i = 1; i < parts; i += 1) d.line([x0 + i * pw, y - 30], [x0 + i * pw, y + 30], { role: 'primary' });
  for (let i = 0; i < shaded; i += 1) {
    d.line([x0 + i * pw + 4, y + 26], [x0 + (i + 1) * pw - 4, y - 26], { role: 'accent' });
    d.line([x0 + i * pw + 4, y - 26], [x0 + (i + 1) * pw - 4, y + 26], { role: 'accent' });
  }
  d.text([160, y + 58], `${shaded}/${parts}`, { size: 18, at: 0.6 });
}

const SHARE = { rotis: 1, kids: 4 };
const THREE = { rotis: 3, kids: 4 };
const IMPROPER: Frac = [7, 4];
const REDUCE: Frac = [6, 8];
const CMP = { rotis: 4, a: 7, b: 8 };
const ADD: [Frac, Frac] = [[3, 8], [2, 8]];

const quizRounds: QuizRound[] = [
  quiz(
    bi(`${SHARE.rotis} roti is shared equally by ${SHARE.kids} children. How much does each get?`, `${SHARE.rotis} रोटी ${SHARE.kids} बच्चों में बराबर बाँटी गई। प्रत्येक को कितनी मिलेगी?`),
    fr([SHARE.rotis, SHARE.kids]),
    [fr([SHARE.kids, SHARE.rotis]), fr([SHARE.rotis, 2]), fr([SHARE.rotis + 1, SHARE.kids])],
    0,
    bi('Equal parts: 1 divided by 4 is 1/4.', 'बराबर भाग: 1 ÷ 4 = 1/4।'),
    picture(d => bar(d, SHARE.kids, SHARE.rotis)),
  ),
  quiz(
    bi(`${THREE.rotis} rotis are shared equally by ${THREE.kids} children. Each gets?`, `${THREE.rotis} रोटियाँ ${THREE.kids} बच्चों में बराबर बाँटी गईं। प्रत्येक को?`),
    fr([THREE.rotis, THREE.kids]),
    [fr([THREE.kids, THREE.rotis]), fr([1, THREE.kids]), fr([THREE.rotis, THREE.rotis + THREE.kids])],
    2,
    bi('3 rotis divided by 4 children is 3/4 each.', '3 रोटियाँ ÷ 4 बच्चे = प्रत्येक को 3/4।'),
    picture(d => bar(d, THREE.kids, THREE.rotis)),
  ),
  quiz(
    bi(`Write ${fr(IMPROPER).en} as a mixed fraction.`, `${fr(IMPROPER).hi} को मिश्रित भिन्न में लिखो।`),
    mixed(IMPROPER),
    [same(`${mixedParts(IMPROPER).whole} ${mixedParts(IMPROPER).rest[1]}/${mixedParts(IMPROPER).rest[0]}`), same(`2 ${mixedParts(IMPROPER).rest[0]}/${IMPROPER[1]}`), same(`1 ${mixedParts(IMPROPER).rest[0] + 1}/${IMPROPER[1]}`)],
    1,
    bi('7 ÷ 4 is 1 whole and 3 quarters left.', '7 ÷ 4 = 1 पूर्ण और 3 चौथाई शेष।'),
  ),
  quiz(
    bi(`Write ${fr(REDUCE).en} in lowest terms.`, `${fr(REDUCE).hi} को न्यूनतम पद में लिखो।`),
    fr(lowest(REDUCE)),
    [fr([REDUCE[0] / 2, REDUCE[1]]), fr([REDUCE[0] - 2, REDUCE[1] - 2]), fr([1, 2])],
    3,
    bi('Divide top and bottom by 2: 3/4.', 'अंश और हर को 2 से भाग दो: 3/4।'),
  ),
  quiz(
    bi(`${CMP.rotis} rotis for ${CMP.a} children or for ${CMP.b} children. Who gets more?`, `${CMP.rotis} रोटियाँ ${CMP.a} बच्चों में या ${CMP.b} बच्चों में। किसे अधिक मिलेगा?`),
    bi(`${CMP.a} children: ${CMP.rotis}/${CMP.a}`, `${CMP.a} बच्चे: ${CMP.rotis}/${CMP.a}`),
    [bi(`${CMP.b} children: ${CMP.rotis}/${CMP.b}`, `${CMP.b} बच्चे: ${CMP.rotis}/${CMP.b}`), bi('Both the same', 'दोनों बराबर')],
    0,
    bi('Fewer children share, so each share is bigger.', 'बच्चे कम हैं, इसलिए हर हिस्सा बड़ा है।'),
  ),
  quiz(
    bi(`What is ${fr(ADD[0]).en} + ${fr(ADD[1]).en}?`, `${fr(ADD[0]).hi} + ${fr(ADD[1]).hi} कितना है?`),
    fr(addSame(ADD[0], ADD[1])),
    [fr([ADD[0][0] + ADD[1][0], ADD[0][1] + ADD[1][1]]), fr([ADD[0][0] * ADD[1][0], ADD[0][1]]), fr([ADD[0][0] - ADD[1][0], ADD[0][1]])],
    2,
    bi('Same unit (eighths): add only the tops.', 'इकाई समान (आठवाँ भाग): केवल अंश जोड़ो।'),
    picture(d => bar(d, ADD[0][1], ADD[0][0] + ADD[1][0])),
  ),
];

const tfRounds = [
  { s: bi('In 3/4, the number 4 tells how many equal parts make one whole.', '3/4 में 4 बताता है कि एक पूर्ण के कितने बराबर भाग हैं।'), t: true, w: bi('The bottom number is the number of equal parts.', 'हर बराबर भागों की संख्या बताता है।') },
  { s: bi('1/3 and 1/4 are the same size.', '1/3 और 1/4 बराबर होते हैं।'), t: false, w: bi('More parts means smaller parts: 1/3 > 1/4.', 'जितने ज़्यादा भाग, उतना छोटा हिस्सा: 1/3 > 1/4।') },
  { s: bi(`${fr(IMPROPER).en} is more than 1.`, `${fr(IMPROPER).hi} एक से बड़ी है।`), t: value(IMPROPER) > 1, w: bi(`It is ${mixedText(IMPROPER)}, more than 1.`, `यह ${mixedText(IMPROPER)} है, 1 से बड़ी।`) },
  { s: bi(`${fr(REDUCE).en} and ${fr(lowest(REDUCE)).en} show the same amount.`, `${fr(REDUCE).hi} और ${fr(lowest(REDUCE)).hi} समान मात्रा दर्शाते हैं।`), t: value(REDUCE) === value(lowest(REDUCE)), w: bi('Dividing both numbers by 2 keeps the value.', 'दोनों संख्याओं को 2 से भाग देने पर मान वही रहता है।') },
  { s: bi('To add 2/8 and 3/8 we add the bottom numbers too.', '2/8 और 3/8 जोड़ने के लिए हर भी जोड़ते हैं।'), t: false, w: bi('With the same unit, add only the tops.', 'समान इकाई हो तो केवल अंश जोड़ते हैं।') },
  { s: bi('Halves can be of different shapes and still be equal.', 'आधे भाग अलग आकार के होकर भी बराबर हो सकते हैं।'), t: true, w: bi('Equal parts mean equal size, not same shape.', 'बराबर भाग का अर्थ बराबर माप है, आकार नहीं।') },
].map(r => ({ statement: r.s, isTrue: r.t, why: r.w }));

const fillRounds = [
  { s: bi('The top number of a fraction is the ___.', 'भिन्न की ऊपर वाली संख्या ___ कहलाती है।'), o: [bi('numerator', 'अंश'), bi('denominator', 'हर')], a: 0, w: bi('Numerator counts the parts taken.', 'अंश लिए गए भागों को गिनता है।') },
  { s: bi('The bottom number of a fraction is the ___.', 'भिन्न की नीचे वाली संख्या ___ कहलाती है।'), o: [bi('denominator', 'हर'), bi('numerator', 'अंश'), bi('whole', 'पूर्ण')], a: 0, w: bi('Denominator tells the number of equal parts.', 'हर बराबर भागों की संख्या बताता है।') },
  { s: bi(`${mixedText(IMPROPER)} is a ___ fraction.`, `${mixedText(IMPROPER)} एक ___ भिन्न है।`), o: [bi('mixed', 'मिश्रित'), bi('unit', 'इकाई')], a: 0, w: bi('It has a whole number and a fraction.', 'इसमें पूर्ण संख्या और भिन्न दोनों हैं।') },
  { s: bi(`${fr(REDUCE).en} in lowest terms is ___.`, `${fr(REDUCE).hi} का न्यूनतम पद ___ है।`), o: [fr(lowest(REDUCE)), fr([REDUCE[0] / 2, REDUCE[1]]), fr([REDUCE[0], REDUCE[1] * 2])], a: 0, w: bi('Divide both by their common factor 2.', 'दोनों को उभयनिष्ठ गुणनखंड 2 से भाग दो।') },
  { s: bi('On a number line, 5/4 lies ___ 1.', 'संख्या रेखा पर 5/4, 1 के ___ होता है।'), o: [bi('after', 'बाद'), bi('before', 'पहले')], a: 0, w: bi('5/4 is more than 1.', '5/4, 1 से बड़ा है।') },
].map(r => ({ sentence: r.s, options: r.o, answer: r.a, why: r.w }));

const ASC: Frac[] = [[1, 2], [1, 4], [3, 4], [1, 8], [5, 8], [7, 8]];
const sortedAsc = (list: Frac[]): Frac[] => [...list].sort((a, b) => value(a) - value(b));
const bins3 = [bi('Less than 1', '1 से छोटी'), bi('Equal to 1', '1 के बराबर'), bi('More than 1', '1 से बड़ी')];
const binOf = (f: Frac): number => (value(f) < 1 ? 0 : value(f) === 1 ? 1 : 2);
const sortItems = (list: Frac[]): Array<{ text: Bi; bin: number }> => list.map(f => ({ text: fr(f), bin: binOf(f) }));

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 7,
  topicId: 'class6.maths.7',
  games: [
    { id: 'maths-ch7-quiz', kind: 'quiz', title: bi('Fractions quiz', 'भिन्न प्रश्नोत्तरी'), rounds: quizRounds },
    { id: 'maths-ch7-true-false', kind: 'true_false', title: bi('True or false: fractions', 'सही या गलत: भिन्न'), rounds: tfRounds },
    { id: 'maths-ch7-fill', kind: 'fill_blank', title: bi('Fill in the blank: fractions', 'खाली जगह भरो: भिन्न'), rounds: fillRounds },
    {
      id: 'maths-ch7-match',
      kind: 'match',
      title: bi('Match the fractions', 'भिन्न मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the fraction to its mixed fraction.', 'भिन्न को मिश्रित भिन्न से मिलाओ।'),
          pairs: ([[5, 4], [7, 3], [9, 2]] as Frac[]).map(f => ({ left: fr(f), right: mixed(f) })),
        },
        {
          prompt: bi('Match to the lowest terms.', 'न्यूनतम पद से मिलाओ।'),
          pairs: ([[2, 4], [6, 9], [4, 12], [9, 12]] as Frac[]).map(f => ({ left: fr(f), right: fr(lowest(f)) })),
        },
        {
          prompt: bi('Match the mixed fraction to the fraction.', 'मिश्रित भिन्न को भिन्न से मिलाओ।'),
          pairs: ([[3, 2], [11, 4], [8, 3]] as Frac[]).map(f => ({ left: mixed(f), right: fr(f) })),
        },
        {
          prompt: bi('Match the sums (same unit).', 'योग मिलाओ (समान इकाई)।'),
          pairs: ([[[1, 5], [2, 5]], [[2, 7], [3, 7]], [[3, 9], [4, 9]]] as Array<[Frac, Frac]>).map(([a, b]) => ({ left: same(`${fr(a).en} + ${fr(b).en}`), right: fr(addSame(a, b)) })),
        },
        {
          prompt: bi('Match the sharing to each share.', 'बँटवारे को हिस्से से मिलाओ।'),
          pairs: ([[1, 2], [1, 3], [2, 5]] as Frac[]).map(([r, k]) => ({ left: bi(`${r} roti, ${k} children`, `${r} रोटी, ${k} बच्चे`), right: fr([r, k]) })),
        },
      ],
    },
    {
      id: 'maths-ch7-sort',
      kind: 'sort',
      title: bi('Smaller or bigger than 1?', '1 से छोटी या बड़ी?'),
      rounds: [
        { prompt: bi('Sort the fractions.', 'भिन्नों को बाँटो।'), bins: bins3, items: sortItems([[3, 4], [5, 5], [9, 4], [1, 2]]) },
        { prompt: bi('Sort the fractions.', 'भिन्नों को बाँटो।'), bins: bins3, items: sortItems([[7, 8], [8, 8], [11, 8], [2, 3]]) },
        { prompt: bi('Sort the fractions.', 'भिन्नों को बाँटो।'), bins: bins3, items: sortItems([[6, 6], [5, 3], [1, 6], [4, 3], [7, 7]]) },
        { prompt: bi('Sort the fractions.', 'भिन्नों को बाँटो।'), bins: bins3, items: sortItems([[2, 9], [9, 9], [10, 9], [4, 5]]) },
        {
          prompt: bi('Sort the kinds of numbers.', 'संख्याओं के प्रकार बाँटो।'),
          bins: [bi('Fraction', 'भिन्न'), bi('Mixed fraction', 'मिश्रित भिन्न')],
          items: [{ text: fr([3, 5]), bin: 0 }, { text: mixed([7, 3]), bin: 1 }, { text: fr([9, 4]), bin: 0 }, { text: mixed([5, 2]), bin: 1 }],
        },
      ],
    },
    {
      id: 'maths-ch7-order',
      kind: 'order',
      title: bi('Smallest to biggest', 'छोटे से बड़ा क्रम'),
      rounds: [
        { prompt: bi('Order from smallest to biggest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: sortedAsc([[1, 2], [1, 4], [3, 4]]).map(fr), why: bi('Same top 1: more parts means smaller.', 'अंश समान: जितने ज़्यादा भाग, उतना छोटा।') },
        { prompt: bi('Order from smallest to biggest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: sortedAsc([[5, 8], [1, 8], [7, 8], [3, 8]]).map(fr), why: bi('Same bottom 8: compare the tops.', 'हर समान 8: अंश की तुलना करो।') },
        { prompt: bi('Order from smallest to biggest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: sortedAsc([[1, 3], [1, 5], [1, 2], [1, 8]]).map(fr) },
        { prompt: bi('Order from smallest to biggest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: sortedAsc(ASC.slice(0, 5)).map(fr) },
        { prompt: bi('Order from smallest to biggest.', 'छोटे से बड़े के क्रम में लगाओ।'), items: sortedAsc([[5, 4], [1, 4], [9, 4], [3, 4]]).map(fr) },
      ],
    },
  ],
};
