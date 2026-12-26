/**
 * Chapter games for Class 1 Maths, chapter 12: How Much Can We Spend? (Money) (हम कितना खर्च कर सकते हैं? (रुपये और पैसे)).
 * Book: Joyful Mathematics, aejm112.pdf / ahjm112.pdf.
 *
 * Counting money from pictures, can-I-buy-it sorting, matching the same amount, money still needed, least to most,
 * and true or false. Our own amounts and prices; every total is worked out from the coins and notes.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { cashPicture, cashSum, cashTotal, cashValue, type Cash } from '@/lineart/gen/class1/maths/pictures12';
import type { Bi } from '@/lineart/scene';

/** How-much rounds: the money shown. */
export const COUNT_ROUNDS: readonly (readonly Cash[])[] = [
  ['n10', 'c5'],
  ['c2', 'c2', 'c2', 'c1'],
  ['n20', 'n10'],
  ['c10', 'c5', 'c1'],
  ['n20', 'c2', 'c2'],
  ['c5', 'c5', 'c1', 'c1'],
];

/** Toys and their prices for the shopping games (our own). */
export const SHOP: Record<string, { word: Bi; price: number }> = {
  balloon: { word: bi('Balloon', 'गुब्बारा'), price: 3 },
  top: { word: bi('Top', 'लट्टू'), price: 5 },
  kite: { word: bi('Kite', 'पतंग'), price: 8 },
  flute: { word: bi('Flute', 'बाँसुरी'), price: 10 },
  car: { word: bi('Car', 'कार'), price: 14 },
  elephant: { word: bi('Elephant', 'हाथी'), price: 15 },
  ball: { word: bi('Ball', 'गेंद'), price: 20 },
  drum: { word: bi('Drum', 'ढोल'), price: 25 },
};

/** Can-I-buy rounds: money in hand and the toys to sort. */
export const BUY_ROUNDS: readonly { have: number; toys: readonly string[] }[] = [
  { have: 10, toys: ['flute', 'top', 'car', 'ball'] },
  { have: 15, toys: ['elephant', 'kite', 'ball', 'drum'] },
  { have: 8, toys: ['kite', 'balloon', 'flute', 'car'] },
  { have: 20, toys: ['ball', 'car', 'drum'] },
  { have: 5, toys: ['top', 'balloon', 'kite', 'elephant'] },
];

/** Match rounds: pairs of money that make the same amount (all amounts different inside a round). */
export const MATCH_ROUNDS: readonly (readonly (readonly [readonly Cash[], readonly Cash[]])[])[] = [
  [
    [['c5', 'c5'], ['n10']],
    [['c2', 'c2', 'c1'], ['c5']],
    [['n10', 'n10'], ['n20']],
  ],
  [
    [['c5', 'n10'], ['c5', 'c5', 'c5']],
    [['c5', 'c2'], ['c1', 'c1', 'c5']],
    [['c5', 'c5', 'c2'], ['n10', 'c2']],
  ],
  [
    [['c1', 'c1'], ['c2']],
    [['c2', 'c2', 'c2'], ['c5', 'c1']],
    [['n10', 'c5', 'c5'], ['n20']],
    [['c5', 'c2', 'c2'], ['c5', 'c2', 'c1', 'c1']],
  ],
  [
    [['n50', 'n50'], ['n100']],
    [['n20', 'n20', 'n10'], ['n50']],
    [['n10', 'n10', 'n10'], ['n20', 'n10']],
  ],
  [
    [['c2', 'c2', 'c2', 'c2'], ['c5', 'c2', 'c1']],
    [['c10'], ['n10']],
    [['c5', 'c5', 'c5', 'c5'], ['n10', 'n10']],
  ],
];

/** Need-more rounds: the price and the money in hand. */
export const NEED_ROUNDS: readonly (readonly [string, number])[] = [
  ['car', 10],
  ['ball', 15],
  ['kite', 5],
  ['drum', 20],
  ['elephant', 10],
];

/** Order rounds: money from least to most (already in order). */
export const ORDER_ROUNDS: readonly (readonly (readonly Cash[])[])[] = [
  [['c2'], ['c5'], ['n10'], ['n20']],
  [['c5', 'c2'], ['n10'], ['n10', 'c5']],
  [['n10', 'c1'], ['n10', 'c2', 'c2'], ['n20']],
  [['c5', 'c5', 'c1'], ['n10', 'c2'], ['n10', 'c5'], ['n20', 'c1']],
  [['n20'], ['n50'], ['n50', 'n20'], ['n100']],
];

/** True-or-false claims: the money and the amount claimed. */
export const CLAIMS: readonly (readonly [readonly Cash[], number])[] = [
  [['c5', 'c5'], 10],
  [['n10', 'n10'], 30],
  [['c2', 'c2', 'c2'], 6],
  [['c5', 'c2'], 8],
  [['n20', 'c5'], 25],
  [['n50', 'n20'], 60],
];

