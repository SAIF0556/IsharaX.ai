/**
 * Chapter games for Class 2 Maths, chapter 10: Fun at the Fair (money). Book: Joyful Mathematics, bejm110.pdf /
 * bhjm110.pdf. Game ids start with `c2-maths-ch10-`. Test: __tests__/chapterGames/class2/maths/ch10.test.ts.
 * Answers come from the lessons' `won`, `spent`, `cost`, `total` and `coinsForRupee`.
 */
import { picture } from '@/chapterGames/build';
import { bi, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import {
  BASKETS,
  CHANCES,
  COLOUR_NAME,
  FRIEND,
  ITEM_NAME,
  OLD_COINS,
  PRICE,
  PRIZE,
  RUPAL,
  STORIES,
  SUMS,
  TICKETS,
  YOUR_FAIR,
  balance,
  balloon,
  best,
  coinsForRupee,
  cost,
  spent,
  toWin,
  won,
  type Colour,
  type Item,
} from '@/lineart/lessons/class2/maths/ch10';
import type { Bi } from '@/lineart/scene';

const rs = (n: number): string => `₹${n}`;
const upper = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);
const add = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);
const plus = (xs: readonly number[]): string => xs.map(rs).join(' + ');

const balloonScene = (popped: readonly Colour[]) =>
  picture(d => popped.forEach((c, i) => balloon(d, [160 + (i - (popped.length - 1) / 2) * 76, 100], c, 0.1 + i * 0.3, 26)));

/** Balloon rounds: the book's four, then the amounts it asks for (₹17, ₹22, ₹31) as fewest balloons. */
const BALLOON_ROUNDS: Colour[][] = [['red', 'pink'], ['red', 'green', 'red'], ['blue', 'blue', 'pink'], ['green', 'yellow'], toWin(17), toWin(22), toWin(31)];

/** Sums whose totals differ within each round (match needs a different right side for every left side). */
const MATCH_ROUNDS: number[][][] = [
  [RUPAL.rides, [TICKETS.twenty.price, TICKETS.twenty.price], [TICKETS.fifteen.price, TICKETS.fifteen.price], [FRIEND.left, 20]],
  [BASKETS[0]?.items.map(i => PRICE[i]) ?? [], BASKETS[1]?.items.map(i => PRICE[i]) ?? [], BASKETS[2]?.items.map(i => PRICE[i]) ?? [], BASKETS[0]?.have ?? []],
  SUMS,
  [
    [50, 2, 2],
    [50, 20, 10, 5],
    [50, 10, 5, 1],
    [20, 20, 20],
  ],
  [
    [STORIES.jayant[0], STORIES.jayant[1]],
    [STORIES.kanika[0], STORIES.kanika[1]],
    [STORIES.vivek[0], STORIES.vivek[1]],
  ],
];

