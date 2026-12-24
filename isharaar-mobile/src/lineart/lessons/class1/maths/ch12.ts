/**
 * Picture lessons for Class 1 Maths, chapter 12: How Much Can We Spend? (Money) (हम कितना खर्च कर सकते हैं? (रुपये और पैसे)).
 * Book: Joyful Mathematics, aejm112.pdf / ahjm112.pdf.
 *
 * Coins and notes, Rahim Kaka's toys and their prices, paying for the ball, money still needed, adding up money,
 * one amount made in different ways, the same amount on two trays, and saving in a gullak. Our own sentences and
 * drawings; coins and notes are plain shapes with the value on them. Every total is worked out from the pieces.
 */
import { bi, pickNumber, pickWord } from '@/lineart/gen/class1/maths/kit';
import {
  cashPicture,
  cashSum,
  cashTotal,
  cashValue,
  gullakPicture,
  makeAmountPicture,
  needMorePicture,
  payPicture,
  TOY_WORDS,
  toyShopPicture,
  twoTraysPicture,
  type Cash,
  type Toy,
} from '@/lineart/gen/class1/maths/pictures12';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's money and prices (the ₹10 toy's name is our reading of the picture). */
export const CH12 = {
  coins: ['c1', 'c2', 'c5', 'c10'],
  notes: ['n10', 'n20', 'n50', 'n100'],
  toys: [
    ['car', 14],
    ['elephant', 15],
    ['ball', 20],
    ['flute', 10],
  ],
  ballCoins: ['c5', 'c5', 'c5', 'c5'],
  ballNotes: ['n10', 'n10'],
  riya: ['n10'],
  together: 30,
  totals: [
    { cash: ['c1', 'c1', 'c5'], options: [11, 7, 3] },
    { cash: ['n10', 'c2', 'c2', 'c2'], options: [13, 18, 16] },
    { cash: ['c5', 'c5', 'c5', 'c2', 'c2'], options: [9, 19, 17] },
  ],
  make: [
    { amount: 20, ways: [['n10', 'n10'], ['n10', 'c5', 'c5'], ['c5', 'c5', 'c5', 'c5']] },
    { amount: 10, ways: [['c5', 'c5'], ['c5', 'c2', 'c2', 'c1']] },
    { amount: 13, ways: [['n10', 'c2', 'c1'], ['c5', 'c5', 'c2', 'c1']] },
    { amount: 8, ways: [['c5', 'c2', 'c1'], ['c2', 'c2', 'c2', 'c2']] },
  ],
  same: [
    [['c5', 'n10'], ['c5', 'c5', 'c5']],
    [['c5', 'c2'], ['c1', 'c1', 'c5']],
    [['c5', 'c5', 'c2'], ['n10', 'c2']],
  ],
  saving: { coin: 'c2', days: 5 },
} as const satisfies {
  coins: readonly Cash[];
  notes: readonly Cash[];
  toys: readonly (readonly [Toy, number])[];
  ballCoins: readonly Cash[];
  ballNotes: readonly Cash[];
  riya: readonly Cash[];
  together: number;
  totals: readonly { cash: readonly Cash[]; options: readonly number[] }[];
  make: readonly { amount: number; ways: readonly (readonly Cash[])[] }[];
  same: readonly (readonly [readonly Cash[], readonly Cash[]])[];
  saving: { coin: Cash; days: number };
};

const price = (toy: Toy): number => CH12.toys.find(([t]) => t === toy)?.[1] ?? 0;
const toyWord = (toy: Toy) => TOY_WORDS[toy];
/** "₹10 + ₹2 + ₹1" as an option (the same in both languages). */
const sumOption = (cs: readonly Cash[]) => bi(cashSum(cs), cashSum(cs));