const sumBi = (cs: readonly Cash[]): Bi => bi(cashSum(cs), cashSum(cs));

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 12,
  topicId: 'class1.maths.12',
  games: [
    {
      id: 'c1-maths-ch12-how-much',
      kind: 'quiz',
      title: bi('How much money?', 'कितने रुपये?'),
      intro: bi('Read the number on each coin and note. Add them up.', 'हर सिक्के और नोट पर लिखी संख्या पढ़ो। सबको जोड़ो।'),
      rounds: COUNT_ROUNDS.map(cs => {
        const total = cashTotal(cs);
        const small = Math.min(...cs.map(cashValue));
        return numberQuiz(
          bi('How much money is here?', 'यहाँ कितने रुपये हैं?'),
          total,
          [total - small, total, total + small],
          bi(`${cashSum(cs)} = ₹${total}.`, `${cashSum(cs)} = ₹${total}।`),
          picture(d => cashPicture(d, cs)),
        );
      }),
    },
    {
      id: 'c1-maths-ch12-can-buy',
      kind: 'sort',
      title: bi('Can I buy it?', 'क्या मैं ख़रीद सकता हूँ?'),
      intro: bi('Look at your money. Is it enough for each toy?', 'अपने रुपये देखो। क्या हर खिलौने के लिए पूरे हैं?'),
      rounds: BUY_ROUNDS.map(({ have, toys }) => ({
        prompt: bi(`You have ₹${have}. Sort the toys.`, `तुम्हारे पास ₹${have} हैं। खिलौने छाँटो।`),
        bins: [bi('Can buy', 'ख़रीद सकते हैं'), bi('Need more money', 'और रुपये चाहिए')],
        items: toys.map(t => {
          const toy = SHOP[t] ?? { word: bi(t, t), price: 0 };
          return { text: bi(`${toy.word.en} ₹${toy.price}`, `${toy.word.hi} ₹${toy.price}`), bin: toy.price <= have ? 0 : 1 };
        }),
        why: bi(`A toy of ₹${have} or less can be bought with ₹${have}.`, `₹${have} या उससे कम का खिलौना ₹${have} में आ जाता है।`),
      })),
    },
    {
      id: 'c1-maths-ch12-same-money',
      kind: 'match',
      title: bi('Same money', 'बराबर रुपये'),
      intro: bi('Different coins can make the same money. Join the pairs.', 'अलग सिक्कों से भी बराबर रुपये बनते हैं। जोड़े मिलाओ।'),
      rounds: MATCH_ROUNDS.map(r => ({
        prompt: bi('Join the ones that make the same money.', 'बराबर रुपये वालों को मिलाओ।'),
        pairs: r.map(([a, b]) => ({ left: sumBi(a), right: sumBi(b) })),
        why: bi(r.map(([a]) => `₹${cashTotal(a)}`).join(', ') + ' on both sides.', 'दोनों ओर ' + r.map(([a]) => `₹${cashTotal(a)}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch12-need-more',
      kind: 'fill_blank',
      title: bi('How much more?', 'और कितने?'),
      intro: bi('Count on from the money you have to the price.', 'अपने रुपयों से कीमत तक आगे गिनो।'),
      rounds: NEED_ROUNDS.map(([t, have]) => {
        const toy = SHOP[t] ?? { word: bi(t, t), price: have };
        const more = toy.price - have;
        return fillNumber(
          bi(`${toy.word.en} costs ₹${toy.price}. I have ₹${have}. I need ₹___ more.`, `${toy.word.hi} ₹${toy.price} का है। मेरे पास ₹${have} हैं। ₹___ और चाहिए।`),
          more,
          [more - 1, more, more + 1],
          bi(`₹${have} + ₹${more} = ₹${toy.price}.`, `₹${have} + ₹${more} = ₹${toy.price}।`),
        );
      }),
    },
    {
      id: 'c1-maths-ch12-least-to-most',
      kind: 'order',
      title: bi('Least to most', 'कम से ज़्यादा'),
      intro: bi('Count each one. Put the least money first.', 'हर एक गिनो। सबसे कम रुपये पहले रखो।'),
      rounds: ORDER_ROUNDS.map(r => ({
        prompt: bi('Least money first.', 'सबसे कम रुपये पहले।'),
        items: r.map(sumBi),
        why: bi(r.map(cs => `₹${cashTotal(cs)}`).join(', ') + '.', r.map(cs => `₹${cashTotal(cs)}`).join(', ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Add the money. Is the total right?', 'रुपये जोड़ो। क्या कुल सही है?'),
      rounds: CLAIMS.map(([cs, n]) => {
        const total = cashTotal(cs);
        return {
          statement: bi(`${cashSum(cs)} = ₹${n}`, `${cashSum(cs)} = ₹${n}`),
          isTrue: total === n,
          why: total === n ? bi(`Yes, it makes ₹${total}.`, `हाँ, ₹${total} बनते हैं।`) : bi(`It makes ₹${total}, not ₹${n}.`, `₹${total} बनते हैं, ₹${n} नहीं।`),
        };
      }),
    },
  ],
};