/** Can you buy it? Each round is a purse and a few baskets from the book's shop. */
const SORT_ROUNDS: Array<{ have: number; baskets: Item[][] }> = [
  { have: 40, baskets: [['ball', 'pen'], ['curd', 'notebook'], ['bottle'], ['oranges', 'mug'], ['milk', 'pencil'], ['car', 'milk']] },
  { have: 30, baskets: [['notebook', 'car'], ['curd', 'pencil'], ['oranges'], ['milk'], ['ball', 'biscuits']] },
  { have: 50, baskets: [['bottle'], ['milk', 'notebook'], ['crayons', 'ball'], ['curd', 'crayons'], ['bottle', 'pencil']] },
  { have: 20, baskets: [['ball'], ['pen', 'biscuits'], ['curd'], ['notebook', 'biscuits'], ['car', 'pencil'], ['milk']] },
  { have: 60, baskets: [['bottle', 'biscuits'], ['milk', 'curd'], ['oranges', 'crayons'], ['bottle', 'pen'], ['milk', 'oranges']] },
];
const basketText = (items: readonly Item[]): Bi => bi(items.map(i => `${ITEM_NAME[i].en} ${rs(PRICE[i])}`).join(' + '), items.map(i => `${ITEM_NAME[i].hi} ${rs(PRICE[i])}`).join(' + '));

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch10-pop-the-balloon',
    kind: 'quiz',
    title: bi('Pop the balloon', 'गुब्बारा फोड़ो'),
    intro: bi(`Pink ₹${PRIZE.pink}, red ₹${PRIZE.red}, blue ₹${PRIZE.blue}, yellow ₹${PRIZE.yellow}, green ₹${PRIZE.green}.`, `गुलाबी ₹${PRIZE.pink}, लाल ₹${PRIZE.red}, नीला ₹${PRIZE.blue}, पीला ₹${PRIZE.yellow}, हरा ₹${PRIZE.green}।`),
    rounds: BALLOON_ROUNDS.map((p, i) =>
      numQuiz(
        bi(`${upper(p.map(c => COLOUR_NAME[c].en).join(', '))}. How much is won?`, `${p.map(c => COLOUR_NAME[c].hi).join(', ')}। कितना जीता?`),
        won(p),
        [won(p) + 10, p.length],
        bi(`${p.map(c => PRIZE[c]).join(' + ')} = ${won(p)}.`, `${p.map(c => PRIZE[c]).join(' + ')} = ${won(p)}।`),
        i,
        balloonScene(p),
        rs,
      ),
    ),
  },
  {
    id: 'c2-maths-ch10-money-left',
    kind: 'fill_blank',
    title: bi('Spent and left', 'खर्च और बचे'),
    rounds: [
      numFill(bi(`Rupal had ${rs(RUPAL.given)} and spent ${rs(add(RUPAL.rides))}. ___ is left.`, `रूपल के पास ${rs(RUPAL.given)} थे, ${rs(add(RUPAL.rides))} खर्च किए। ___ बचे।`), spent(RUPAL.given, add(RUPAL.rides)), [15, 10], bi('50 − 45 = 5.', '50 − 45 = 5।'), 0, rs),
      numFill(bi(`Her friend had ${rs(FRIEND.given)} and ${rs(FRIEND.left)} is left. She spent ___.`, `मित्र के पास ${rs(FRIEND.given)} थे, ${rs(FRIEND.left)} बचे। खर्च ___।`), spent(FRIEND.given, FRIEND.left), [58, 32], bi('8 + 20 + 20 + 2 = 50, so she spent 42.', '8 + 20 + 20 + 2 = 50, तो खर्च 42।'), 1, rs),
      numFill(bi(`You got ${rs(YOUR_FAIR.given)} and ${rs(YOUR_FAIR.left)} is left. You spent ___.`, `आपको ${rs(YOUR_FAIR.given)} मिले, ${rs(YOUR_FAIR.left)} बचे। खर्च ___।`), spent(YOUR_FAIR.given, YOUR_FAIR.left), [43, 33], bi('40 − 3 = 37.', '40 − 3 = 37।'), 2, rs),
      numFill(bi(`Ajay had ${rs(STORIES.ajay[0])} and spent ${rs(STORIES.ajay[1])}. ___ is left.`, `अजय के पास ${rs(STORIES.ajay[0])} थे, ${rs(STORIES.ajay[1])} खर्च किए। ___ बचे।`), spent(STORIES.ajay[0], STORIES.ajay[1]), [20, 16], bi('58 − 48 = 10.', '58 − 48 = 10।'), 1, rs),
      numFill(bi(`You have ₹55. Oranges and a mug cost ${rs(cost(['oranges', 'mug']))}. ___ is left.`, `आपके पास ₹55 हैं। संतरे और मग ${rs(cost(['oranges', 'mug']))} के। ___ बचे।`), balance(BASKETS[1] ?? { items: [], have: [] }), [25, 5], bi('55 − 40 = 15.', '55 − 40 = 15।'), 0, rs),
    ],
  },
  {
    id: 'c2-maths-ch10-money-sums',
    kind: 'match',
    title: bi('Add the money', 'पैसे जोड़ो'),
    rounds: MATCH_ROUNDS.map(set => ({
      prompt: bi('Match each sum with its total.', 'हर जोड़ को उसके कुल से मिलाओ।'),
      pairs: set.map(xs => ({ left: bi(plus(xs), plus(xs)), right: bi(rs(add(xs)), rs(add(xs))) })),
      why: bi('Add the tens, then the ones.', 'पहले दहाई जोड़ो, फिर इकाई।'),
    })),
  },
  {
    id: 'c2-maths-ch10-enough',
    kind: 'true_false',
    title: bi('Is it enough?', 'क्या पैसे काफ़ी हैं?'),
    rounds: [
      tf(bi('₹30 is enough for a notebook ₹15 and curd ₹28.', '₹30 में कॉपी ₹15 और दही ₹28 आ जाएँगे।'), balance(BASKETS[0] ?? { items: [], have: [] }) >= 0, bi('15 + 28 = 43. ₹13 more is needed.', '15 + 28 = 43। ₹13 और चाहिए।')),
      tf(bi('₹55 is enough for oranges ₹30 and a mug ₹10.', '₹55 में संतरे ₹30 और मग ₹10 आ जाएँगे।'), balance(BASKETS[1] ?? { items: [], have: [] }) >= 0, bi('30 + 10 = 40, and ₹15 is left.', '30 + 10 = 40, और ₹15 बचेंगे।')),
      tf(bi('₹40 is enough for crayons, a ball and a bottle.', '₹40 में क्रेयॉन, गेंद और बोतल आ जाएँगे।'), balance(BASKETS[2] ?? { items: [], have: [] }) >= 0, bi('20 + 20 + 55 = 95. ₹55 more is needed.', '20 + 20 + 55 = 95। ₹55 और चाहिए।')),
      tf(bi(`${rs(RUPAL.given)} is enough for rides of ${plus(RUPAL.rides)}.`, `${rs(RUPAL.given)} में ${plus(RUPAL.rides)} के झूले हो जाएँगे।`), add(RUPAL.rides) <= RUPAL.given, bi('10 + 20 + 15 = 45, and ₹5 is left.', '10 + 20 + 15 = 45, और ₹5 बचेंगे।')),
      tf(bi(`₹20 is enough for 2 tickets of ${rs(TICKETS.fifteen.price)}.`, `₹20 में ${rs(TICKETS.fifteen.price)} वाले 2 टिकट आ जाएँगे।`), TICKETS.fifteen.price * TICKETS.fifteen.count <= 20, bi('15 + 15 = 30, more than 20.', '15 + 15 = 30, जो 20 से अधिक है।')),
      tf(bi(`${rs(CHANCES.price)} gives ${CHANCES.count} chances to pop balloons.`, `${rs(CHANCES.price)} में गुब्बारे फोड़ने के ${CHANCES.count} अवसर मिलते हैं।`), true, bi('3 chances cost ₹10.', '₹10 में 3 अवसर।')),
    ],
  },
  {
    id: 'c2-maths-ch10-how-much',
    kind: 'quiz',
    title: bi('How much money?', 'कितने पैसे?'),
    rounds: [
      numQuiz(bi(`Jayant spends ${rs(STORIES.jayant[0])} on pens and ${rs(STORIES.jayant[1])} on notebooks. In all?`, `जयंत ने पेन पर ${rs(STORIES.jayant[0])}, कॉपियों पर ${rs(STORIES.jayant[1])} खर्च किए। कुल?`), add(STORIES.jayant), [55, 15], bi('25 + 40 = 65.', '25 + 40 = 65।'), 0, undefined, rs),
      numQuiz(bi(`Meera has ${rs(STORIES.kanika[0])}. Kanika has ${rs(STORIES.kanika[1])} more. Kanika has?`, `मीरा के पास ${rs(STORIES.kanika[0])}। कनिका के पास ${rs(STORIES.kanika[1])} अधिक। कनिका के पास?`), add(STORIES.kanika), [29, 47], bi('43 + 14 = 57.', '43 + 14 = 57।'), 1, undefined, rs),
      numQuiz(bi(`Bread ${rs(STORIES.vivek[0])}, chocolate ${rs(STORIES.vivek[1])}. How much does Vivek need?`, `ब्रैड ${rs(STORIES.vivek[0])}, चॉकलेट ${rs(STORIES.vivek[1])}। विवेक को कितने चाहिए?`), add(STORIES.vivek), [30, 80], bi('30 + 60 = 90.', '30 + 60 = 90।'), 2, undefined, rs),
      numQuiz(bi(`2 tickets of ${rs(TICKETS.twenty.price)}. How much?`, `${rs(TICKETS.twenty.price)} वाले 2 टिकट। कितने पैसे?`), TICKETS.twenty.price * TICKETS.twenty.count, [22, 30], bi('20 + 20 = 40.', '20 + 20 = 40।'), 1, undefined, rs),
      numQuiz(bi('The most Matru can win with 3 different balloons?', '3 अलग रंग के गुब्बारों से मटरू सबसे अधिक कितना जीते?'), won(best(3)), [60, 30], bi('Green, yellow, blue: 20 + 10 + 5 = 35.', 'हरा, पीला, नीला: 20 + 10 + 5 = 35।'), 0, undefined, rs),
      numQuiz(bi('How many 25 paise coins make ₹1?', '25 पैसे के कितने सिक्के ₹1 बनाते हैं?'), coinsForRupee(25), [2, 5], bi('25 + 25 + 25 + 25 = 100 paise.', '25 + 25 + 25 + 25 = 100 पैसे।'), 2),
    ],
  },
  {
    id: 'c2-maths-ch10-smallest-first',
    kind: 'order',
    title: bi('Smallest first', 'सबसे छोटा पहले'),
    rounds: [
      { prompt: bi('Put the coins in order, smallest first.', 'सिक्कों को सबसे छोटे से क्रम में लगाओ।'), items: [1, 2, 5, 10].map(v => bi(rs(v), rs(v))), why: bi('₹1 is the smallest coin.', '₹1 सबसे छोटा सिक्का है।') },
      { prompt: bi('Put the notes in order, smallest first.', 'नोटों को सबसे छोटे से क्रम में लगाओ।'), items: [20, 50, 100, 500].map(v => bi(rs(v), rs(v))), why: bi('20 < 50 < 100 < 500.', '20 < 50 < 100 < 500।') },
      { prompt: bi('Put the old coins in order, smallest first.', 'पुराने सिक्कों को सबसे छोटे से क्रम में लगाओ।'), items: OLD_COINS.map(p => bi(`${p} paise`, `${p} पैसे`)), why: bi('10, 20, 25, then 50 paise.', '10, 20, 25, फिर 50 पैसे।') },
      {
        prompt: bi('Put the balloons in order of prize, smallest first.', 'गुब्बारों को इनाम के क्रम में लगाओ, छोटे से।'),
        items: (['pink', 'red', 'blue', 'yellow'] as Colour[]).map(c => bi(`${COLOUR_NAME[c].en} ${rs(PRIZE[c])}`, `${COLOUR_NAME[c].hi} ${rs(PRIZE[c])}`)),
        why: bi('Pink ₹1, red ₹2, blue ₹5, yellow ₹10.', 'गुलाबी ₹1, लाल ₹2, नीला ₹5, पीला ₹10।'),
      },
      {
        prompt: bi('Put the things in order of price, cheapest first.', 'चीज़ों को दाम के क्रम में लगाओ, सस्ती पहले।'),
        items: (['pencil', 'biscuits', 'notebook', 'curd'] as Item[]).map(i => bi(`${ITEM_NAME[i].en} ${rs(PRICE[i])}`, `${ITEM_NAME[i].hi} ${rs(PRICE[i])}`)),
        why: bi('₹3, ₹5, ₹15, then ₹28.', '₹3, ₹5, ₹15, फिर ₹28।'),
      },
    ],
  },
  {
    id: 'c2-maths-ch10-can-you-buy',
    kind: 'sort',
    title: bi('Can you buy it?', 'क्या खरीद सकते हो?'),
    rounds: SORT_ROUNDS.map(r => ({
      prompt: bi(`You have ${rs(r.have)}. Sort the shopping.`, `आपके पास ${rs(r.have)} हैं। खरीदारी छाँटो।`),
      bins: [bi(`${rs(r.have)} is enough`, `${rs(r.have)} काफ़ी हैं`), bi('Need more money', 'और पैसे चाहिए')],
      items: r.baskets.map(b => ({ text: basketText(b), bin: cost(b) <= r.have ? 0 : 1 })),
      why: bi(`Add the prices and compare with ${rs(r.have)}.`, `दाम जोड़ो और ${rs(r.have)} से तुलना करो।`),
    })),
  },
];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 10,
  topicId: 'class2.maths.10',
  games: GAMES,
};