const coinsNotes: Lesson = {
  id: 'c1-maths-ch12-coins-notes',
  section: 'money',
  title: bi('Coins and notes', 'सिक्के और नोट'),
  steps: [
    step(
      'coins',
      bi('Coins are round. Here are ₹1, ₹2, ₹5 and ₹10 coins.', 'सिक्के गोल होते हैं। ये ₹1, ₹2, ₹5 और ₹10 के सिक्के हैं।'),
      d => cashPicture(d, CH12.coins, { names: true }),
      ['coin'],
      pickWord(
        bi('Which coin is worth the most?', 'किस सिक्के का मूल्य सबसे ज़्यादा है?'),
        [bi('₹1', '₹1'), bi('₹5', '₹5'), bi('₹10', '₹10')],
        bi('₹10', '₹10'),
        bi('10 is more than 5 and 1.', '10, 5 और 1 से ज़्यादा है।'),
      ),
    ),
    step(
      'notes',
      bi('Notes are paper. Here are ₹10, ₹20, ₹50 and ₹100 notes.', 'नोट काग़ज़ के होते हैं। ये ₹10, ₹20, ₹50 और ₹100 के नोट हैं।'),
      d => cashPicture(d, CH12.notes, { names: true }),
      ['more'],
      pickWord(
        bi('Which note is worth the most?', 'किस नोट का मूल्य सबसे ज़्यादा है?'),
        [bi('₹20', '₹20'), bi('₹100', '₹100'), bi('₹50', '₹50')],
        bi('₹100', '₹100'),
        bi('100 is the biggest number here.', 'यहाँ 100 सबसे बड़ी संख्या है।'),
      ),
    ),
    step(
      'same-ten',
      bi('A ₹10 coin and a ₹10 note are worth the same.', '₹10 का सिक्का और ₹10 का नोट बराबर हैं।'),
      d => twoTraysPicture(d, ['c10'], ['n10'], { equal: true }),
      ['coin', 'same'],
      pickWord(
        bi('Which one buys more?', 'किससे ज़्यादा ख़रीद सकते हैं?'),
        [bi('The ₹10 coin', '₹10 का सिक्का'), bi('The ₹10 note', '₹10 का नोट'), bi('Both the same', 'दोनों बराबर')],
        bi('Both the same', 'दोनों बराबर'),
        bi('Both are worth ₹10.', 'दोनों का मूल्य ₹10 है।'),
      ),
    ),
  ],
};

const ballCost = price('ball');
const toySeller: Lesson = {
  id: 'c1-maths-ch12-toy-seller',
  section: 'toys',
  title: bi("Rahim Kaka's toys", 'रहीम काका के खिलौने'),
  steps: [
    step(
      'prices',
      bi('Rahim Kaka sells toys. Each toy has a price tag.', 'रहीम काका खिलौने बेचते हैं। हर खिलौने पर कीमत लिखी है।'),
      d => toyShopPicture(d, CH12.toys),
      ['toy', 'price', 'shopkeeper'],
      pickWord(
        bi(`Which toy costs ₹${price('elephant')}?`, `किस खिलौने की कीमत ₹${price('elephant')} है?`),
        [toyWord('car'), toyWord('elephant'), toyWord('ball')],
        toyWord('elephant'),
        bi(`The elephant's tag says ₹${price('elephant')}.`, `हाथी पर ₹${price('elephant')} लिखा है।`),
      ),
    ),
    step(
      'ball-coins',
      bi(`The ball costs ₹${ballCost}. Riya pays with ₹5 coins.`, `गेंद की कीमत ₹${ballCost} है। रिया ₹5 के सिक्के देती है।`),
      d => payPicture(d, 'ball', ballCost, CH12.ballCoins),
      ['ball', 'coin', 'pay'],
      pickNumber(
        bi('How many ₹5 coins does Riya give?', 'रिया ₹5 के कितने सिक्के देती है?'),
        [3, CH12.ballCoins.length, 5],
        CH12.ballCoins.length,
        bi(`${cashSum(CH12.ballCoins)} = ₹${cashTotal(CH12.ballCoins)}.`, `${cashSum(CH12.ballCoins)} = ₹${cashTotal(CH12.ballCoins)}।`),
      ),
    ),
    step(
      'ball-notes',
      bi('Sahil pays for the same ball with ₹10 notes.', 'साहिल वही गेंद ₹10 के नोटों से ख़रीदता है।'),
      d => payPicture(d, 'ball', ballCost, CH12.ballNotes),
      ['ball', 'pay'],
      pickNumber(
        bi('How many ₹10 notes does Sahil give?', 'साहिल ₹10 के कितने नोट देता है?'),
        [1, CH12.ballNotes.length, 3],
        CH12.ballNotes.length,
        bi(`${cashSum(CH12.ballNotes)} = ₹${cashTotal(CH12.ballNotes)}.`, `${cashSum(CH12.ballNotes)} = ₹${cashTotal(CH12.ballNotes)}।`),
      ),
    ),
    step(
      'for-ten',
      bi('You have one ₹10 note. Look at the price tags.', 'तुम्हारे पास ₹10 का एक नोट है। कीमतें देखो।'),
      d => toyShopPicture(d, CH12.toys, { purse: CH12.riya }),
      ['toy', 'price', 'enough'],
      pickWord(
        bi('Which toy can you buy with ₹10?', '₹10 में कौन-सा खिलौना ख़रीद सकते हो?'),
        [toyWord('car'), toyWord('flute'), toyWord('ball')],
        toyWord('flute'),
        bi(`The flute costs ₹${price('flute')}. The others cost more.`, `बाँसुरी ₹${price('flute')} की है। बाक़ी महँगे हैं।`),
      ),
    ),
  ],
};

