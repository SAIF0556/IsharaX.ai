/**
 * Chapter games for Class 2 Maths, chapter 6: Decoration for Festival (adding and taking away). Book: Joyful
 * Mathematics, bejm106.pdf / bhjm106.pdf. Game ids start with `c2-maths-ch6-`. Test:
 * __tests__/chapterGames/class2/maths/ch6.test.ts. Every answer is worked out by the lessons' `work`.
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { DALJEET, FRIENDS, FRIEND_HI, column, factFamily, total, work, type Friend } from '@/lineart/lessons/class2/maths/ch6';

type Op = '+' | '−';
const colScene = (a: number, op: Op, b: number) => picture(d => column(d, a, op, b, 121, 50, { at: 0.1 }));
/** Wrong answers children often give: forgetting the carried ten, or the opened ten. */
const slips = (a: number, op: Op, b: number): number[] => {
  const right = work(a, op, b);
  return op === '+' ? [right - 10, right + 10, right + 1] : [right + 10, right - 10, right + 2];
};
const sumQuiz = ([a, op, b]: readonly [number, Op, number], i: number) =>
  numQuiz(bi(`${a} ${op} ${b} = ?`, `${a} ${op} ${b} = ?`), work(a, op, b), slips(a, op, b), bi(`${a} ${op} ${b} = ${work(a, op, b)}.`, `${a} ${op} ${b} = ${work(a, op, b)}।`), i, colScene(a, op, b));

const ADDS: ReadonlyArray<readonly [number, Op, number]> = [
  [12, '+', 53],
  [20, '+', 43],
  [23, '+', 38],
  [36, '+', 47],
  [57, '+', 34],
  [44, '+', 23],
  [46, '+', 39],
];
const TAKES: ReadonlyArray<readonly [number, Op, number]> = [
  [75, '−', 35],
  [45, '−', 12],
  [46, '−', 18],
  [54, '−', 28],
  [73, '−', 47],
  [30, '−', 18],
  [84, '−', 37],
];

/** Story sums from the book, as short fill-in sentences. */
const STORIES: Array<{ en: string; hi: string; a: number; op: Op; b: number; unit?: '₹' }> = [
  { en: 'Rahim made 43 runs and then 58 runs: ___ runs in all.', hi: 'रहीम ने 43 रन, फिर 58 रन बनाए: कुल ___ रन।', a: 43, op: '+', b: 58 },
  { en: 'Heena has 34 red and 57 blue marbles: ___ marbles.', hi: 'हिना के पास 34 लाल और 57 नीले कंचे: ___ कंचे।', a: 34, op: '+', b: 57 },
  { en: 'Shikha had ₹82 and spent ₹22 on pencils: ___ left.', hi: 'शिखा के पास ₹82 थे, ₹22 की पेंसिल लीं: ___ बचे।', a: 82, op: '−', b: 22, unit: '₹' },
  { en: '54 people were on the bus and 16 got down: ___ are left.', hi: 'बस में 54 लोग थे, 16 उतर गए: ___ बचे।', a: 54, op: '−', b: 16 },
  { en: 'Kanika made 72 bangles and sold 36: ___ are left.', hi: 'कनिका ने 72 चूड़ियाँ बनाईं, 36 बेचीं: ___ बचीं।', a: 72, op: '−', b: 36 },
  { en: 'There were 40 balloons and 13 burst: ___ are left.', hi: '40 गुब्बारे थे, 13 फूट गए: ___ बचे।', a: 40, op: '−', b: 13 },
];

/** Add or take away? Each story with whether it adds (from the book's sums). */
const SORT: Array<Array<[Bi, boolean]>> = [
  [
    [bi("Rohan's and Suwali's flowers", 'रोहन और सुआली के फूल'), true],
    [bi('Diyas left after selling', 'बेचने के बाद बचे दीये'), false],
    [bi("Rahim's runs in 2 matches", 'रहीम के 2 मैचों के रन'), true],
    [bi('Balloons left after 13 burst', '13 फूटने पर बचे गुब्बारे'), false],
  ],
  [
    [bi("Mahi's and Isha's blocks", 'माही और ईशा के ब्लॉक्स'), true],
    [bi("Shikha's money left", 'शिखा के बचे पैसे'), false],
    [bi('Red and blue marbles', 'लाल और नीले कंचे'), true],
    [bi('Bangles left after selling', 'बेचने के बाद बची चूड़ियाँ'), false],
  ],
  [
    [bi('Men and women on the bus', 'बस में आदमी और औरतें'), true],
    [bi('People left after 16 get down', '16 उतरने पर बचे लोग'), false],
    [bi('Shells left after giving 26', '26 देने पर बची सीपियाँ'), false],
  ],
  [
    [bi('Money Sarika and Manish spent', 'सारिका और मनीष का खर्च'), true],
    [bi('Flowers Jyoti has left', 'ज्योति के बचे फूल'), false],
    [bi('Pencils with the gift ones', 'तोहफ़े समेत पेंसिल'), true],
  ],
  [
    [bi('Cost of wrapper and ribbons', 'रैपर और रिबन का दाम'), true],
    [bi('Money left in the purse', 'पर्स में बचे पैसे'), false],
    [bi("Zoha's and Javed's flowers", 'जोहा और जावेद के फूल'), true],
    [bi("Ruby's money left", 'रूबी के बचे पैसे'), false],
  ],
];

