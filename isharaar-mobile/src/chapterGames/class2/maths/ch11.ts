/**
 * Chapter games for Class 2 Maths, chapter 11: Data Handling and the Puzzles pages. Book: Joyful Mathematics,
 * bejm111.pdf / bhjm111.pdf. Game ids start with `c2-maths-ch11-`. Test: __tests__/chapterGames/class2/maths/ch11.test.ts.
 * Answers come from the lessons' tallies (`most`, `least`, `compare`, `sumOf`) and puzzles (`trick`, `cuts`, `arms`).
 */
import { picture } from '@/chapterGames/build';
import { bi, numQuiz, textFill, textQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { work } from '@/lineart/lessons/class2/maths/ch6';
import { COLOURS, COMPARE_WORD, PICNIC, arms, compare, countOf, cuts, least, most, sumOf, trick, undouble, type Tally } from '@/lineart/lessons/class2/maths/ch11';
import type { Bi } from '@/lineart/scene';

const upper = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);
const name = (t: readonly Tally[], key: string): Bi => t.find(x => x.key === key)?.name ?? bi(key, key);
const others = (t: readonly Tally[], right: Tally, k = 2): Bi[] =>
  t
    .filter(x => x.key !== right.key)
    .slice(0, k)
    .map(x => x.name);

/** A bar chart of a tally: one bar per name, the count on top and the name below. */
const barScene = (t: readonly Tally[]) =>
  picture(d => {
    const w = 300 / t.length;
    d.line([10, 196], [310, 196], { role: 'ink', stroke: 2, at: 0.1 });
    t.forEach((x, i) => {
      const cx = 10 + w / 2 + i * w;
      d.rect([cx - w * 0.3, 196 - x.count * 30], [cx + w * 0.3, 196], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.25, at: 0.2 + i * 0.2, dur: 0.3 });
      d.text([cx, 188 - x.count * 30], String(x.count), { size: 14, role: 'primary', at: 0.4 + i * 0.2 });
      d.text([cx, 216], x.name, { size: 13, at: 0.2 + i * 0.2 });
    });
  });

/** Hindi names before से / के (केला → केले से). */
const OBLIQUE: Record<string, string> = { banana: 'केले', orange: 'संतरे', green: 'हरे', blue: 'नीले', yellow: 'पीले' };
const WORDS: Bi[] = [COMPARE_WORD.more, COMPARE_WORD.less, COMPARE_WORD.equal];
/** Compare two names in a tally: the sentence, its right word and the two other words. */
function compareFill(t: readonly Tally[], a: string, b: string, pos: number) {
  const right = COMPARE_WORD[compare(t, a, b)];
  const na = name(t, a);
  const nb = name(t, b);
  return textFill(
    bi(`${upper(na.en)} (${countOf(t, a)}) is ___ ${nb.en} (${countOf(t, b)}).`, `${na.hi} (${countOf(t, a)}), ${OBLIQUE[b] ?? nb.hi} (${countOf(t, b)}) ___ है।`),
    right,
    WORDS.filter(w => w !== right),
    bi(`${countOf(t, a)} is ${right.en} ${countOf(t, b)}.`, `${countOf(t, a)}, ${countOf(t, b)} ${right.hi} है।`),
    pos,
  );
}

/** Ways to make 9, 13 and 19 (the hexagon puzzle): each round's sums all differ. */
const MAKE: Array<Array<[number, '+' | '−', number]>> = [
  [
    [18, '−', 9],
    [6, '+', 7],
    [10, '+', 9],
  ],
  [
    [6, '+', 3],
    [20, '−', 7],
    [12, '+', 7],
  ],
  [
    [4, '+', 5],
    [8, '+', 5],
    [25, '−', 6],
  ],
  [
    [15, '−', 6],
    [9, '+', 4],
    [11, '+', 8],
  ],
  [
    [2, '+', 7],
    [17, '−', 4],
    [20, '−', 1],
  ],
];