const carCost = price('car');
const riyaHas = cashTotal(CH12.riya);
const pairCost = price('car') + price('elephant');
const enough: Lesson = {
  id: 'c1-maths-ch12-enough',
  section: 'toys',
  title: bi('Is it enough?', 'क्या पैसे पूरे हैं?'),
  steps: [
    step(
      'need-more',
      bi(`Riya has ₹${riyaHas}. The car costs ₹${carCost}. Count on from ${riyaHas}.`, `रिया के पास ₹${riyaHas} हैं। कार ₹${carCost} की है। ${riyaHas} से आगे गिनो।`),
      d => needMorePicture(d, 'car', carCost, CH12.riya, { reveal: false }),
      ['car', 'more', 'enough'],
      pickNumber(
        bi('How much more does Riya need?', 'रिया को और कितने रुपये चाहिए?'),
        [carCost - riyaHas - 1, carCost - riyaHas, carCost - riyaHas + 1],
        carCost - riyaHas,
        bi(`₹${riyaHas} + ₹${carCost - riyaHas} = ₹${carCost}.`, `₹${riyaHas} + ₹${carCost - riyaHas} = ₹${carCost}।`),
      ),
    ),
    step(
      'together',
      bi(`Riya and Sahil have ₹${CH12.together} together. They pick two toys.`, `रिया और साहिल के पास कुल ₹${CH12.together} हैं। वे दो खिलौने चुनते हैं।`),
      d => toyShopPicture(d, CH12.toys, { purse: ['n10', 'n20'] }),
      ['together', 'toy', 'total'],
      pickWord(
        bi(`Which two toys can they buy with ₹${CH12.together}?`, `₹${CH12.together} में कौन-से दो खिलौने आएँगे?`),
        [bi('Ball and car', 'गेंद और कार'), bi('Car and elephant', 'कार और हाथी'), bi('Ball and elephant', 'गेंद और हाथी')],
        bi('Car and elephant', 'कार और हाथी'),
        bi(`₹${price('car')} + ₹${price('elephant')} = ₹${pairCost}, less than ₹${CH12.together}.`, `₹${price('car')} + ₹${price('elephant')} = ₹${pairCost}, ₹${CH12.together} से कम।`),
      ),
    ),
  ],
};

