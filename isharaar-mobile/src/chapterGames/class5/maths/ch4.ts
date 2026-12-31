/**
 * Chapter games for Class 5 Maths, chapter 4: We the Travellers — II (हम हैं यात्री – 2). Book: Maths Mela,
 * eemm104.pdf / ehmm104.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch4-`. Test: __tests__/chapterGames/class5/maths/ch4.test.ts.
 *
 * Most numbers are the book's own exercises; each answer is computed. Wrong options are the usual slips: adding
 * without carrying, subtracting the smaller digit from the bigger one, or being off by a place.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { columnWork, g } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { num, numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { CERTS, COUNCIL, EVEN_LIST, PEAKS, TRUCK, councilSpend, isPal, maryLeft, quickSum, torchOn, truckLoaded } from '@/lineart/lessons/class5/maths/ch4';

/** Digit-by-digit sum with every carry forgotten (the commonest slip). */
export function noCarry(a: number, b: number): number {
  let out = 0;
  for (let p = 1; p <= Math.max(a, b); p *= 10) out += ((Math.floor(a / p) % 10) + (Math.floor(b / p) % 10)) % 10 * p;
  return out;
}
/** Digit-by-digit "bigger minus smaller" with no regrouping (the commonest subtraction slip). */
export function noBorrow(a: number, b: number): number {
  let out = 0;
  for (let p = 1; p <= a; p *= 10) out += Math.abs((Math.floor(a / p) % 10) - (Math.floor(b / p) % 10)) * p;
  return out;
}

export const ADDS: ReadonlyArray<readonly [number, number]> = [
  [238, 367],
  [878, 8789],
  [46120, 12890],
  [1749, 17490],
  [2009, 7388],
  [777, 888],
];
export const SUBS: ReadonlyArray<readonly [number, number]> = [
  [4578, 2222],
  [15324, 11780],
  [5423, 423],
  [77777, 777],
  [826, 752],
  [65447, 47299],
];
/** Sukanta's targets (p. 51-52): a number and the round number to reach. */
export const MAKE_UP: ReadonlyArray<readonly [number, number]> = [
  [59, 100],
  [666, 1000],
  [4103, 10000],
  [5555, 10000],
  [760, 1000],
  [180, 1000],
];

const S = (s: string): Bi => ({ en: s, hi: s });