const byCount = (t: readonly Tally[], keys: readonly string[], fewestFirst = false): Bi[] =>
  [...keys]
    .sort((a, b) => (fewestFirst ? countOf(t, a) - countOf(t, b) : countOf(t, b) - countOf(t, a)))
    .map(k => bi(`${name(t, k).en}: ${countOf(t, k)}`, `${name(t, k).hi}: ${countOf(t, k)}`));

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch11-read-the-chart',
    kind: 'quiz',
    title: bi('Read the chart', 'चार्ट पढ़ो'),
    rounds: [
      textQuiz(bi('Which colour is liked the most?', 'कौन-सा रंग सबसे अधिक पसंद है?'), most(COLOURS).name, others(COLOURS, most(COLOURS)), bi('Blue has the tallest bar: 4.', 'नीले का खाना सबसे ऊँचा: 4।'), 0, barScene(COLOURS)),
      textQuiz(bi('Which colour is liked the least?', 'कौन-सा रंग सबसे कम पसंद है?'), least(COLOURS).name, others(COLOURS, least(COLOURS)), bi('Red has the shortest bar: 1.', 'लाल का खाना सबसे छोटा: 1।'), 1, barScene(COLOURS)),
      textQuiz(bi('Which fruit do most children eat?', 'अधिकतर बच्चे कौन-सा फल खा रहे हैं?'), most(PICNIC).name, others(PICNIC, most(PICNIC)), bi('Banana: 5 children.', 'केला: 5 बच्चे।'), 2, barScene(PICNIC)),
      textQuiz(bi('Which fruit do the fewest children eat?', 'सबसे कम बच्चे कौन-सा फल खा रहे हैं?'), least(PICNIC).name, others(PICNIC, least(PICNIC)), bi('Kiwi: only 1 child.', 'कीवी: केवल 1 बच्चा।'), 0, barScene(PICNIC)),
      numQuiz(bi('How many children are at the picnic?', 'पिकनिक पर कितने बच्चे हैं?'), sumOf(PICNIC), [5, 12], bi('5 + 3 + 2 + 2 + 1 = 13.', '5 + 3 + 2 + 2 + 1 = 13।'), 1, barScene(PICNIC)),
      numQuiz(bi('How many children like green?', 'कितने बच्चों को हरा पसंद है?'), countOf(COLOURS, 'green'), [4, 2], bi('The green bar shows 3.', 'हरे का खाना 3 दिखाता है।'), 2, barScene(COLOURS)),
    ],
  },
  {
    id: 'c2-maths-ch11-more-or-less',
    kind: 'fill_blank',
    title: bi('More, less or equal?', 'अधिक, कम या बराबर?'),
    rounds: [compareFill(PICNIC, 'guava', 'apple', 0), compareFill(PICNIC, 'apple', 'banana', 1), compareFill(PICNIC, 'orange', 'kiwi', 2), compareFill(PICNIC, 'apple', 'orange', 1), compareFill(COLOURS, 'yellow', 'red', 0), compareFill(COLOURS, 'green', 'blue', 2)],
  },
  {
    id: 'c2-maths-ch11-true-false',
    kind: 'true_false',
    title: bi('True or false?', 'सही या गलत?'),
    rounds: [
      tf(bi('Blue is liked more than green.', 'नीला, हरे से अधिक पसंद है।'), compare(COLOURS, 'blue', 'green') === 'more', bi('Blue 4, green 3.', 'नीला 4, हरा 3।')),
      tf(bi('Red is the most liked colour.', 'लाल सबसे अधिक पसंद किया गया रंग है।'), most(COLOURS).key === 'red', bi('Red is liked the least: only 1.', 'लाल सबसे कम पसंद है: केवल 1।')),
      tf(bi('Yellow and green are liked the same.', 'पीला और हरा बराबर पसंद हैं।'), compare(COLOURS, 'yellow', 'green') === 'equal', bi('Yellow 2, green 3.', 'पीला 2, हरा 3।')),
      tf(bi(`${sumOf(PICNIC)} children are at the picnic.`, `पिकनिक पर ${sumOf(PICNIC)} बच्चे हैं।`), sumOf(PICNIC) === 13, bi('5 + 3 + 2 + 2 + 1 = 13.', '5 + 3 + 2 + 2 + 1 = 13।')),
      tf(bi('More children eat kiwi than apple.', 'कीवी खाने वाले बच्चे सेब वालों से अधिक हैं।'), compare(PICNIC, 'kiwi', 'apple') === 'more', bi('Kiwi 1, apple 2.', 'कीवी 1, सेब 2।')),
      tf(bi('44 is a two-digit number made with only one digit.', '44 केवल एक अंक से बनी दो अंकों की संख्या है।'), new Set(String(44)).size === 1, bi('Both its digits are 4.', 'इसके दोनों अंक 4 हैं।')),
    ],
  },
  {
    id: 'c2-maths-ch11-in-order',
    kind: 'order',
    title: bi('Most to least', 'अधिक से कम'),
    rounds: [
      { prompt: bi('Put the colours in order, most liked first.', 'रंगों को क्रम से लगाओ, सबसे पसंद वाला पहले।'), items: byCount(COLOURS, ['red', 'green', 'blue', 'yellow']), why: bi('4, 3, 2, 1.', '4, 3, 2, 1।') },
      { prompt: bi('Put the colours in order, least liked first.', 'रंगों को क्रम से लगाओ, सबसे कम पसंद वाला पहले।'), items: byCount(COLOURS, ['red', 'green', 'blue', 'yellow'], true), why: bi('1, 2, 3, 4.', '1, 2, 3, 4।') },
      { prompt: bi('Put the fruits in order, most eaten first.', 'फलों को क्रम से लगाओ, सबसे अधिक वाला पहले।'), items: byCount(PICNIC, ['banana', 'guava', 'apple', 'kiwi']), why: bi('5, 3, 2, 1.', '5, 3, 2, 1।') },
      { prompt: bi('Put the fruits in order, fewest first.', 'फलों को क्रम से लगाओ, सबसे कम वाला पहले।'), items: byCount(PICNIC, ['banana', 'guava', 'orange', 'kiwi'], true), why: bi('1, 2, 3, 5.', '1, 2, 3, 5।') },
      {
        prompt: bi('Put the number trick in order.', 'संख्या के खेल को क्रम से लगाओ।'),
        items: [bi('Think of a number', 'एक संख्या सोचो'), bi('Double it', 'उसे दोगुना करो'), bi('Add 8', '8 जोड़ो'), bi('Take away half', 'आधा घटाओ')],
        why: bi('Then take away your number: you get 4.', 'फिर अपनी संख्या घटाओ: 4 आएगा।'),
      },
    ],
  },
  {
    id: 'c2-maths-ch11-puzzles',
    kind: 'quiz',
    title: bi('Puzzles', 'पहेलियाँ'),
    rounds: [
      numQuiz(bi('Think of 3, double it, add 8, take away half, take away 3. You get?', '3 सोचो, दोगुना करो, 8 जोड़ो, आधा घटाओ, 3 घटाओ। क्या आया?'), trick(3)[4] ?? 4, [3, 7], bi('3, 6, 14, 7, then 7 − 3 = 4.', '3, 6, 14, 7, फिर 7 − 3 = 4।'), 0),
      numQuiz(bi('I double a number and get 18. What is the number?', 'मैंने संख्या दोगुनी की, 18 मिला। संख्या क्या है?'), undouble(18), [36, 8], bi('9 + 9 = 18.', '9 + 9 = 18।'), 1),
      numQuiz(bi('I double a number and get 14. What is the number?', 'मैंने संख्या दोगुनी की, 14 मिला। संख्या क्या है?'), undouble(14), [28, 6], bi('7 + 7 = 14.', '7 + 7 = 14।'), 2),
      numQuiz(bi('A 6 metre cloth is cut 1 metre at a time. How many cuts?', '6 मीटर कपड़ा हर बार 1 मीटर कटता है। कितनी बार काटें?'), cuts(6), [6, 7], bi('5 cuts make 6 pieces.', '5 बार काटने पर 6 टुकड़े।'), 0),
      numQuiz(bi('A 3 metre cloth is cut 1 metre at a time. How many cuts?', '3 मीटर कपड़ा हर बार 1 मीटर कटता है। कितनी बार काटें?'), cuts(3), [3, 4], bi('2 cuts make 3 pieces.', '2 बार काटने पर 3 टुकड़े।'), 1),
      numQuiz(bi('1 to 7 on three arms, 4 in the middle. What is each arm?', '1 से 7 तीन भुजाओं पर, बीच में 4। हर भुजा का योग?'), arms(4).total, [11, 13], bi('1 + 4 + 7 = 12.', '1 + 4 + 7 = 12।'), 2),
    ],
  },
  {
    id: 'c2-maths-ch11-make-the-number',
    kind: 'match',
    title: bi('Make 9, 13 and 19', '9, 13 और 19 बनाओ'),
    rounds: MAKE.map(set => ({
      prompt: bi('Match each sum with its answer.', 'हर सवाल को उसके उत्तर से मिलाओ।'),
      pairs: set.map(([a, op, b]) => ({ left: bi(`${a} ${op} ${b}`, `${a} ${op} ${b}`), right: bi(String(work(a, op, b)), String(work(a, op, b))) })),
      why: bi('Add or take away to find each answer.', 'जोड़ो या घटाओ और उत्तर पाओ।'),
    })),
  },
];

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 11,
  topicId: 'class2.maths.11',
  games: GAMES,
};