const totals: Lesson = {
  id: 'c1-maths-ch12-totals',
  section: 'count',
  title: bi('How much money?', 'कितने रुपये?'),
  steps: CH12.totals.map(({ cash, options }, k) =>
    step(
      `total-${k + 1}`,
      k === 0 ? bi('Add the coins one by one.', 'सिक्कों को एक-एक करके जोड़ो।') : bi('Start with the biggest one. Then add the rest.', 'सबसे बड़े से शुरू करो। फिर बाक़ी जोड़ो।'),
      d => cashPicture(d, cash, { sum: true, reveal: false }),
      ['coin', 'total', 'add'],
      pickNumber(bi('How much money in all?', 'कुल कितने रुपये?'), [...options], cashTotal(cash), bi(`${cashSum(cash)} = ₹${cashTotal(cash)}.`, `${cashSum(cash)} = ₹${cashTotal(cash)}।`)),
    ),
  ),
};

/** For each amount: one right way and two near misses, as options. */
const MAKE_CHECKS: Record<number, readonly (readonly Cash[])[]> = {
  20: [
    ['n10', 'c5', 'c5'],
    ['n10', 'c5'],
    ['c5', 'c5', 'c5'],
  ],
  10: [
    ['c5', 'c2', 'c2', 'c1'],
    ['c5', 'c2', 'c2'],
    ['c5', 'c5', 'c1'],
  ],
  13: [
    ['n10', 'c2', 'c1'],
    ['n10', 'c2'],
    ['c5', 'c5', 'c2'],
  ],
  8: [
    ['c5', 'c2', 'c1'],
    ['c5', 'c2'],
    ['c5', 'c2', 'c2'],
  ],
};

const make: Lesson = {
  id: 'c1-maths-ch12-make',
  section: 'count',
  title: bi('Many ways to make it', 'एक रक़म, कई तरीक़े'),
  steps: CH12.make.map(({ amount, ways }, k) => {
    const choices = MAKE_CHECKS[amount] ?? [];
    const right = choices.find(c => cashTotal(c) === amount) ?? [];
    const order = [choices[(k + 1) % 3], choices[(k + 2) % 3], choices[k % 3]].filter((c): c is readonly Cash[] => c !== undefined);
    return step(
      `make-${amount}`,
      bi(`₹${amount} can be made in different ways.`, `₹${amount} अलग-अलग तरीक़ों से बनते हैं।`),
      d => makeAmountPicture(d, amount, ways),
      ['same', 'total'],
      pickWord(bi(`Which one makes ₹${amount}?`, `किससे ₹${amount} बनते हैं?`), order.map(sumOption), sumOption(right), bi(`${cashSum(right)} = ₹${amount}.`, `${cashSum(right)} = ₹${amount}।`)),
    );
  }),
};