export const PAL_CARDS = [121, 123, 909, 910, 8558, 8585, 25052, 25025] as const;

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 4,
  topicId: 'class5.maths.4',
  games: [
    {
      id: 'c5-maths-ch4-add',
      kind: 'quiz',
      title: bi('Add in columns', 'स्तंभ में जोड़ो'),
      intro: bi('Keep ones under ones. Carry when a column makes 10 or more.', 'इकाई के नीचे इकाई रखो। किसी स्तंभ में 10 या अधिक हो तो आगे ले जाओ।'),
      rounds: ADDS.map(([a, b], i) =>
        numQuiz(
          bi(`${g(a)} + ${g(b)} = ?`, `${g(a)} + ${g(b)} = ?`),
          a + b,
          [noCarry(a, b), a + b + 100, a + b - 10],
          bi(`Add column by column from the ones: ${g(a + b)}.`, `इकाई से शुरू करके स्तंभ-दर-स्तंभ जोड़ो: ${g(a + b)}।`),
          i % 3,
          picture(d => {
            const digits = String(Math.max(a, b, a + b)).length;
            columnWork(d, 160 + (digits * 22) / 2, 70, a, b, '+', { at: 0.2 });
          }),
        ),
      ),
    },
    {
      id: 'c5-maths-ch4-subtract',
      kind: 'fill_blank',
      title: bi('Subtract', 'घटाओ'),
      intro: bi('Regroup when the top digit is smaller. Check by adding back.', 'ऊपर का अंक छोटा हो तो समूहीकरण करो। वापस जोड़कर जाँचो।'),
      rounds: SUBS.map(([a, b], i) =>
        numFill(
          bi(`${g(a)} − ${g(b)} = ___`, `${g(a)} − ${g(b)} = ___`),
          a - b,
          [noBorrow(a, b), a - b + 100, a - b - 10],
          bi(`Check: ${g(b)} + ${g(a - b)} = ${g(a)}.`, `जाँच: ${g(b)} + ${g(a - b)} = ${g(a)}।`),
          i % 3,
        ),
      ),
    },
    {
      id: 'c5-maths-ch4-make-round',
      kind: 'quiz',
      title: bi('Make it round', 'पूर्ण संख्या बनाओ'),
      intro: bi('What must be added to reach 100, 1,000 or 10,000?', '100, 1,000 या 10,000 बनाने के लिए क्या जोड़ना होगा?'),
      rounds: MAKE_UP.map(([n, target], i) =>
        numQuiz(
          bi(`${g(n)} + ? = ${g(target)}`, `${g(n)} + ? = ${g(target)}`),
          target - n,
          [target - n + 10, target - n - 1, target - 1 - n + 10],
          n % 10 === 0
            ? bi(`The ones digit is 0, so count on in tens: ${g(n)} + ${g(target - n)} = ${g(target)}.`, `इकाई का अंक 0 है, तो दहाइयों में गिनो: ${g(n)} + ${g(target - n)} = ${g(target)}।`)
            : bi(`Make each digit up to 9 (${g(target - 1 - n)}), then add 1 more: ${g(target - n)}.`, `हर अंक को 9 तक ले जाओ (${g(target - 1 - n)}), फिर 1 और: ${g(target - n)}।`),
          i % 3,
        ),
      ),
    },
    {
      id: 'c5-maths-ch4-match',
      kind: 'match',
      title: bi('Quick partners', 'तुरंत जोड़ियाँ'),
      intro: bi('Match each card to its partner.', 'हर कार्ड को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Take away 9 or 99 quickly.', '9 या 99 जल्दी घटाओ।'),
          (
            [
              [67, 9],
              [144, 9],
              [187, 99],
              [247, 99],
            ] as const
          ).map(([a, b]) => [S(`${a} − ${b}`), num(a - b)] as const),
          bi('Take away 10 or 100, then add 1 back.', '10 या 100 घटाओ, फिर 1 वापस जोड़ो।'),
        ),
        pairs(
          bi('Sums of consecutive numbers.', 'क्रमागत संख्याओं के योगफल।'),
          (
            [
              [67, 3],
              [48, 5],
              [24, 4],
              [1, 4],
            ] as const
          ).map(([s, c]) => [S(Array.from({ length: c }, (_, k) => s + k).join(' + ')), num(quickSum(s, c))] as const),
          bi('Odd count: count × middle. Even count: pair the ends.', 'विषम गिनती: गिनती × बीच वाली। सम गिनती: छोरों की जोड़ी।'),
        ),
        pairs(
          bi('If 78 + 164 = 242, then …', 'यदि 78 + 164 = 242, तो …'),
          [
            [S('242 − 164'), num(78)],
            [S('242 − 78'), num(164)],
            [S('164 + 78'), num(242)],
          ],
          bi('One addition fact gives two subtraction facts.', 'जोड़ के एक तथ्य से घटाव के दो तथ्य मिलते हैं।'),
        ),
        pairs(
          bi('Certificates: extra or short?', 'प्रमाण-पत्र: अधिक या कम?'),
          CERTS.map(c => {
            const diff = c.printed - c.came;
            return [c.district, diff >= 0 ? bi(`${g(diff)} extra`, `${g(diff)} अधिक`) : bi(`${g(-diff)} short`, `${g(-diff)} कम`)] as const;
          }),
          bi('Printed minus students who came.', 'मुद्रित में से आए विद्यार्थी घटाओ।'),
        ),
        pairs(
          bi('Peaks and their heights (metres).', 'चोटियाँ और उनकी ऊँचाई (मीटर)।'),
          PEAKS.filter((_, i) => [1, 0, 4, 5].includes(i)).map(p => [p.name, num(p.m)] as const),
          bi('Everest is the highest of them.', 'इनमें एवरेस्ट सबसे ऊँची है।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Check each sentence with a quick sum.', 'हर वाक्य को जल्दी से जोड़कर जाँचो।'),
      rounds: [
        tf(bi('The sum of two odd numbers is even.', 'दो विषम संख्याओं का योगफल सम होता है।'), (13 + 9) % 2 === 0, bi('Each odd number has one dot left alone; the two lone dots make a pair.', 'हर विषम संख्या में एक बिंदु अकेला; दोनों अकेले बिंदु मिलकर जोड़ी।')),
        tf(bi('The sum of an odd and an even number is even.', 'एक विषम और एक सम संख्या का योगफल सम होता है।'), (7 + 12) % 2 === 0, bi('One dot stays alone, so the sum is odd: 7 + 12 = 19.', 'एक बिंदु अकेला रहता है, तो योगफल विषम: 7 + 12 = 19।')),
        tf(bi('The torch is ON after the 23rd press.', '23वीं बार दबाने के बाद टॉर्च चालू है।'), torchOn(23), bi('Odd presses leave it ON.', 'विषम बार दबाने पर चालू।')),
        tf(bi('1,221 is a palindrome.', '1,221 एक विलोमपद संख्या है।'), isPal(1221), bi('Read backwards it is still 1221.', 'उलटा पढ़ने पर भी 1221।')),
        tf(bi('The sum of 2 consecutive numbers can be even.', '2 क्रमागत संख्याओं का योगफल सम हो सकता है।'), false, bi('One of them is odd and one is even, so the sum is always odd.', 'एक विषम और एक सम होती है, तो योगफल हमेशा विषम।')),
        tf(bi(`₹70,500 is enough for ₹39,785, ₹9,545 and ₹19,548.`, `₹39,785, ₹9,545 और ₹19,548 के लिए ₹70,500 पर्याप्त हैं।`), councilSpend <= COUNCIL.raised, bi(`They add up to ₹${g(councilSpend)}, less than ₹70,500.`, `इनका योग ₹${g(councilSpend)} है, जो ₹70,500 से कम है।`)),
        tf(bi('46 + 99 = 146', '46 + 99 = 146'), 46 + 99 === 146, bi('46 + 100 = 146, then take 1 away: 145.', '46 + 100 = 146, फिर 1 घटाओ: 145।')),
        tf(bi('Mary is left with ₹10,245.', 'मैरी के पास ₹10,245 बचते हैं।'), maryLeft === 10245, bi('12,540 − 3,275 + 4,900 − 2,645 − 1,275 = 10,245.', '12,540 − 3,275 + 4,900 − 2,645 − 1,275 = 10,245।')),
      ],
    },
    {
      id: 'c5-maths-ch4-sort',
      kind: 'sort',
      title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
      intro: bi('Put each card in the right bin.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        ...[EVEN_LIST.slice(0, 6), EVEN_LIST.slice(6)].map(list =>
          sorted(
            bi('Even or odd?', 'सम या विषम?'),
            [bi('even', 'सम'), bi('odd', 'विषम')],
            [list.filter(n => n % 2 === 0).map(n => num(n)), list.filter(n => n % 2 === 1).map(n => num(n))],
            bi('Look only at the ones digit.', 'केवल इकाई का अंक देखो।'),
          ),
        ),
        sorted(
          bi('Palindrome or not?', 'विलोमपद या नहीं?'),
          [bi('palindrome', 'विलोमपद'), bi('not a palindrome', 'विलोमपद नहीं')],
          [PAL_CARDS.filter(isPal).map(n => num(n)), PAL_CARDS.filter(n => !isPal(n)).map(n => num(n))],
          bi('Read it from the right. Is it the same?', 'दाईं ओर से पढ़ो। क्या वही है?'),
        ),
        sorted(
          bi('Is the sum more or less than 10,000?', 'योगफल 10,000 से अधिक है या कम?'),
          [bi('less than 10,000', '10,000 से कम'), bi('more than 10,000', '10,000 से अधिक')],
          (() => {
            const cards: ReadonlyArray<readonly [number, number]> = [
              [5205, 4840],
              [4840, 4320],
              [6220, 3095],
              [7095, 2455],
              [8455, 1205],
              [6220, 4840],
            ];
            const lab = ([a, b]: readonly [number, number]) => S(`${g(a)} + ${g(b)}`);
            return [cards.filter(([a, b]) => a + b < 10000).map(lab), cards.filter(([a, b]) => a + b > 10000).map(lab)];
          })(),
          bi('Add the thousands first, then look at the rest.', 'पहले हजार जोड़ो, फिर बाकी देखो।'),
        ),
        sorted(
          bi('Enough certificates or short?', 'प्रमाण-पत्र पर्याप्त या कम?'),
          [bi('enough', 'पर्याप्त'), bi('short', 'कम')],
          [CERTS.filter(c => c.printed >= c.came).map(c => c.district), CERTS.filter(c => c.printed < c.came).map(c => c.district)],
          bi('Compare printed with the students who came.', 'मुद्रित और आए विद्यार्थियों की तुलना करो।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में रखो'),
      intro: bi('Arrange the cards, smallest first.', 'कार्डों को सबसे छोटे से शुरू करके क्रम में रखो।'),
      rounds: [
        ordered(
          bi('Peaks: lowest first.', 'चोटियाँ: सबसे नीची पहले।'),
          [...PEAKS]
            .filter((_, i) => [1, 2, 4, 5, 6].includes(i))
            .sort((a, b) => a.m - b.m)
            .map(p => p.name),
          bi('Compare thousands, then hundreds.', 'पहले हजार, फिर सैकड़े मिलाओ।'),
        ),
        ordered(
          bi('Smallest sum first.', 'सबसे छोटा योगफल पहले।'),
          (
            [
              [238, 367],
              [777, 888],
              [878, 8789],
              [1749, 17490],
            ] as const
          ).map(([a, b]) => S(`${g(a)} + ${g(b)}`)),
          bi('605, 1,665, 9,667, 19,239.', '605, 1,665, 9,667, 19,239।'),
        ),
        ordered(
          bi('Trip parts: shortest first.', 'यात्रा के भाग: सबसे छोटा पहले।'),
          [
            bi('Mumbai to Goa', 'मुंबई से गोवा'),
            bi('Goa to Hyderabad', 'गोवा से हैदराबाद'),
            bi('Hyderabad to Puri', 'हैदराबाद से पुरी'),
            bi('Delhi to Mumbai', 'दिल्ली से मुंबई'),
          ],
          bi('590, 670, 1,055 and 1,600 km.', '590, 670, 1,055 और 1,600 कि.मी.।'),
        ),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [5642, 5895, 8091, 8485, 8848].map(n => num(n)), bi('All are 4-digit numbers; compare from the left.', 'सभी 4 अंकों की हैं; बाएँ से मिलाओ।')),
        ordered(
          bi('Smallest difference first.', 'सबसे छोटा अंतर पहले।'),
          (
            [
              [826, 752],
              [4578, 2222],
              [15324, 11780],
              [5423, 423],
            ] as const
          ).map(([a, b]) => S(`${g(a)} − ${g(b)}`)),
          bi('74, 2,356, 3,544, 5,000.', '74, 2,356, 3,544, 5,000।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch4-stories',
      kind: 'quiz',
      title: bi('Number stories', 'संख्याओं की कहानियाँ'),
      intro: bi('Read the story. Decide: add or subtract?', 'कहानी पढ़ो। तय करो: जोड़ना है या घटाना?'),
      rounds: [
        numQuiz(bi('A factory makes 54,000 nuts and bolts. The order is 85,300. How many more are needed?', 'एक कारखाना 54,000 नट-बोल्ट बनाता है। ऑर्डर 85,300 का है। और कितने चाहिए?'), 85300 - 54000, [139300, 31700], bi('85,300 − 54,000 = 31,300.', '85,300 − 54,000 = 31,300।'), 1),
        numQuiz(bi('Ambrish saved ₹92,375. He spends ₹26,000, ₹17,000 and ₹19,873. How much is left?', 'अंबरीश ने ₹92,375 बचाए। वह ₹26,000, ₹17,000 और ₹19,873 खर्च करता है। कितने बचे?'), 92375 - 26000 - 17000 - 19873, [62873, 29602], bi('Costs add up to 62,873; 92,375 − 62,873 = 29,502.', 'खर्च का योग 62,873; 92,375 − 62,873 = 29,502।'), 0),
        numQuiz(bi('A batsman has 27,599 runs, 6,758 fewer than another. How many runs does the other have?', 'एक बल्लेबाज़ के 27,599 रन हैं, दूसरे से 6,758 कम। दूसरे के कितने रन हैं?'), 27599 + 6758, [20841, 33357], bi('Fewer means the other has more: 27,599 + 6,758 = 34,357.', '"कम" का अर्थ है दूसरे के अधिक: 27,599 + 6,758 = 34,357।'), 2),
        numQuiz(bi('A truck takes 8,250 kg. It has 3,675 kg of cement and 2,850 kg of steel. How much more can it take?', 'ट्रक 8,250 कि.ग्रा. ले सकता है। उसमें 3,675 कि.ग्रा. सीमेंट और 2,850 कि.ग्रा. स्टील है। और कितना ले सकता है?'), TRUCK.capacity - truckLoaded, [truckLoaded, 2725], bi('Load 6,525; 8,250 − 6,525 = 1,725.', 'भार 6,525; 8,250 − 6,525 = 1,725।'), 1),
        numQuiz(bi('Which two of 5,205, 6,220 and 4,840 add up closest to 10,000? Give the sum.', '5,205, 6,220 और 4,840 में से किन दो का योग 10,000 के सबसे पास है? योग बताओ।'), 5205 + 4840, [5205 + 6220, 6220 + 4840], bi('5,205 + 4,840 = 10,045, just 45 more than 10,000.', '5,205 + 4,840 = 10,045, 10,000 से केवल 45 अधिक।'), 0),
        textQuiz(bi('Mahesh spends ₹21,880 and ₹38,900. Add or subtract to find the total?', 'महेश ₹21,880 और ₹38,900 खर्च करता है। कुल जानने के लिए जोड़ें या घटाएँ?'), bi('add', 'जोड़ें'), [bi('subtract', 'घटाएँ')], bi(`A total means add: ₹${g(21880 + 38900)}.`, `कुल के लिए जोड़ो: ₹${g(21880 + 38900)}।`), 0),
      ],
    },
  ],
};