const FAMILIES: ReadonlyArray<readonly [number, number]> = [
  [20, 30],
  [10, 20],
  [20, 80],
  [14, 6],
  [40, 35],
];

const friends = Object.keys(FRIENDS) as Friend[];

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch6-garland-flowers',
    kind: 'fill_blank',
    title: bi('Garlands and flowers', 'मालाएँ और फूल'),
    rounds: friends.map((f, i) => {
      const { garlands, loose } = FRIENDS[f];
      return numFill(
        bi(`${f}: ${garlands} garlands of 10 and ${loose} flowers = ___ flowers.`, `${FRIEND_HI[f]}: 10 फूलों की ${garlands} मालाएँ और ${loose} फूल = ___ फूल।`),
        total(FRIENDS[f]),
        [garlands + loose, loose * 10 + garlands],
        bi(`${garlands} tens and ${loose} ones make ${total(FRIENDS[f])}.`, `${garlands} दहाई और ${loose} इकाई = ${total(FRIENDS[f])}।`),
        i,
      );
    }),
  },
  {
    id: 'c2-maths-ch6-add-them',
    kind: 'quiz',
    title: bi('Add them', 'जोड़ो'),
    rounds: ADDS.map(sumQuiz),
  },
  {
    id: 'c2-maths-ch6-take-away',
    kind: 'quiz',
    title: bi('Take away', 'घटाओ'),
    rounds: TAKES.map(sumQuiz),
  },
  {
    id: 'c2-maths-ch6-stories',
    kind: 'fill_blank',
    title: bi('Story sums', 'कहानी के सवाल'),
    rounds: STORIES.map((s, i) => {
      const fmt = (n: number) => `${s.unit ?? ''}${n}`;
      return numFill(bi(s.en, s.hi), work(s.a, s.op, s.b), slips(s.a, s.op, s.b), bi(`${s.a} ${s.op} ${s.b} = ${work(s.a, s.op, s.b)}.`, `${s.a} ${s.op} ${s.b} = ${work(s.a, s.op, s.b)}।`), i, fmt);
    }),
  },
  {
    id: 'c2-maths-ch6-add-or-take',
    kind: 'sort',
    title: bi('Add or take away?', 'जोड़ें या घटाएँ?'),
    rounds: SORT.map(set => ({
      prompt: bi('Do we add or take away?', 'जोड़ेंगे या घटाएँगे?'),
      bins: [bi('Add', 'जोड़ो'), bi('Take away', 'घटाओ')],
      items: set.map(([text, adds]) => ({ text, bin: adds ? 0 : 1 })),
      why: bi('Putting together is adding; what is left is taking away.', 'मिलाना जोड़ है; बचा हुआ पता करना घटाना है।'),
    })),
  },
  {
    id: 'c2-maths-ch6-check-daljeet',
    kind: 'true_false',
    title: bi("Check Daljeet's answers", 'दलजीत के उत्तर जाँचो'),
    rounds: [
      ...DALJEET.map(q =>
        tf(bi(`${q.a} ${q.op} ${q.b} = ${q.wrote}`, `${q.a} ${q.op} ${q.b} = ${q.wrote}`), work(q.a, q.op, q.b) === q.wrote, bi(`It is ${work(q.a, q.op, q.b)}.`, `सही उत्तर ${work(q.a, q.op, q.b)} है।`)),
      ),
      tf(bi('22 − 22 = 0', '22 − 22 = 0'), work(22, '−', 22) === 0, bi('Taking away all leaves 0.', 'सब घटाने पर 0 बचता है।')),
      tf(bi('14 − 0 = 14', '14 − 0 = 14'), work(14, '−', 0) === 14, bi('Taking away 0 changes nothing.', '0 घटाने से कुछ नहीं बदलता।')),
      tf(bi('46 − 18 = 28', '46 − 18 = 28'), work(46, '−', 18) === 28, bi('Open a ten: 16 − 8 = 8, 3 − 1 = 2.', 'एक दहाई खोलो: 16 − 8 = 8, 3 − 1 = 2।')),
    ],
  },
  {
    id: 'c2-maths-ch6-fact-family',
    kind: 'match',
    title: bi('Fact families', 'तथ्य परिवार'),
    rounds: FAMILIES.map(([a, b]) => {
      const [first, , third, fourth] = factFamily(a, b);
      const pairs = [first, third, fourth].filter((f): f is [number, Op, number, number] => f !== undefined);
      return {
        prompt: bi(`Match the family of ${a}, ${b} and ${a + b}.`, `${a}, ${b} और ${a + b} का परिवार मिलाओ।`),
        pairs: pairs.map(([x, op, y, z]) => ({ left: num(`${x} ${op} ${y}`), right: num(z) })),
        why: bi(`${a} + ${b} = ${a + b}, so ${a + b} take away one part leaves the other.`, `${a} + ${b} = ${a + b}, तो ${a + b} में से एक भाग घटाने पर दूसरा बचता है।`),
      };
    }),
  },
];

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 6,
  topicId: 'class2.maths.6',
  games: GAMES,
};