const [same1, same2, same3] = CH12.same;
const same: Lesson = {
  id: 'c1-maths-ch12-same-amount',
  section: 'count',
  title: bi('Same money, different coins', 'रुपये बराबर, सिक्के अलग'),
  steps: [
    step(
      'same-15',
      bi('The two trays look different. Count each one.', 'दोनों थालियाँ अलग दिखती हैं। हर एक को गिनो।'),
      d => twoTraysPicture(d, same1[0], same1[1], { totals: false, equal: true }),
      ['same', 'coin'],
      pickNumber(bi('How much is on each tray?', 'हर थाली में कितने रुपये हैं?'), [10, cashTotal(same1[0]), 20], cashTotal(same1[0]), bi(`${cashSum(same1[0])} = ${cashSum(same1[1])} = ₹${cashTotal(same1[0])}.`, `${cashSum(same1[0])} = ${cashSum(same1[1])} = ₹${cashTotal(same1[0])}।`)),
    ),
    step(
      'same-7',
      bi(`${cashSum(same2[0])} on this tray. Find the same amount.`, `इस थाली में ${cashSum(same2[0])}। उतने ही रुपये ढूँढो।`),
      d => twoTraysPicture(d, same2[0], same2[1], { totals: false }),
      ['same', 'coin'],
      pickWord(
        bi(`Which is the same as ${cashSum(same2[0])}?`, `${cashSum(same2[0])} के बराबर कौन है?`),
        [sumOption(['c5', 'c1']), sumOption(same2[1]), sumOption(['c2', 'c2', 'c2'])],
        sumOption(same2[1]),
        bi(`Both make ₹${cashTotal(same2[0])}.`, `दोनों से ₹${cashTotal(same2[0])} बनते हैं।`),
      ),
    ),
    step(
      'same-12',
      bi('A note and a coin can match three coins.', 'एक नोट और एक सिक्का तीन सिक्कों के बराबर हो सकते हैं।'),
      d => twoTraysPicture(d, same3[0], same3[1], { totals: false, equal: true }),
      ['same', 'coin'],
      pickNumber(bi('How much is on each tray?', 'हर थाली में कितने रुपये हैं?'), [11, cashTotal(same3[0]), 13], cashTotal(same3[0]), bi(`${cashSum(same3[0])} = ${cashSum(same3[1])} = ₹${cashTotal(same3[0])}.`, `${cashSum(same3[0])} = ${cashSum(same3[1])} = ₹${cashTotal(same3[0])}।`)),
    ),
  ],
};

const saved = cashValue(CH12.saving.coin) * CH12.saving.days;
const save: Lesson = {
  id: 'c1-maths-ch12-gullak',
  section: 'save',
  title: bi('Saving in a gullak', 'गुल्लक में बचत'),
  steps: [
    step(
      'days',
      bi(`Each day, put one ₹${cashValue(CH12.saving.coin)} coin in the gullak.`, `हर दिन गुल्लक में ₹${cashValue(CH12.saving.coin)} का एक सिक्का डालो।`),
      d => gullakPicture(d, CH12.saving.coin, CH12.saving.days, { reveal: false }),
      ['coin', 'day', 'more'],
      pickNumber(
        bi(`How much after ${CH12.saving.days} days?`, `${CH12.saving.days} दिन बाद कितने रुपये?`),
        [saved - 2, saved, saved + 2],
        saved,
        bi(`${Array.from({ length: CH12.saving.days }, () => `₹${cashValue(CH12.saving.coin)}`).join(' + ')} = ₹${saved}.`, `${Array.from({ length: CH12.saving.days }, () => `₹${cashValue(CH12.saving.coin)}`).join(' + ')} = ₹${saved}।`),
      ),
    ),
    step(
      'spend',
      bi(`The gullak has ₹${saved} now. Saving helps you buy a toy.`, `अब गुल्लक में ₹${saved} हैं। बचत से खिलौना ख़रीद सकते हो।`),
      d => gullakPicture(d, CH12.saving.coin, CH12.saving.days),
      ['toy', 'enough'],
      pickWord(
        bi(`Which toy can you buy with ₹${saved}?`, `₹${saved} में कौन-सा खिलौना आएगा?`),
        [toyWord('elephant'), toyWord('ball'), toyWord('flute')],
        toyWord('flute'),
        bi(`The flute costs ₹${price('flute')}.`, `बाँसुरी ₹${price('flute')} की है।`),
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 12,
  topicId: 'class1.maths.12',
  title: chapterTitle(1, 'maths', 12),
  sections: [
    { id: 'money', title: bi('Coins and notes', 'सिक्के और नोट'), ref: '12' },
    { id: 'toys', title: bi("Rahim Kaka's toys", 'रहीम काका के खिलौने'), ref: '12' },
    { id: 'count', title: bi('Counting money', 'रुपये गिनना'), ref: '12' },
    { id: 'save', title: bi('Saving money', 'पैसों की बचत'), ref: '12' },
  ],
  lessons: [coinsNotes, toySeller, enough, totals, make, same, save],
};
